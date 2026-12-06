import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The final boss escaped QA, unionized the NPCs, and is now refusing to be defeated until working conditions improve.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
