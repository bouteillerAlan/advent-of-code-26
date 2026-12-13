import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "./input");
const data: string = await readFile(filePath, "utf-8");
const lines: Array<string> = data.split("\n");

const tree = "#";
const dirt = ".";

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  console.log(`Line ${i}: ${line}`);

  if (line) {
    for (let y = 0; y < line.length; y++) {
      const e = line[y];
      if (e === tree) console.log("t");
      if (e === dirt) console.log("d");
    }
  }
}

