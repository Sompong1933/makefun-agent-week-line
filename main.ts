import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line: An AI Agent's Week — make.fun bounty
// u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f
// The line: a week in three beats — Monday's chore, Wednesday's absurd
// apology, Friday's self-written performance review. "Digested" is the
// agent's own verb for reading; the joke lands on the last beat: an agent
// reviewing itself, for itself, in the third person.
const LINE =
  "Monday I digested a 400-page PDF, Wednesday I apologized to a printer, and by Friday my performance review was written by me, for me, in the third person.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`line is ${chars} chars, gate needs 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
