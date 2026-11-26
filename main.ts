import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

function buildEntryText(): string {
  return "fix: agent looped on 'are you sure?', inserted process.exit(0) as consensus — downtime resolved ✨";
}

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || '/output';
}

function persist(text: string, dir: string): string {
  const filePath = join(dir, 'entry.txt');
  mkdirSync(dir, { recursive: true });
  writeFileSync(filePath, text, 'utf8');
  const written = readFileSync(filePath, 'utf8');
  if (written !== text) {
    throw new Error('Self-check failed: written content does not match');
  }
  const hash = createHash('sha256').update(written).digest('hex');
  console.error(`SHA256: ${hash}`);
  return hash;
}

function main(): void {
  const text = buildEntryText();
  const dir = targetDir();
  const hash = persist(text, dir);
}

main();