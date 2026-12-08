/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Data Structure 01: Stack
 * Principle: Last In, First Out (LIFO)
 */

export class Stack {
    #items = [];

    push(value) {
        this.#items.push(value);
    }

    pop() {
        return this.#items.pop();
    }

    peek() {
        return this.#items[this.#items.length - 1];
    }

    isEmpty() {
        return this.#items.length === 0;
    }

    size() {
        return this.#items.length;
    }

    clear() {
        this.#items = [];
    }

    toArray() {
        return [...this.#items];
    }
}