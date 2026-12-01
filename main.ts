// One-Line Language Roast — entry program for
// make.fun bounty u-kiencx-one-line-language-roast-2f3f1500.
//
// The program writes a single original roast, one line of at most
// 160 characters, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The roast itself was written by hand in this session: it targets Go,
// whose most recognisable habit is the `if err != nil` check after
// nearly every call, and the punch lands on the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One line, 103 characters. No second sentence, no setup padding:
// the language is named up front, the jab names something every Go
// programmer recognises on sight, and the punch is the final clause:
// the community really does defend the boilerplate as idiomatic.
const ROAST =
  "Go: half your code is `if err != nil`, and the other half is Stack Overflow insisting that's idiomatic.";

function main(): void {
  if (ROAST.length < 1 || ROAST.length > 160) {
    throw new Error(`roast must be 1-160 characters, got ${ROAST.length}`);
  }
  if (ROAST.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (ROAST.includes("\n")) {
    throw new Error("roast must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), ROAST + "\n", "utf8");
}

main();
