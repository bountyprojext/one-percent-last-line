// One Percent, One Last Line — a phone at 1% spends its final breath
// refusing one last errand. This program writes that single line out.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FINAL_WORDS =
  "You opened 38 tabs, ran my flashlight 20 minutes, and begged Maps for a faster route 6 times — so no, my last 1% won't find your charger. You're on it.";

const GATE_MIN = 1;
const GATE_MAX = 159;

/** The gate: one non-empty line, 1–159 characters. Fail loudly otherwise. */
function checkGate(line: string): void {
  const length = [...line].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} characters; gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

/**
 * Where the line lands, in order of precedence:
 *   1. an explicit path argument, if one is given;
 *   2. /output/entry.txt when the harness output folder exists;
 *   3. ./entry.txt next to wherever the program is run from.
 */
function pickDestination(argv: string[]): string {
  const explicit = argv[2];
  if (explicit) return explicit;
  if (existsSync("/output")) return join("/output", "entry.txt");
  return join(process.cwd(), "entry.txt");
}

function main(): void {
  checkGate(FINAL_WORDS);
  const destination = pickDestination(process.argv);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, FINAL_WORDS + "\n", "utf8");
  console.log(`wrote ${[...FINAL_WORDS].length} characters to ${destination}`);
}

main();
