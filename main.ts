import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Daily 07:00 UTC: pull SOL price/volume/funding/open interest (Birdeye, CoinGecko), DEX flow and whale wallets (Helius, Dune), unlocks/liquidations, and X/news sentiment. Score 0-100: trend 30, flow 30, derivatives 20, sentiment 20. Alert only if the score crosses 70/30, SOL moves over 5% in 1h, funding exceeds 0.05%/8h, or a tracked wallet moves over $1m; dedupe by signal hash, 6h cooldown, escalate only on new evidence. Send one brief: verdict, top 3 drivers with numbers, invalidation level, next check. Quiet day = one line, no noise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry.length);
