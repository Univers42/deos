// The signature asset (asset first): the one hero asset a site is built around, chosen by the critic (or a human)
// from ≥ 3 variants, before layout. Recorded in design/assets/signature.json; paths are relative to design/.
import fs from 'node:fs';
import path from 'node:path';
import { designDir } from './paths.ts';
import type { SiteState } from './state.ts';

export type SignatureVariant = { id: string; file: string; kind: 'image' | 'video' | 'render' | 'live3d' | 'frames'; source: string; licence: string; credit?: string; brief?: string; notes?: string };
export type Signature = { version: 1; brief: string; variants: SignatureVariant[]; chosen: string; chosenBy: string; review?: string; derived?: { palette?: string[]; composition?: string } };

export const signaturePath = (site: string) => path.join(designDir(site), 'assets', 'signature.json');

/** Every problem with a signature record (empty = valid). */
export function signatureErrors(site: string, sig: Signature): string[] {
  const dd = designDir(site);
  const errs: string[] = [];
  const variants = Array.isArray(sig.variants) ? sig.variants : [];
  if (variants.length < 3) errs.push(`needs ≥ 3 variants to choose from (has ${variants.length})`);
  for (const v of variants) {
    if (!v.id || !v.file) { errs.push('a variant lacks id or file'); continue; }
    if (!fs.existsSync(path.join(dd, v.file))) errs.push(`variant ${v.id}: ${v.file} not found`);
    if (!v.source?.trim()) errs.push(`variant ${v.id}: no source`);
    if (!v.licence?.trim()) errs.push(`variant ${v.id}: no licence`);
  }
  if (!variants.some((v) => v.id === sig.chosen)) errs.push(`chosen "${sig.chosen}" is not a variant`);
  // The builder never certifies itself: the critic (or a human) picks.
  if (!/^(visual-critic|human)\b/.test(sig.chosenBy ?? '')) errs.push(`must be chosen by the critic or a human ("visual-critic …" / "human: <name>"), not "${sig.chosenBy ?? ''}"`);
  if (!sig.brief?.trim()) errs.push('no media brief referenced');
  return errs;
}

export function loadSignature(site: string): Signature | null {
  const f = signaturePath(site);
  return fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, 'utf8')) as Signature) : null;
}

export function describeChosen(sig: Signature): string {
  const v = sig.variants.find((x) => x.id === sig.chosen);
  return v ? `${v.id} · ${v.kind} · ${v.source} (${v.licence})` : sig.chosen;
}

export function checkSignature(site: string, s: SiteState) {
  const name = 'signature asset chosen';
  const enforced = s.enforce.assetFirst === true;
  const sig = loadSignature(site);
  const problem = !sig ? 'design/assets/signature.json missing — write MEDIA_BRIEF.md, make ≥ 3 variants, run deos media sheet, let the critic choose' : signatureErrors(site, sig).join('; ');
  if (!problem) return { name, ok: true, detail: `${describeChosen(sig!)}, chosen by ${sig!.chosenBy}` };
  if (!enforced) return { name, ok: true, advisory: true, detail: `NOT ENFORCED (site predates the asset-first gate; after its signature-asset round set enforce.assetFirst=true): ${problem}` };
  return { name, ok: false, detail: problem };
}
