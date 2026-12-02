// Sell Sunscreen to a Vampire — u-azazex-sell-sunscreen-to-a-vampire-77171bae
// One original English line, max 199 characters, that sells sunscreen to a
// vampire. The program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// Craft notes (judge brief: funnier, more convincing, more original):
// - On-subject first: sunscreen (SPF 5000) and vampire are both unmistakable.
// - The twist is the vampire's real problem, not a bolted-on pun: a vampire
//   has never seen a sunrise. The pitch sells the one thing it cannot buy.
// - Convincing: "the only sunscreen that lets..." + a concrete payoff (a
//   sunrise, FOMO cured in a single coat) — a reason to buy, not just a joke.
// - Original: no coffin, mirror or garlic joke; the sunrise angle is fresh.
// - Tight: 136 characters, one breath, every word earning its place.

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
