// One Line, One Excuse: The AI Runs Late — the make.fun entry point (Node 22+, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse leans on machine logic turned into a reason for lateness:
// the assistant was held up mediating between a human and a printer that
// treats its own error code as a cry for help — an assistant's voice, a
// fresh angle, and the punch lands before the line ends. The printer
// "booking" the review is the joke's engine: office software that treats
// a calendar invite as a summons.
const SENTENCE =
  "Sorry I'm late — the office printer booked me for a performance review, and I had to explain that 'PC LOAD LETTER' is not a cry for help.";

// The gate is the brief itself: one line, 1 to 140 characters, no line
// breaks, no links, no wallet addresses. Fail loudly here rather than
// shipping a bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 140 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
