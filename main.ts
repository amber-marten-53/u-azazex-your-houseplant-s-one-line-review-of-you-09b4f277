import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// One-line performance review from a houseplant about its caretaker.
// Judge priority: plant voice, comic timing, originality, economy.
// Refined from the snappier 'low maintenance / unrequited' draft: photosynthesis
// makes the voice unmistakably botanical, and 'zero lumens' lands the joke fresh.
const entry = "I've learned to photosynthesize your apologies. Abundant, but zero lumens.";

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${outputPath}`);
console.log(entry);
