#!/usr/bin/env bash
# Per-frame data + contact sheets + audio extraction for one video.
# Usage: frames.sh "<video file>" <out_dir> [sheet_fps=2]
set -euo pipefail
V="$1"; OUT="$2"; FPS="${3:-2}"
mkdir -p "$OUT/sheets"
FONT=$(fc-match -f '%{file}' sans 2>/dev/null || true)

ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels -of json "$V" > "$OUT/probe.json"

# Scene-change score and average brightness for EVERY frame
ffmpeg -v error -i "$V" -vf "scale=320:-2,select='gte(scene,0)',metadata=print:key=lavfi.scene_score:file=$OUT/scene.txt,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=$OUT/yavg.txt" -f null -

# Contact sheets: one frame every 1/FPS s, 5x5 tiles, timestamp burned in
ffmpeg -v error -i "$V" -vf "fps=$FPS,scale=384:-2,drawtext=fontfile=$FONT:text='%{pts\:hms}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=5x5:padding=4:margin=4" -q:v 3 "$OUT/sheets/s_%02d.jpg"

# Audio: 16 kHz mono for transcription, 48 kHz stereo for sound analysis
ffmpeg -v error -y -i "$V" -vn -ac 1 -ar 16000 "$OUT/audio16k.wav"
ffmpeg -v error -y -i "$V" -vn -ac 2 -ar 48000 "$OUT/audio48k.wav"

# Loudness (EBU R128)
ffmpeg -nostats -i "$V" -af ebur128 -f null - 2>&1 | grep -E "^\s+(I:|LRA:)" > "$OUT/loudness.txt" || true

# Side-channel spectrograms (voice is centred, so side = music + SFX), ~62 s per image
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"); DUR=${DUR%.*}
for ((s=0; s<=DUR; s+=62)); do
  ffmpeg -v error -y -ss $s -t 62 -i "$OUT/audio48k.wav" -lavfi "pan=mono|c0=0.5*c0-0.5*c1,showspectrumpic=s=1800x400:legend=1:scale=log:fscale=log:stop=16000" "$OUT/side_$s.png"
done
echo "done -> $OUT"
