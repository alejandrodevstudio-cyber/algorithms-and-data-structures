/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Algorithm 07: Breadth-First Search (BFS)
 *
 * Strategy: Level-by-level graph traversal
 * Data structure: Queue (FIFO)
 *
 * Time complexity: O(V + E)
 * Auxiliary space complexity: O(V)
 *
 * Visits all vertices reachable from the starting vertex.
 */

import { Graph } from "../../data-structures/graph.js";
import { Queue } from "../../data-structures/queue.js";

export function breadthFirstSearch(graph, start) {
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
    const queue = new Queue();
    const result = [];

    queue.enqueue(start);

    while (!queue.isEmpty()) {
        const vertex = queue.dequeue();

        result.push(vertex);

        for (const neighbour of graph.getNeighbours(vertex)) {
            if (!visited.has(neighbour)) {
                visited.add(neighbour);
                queue.enqueue(neighbour);
            }
        }
    }

    return result;
}