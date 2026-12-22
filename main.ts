// The printer explains itself: one petty, first-person excuse for
// jamming at the worst possible moment, written deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You shook my toner like a maraca in front of guests, so I waited for your 6:12 a.m. boarding pass to jam: dignity is a two-way tray.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

main();
