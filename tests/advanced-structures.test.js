/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Automated Tests: Linked List and Hash Map
 */

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { LinkedList } from "../data-structures/linked-list.js";
import { HashMap } from "../data-structures/hash-map.js";

describe("Linked List", () => {
    test("Initialises as an empty list", () => {
        const list = new LinkedList();

        assert.equal(list.isEmpty(), true);
        assert.equal(list.size(), 0);
    });

    test("Appends elements in the correct order", () => {
        const list = new LinkedList();

        list.append(10);
        list.append(20);
        list.append(30);

        assert.deepEqual(list.toArray(), [10, 20, 30]);
    });

    test("Prepends an element", () => {
        const list = new LinkedList();

        list.append(20);
        list.prepend(10);

        assert.deepEqual(list.toArray(), [10, 20]);
    });

    test("Removes the first element", () => {
        const list = new LinkedList();

        list.append(10);
        list.append(20);

        assert.equal(list.removeFirst(), 10);
        assert.deepEqual(list.toArray(), [20]);
    });

    test("Removes the last element", () => {
        const list = new LinkedList();

        list.append(10);
        list.append(20);
        list.append(30);

        assert.equal(list.removeLast(), 30);
        assert.deepEqual(list.toArray(), [10, 20]);
        assert.equal(list.peekLast(), 20);
    });

    test("Handles removal from an empty list", () => {
        const list = new LinkedList();

        assert.equal(list.removeFirst(), undefined);
        assert.equal(list.removeLast(), undefined);
    });

    test("Handles removal of the only element", () => {
        const list = new LinkedList();

        list.append(42);

        assert.equal(list.removeLast(), 42);
        assert.equal(list.isEmpty(), true);
        assert.equal(list.peekFirst(), undefined);
        assert.equal(list.peekLast(), undefined);
    });

    test("Searches for existing and missing values", () => {
        const list = new LinkedList();

        list.append(10);
        list.append(20);

        assert.equal(list.contains(20), true);
        assert.equal(list.contains(99), false);
    });

    test("Returns the first and last values", () => {
        const list = new LinkedList();

        list.append(10);
        list.append(20);

        assert.equal(list.peekFirst(), 10);
        assert.equal(list.peekLast(), 20);
        assert.equal(list.size(), 2);
    });

    test("Clears the list and supports reuse", () => {
        const list = new LinkedList();

        list.append(10);
        list.clear();

        assert.equal(list.isEmpty(), true);

        list.prepend(20);

        assert.deepEqual(list.toArray(), [20]);
    });
});

describe("Hash Map", () => {
    test("Initialises as an empty hash map", () => {
        const map = new HashMap();

        assert.equal(map.isEmpty(), true);
        assert.equal(map.size(), 0);
    });

    test("Stores and retrieves a value", () => {
        const map = new HashMap();

        map.set("language", "JavaScript");

        assert.equal(map.get("language"), "JavaScript");
    });

    test("Updates an existing key without increasing size", () => {
        const map = new HashMap();

        map.set("score", 10);
        map.set("score", 20);

        assert.equal(map.get("score"), 20);
        assert.equal(map.size(), 1);
    });

    test("Returns undefined for a missing key", () => {
        const map = new HashMap();

        assert.equal(map.get("missing"), undefined);
    });

    test("Checks whether a key exists", () => {
        const map = new HashMap();

        map.set("active", undefined);

        assert.equal(map.has("active"), true);
        assert.equal(map.has("missing"), false);
    });

    test("Deletes an existing key", () => {
        const map = new HashMap();

        map.set("score", 100);

        assert.equal(map.delete("score"), true);
        assert.equal(map.has("score"), false);
        assert.equal(map.size(), 0);
    });

    test("Returns false when deleting a missing key", () => {
        const map = new HashMap();

        assert.equal(map.delete("missing"), false);
    });

    test("Handles hash collisions using separate chaining", () => {
        const map = new HashMap(1);

        map.set("first", 10);
        map.set("second", 20);
        map.set("third", 30);

        assert.equal(map.get("first"), 10);
        assert.equal(map.get("second"), 20);
        assert.equal(map.get("third"), 30);
        assert.equal(map.size(), 3);

        map.delete("second");

        assert.equal(map.get("first"), 10);
        assert.equal(map.get("third"), 30);
        assert.equal(map.size(), 2);
    });

    test("Returns keys, values and entries", () => {
        const map = new HashMap();

        map.set("language", "JavaScript");
        map.set("editor", "VS Code");

        assert.deepEqual(
            new Set(map.keys()),
            new Set(["language", "editor"])
        );

        assert.deepEqual(
            new Set(map.values()),
            new Set(["JavaScript", "VS Code"])
        );

        assert.equal(map.entries().length, 2);
    });

    test("Clears all entries and supports reuse", () => {
        const map = new HashMap();

        map.set("score", 100);
        map.clear();

        assert.equal(map.isEmpty(), true);

        map.set("new", 200);

        assert.equal(map.get("new"), 200);
        assert.equal(map.size(), 1);
    });

    test("Rejects invalid capacity", () => {
        assert.throws(() => new HashMap(0), RangeError);
    });

    test("Rejects non-string keys", () => {
        const map = new HashMap();

        assert.throws(() => map.set(123, "value"), TypeError);
    });
});