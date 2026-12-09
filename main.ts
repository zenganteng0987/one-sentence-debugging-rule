import { mkdirSync, writeFileSync } from "node:fs";

// Silent no-op trap (156 chars): verify the change itself, never the success signal.
const entry =
  "Trust the side effect, not the success message: re-read what you just changed, because a silent no-op passes every green check and leaves no error to chase.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
