import { readFile } from "node:fs/promises";
import path from "node:path";

export async function treeOrNotTreeTwo(fileName?:string, input?:string, log?:false): Promise<number> {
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

  // for each line
  // we check each characters
  // if we find a tree
  // we go for the next tree
  // if it's on the same line space is the col diff
  // if it's not space is the line diff
  // with the space can focus the possible next line
  // when we found another tree we check if the last one is the "line" and col spaced has the 1 and 2

  let firstTree, secondTree, thirdTree, fourthTree = { l: -1, c: -1 };

  for (let currentLineIdx = 0; currentLineIdx < lines.length; currentLineIdx++) {
    const line = lines[currentLineIdx];
    if (line && line.length > 0) {
      for (let currentCrtIdx = 0; currentCrtIdx < line.length; currentCrtIdx++) {
        const crt = line[currentCrtIdx];
        if (crt) {
          if (crt === tree) {
            // here we go!
            firstTree = { l: currentLineIdx, c: currentCrtIdx };

            for (let subCurrentLineIdx = currentLineIdx; subCurrentLineIdx < lines.length; subCurrentLineIdx++) {
              const subLine = lines[subCurrentLineIdx];
              if (subLine && subLine.length > 0) {
                for (let subCurrentCrtIdx = 0; subCurrentCrtIdx < subLine.length; subCurrentCrtIdx++) {
                  const subCrt = subLine[subCurrentCrtIdx];
                  if (subCrt) {
                    if (subCrt === tree) {
                      const possibleSecondTree = { l: subCurrentLineIdx, c: subCurrentCrtIdx };
                      let space = -1; // can be same line, or not
                      if (subCurrentLineIdx === currentLineIdx) {
                        space = possibleSecondTree.c - firstTree.c;
                      } else {
                        space = possibleSecondTree.l - firstTree.l;
                      }

                      if (possibleSecondTree.l !== -1 && possibleSecondTree.c !== -1) {
                        secondTree = { ...possibleSecondTree };
                        const l = lines[possibleSecondTree.l];
                        if (l && l[possibleSecondTree.c + space] === tree) {
                          // 2 and 3 are on the same line
                          thirdTree = { l: possibleSecondTree.l, c: possibleSecondTree.c + space };
                        } else {
                          // 2 and 3 are not on the same line
                          const possibleThirdTreeLine = possibleSecondTree.l + space;
                          // what col ?
                          // either right or left?
                          // it's the opposite of first two
                          let possibleThirdTreeCol = -1;
                          if (firstTree.c > possibleSecondTree.c) {
                            // third is after second col
                            possibleThirdTreeCol = possibleSecondTree.c + space;
                          } else {
                            // third is before second col
                            possibleThirdTreeCol = possibleSecondTree.c - space;
                          }
                          if (possibleThirdTreeCol < 0 || possibleThirdTreeCol > line.length + 1) {
                            // oob
                            continue;
                          }
                          const y = lines[possibleThirdTreeLine];
                          if (y && y[possibleThirdTreeCol] === tree) {
                            // we got three!
                            thirdTree = { l: possibleThirdTreeLine, c: possibleThirdTreeCol };
                          }
                        }

                        // ok now we have 1 2 and 3
                        // 4 should be the same has 2 just below 3
                        if (thirdTree) {
                          const possibleFourthTree = {
                            l: thirdTree.l + (secondTree.l - firstTree.l),
                            c: secondTree.c
                          };
                          const u = lines[possibleFourthTree.l];
                          if (u && u[possibleFourthTree.c] === tree) {
                            total += 1;
                          } else {
                            continue;
                          }
                        } else {
                          thirdTree = undefined;
                          continue; // no thirdTree
                        }
                      } else {
                        secondTree = undefined;
                        continue; // no second tree
                      }
                    }
                  }
                }
              }
            }

          }
        }
      }
    }
  }

  return total;
}
