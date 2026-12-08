/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 02: Binary Search
 *
 * Time complexity: O(log n) — worst case
 * Auxiliary space complexity: O(1)
 *
 * Requires an array of numbers sorted
 * in ascending order.
 *
 * Returns a matching index or -1.
 */

export function binarySearch(items, target) {
    if (!Array.isArray(items)) {
        throw new TypeError("Input must be an array.");
    }

    if (!Number.isFinite(target)) {
        throw new TypeError(
            "Target must be a finite number."
        );
    }

    let left = 0;
    let right = items.length - 1;

    while (left <= right) {
        const middle = left + Math.floor(
            (right - left) / 2
        );

        if (items[middle] === target) {
            return middle;
        }

        if (items[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return -1;
}