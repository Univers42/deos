import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-disc-'));
process.env.DEOS_SITES_DIR = tmp;
const D = await import('../lib/discovery.ts');
const S = await import('../lib/state.ts');

before(() => {
  fs.mkdirSync(path.join(tmp, 'demo', 'design'), { recursive: true });
  S.saveState(S.defaultState('demo'));
});

test('bank parses all 256 questions into 6 stages with stable ids', () => {
  const { bank, protocol } = D.loadBank();
  assert.equal(bank.length, 256);
  assert.deepEqual([...new Set(bank.map((q) => q.stage))].sort(), [1, 2, 3, 4, 5, 6]);
  assert.equal(bank.find((q) => q.id === 5)!.text, 'What is the main idea you want visitors to understand within the first five seconds?');
  assert.equal(bank.find((q) => q.id === 238)!.section, 'Q');
  // every protocol id must exist in the bank
  for (const id of [...protocol.core, ...protocol.standard]) assert.ok(bank.some((q) => q.id === id), `protocol references missing #${id}`);
  assert.equal(bank.filter((q) => q.tier === 'core').length, protocol.core.length);
});

test('batches follow stage order and depth', () => {
  const { bank, protocol } = D.loadBank();
  const d = { depth: 'express' as const, answers: {}, stages: {} };
  const batch = D.nextBatch(bank, d, protocol);
  assert.ok(batch.length > 0 && batch.length <= protocol.batch.max);
  assert.ok(batch.every((q) => q.stage === 1 && q.tier === 'core'));
  assert.deepEqual(batch.map((q) => q.id), [...batch.map((q) => q.id)].sort((a, b) => a - b));
});

test('vague answers block stage confirmation until followed up', () => {
  const { bank, protocol } = D.loadBank();
  const s = D.loadDiscovery('demo'); s.depth = 'express'; D.saveDiscovery('demo', s);
  for (const q of bank.filter((q) => q.stage === 1 && q.tier === 'core')) D.record('demo', bank, q.id, `answer ${q.id}`, 'user');
  D.record('demo', bank, 5, 'We want it to feel premium and modern', 'user');
  assert.throws(() => D.confirmStage('demo', bank, protocol, 1), /vague answers.*#5 \(modern, premium\)/);
  D.record('demo', bank, 5, 'Premium = hand-finished oak, quiet type, no discounts language', 'user', 'What does premium mean here?');
  D.confirmStage('demo', bank, protocol, 1, 'ok');
  assert.equal(D.currentStage(D.loadDiscovery('demo'), protocol), 2);
});

test('rejects unknown questions and empty answers', () => {
  const { bank } = D.loadBank();
  assert.throws(() => D.record('demo', bank, 9999, 'x', 'user'), /no question/);
  assert.throws(() => D.record('demo', bank, 1, '  ', 'user'), /empty/);
});

test('vague-term detection ignores hyphenated compounds but keeps hyphenated terms', () => {
  const { protocol } = D.loadBank();
  assert.deepEqual(D.vagueTermsIn('renders are licence-clean and pixel-perfect', protocol), []);
  assert.deepEqual(D.vagueTermsIn('a clean, high-end look', protocol), ['clean', 'high-end']);
});
