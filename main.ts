// One-line joke entry for "The Robots Moved In".
// The mower was bought to kill weeds. It adopted one instead,
// and now the owner answers to his own machine for his own chore.
import * as fs from "node:fs";
import * as path from "node:path";

const JOKE =
  "My robot mower spared one dandelion, named it Daisy, and now I need its permission to mow my own lawn.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// The sealed gate wants 1-240 characters of real text on a single line.
function checkLine(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`joke must be 1-240 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("joke must not start or end with white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
}

checkLine(JOKE);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JOKE, "utf8");

// Read it back and prove the file holds exactly the joke we checked.
const written = fs.readFileSync(outFile, "utf8");
if (written !== JOKE) {
  throw new Error("read-back mismatch: entry.txt does not hold the joke");
}
checkLine(written);
