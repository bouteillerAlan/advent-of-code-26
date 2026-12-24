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

  console.log("input is", input);

  const lines: Array<string> = data.split("\n");
  const tree = "#";
  let total = 0;

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    if (!line) continue;
    if (!/#/.test(line)) continue; // skip line without a tree

    console.log("\nline is", line);

    for (let colIdx= 0; colIdx < line.length; colIdx++) {
      const crt = line[colIdx];
      if (!crt) continue;

      console.log("crt is", crt);

      if (crt !== tree) continue; // skip that one since it's not a tree
      const currentPosition = { l: lineIdx, c: colIdx, v: crt };
      console.log("first position is", JSON.stringify(currentPosition));

      // now that we have the first one we need to find a second one
      // so we take the first one we found, and check 3 then 4
      // if it fail a test at any moment we pass to the next one
      // and if were at the end of the length of the last line we pass to
      // the second crt and so on

      for (let candidaLineIdx = currentPosition.l; candidaLineIdx < lines.length; candidaLineIdx++) {
        const candidaLine = lines[candidaLineIdx];
        console.log("candidaLine", candidaLine);
        if (!candidaLine) continue;
        console.log("currentPosition.c + 1", currentPosition.c + 1);

        const startIdx = currentPosition.l === candidaLineIdx ? currentPosition.c + 1 : 0; // skip the already checked col for the current line only
        for (let candidaColIdx = startIdx; candidaColIdx < candidaLine.length; candidaColIdx++) {
          const candidaCol = candidaLine[candidaColIdx];
          console.log("candidaCol", candidaCol);
          if (!candidaCol) continue;

          if (candidaLine[candidaColIdx] !== tree) continue;
          const candidaPosition = { l: candidaLineIdx, c: candidaColIdx, v: candidaLine[candidaColIdx] };
          console.log("candidaPosition", candidaPosition);

          // we skip the col that is behind the first square to count only one time each square
          if (candidaPosition.c <= currentPosition.c) continue;

          // so there we have two trees
          // we need to keep both spacings to handle squares that are rotated
          // we dont use abs value 'cause if we do so we got the wrong rotation
          const lineSpace = candidaPosition.l - currentPosition.l;
          const colSpace = candidaPosition.c - currentPosition.c;

          // rotate the spacing: move down by colSpace and left by lineSpace
          // apply that same move to corners 1 and 2 to find corners 3 and 4
          const maybeThree = {
            l: currentPosition.l + colSpace,
            c: currentPosition.c - lineSpace,
            v: "*"
          };

          const maybeFourth = {
            l: candidaPosition.l + colSpace,
            c: candidaPosition.c - lineSpace,
            v: "*"
          };

          const maybeThreeLine = lines[maybeThree.l];
          if (!maybeThreeLine) continue;

          const maybeThreeVal = maybeThreeLine[maybeThree.c];
          if (maybeThreeVal !== tree) continue;
          maybeThree.v = maybeThreeVal;

          const maybeFourthLine = lines[maybeFourth.l];
          if (!maybeFourthLine) continue;

          const maybeFourthVal = maybeFourthLine[maybeFourth.c];
          if (maybeFourthVal !== tree) continue;
          maybeFourth.v = maybeFourthVal;

          console.log("maybeThree", maybeThree);
          console.log("maybeFourth", maybeFourth);

          total += 1;
        }
      }
    }
    console.log("\n");
  }

  console.log(`########## 1: ${total}`);
  return total;
}

[`#...#
.....
.....
.....
#...#`,
`.#...
....#
.....
#....
...#.`].forEach(async (element) => {
    await treeOrNotTreeThree(undefined, element);
  });

const x = await treeOrNotTreeThree("./input", undefined);
console.log(`x ${x}`);
