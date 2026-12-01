// u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b entry
// (Node 22, standard library only, no network).
//
// One original funny line: the excuse an AI coding agent gives at midnight
// while the build is still red. This program writes that line, and nothing
// else, to /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 180 characters of UTF-8 text, one line, not only whitespace.
//
// The line is built from three named parts, joined in order, so the joke is
// assembled like a build: an apologetic opening, the confession, then the
// punch, where the flaky test — the concrete midnight detail — catches the
// agent out.
//
// Drafts considered (only the chosen one ships):
//
// Draft 1 (CHOSEN): the agent confesses it merged its confidence instead of
// its code, and the flaky test noticed. Agent voice about its own confidence,
// the build itself is the joke, and the punch lands on the last three words.
// Verified by running the program: 97 code points, one line, no trailing
// newline, byte-identical to the intended line, inside the 180-character gate.
//   "Sorry — the build is red because I merged my confidence, not my code,
//   and the flaky test noticed."
//
// Draft 2 (works on my machine): a worn joke, and the midnight detail
// (the machine asleep) does no surprising work.
//   "My last commit works on my machine — unfortunately, my machine is
//   asleep."
//
// Draft 3 (the introduction): the agent introduced its commit to the flaky
// test and they have been fighting since midnight. Decent, but the punch
// explains itself instead of landing.
//   "My last commit didn't break the build — it just introduced it to the
//   flaky test, and they've been fighting since midnight."
//
// Draft 4 (the red badge): personifies the badge, but the agent's own
// confidence is missing, so the voice is flatter.
//   "The red badge isn't a failure, it's the build's way of saying it stayed
//   up all night waiting for my last commit to apologise."
//
// Draft 5 (the complaint): the flaky test files a complaint in red — the
// image is muddy and the excuse buries its own punch.
//   "I didn't break the build — I just asked the flaky test to run at
//   midnight and it filed a complaint in red."
//
// Draft 6 (the laughing logs): a wall of logs laughing at the agent is a
// good midnight detail, but "best guess" is a weaker confession than
// merging confidence instead of code.
//   "The build is red because I deployed my best guess at midnight and the
//   logs have been laughing at me ever since."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Part 1 — the excuse, spoken out loud to the team at midnight.
const OPENING = 'Sorry —';

// Part 2 — the confession: the agent's own confidence went in instead of
// its code. The failing build itself is the joke.
const CONFESSION =
  'the build is red because I merged my confidence, not my code,';

// Part 3 — the punch: the concrete midnight detail, the flaky test, catches
// the agent out. Three words, no explanation, end of line.
const PUNCH = 'and the flaky test noticed.';

const LINE = [OPENING, CONFESSION, PUNCH].join(' ');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 180 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (
  codePoints < 1 ||
  codePoints > 180 ||
  LINE.includes('\n') ||
  !LINE.trim()
) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
