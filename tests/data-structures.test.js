/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Automated Tests: Stack and Queue
 */

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { Stack } from "../data-structures/stack.js";
import { Queue } from "../data-structures/queue.js";

describe("Stack", () => {
    test("Initialises as an empty stack", () => {
        const stack = new Stack();
        assert.equal(stack.isEmpty(), true);
    });

    test("Adds an element", () => {
        const stack = new Stack();
        stack.push(10);
        assert.equal(stack.size(), 1);
    });

    test("Follows the LIFO principle", () => {
        const stack = new Stack();
        stack.push(10);
        stack.push(20);
        stack.push(30);

        assert.equal(stack.pop(), 30);
        assert.equal(stack.pop(), 20);
        assert.equal(stack.pop(), 10);
    });

    test("Returns the top element without removing it", () => {
        const stack = new Stack();
        stack.push(10);
        stack.push(20);

        assert.equal(stack.peek(), 20);
        assert.equal(stack.size(), 2);
    });

    test("Returns undefined when popping an empty stack", () => {
        const stack = new Stack();
        assert.equal(stack.pop(), undefined);
    });

    test("Returns undefined when peeking at an empty stack", () => {
        const stack = new Stack();
        assert.equal(stack.peek(), undefined);
    });

    test("Returns the correct size", () => {
        const stack = new Stack();
        stack.push(1);
        stack.push(2);
        stack.push(3);
        stack.pop();

        assert.equal(stack.size(), 2);
    });

    test("Clears all elements", () => {
        const stack = new Stack();
        stack.push(10);
        stack.push(20);
        stack.clear();

        assert.equal(stack.isEmpty(), true);
        assert.equal(stack.size(), 0);
    });

    test("Supports different data types", () => {
        const stack = new Stack();
        stack.push("JavaScript");
        stack.push(true);
        stack.push(42);

        assert.deepEqual(
            stack.toArray(),
            ["JavaScript", true, 42]
        );
    });

    test("Returns a copy of the internal array", () => {
        const stack = new Stack();
        stack.push(10);

        const copy = stack.toArray();
        copy.push(20);

        assert.equal(stack.size(), 1);
    });
});

describe("Queue", () => {
    test("Initialises as an empty queue", () => {
        const queue = new Queue();
        assert.equal(queue.isEmpty(), true);
    });

    test("Adds an element", () => {
        const queue = new Queue();
        queue.enqueue(10);

        assert.equal(queue.size(), 1);
    });

    test("Follows the FIFO principle", () => {
        const queue = new Queue();
        queue.enqueue(10);
        queue.enqueue(20);
        queue.enqueue(30);

        assert.equal(queue.dequeue(), 10);
        assert.equal(queue.dequeue(), 20);
        assert.equal(queue.dequeue(), 30);
    });

    test("Returns the front element without removing it", () => {
        const queue = new Queue();
        queue.enqueue(10);
        queue.enqueue(20);

        assert.equal(queue.peek(), 10);
        assert.equal(queue.size(), 2);
    });

    test("Returns undefined when dequeuing an empty queue", () => {
        const queue = new Queue();
        assert.equal(queue.dequeue(), undefined);
    });

    test("Returns undefined when peeking at an empty queue", () => {
        const queue = new Queue();
        assert.equal(queue.peek(), undefined);
    });

    test("Returns the correct size", () => {
        const queue = new Queue();
        queue.enqueue(1);
        queue.enqueue(2);
        queue.enqueue(3);
        queue.dequeue();

        assert.equal(queue.size(), 2);
    });

    test("Clears all elements", () => {
        const queue = new Queue();
        queue.enqueue(10);
        queue.enqueue(20);
        queue.clear();

        assert.equal(queue.isEmpty(), true);
        assert.equal(queue.size(), 0);
    });

    test("Supports different data types", () => {
        const queue = new Queue();
        queue.enqueue("JavaScript");
        queue.enqueue(true);
        queue.enqueue(42);

        assert.deepEqual(
            queue.toArray(),
            ["JavaScript", true, 42]
        );
    });

    test("Supports reuse after becoming empty", () => {
        const queue = new Queue();
        queue.enqueue(10);
        queue.dequeue();

        queue.enqueue(20);
        queue.enqueue(30);

        assert.equal(queue.dequeue(), 20);
        assert.equal(queue.dequeue(), 30);
        assert.equal(queue.isEmpty(), true);
    });
});