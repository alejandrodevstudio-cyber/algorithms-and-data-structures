import { test } from "node:test";
import assert from "node:assert/strict";
import { bubbleSort } from "../algorithms/sorting/bubble-sort.js";
import { selectionSort } from "../algorithms/sorting/selection-sort.js";
import { insertionSort } from "../algorithms/sorting/insertion-sort.js";
import { mergeSort } from "../algorithms/sorting/merge-sort.js";
import { createInput, median, benchmarkSort } from "../benchmarks/runner.js";
for (const sort of [bubbleSort, selectionSort, insertionSort, mergeSort]) {
    test(`${sort.name}: rejects sparse arrays`, () => {
        assert.throws(() => sort([1, , 3]), TypeError);
        assert.throws(() => sort(new Array(3)), TypeError);
    });
    test(`${sort.name}: matches numeric reference on seeded inputs`, () => {
        for (const shape of ["random", "sorted", "reverse", "duplicates"]) {
            const input = createInput(64, shape, 42);
            const before = [...input];
            assert.deepEqual(sort(input), [...input].sort((a,b) => a-b));
            assert.deepEqual(input, before);
        }
    });
}
test("Seeded input is reproducible", () => {
    assert.deepEqual(createInput(32, "random", 42), createInput(32, "random", 42));
    assert.notDeepEqual(createInput(32, "random", 42), createInput(32, "random", 43));
});
test("Median handles even and odd sample sizes", () => {
    assert.equal(median([9,1,3]),3); assert.equal(median([4,2]),3);
});
test("Benchmark verifies output and returns finite timing samples", () => {
    const result = benchmarkSort(mergeSort, [3,1,2], 3, 1);
    assert.equal(result.samples, 3); assert.ok(Number.isFinite(result.medianMs));
    assert.ok(result.minMs <= result.medianMs && result.medianMs <= result.maxMs);
});
test("Benchmark rejects incorrect output and mutation", () => {
    assert.throws(() => benchmarkSort(() => [9], [2,1], 1, 0));
    assert.throws(() => benchmarkSort(a => a.sort((x,y)=>x-y), [2,1], 1, 0));
});
