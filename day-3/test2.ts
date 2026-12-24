import { treeOrNotTree } from "./script.ts";
import { treeOrNotTreeTwo } from "./script2.ts";
import { treeOrNotTreeThree } from "./script3.ts";

const results: Record<string, number> = {
  mapOneR: 1,
  mapSixR: 6,
  mapFiveR: 5,
  mapAlotR: 196,
};

const tests: Record<string, Array<string>> = {
  mapOne: [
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
],

  mapSix: [
`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,

`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`
  ],

  mapFive: [
`#.###
.##.#
##.##
.#.#.
.##.#`
  ],

  mapAlot: [
`#######
#######
#######
#######
#######
#######
#######`
  ]
};

let space = 0;

Object.keys(tests).forEach((key: string) => {

  if (space < key.length) space = key.length;

  const expectedResult = results[`${key}R`];

  if (!expectedResult) {
    throw new Error("no result found for that test");
  }

  const testArray = tests[key];
  if (testArray && testArray.length > 0) {
    testArray.forEach(async (test) => {
      const result = await treeOrNotTreeThree(undefined, test);
      const passed = result === expectedResult;
      const status = passed ? "ok" : "failed";
      const color = passed ? "\x1b[32m" : "\x1b[31m";
      const keyPad = key.padEnd(space, " ");
      console.log(`${color}${keyPad} ${status}\x1b[0m`);
    });
  }
});
