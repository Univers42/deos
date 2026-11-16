# Free cloud generators for hero media (draft, in progress)

Research teammate, fetched 2026-11-16 (over a proxy; a fetch that failed once is marked UNVERIFIED, not retried).
Scope: the asset-first spec (`docs/superpowers/specs/2026-11-16-deos-asset-first-design.md`, A3). Constraints: free,
the user's own account per service, nothing through an Anthropic-side connector, no local GPU.

## Hugging Face

### ZeroGPU Spaces (fetched 2026-11-16, https://huggingface.co/docs/hub/spaces-zerogpu)
- Daily GPU quota: unauthenticated 2 min, **free account 5 min**, PRO 40 min. "Included daily quota resets exactly
  24 hours after your first GPU usage." Remaining quota also sets queue priority.
- Only PRO/Team/Enterprise can go past the quota with credits ($1 per 10 min). A free account stops at 5 min.
- `xlarge` Spaces cost 2x quota.
- Hosting your own ZeroGPU Space on a free account: up to 2, account older than 30 days with a verified email.

### HF MCP server (fetched 2026-11-16, https://huggingface.co/docs/hub/hf-mcp-server, https://huggingface.co/docs/hub/spaces-mcp-servers, https://github.com/huggingface/hf-mcp-server)
- Remote: `https://huggingface.co/mcp`. Claude Code: `claude mcp add hf-mcp-server -t http https://huggingface.co/mcp?login`
  (browser OAuth) or with `-H "Authorization: Bearer <token>"`.
- Gradio Spaces with an MCP badge can be added as tools from https://huggingface.co/settings/mcp. "For ZeroGPU Spaces,
  your quota will be used when the tool is called." A READ token is required.
- Local server: MIT licence; `npx @llmindset/hf-mcp-server` (stdio), token from `DEFAULT_HF_TOKEN`, falling back to
  `HF_TOKEN`.

### Candidate Spaces (HF API `GET https://huggingface.co/api/spaces/<id>` and each Space's
`https://<sub>.hf.space/gradio_api/mcp/schema` + `app.py`, fetched 2026-11-16 with curl)

| Space | Model (licence) | Hardware | MCP tag | Limits read from the Space |
|---|---|---|---|---|
| `Tongyi-MAI/Z-Image-Turbo` (official) | Z-Image-Turbo (Apache-2.0) | zero-a10g | yes | tool `Z_Image_Turbo_generate`; 33 preset sizes up to 2048x1152 / 1536x1536; steps default 8; SD safety checker on outputs; `@spaces.GPU` default 60 s |
| `mcp-tools/Z-Image-Turbo` | same | zero-a10g | yes | community mirror |
| `evalstate/flux1_schnell` | FLUX.1-schnell (Apache-2.0); Space licence MIT | zero-a10g | yes | community; `evalstate` also publishes the HF MCP server image (`ghcr.io/evalstate/hf-mcp-server`); tool schema not fetched |
| `black-forest-labs/FLUX.1-schnell` | FLUX.1-schnell | zero-a10g | no (`/gradio_api/mcp/schema` → 404) | Gradio API only |
| `Qwen/Qwen-Image-2512` | Qwen-Image (Apache-2.0) | zero-a10g | no | Gradio API only |
| `black-forest-labs/FLUX.2-klein-4B` | FLUX.2 klein 4B (Apache-2.0) | zero-a10g | no | Gradio API only |
| `not-lain/background-removal` | BiRefNet (MIT); Space MIT | zero-a10g | yes | tools `background_removal_fn` (returns transparent + original), `background_removal_process_file` (saves a transparent PNG) |
| `ZhengPeng7/BiRefNet_demo` | BiRefNet (MIT) | zero-a10g | no | official demo, adjustable resolution |
| `Qwen/Qwen-Image-Layered` | Qwen-Image-Layered (Apache-2.0): decomposes an existing image into N RGBA layers; 640 bucket recommended | zero-a10g | no | Gradio API only |
| `zerogpu-aoti/wan2-2-fp8da-aoti-faster` | Wan2.2-I2V-A14B (Apache-2.0) | zero-a10g | yes | **image-to-video only**; 16 fps, 8–80 frames = 0.5–5.0 s; long side ≤ 832, short side ≥ 480; GPU reservation `10 + steps × 15 s × factor^1.5` (≈ 100 s for 5 s at 6 steps) |
| `Lightricks/ltx-video-distilled` | LTX-Video 13B 0.9.8 distilled (**LTX Open Weights licence**, see below) | zero-a10g, `size="xlarge"` (2x quota) | yes | text/image/video-to-video; 30 fps; 0.3–8.5 s; ≤ 257 frames; dims multiple of 32, ≤ 1280; reserves 60 s (75 s above 7 s) |
| `briaai/BRIA-RMBG-2.0` | RMBG-2.0 (CC BY-NC 4.0) | zero-a10g | no | **non-commercial, do not use** |
| `Lightricks/ltx-2-distilled` | LTX-2 (LTX-2 Community License) | — | no | `RUNTIME_ERROR` on 2026-11-16 |

Free-quota arithmetic (derived, not published per Space):
- HF's own example: "your PRO account lets you generate up to 600 images per day using FLUX.1-schnell" for 40 min,
  i.e. about 4 s per image; the free 5 min gives about **75 FLUX.1-schnell images per day**.
- Wan 2.2 I2V at 5 s: about 100 s per clip → about **3 clips per day** on a free account.
- LTX distilled: `xlarge` charges 2x the **effective** GPU time ("a 45s effective task duration consumes 90s of
  quota"). Whether a call is refused when the remaining quota is below the *reserved* duration (60 s → 120 s) is
  UNVERIFIED; expect 2–4 short clips per day.

### Inference Providers (fetched 2026-11-16, https://huggingface.co/docs/inference-providers/pricing)
- **Free users get no monthly credits** ("Free Users | None | - | yes (credits purchase required)"). PRO gets $2.00.
  So Inference Providers is **not a free path** for a free account.

## Cloudflare Workers AI (fetched 2026-11-16, https://developers.cloudflare.com/workers-ai/platform/pricing/)
- 10,000 Neurons per day on Workers Free; reset 00:00 UTC; past it, "further operations will fail with an error".
- `@cf/black-forest-labs/flux-1-schnell`: 4.80 Neurons per 512x512 tile + 9.60 per step.
- Model page (https://developers.cloudflare.com/workers-ai/models/flux-1-schnell/): prompt ≤ 2048 chars, `steps` ≤ 8
  (default 4), no width/height parameter documented, output base64 (JPEG in the examples). Zero data retention: "Yes".
  `POST https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
  `Authorization: Bearer {api_token}`; examples use `$CLOUDFLARE_ACCOUNT_ID`, `$CLOUDFLARE_API_TOKEN`. Terms link:
  https://bfl.ai/legal/terms-of-service.

## Google AI Studio / Gemini API
- Official pricing (`ai.google.dev/gemini-api/docs/pricing` → 301 → `aistudio.google.com/docs/pricing`) and terms
  (`ai.google.dev/gemini-api/terms`): **HTTP 403 over a proxy, UNVERIFIED.**
- Secondary sources (search, 2026-11-16): the free tier does **not** include Nano Banana / Gemini image models,
  Imagen 4 or Veo 3.1 (https://blog.laozhang.ai/en/posts/nano-banana-api-pricing-free-vs-pro,
  https://www.aifreeapi.com/en/posts/gemini-image-generation-free-api). Older posts claiming free image quotas conflict.
- Terms as quoted by secondary sources (https://simonwillison.net/2024/Oct/17/gemini-terms-of-service/,
  https://www.gage.academy/tools/ai-vendor-data-ledger/records/AVD-2026-0010-google-gemini-api-unpaid-tier): on
  Unpaid Services Google "uses the content you submit to the Services and any generated responses to provide, improve,
  and develop Google products"; "human reviewers may read, annotate, and process your API input and output". In the
  EEA, Switzerland and the UK the paid-service data terms apply to all services, and "You may use only Paid Services
  when making API Clients available to users in the European Economic Area, Switzerland (CH), or the United Kingdom."

## Together AI (fetched 2026-11-16, https://www.together.ai/pricing)
- No free image model or free endpoint on the pricing page; `FLUX.1-schnell-Free` is not listed. All image models are
  priced per image or per megapixel. Not a free path.

## Model licences (model cards, fetched 2026-11-16)
| Model | Licence | Source |
|---|---|---|
| FLUX.1 [schnell] | Apache-2.0: "can be used for personal, scientific, and commercial purposes"; plus listed prohibited uses (illegal content, non-consensual nudity, harassment, disinformation…) | https://huggingface.co/black-forest-labs/FLUX.1-schnell |
| Qwen-Image | Apache-2.0 | https://huggingface.co/Qwen/Qwen-Image |
| BiRefNet (background removal) | MIT; output = mask applied as alpha (`image.putalpha(mask)`); demo Space `ZhengPeng7/BiRefNet_demo` | https://huggingface.co/ZhengPeng7/BiRefNet |
| RMBG-2.0 (BRIA) | **CC BY-NC 4.0, non-commercial**; "Commercial use is subject to a commercial agreement with BRIA." Do not use for client work. | https://huggingface.co/briaai/RMBG-2.0 |
| RMBG-1.4 (BRIA) | `other` → `bria-rmbg-1.4`, Bria model licence agreement; not cleared | HF API `cardData`, https://bria.ai/bria-huggingface-model-license-agreement/ (not fetched) |
| BiRefNet_HR, BiRefNet_dynamic | MIT | HF API `cardData` |
| Z-Image-Turbo | Apache-2.0 (no separate commercial statement on the card) | https://huggingface.co/Tongyi-MAI/Z-Image-Turbo |
| FLUX.2 klein 4B | Apache-2.0 | HF API `cardData` |
| FLUX.1 [dev], FLUX.1 Krea [dev] | **`flux-1-dev-non-commercial-license`**: out for client work | HF API `cardData` |
| Qwen-Image-Layered | Apache-2.0; RGBA layers from an existing image | https://huggingface.co/Qwen/Qwen-Image-Layered |
| Wan2.2 TI2V-5B, Wan2.2 I2V-A14B | Apache-2.0; TI2V-5B card: "We claim no rights over the your generated contents"; TI2V-5B: 1280x704 or 704x1280, 24 fps | https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B, HF API |
| LTX-Video 0.9.6+ / 13B | `LTX-Video-Open-Weights-License-0.X`: royalty-free for any purpose, **but entities with annual revenue ≥ $10,000,000 need a paid commercial licence**; §5 "Licensor claims no rights in the Output"; Attachment A (e) forbids placing generated content "in any context … without expressly and intelligibly disclaiming that the information and/or content is machine generated" → **a site using it must label the media as AI-generated** | https://huggingface.co/Lightricks/LTX-Video/raw/main/LTX-Video-Open-Weights-License-0.X.txt |
| LTX-2 | `ltx-2-community-license-agreement` (text not fetched, UNVERIFIED) | https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2 |
