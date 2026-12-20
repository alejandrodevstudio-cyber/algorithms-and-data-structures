/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 06: Merge Sort
 *
 * Strategy: Divide and Conquer
 * Time complexity: O(n log n)
 * Auxiliary space complexity: O(n)
 *
 * Returns a sorted copy without modifying the input.
 */

import { isDenseFiniteArray } from "./validate.js";

export function mergeSort(items) {
    if (
        !Array.isArray(items) ||
        !isDenseFiniteArray(items)
    ) {
        throw new TypeError(
            "Input must be an array of finite numbers."
        );
    }

    return sort(items);
}

function sort(items) {
    if (items.length <= 1) {
        return [...items];
    }

    const middle = Math.floor(items.length / 2);

    const left = sort(items.slice(0, middle));
    const right = sort(items.slice(middle));

    return merge(left, right);
}

function merge(left, right) {
    const result = [];

    let leftIndex = 0;
    let rightIndex = 0;

    while (
        leftIndex < left.length &&
        rightIndex < right.length
    ) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }

    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }

    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }

    return result;
}
