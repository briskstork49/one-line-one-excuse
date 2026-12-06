import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The final boss escaped QA, unionized the NPCs, and is now refusing to be defeated until working conditions improve.";

// The competition allows a single sentence of at most 200 characters.
if (SENTENCE.length < 1 || SENTENCE.length > 199) {
  throw new Error(`sentence must be 1-199 chars, got ${SENTENCE.length}`);
}
if (SENTENCE.split(".").filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
