/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Data Structure 06: Graph
 *
 * Undirected, unweighted graph using
 * an adjacency list with Map and Set.
 */

export class Graph {
    #adjacency = new Map();
    #edgeCount = 0;

    addVertex(vertex) {
        if (typeof vertex !== "string") {
            throw new TypeError(
                "Vertices must be strings."
            );
        }

        if (this.hasVertex(vertex)) {
            return false;
        }

        this.#adjacency.set(vertex, new Set());
        return true;
    }

    addEdge(first, second) {
        if (
            !this.hasVertex(first) ||
            !this.hasVertex(second) ||
            first === second ||
            this.hasEdge(first, second)
        ) {
            return false;
        }

        this.#adjacency.get(first).add(second);
        this.#adjacency.get(second).add(first);

        this.#edgeCount++;
        return true;
    }

    removeEdge(first, second) {
        if (!this.hasEdge(first, second)) {
            return false;
        }

        this.#adjacency.get(first).delete(second);
        this.#adjacency.get(second).delete(first);

        this.#edgeCount--;
        return true;
    }

    removeVertex(vertex) {
        if (!this.hasVertex(vertex)) {
            return false;
        }

        for (const neighbour of this.getNeighbours(vertex)) {
            this.removeEdge(vertex, neighbour);
        }

        this.#adjacency.delete(vertex);
        return true;
    }

    hasVertex(vertex) {
        return this.#adjacency.has(vertex);
    }

    hasEdge(first, second) {
        return this.#adjacency.get(first)?.has(second)
            ?? false;
    }

    getNeighbours(vertex) {
        return Array.from(
            this.#adjacency.get(vertex) ?? []
        );
    }

    getVertices() {
        return Array.from(this.#adjacency.keys());
    }

    vertexCount() {
        return this.#adjacency.size;
    }

    edgeCount() {
        return this.#edgeCount;
    }

    isEmpty() {
        return this.#adjacency.size === 0;
    }

    clear() {
        this.#adjacency.clear();
        this.#edgeCount = 0;
    }
}