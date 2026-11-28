// One Word for Your Wi-Fi — entry program (v1).
//
// Writes a single original word describing home Wi-Fi to /output/entry.txt.
// The word is fixed in the source: no network calls, no model calls, no
// randomness, no clock reads, no files read from outside this repository.
// Every run therefore produces byte-identical output.
//
// The word: "picky"
//   Home Wi-Fi is picky: full bars in the living room, dead in the bedroom,
//   fine for one device and gone for another, for no reason anyone can see.
//   It is funny at once, true of how home Wi-Fi actually behaves, a fresh
//   angle (not "slow" / "laggy" / "buffering"), and instantly understood
//   with no context — and it works as a network name.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "picky";

// Gate guard (RULES.txt): the entry must be UTF-8 text of 1 to 20
// characters, not only white space — refuse to write anything else.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  throw new Error(`gate: word must be 1-20 non-blank characters, got ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read-back guard: fail loudly instead of silently leaving a wrong file.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD) {
  throw new Error(`read-back mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
}
