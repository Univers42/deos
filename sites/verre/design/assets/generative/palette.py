"""R3 (knowledge/craft/brand-languages.md): quantise renders to 8 colours, print hex, share and OKLCH."""
import sys
from PIL import Image
import colour as c
for p in sys.argv[1:]:
    im = Image.open(p).convert("RGB"); im.thumbnail((256, 256))
    q = im.quantize(colors=8, method=Image.Quantize.MEDIANCUT); pal = q.getpalette(); n = im.width * im.height
    counts = q.getcolors()
    if pal is None or counts is None:
        sys.exit(f"{p}: no palette after quantize")
    print(p)
    for count, idx in sorted(counts, reverse=True):
        assert isinstance(idx, int)  # a "P" image: the colour is a palette index
        r, g, b = pal[idx * 3:idx * 3 + 3]; h = f"#{r:02x}{g:02x}{b:02x}"
        print(f"  {h} {100 * count / n:5.1f}%  {c.css_oklch(c.linear_from_hex(h))}")
