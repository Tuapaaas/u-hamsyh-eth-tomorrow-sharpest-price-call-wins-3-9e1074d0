import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ETH price call for tomorrow (Mon 2026-12-07), researched Sun 2026-12-06 ~11:00 WIB.
// Live price at research time: $1,391.14 (CoinGecko), +0.31% in 24h.
// Context: ETH flushed from ~$1,614 (4 Dec) to a $1,243 low (5 Dec), liquidating
// ~$600M mostly longs; US spot ETFs saw $70M net outflows on 4 Dec. Price has
// reclaimed the $1,312 pivot and funding is flat. Fed decision due 9 Dec.
const ENTRY = `ETH closes Monday 7 Dec near $1,470, up from $1,391 today. Friday's flush to $1,243 liquidated about $600M, mostly longs, and cleared the leveraged overhang; price has already reclaimed the $1,312 pivot while funding sits flat, so the forced selling is spent and shorts must now buy back into strength. The $70M ETF outflow on 4 Dec is priced in, and the Fed decision on 9 Dec keeps dip-buyers active ahead of it. The move runs toward the $1,450-$1,500 shelf where Friday's sellers first broke down. Invalidation: a daily close below $1,312.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
// Empty only the contents of the output dir; never remove the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars)`);
