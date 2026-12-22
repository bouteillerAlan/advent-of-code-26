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

      if (currentPosition.v !== tree) continue; // skip that one since it's not a tree
      if (!currentPosition.l || !currentPosition.c) continue; // that seem a bad one (:

      // now that we have the first one we need to find a second one
      // so we take the first one we found, and check 3 then 4
      // if it fail a test at any moment we pass to the next one
      // and if were at the end of the length of the last line we pass to
      // the second crt and so on

      for (let candidaLineIdx = currentPosition.l; candidaLineIdx < lines.length; candidaLineIdx++) {
        const candidaLine = lines[candidaLineIdx];
        if (!candidaLine) continue;

        for (let candidaColIdx = currentPosition.c; candidaColIdx < candidaLine.length; candidaColIdx++) {
          const candidaCol = candidaLine[candidaColIdx];
          if (!candidaCol) continue;

          const candidaPosition = { l: candidaLineIdx, c: candidaColIdx, v: candidaLine[candidaColIdx] };
          if (candidaPosition.v !== tree) continue;

          // so there we have two tree
          // and we need the space between them to try to find a 3 and 4
          // space seem to be away col to col space even if the 1 and 2 are
          // not on the same line
          // 2 can be before or after 1 so we need to "positive" the result
          let space = Math.abs(candidaPosition.c - currentPosition.c);
          if (!space) continue;

          // so now we have the spacing, and the position of the first two corner
          // to find the 3 one we need to start from the line of the 1 corner since
          // the spacing is from there (corner 3 is below 1 and the 4 below the 2)
          const targetLineIdx = currentPosition.l + space + 1;

          // I can loop over that line but we have - in theory - all the data
          // to target precisely the position
          //
          // or (it seem to be an error) I can loop over each characters of the
          // targeted line and try to find the replica of the position 1 and 2 since
          // it seem to be the same in any case for 3 and 4

          const targetLine = lines[targetLineIdx];
          if (!targetLine) continue;

          for (let idx = 0; idx < targetLine.length; idx++) {
            const elem = targetLine[idx];
            if (!elem || elem !== tree) continue;
            const maybeThree = { l: targetLineIdx, c: idx, v: elem };
            const maybeFourth = {
              l: Math.abs(currentPosition.l - candidaPosition.l),
              c: candidaPosition.c
            };
            if (maybeFourth.l > lines.length) continue; // lines oob
            const maybeFourthLine = lines[maybeFourth.l];
            if (!maybeFourthLine) continue;
            if (maybeFourthLine.length > maybeFourth.c) continue; // col oob
            if (maybeFourthLine[maybeFourth.c] !== tree) continue;
            total += 1;
          }

          // todo: done ??????

          // todo: if we found no 3 or no 4 we continue
        }
      }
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
