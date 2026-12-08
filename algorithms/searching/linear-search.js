/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 01: Linear Search
 *
 * Time complexity: O(n) — worst case
 * Auxiliary space complexity: O(1)
 *
 * Returns the index of the first matching value,
 * or -1 when the target is not found.
 */

export function linearSearch(items, target) {
    if (!Array.isArray(items)) {
        throw new TypeError("Input must be an array.");
    }

    for (let index = 0; index < items.length; index++) {
        if (items[index] === target) {
            return index;
        }
    }

    return -1;
}