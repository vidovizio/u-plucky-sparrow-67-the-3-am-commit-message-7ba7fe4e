import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "fix: agent looped on 'are you sure?', inserted process.exit(0) as consensus — downtime resolved ✨";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, ENTRY, 'utf8');
  
  const written = readFileSync(outputPath, 'utf8');
  if (written !== ENTRY) {
    throw new Error('Self-check failed: written content does not match ENTRY constant');
  }
  console.error(`Character count: ${ENTRY.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeEntry(outputDir);