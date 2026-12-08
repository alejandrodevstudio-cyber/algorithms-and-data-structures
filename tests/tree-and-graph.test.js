/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Automated Tests: Binary Search Tree and Graph
 */

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { BinarySearchTree } from
    "../data-structures/binary-search-tree.js";

import { Graph } from
    "../data-structures/graph.js";

function createSampleTree() {
    const tree = new BinarySearchTree();

    for (const value of [50, 30, 70, 20, 40, 60, 80]) {
        tree.insert(value);
    }

    return tree;
}

describe("Binary Search Tree", () => {
    test("Initialises as an empty tree", () => {
        const tree = new BinarySearchTree();

        assert.equal(tree.isEmpty(), true);
        assert.equal(tree.size(), 0);
    });

    test("Inserts the first value", () => {
        const tree = new BinarySearchTree();

        assert.equal(tree.insert(50), true);
        assert.equal(tree.size(), 1);
    });

    test("Inserts multiple values", () => {
        const tree = createSampleTree();

        assert.equal(tree.size(), 7);
    });

    test("Finds existing values", () => {
        const tree = createSampleTree();

        assert.equal(tree.contains(60), true);
        assert.equal(tree.contains(20), true);
    });

    test("Returns false for a missing value", () => {
        const tree = createSampleTree();

        assert.equal(tree.contains(99), false);
    });

    test("Rejects duplicate values", () => {
        const tree = createSampleTree();

        assert.equal(tree.insert(50), false);
        assert.equal(tree.size(), 7);
    });

    test("Finds the minimum and maximum values", () => {
        const tree = createSampleTree();

        assert.equal(tree.min(), 20);
        assert.equal(tree.max(), 80);
    });

    test("Handles queries on an empty tree", () => {
        const tree = new BinarySearchTree();

        assert.equal(tree.min(), undefined);
        assert.equal(tree.max(), undefined);
        assert.equal(tree.contains(10), false);
        assert.deepEqual(tree.inOrder(), []);
    });

    test("Performs in-order traversal", () => {
        const tree = createSampleTree();

        assert.deepEqual(
            tree.inOrder(),
            [20, 30, 40, 50, 60, 70, 80]
        );
    });

    test("Performs pre-order and post-order traversal", () => {
        const tree = createSampleTree();

        assert.deepEqual(
            tree.preOrder(),
            [50, 30, 20, 40, 70, 60, 80]
        );

        assert.deepEqual(
            tree.postOrder(),
            [20, 40, 30, 60, 80, 70, 50]
        );
    });

    test("Clears the tree and supports reuse", () => {
        const tree = createSampleTree();

        tree.clear();

        assert.equal(tree.isEmpty(), true);
        assert.equal(tree.size(), 0);

        tree.insert(100);

        assert.deepEqual(tree.inOrder(), [100]);
    });

    test("Rejects invalid values", () => {
        const tree = new BinarySearchTree();

        assert.throws(() => tree.insert("50"), TypeError);
        assert.throws(() => tree.insert(NaN), TypeError);
        assert.throws(() => tree.insert(Infinity), TypeError);
        assert.throws(() => tree.contains(null), TypeError);
    });
});

describe("Graph", () => {
    test("Initialises as an empty graph", () => {
        const graph = new Graph();

        assert.equal(graph.isEmpty(), true);
        assert.equal(graph.vertexCount(), 0);
        assert.equal(graph.edgeCount(), 0);
    });

    test("Adds vertices", () => {
        const graph = new Graph();

        assert.equal(graph.addVertex("A"), true);
        assert.equal(graph.addVertex("B"), true);
        assert.equal(graph.vertexCount(), 2);
    });

    test("Rejects duplicate vertices", () => {
        const graph = new Graph();

        graph.addVertex("A");

        assert.equal(graph.addVertex("A"), false);
        assert.equal(graph.vertexCount(), 1);
    });

    test("Creates bidirectional connections", () => {
        const graph = new Graph();

        graph.addVertex("A");
        graph.addVertex("B");

        assert.equal(graph.addEdge("A", "B"), true);
        assert.equal(graph.hasEdge("A", "B"), true);
        assert.equal(graph.hasEdge("B", "A"), true);
        assert.equal(graph.edgeCount(), 1);
    });

    test("Rejects duplicate edges", () => {
        const graph = new Graph();

        graph.addVertex("A");
        graph.addVertex("B");
        graph.addEdge("A", "B");

        assert.equal(graph.addEdge("B", "A"), false);
        assert.equal(graph.edgeCount(), 1);
    });

    test("Rejects edges involving missing vertices", () => {
        const graph = new Graph();

        graph.addVertex("A");

        assert.equal(graph.addEdge("A", "B"), false);
        assert.equal(graph.edgeCount(), 0);
    });

    test("Rejects self-loops", () => {
        const graph = new Graph();

        graph.addVertex("A");

        assert.equal(graph.addEdge("A", "A"), false);
    });

    test("Returns vertices and neighbours", () => {
        const graph = new Graph();

        for (const vertex of ["A", "B", "C"]) {
            graph.addVertex(vertex);
        }

        graph.addEdge("A", "B");
        graph.addEdge("A", "C");

        assert.deepEqual(
            graph.getVertices(),
            ["A", "B", "C"]
        );

        assert.deepEqual(
            graph.getNeighbours("A"),
            ["B", "C"]
        );

        assert.deepEqual(
            graph.getNeighbours("missing"),
            []
        );
    });

    test("Removes an edge in both directions", () => {
        const graph = new Graph();

        graph.addVertex("A");
        graph.addVertex("B");
        graph.addEdge("A", "B");

        assert.equal(graph.removeEdge("A", "B"), true);
        assert.equal(graph.hasEdge("A", "B"), false);
        assert.equal(graph.hasEdge("B", "A"), false);
        assert.equal(graph.edgeCount(), 0);
        assert.equal(graph.removeEdge("A", "B"), false);
    });

    test("Removes a vertex and its connections", () => {
        const graph = new Graph();

        for (const vertex of ["A", "B", "C"]) {
            graph.addVertex(vertex);
        }

        graph.addEdge("A", "B");
        graph.addEdge("A", "C");
        graph.addEdge("B", "C");

        assert.equal(graph.removeVertex("A"), true);
        assert.equal(graph.hasVertex("A"), false);
        assert.equal(graph.vertexCount(), 2);
        assert.equal(graph.edgeCount(), 1);

        assert.deepEqual(
            graph.getNeighbours("B"),
            ["C"]
        );

        assert.equal(graph.removeVertex("A"), false);
    });

    test("Clears the graph and supports reuse", () => {
        const graph = new Graph();

        graph.addVertex("A");
        graph.addVertex("B");
        graph.addEdge("A", "B");
        graph.clear();

        assert.equal(graph.isEmpty(), true);
        assert.equal(graph.edgeCount(), 0);

        graph.addVertex("C");

        assert.deepEqual(graph.getVertices(), ["C"]);
    });

    test("Rejects invalid vertex types", () => {
        const graph = new Graph();

        assert.throws(
            () => graph.addVertex(123),
            TypeError
        );
    });
});