/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 03: Bubble Sort
 *
 * Best-case time complexity: O(n)
 * Worst-case time complexity: O(n²)
 * Auxiliary space complexity: O(n), including input copy
 *
 * Returns a sorted copy without modifying the input.
 */

import { isDenseFiniteArray } from "./validate.js";

export function bubbleSort(items) {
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
        let swapped = false;

        for (let j = 0; j < sorted.length - i - 1; j++) {
            if (sorted[j] > sorted[j + 1]) {
                [sorted[j], sorted[j + 1]] = [
                    sorted[j + 1],
                    sorted[j]
                ];

                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return sorted;
}
