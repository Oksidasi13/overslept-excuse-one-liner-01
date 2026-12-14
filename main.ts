// The Funniest Excuse You Overslept With — one line, judged head to head.
//
// Angle chosen, after drafting and discarding the crowded shelves
// (alarm clocks with feelings, cats on chests, blankets winning custody,
// snooze buttons unionising): the sleeper did not dodge the workday, he
// already served it in a dream. Waking on time would have meant doing
// the same day twice, and the refusal lands as the final three words —
// "a double shift" — which is where a single-reading judge feels it.
//
// The line is deliberately plain-spoken. No exclamation mark begging
// for the laugh, no setup that needs a second sentence to pay off, and
// the apology up front keeps it reading as an excuse rather than a
// free-floating joke about work.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late: I dreamed the entire workday, and I refuse to work a double shift.";

// The sealed gate takes UTF-8 text of 1 to 120 characters and nothing
// else goes before the judge, so check the exact string being shipped
// instead of trusting that a future edit stays inside the limit.
// Counting code points keeps the check honest if a curly apostrophe or
// an em dash ever sneaks into the wording.
function assertGateLegal(line: string): void {
  const characters = [...line].length;
  if (characters < 1 || characters > 120) {
    throw new Error(`excuse is ${characters} characters; the gate allows 1-120`);
  }
  if (line.trim() !== line || line.includes("\n")) {
    throw new Error("excuse must be one trimmed line with no padding");
  }
}

function writeEntry(directory: string, payload: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), payload, "utf8");
}

assertGateLegal(EXCUSE);
const payload = `${EXCUSE}\n`;

// Graded copy first: MAKEFUN_OUTPUT_DIR when the harness sets it, the
// documented /output otherwise. If this write fails the run should
// fail too, so it is intentionally not wrapped in a try block.
writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output", payload);

// Best-effort local copy so a plain local run leaves something to
// inspect afterwards. A read-only working directory is not a reason
// to lose the graded entry above, hence the swallowed error.
try {
  writeEntry("output", payload);
} catch {
  // The /output copy already holds the entry; nothing else to do.
}
