import { mkdirSync, writeFileSync } from "node:fs";

// One step per numbered check of the daily loop; joined with a single
// space so the emitted formula is exactly one line of plain text.
const STEPS: string[] = [
  "06:00 UTC daily: 1) Jupiter Price API v3 + Birdeye pull SOL and top-50 prices, volume, liquidity.",
  "2) Helius webhooks stream new pump.fun launches, holders, LP moves.",
  "3) Dexscreener screens: volume >$500k/24h, liquidity <$50k, top-10 holders >40%, price +15%/1h.",
  "4) LunarCrush + X API score social mentions; GLM flags shilling.",
  "5) Telegram alert only if 3+ signals align; dedup by mint, 6h cooldown, 1/mint/day.",
  "6) Log every check to Postgres; retry 3x, 30s backoff on 429; cache pulls 60s; missing data = no signal; page on-call if any feed silent 15 min; quiet Sundays raise the bar to $1M.",
];

const FORMULA: string = STEPS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
