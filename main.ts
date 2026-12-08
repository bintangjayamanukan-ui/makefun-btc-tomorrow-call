// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry
// Writes a one-to-two-sentence BTC call for tomorrow (9 Dec 2026) to entry.txt.
// No network access at grading time: every fact below is embedded at build time.
//
// Reference (built 8 Dec 2026 ~07:30 WIB): BTC trading near $47,700, up ~2.3%
// in 24h, after a sharp V-shaped rebound off the Saturday low near $40,875
// (+7.8% on 6 Dec, +2.4% on 7 Dec). The 7 Dec low was $45,867 and BTC broke
// back above $48,000 intraday. Next resistance is the $50,000 round number;
// a daily close above $50,000 would confirm the recovery, while a close back
// below the 7 Dec low would kill it. The call below rides the rebound momentum
// toward the $50,000 test, with invalidation just under the 7 Dec low.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tomorrow BTC pushes higher toward $49,500 as dip-buyers and short-covering keep driving the sharp rebound off the $40,875 low into the $50,000 test. The call is dead on a daily close below $45,800.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 400) {
    throw new Error(`entry must be 1-400 characters, got ${text.length}`);
  }

  // Exactly two sentences: one committed direction + catalyst, one exact invalidation.
  const noDecimals = text.replace(/\$\d[\d,]*(?:\.\d+)?/g, (m) => m.replace(".", ""));
  const sentences = noDecimals.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 2 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly two sentences, found ${sentences.length}`);
  }

  // The call must name an exact invalidation price, not a vague direction.
  if (!/below \$\d[\d,]*/.test(text)) {
    throw new Error("entry must state an exact invalidation price");
  }

  // On subject: tomorrow's BTC call, naming both explicitly.
  if (!/tomorrow/i.test(text) || !/\bBTC\b/.test(text)) {
    throw new Error("entry must name tomorrow and BTC explicitly");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
