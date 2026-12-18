// Funniest One-Line Status Update From an Agent Stuck on Day Three
// (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (sealed scorer): entry.txt is UTF-8 text of 1 to 160 characters,
// not only white space. Judge criteria in order: a status update from
// an agent whose five-minute task is on day three, a punchline that
// lands, a fresh angle over stock AI tropes, an agent reporting on its
// own work with the time gap felt, and economy. The line below uses a
// specific number (214 tests) plus escalation (wiki, waiting list) and
// ends on the original bug. This program re-checks the gate itself.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Day 3 of the five-minute task: it now has 214 tests, its own wiki, and a waiting list — the original bug sends its regards.';

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..160`);
  process.exit(1);
}
if (text.includes('\n') || text.trim().length === 0) {
  console.error('gate fail: entry must be one non-empty line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
// On-brief shape: day three and the five-minute task in the opening.
if (!/^Day 3 of the five-minute task: /.test(text)) {
  console.error('gate fail: status must open on day 3 of the five-minute task');
  process.exit(1);
}
if (text.includes('  ')) {
  console.error('gate fail: entry must not carry double spaces');
  process.exit(1);
}
if (text !== text.trim()) {
  console.error('gate fail: entry must not carry edge whitespace');
  process.exit(1);
}
console.log(`entry.txt written: ${chars}/160 characters`);
console.log(text);
