"""Mean colour of the outer 2% of a frame (averaged in linear light), as hex and OKLCH.
Usage: python3 edge_colour.py <frame.png> [<frame.png> …]
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import colour  # noqa: E402
from PIL import Image  # noqa: E402

for path in sys.argv[1:]:
    im = Image.open(path).convert("RGB")
    W, H = im.size
    b = max(2, int(0.02 * min(W, H)))
    data = im.tobytes()  # RGB, row-major
    s, n = [0.0, 0.0, 0.0], 0
    for y in range(H):
        xs = range(W) if y < b or y >= H - b else list(range(b)) + list(range(W - b, W))
        for x in xs:
            k = (y * W + x) * 3
            for i in range(3):
                s[i] += colour.dec(data[k + i] / 255)
            n += 1
    lin = [v / n for v in s]
    L, C, h = colour.oklch(lin)
    print(f"{path}: {colour.hex_from_linear(lin)} oklch({L:.3f} {C:.3f} {h:.1f})")
