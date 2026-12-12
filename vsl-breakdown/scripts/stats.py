"""Numbers for the breakdown: shots, pacing, speech rate, music bed, SFX swells.
Usage: python3 stats.py <out_dir> [cut_threshold=0.25]
Needs scene.txt, yavg.txt, transcript.json, audio48k.wav in <out_dir> (from frames.sh + transcribe.py).
Only numpy required.
"""
import re, sys, json, wave, statistics
import numpy as np

D = sys.argv[1]; TH = float(sys.argv[2]) if len(sys.argv) > 2 else 0.25

def parse(f, key):
    t, v, cur = [], [], None
    for l in open(f):
        m = re.search(r'pts_time:([\d.]+)', l)
        if m: cur = float(m.group(1))
        m = re.search(key + r'=([\d.]+)', l)
        if m: t.append(cur); v.append(float(m.group(1)))
    return t, v

# --- Shots -------------------------------------------------------------
t, s = parse(f'{D}/scene.txt', 'scene_score'); _, y = parse(f'{D}/yavg.txt', 'YAVG')
dur = t[-1]
cuts = [0.0]
for ti, si in zip(t, s):
    if si > TH and ti - cuts[-1] > 0.25: cuts.append(ti)
open(f'{D}/cuts.txt', 'w').write('\n'.join(f'{c:.3f}' for c in cuts))
d = [b - a for a, b in zip(cuts, cuts[1:] + [dur])]
print(f'frames {len(s)}  shots {len(cuts)}  avg {sum(d)/len(d):.2f}s  median {statistics.median(d):.2f}s  min {min(d):.2f}s  max {max(d):.2f}s')
longest = max(range(len(d)), key=lambda i: d[i])
print(f'longest shot {cuts[longest]:.1f}-{cuts[longest]+d[longest]:.1f}s')
print('cuts per 10 s:', ' '.join(f'{w}:{sum(1 for c in cuts if w <= c < w+10)}' for w in range(0, int(dur)+1, 10)))
print(f'brightness mean {sum(y)/len(y):.1f}/255')

# --- Speech --------------------------------------------------------------
tr = json.load(open(f'{D}/transcript.json'))
w = [x for seg in tr for x in seg['words']]
gaps = [b[0] - a[1] for a, b in zip(w, w[1:])]
print(f'words {len(w)}  wpm {len(w)/(w[-1][1]-w[0][0])*60:.0f}  gaps>0.4s {sum(g>0.4 for g in gaps)}  max gap {max(gaps):.2f}s')

# --- Music bed + sweeteners ----------------------------------------------
wv = wave.open(f'{D}/audio48k.wav'); sr = wv.getframerate()
x = np.frombuffer(wv.readframes(wv.getnframes()), dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768
mid = x.mean(1); side = (x[:, 0] - x[:, 1]) / 2
hop = int(sr * 0.05)
def rms(a):
    n = len(a) // hop; a = a[:n*hop].reshape(n, hop); return 20*np.log10(np.sqrt((a**2).mean(1)) + 1e-9)
R = rms(mid)
speech = np.zeros(len(R), bool)
for a, b, _ in w: speech[int(a/0.05):int(b/0.05)+1] = True
print(f'level while speaking {np.median(R[speech]):.1f} dBFS, between words {np.median(R[~speech]):.1f} dBFS (bed/room)')
for t0 in range(0, int(dur)+1, 15):
    sl = slice(int(t0/0.05), int((t0+15)/0.05)); g = R[sl][~speech[sl]]
    if len(g): print(f'  {t0:4d}s between-word level {np.median(g):6.1f} dBFS')

N = 4096; hop2 = int(sr*0.02); f = np.fft.rfftfreq(N, 1/sr); band = (f > 25) & (f < 400)
e = np.array([np.abs(np.fft.rfft(side[i:i+N]*np.hanning(N)))[band].sum() for i in range(0, len(side)-N, hop2)])
e = 20*np.log10(e + 1e-9)
ev = np.convolve(e, np.ones(5)/5, 'same') - np.convolve(e, np.ones(150)/150, 'same')
pk, i = [], 0
while i < len(ev):
    if ev[i] > 8:
        j = i
        while j < len(ev) and ev[j] > 3: j += 1
        pk.append(i*0.02 + ev[i:j].argmax()*0.02); i = j
    else: i += 1
on_cut = sum(1 for p in pk if min(abs(p-c) for c in cuts) < 0.4)
print(f'low-end swells (whoosh/impact estimate) {len(pk)}, ~1 every {dur/max(len(pk),1):.1f}s, {on_cut} within 0.4s of a hard cut')
print('  at:', ' '.join(f'{p:.1f}' for p in pk))
