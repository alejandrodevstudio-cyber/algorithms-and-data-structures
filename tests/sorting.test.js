/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Automated Tests: Sorting Algorithms
 *
 * Uses a shared test suite to validate
 * multiple sorting implementations.
 */

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { bubbleSort } from
    "../algorithms/sorting/bubble-sort.js";

import { selectionSort } from
    "../algorithms/sorting/selection-sort.js";

import { insertionSort } from
    "../algorithms/sorting/insertion-sort.js";

import { mergeSort } from
    "../algorithms/sorting/merge-sort.js";

const algorithms = [
    { name: "Bubble Sort", sort: bubbleSort },
    { name: "Selection Sort", sort: selectionSort },
    { name: "Insertion Sort", sort: insertionSort },
    { name: "Merge Sort", sort: mergeSort }
];

for (const { name, sort } of algorithms) {
    describe(name, () => {
        test("Sorts an unsorted array", () => {
            assert.deepEqual(
                sort([64, 34, 25, 12, 22, 11, 90]),
                [11, 12, 22, 25, 34, 64, 90]
            );
        });

        test("Handles an already sorted array", () => {
            assert.deepEqual(
                sort([1, 2, 3, 4, 5]),
                [1, 2, 3, 4, 5]
            );
        });

        test("Handles a reverse-sorted array", () => {
            assert.deepEqual(
                sort([5, 4, 3, 2, 1]),
                [1, 2, 3, 4, 5]
            );
        });

        test("Handles an empty array", () => {
            assert.deepEqual(sort([]), []);
        });

        test("Handles a single element", () => {
            assert.deepEqual(sort([42]), [42]);
        });

        test("Handles duplicate values", () => {
            assert.deepEqual(
                sort([5, 2, 5, 1, 2]),
                [1, 2, 2, 5, 5]
            );
        });

        test("Handles negative numbers and zero", () => {
            assert.deepEqual(
                sort([-5, 3, 0, -2, 8]),
                [-5, -2, 0, 3, 8]
            );
        });

        test("Handles decimal values", () => {
            assert.deepEqual(
                sort([3.5, 1.2, 2.8, 0.5]),
                [0.5, 1.2, 2.8, 3.5]
            );
        });

        test("Does not modify the original array", () => {
            const original = [3, 1, 2];
            const result = sort(original);

            assert.deepEqual(original, [3, 1, 2]);
            assert.deepEqual(result, [1, 2, 3]);
            assert.notEqual(result, original);
        });

        test("Rejects invalid input", () => {
            assert.throws(() => sort(null), TypeError);
            assert.throws(() => sort("123"), TypeError);
            assert.throws(
                () => sort([1, "2", 3]),
                TypeError
            );
            assert.throws(
                () => sort([1, NaN]),
                TypeError
            );
            assert.throws(
                () => sort([1, Infinity]),
                TypeError
            );
        });
    });
}