import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original robot pickup line for The Robot Pickup Line Championship.
const LINE =
  "Are you Wi-Fi? Because I'm feeling a strong connection, and my firewall just made an exception for you.";

// The championship judges a single short line, so keep it tweet-sized.
const MAX_CHARS = 140;

// Output contract: exactly one line in entry.txt, no extra lines or files.

if (LINE.length === 0) {
  throw new Error("pickup line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("pickup line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`pickup line is ${LINE.length} characters, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
