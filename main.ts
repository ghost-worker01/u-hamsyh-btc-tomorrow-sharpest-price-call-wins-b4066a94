// BTC Tomorrow: Sharpest Price Call Wins — entry program.
// Writes the one call (two sentences) to <output>/entry.txt.
// Deterministic: same bytes on every run. No network, no dependencies.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Thesis (why fade, not chase): BTC bounced +17% off the $40,833 liquidation
// low (5 Dec) to ~$47,500 but was rejected at the $48,767 high (7 Dec); the
// bounce is running on fumes — $1.8B weekly ETF outflows and 61% of supply
// underwater — and tomorrow's Fed decision is the one catalyst that can
// realistically move BTC inside 24h. The last clause is the falsifier:
// a daily close above $48,767 kills the call outright.
const ENTRY =
  "Tomorrow BTC fades from $47,500 toward $45,500: the Fed's decision lands on a bounce already rejected at $48,767, with nearly $2 billion of weekly ETF outflows and 61% of supply underwater behind it. Dead on a daily close above $48,767.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/tmp/btc-tomorrow-out";
mkdirSync(out, { recursive: true });
// Clear only the entries inside the output dir — never the dir itself.
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(out, "entry.txt")} (${ENTRY.length} chars)`);
