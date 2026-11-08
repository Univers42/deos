// Filesystem layout of a DEOS workspace. Every path the engine touches is derived here,
// so tests can relocate the workspace with DEOS_ROOT / DEOS_SITES_DIR.
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
export const ENGINE_DIR = path.resolve(here, '..');
export const DE_DIR = path.resolve(ENGINE_DIR, '..');
export const ROOT = process.env.DEOS_ROOT ? path.resolve(process.env.DEOS_ROOT) : path.resolve(DE_DIR, '..');
export const SITES_DIR = process.env.DEOS_SITES_DIR ? path.resolve(process.env.DEOS_SITES_DIR) : path.join(ROOT, 'sites');

export const KNOWLEDGE_DIR = path.join(DE_DIR, 'knowledge');
export const TEMPLATES_DIR = path.join(DE_DIR, 'templates');
export const EVAL_DIR = path.join(DE_DIR, 'evaluations');
export const DISCOVERY_DIR = path.join(DE_DIR, 'discovery');
export const REFERENCES_DIR = path.join(DE_DIR, 'references');
export const RESEARCH_DIR = path.join(DE_DIR, 'research');

export const siteDir = (site: string) => path.join(SITES_DIR, site);
export const designDir = (site: string) => path.join(siteDir(site), 'design');
export const runsDir = (site: string) => path.join(designDir(site), 'runs');
export const runDir = (site: string, runId: string) => path.join(runsDir(site), runId);
export const reviewsDir = (site: string) => path.join(designDir(site), 'reviews');
export const reportsDir = (site: string) => path.join(designDir(site), 'reports');

/** Directories inside a site that are never "app source" (edits there don't dirty the UI). */
export const NON_SOURCE_DIRS = ['design', 'node_modules', '.next', 'dist', 'build', 'out', '.astro', '.turbo', '.vercel', 'coverage'];

export function assertSiteName(site: string | undefined): string {
  if (!site || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(site)) {
    throw new UsageError(`site name must be kebab-case (a-z, 0-9, -), got: ${JSON.stringify(site)}`);
  }
  return site;
}

/** Which site (if any) an absolute file path belongs to, and whether it is app source. */
export function classifyPath(absFile: string): { site: string | null; isSource: boolean; isDesign: boolean } {
  const rel = path.relative(SITES_DIR, path.resolve(absFile));
  if (rel.startsWith('..') || path.isAbsolute(rel)) return { site: null, isSource: false, isDesign: false };
  const [site, top] = rel.split(path.sep);
  if (!site || top === undefined) return { site: site ?? null, isSource: false, isDesign: false };
  const isDesign = top === 'design';
  return { site, isSource: !NON_SOURCE_DIRS.includes(top), isDesign };
}

export class UsageError extends Error {}
