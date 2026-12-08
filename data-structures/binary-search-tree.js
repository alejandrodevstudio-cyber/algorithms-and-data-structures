/**
 * ALEDEV / Algorithms & Data Structures
 *
 * Data Structure 05: Binary Search Tree
 *
 * Educational implementation supporting
 * finite numbers without duplicate values.
 */

class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

export class BinarySearchTree {
    #root = null;
    #size = 0;

    #validate(value) {
        if (!Number.isFinite(value)) {
            throw new TypeError(
                "Values must be finite numbers."
            );
        }
    }

    insert(value) {
        this.#validate(value);

        const node = new TreeNode(value);

        if (this.#root === null) {
            this.#root = node;
            this.#size++;
            return true;
        }

        let current = this.#root;

        while (true) {
            if (value === current.value) {
                return false;
            }

            if (value < current.value) {
                if (current.left === null) {
                    current.left = node;
                    break;
                }

                current = current.left;
            } else {
                if (current.right === null) {
                    current.right = node;
                    break;
                }

                current = current.right;
            }
        }

        this.#size++;
        return true;
    }

    contains(value) {
        this.#validate(value);

        let current = this.#root;

        while (current !== null) {
            if (value === current.value) {
                return true;
            }

            current = value < current.value
                ? current.left
                : current.right;
        }

        return false;
    }

    min() {
        let current = this.#root;

        if (current === null) {
            return undefined;
        }

        while (current.left !== null) {
            current = current.left;
        }

        return current.value;
    }

    max() {
        let current = this.#root;

        if (current === null) {
            return undefined;
        }

        while (current.right !== null) {
            current = current.right;
        }

        return current.value;
    }

    inOrder() {
        const values = [];

        function traverse(node) {
            if (node === null) return;

            traverse(node.left);
            values.push(node.value);
            traverse(node.right);
        }

        traverse(this.#root);
        return values;
    }

    preOrder() {
        const values = [];

        function traverse(node) {
            if (node === null) return;

            values.push(node.value);
            traverse(node.left);
            traverse(node.right);
        }

        traverse(this.#root);
        return values;
    }

    postOrder() {
        const values = [];

        function traverse(node) {
            if (node === null) return;

            traverse(node.left);
            traverse(node.right);
            values.push(node.value);
        }

        traverse(this.#root);
        return values;
    }

    size() {
        return this.#size;
    }

    isEmpty() {
        return this.#size === 0;
    }

    clear() {
        this.#root = null;
        this.#size = 0;
    }
}