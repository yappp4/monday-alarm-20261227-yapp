// SPDX-License-Identifier: MIT
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const excuse = readFileSync(join(repoDir, "excuse.txt"), "utf8").trim();

if (excuse.length < 1 || excuse.length > 160) {
  throw new Error(`excuse must be 1-160 characters, got ${excuse.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, excuse, "utf8");
chmodSync(outputPath, 0o644);
console.log(`wrote ${excuse.length} characters to entry.txt`);
