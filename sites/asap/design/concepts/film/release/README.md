# ASAP films: the cuts as rendered on 2026-12-02

Drafts for review. Voices are synthetic scratch tracks (Piper) and the music is a placeholder; neither is cleared
for public use. Product screens are recordings of the Acme Operations demo workspace.

| File | What it is | Length |
|---|---|---|
| `asap-film-animatic-1080p.mp4` | Film 1, "One line": no people | 85 s |
| `asap-two-clicks-animatic-1080p.mp4` | Film 2, "Two clicks", first cut: people drawn as one line | 51 s |
| `asap-two-clicks-3d-v1-1080p.mp4` | Film 2, 3D cut: three 3D characters in a server room | 51 s |

## State of the 3D cut (v1)

- Shots were rendered at 1280×720, 14 samples, and **every 2nd or 4th frame only** (the machine was about to shut
  down); the frames between are blends. Rendering every frame takes about 90 minutes on 16 cores:
  `../tools3d/render3d.sh` with `STEP=1`, then `../tools3d/assemble3d.sh v2`.
- The scripts in `../tools3d/` were written for a temporary folder: set `S` (work folder) at the top of each before
  running. `S/bl/home` is a Blender home with the MPFB add-on and the MakeHuman CC0 asset pack (how to make it:
  section 6 of `../../../notes/ad-people-plan-2026-12-02.md`); `S/mix2.wav` is `../audio2/mix2.wav`.
- Sources: `../../../assets/src/office_scene.py` (room, people, motion, cameras), `../two-clicks-3d.html` (edit),
  `../score-two-clicks.py` (sound), `../audio2/` (the voice lines and the mix).
- The people are 3D characters (MakeHuman via MPFB, CC0 assets), not AI-generated photos, and the end card says so.
  `MEDIA_BRIEF.md` says generated people are never shown as staff or customers: whether that covers these
  characters is the owner's call.
