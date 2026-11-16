// Per-site state: approvals (sha256-pinned), freshness markers, gate overrides.
import fs from 'node:fs';
import path from 'node:path';
import { designDir, siteDir, UsageError } from './paths.ts';
import { readJson, writeJson, sha256File } from './fsx.ts';

export type Approval = { sha: string; at: string; by: string };
export type SiteState = {
  version: 1;
  site: string;
  createdAt: string;
  stack: string;
  appUrl: string;
  appDir: string;               // relative to the site dir
  tokensOut: string[];          // extra destinations for generated CSS, relative to the app dir (siteDir/appDir)
  // assetFirst: the build gate requires design/assets/signature.json (a critic-chosen signature asset). New sites get
  // true; sites that predate the gate (no key) see the check as a visible NOT ENFORCED warning until their asset round.
  enforce: { buildGate: boolean; stopVerify: boolean; writeScopes: boolean; assetFirst?: boolean };
  pages?: string[];              // inner pages `verify` also captures (paths under appUrl), e.g. ["/work/", "/contact/"]
  floors?: Partial<Record<string, number>>;
  approvals: Record<string, Approval>;
  lastSourceEdit?: { at: string; file: string };
  lastVerify?: { runId: string; at: string; ok: boolean; receipt: string };
  lastReview?: { runId: string; at: string; file: string };
};

export const statePath = (site: string) => path.join(designDir(site), 'state.json');

export function siteExists(site: string): boolean {
  return fs.existsSync(statePath(site));
}

export function loadState(site: string): SiteState {
  if (!siteExists(site)) throw new UsageError(`unknown site "${site}" — create it with: deos new ${site}`);
  return readJson<SiteState>(statePath(site));
}

export function saveState(s: SiteState): void {
  writeJson(statePath(s.site), s);
}

export function defaultState(site: string, stack = 'next'): SiteState {
  return {
    version: 1,
    site,
    createdAt: new Date().toISOString(),
    stack,
    appUrl: 'http://localhost:3000',
    appDir: '.',
    tokensOut: ['src/styles'],
    enforce: { buildGate: true, stopVerify: true, writeScopes: true, assetFirst: true },
    approvals: {},
  };
}

export function updateState(site: string, fn: (s: SiteState) => void): SiteState {
  const s = loadState(site);
  fn(s);
  saveState(s);
  return s;
}

export type ApprovalStatus = 'approved' | 'stale' | 'unapproved' | 'missing';

export function approvalStatus(s: SiteState, doc: string): ApprovalStatus {
  const file = path.join(designDir(s.site), doc);
  const sha = sha256File(file);
  if (!sha) return 'missing';
  const a = s.approvals[doc];
  if (!a) return 'unapproved';
  return a.sha === sha ? 'approved' : 'stale';
}

export function approve(site: string, doc: string, by: string): Approval {
  const file = path.join(designDir(site), doc);
  const sha = sha256File(file);
  if (!sha) throw new UsageError(`cannot approve ${doc}: ${path.relative(siteDir(site), file)} does not exist`);
  const a: Approval = { sha, at: new Date().toISOString(), by };
  updateState(site, (s) => { s.approvals[doc] = a; });
  return a;
}

export function listSites(sitesDir: string): string[] {
  if (!fs.existsSync(sitesDir)) return [];
  return fs.readdirSync(sitesDir).filter((d) => fs.existsSync(path.join(sitesDir, d, 'design', 'state.json'))).sort();
}
