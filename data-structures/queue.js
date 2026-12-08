/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Data Structure 02: Queue
 * Principle: First In, First Out (FIFO)
 *
 * Uses a Map and numeric indexes to avoid
 * repeatedly shifting array elements.
 */

export class Queue {
    #items = new Map();
    #head = 0;
    #tail = 0;

    enqueue(value) {
        this.#items.set(this.#tail, value);
        this.#tail++;
    }

    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }

        const value = this.#items.get(this.#head);

        this.#items.delete(this.#head);
        this.#head++;

        if (this.isEmpty()) {
            this.clear();
        }

        return value;
    }

    peek() {
        return this.#items.get(this.#head);
    }

    isEmpty() {
        return this.#head === this.#tail;
    }

    size() {
        return this.#tail - this.#head;
    }

    clear() {
        this.#items = new Map();
        this.#head = 0;
        this.#tail = 0;
    }

    toArray() {
        return Array.from(this.#items.values());
    }
}