// Seven-Day Desk-Break Plan — make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
// Writes the plan as UTF-8 text (1-1000 chars) to /output/entry.txt.
// No input, no network, no dependencies: fully deterministic.

export const PLAN: string = [
  "Seven-Day Desk-Break Plan: 5 min a day, no equipment. Sit tall, feet flat. Stop if anything hurts.",
  "Day 1 Mon 10:00 Neck + eyes: ear to shoulder 15s each side; chin tucks x8; gaze 6m away 20s; breathe in 4, out 6, x4.",
  "Day 2 Tue 11:00 Shoulders: roll back x8 each; squeeze blades 5s x6; arms up 15s; gaze far 20s; breathe 4-6 x4.",
  "Day 3 Wed 13:30 Back: seated twist 15s each side; chair cat-cow x6; stand, hands on hips, lean back slightly 10s; gaze far 20s; breathe 4-6 x4.",
  "Day 4 Thu 10:30 Hands: prayer stretch 15s; fingers wide 5s x6; wrist circles x8 each way; shake loose 10s; gaze far 20s; breathe 4-6 x4.",
  "Day 5 Fri 15:00 Legs: seated march x10 each; ankle circles x8 each way; calf raises x10, hold desk; reach up 15s; gaze far 20s; breathe 4-6 x4.",
  "Day 6 Sat 09:30 Reset: favourite move from each day, 30s each; slow neck tilts; gaze far 20s; breathe 4-6 x6.",
  "Day 7 Sun 09:30 Check-in: gentle stretch 2 min; note stiff spots; set next week's times; gaze far 20s; breathe 4-6 x6.",
].join("\n");

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = PLAN + "\n";

// Gate: the sealed scorer needs UTF-8 text of 1 to 1000 characters.
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  console.error(`entry.txt would be ${chars} characters, outside 1-1000`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, text, "utf8");
chmodSync(file, 0o644);
console.log(`wrote ${file} (${chars} characters, 7 days, <=5 min/day)`);
