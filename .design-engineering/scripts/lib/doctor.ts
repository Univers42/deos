// Environment doctor: declares every tool DEOS expects, by tier, with the exact fix.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT } from './paths.ts';
import { expectedExecutable, installedBuilds } from './browser.ts';

export type Tier = 'required' | 'recommended' | 'optional';
export type DoctorItem = { tier: Tier; name: string; ok: boolean; version: string; purpose: string; fix: string };

const run = (cmd: string, args: string[]) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 15_000 });
  return r.status === 0 ? (r.stdout || r.stderr).trim().split('\n')[0] : null;
};
const pkgVersion = (name: string) => {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules', name, 'package.json'), 'utf8')).version as string; } catch { return null; }
};

export async function doctor(): Promise<DoctorItem[]> {
  const items: DoctorItem[] = [];
  const add = (tier: Tier, name: string, version: string | null, purpose: string, fix: string, ok = !!version) => items.push({ tier, name, ok, version: version ?? 'missing', purpose, fix });

  const [maj, min] = process.versions.node.split('.').map(Number);
  add('required', 'node ≥ 22.18', process.versions.node, 'runs the TypeScript engine with native type stripping', 'install Node 22.18+ (e.g. via fnm/nvm)', maj > 22 || (maj === 22 && min >= 18));
  add('required', 'git', run('git', ['--version']), 'checkpoints and change tracking', 'sudo apt install git');
  add('required', 'playwright (npm)', pkgVersion('playwright'), 'rendering, screenshots, interaction', 'npm install');
  const exe = expectedExecutable();
  const builds = installedBuilds();
  add('required', 'chromium (playwright build)', exe && fs.existsSync(exe) ? path.basename(path.dirname(path.dirname(exe))) : null, 'the browser DEOS renders with', 'npx playwright install chromium   (fallback in use: ' + (builds[0] ? `${builds[0].kind}-${builds[0].revision}` : 'none') + ')');
  let sharpOk: string | null = null;
  try { const s = await import('sharp'); sharpOk = (s.default as any).versions?.sharp ?? pkgVersion('sharp'); } catch { sharpOk = null; }
  add('required', 'sharp', sharpOk, 'contact sheets, image + frame encoding (AVIF/WebP)', 'npm install (prebuilt libvips)');
  add('recommended', '@axe-core/playwright', pkgVersion('@axe-core/playwright'), 'WCAG 2.2 AA checks', 'npm install');
  add('recommended', 'lighthouse', pkgVersion('lighthouse'), 'performance / Core Web Vitals', 'npm install');
  add('recommended', 'pixelmatch + pngjs', pkgVersion('pixelmatch') && pkgVersion('pngjs') ? `${pkgVersion('pixelmatch')} / ${pkgVersion('pngjs')}` : null, 'before/after visual diffs', 'npm install');
  add('recommended', 'ffmpeg', run('ffmpeg', ['-version'])?.replace(/ Copyright.*/, '') ?? null, 'video → scroll frame sequences', 'sudo apt install ffmpeg');
  add('recommended', 'blender', run('blender', ['--version'])?.trim() ?? null, 'local 3D renders and turntable/camera-path frame sequences', 'sudo snap install blender --classic   (or blender.org)');
  const mcp = fs.existsSync(path.join(ROOT, '.mcp.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, '.mcp.json'), 'utf8')).mcpServers ?? {} : {};
  for (const [name, purpose] of [['playwright', 'live browser exploration for critic/QA'], ['figma', 'Figma variables/frames in, captured pages out (OAuth on first use)'], ['shadcn', 'component registries'], ['magicui', 'Magic UI catalogue with source (/ui-sources)'], ['affectui', 'affectUI free items with source (/ui-sources)'], ['21st', '21st.dev components and logos (/ui-sources; needs TWENTY_FIRST_API_KEY)'], ['context7', 'current library docs']] as const) add(name === 'playwright' ? 'recommended' : 'optional', `MCP: ${name}`, mcp[name] ? 'declared in .mcp.json' : null, purpose, `declare it in .mcp.json (see TOOLING_GUIDE.md)`);
  add('optional', 'GPU (nvidia-smi)', run('nvidia-smi', ['--query-gpu=name,memory.total', '--format=csv,noheader']), 'local image/video generation (ComfyUI, Wan, FramePack)', 'not required — DEOS uses Blender/procedural renders without a GPU');
  // Free cloud generators under the user's own account (research/11-free-cloud-generators.md); paid ones only if named.
  for (const [env, what] of [['HF_TOKEN', 'free: Hugging Face ZeroGPU Spaces (Z-Image-Turbo stills, Wan 2.2 loops, BiRefNet) — or use the `huggingface` MCP with OAuth'], ['CLOUDFLARE_API_TOKEN', 'free: Cloudflare Workers AI FLUX.1-schnell (needs CLOUDFLARE_ACCOUNT_ID)']] as const) add('optional', `env ${env}`, process.env[env] ? 'set' : null, what, `export ${env}=… (free tier, your own account; prompts leave the machine)`);
  for (const [env, what] of [['FAL_KEY', 'fal.ai generators (paid: only if the user names it)'], ['REPLICATE_API_TOKEN', 'Replicate generators (paid: only if the user names it)'], ['TWENTY_FIRST_API_KEY', '21st.dev MCP (search free; get_component and generate paid)'], ['UNSPLASH_ACCESS_KEY', 'Unsplash search API'], ['PEXELS_API_KEY', 'Pexels photo/video search']] as const) add('optional', `env ${env}`, process.env[env] ? 'set' : null, what, `export ${env}=… (opt-in; data leaves the machine)`);
  const claude = path.join(ROOT, '.claude');
  const count = (d: string, test: (f: string) => boolean) => fs.existsSync(d) ? fs.readdirSync(d).filter(test).length : 0;
  add('recommended', 'Claude adapter', fs.existsSync(path.join(claude, 'settings.json')) ? `${count(path.join(claude, 'agents'), (f) => f.endsWith('.md'))} agents, ${count(path.join(claude, 'skills'), () => true)} skills, ${count(path.join(claude, 'rules'), (f) => f.endsWith('.md'))} rules` : null, 'agents, skills, rules, hooks for Claude Code', 'present in the repo; other agents use AGENTS.md');
  return items;
}
