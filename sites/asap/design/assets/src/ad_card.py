"""Brand film, step 1 (runs on the host, needs Pillow and fontTools): static caption fonts and the end card.
Usage, from design/assets:  python3 src/ad_card.py
Writes raw/fonts/schibsted-700.ttf, raw/fonts/schibsted-500.ttf and renders/film/endcard.png (1280x800, transparent)."""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image, ImageDraw, ImageFont

os.makedirs("raw/fonts", exist_ok=True); os.makedirs("renders/film", exist_ok=True)
for wght in (500, 700):
    f = TTFont("../concepts/fonts/schibsted-2.woff2"); f.flavor = None
    instancer.instantiateVariableFont(f, {"wght": wght}, inplace=True); f.save("raw/fonts/schibsted-%d.ttf" % wght)
m = TTFont("../concepts/fonts/plexmono-2.woff2"); m.flavor = None; m.save("raw/fonts/plexmono-500.ttf")

W, H, SS = 1280, 800, 4
im = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
# the through-line mark, from the brand board (120 x 120 grid)
A = [(21, 104), (50, 16), (70, 16), (99, 104), (80.5, 104), (60, 41.5), (39.5, 104)]
k = 1.5 * SS; ox, oy = W * SS / 2 - 60 * k, 190 * SS
P = lambda x, y: (ox + x * k, oy + y * k)
d.polygon([P(*p) for p in A], fill=(255, 255, 255, 255))
d.rounded_rectangle([P(10, 66), P(110, 80)], radius=7 * k, fill=(142, 162, 255, 255))
for cx in (10, 110): d.ellipse([P(cx - 9.5, 73 - 9.5), P(cx + 9.5, 73 + 9.5)], fill=(142, 162, 255, 255))
bold = ImageFont.truetype("raw/fonts/schibsted-700.ttf", 104 * SS); med = ImageFont.truetype("raw/fonts/schibsted-500.ttf", 30 * SS)
mono = ImageFont.truetype("raw/fonts/plexmono-500.ttf", 17 * SS)
def centre(text, font, y, fill, track=0):
    w = d.textlength(text, font=font) + track * (len(text) - 1); x = (W * SS - w) / 2
    if not track: d.text((x, y), text, font=font, fill=fill); return
    for ch in text: d.text((x, y), ch, font=font, fill=fill); x += d.textlength(ch, font=font) + track
centre("ASAP", bold, 400 * SS, (255, 255, 255, 255), track=-3 * SS)
centre("Built to think in milliseconds.", med, 540 * SS, (190, 196, 208, 255))
centre("EARLY ACCESS IS OPEN", mono, 620 * SS, (142, 162, 255, 255), track=2 * SS)
im.resize((W, H), Image.LANCZOS).save("renders/film/endcard.png"); print("ok")
