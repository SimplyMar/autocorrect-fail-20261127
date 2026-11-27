// Writes a single-line autocorrect fail (1..199 UTF-8 characters) to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

const ENTRY =
  "Hey Grandma, I finally set up your monthly autopsy so you never have to worry about bills again.";

function validateEntry(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Entry must be a single non-empty line");
  }
  const charCount = [...line].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Entry is ${charCount} chars; must be 1..${MAX_CHARS}`);
  }
  return line;
}

function writeEntry(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, content, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on platforms without POSIX mode bits.
  }
}

writeEntry(OUTPUT_PATH, validateEntry(ENTRY));
