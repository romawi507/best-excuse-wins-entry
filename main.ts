import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one killer line, the funniest excuse for missing a deadline.
// Written verbatim with no trailing newline, so the file is byte-exact.
const EXCUSE =
  "Sorry it's late — my five-minute fix found four bugs, adopted two more, and now it has custody of the entire sprint.";

const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(OUTPUT_PATH, EXCUSE);
