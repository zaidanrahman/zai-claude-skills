"""Word-timestamped transcript with faster-whisper.
Usage: python3 transcribe.py <audio16k.wav> <out_dir> [model]
model: a local model folder (e.g. a Hugging Face snapshot of Systran/faster-whisper-small)
or a model name if the network allows downloading. Set HF_HUB_OFFLINE=1 when using a local folder.
"""
import json, sys
from faster_whisper import WhisperModel

audio, out = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else "small"
m = WhisperModel(model, device="cpu", compute_type="int8")
segs, _ = m.transcribe(audio, word_timestamps=True, vad_filter=False)
rows = []
with open(f"{out}/transcript.txt", "w") as f:
    for s in segs:
        rows.append({"start": s.start, "end": s.end, "text": s.text,
                     "words": [[w.start, w.end, w.word] for w in s.words]})
        f.write(f"{s.start:7.2f}-{s.end:7.2f} {s.text}\n")
json.dump(rows, open(f"{out}/transcript.json", "w"))
print(f"{len(rows)} segments")
