// Array.every skips holes; use explicit indexed validation instead.
export function isDenseFiniteArray(items) {
    if (!Array.isArray(items)) return false;
    for (let i = 0; i < items.length; i++) {
        if (!Object.hasOwn(items, i) || !Number.isFinite(items[i])) return false;
    }
    return true;
}
