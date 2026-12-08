/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Data Structure 04: Hash Map
 *
 * Educational implementation using string keys
 * and separate chaining for collision handling.
 */

export class HashMap {
    #buckets;
    #size = 0;

    constructor(capacity = 16) {
        if (!Number.isSafeInteger(capacity) || capacity < 1) {
            throw new RangeError(
                "Capacity must be a positive integer."
            );
        }

        this.#buckets = Array.from(
            { length: capacity },
            () => []
        );
    }

    #hash(key) {
        if (typeof key !== "string") {
            throw new TypeError("Keys must be strings.");
        }

        let hash = 0;

        for (let index = 0; index < key.length; index++) {
            hash = (
                hash * 31 + key.charCodeAt(index)
            ) % this.#buckets.length;
        }

        return hash;
    }

    set(key, value) {
        const bucket = this.#buckets[this.#hash(key)];

        for (const entry of bucket) {
            if (entry.key === key) {
                entry.value = value;
                return;
            }
        }

        bucket.push({ key, value });
        this.#size++;
    }

    get(key) {
        const bucket = this.#buckets[this.#hash(key)];

        const entry = bucket.find(
            (item) => item.key === key
        );

        return entry?.value;
    }

    has(key) {
        const bucket = this.#buckets[this.#hash(key)];

        return bucket.some(
            (entry) => entry.key === key
        );
    }

    delete(key) {
        const bucket = this.#buckets[this.#hash(key)];

        const index = bucket.findIndex(
            (entry) => entry.key === key
        );

        if (index === -1) {
            return false;
        }

        bucket.splice(index, 1);
        this.#size--;

        return true;
    }

    size() {
        return this.#size;
    }

    isEmpty() {
        return this.#size === 0;
    }

    clear() {
        this.#buckets = Array.from(
            { length: this.#buckets.length },
            () => []
        );

        this.#size = 0;
    }

    keys() {
        return this.#buckets.flatMap(
            (bucket) => bucket.map((entry) => entry.key)
        );
    }

    values() {
        return this.#buckets.flatMap(
            (bucket) => bucket.map((entry) => entry.value)
        );
    }

    entries() {
        return this.#buckets.flatMap(
            (bucket) => bucket.map(
                (entry) => [entry.key, entry.value]
            )
        );
    }
}