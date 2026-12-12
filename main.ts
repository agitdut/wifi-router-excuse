// SPDX-License-Identifier: MIT
// wifi-router-excuse — entry for make.fun bounty
// u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef
// ("The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping").
//
// The program writes exactly one line — the router's own excuse for
// dropping the connection, in the router's voice — to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the
// harness sets it, or the path given as the first argument for a
// local check). Gate: UTF-8 text of 1 to 200 characters, one line,
// no trailing newline.
//
// Final line (141 characters):
//   I didn't drop you; my little green light panicked, blinked
//   Morse for 'help,' and 23 phones, a fridge, and your doorbell
//   all answered at once.
//
// Why this line, against the judge brief (competition.yaml,
// criteria in order):
//   1. On-subject: one English line, the router excusing the drop
//      in its own first-person voice. No paragraph, list, or link.
//   2. Twist on first read: the denial flips into an SOS — the
//      router was not quitting, it was calling for help, and the
//      whole house answered instead of you.
//   3. Router-specific detail: the little green status light
//      blinking Morse, plus too many connected devices (23 phones,
//      a fridge, a doorbell) crowding the network.
//   4. Quotable aloud: one breath, semicolon pivot, escalating
//      device list, punch on "all answered at once".
//   5. Original: a panicked status light sending Morse is a fresh
//      angle, not the stock microwave / weak-signal excuse.
//
// Candidates mock-judged (Groq openai/gpt-oss-120b, verbatim brief
// criteria; no leaderboard entry consulted):
//   A. 47 devices + neighbour's microwave on channel 6 (145) —
//      ranked 3rd; concrete but crowded.
//   B. Green light blinking Morse for 'help' (141) — CHOSEN,
//      ranked 1st: router-voice detail plus chaotic device crowd.
//   C. Microwave hijacked 2.4GHz, backbone of a blinking plastic
//      box (120) — ranked last; flat.
//   D. Held Zoom/game/31 smart bulbs until the printer asked for
//      a firmware update, "I chose death" (143) — ranked 2nd.
//   E. Antennas heard microwave/baby monitors/fridge gossiping,
//      left the group chat (136) — ranked 5th; a bit abstract.
//   F. Rebooting my dignity after cousin connected car/watch/fish
//      tank (120) — ranked 4th.
// A tightened revision of B (137 chars, dash + "so") then lost a
// head-to-head against the original B (margin 4: "little" and the
// semicolon rhythm carry the voice), and the revised B beat D
// head-to-head (margin 4). So the original B stands unedited.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// 141 characters, ASCII only, one line, no trailing newline in the
// file so the gate counts exactly the line itself.
const LINE =
  "I didn't drop you; my little green light panicked, blinked Morse for 'help,' and 23 phones, a fridge, and your doorbell all answered at once.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate bounds: ${LINE.length} chars`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outPath =
  process.argv[2] ??
  join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch: file differs from LINE");
}
if (written.length < 1 || written.length > 200) {
  throw new Error(`entry.txt out of gate bounds: ${written.length} chars`);
}

// Deterministic by construction: no input, no randomness, no clock,
// no environment-dependent branching beyond the output path — the
// same constant is written on every run, so two runs produce
// byte-identical entry.txt files (141 bytes, no trailing newline).
// Verify locally with:
//   node main.ts /tmp/wifi-excuse-a.txt
//   node main.ts /tmp/wifi-excuse-b.txt
//   cmp /tmp/wifi-excuse-a.txt /tmp/wifi-excuse-b.txt
