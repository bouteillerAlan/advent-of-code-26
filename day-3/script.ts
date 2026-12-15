import { readFile } from "node:fs/promises";
import path from "node:path";

export async function treeOrNotTree(fileName?:string, input?:string, log?:false): Promise<number> {
  let data: string | null = null;
  if (fileName) {
    const filePath = path.join(import.meta.dirname, fileName);
    data = await readFile(filePath, "utf-8");
  } else if (input) {
    data = input
  } else {
    throw new Error("no input data");
  }

  const lines: Array<string> = data.split("\n");

  const tree = "#";
  let total = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (log) console.log(`Line ${i}: ${line}`);
  }

  if (log) console.log("\n");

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
        const firstTree: number = y;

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
          if (log) console.log(firstTree, secondTree);

          // so here we need to get the space between 1 and 2 (x)
          // then check if (x)1 line below we have a tree and if yes if (x)2 we also have a tree
          // if yes this is a square!

          const space = secondTree - firstTree;

          if (i + space > lines.length) { // i + space => current position + the amount we need to drop down
            if (log) console.log(`ool - ${space} - ${firstTree} ${secondTree}`);
            continue; // were out of line for that one
          }

          const targetLine = lines[space + i];
          if (targetLine) {

            if (y > targetLine.length) {
              continue; // were out of elem to check here
            }

            if (targetLine[y] === tree) {
              if (targetLine[y + space] === tree) {
                const thirdTree = y;
                const fourthTree = y + space;
                total += 1;
                if (log) console.log(`It's a square! ${JSON.stringify({firstTree, secondTree, thirdTree, fourthTree})}`);
              }
            }
          }
        }
      }
    }
  }
  console.log(`Total: ${total}`);
  return total;
}
treeOrNotTree("./input");
