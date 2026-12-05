// Bitcoin Price Call: One Number, One Case — entry for make.fun.
// Writes one Bitcoin price call to /output/entry.txt. The sealed scorer
// requires UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$46,200 by tomorrow's close: the $42,000 flush washed out leveraged longs, buyers stepped in above $45,000, and a relief bounce toward $47,000 is the path of least resistance.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line outside the 1-280 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
