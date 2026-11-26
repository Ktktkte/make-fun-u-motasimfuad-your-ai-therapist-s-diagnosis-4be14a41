// Your AI Therapist's Diagnosis — make.fun entry.
// Reads entry.txt (next to this file) and writes it to the output dir.
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 200
// characters, not only white space, so validate before writing.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Load the diagnosis line from the file shipped next to this script.
function loadDiagnosis() {
  const here = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(here, "entry.txt"), "utf8").trim();
}

// Enforce the competition gate: one line, 1-200 chars, not blank.
function validateDiagnosis(line) {
  if (line.length === 0) {
    throw new Error("entry.txt is empty");
  }
  if (line.length > 200) {
    throw new Error("entry.txt is " + line.length + " chars, over the 200-char gate");
  }
  if (line.includes("\n")) {
    throw new Error("entry.txt must be a single line");
  }
  return line;
}

const line = validateDiagnosis(loadDiagnosis());

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
