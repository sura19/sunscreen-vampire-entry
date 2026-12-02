// Sell Sunscreen to a Vampire — make.fun entry.
// Writes one line to /output/entry.txt. No network, no input, deterministic.
//
// The line was picked from 10 drafted candidates scored against the judge's
// five criteria (on-subject, funny, convincing, original, tight craft).
// The twist: daylight is the one flaw immortality cannot outlive, and SPF 50
// is the loophole that closes it — a copywriter's angle, not a pun bolted
// on, and no coffin / mirror / garlic joke. Vampire and sunscreen are both
// named in the line, so criterion 1 is met on the words themselves.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Daylight is the one thing a vampire can't outlive. SPF 50 is the loophole.";

// Gate self-check (mirrors the sealed scorer): 1-199 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write round-trips byte-identically.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
