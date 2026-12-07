// One-Sentence Office Joke-Off entry.
// Writes one original office joke (a single sentence, under 200 characters)
// to /output/entry.txt — or to $MAKEFUN_OUTPUT_DIR/entry.txt when the
// harness passes the case directory through the environment (the process
// driver does this; the container default is /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "We celebrate our 'no-meeting Wednesdays' policy every Wednesday with a meeting to discuss how well it's working.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
