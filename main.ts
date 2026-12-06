// One-Sentence Moon Restaurant Review — make.fun bounty entry.
//
// Craft: a dry critic's verdict (two stars for a "decent" soup) anchored to
// concrete Moon-only detail (the Sea of Tranquility dining room, regolith
// soup, water refilled once an hour, a bill charged by the kilo), then one
// fresh comic turn — at one-sixth gravity the bill-by-weight pricing makes
// the critic feel thin enough to order dessert. A single sentence,
// punchline at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The Sea of Tranquility dining room earns two stars for a decent regolith soup, the waiter refills your water once an hour, and paying a bill charged by the kilo at one-sixth gravity is the first time I've felt thin enough to order dessert.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW + "\n", "utf8");
