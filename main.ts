// Your Mom's Most Repeated Line — make.fun program/v1 entry.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader mounts
// that as /output; locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is the sentence my mom has said ten thousand times: the
// countdown. "I'm counting to three!" — and she never reaches three,
// because she always stalls at two-point-five. Every kid who grew up
// with a mom counting knows that stall; it is the exact detail that
// makes this line hers and no one else's.
//
// The sealed gate requires entry.txt to be UTF-8 text of 1–200
// characters, so the program counts the text first (by Unicode code
// point, as the gate does) and refuses to write anything that would
// fail it. The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, exactly as mom says it: the countdown that never reaches
// three. 15 characters, inside the 1–200 gate.
const LINE = "我數到三喔，一、二……二點五！";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1–200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry. Compare both the text
// and the byte length, so a truncated or altered write cannot slip
// through even if the string comparison were ever loosened.
const written = readFileSync(outPath, "utf8");
if (written !== LINE || Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(LINE, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(
  `wrote ${outPath} (${chars} characters, ${Buffer.byteLength(LINE, "utf8")} bytes)`,
);
