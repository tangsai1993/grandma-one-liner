// usage: node main.ts  (writes entry.txt to MAKEFUN_OUTPUT_DIR)
import { writeFileSync, mkdirSync } from "node:fs";
const line = "Grandma refuses reading glasses — she holds the menu at arm's length and says the prices look smaller that way.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", line + "\n");
console.log(line);
