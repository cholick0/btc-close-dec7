import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Binance BTC/USDT levels read on 6 December 2026 (Finnhub snapshot,
// 2026-12-06 08:10:43 UTC): spot 43,921.08, prior daily close 44,839.24,
// intraday high 45,427.81, after a sharp 3-4 December selloff that based
// over the weekend.
const SPOT = 43_921;
const PRIOR_CLOSE = 44_839;
const INTRADAY_HIGH = 45_428;

// Monday's returning US ETF and futures flow is expected to retrace about
// 40% of Sunday's gap to the prior close, with offers at the intraday high
// capping the daily close below that prior close.
const RETRACE = 0.4;
const closeCall = Math.round(SPOT + RETRACE * (PRIOR_CLOSE - SPOT));

function fmt(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const entry =
  `Bitcoin closes 7 December at $${fmt(closeCall)} because Monday US ETF ` +
  `and futures flow lifts BTC off Sunday's base toward the ` +
  `${fmt(PRIOR_CLOSE)} prior close, while offers at the ` +
  `${fmt(INTRADAY_HIGH)} high cap the Binance daily close just below it.`;

// Gate: UTF-8 text of 1 to 240 characters, not only white space.
if (entry.trim().length === 0 || entry.length > 240) {
  throw new Error(`entry fails the 1-240 character gate: ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
