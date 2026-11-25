// Charm the Commuter Forecast — batch3 entry (charmcommuter)
// Weather for a city that does not exist, told gently enough
// to make a bored commuter smile before the train comes.
// Writes the forecast to the output dir exactly as graded:
// clears the CONTENTS of the output dir (never the dir itself,
// which is a mount point), then writes entry.txt with no
// trailing newline.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST_LINE =
  "Port Sorrow: light rain of other people's umbrellas, highs of almost, lows of again. Trains apologise in advance.";

function outputDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function clearContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  clearContents(dir);
  writeFileSync(join(dir, "entry.txt"), FORECAST_LINE, "utf8");
}

main();
