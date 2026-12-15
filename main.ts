import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for missing the 9 AM call: specific, believable, no alarm/traffic cliche.
const entry =
  "Sorry I missed the 9 AM call — my toddler buried my phone in the laundry and answered it from her pillow fort.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
