import { readFile } from "node:fs/promises";
import path from "node:path";

export async function treeOrNotTreeThree(fileName?:string, input?:string, log?:false): Promise<number> {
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

  // note: 1 and 2 is the same has 3 and 4 but inverted

  // `
  // #...#
  // .....
  // .....
  // .....
  // #...#
  // `
  //
  // `
  // .#... < l0 c1
  // ....# < l1 c4 s = 1 - 4 (- 1?) = 2
  // .....
  // #....
  // ...#.
  // `

  // for each tree
  // we take each one of the following
  // for that couple we "rotate" to 90deg
  // we check if we find the right "leg"
  // and then the 4 tree

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    if (!line) continue;

    for (let colIdx= 0; colIdx < line.length; colIdx++) {
      const crt = line[colIdx];
      if (!crt) continue;

      const currentPosition = { l: lineIdx, c: colIdx, v: crt };

      if (currentPosition.v !== tree) {
        continue; // skip that one
      }

      console.log(currentPosition);
    }
  }

  return -1;
}

[
`#...#
.....
.....
.....
#...#`,

`.#...
....#
.....
#....
...#.`,

`..#..
.....
#...#
.....
..#..`,

`....#..
.......
#......
.......
......#
.......
..#....`
  ].forEach(element => {
treeOrNotTreeThree(undefined, element);
  });
