import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "./input.real");
const data: string = await readFile(filePath, "utf-8");
const instructions = data.split("");
const mapPattern = "roygbv";
const emplacements = mapPattern.split("");

// the pattern sorted by weight for the part 2
// it's oygbvr, the same has part 1 but r is last because
// it's the farthest since we start a "r"
//
// yes I lost time and the solution is just to write the right string in mapPattern
// but hey I have fun, right ? right ... ?
const instSorted: Array<string> = instructions;
instSorted.sort((a, b) => {
  if (a === b) return 0;
  if (a === "r") return -1;
  if (b === "r") return 1;
  return mapPattern.indexOf(b) - mapPattern.indexOf(a);
});
console.log(instSorted);

console.log({instructions, emplacements});

// note: first move is always r, so we start at position 0
// we count step

const debug = [];

// keep buf outside the loop luke
let patternInc = 0;
let totalStep = 0;

for (let i = 0; i < instructions.length; i++) {
  const step = instructions[i];

  // if (step === "r") continue; // skip already "stepped" first r

  if (step) {
    let go = true;

    // we should also exit if the value of the step doesn't exist on the pattern
    if (!emplacements.includes(step)) {
      go = false;
    }

    while (go) {
      patternInc += 1;
      totalStep += 1;

      console.log({
        step: step,
        empl: emplacements[patternInc],
        tots: totalStep
      });

      if (patternInc === mapPattern.length) { // restart the pattern
        patternInc = 0;
      }

      if (step === emplacements[patternInc]) { // we found it
        go = false;
      }

    }

    debug.push(totalStep);
    totalStep = 0;
  }
}

console.log(debug);

let result = 0;
for (let i = 0; i < debug.length; i++) {
  const d = debug[i];
  if (d) {
    result += d;
  }
}

console.log(`result is: ${result}`);
