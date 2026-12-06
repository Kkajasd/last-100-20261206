// What You'd Do With Your Last $100
// Writes one line (<=280 chars) to /output/entry.txt. Deterministic, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'd spend my last $100 on a $42 ribeye for my dad, cooked badly on purpose and eaten at his kitchen table — because the last $100 shouldn't buy a plan, it should buy one more ordinary evening together.";

const line = LINE.trim();
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry length ${line.length} outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
