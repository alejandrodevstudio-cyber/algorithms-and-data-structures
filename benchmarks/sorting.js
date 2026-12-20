import { writeFileSync, mkdirSync } from "node:fs";
import { cpus } from "node:os";
import { createInput, benchmarkSort } from "./runner.js";
import { bubbleSort } from "../algorithms/sorting/bubble-sort.js";
import { selectionSort } from "../algorithms/sorting/selection-sort.js";
import { insertionSort } from "../algorithms/sorting/insertion-sort.js";
import { mergeSort } from "../algorithms/sorting/merge-sort.js";
const sizes = process.argv.includes("--quick") ? [100, 500] : [100, 1000, 5000];
const shapes = ["random", "sorted", "reverse", "duplicates"];
const sorts = [bubbleSort, selectionSort, insertionSort, mergeSort];
const results = [];
for (const size of sizes) for (const shape of shapes) {
    const input = createInput(size, shape, 42);
    for (const sort of sorts) results.push({algorithm:sort.name,size,shape,...benchmarkSort(sort,input)});
}
console.table(results.map(r=>({...r,medianMs:r.medianMs.toFixed(4),minMs:r.minMs.toFixed(4),maxMs:r.maxMs.toFixed(4)})));
mkdirSync("benchmark-results", {recursive:true});
writeFileSync("benchmark-results/sorting.json", JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,cpu:cpus()[0]?.model,seed:42,warmups:2,repeats:7,results},null,2)+"\n");
console.log("Report: benchmark-results/sorting.json");
