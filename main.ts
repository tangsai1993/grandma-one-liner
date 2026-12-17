// usage: node main.ts — prints the one-liner and saves it as entry.txt
import fs from "node:fs";
import path from "node:path";
const joke = [
  "Grandma will not wear reading glasses;",
  "she just holds the menu farther off",
  "and swears the prices shrink with distance.",
].join(" ");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), joke + "\n", "utf8");
process.stdout.write(joke + "\n");
