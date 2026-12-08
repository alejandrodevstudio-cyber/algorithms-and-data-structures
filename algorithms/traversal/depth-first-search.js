/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 08: Depth-First Search (DFS)
 *
 * Strategy: Depth-first graph traversal
 * Data structure: Stack (LIFO)
 *
 * Time complexity: O(V + E)
 * Uses an explicit stack instead of recursive calls.
 *
 * Visits all vertices reachable from the starting vertex.
 */

import { Graph } from "../../data-structures/graph.js";
import { Stack } from "../../data-structures/stack.js";

export function depthFirstSearch(graph, start) {
    if (!(graph instanceof Graph)) {
        throw new TypeError(
            "Input must be a Graph instance."
        );
    }

    if (typeof start !== "string") {
        throw new TypeError(
            "Starting vertex must be a string."
        );
    }

    if (!graph.hasVertex(start)) {
        return [];
    }

    const visited = new Set([start]);
    const stack = new Stack();
    const result = [start];

    stack.push(
        graph.getNeighbours(start).values()
    );

    while (!stack.isEmpty()) {
        const neighbours = stack.peek();
        const next = neighbours.next();

        if (next.done) {
            stack.pop();
            continue;
        }

        const vertex = next.value;

        if (visited.has(vertex)) {
            continue;
        }

        visited.add(vertex);
        result.push(vertex);

        stack.push(
            graph.getNeighbours(vertex).values()
        );
    }

    return result;
}