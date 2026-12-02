"""Placeholder sound for the "Two clicks" animatic: a synthesized score plus the scratch voices, ducked under each line.
Not the final music: it marks where the sound changes (the noise, the line, the pulse, the question, the resolve) so the
cut can be judged with sound. Replace with licensed or commissioned music and human voices (see the plan).

Usage: python3 score-two-clicks.py <vo dir with n0.wav … c4.wav> <out.wav>
Voice start times are in VO below; they match the supers in two-clicks.html.
"""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt

SR, DUR = 48000, 50.8
LIT, PROD, TALK, CHAIN, STATEMENT, MARK = 13.5, 15.5, 27.5, 30.5, 41.1, 45.3
VO = {'c1': 3.7, 'c2': 6.9, 'n0': 10.5, 'n1': 13.8, 'n2': 16.4, 'n3': 22.2, 'c3': 27.9, 'c4': 29.45, 'n4': 31.6, 'n5': 35.2,
      'n6': 38.6, 'n7': 41.6, 'n8': 47.6}
N = int(SR * DUR); t = np.arange(N) / SR
rng = np.random.default_rng(11)
L = np.zeros(N); R = np.zeros(N)

def ss(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); sig = sig[: max(0, N - i)]
    L[i:i + len(sig)] += sig * gain * np.sqrt(0.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(0.5 * (1 + pan))
def hz(note): return 440 * 2 ** ((note - 69) / 12)
def env(n, a, r):
    e = np.ones(n); ka, kr = int(a * SR), int(r * SR)
    if ka: e[:ka] = np.linspace(0, 1, ka)
    if kr: e[-kr:] *= np.linspace(1, 0, kr)
    return e
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)

# --- 1. the noise (0 → the line): one notification per small action, more and more of them; a rising hum ---
times = np.sort(np.concatenate([[0.5, 0.85, 1.2, 1.5, 1.85, 2.15, 2.45, 3.9, 4.3, 4.7, 6.9, 7.4], 10.2 + np.arange(12) * 0.17, rng.uniform(10.5, 13.3, 16)]))
for at in times:
    n = int(0.22 * SR); x = np.arange(n) / SR; f = hz(rng.choice([76, 79, 81, 83, 84, 88]))
    blip = (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 1.5 * x)) * np.exp(-x * 22)
    add(blip, at, 0.06 + 0.05 * ss(4, 13, at), rng.uniform(-0.8, 0.8))
hum = lp(rng.standard_normal(N), 180) * ss(2, LIT - 0.2, t) * (1 - ss(LIT - 0.1, LIT + 0.05, t)) * 0.5
L += hum; R += hum

# --- 2. the line: a bright sweep that follows the light along it, then a pad that carries the rest ---
n = int(1.9 * SR); x = np.arange(n) / SR
sweep = np.sin(2 * np.pi * (500 * x + 420 * x * x)) * np.exp(-x * 1.6) * env(n, 0.03, 0.5)
add(sweep, LIT, 0.10, -0.6); add(sweep, LIT + 0.05, 0.10, 0.6)
CHORDS = [(LIT, [45, 52, 57, 61, 64]), (21.6, [42, 49, 54, 57, 61]), (TALK, [38, 45, 50, 54, 57]), (CHAIN, [45, 52, 57, 61, 64]),
          (34.5, [42, 49, 54, 57, 61]), (37.9, [38, 45, 50, 54, 57]), (STATEMENT, [40, 47, 52, 56, 59]), (MARK, [45, 52, 57, 61, 64, 69])]
for i, (a, notes) in enumerate(CHORDS):
    b = CHORDS[i + 1][0] if i + 1 < len(CHORDS) else DUR
    n = int((b - a + 1.5) * SR); x = np.arange(n) / SR; pad = np.zeros(n)
    for j, m in enumerate(notes):
        for det in (-0.12, 0.12):
            pad += np.sin(2 * np.pi * hz(m + det) * x + j) / (1 + 0.35 * j)
    pad = lp(pad, 1600) * env(n, 1.4, 1.5) / len(notes)
    add(pad, a, 0.16, -0.25); add(pad * 0.9, a + 0.013, 0.16, 0.25)

# --- 3. the pulse (96 BPM): under the product, gone for the question, back and fuller when the others join ---
beat = 60 / 96
for at in np.arange(PROD, STATEMENT - 0.3, beat):
    level = ss(PROD, PROD + 2, at) * (1 - 0.85 * (ss(TALK - 0.6, TALK, at) - ss(CHAIN - 0.2, CHAIN + 0.4, at))) * (1 - ss(37.9, STATEMENT - 0.3, at) * 0.6)
    n = int(0.35 * SR); x = np.arange(n) / SR
    kick = np.sin(2 * np.pi * (48 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 9)
    add(kick, at, 0.22 * level)
    clk = hp(rng.standard_normal(int(0.03 * SR)), 2500) * np.exp(-np.arange(int(0.03 * SR)) / SR * 160)
    add(clk, at + beat / 2, 0.06 * level, rng.uniform(-0.4, 0.4))
    if CHAIN < at < 34.5: add(clk, at + beat / 4, 0.04, rng.uniform(-0.5, 0.5)); add(clk, at + 3 * beat / 4, 0.04, rng.uniform(-0.5, 0.5))
# a screen coming on: one soft note each (hers with the line, then accounts, then the warehouse)
for at, m in ((LIT + 1.2, 76), (32.2, 81), (33.2, 85)):
    n = int(1.2 * SR); x = np.arange(n) / SR
    add(np.sin(2 * np.pi * hz(m) * x) * np.exp(-x * 4) * env(n, 0.01, 0.2), at, 0.07)

# --- 4. the mark: a bell as the word lands, then a quiet tail ---
for d, m in ((0, 81), (0.06, 88), (0.12, 93)):
    n = int(3.5 * SR); x = np.arange(n) / SR
    bell = (np.sin(2 * np.pi * hz(m) * x) + 0.3 * np.sin(2 * np.pi * hz(m) * 2.76 * x) * np.exp(-x * 3)) * np.exp(-x * 1.4)
    add(bell, MARK + 0.3 + d, 0.06)

music = np.stack([L, R], 1)
music *= (1 - ss(DUR - 1.2, DUR, t))[:, None]

# --- the voices, and the music ducked under them ---
voice = np.zeros(N); duck = np.zeros(N)
for k, at in VO.items():
    sr, v = wavfile.read(f'{sys.argv[1]}/{k}.wav'); v = v.astype(np.float64) / 32768
    v = resample_poly(v, SR, sr); v *= 0.5 / max(1e-9, np.sqrt(np.mean(v[np.abs(v) > 0.02] ** 2))) * 0.2   # the four voices at one level
    i = int(at * SR); v = v[: N - i]
    voice[i:i + len(v)] += v; duck[i:i + len(v)] = 1
k = int(0.25 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')
mix = music * (1 - 0.45 * duck)[:, None] + 0.9 * voice[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.89
wavfile.write(sys.argv[2], SR, (mix * 32767).astype(np.int16))
print('wrote', sys.argv[2], f'{DUR}s')
