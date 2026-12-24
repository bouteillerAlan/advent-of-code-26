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
        if (currentPosition.c + 1 > candidaLine.length) continue; // oob
        console.log("currentPosition.c + 1", currentPosition.c + 1);

        const startIdx = currentPosition.l === candidaLineIdx ? currentPosition.c + 1 : 0; // skip the already checked col for the current line only
        for (let candidaColIdx = startIdx; candidaColIdx < candidaLine.length; candidaColIdx++) {
          const candidaCol = candidaLine[candidaColIdx];
          console.log("candidaCol", candidaCol);
          if (!candidaCol) continue;

          if (candidaLine[candidaColIdx] !== tree) continue;
          const candidaPosition = { l: candidaLineIdx, c: candidaColIdx, v: candidaLine[candidaColIdx] };
          console.log("candidaPosition", candidaPosition);

          // so there we have two tree
          // and we need the space between them to try to find a 3 and 4
          // space seem to be away col to col space even if the 1 and 2 are
          // not on the same line
          // 2 can be before or after 1 so we need to "positive" the result
          let space = -1;
          const positionTwo = Math.abs(candidaPosition.c - currentPosition.c);
          space = positionTwo;
          if (space < 0) continue;
          console.log("space is", space);

          // so now we have the spacing, and the position of the first two corner
          // to find the 3 one we need to start from the line of the 1 corner since
          // the spacing is from there (corner 3 is below 1 and the 4 below the 2)
          const targetLineIdx = currentPosition.l + space;
          console.log("targetLineidx", currentPosition.l, space);
          console.log("targetLineidx", targetLineIdx);

          // I can loop over that line but we have - in theory - all the data
          // to target precisely the position
          //
          // or (it seem to be an error) I can loop over each characters of the
          // targeted line and try to find the replica of the position 1 and 2 since
          // it seem to be the same in any case for 3 and 4

          const targetLine = lines[targetLineIdx];
          if (!targetLine) continue;
          console.log("target line", targetLine);

          for (let idx = 0; idx < targetLine.length; idx++) {
            const elem = targetLine[idx];
            if (!elem || elem !== tree) continue;

            console.log("found a tree", elem);
            const maybeThree = { l: targetLineIdx, c: idx, v: elem };

            let maybeFourth = {
              l: maybeThree.l + Math.abs(currentPosition.l - candidaPosition.l), // same spaced has 1 and 2
              c: maybeThree.c + space,
              v: "*"
            };

            if (maybeFourth.l > lines.length) continue; // lines oob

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
