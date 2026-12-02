# ASAP advert with people: "Two clicks" (2026-12-02)

> Two cuts exist: the drawn one (sections 1–5) and the 3D one (section 6), which is the current direction.

Follows `brand-film-2026-12-02.md`. That film ("One line") has no people in it. This one has three, and it was made
at zero cost with the tools already in this repository. Source: `concepts/film/two-clicks.html`.

## 1. Decisions

- **Zero budget.** No paid generator, no new account. Everything is rendered on this machine.
- **The people are drawn, not generated.** `MEDIA_BRIEF.md` says generated people are never shown as staff or
  customers, and this machine has no GPU. So the three people are an illustration: each is one continuous outline
  drawn by the brand's own line. Nobody can mistake them for real staff, so no "AI-generated" label is needed. The
  end card still says what is what: *"People drawn · screens recorded from the product"*.
- **Every readable screen is a real recording** of the Acme Operations demo workspace, with its status chip.
- **The story shape is Base44's "It's App to You":** one office, one small event, and the others go and do the same.
  Nothing found says that spot uses generated people; it reads as filmed with actors. Its reach came from media
  spend, not from the production method.
- **Dropped: the paid route** (Eromify, photoreal AI people). It cost money, it broke the MEDIA_BRIEF rule above,
  and in the EU a realistic synthetic person in an advert needs a visible label (AI Act, Article 50, as read from
  secondary guides). Kept here only so that nobody plans it twice.

## 2. The film: 50.8 seconds, 1920×1080, 25 fps

Three people on one line: Operations, Accounts, Warehouse. They have roles, not names, and they are not customers.

| Time | Picture | Voice | On screen |
|---|---|---|---|
| 0–3.2 | A grey line runs in and draws Operations at her desk. Small actions pop up around her; her shoulders rise | | "Monday, 9:02." |
| 3.2–6.2 | The line runs on to Accounts. Three versions of one address | Accounts: "Which address is right? I have three." | the line, as a quote |
| 6.2–9.9 | On to the Warehouse. Two stock counts | Warehouse: "System says forty. Shelf says twelve." | the line, as a quote |
| 9.9–13.5 | All three, one line, more and more small actions above them | "Spread across tools that were never made to talk to each other." | the same |
| 13.5–15.5 | A light travels the line and through each person. The actions fall onto it and are gone. Shoulders drop | "ASAP runs one line through them." | the same |
| 15.5–21.6 | Operations on the left, the product on the right: tables from two engines side by side | "One place. Your data stays where it lives." | chip: Available |
| 21.6–27.5 | The assistant; an agent proposes three changes | "Ask an agent. It proposes. You decide." | chip: Available; the card is marked Illustration |
| 27.5–30.5 | Accounts has walked over. Two people, one screen | Accounts: "It asked first?" Operations: "It always asks." | the lines, as quotes |
| 30.5–34.5 | He goes back to his desk. His screen comes on, then the Warehouse's | "What takes two clicks happens here." | the same |
| 34.5–37.9 | The Warehouse on the left, permissions on the right | "Who sees what, down to a single field." | chip: Available |
| 37.9–41.1 | All three, lit, calm. Steam still rises from her cup | "Same Monday. Quieter." | the same |
| 41.1–45.3 | The statement on black | "Do the everyday in ASAP. Go deep in the tool built for it." | the statement |
| 45.3–50.8 | The site's own 3D mark, then the word | "ASAP. Early access is open." | "Early access is open" · `[ASAP domain]` · "People drawn · screens recorded from the product" |

It works muted: every spoken line is also on screen.

## 3. How it is made (all free, all local)

| Part | Tool | File |
|---|---|---|
| People, line, chips, camera, words | HTML, SVG and CSS on one deterministic timeline | `concepts/film/two-clicks.html` |
| Product shots | recordings already in `concepts/motion/media`, trimmed by `build-media.sh` | `concepts/film/media/p-*.mp4` |
| The mark | the site's three.js opening, rendered by `render-journey.mjs` | `concepts/film/media/j-mark.mp4` |
| Frames | Playwright + Chrome step the timeline | `concepts/film/render.mjs --page film/two-clicks.html` |
| Voices (scratch) | Piper, four free voices: lessac (narrator), alan (Accounts), alba (Warehouse), amy (Operations) | `rhasspy/piper-voices` v1.0.0 |
| Score (scratch) | numpy and scipy | `concepts/film/score-two-clicks.py` |
| Encode | ffmpeg in the `asap-tools:1` image | |

### Rebuild

```sh
# from sites/asap/design/concepts; media/ must exist (see brand-film-2026-12-02.md, "Rebuild the animatic")
node film/serve.mjs 8766 &
node film/render.mjs /tmp/film/frames2 --page film/two-clicks.html      # or four parts at once: --part 1/4 … 4/4
python3 film/score-two-clicks.py /tmp/film/vo2 /tmp/film/mix2.wav       # vo2 holds n0…n8 and c1…c4 .wav
ffmpeg -framerate 25 -i /tmp/film/frames2/f%04d.jpg -i /tmp/film/mix2.wav -c:v libx264 -crf 18 -pix_fmt yuv420p \
  -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a aac -b:a 160k -shortest -movflags +faststart asap-two-clicks-animatic.mp4
```

Voice lines, one per file, `id|voice|text`:

```
c1|en_GB-alan-medium|Which address is right? I have three.
c2|en_GB-alba-medium|System says forty. Shelf says twelve.          (--length_scale 0.9)
n0|en_US-lessac-medium|Spread across tools that were never made to talk to each other.
n1|en_US-lessac-medium|ASAP runs one line through them.
n2|en_US-lessac-medium|One place. Your data stays where it lives.
n3|en_US-lessac-medium|Ask an agent. It proposes. You decide.
c3|en_GB-alan-medium|It asked first?
c4|en_US-amy-medium|It always asks.
n4|en_US-lessac-medium|What takes two clicks happens here.
n5|en_US-lessac-medium|Who sees what, down to a single field.
n6|en_US-lessac-medium|Same Monday. Quieter.
n7|en_US-lessac-medium|Do the everyday in ASAP. Go deep in the tool built for it.
n8|en_US-lessac-medium|ASAP. Early access is open.
```

## 4. Rules the film keeps

1. The people are staff of the fictional Acme Operations, drawn. No testimonial, no name, no real company.
2. Only verified capabilities, each with its status chip.
3. The approval card is an illustration and says so, until a real capture replaces it.
4. No logos of other companies; tool names appear as words only.
5. The chips on screen are invented office chores ("Unit 4 / Unit 14 / Unit 41", "40 in stock / 12"), not data
   from any real workspace.

## 5. Before a final cut

- Human voices in English, Spanish and French; check the licence of each Piper voice before any public use of the
  scratch track (the model cards point to their sources; amy is CC BY 4.0).
- Licensed or commissioned music.
- A real recording of the agent approval, and of one address corrected once across two tables.
- The domain for the end card.
- A 9:16 cut. The timeline's camera is data (`CAM`), so a vertical version is a second camera table and stacked copy,
  not a crop.
- Shorts ("One thing", 15–20 s each): one question from one of the three people, one answer on a real screen, the mark.
  The first to run: Warehouse asks "Does the calendar work yet?" and the answer is "Not yet. It says so.", with the
  In development chip.

## 6. The 3D cut (same day, later): `concepts/film/two-clicks-3d.html`

The drawn people were turned down: the brief became **realistic 3D people in a room with servers**, still at zero
cost. So the same film exists a second time with the same clock, words and sound, and 3D pictures.

- **Decision on `MEDIA_BRIEF.md`.** Its rule ("generated people are never shown as staff or customers") was raised
  and the owner chose 3D characters. They are computer-modelled figures, not AI-generated photos of people, they play
  staff of the fictional Acme Operations, and the end card says *"People: 3D characters · screens: recorded from the
  product"*. If the brief's rule is meant to cover them too, the drawn cut is the one that complies.
- **People:** MPFB 2 (MakeHuman for Blender, the `mpfb` extension from extensions.blender.org) with the MakeHuman
  system asset pack. Code GPL, assets CC0. No account, no payment, no GPU.
- **Set:** `assets/src/office_scene.py`: a night operations room, thirteen server racks with status lights (amber
  and red before, steady cobalt after), the brand line as a strip of light on the wall and the floor, an ASAP sign,
  two desks, a pallet. The laptop screen carries a frame of a real product recording.
- **Render:** Blender 4.5 LTS, Cycles on the CPU, 1280×720, 14 samples with denoising, 4 bounces: about 8 s a frame
  on 16 cores, 671 frames. Upscaled to 1080p at the encode. (32 samples and 6 bounces looked the same and cost 15 s.)

| Shot | Film time | Picture |
|---|---|---|
| s1 | 0–3.3 | Operations at her laptop, close. She glances at her phone |
| s2 | 3.2–6.3 | Accounts raises a hand with his question |
| s3 | 6.2–10.0 | Warehouse, standing, tablet in hand |
| s4 | 9.9–15.6 | Wide: the three of them and the wall of servers. At 13.5 the line lights from left to right |
| s5 | 15.5 (still) | Over her shoulder, the product on her laptop. It sits behind the product recordings |
| s6 | 27.4–30.6 | Accounts has walked over; two people, one screen |
| s7 | 30.5–34.6 | Wide: he is back at his desk; his screen comes on, then the tablet |
| s8 | 34.5 (still) | Warehouse, behind the permissions recording |
| s9 | 37.8–41.4 | Wide, everything lit and calm |

The small task chips, the supers, the product pane, the statement and the mark are HTML over the 3D clips, as in the
drawn cut.

### Rebuild the 3D cut

```sh
# once: a Blender home with the people add-on and its assets (HOME=$B; about 300 MB)
docker run --rm -e HOME=/h -v $B:/h asap-tools:1 sh -c 'blender -b --online-mode --command extension sync && blender -b --online-mode --command extension install -s -e mpfb'
curl -LO https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip
unzip makehuman_system_assets_cc0.zip -d $B/.config/blender/4.5/extensions/.user/blender_org/mpfb/data

# each shot (s1 … s9); frames that exist are skipped, so a stopped render picks up where it was
docker run --rm -e HOME=/h -v $B:/h -v $W:/w -v $PWD/assets/src:/src:ro -v $PWD/assets/raw/fonts:/fonts:ro asap-tools:1 \
  blender -b -P /src/office_scene.py -- --shot s4 --res 1280x720 --samples 14 --bounces 4 --out /w/shots/s4 \
  --screen /w/screen-engines.png --font /fonts/schibsted-700.ttf      # screen-engines.png: one frame of media/p-engines.mp4

# frames -> concepts/film/media/o-s1.mp4 … (all-intra, so the timeline can seek them), o-s5.jpg and o-s8.jpg
ffmpeg -framerate 25 -i $W/shots/s4/f%04d.png -vf scale=1920:1080:flags=lanczos -c:v libx264 -g 1 -crf 15 -pix_fmt yuv420p media/o-s4.mp4

node film/render.mjs /tmp/film/frames3 --page film/two-clicks-3d.html   # then the same ffmpeg mux as above, with the same mix2.wav
```

### State of v1 (2026-12-02, evening)

- The finished files are tracked in `concepts/film/release/` (see its README); the scripts that drove the render
  are in `concepts/film/tools3d/`, the voice lines and the mix in `concepts/film/audio2/`.
- v1 was cut against a shutdown: the wide shot s4 has every 2nd frame, the other shots every 4th, and the frames
  between are blends (`tools3d/encode.sh`). A full render at every frame is about 90 minutes.
- The close shots have a soft light beside the lens (`--eye`, 14 W) and heads held higher than a real typist's, so
  that the eyes read. Without them the eye sockets went black.

### What is weak in the 3D cut, said plainly

- The characters are MakeHuman figures: correct proportions, real cloth and skin shaders, but game-level faces and
  card hair. They read as 3D characters, not as filmed people. Getting closer needs scanned heads or a GPU.
- Motion is posed by script (typing, a glance, a raised hand, a jaw that opens on the line). There is no motion
  capture and no lip-sync beyond the jaw.
- The approval card is still an illustration.
