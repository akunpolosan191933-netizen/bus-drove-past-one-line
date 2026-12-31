import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const ENTRY = "Your wave flashed in my wing mirror but the timetable says express and express routes don't do guilt.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, ENTRY + "\n", "utf8");

console.log(`Written: ${ENTRY}`);
console.log(`Character count: ${ENTRY.length}`);
