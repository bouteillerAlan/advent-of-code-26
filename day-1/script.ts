import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "./input");
const datas: string = await readFile("./input", "utf-8");

const dict: Record<string, number> = {};

const dataSplit: Array<string> = datas.split("\n");

// map keep insertion order, object order the keys :)
dataSplit.forEach((d: string, _idx: number) => {
  if (!dict[d]) dict[d] = 1;
  else dict[d] += 1;
});

console.log(dict);

