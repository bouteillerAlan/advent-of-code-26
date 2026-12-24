import { readFile } from "node:fs/promises";
import path from "node:path";

const expectedResult = [3, 2, 5, 4, 1, 1];
const expectedTotal = 16;

const possibleText = ["r", "o", "y", "g", "b", "v"];
// text say "you can have the barcode printer produce any color you like
// in those positions" so let's take one
const t = "y";

let data: string | null = null;
const filePath = path.join(import.meta.dirname, "./input");
data = await readFile(filePath, "utf-8");
if (data.length === 0) throw new Error("no data :c");

const barcodes: Array<string> = data.split("\n");
if (barcodes.length === 0) throw new Error("no barcodes :c");

let total = 0;

for (let barcodeIdx = 0; barcodeIdx < barcodes.length; barcodeIdx++) {
  const barcode = barcodes[barcodeIdx];
  if (!barcode) continue; // skip empty line
  let cost = 0;

  // here the line is full of ? so the cost is one
  const reg = /^\?+$/;
  if (reg.test(barcode)) {
    cost = 1
    total += cost;
    continue;
  }

  // code bar is already full so we "only" need to find the pattern
  if (!barcode.includes("?")) {
    //
    continue;
  }

  // tests
  let result = "fail";
  if (cost === expectedResult[barcodeIdx]) {
    console.log("ok");
  }
  console.log(`[${expectedResult[barcodeIdx]} should be ${cost}: ${result}]`);
}

if (total !== expectedTotal) {
  console.log(`total is wrong ${total} should be ${expectedTotal}`);
} else {
  console.log("total is ok");
}
