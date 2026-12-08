/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Automated Tests: Graph Traversal
 *
 * Breadth-First Search and Depth-First Search.
 */

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { Graph } from "../data-structures/graph.js";

import { breadthFirstSearch } from
    "../algorithms/traversal/breadth-first-search.js";

import { depthFirstSearch } from
    "../algorithms/traversal/depth-first-search.js";

function createSampleGraph() {
    const graph = new Graph();

    for (const vertex of ["A", "B", "C", "D", "E", "F", "G"]) {
        graph.addVertex(vertex);
    }

    const edges = [
        ["A", "B"],
        ["A", "C"],
        ["B", "D"],
        ["B", "E"],
        ["C", "F"],
        ["C", "G"]
    ];

    for (const [first, second] of edges) {
        graph.addEdge(first, second);
    }

    return graph;
}

const algorithms = [
    {
        name: "Breadth-First Search",
        traverse: breadthFirstSearch,
        expectedOrder: ["A", "B", "C", "D", "E", "F", "G"]
    },
    {
        name: "Depth-First Search",
        traverse: depthFirstSearch,
        expectedOrder: ["A", "B", "D", "E", "C", "F", "G"]
    }
];

for (const { name, traverse, expectedOrder } of algorithms) {
    describe(name, () => {
        test("Returns the correct traversal order", () => {
            const graph = createSampleGraph();

            assert.deepEqual(
                traverse(graph, "A"),
                expectedOrder
            );
        });

        test("Handles an empty graph", () => {
            const graph = new Graph();

            assert.deepEqual(traverse(graph, "A"), []);
        });

        test("Returns an empty array for a missing vertex", () => {
            const graph = createSampleGraph();

            assert.deepEqual(traverse(graph, "Z"), []);
        });

        test("Handles a single vertex", () => {
            const graph = new Graph();
            graph.addVertex("A");

            assert.deepEqual(traverse(graph, "A"), ["A"]);
        });

        test("Handles disconnected components", () => {
            const graph = createSampleGraph();

            graph.addVertex("X");
            graph.addVertex("Y");
            graph.addEdge("X", "Y");

            assert.deepEqual(
                traverse(graph, "A"),
                expectedOrder
            );
        });

        test("Handles an isolated starting vertex", () => {
            const graph = createSampleGraph();
            graph.addVertex("X");

            assert.deepEqual(traverse(graph, "X"), ["X"]);
        });

        test("Handles cycles without repeated visits", () => {
            const graph = createSampleGraph();
            graph.addEdge("D", "G");
            graph.addEdge("E", "F");

            const result = traverse(graph, "A");

            assert.equal(result.length, 7);
            assert.equal(new Set(result).size, 7);
        });

        test("Supports different starting vertices", () => {
            const graph = createSampleGraph();
            const result = traverse(graph, "D");

            assert.equal(result[0], "D");
            assert.equal(result.length, 7);

            assert.deepEqual(
                new Set(result),
                new Set(graph.getVertices())
            );
        });

        test("Does not modify the original graph", () => {
            const graph = createSampleGraph();

            const before = graph.getVertices().map(
                (vertex) => [
                    vertex,
                    graph.getNeighbours(vertex)
                ]
            );

            const vertices = graph.vertexCount();
            const edges = graph.edgeCount();

            traverse(graph, "A");

            const after = graph.getVertices().map(
                (vertex) => [
                    vertex,
                    graph.getNeighbours(vertex)
                ]
            );

            assert.deepEqual(after, before);
            assert.equal(graph.vertexCount(), vertices);
            assert.equal(graph.edgeCount(), edges);
        });

        test("Produces consistent results across repeated calls", () => {
            const graph = createSampleGraph();

            assert.deepEqual(
                traverse(graph, "A"),
                traverse(graph, "A")
            );
        });

        test("Rejects an invalid graph", () => {
            assert.throws(
                () => traverse(null, "A"),
                TypeError
            );

            assert.throws(
                () => traverse({}, "A"),
                TypeError
            );
        });

        test("Rejects an invalid starting vertex", () => {
            const graph = createSampleGraph();

            assert.throws(
                () => traverse(graph, 123),
                TypeError
            );

            assert.throws(
                () => traverse(graph, null),
                TypeError
            );
        });
    });
}