# Free cloud generators for hero media

Research teammate, every source fetched **2026-11-16** over a proxy. A fetch that failed once is marked UNVERIFIED and was
not retried. "Secondary" means a third-party page or a search snippet, not the vendor.
Scope: the asset-first spec (`docs/superpowers/specs/2026-11-16-deos-asset-first-design.md`, goal A3).
Constraints: free; the user's own account per service; nothing through an Anthropic-side connector; no local GPU.

## Verdict

| Media | Recommended free path | Output licence | Fallback |
|---|---|---|---|
| (a) photoreal still | **HF ZeroGPU → `Tongyi-MAI/Z-Image-Turbo`** (official Space, MCP-enabled), up to 2048x1152 | Apache-2.0 | **Cloudflare Workers AI FLUX.1-schnell** over REST (Apache-2.0, best data terms) |
| (b) alpha cut-out | generate the subject on a plain backdrop with (a), then **BiRefNet locally on CPU via `rembg`** (MIT code, MIT weights) | as (a) | BiRefNet on ZeroGPU (`ZhengPeng7/BiRefNet_demo`); Blender alpha render (spec A3) |
| (c) 3–6 s loop | **HF ZeroGPU → Wan 2.2 I2V-A14B** (`zerogpu-aoti/wan2-2-fp8da-aoti-faster`), animating the approved still; loop with ffmpeg | Apache-2.0 | `Lightricks/ltx-video-distilled` (higher res, but its licence requires an "AI-generated" disclosure) |

**Free cloud video tops out at about 832x480 (Wan) to 1280x704 (LTX).** That is enough for a soft, darkened or
partial-frame loop behind type, but not for a crisp full-bleed hero. A full-bleed loop still comes from Blender locally,
as VERRE's spec round already plans.

Excluded:
- **HF Inference Providers**: no credits for free accounts.
- **Google Gemini API**: no image or video on the free tier per secondary sources; free-tier data is used to improve
  products.
- **Together AI**: no free image endpoint.
- **Pollinations**: the free grants ended; no output terms.
- **Modal**: needs a card.
- **Consumer video apps** (Kling, Hailuo, Luma): web UI only; their free plans are watermarked and non-commercial.

## Comparison

| Backend | Free limit | Auth | MCP | Output licence | Data on the free tier | Size / length | Alpha |
|---|---|---|---|---|---|---|---|
| **HF ZeroGPU Spaces** | **5 GPU-min/day** on a free account (unauth 2, PRO 40); hard stop, no overage for free accounts | HF READ token (`HF_TOKEN`) or OAuth | yes: official HF MCP (MIT) and per-Space Gradio MCP endpoints | the model's licence (Z-Image, FLUX.1-schnell, Qwen-Image, Wan 2.2: Apache-2.0) | inputs run in the **Space owner's code**; HF privacy policy says nothing on inference retention | per Space (below) | no; BiRefNet Space or Qwen-Image-Layered |
| **Cloudflare Workers AI** | **10,000 Neurons/day**, ~100–170 FLUX.1-schnell images (derived); reset 00:00 UTC, then errors | API token (`CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`) | none for Workers AI; use REST | FLUX.1-schnell Apache-2.0; "You own … your Customer Content" | **no training, no retention** after the request | no width/height parameter documented; `steps` ≤ 8 | no |
| HF Inference Providers | **none for free users** | HF token | via HF MCP | per model | per provider | — | — |
| Google Gemini API | **no image or video model** on the free tier (secondary; official page 403) | API key | — | — | free tier: used to improve products, human reviewers (secondary quote) | — | — |
| Together AI | no free image model on the pricing page | API key | — | — | — | — | — |
| Pollinations | free Pollen ended 2026-07-10 (secondary); Quests only | key from enter.pollinations.ai | hosted, `gen.pollinations.ai/mcp/pollinations` | **not stated** | **not stated** | — | — |
| Kaggle notebooks | 30 GPU-h/week (secondary), T4-class | Kaggle API key | none | runs the open models, so their licences | Kaggle/Google terms (not fetched) | any, slow | via BiRefNet |
| Modal | $30/month credits, card on file (secondary) | token | — | open models | — | — | — |

## Hugging Face

### ZeroGPU quota (https://huggingface.co/docs/hub/spaces-zerogpu)

| Account | Daily GPU quota |
|---|---|
| Unauthenticated | 2 minutes |
| **Free account** | **5 minutes** |
| PRO | 40 minutes (extensible) |

- "Included daily quota resets exactly 24 hours after your first GPU usage." Remaining quota also sets queue priority.
- Only PRO, Team and Enterprise can go past the quota with credits ($1 per 10 min). **A free account just stops.**
- `xlarge` Spaces cost 2x: "a 45s **effective** task duration consumes 90s of quota".
- The API reports the hardware as `zero-a10g`, while the docs describe RTX Pro 6000 Blackwell halves; the label may be
  legacy (UNVERIFIED).
- Hosting your own ZeroGPU Space on a free account: up to 2, if the account is older than 30 days with a verified email.
  Duplicating an official Space under your own account puts the code that sees your prompts under your control.

### MCP

Sources:
- https://huggingface.co/docs/hub/hf-mcp-server
- https://huggingface.co/docs/hub/spaces-mcp-servers
- https://github.com/huggingface/hf-mcp-server
- https://www.gradio.app/guides/building-mcp-server-with-gradio

**Hub server.**
- Remote: `https://huggingface.co/mcp`. Claude Code: `claude mcp add hf-mcp-server -t http https://huggingface.co/mcp?login`
  for browser OAuth, or with `-H "Authorization: Bearer <token>"`.
- Spaces with an MCP badge are added as tools at https://huggingface.co/settings/mcp. "For ZeroGPU Spaces, your quota
  will be used when the tool is called." A READ token is required.
- The settings page has a "Dynamic Spaces" option that lets the assistant call any MCP Space on the fly. **Keep it off.**
- HF's own example: "your PRO account lets you generate up to 600 images per day using FLUX.1-schnell".
- Local package: `@llmindset/hf-mcp-server` 0.4.34, MIT (npm registry). Run it with `npx @llmindset/hf-mcp-server`
  (stdio); the token comes from `DEFAULT_HF_TOKEN`, else `HF_TOKEN`.

**Per-Space server.**
- Every Gradio MCP Space serves streamable HTTP at `https://<owner>-<space>.hf.space/gradio_api/mcp/`.
- For "a ZeroGPU Space with your own quota", send `Authorization: Bearer <HF token>`.
- Input files must be passed as `http(s)` URLs.
- Probe: `initialize` on `https://tongyi-mai-z-image-turbo.hf.space/gradio_api/mcp/` returned HTTP 200 with
  `serverInfo {"name":"Z-Image Demo","version":"1.27.1"}`.

**Python client (scripted, reproducible runs).**
- `gradio_client` 2.7.2 is Apache-2.0 on PyPI. Source of the wheel: `client.py:84-100` has
  `Client(src, token=None, …, download_files=DEFAULT_TEMP_DIR, analytics_enabled=True)`, and `handle_file` is exported
  from `gradio_client`.
- **Telemetry is on by default.** `client.py:220-221` reads
  `analytics_enabled or os.getenv("GRADIO_ANALYTICS_ENABLED", "True") == "True"`, so passing `analytics_enabled=False`
  alone does not turn it off. Also set `GRADIO_ANALYTICS_ENABLED=False`.

### Candidate Spaces

Read with `GET https://huggingface.co/api/spaces/<id>`, each Space's `/gradio_api/mcp/schema`, and its `app.py`.

| Space | Model (licence) | MCP | Limits read from the Space |
|---|---|---|---|
| **`Tongyi-MAI/Z-Image-Turbo`** (official) | Z-Image-Turbo (Apache-2.0) | yes | Tool `Z_Image_Turbo_generate(prompt, resolution, seed, steps=8, shift=3.0, random_seed)`. 33 preset sizes, including `2048x1152 ( 16:9 )`, `1536x1536`, `1152x2048 ( 9:16 )`. A Stable Diffusion safety checker screens outputs. `@spaces.GPU` default reservation (60 s). |
| `mcp-tools/Z-Image-Turbo` | same | yes | community mirror |
| `evalstate/flux1_schnell` | FLUX.1-schnell (Apache-2.0); Space MIT | yes | community; schema not fetched |
| `black-forest-labs/FLUX.1-schnell` | FLUX.1-schnell | no (schema 404) | Gradio API only |
| `Qwen/Qwen-Image-2512` | Qwen-Image (Apache-2.0) | no | Gradio API only |
| `black-forest-labs/FLUX.2-klein-4B` | FLUX.2 klein 4B (Apache-2.0) | no | Gradio API only |
| **`ZhengPeng7/BiRefNet_demo`** (official) | BiRefNet (MIT) | no | adjustable resolution |
| `not-lain/background-removal` | BiRefNet (MIT); Space MIT | yes | Tools `background_removal_fn` (transparent + original) and `background_removal_process_file` (transparent PNG). Third-party code. |
| `Qwen/Qwen-Image-Layered` | Qwen-Image-Layered (Apache-2.0) | no | Decomposes an **existing** image into N RGBA layers; 640 px bucket recommended. |
| **`zerogpu-aoti/wan2-2-fp8da-aoti-faster`** | Wan2.2-I2V-A14B (Apache-2.0); bf16 repack `cbensimon/Wan2.2-I2V-A14B-bf16-Diffusers` | yes | **Image-to-video only.** 16 fps, 8–80 frames (0.5–5.0 s). Long side ≤ 832, short side ≥ 480, multiples of 16. GPU reservation `10 + steps × 15 s × factor^1.5`, about 100 s for 5 s at 6 steps. |
| `Lightricks/ltx-video-distilled` | LTX-Video 13B 0.9.8 distilled (LTX Open Weights licence) | yes | Text, image or video to video. 30 fps, 0.3–8.5 s, ≤ 257 frames, dimensions multiple of 32 and ≤ 1280. `size="xlarge"` (2x quota); reserves 60 s, 75 s above 7 s. API names `/text_to_video`, `/image_to_video`. |
| `briaai/BRIA-RMBG-2.0` | RMBG-2.0 (CC BY-NC 4.0) | no | **non-commercial: do not use** |
| `Lightricks/ltx-2-distilled` | LTX-2 | no | `RUNTIME_ERROR` on 2026-11-16 |

**Free-quota arithmetic** (derived; per-Space costs are not published):
- **FLUX.1-schnell:** 600 images in 40 min is about 4 s per image, so 5 min gives about **75 images a day**.
- **Z-Image-Turbo** (8 steps): no figure; expect fewer.
- **Wan 2.2 at 5 s:** about 100 s per clip, so about **3 clips a day**.
- **LTX:** 2x the effective time. Whether a call is refused when the remaining quota is below the *reserved* 60 s
  (120 s at 2x) is UNVERIFIED.

### Inference Providers (https://huggingface.co/docs/inference-providers/pricing)

**Not a free path.** The pricing table gives free users no monthly credits: "Free Users | None | - | yes (credits
purchase required)". PRO gets $2.00 a month.

### Data handling

The HF privacy policy (https://huggingface.co/privacy) does not mention Spaces, inference retention or training on
inputs. A Space's own code receives your prompt and image, and Gradio keeps files on the Space for the session.

**Prefer official-org Spaces, or duplicate one into your account.** Never send client photos or unreleased material
to a third-party Space.

## Cloudflare Workers AI

**Pricing** (https://developers.cloudflare.com/workers-ai/platform/pricing/)
- 10,000 Neurons per day on Workers Free. Limits reset at 00:00 UTC; past them "further operations will fail with an
  error".
- `@cf/black-forest-labs/flux-1-schnell`: 4.80 Neurons per 512x512 tile, plus 9.60 per step.
  - If the output is 1024x1024 (UNVERIFIED: no size parameter is documented), 4 steps cost 57.6 Neurons, so about
    **170 images a day**. At 8 steps it is 96 Neurons, about 100 a day.
- The other image models on the page are FLUX.2 dev/klein and Leonardo. **Check each one's licence before use.**
  FLUX.2 klein 4B is Apache-2.0 on HF; the rest were not checked.

**Model page** (https://developers.cloudflare.com/workers-ai/models/flux-1-schnell/)
- `prompt` up to 2048 characters; `steps` at most 8 (default 4); `seed`.
- Output: base64 image (JPEG in the examples).
- "Zero data retention: Yes".
- Terms link: https://bfl.ai/legal/terms-of-service (not fetched).

**REST** (https://developers.cloudflare.com/workers-ai/get-started/rest-api/)
- `POST https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/black-forest-labs/flux-1-schnell`
  with `Authorization: Bearer {api_token}`.
- The response envelope is `{"result": {…}, "success": true, "errors": [], "messages": []}`.
- Token: the "Workers AI" template, or a custom token with `Workers AI - Read` and `Workers AI - Edit`.

**Data** (https://developers.cloudflare.com/workers-ai/platform/data-usage/)
- "Cloudflare does not use Customer Content processed by Workers AI to train AI models."
- "Cloudflare does not retain inputs or outputs after they are no longer needed to process the request."
- "You own, and are responsible for, your Customer Content." Third-party models keep their own licence terms.
- **The cleanest data terms of any free option.**

**MCP**
- No Workers AI or image-generation server in https://github.com/cloudflare/mcp-server-cloudflare (Apache-2.0).
- The general `https://mcp.cloudflare.com/mcp` (https://github.com/cloudflare/mcp, Apache-2.0) covers "the entire
  Cloudflare API" through `search` and `execute`. It uses OAuth or a Bearer API token.
- Whether it reaches `/ai/run` is UNVERIFIED, and a base64 image would land in the model's context.
- **Use REST from a script**, so the file goes straight to disk.

## Google AI Studio / Gemini API

- **Official pages: HTTP 403 over a proxy, UNVERIFIED.** The pricing page `ai.google.dev/gemini-api/docs/pricing` (301 →
  `aistudio.google.com/docs/pricing`) and the terms at `ai.google.dev/gemini-api/terms` both failed.
- **Pricing (secondary)**: the free tier has **no** Nano Banana / Gemini image model, no Imagen 4 and no Veo 3.1.
  - https://blog.laozhang.ai/en/posts/nano-banana-api-pricing-free-vs-pro reports the pricing page as of 2026-10-21.
  - https://www.aifreeapi.com/en/posts/gemini-image-generation-free-api
  - Older posts claiming free image quotas conflict with these.
- **Terms (secondary quotes)**, from https://simonwillison.net/2024/Oct/17/gemini-terms-of-service/ and
  https://www.gage.academy/tools/ai-vendor-data-ledger/records/AVD-2026-0010-google-gemini-api-unpaid-tier:
  - On Unpaid Services Google "uses the content you submit to the Services and any generated responses to provide,
    improve, and develop Google products".
  - "human reviewers may read, annotate, and process your API input and output".
  - "You may use only Paid Services when making API Clients available to users in the European Economic Area,
    Switzerland (CH), or the United Kingdom."
- **Verdict: no free image or video, and the free tier trains on your data. Excluded.**

## Together AI (https://www.together.ai/pricing)

**Not free.** No free image model or endpoint; `FLUX.1-schnell-Free` is not listed. Every image model is priced per
image or per megapixel.

## Pollinations.ai (no-account option, as asked)

- **Repo** (https://github.com/pollinations/pollinations): MIT. Generation now needs a key from `enter.pollinations.ai`,
  paid in pay-as-you-go "Pollen" (roughly $1 each). The hosted MCP is `https://gen.pollinations.ai/mcp/pollinations`.
- **Free access**:
  - The official FAQ (https://github.com/pollinations/pollinations/blob/main/enter.pollinations.ai/POLLEN_FAQ.md)
    lists Quest rewards as the only free route.
  - Secondary (https://agentdeals.dev/vendor/pollinations-ai): the recurring free Pollen ended on 2026-07-10, and
    keyless access keeps one rate-limited image model (which one is UNVERIFIED).
- **No output-licence, commercial-use or retention terms** on either page. **Not cleared for client work.**

## Other free paths

**Free GPU compute** that can run the open models above:
- **Kaggle notebooks** (secondary: https://aifree.dev/offer/kaggle-free-gpu-tpu,
  https://dev.to/amrendra_singh_c700783152/kaggle-gpu-free-limit-what-you-get-and-how-to-use-it-f8i):
  - 30 GPU hours a week "or sometimes higher"; sessions up to 12 h.
  - GPU needs a verified phone number.
  - `kaggle kernels push -p <dir>` runs a notebook headlessly; `kaggle kernels output` fetches the results.
  - The official https://www.kaggle.com/docs/efficient-gpu-usage rendered empty: **UNVERIFIED**.
  - Use it as a batch lane once the ZeroGPU quota is spent. T4-class GPUs make it slow.
- **Modal**: "$30 / month free credits" on Starter (https://modal.com/pricing). Recent secondary sources say a payment
  method is required (https://blaxel.ai/blog/modal-pricing-alternatives-guide). **Not recommended.**

**Consumer video apps** (secondary: https://novoads.ai/en/blog/best-free-ai-video-generators,
https://thedaycurrent.com/ai/kling-vs-runway-vs-luma):
- Kling has about 66 credits a day; its own guide says free output "is not for commercial use".
- Hailuo has a one-time welcome pack.
- Luma's free use is personal only.
- Google Flow gives 50 credits a day, with no commercial statement.
- All are web UI only, mostly watermarked, and not drivable from this machine. **Excluded.**

## Model licences (model cards and HF API `cardData`)

| Model | Licence | Source |
|---|---|---|
| FLUX.1 [schnell] | Apache-2.0: "can be used for personal, scientific, and commercial purposes", with listed prohibited uses (illegal content, non-consensual nudity, harassment, disinformation…) | https://huggingface.co/black-forest-labs/FLUX.1-schnell |
| Z-Image-Turbo | Apache-2.0; no separate commercial statement | https://huggingface.co/Tongyi-MAI/Z-Image-Turbo |
| Qwen-Image | Apache-2.0 | https://huggingface.co/Qwen/Qwen-Image |
| Qwen-Image-Layered | Apache-2.0; RGBA layers from an existing image | https://huggingface.co/Qwen/Qwen-Image-Layered |
| FLUX.2 klein 4B | Apache-2.0 | HF API |
| FLUX.1 [dev], FLUX.1 Krea [dev] | **`flux-1-dev-non-commercial-license`**: out for client work | HF API |
| Wan2.2 TI2V-5B, I2V-A14B | Apache-2.0. The TI2V-5B card says "We claim no rights over the your generated contents" and gives 1280x704 or 704x1280 at 24 fps. | https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B, HF API |
| LTX-Video 0.9.6+ / 13B | `LTX-Video-Open-Weights-License-0.X`. Royalty-free "for any purpose", **but entities with annual revenue ≥ $10,000,000 need a paid commercial licence.** §5: "Licensor claims no rights in the Output". Attachment A (e) forbids placing content "in any context … without expressly and intelligibly disclaiming that the information and/or content is machine generated": **a site must label it as AI-generated.** | https://huggingface.co/Lightricks/LTX-Video/raw/main/LTX-Video-Open-Weights-License-0.X.txt |
| LTX-2 | `ltx-2-community-license-agreement` (text not fetched, UNVERIFIED) | https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2 |
| BiRefNet, BiRefNet_HR, BiRefNet_dynamic | MIT; output is the mask applied as alpha (`image.putalpha(mask)`) | https://huggingface.co/ZhengPeng7/BiRefNet, HF API |
| rembg 2.0.87 (CLI and ONNX runner) | MIT; models `birefnet-general`, `birefnet-general-lite`, `birefnet-portrait`, `birefnet-dis`; Python ≥ 3.11 | PyPI JSON |
| RMBG-2.0 (BRIA) | **CC BY-NC 4.0**: "Commercial use is subject to a commercial agreement with BRIA." | https://huggingface.co/briaai/RMBG-2.0 |
| RMBG-1.4 (BRIA) | `bria-rmbg-1.4`, BRIA's own agreement (not fetched): not cleared | HF API |

**Licence ≠ rights in the subject.** Apache-2.0 on the weights does not clear a generated likeness, logo or trademark.
DEOS honesty rules still apply: no generated person shown as a real customer or member of staff.

## Recommended setup

Every recorded variant goes into `design/assets/signature.json` (spec A1) with:
- the backend: Space id or Cloudflare model id;
- the model licence row above;
- prompt, seed, size and steps;
- the fetch date of the terms.

### (a) Photoreal still

**Primary: Z-Image-Turbo on ZeroGPU.**
- **Account:** a free Hugging Face account. Create a **Read** token at https://huggingface.co/settings/tokens and
  export it as `HF_TOKEN` in the shell that starts Claude Code.
- **Proposed `.mcp.json` entry** (Claude Code expands `${VAR}` in `url` and `headers`; https://code.claude.com/docs/en/mcp):

  ```json
  "hf-z-image": {
    "type": "http",
    "url": "https://tongyi-mai-z-image-turbo.hf.space/gradio_api/mcp/",
    "headers": { "Authorization": "Bearer ${HF_TOKEN}" }
  }
  ```

  - A per-Space entry keeps the tool set declared in the repo, where it can be reviewed.
  - What Claude Code does when `HF_TOKEN` is unset is UNVERIFIED.
- **Alternative: the hub server with OAuth**, with no token in the environment:
  - Add `"huggingface": { "type": "http", "url": "https://huggingface.co/mcp?login" }`, run `/mcp`, and authenticate.
  - Pick the Spaces at https://huggingface.co/settings/mcp, with Dynamic Spaces off.
  - The downside: the tool list then lives on HF's settings page, not in the repo.
- **Scripted, reproducible variants**, with a fixed seed and the file written to disk. These are proposed commands,
  not yet run:

  ```bash
  GRADIO_ANALYTICS_ENABLED=False uv run --with gradio_client==2.7.2 python - <<'PY'
  import os
  from gradio_client import Client
  c = Client("Tongyi-MAI/Z-Image-Turbo", token=os.environ["HF_TOKEN"], download_files="design/assets/raw")
  print(c.view_api())  # read the endpoint names and arguments first; do not guess them
  PY
  ```

**Fallback: Cloudflare FLUX.1-schnell.** Use it when the HF quota is spent, or when the brief must not touch
third-party code.
- **Account:** a free Cloudflare account. Workers AI → "Use REST API" → "Create a Workers AI API Token". Export
  `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- **Call:**

  ```bash
  curl -s "https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell" \
    -H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" \
    -d '{"prompt":"…","steps":8,"seed":12345}' | jq -r .result.image | base64 -d > design/assets/raw/still-12345.jpg
  ```

  - `jq` is at `/usr/bin/jq`.
  - The `.result.image` path is assembled from the documented envelope and the model's `image` output field; not
    run yet.
- No `.mcp.json` entry: Cloudflare has no Workers AI MCP.

### (b) Alpha cut-out subject

No free generator above outputs alpha.

1. Generate the subject with (a) on a seamless, plain, contrasting backdrop, and say so in the prompt.
2. Remove the background **locally on CPU**, so nothing leaves the machine:

   ```bash
   uvx --from "rembg[cpu,cli]==2.0.87" rembg i -m birefnet-general design/assets/raw/subject.png design/assets/raw/subject-alpha.png
   ```

   - `rembg[cpu,cli]` and `rembg i -m <model> in out` are from the PyPI README.
   - The ONNX weights download from GitHub releases on first use.
   - CPU time and RAM on this machine are not measured: UNVERIFIED.
   - Do **not** use the `withoutbg` or `atlascloud` models: they are cloud APIs.
3. If CPU is too slow, run BiRefNet on ZeroGPU through `ZhengPeng7/BiRefNet_demo` with `gradio_client`, using the same
   token.
4. For layered compositions (a subject split from its scene), `Qwen/Qwen-Image-Layered` returns RGBA layers
   (Apache-2.0).
5. The local alternative stays Blender with a transparent film (spec A3), which needs no segmentation.

### (c) 3–6 s loop

**Primary: Wan 2.2 I2V-A14B on ZeroGPU.** Same account and `HF_TOKEN` as (a).

1. Animate the **approved still** from (a). This keeps the loop on the palette and composition the critic chose.
2. **Proposed `.mcp.json` entry:**

   ```json
   "hf-wan-i2v": {
     "type": "http",
     "url": "https://zerogpu-aoti-wan2-2-fp8da-aoti-faster.hf.space/gradio_api/mcp/",
     "headers": { "Authorization": "Bearer ${HF_TOKEN}" }
   }
   ```

   - The `input_image` must be an `http(s)` URL; the Z-Image output URL works.
   - For a local file, use `gradio_client` with `handle_file()`.
3. Output: ≤ 5.0 s at 16 fps, ≤ 832x480. At about 100 GPU-s per clip, that is about **3 clips a day**. Plan the
   variants across two days, or use the Kaggle lane.
4. Loop it locally with ffmpeg. `reverse`, `minterpolate` and `xfade` are present in the installed ffmpeg 8.0.1.
   - **Ping-pong:**
     `ffmpeg -i in.mp4 -filter_complex "[0:v]reverse[r];[0:v][r]concat=n=2:v=1:a=0[v]" -map "[v]" loop.mp4`
   - **Smoother 24 fps:** `minterpolate=fps=24` (adds interpolation artefacts; have the critic judge them).
   - Then encode with the `video-hero` recipe (spec A4).

**Fallback: LTX distilled.** Up to 1280 px, 30 fps, 8.5 s, text-to-video too.
- **Only if** the site carries a visible "AI-generated" label for that media (licence Attachment A (e)).
- The operator must stay under $10M in annual revenue.

## What the user must do

1. **Hugging Face**
   - Create a free account and verify the email.
   - Create a **Read** token at https://huggingface.co/settings/tokens.
   - Export `HF_TOKEN` in your shell profile; never put it in the repo.
   - Optional: for the OAuth route, run `/mcp` → `huggingface` → authenticate, and keep "Dynamic Spaces" off at
     https://huggingface.co/settings/mcp.
2. **Cloudflare** (fallback)
   - Create a free account.
   - Workers AI → Use REST API → create a token from the **Workers AI** template.
   - Export `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
3. **Decide on the `.mcp.json` entries above** (`hf-z-image`, `hf-wan-i2v`, or the hub server). This research did not
   edit `.mcp.json`. Restart Claude Code after adding them.
4. **Optional: Kaggle**
   - Create an account and verify a phone number (needed for GPUs).
   - Create an API token in the account settings. The env var and file names are UNVERIFIED; check the Kaggle CLI docs.
5. **Accept the data trade-off.** Prompts and images sent to an HF Space are processed by that Space's code, and HF
   publishes no inference-retention terms. Cloudflare publishes no-training and no-retention terms. Send no client
   material to third-party Spaces.

## UNVERIFIED

- **Google:** official Gemini pricing and terms (HTTP 403). Everything in that section is secondary.
- **Kaggle:** quota, the `--accelerator` flag and token setup. The official page rendered empty.
- **Hugging Face:**
  - per-image ZeroGPU cost of Z-Image-Turbo;
  - whether a call is refused when the remaining quota is below a Space's reserved duration;
  - the legacy meaning of the `zero-a10g` label.
- **Cloudflare:**
  - FLUX.1-schnell output size;
  - the `.result.image` path, not run;
  - whether `mcp.cloudflare.com` can call `/ai/run`;
  - the BFL terms page linked from the model page.
- **Pollinations:** which keyless model remains.
- **Modal:** whether a card is required.
- **Licence texts not fetched:** the LTX-2 licence and BRIA's RMBG-1.4 agreement.
- **Claude Code:** behaviour when `${HF_TOKEN}` is unset.
- **rembg:** CPU speed and memory on this machine.
- **Not run:** none of the commands above has been run end to end against a live quota. This research made no
  account, token or generation call. The only network calls were public page, API-metadata and file reads (Space
  `app.py`, licence text, the `gradio_client` wheel) and one MCP `initialize` handshake.
