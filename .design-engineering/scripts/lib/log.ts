import { styleText } from 'node:util';

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (fmt: Parameters<typeof styleText>[0], s: string) => (tty ? styleText(fmt, s) : s);

export const c = {
  ok: (s: string) => paint('green', s),
  warn: (s: string) => paint('yellow', s),
  err: (s: string) => paint('red', s),
  dim: (s: string) => paint('dim', s),
  bold: (s: string) => paint('bold', s),
  cyan: (s: string) => paint('cyan', s),
};

export const mark = { pass: c.ok('PASS'), fail: c.err('FAIL'), warn: c.warn('WARN'), skip: c.dim('SKIP'), info: c.cyan('INFO') };

export function table(rows: string[][]): string {
  if (!rows.length) return '';
  const strip = (s: string) => s.replace(/\x1b\[[0-9;]*m/g, '');
  const widths = rows[0].map((_, i) => Math.max(...rows.map((r) => strip(r[i] ?? '').length)));
  return rows.map((r) => r.map((cell, i) => cell + ' '.repeat(widths[i] - strip(cell).length)).join('  ')).join('\n');
}
