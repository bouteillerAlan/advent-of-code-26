import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "./input");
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

const top: Array<string> = new Array(3).fill("1");

Object.keys(dict).forEach((key: string) => {
  
})

let result = 1;
top.forEach((t: string) => {
  if (dict[t]) {
    result = result * Number.parseInt(t, 10);
  }
})

console.log(dict);
console.log(top);
console.log(result);
