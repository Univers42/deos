"""Map where ivory text can sit on a render: per cell, WCAG contrast of #efe7d8 against the brightest pixel (95th pct)."""
import sys
from PIL import Image
def lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def Y(p): return 0.2126 * lin(p[0]) + 0.7152 * lin(p[1]) + 0.0722 * lin(p[2])
iv = Y((0xef, 0xe7, 0xd8))
im = Image.open(sys.argv[1]).convert("RGB")
cols, rows = int(sys.argv[2]), int(sys.argv[3])
im = im.resize((cols * 8, rows * 8))
data, stride = im.tobytes(), cols * 8 * 3  # RGB, row-major


def px(x, y):
    k = y * stride + x * 3
    return data[k], data[k + 1], data[k + 2]


print(f"{sys.argv[1]}: {cols}x{rows} cells; digit = floor(contrast of ivory vs 95th-pct pixel), capped 9")
for r in range(rows):
    line = ""
    for c in range(cols):
        ys = sorted(Y(px(c * 8 + i, r * 8 + j)) for i in range(8) for j in range(8))
        y95 = ys[int(len(ys) * 0.95)]
        cr = (iv + 0.05) / (y95 + 0.05)
        line += str(min(9, int(cr)))
    print(f"{100*r//rows:3d}% {line}")
