//! One Beijing audio session produces the original speech and Japanese. Translate
//! only completed source lines with Qwen MT, in order, off the audio receive loop.
use std::time::Duration;

use tokio::sync::mpsc;
use tokio_util::sync::CancellationToken;

use super::QwenConfig;
use crate::audio::AudioChunk;
use crate::realtime::{Events, PauseRx, Track, run_session};
use crate::timing::SessionClock;
use crate::types::{Caption, Origin, StatusUpdate};

fn direction(text: &str) -> (&'static str, &'static str, &'static str) {
    // Ignore Latin initialisms such as MCG and ECG embedded in Chinese.
    let han = text
        .chars()
        .filter(|c| matches!(c, '\u{3400}'..='\u{9fff}'))
        .count();
    let latin = text
        .split(|c: char| !c.is_ascii_alphabetic())
        .filter(|word| word.bytes().any(|c| c.is_ascii_lowercase()))
        .map(str::len)
        .sum::<usize>();
    if han > 0 && han * 4 >= latin {
        ("zh", "Chinese", "English")
    } else {
        ("en", "English", "Chinese")
    }
}

struct Line {
    id: u64,
    start: u64,
    end: u64,
    source: String,
    finished: bool,
}

struct Bilingual<E> {
    events: E,
    lines: mpsc::Sender<Line>,
}

impl<E: Events> Events for Bilingual<E> {
    fn status(&self, status: StatusUpdate) {
        self.events.status(StatusUpdate {
            lane: None,
            ..status
        });
    }
    fn caption(&self, caption: Caption<'_>) {
        // Never stall the WebSocket for text translation. Reserve capacity for finals.
        if !caption.source_text.trim().is_empty()
            && (caption.final_ || (caption.text.is_empty() && self.lines.capacity() > 8))
        {
            let line = Line {
                id: caption.turn_id,
                start: caption.start_ms,
                end: caption.end_ms,
                source: caption.source_text.to_owned(),
                finished: caption.final_,
            };
            if self.lines.try_send(line).is_err() {
                tracing::warn!("Qwen MT queue full");
            }
        }
        self.events.caption(caption);
    }
}

async fn translate(http: &reqwest::Client, url: &str, key: &str, text: &str) -> Option<String> {
    let (_, from, to) = direction(text);
    let body = serde_json::json!({
        "model": "qwen-mt-flash",
        "messages": [{"role":"user", "content":text}],
        "translation_options": {"source_lang":from,"target_lang":to}
    });
    let response = http
        .post(url)
        .bearer_auth(key)
        .header("Content-Type", "application/json")
        .body(body.to_string())
        .send()
        .await
        .ok()?
        .error_for_status()
        .ok()?;
    let value: serde_json::Value = serde_json::from_slice(&response.bytes().await.ok()?).ok()?;
    let translated = value["choices"][0]["message"]["content"].as_str()?.trim();
    (!translated.is_empty()).then(|| translated.to_owned())
}

pub(crate) async fn run<E: Events + Clone>(
    events: E,
    config: QwenConfig,
    audio: mpsc::Receiver<AudioChunk>,
    cancel: CancellationToken,
    clock: SessionClock,
    pause: PauseRx,
    track: Track,
) {
    let origin: Origin = config.origin;
    let url = config.host.mt_url();
    let key = config.api_key.clone();
    let (lines, mut rx) = mpsc::channel::<Line>(32);
    let stream = run_session(
        Bilingual {
            events: events.clone(),
            lines,
        },
        config.into_client(),
        audio,
        cancel,
        clock,
        pause,
        track,
    );
    let worker = async move {
        let http = reqwest::Client::builder()
            .redirect(reqwest::redirect::Policy::none())
            .timeout(Duration::from_secs(4))
            .build()
            .ok();
        while let Some(line) = rx.recv().await {
            let source = line.source.trim();
            let mut text = None;
            if line.finished
                && let Some(http) = &http
            {
                text = translate(http, &url, &key, source).await;
                if text.is_none() {
                    tracing::warn!("Qwen MT request failed; retaining source and Japanese");
                }
            }
            events.caption(Caption {
                turn_id: line.id,
                origin,
                lane: 0,
                final_: line.finished,
                start_ms: line.start,
                end_ms: line.end,
                detected_language: Some(direction(source).0),
                source_text: source,
                text: text.as_deref().unwrap_or_default(),
            });
        }
    };
    // Dropping the client on Stop also drops the HTTP worker. No late captions can
    // escape into the next session.
    tokio::join!(stream, worker);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn switches_per_sentence() {
        for (sentence, target) in [
            ("Good afternoon, everyone.", "Chinese"),
            ("今天介绍 MCG、ECG 和 PPG。", "English"),
            ("We study MCG and ECG.", "Chinese"),
            ("谢谢！", "English"),
        ] {
            assert_eq!(direction(sentence).2, target);
        }
    }
}
