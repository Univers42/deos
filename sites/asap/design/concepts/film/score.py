"""Placeholder sound for the brand film animatic: a synthesized score plus the scratch voice, ducked under each line.
Not the final music: it only marks where the sound changes (noise, the line, the pulse, the resolve) so the cut can be
judged with sound. Replace with a licensed or commissioned track and a human voice (see the brief).

Usage: python3 score.py <vo dir with v01.wav … v14.wav> <out.wav>
Voice start times are in VO below; they match the supers in film.html.
"""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt

SR, DUR = 48000, 85.2
VO = {'v01': 0.8, 'v02': 4.3, 'v03': 10.8, 'v04': 14.6, 'v05': 24.0, 'v06': 32.2, 'v07': 38.9, 'v08': 44.1, 'v09': 49.0,
      'v10': 55.1, 'v11': 59.9, 'v12': 64.8, 'v13': 72.2, 'v14': 80.0}
N = int(SR * DUR); t = np.arange(N) / SR
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N)

def ss(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); sig = sig[: max(0, N - i)]
    L[i:i + len(sig)] += sig * gain * np.sqrt(0.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(0.5 * (1 + pan))
def hz(note): return 440 * 2 ** ((note - 69) / 12)
def env(n, a, r):  # attack / release in seconds, sustain between
    e = np.ones(n); ka, kr = int(a * SR), int(r * SR)
    if ka: e[:ka] = np.linspace(0, 1, ka)
    if kr: e[-kr:] *= np.linspace(1, 0, kr)
    return e
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)

# --- 1. the noise (0 → 14.4 s): soft notification blips, more and more of them, panned around; a rising hum ---
times = np.sort(np.concatenate([np.linspace(1.0, 14.0, 34) + rng.uniform(-0.25, 0.25, 34), rng.uniform(7, 14, 22)]))
for k, at in enumerate(times):
    n = int(0.22 * SR); x = np.arange(n) / SR; f = hz(rng.choice([76, 79, 81, 83, 84, 88]))
    blip = (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 1.5 * x)) * np.exp(-x * 22)
    add(blip, at, 0.05 + 0.05 * ss(4, 13, at), rng.uniform(-0.8, 0.8))
hum = lp(rng.standard_normal(N), 180) * ss(5, 14.2, t) * (1 - ss(14.3, 14.45, t)) * 0.5
L += hum; R += hum

# --- 2. the line (14.4 s): a bright sweep, then a pad that carries the rest of the film ---
n = int(1.2 * SR); x = np.arange(n) / SR
sweep = np.sin(2 * np.pi * (600 * x + 700 * x * x)) * np.exp(-x * 2.5) * env(n, 0.02, 0.4)
add(sweep, 14.4, 0.10, -0.6); add(sweep, 14.45, 0.10, 0.6)
CHORDS = [  # (start, notes): A, F#m, D, E, A — slow, warm, nothing busy
    (14.4, [45, 52, 57, 61, 64]), (31.4, [42, 49, 54, 57, 61]), (38.4, [45, 52, 57, 61, 64]), (48.6, [42, 49, 54, 57, 61]),
    (54.6, [38, 45, 50, 54, 57]), (59.6, [40, 47, 52, 56, 59]), (64.4, [45, 52, 57, 61, 64]), (71.6, [38, 45, 50, 54, 57]),
    (75.0, [40, 47, 52, 56, 59]), (77.0, [45, 52, 57, 61, 64, 69])]
for i, (a, notes) in enumerate(CHORDS):
    b = CHORDS[i + 1][0] if i + 1 < len(CHORDS) else DUR
    n = int((b - a + 1.5) * SR); x = np.arange(n) / SR; pad = np.zeros(n)
    for j, m in enumerate(notes):
        for det in (-0.12, 0.12):
            pad += np.sin(2 * np.pi * hz(m + det) * x + j) / (1 + 0.35 * j)
    pad = lp(pad, 1600) * env(n, 1.4, 1.5) / len(notes)
    add(pad, a, 0.16, -0.25); add(pad[::-1][::-1] * 0.9, a + 0.013, 0.16, 0.25)

# --- 3. the pulse (38.4 → 71.4 s, 96 BPM): a soft low beat and a key-click on the off-beat: the speed of the product ---
beat = 60 / 96
for k, at in enumerate(np.arange(38.4, 71.4, beat)):
    n = int(0.35 * SR); x = np.arange(n) / SR
    kick = np.sin(2 * np.pi * (48 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 9)
    add(kick, at, 0.22 * ss(38.4, 40.5, at))
    clk = hp(rng.standard_normal(int(0.03 * SR)), 2500) * np.exp(-np.arange(int(0.03 * SR)) / SR * 160)
    add(clk, at + beat / 2, 0.06 * ss(38.4, 41, at), rng.uniform(-0.4, 0.4))
    if at > 65.5:  # double time under "twelve point four milliseconds"
        add(clk, at + beat / 4, 0.045, rng.uniform(-0.5, 0.5)); add(clk, at + 3 * beat / 4, 0.045, rng.uniform(-0.5, 0.5))

# --- 4. the mark (77.2 s): a bell as the word lands, then a quiet tail ---
for d, m in ((0, 81), (0.06, 88), (0.12, 93)):
    n = int(3.5 * SR); x = np.arange(n) / SR
    bell = (np.sin(2 * np.pi * hz(m) * x) + 0.3 * np.sin(2 * np.pi * hz(m) * 2.76 * x) * np.exp(-x * 3)) * np.exp(-x * 1.4)
    add(bell, 77.3 + d, 0.06)

music = np.stack([L, R], 1)
music *= (1 - ss(DUR - 1.2, DUR, t))[:, None]

# --- the voice, and the music ducked under it ---
voice = np.zeros(N); duck = np.zeros(N)
for k, at in VO.items():
    sr, v = wavfile.read(f'{sys.argv[1]}/{k}.wav'); v = v.astype(np.float64) / 32768
    v = resample_poly(v, SR, sr); i = int(at * SR); v = v[: N - i]
    voice[i:i + len(v)] += v; duck[i:i + len(v)] = 1
k = int(0.25 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
mix = music * (1 - 0.45 * duck)[:, None] + 0.9 * voice[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.89
wavfile.write(sys.argv[2], SR, (mix * 32767).astype(np.int16))
print('wrote', sys.argv[2], f'{DUR}s')
