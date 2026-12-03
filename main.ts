// The One Percent Excuse — make.fun u-pad1221-the-one-percent-excuse-81abf91a
// Writes exactly one line — the excuse a laptop gives as it dies at 1% battery —
// to /output/entry.txt. Node 22, no dependencies, no network.
// The line is assembled from its three beats at run time, gated against the
// sealed rule (UTF-8 text, 1-200 characters, not only whitespace), written,
// then read back to verify the bytes match.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BEATS = [
  "My last percent goes to my will.",
  "You get nothing.",
  "The fan gets everything.",
];
const LINE = BEATS.join(" ");

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("entry.txt read-back mismatch");
