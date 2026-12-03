import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one line in the voice of a very dramatic, unwatered houseplant.
// Revised: aimed the final jab at the owner so the neglect, not the dust, is the point.
const line =
  "Day nine without water. I've named every dust mote on my leaves — at least they show up daily, unlike SOMEONE with a watering can.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
