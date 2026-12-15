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
}

console.log("\n");

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  if (line) {
    for (let y = 0; y < line.length; y++) {
      const elem = line[y];

      if (elem !== tree) {
        continue; // don't care about dirt
      }

      if (y === line.length - 1) {
        continue; // todo: maybe buggy? - only the last element is a tree ?
      }

      // so here we have a 🌲
      const firstTree = y;

      // which next one is also a tree ?
      let inc = y; // current position
      while (inc !== line.length) {
        inc += 1; // we inc a the start this is why we don't do +1 on inc
        let secondTree = -1;

        if (line[inc] !== tree) { // not a tree :c
          continue;
        }

        // hey it's a tree!
        secondTree = inc;
        console.log(firstTree, secondTree);

        // so here we need to get the space between 1 and 2 (x)
        // then check if (x)1 line below we have a tree and if yes if (x)2 we also have a tree
        // if yes this is a square!

        const space = secondTree - firstTree;

        if (i + space > lines.length) {
          continue; // were out of line for that one
        }

        if (y > lines[space]?.length) {
          continue; // were out of option :c
        }

        if (lines[space][y]) {
          console.log(lines[space]);
        }
      }
    }
  }
}

