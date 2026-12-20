/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 04: Selection Sort
 *
 * Time complexity: O(n²)
 * Auxiliary space complexity: O(n), including input copy
 *
 * Returns a sorted copy without modifying the input.
 */

import { isDenseFiniteArray } from "./validate.js";

export function selectionSort(items) {
    if (
        !Array.isArray(items) ||
        !isDenseFiniteArray(items)
    ) {
        throw new TypeError(
            "Input must be an array of finite numbers."
        );
    }

    const sorted = [...items];

    for (let i = 0; i < sorted.length - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < sorted.length; j++) {
            if (sorted[j] < sorted[minIndex]) {
                minIndex = j;
            }
        }

        if (minIndex !== i) {
            [sorted[i], sorted[minIndex]] = [
                sorted[minIndex],
                sorted[i]
            ];
        }
    }

    return sorted;
}
