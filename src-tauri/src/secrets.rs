//! Only this edition's OS keychain service supplies API keys. Never import, remove or
//! fall back to another edition's keys or environment credentials.

use anyhow::{Context, Result};

use crate::types::Provider;

const SERVICE: &str = "io.github.batheinautumnwind.tricaptions";

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct Credential {
    /// Credential-store account name (one entry per provider).
    account: &'static str,
    /// The provider as messages name it.
    label: &'static str,
}

/// The provider's credential, or `None` for a backend that needs none.
fn credential(provider: Provider) -> Option<Credential> {
    let (account, label) = match provider {
        // Both Gemini backends read the same credential on purpose: one key from AI Studio
        // covers translation and subtitles, so switching mode never asks for it again.
        Provider::Gemini | Provider::GeminiTranscribe => ("gemini-api-key", "Gemini"),
        // Likewise both OpenAI engines: one key covers translation and subtitles.
        Provider::OpenAi | Provider::OpenAiTranscribe => ("openai-api-key", "OpenAI"),
        Provider::Mistral => ("mistral-api-key", "Mistral"),
        Provider::DeepL => ("deepl-api-key", "DeepL"),
        Provider::Qwen => ("qwen-api-key", "Qwen"),
        Provider::OnDevice | Provider::Whisper | Provider::WhisperTranslate => return None,
    };
    Some(Credential { account, label })
}

/// The refusal for a provider that has no credential to store or resolve.
fn needs_no_key(provider: Provider) -> anyhow::Error {
    anyhow::anyhow!("{provider:?} needs no API key")
}

fn entry(provider: Provider) -> Result<keyring::Entry> {
    let credential = credential(provider).ok_or_else(|| needs_no_key(provider))?;
    keyring::Entry::new(SERVICE, credential.account).context("failed to open OS keychain entry")
}

/// The key saved in this edition, `None` when there is none (or a blank one). Anything else the
/// keychain says — locked, access refused, no keyring running — is an error, not "no key": the
/// operator who is asked to paste a key they saved would go looking for it on the provider's
/// page, when the keychain is what needs unlocking.
fn read_key(provider: Provider) -> Result<Option<String>> {
    match entry(provider)?.get_password() {
        Ok(key) if key.trim().is_empty() => Ok(None),
        Ok(key) => Ok(Some(key)),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(error) => Err(error).context("failed to read key from keychain"),
    }
}

/// A character in a pasted key that no provider issues, and where it is. Its `Display` is the
/// operator's detail for `error.apiKeyFormat`, so it says which character and where without
/// repeating the key: a status line gets screenshotted and pasted into tickets.
#[derive(Debug, PartialEq, Eq)]
pub struct KeyFormat {
    character: char,
    /// One-based, in characters of the trimmed key.
    position: usize,
}

impl std::fmt::Display for KeyFormat {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(
            f,
            "character U+{:04X} at position {}",
            u32::from(self.character),
            self.position
        )
    }
}

impl std::error::Error for KeyFormat {}

/// Refuse a key that cannot be one. Every provider's keys are printable ASCII without spaces,
/// and a character outside that — a zero-width space or a line break picked up with the paste,
/// a space where a wrapped key was rejoined — can never authenticate. Saved anyway, it made a
/// header or a URL that could not be built, which the source then retried every 16 seconds
/// for the rest of the event.
fn check_format(key: &str) -> std::result::Result<(), KeyFormat> {
    match key
        .chars()
        .zip(1..)
        .find(|(character, _)| !matches!(character, '!'..='~'))
    {
        Some((character, position)) => Err(KeyFormat {
            character,
            position,
        }),
        None => Ok(()),
    }
}

/// A DeepL API Free key, which the Voice API does not take. Reported as `error.deeplPaidPlan`
/// with no detail; the `Display` is for logs and never repeats the key.
#[derive(Debug, PartialEq, Eq)]
pub struct FreePlanKey;

impl std::fmt::Display for FreePlanKey {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str("a DeepL API Free key (it ends in :fx); the Voice API needs a paid plan")
    }
}

impl std::error::Error for FreePlanKey {}

/// Refuse a key whose plan cannot reach the provider at all. DeepL marks its Free keys with a
/// `:fx` suffix, and those authenticate against `api-free.deepl.com`, which has no Voice API
/// (it answered `POST /v3/voice/realtime` with 404 on 11 November 2026). Caught when the key
/// is saved and again at Start, so the operator learns it there rather than from a source
/// that cannot connect.
pub fn check_plan(provider: Provider, key: &str) -> std::result::Result<(), FreePlanKey> {
    if provider == Provider::DeepL && key.trim().ends_with(":fx") {
        Err(FreePlanKey)
    } else {
        Ok(())
    }
}

/// Store the provider's key in the OS keychain. Whitespace around it is dropped, as a paste
/// often brings some; anything else a key cannot contain is refused with a `KeyFormat`.
pub fn set_api_key(provider: Provider, key: &str) -> Result<()> {
    let key = key.trim();
    if key.is_empty() {
        anyhow::bail!("API key is empty");
    }
    check_format(key)?;
    check_plan(provider, key)?;
    entry(provider)?
        .set_password(key)
        .context("failed to write key to keychain")?;
    Ok(())
}

/// Remove the provider's key from the keychain (no-op if absent).
pub fn clear_api_key(provider: Provider) -> Result<()> {
    match entry(provider)?.delete_credential() {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(e) => Err(e).context("failed to delete key from keychain"),
    }
}

/// Resolve only the key saved for this edition. A locked keychain remains an error.
pub fn resolve_api_key(provider: Provider) -> Result<String> {
    let Credential { label, .. } = credential(provider).ok_or_else(|| needs_no_key(provider))?;
    read_key(provider)?
        .with_context(|| format!("未找到 {label} API Key，请先在国内版设置中保存密钥。"))
}

/// True once this provider is ready to start a session. Backends that need no credential
/// are always ready, so the operator's Start button is never gated on a key for them. An error
/// when the keychain could not say, which is not the same as "no key".
pub fn has_api_key(provider: Provider) -> Result<bool> {
    match credential(provider) {
        Some(_) => Ok(read_key(provider)?.is_some()),
        None => Ok(true),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// DeepL's Free keys end in `:fx` and reach no Voice API; its paid keys, and every other
    /// provider's keys, are not judged by their ending.
    #[test]
    fn a_deepl_free_key_is_refused_for_deepl_only() {
        let free = "1a2b3c4d-0000-1111-2222-333344445555:fx";
        assert_eq!(check_plan(Provider::DeepL, free), Err(FreePlanKey));
        assert_eq!(
            check_plan(Provider::DeepL, &format!("{free}\n")),
            Err(FreePlanKey)
        );
        assert_eq!(
            check_plan(Provider::DeepL, "1a2b3c4d-0000-1111-2222-333344445555"),
            Ok(())
        );
        assert_eq!(check_plan(Provider::Mistral, free), Ok(()));
        assert!(!FreePlanKey.to_string().contains(free));
        let refused = set_api_key(Provider::DeepL, free).unwrap_err();
        assert_eq!(refused.downcast_ref::<FreePlanKey>(), Some(&FreePlanKey));
    }

    #[test]
    fn keys_as_the_providers_issue_them_pass() {
        for key in [
            // A made-up key in a Gemini key's shape, joined at compile time: written out whole
            // it matches GitHub's Google API key pattern and raises a secret-scanning alert.
            concat!("AIza", "SyA-1b2C3d4E5f6G7h8I9j0K_lMnOpQrStU"),
            "sk-proj-Ab3dEf_gH1jK-lMn0pQ",
            "x8Yq2LmN4pR6sT0vW3zA5bC7dE9fG1hJ",
        ] {
            assert_eq!(check_format(key), Ok(()), "{key}");
        }
    }

    #[test]
    fn a_character_no_key_contains_is_named_with_its_position() {
        for (key, character, position) in [
            // Picked up with a paste from a web page or a chat.
            ("sk-abc\u{200B}def", '\u{200B}', 7),
            // A key wrapped across two lines and rejoined.
            ("sk-abc def", ' ', 7),
            ("sk-abc\ndef", '\n', 7),
            ("\tsk", '\t', 1),
            ("sk-abcé", 'é', 7),
        ] {
            assert_eq!(
                check_format(key),
                Err(KeyFormat {
                    character,
                    position
                }),
                "{key:?}"
            );
        }
    }

    /// The detail reaches a status line; the key must not.
    #[test]
    fn the_detail_names_the_character_and_never_the_key() {
        let error = check_format("sk-secret\u{200B}value").unwrap_err();
        let detail = error.to_string();
        assert_eq!(detail, "character U+200B at position 10");
        assert!(!detail.contains("secret"));
    }

    const LEGACY_SERVICE: &str = "org.stias.live-translation";
    const INTERNATIONAL_SERVICE: &str = "io.github.fmadore.live-translation";

    // Only used after installing the in-memory mock.
    fn entry_in(service: &str, provider: Provider) -> Result<keyring::Entry> {
        Ok(keyring::Entry::new(
            service,
            credential(provider).unwrap().account,
        )?)
    }

    /// Swaps keyring's in-memory mock store in for Credential Manager, once for the whole test
    /// binary, and serializes the tests that use it: the store is process-wide, and these tests
    /// write the same entries. Each test starts from an empty keychain.
    ///
    /// `None` where keyring has no platform store to begin with (a Linux runner without a
    /// Secret Service): `keyring::Entry::new` refuses to make entries there, mock or not.
    fn mock_keychain() -> Option<std::sync::MutexGuard<'static, ()>> {
        static INSTALL: std::sync::Once = std::sync::Once::new();
        static SERIAL: std::sync::Mutex<()> = std::sync::Mutex::new(());
        // keyring's `v1` entries install the platform store the first time they are used;
        // let that happen first, or it would replace the mock.
        if keyring::Entry::store_status().is_err() {
            eprintln!("no platform credential store; skipping");
            return None;
        }
        INSTALL.call_once(|| {
            keyring_core::set_default_store(keyring_core::mock::Store::new().unwrap());
        });
        let guard = crate::sync::lock(&SERIAL);
        for provider in [
            Provider::Gemini,
            Provider::OpenAi,
            Provider::Mistral,
            Provider::DeepL,
            Provider::Qwen,
        ] {
            for service in [SERVICE, INTERNATIONAL_SERVICE, LEGACY_SERVICE] {
                let _ = entry_in(service, provider).unwrap().delete_credential();
            }
        }
        Some(guard)
    }

    fn stored(service: &str, provider: Provider) -> Option<String> {
        entry_in(service, provider).unwrap().get_password().ok()
    }

    fn store(service: &str, provider: Provider, key: &str) {
        entry_in(service, provider)
            .unwrap()
            .set_password(key)
            .unwrap();
    }

    #[test]
    fn a_saved_key_is_trimmed_stored_and_resolved() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        set_api_key(Provider::Mistral, "  x8Yq2LmN4pR6sT0v\n").unwrap();
        assert_eq!(
            stored(SERVICE, Provider::Mistral).as_deref(),
            Some("x8Yq2LmN4pR6sT0v")
        );
        assert_eq!(
            resolve_api_key(Provider::Mistral).unwrap(),
            "x8Yq2LmN4pR6sT0v"
        );
        assert!(has_api_key(Provider::Mistral).unwrap());
    }

    /// One key from AI Studio covers translation and subtitles.
    #[test]
    fn both_gemini_engines_read_the_one_gemini_key() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        set_api_key(Provider::GeminiTranscribe, "AIza-shared").unwrap();
        assert_eq!(resolve_api_key(Provider::Gemini).unwrap(), "AIza-shared");
    }

    /// One OpenAI key covers translation and subtitles: never a second credential.
    #[test]
    fn both_openai_engines_read_the_one_openai_key() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        set_api_key(Provider::OpenAi, "sk-shared").unwrap();
        assert_eq!(
            resolve_api_key(Provider::OpenAiTranscribe).unwrap(),
            "sk-shared"
        );
        assert!(has_api_key(Provider::OpenAiTranscribe).unwrap());
    }

    /// B6: a key that cannot be one never reaches the keychain, and does not displace the one
    /// that is there.
    #[test]
    fn a_malformed_key_leaves_the_stored_one_alone() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        set_api_key(Provider::OpenAi, "sk-good").unwrap();
        for bad in ["sk-abc\u{200B}def", "sk-abc def", "", "   "] {
            assert!(set_api_key(Provider::OpenAi, bad).is_err(), "{bad:?}");
        }
        assert_eq!(
            stored(SERVICE, Provider::OpenAi).as_deref(),
            Some("sk-good")
        );
    }

    #[test]
    fn other_editions_keys_are_never_imported_or_deleted() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        assert_eq!(SERVICE, "io.github.batheinautumnwind.tricaptions");
        for provider in [
            Provider::Qwen,
            Provider::OpenAi,
            Provider::Gemini,
            Provider::DeepL,
            Provider::Mistral,
        ] {
            for service in [INTERNATIONAL_SERVICE, LEGACY_SERVICE] {
                store(service, provider, "other-edition");
            }
            assert!(!has_api_key(provider).unwrap());
            assert!(resolve_api_key(provider).is_err());
            set_api_key(provider, "local").unwrap();
            assert_eq!(resolve_api_key(provider).unwrap(), "local");
            clear_api_key(provider).unwrap();
            clear_api_key(provider).unwrap();
            assert!(!has_api_key(provider).unwrap());
            for service in [INTERNATIONAL_SERVICE, LEGACY_SERVICE] {
                assert_eq!(stored(service, provider).as_deref(), Some("other-edition"));
            }
        }
    }

    /// The same through the store: the refusal is reported, and both entries are left alone.
    #[test]
    fn a_refused_read_is_reported_and_changes_nothing() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        store(SERVICE, Provider::Qwen, "current");
        store(LEGACY_SERVICE, Provider::Qwen, "legacy");
        let refuse = || {
            let current = entry(Provider::Qwen).unwrap();
            let mock: &keyring_core::mock::Cred = current.inner.as_any().downcast_ref().unwrap();
            mock.set_error(keyring_core::Error::NoStorageAccess("locked".into()));
        };
        refuse();
        assert!(has_api_key(Provider::Qwen).is_err());
        refuse();
        assert!(resolve_api_key(Provider::Qwen).is_err());
        assert_eq!(stored(SERVICE, Provider::Qwen).as_deref(), Some("current"));
        assert_eq!(
            stored(LEGACY_SERVICE, Provider::Qwen).as_deref(),
            Some("legacy")
        );
    }

    #[test]
    fn a_blank_key_is_not_a_credential() {
        let Some(_keychain) = mock_keychain() else {
            return;
        };
        store(SERVICE, Provider::Qwen, "  ");
        assert!(!has_api_key(Provider::Qwen).unwrap());
        assert!(resolve_api_key(Provider::Qwen).is_err());
    }

    /// Backends that need no credential are ready without one, and have no entry to write.
    #[test]
    fn keyless_engines_are_always_ready_and_store_nothing() {
        for provider in [
            Provider::OnDevice,
            Provider::Whisper,
            Provider::WhisperTranslate,
        ] {
            assert!(has_api_key(provider).unwrap(), "{provider:?}");
            assert!(set_api_key(provider, "anything").is_err(), "{provider:?}");
            assert!(resolve_api_key(provider).is_err(), "{provider:?}");
        }
    }

    /// The keychain table agrees with `Provider::requires_api_key`.
    #[test]
    fn every_keyed_provider_has_a_whole_credential_and_no_other_has_one() {
        for provider in [
            Provider::Gemini,
            Provider::GeminiTranscribe,
            Provider::OpenAi,
            Provider::OpenAiTranscribe,
            Provider::Mistral,
            Provider::DeepL,
            Provider::Qwen,
            Provider::OnDevice,
            Provider::Whisper,
            Provider::WhisperTranslate,
        ] {
            // A new variant fails to compile here until it is listed above.
            match provider {
                Provider::Gemini
                | Provider::GeminiTranscribe
                | Provider::OpenAi
                | Provider::OpenAiTranscribe
                | Provider::Mistral
                | Provider::DeepL
                | Provider::Qwen
                | Provider::OnDevice
                | Provider::Whisper
                | Provider::WhisperTranslate => {}
            }
            match credential(provider) {
                Some(Credential { account, label }) => {
                    assert!(provider.requires_api_key(), "{provider:?}");
                    assert!(!account.is_empty(), "{provider:?}");
                    assert!(!label.is_empty(), "{provider:?}");
                }
                None => {
                    assert!(!provider.requires_api_key(), "{provider:?}");
                    assert!(entry(provider).is_err(), "{provider:?}");
                }
            }
        }
        assert_eq!(
            credential(Provider::Gemini),
            credential(Provider::GeminiTranscribe)
        );
        assert_eq!(
            credential(Provider::OpenAi),
            credential(Provider::OpenAiTranscribe)
        );
    }

    /// Refused before Credential Manager is opened, and surrounding whitespace is still only
    /// trimmed: positions count from the key's first real character.
    #[test]
    fn a_malformed_key_is_refused_before_anything_is_stored() {
        let error = set_api_key(Provider::OpenAi, "  sk-abc def\n").unwrap_err();
        assert_eq!(
            error.downcast_ref::<KeyFormat>(),
            Some(&KeyFormat {
                character: ' ',
                position: 7
            })
        );
    }
}
