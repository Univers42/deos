// Shared hook I/O. Hooks must be fast, idempotent, and never crash the session: on internal error they allow.
import fs from 'node:fs';

export type HookInput = {
  hook_event_name: string; session_id?: string; cwd?: string; tool_name?: string;
  tool_input?: { file_path?: string; content?: string; notebook_path?: string };
  agent_type?: string; agent_id?: string; stop_hook_active?: boolean; source?: string;
};

export function readInput(): HookInput {
  try { return JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { return { hook_event_name: 'unknown' }; }
}

export const emit = (obj: unknown) => { process.stdout.write(JSON.stringify(obj)); process.exit(0); };

export async function guarded(fn: () => Promise<void> | void) {
  try { await fn(); }
  catch (e) { process.stderr.write(`[deos hook] internal error (allowed): ${(e as Error).message}\n`); process.exit(0); }
}
