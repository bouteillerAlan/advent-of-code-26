import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "./input.bak");
const datas: string = await readFile(filePath, "utf-8");

const dict: Record<string, number> = {};

const dataSplit: Array<string> = datas.split("\n");

dataSplit.forEach((id: string) => {
  if (id) {
    if (!dict[id]) {
      dict[id] = 1;
    } else {
      dict[id] = dict[id] + 1;
    }
  }
});

console.log(dataSplit);
console.log(dict);

const sorted = Object.keys(dict).sort((a, b) => {
  if (dict[a] && dict[b]) {
    return dict[b] - dict[a];
  }
  return 0;
});

let result = 1;

for (let i = 0; i < new Array(3).length; i++) {
  const v = sorted[i];
  if (v) {
    result = Number.parseInt(v, 10) * result;
  }
}

console.log(`result: ${result}`);

const bsorted = Object.keys(dict).sort((a, b) => {
  if (dict[a] && dict[b]) {
    return dict[a] - dict[b];
  }
  return 0;
});

let bresult = 1;

for (let i = 0; i < new Array(3).length; i++) {
  const v = bsorted[i];
  if (v) {
    bresult = Number.parseInt(v, 10) * bresult;
  }
}

console.log(`bresult: ${bresult}`);
