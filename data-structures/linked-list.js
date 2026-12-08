/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Data Structure 03: Singly Linked List
 *
 * Each node stores a value and a reference
 * to the next node.
 */

class ListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

export class LinkedList {
    #head = null;
    #tail = null;
    #size = 0;

    append(value) {
        const node = new ListNode(value);

        if (this.isEmpty()) {
            this.#head = node;
            this.#tail = node;
        } else {
            this.#tail.next = node;
            this.#tail = node;
        }

        this.#size++;
    }

    prepend(value) {
        const node = new ListNode(value);

        if (this.isEmpty()) {
            this.#head = node;
            this.#tail = node;
        } else {
            node.next = this.#head;
            this.#head = node;
        }

        this.#size++;
    }

    removeFirst() {
        if (this.isEmpty()) {
            return undefined;
        }

        const value = this.#head.value;

        this.#head = this.#head.next;
        this.#size--;

        if (this.isEmpty()) {
            this.#tail = null;
        }

        return value;
    }

    removeLast() {
        if (this.isEmpty()) {
            return undefined;
        }

        if (this.#size === 1) {
            return this.removeFirst();
        }

        let current = this.#head;

        while (current.next !== this.#tail) {
            current = current.next;
        }

        const value = this.#tail.value;

        current.next = null;
        this.#tail = current;
        this.#size--;

        return value;
    }

    contains(value) {
        let current = this.#head;

        while (current !== null) {
            if (current.value === value) {
                return true;
            }

            current = current.next;
        }

        return false;
    }

    peekFirst() {
        return this.#head?.value;
    }

    peekLast() {
        return this.#tail?.value;
    }

    isEmpty() {
        return this.#size === 0;
    }

    size() {
        return this.#size;
    }

    clear() {
        this.#head = null;
        this.#tail = null;
        this.#size = 0;
    }

    toArray() {
        const values = [];
        let current = this.#head;

        while (current !== null) {
            values.push(current.value);
            current = current.next;
        }

        return values;
    }
}