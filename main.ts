import { mkdirSync, writeFileSync } from "node:fs";

const entry = `La Vie Est Belle inspired-by perfume — original blend, 50.0g total (16% oils)
All fragrance oils, weighed on a kitchen scale (0.1g steps):
TOP: pear 0.8g, blackcurrant 0.6g
HEART: iris 1.0g, jasmine 0.9g, orange blossom 0.7g
BASE: praline 1.6g, vanilla 1.2g, patchouli 0.5g, tonka bean 0.7g
Oils total 8.0g + perfumer's alcohol 42.0g = 50.0g.
1) Put a clean glass cup on the scale, tare it to zero, then weigh in the base oils, then heart, then top. 2) Pour in the alcohol and stir gently for 1 minute. 3) Funnel into a dark 50ml glass spray bottle and cap tightly. 4) Macerate 14 days in a cool, dark place, shaking gently once a day, then spray.
Patch test first: spray a little on inner forearm skin, wait 24 hours, and do not use if it irritates.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}
