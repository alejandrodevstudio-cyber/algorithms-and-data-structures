/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 05: Insertion Sort
 *
 * Best-case time complexity: O(n)
 * Worst-case time complexity: O(n²)
 * Auxiliary space complexity: O(n), including input copy
 *
 * Returns a sorted copy without modifying the input.
 */

import { isDenseFiniteArray } from "./validate.js";

export function insertionSort(items) {
    if (
        !Array.isArray(items) ||
        !isDenseFiniteArray(items)
    ) {
        throw new TypeError(
            "Input must be an array of finite numbers."
        );
    }

    const sorted = [...items];

    for (let i = 1; i < sorted.length; i++) {
        const current = sorted[i];
        let j = i - 1;

        while (j >= 0 && sorted[j] > current) {
            sorted[j + 1] = sorted[j];
            j--;
        }

        sorted[j + 1] = current;
    }

    return sorted;
}
