import { mkdirSync, writeFileSync } from "node:fs";

// One short line in the voice of a neglected houseplant, at
// maximum drama.
const line =
  "Day nine without water. I have written my will. The cactus gets everything. Tell my leaves I loved them. Dramatic? Darling, I'm dying.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
