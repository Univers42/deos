// The Claude Code hooks are part of the harness contract: test them exactly as Claude Code calls them (JSON on stdin).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const sites = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-hooks-'));
const env = { ...process.env, DEOS_SITES_DIR: sites, CLAUDE_PROJECT_DIR: root };
const hook = (name: string, input: object) => {
  const r = spawnSync('node', [path.join(root, '.claude', 'hooks', name)], { input: JSON.stringify(input), env, encoding: 'utf8' });
  return { code: r.status, out: r.stdout ? JSON.parse(r.stdout) : null, stderr: r.stderr };
};
spawnSync('node', [path.join(root, '.design-engineering', 'scripts', 'deos.ts'), 'new', 'h'], { env });
fs.mkdirSync(path.join(sites, 'h', 'src'), { recursive: true });
const app = path.join(sites, 'h', 'src', 'page.tsx');
const review = path.join(sites, 'h', 'design', 'reviews', 'review-x.json');

test('critic cannot write app code; can write reviews', () => {
  assert.equal(hook('guard.ts', { hook_event_name: 'PreToolUse', tool_name: 'Write', agent_type: 'visual-critic', tool_input: { file_path: app } }).out.hookSpecificOutput.permissionDecision, 'deny');
  assert.equal(hook('guard.ts', { hook_event_name: 'PreToolUse', tool_name: 'Write', agent_type: 'visual-critic', tool_input: { file_path: review } }).out, null);
});

test('design-engineer cannot edit tokens or approved design docs', () => {
  const r = hook('guard.ts', { hook_event_name: 'PreToolUse', tool_name: 'Edit', agent_type: 'design-engineer', tool_input: { file_path: path.join(sites, 'h', 'design', 'tokens.json') } });
  assert.match(r.out.hookSpecificOutput.permissionDecisionReason, /design-engineer may not write sites\/h\/design\/tokens\.json/);
});

test('build gate blocks app code until design is approved', () => {
  const r = hook('guard.ts', { hook_event_name: 'PreToolUse', tool_name: 'Write', tool_input: { file_path: app } });
  assert.match(r.out.hookSpecificOutput.permissionDecisionReason, /DEOS build gate/);
  const st = JSON.parse(fs.readFileSync(path.join(sites, 'h', 'design', 'state.json'), 'utf8'));
  st.enforce.buildGate = false; fs.writeFileSync(path.join(sites, 'h', 'design', 'state.json'), JSON.stringify(st));
  assert.equal(hook('guard.ts', { hook_event_name: 'PreToolUse', tool_name: 'Write', tool_input: { file_path: app } }).out, null);
});

test('post-edit lints and marks the UI dirty; stop then blocks once', () => {
  fs.writeFileSync(app, 'export default () => <div onClick={() => {}} style={{ color: "#7c3aed" }}>Lorem ipsum</div>;\n');
  const r = hook('post-edit.ts', { hook_event_name: 'PostToolUse', tool_name: 'Write', tool_input: { file_path: app } });
  const ctx = r.out.hookSpecificOutput.additionalContext as string;
  for (const rule of ['div-onclick', 'lorem', 'hardcoded-color']) assert.match(ctx, new RegExp(rule));
  assert.equal(hook('stop-verify.ts', { hook_event_name: 'Stop', stop_hook_active: false }).out.decision, 'block');
  assert.equal(hook('stop-verify.ts', { hook_event_name: 'Stop', stop_hook_active: true }).out, null);
});

test('critic subagent must leave a validated review', () => {
  assert.equal(hook('stop-verify.ts', { hook_event_name: 'SubagentStop', agent_type: 'visual-critic', stop_hook_active: false }).out.decision, 'block');
});

test('hooks never crash the session on garbage input', () => {
  for (const h of ['guard.ts', 'post-edit.ts', 'stop-verify.ts']) assert.equal(spawnSync('node', [path.join(root, '.claude', 'hooks', h)], { input: 'not json', env }).status, 0);
});
