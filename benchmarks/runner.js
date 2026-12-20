import { performance } from "node:perf_hooks";
import assert from "node:assert/strict";

export function createInput(size, shape, seed = 42) {
    if (!Number.isSafeInteger(size) || size < 0 || size > 10000) throw new RangeError("Invalid size");
    if (!["random", "sorted", "reverse", "duplicates"].includes(shape)) throw new TypeError("Unknown shape");
    let state = seed >>> 0;
    const next = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state; };
    const input = Array.from({length:size}, () => shape === "duplicates" ? next() % 8 : next() % 100003);
    if (shape === "sorted" || shape === "reverse") input.sort((a,b)=>a-b);
    if (shape === "reverse") input.reverse();
    return input;
}
export function median(samples) {
    if (!samples.length) throw new RangeError("Empty samples");
    const sorted = [...samples].sort((a,b)=>a-b);
    const m = Math.floor(sorted.length/2);
    return sorted.length % 2 ? sorted[m] : (sorted[m-1]+sorted[m])/2;
}
export function benchmarkSort(sort, input, repeats = 7, warmups = 2) {
    if (!Number.isInteger(repeats) || repeats < 1 || !Number.isInteger(warmups) || warmups < 0) throw new RangeError("Invalid repetitions");
    const expected = [...input].sort((a,b)=>a-b);
    const samples = [];
    for (let i=0; i<warmups+repeats; i++) {
        const trial = [...input];
        const start = performance.now();
        const result = sort(trial);
        const elapsed = performance.now()-start;
        assert.deepEqual(result, expected);
        assert.deepEqual(trial, input);
        assert.notEqual(result, trial);
        if (i>=warmups) samples.push(elapsed);
    }
    return {samples:samples.length, medianMs:median(samples), minMs:Math.min(...samples), maxMs:Math.max(...samples)};
}
