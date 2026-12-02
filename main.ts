// Sell Sunscreen to a Vampire — u-azazex-sell-sunscreen-to-a-vampire-77171bae
// One original English line, max 199 characters, that sells sunscreen to a
// vampire. The program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SPF 5000: the only sunscreen that lets a vampire watch the sunrise without becoming one — six centuries of FOMO, cured in a single coat.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const text = LINE.trim();
  if (text.length < 1 || text.length > 199) {
    throw new Error(`line must be 1-199 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, text, "utf8");

  // Read back and confirm the file holds exactly the validated line.
  const written = readFileSync(entryPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the validated line");
  }

  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
