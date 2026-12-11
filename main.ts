// make.fun entry: "Funniest Error Message for Real Life Wins".
// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR (default
// /output), creating the directory first if it does not exist yet.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Error 404: Motivation not found. The task you requested has moved to tomorrow. Again. Please try again after coffee.";

// Resolve the destination once, then create it and write the single file.
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
