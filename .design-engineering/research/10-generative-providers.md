# Generative providers & the object→video→frames pipeline (condensed)

Source: the `abacus-pipeline` research teammate, 2026-11-08. Each claim has its URL. Items marked UNVERIFIED came from search snippets only.

## Abacus.AI ChatLLM / "Abacus AI Agent" (formerly DeepAgent)
- **Bundles:** about 20 image models (GPT Image 2.x, Nano Banana Pro/2, FLUX.2 Pro, Seedream 5, Midjourney, Ideogram 3, Recraft, Qwen Image Edit) and about 20 video models (Seedance 2.5, Veo 3.1, Kling O3/v3, Wan 3.0, Hailuo 2, Luma), with a "Start + End Frame" mode. https://studio.abacus.ai/faq
- **Hosting:** builds and hosts sites on `*.abacusai.app` or a custom domain, included up to 25k credits/month. Exporting the code is not documented (UNVERIFIED claim on X). https://abacus.ai/help/chatllm-ai-super-assistant/deepagent-apps-deployment
- **Pricing:** Basic is $10/mo with 20k credits and 3 agent conversations. Pro is $20/mo with 30k credits. Per-model credit costs aren't published. https://abacus.ai/pricing
- **Its edge over Claude Code:** one subscription combines the generators, the agent and hosting.
- **Its costs:** opaque credits, lock-in, and client photos leave the machine. That conflicts with the user's data rule unless they opt in.

## Pipeline: product photo → scroll-scrubbed frames
1. Generate a hero still whose background exactly matches the page background (otherwise there's a seam), then edit it into an end frame (exploded view, X-ray).
2. Generate a video in start+end-frame mode (Kling 3.0 / Veo 3.1). At 24 fps, 8 s gives about 192 frames. https://www.chaseai.io/blog/claude-code-nano-banana-2-3d-scroll-websites, https://learnwithhasan.com/guide/ai-video-scroll-animation-page/
3. Extract frames: `ffmpeg -i hero.mp4 -vf "fps=24,scale=1920:-2" -c:v libwebp -quality 82 frames/f_%04d.webp`
4. Scrub on a canvas: GSAP `scrub` + `snap:"frame"` + drawImage (https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/). An alternative is video `currentTime` with a `-g 8` keyframe re-encode (849 KB vs 4 MB for WebP), which needs HTTP 206 Range support. Total budget: about 10 MB at most, plus a reduced-motion poster.
- **Steps Claude Code can't do natively:** the hero still, the end-frame edit, image→3D, and image→video. It can do everything else.

## Local / free alternatives (official repos)
| Step | Option | VRAM | Licence |
|---|---|---|---|
| Image | Qwen-Image | n/a | Apache-2.0 |
| Image | FLUX.1 schnell / FLUX.2 klein 4B | ~13 GB | Apache-2.0 (FLUX dev = non-commercial) |
| Edit | Qwen-Image-Edit-2511 | ~4 GB with offload (community claim) | Apache-2.0 |
| Image→3D | TRELLIS.2 | ≥ 24 GB | MIT |
| Image→3D | TripoSR / SF3D | ~6 GB | MIT / free under $1M revenue |
| Image→3D | Hunyuan3D-2.1 | 10–29 GB | **not licensed in EU/UK/KR** |
| Video | Wan2.1 FLF2V (first–last frame) | 8 GB for the 1.3B model | Apache-2.0 |
| Video | FramePack | ≥ 6 GB | Apache-2.0 |
| Video | HunyuanVideo-1.5 | 14 GB with offload | **not licensed in EU/UK/KR** |
| 3D render | Blender 5.2.2 (installed): `blender -b f.blend -o //frames/f_#### -F PNG -a` | CPU/GPU | GPL (outputs are yours) |

## MCP connectors for generators (all optional; the user must opt in)
- ComfyUI official, AGPL-3.0: https://github.com/Comfy-Org/comfy-mcp
- fal: `https://mcp.fal.ai/mcp-relay` (UNVERIFIED snippet)
- Replicate: mcp.replicate.com
- Higgsfield: `https://mcp.higgsfield.ai/mcp`, OAuth, paid plan
- Blender MCP: https://github.com/ahujasid/blender-mcp, MIT. **Its socket runs arbitrary Python with no auth, so keep it on localhost only.**
- The local GPU's capacity is unknown; check it with `nvidia-smi`.

## Teammate proposal adopted into the plan
- `knowledge/foundations/art-mathematics.md`: what is measurable, a style option, or a myth (scales, OKLCH, light, rhythm, motion).
- `recipes/scenery-*`: token-bound generative backdrops with a deterministic frame hook for `deos frames render`.
- Engine additions:
  - `tokens check`: monotonic OKLCH lightness per ramp, and one consistent direction for shadow offsets.
  - Lint: flag `linear` easing on UI motion.
  - Critic anti-pattern: the "generic shader demo".
