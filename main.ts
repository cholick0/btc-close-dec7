import { writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin closes 7 December at $44,288 because Monday US ETF and futures flow lifts BTC off Sunday's base toward the 44,839 prior close, while offers at the 45,428 high cap the Binance daily close just below it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
