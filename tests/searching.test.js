/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Automated Tests: Searching Algorithms
 */

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { linearSearch } from
    "../algorithms/searching/linear-search.js";

import { binarySearch } from
    "../algorithms/searching/binary-search.js";

describe("Linear Search", () => {
    test("Finds the first element", () => {
        assert.equal(linearSearch([10, 20, 30], 10), 0);
    });

    test("Finds a middle element", () => {
        assert.equal(linearSearch([10, 20, 30], 20), 1);
    });

    test("Finds the last element", () => {
        assert.equal(linearSearch([10, 20, 30], 30), 2);
    });

    test("Returns -1 for a missing value", () => {
        assert.equal(linearSearch([10, 20, 30], 99), -1);
    });

    test("Handles an empty array", () => {
        assert.equal(linearSearch([], 10), -1);
    });

    test("Handles a single element", () => {
        assert.equal(linearSearch([42], 42), 0);
    });

    test("Returns the first matching index", () => {
        assert.equal(linearSearch([10, 20, 10], 10), 0);
    });

    test("Supports unsorted arrays", () => {
        assert.equal(linearSearch([30, 10, 20], 10), 1);
    });

    test("Supports strings and strict equality", () => {
        assert.equal(
            linearSearch(["Git", "JavaScript"], "JavaScript"),
            1
        );

        assert.equal(linearSearch([10], "10"), -1);
    });

    test("Rejects invalid input", () => {
        assert.throws(
            () => linearSearch(null, 10),
            TypeError
        );
    });
});

describe("Binary Search", () => {
    test("Finds the first element", () => {
        assert.equal(binarySearch([10, 20, 30], 10), 0);
    });

    test("Finds the middle element", () => {
        assert.equal(binarySearch([10, 20, 30], 20), 1);
    });

    test("Finds the last element", () => {
        assert.equal(binarySearch([10, 20, 30], 30), 2);
    });

    test("Returns -1 for a missing value", () => {
        assert.equal(binarySearch([10, 20, 30], 25), -1);
    });

    test("Handles an empty array", () => {
        assert.equal(binarySearch([], 10), -1);
    });

    test("Handles single-element arrays", () => {
        assert.equal(binarySearch([42], 42), 0);
        assert.equal(binarySearch([42], 10), -1);
    });

    test("Supports negative numbers and zero", () => {
        assert.equal(
            binarySearch([-20, -10, 0, 10, 20], -10),
            1
        );

        assert.equal(
            binarySearch([-20, -10, 0, 10, 20], 0),
            2
        );
    });

    test("Supports duplicate values", () => {
        const items = [10, 20, 20, 20, 30];
        const index = binarySearch(items, 20);

        assert.equal(items[index], 20);
    });

    test("Handles large sorted arrays", () => {
        const items = Array.from(
            { length: 10000 },
            (_, index) => index
        );

        assert.equal(binarySearch(items, 7890), 7890);
    });

    test("Rejects invalid input", () => {
        assert.throws(
            () => binarySearch(null, 10),
            TypeError
        );

        assert.throws(
            () => binarySearch([10, 20], NaN),
            TypeError
        );

        assert.throws(
            () => binarySearch([10, 20], "10"),
            TypeError
        );
    });
});