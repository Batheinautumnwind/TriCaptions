"""Generate optional rehearsal audio on the presenter's own Mac. Do not redistribute it."""
from pathlib import Path
import subprocess
import tempfile
import wave

OUT = Path(__file__).resolve().parents[1] / "src-tauri/resources/fixtures"
LINES = [
    ("Samantha", "Good morning. Thank you for joining us."),
    ("Tingting", "欢迎大家参加今天的学术报告。"),
    ("Samantha", "Let us look at the first slide."),
]


def synth(directory, index, voice, text):
    path = directory / f"{index}.wav"
    subprocess.run(["say", "-v", voice, "-o", str(path), "--file-format=WAVE",
                    "--data-format=LEI16@16000", "--channels=1", text], check=True)
    with wave.open(str(path), "rb") as audio:
        if audio.getparams()[:3] != (1, 2, 16000) or audio.getnframes() == 0:
            raise ValueError("Expected nonempty mono 16 kHz PCM")
        return audio.readframes(audio.getnframes())


def write(name, parts):
    with wave.open(str(OUT / name), "wb") as out:
        out.setparams((1, 2, 16000, 0, "NONE", "not compressed"))
        out.writeframes(bytes(32000).join(parts))


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        pieces = [synth(Path(tmp), i, *line) for i, line in enumerate(LINES)]
        write("rehearsal-en-zh.wav", pieces)
        write("rehearsal-zh.wav", pieces[1:2])
