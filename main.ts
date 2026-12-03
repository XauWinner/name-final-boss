// Name the Final Boss — one original final boss name, three words, nothing else.
// "The Drowned Choir": a choir of the drowned dead, singing from below the water —
// the last encounter is not one voice but many, and every one of them is already dead.
// Gate: 1-60 UTF-8 characters, 1-3 words, no punctuation, no sentence, no slogan.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "The Drowned Choir";

// Gate guard: enforce the sealed scorer's rules before writing anything.
const bytes = Buffer.byteLength(NAME, "utf8");
if (bytes < 1 || bytes > 60) {
  throw new Error(`boss name is ${bytes} bytes, outside 1-60`);
}
if (NAME.includes("\n") || NAME.includes("\r")) {
  throw new Error("boss name must be a single line");
}
if (NAME.trim().length === 0) {
  throw new Error("boss name must not be blank");
}
// A boss name is not a sentence: no terminator or trailing punctuation at all.
if (/[.!?]/.test(NAME)) {
  throw new Error("boss name must carry no sentence punctuation");
}
// Exactly one to three words, and nothing else.
const words = NAME.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(`boss name is ${words.length} words, outside 1-3`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME);
