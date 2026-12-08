# Technical Learning Notes

**ALEDEV / Developer Studio**

## 01 / Project Objectives

This repository extends my JavaScript foundations through practical implementations of algorithms and data structures.

The project explores computational thinking, modular development, object-oriented programming and software quality.

## 02 / Data Structures

Six educational data structures were implemented:

- Stack.
- Queue.
- Singly Linked List.
- Hash Map.
- Binary Search Tree.
- Graph.

These implementations introduced encapsulation, private class fields, object references, hashing, recursion and adjacency lists.

## 03 / Algorithms

Eight algorithms were implemented:

- Linear Search.
- Binary Search.
- Bubble Sort.
- Selection Sort.
- Insertion Sort.
- Merge Sort.
- Breadth-First Search.
- Depth-First Search.

The project explores different approaches to searching, sorting and traversing structured data.

## 04 / Engineering Principles

### Encapsulation

Private class fields protect internal implementation details.

### Modularity

Each data structure and algorithm is maintained in an independent JavaScript module.

### Code Reusability

Graph traversal algorithms reuse the previously implemented Stack, Queue and Graph classes.

### Immutability

Sorting functions return a new array instead of modifying the original input.

### DRY

Parameterized testing allows multiple implementations to share common test definitions.

## 05 / Technical Challenge

### Module Resolution Error

Problem:

The sorting test suite failed because the sorting directory was accidentally placed inside the searching directory.

Diagnosis:

- Previous test suites continued to pass.
- The sorting test file was executed independently.
- The module import path was inspected.
- PowerShell was used to verify the directory structure.

Solution:

The sorting directory was moved to the correct location without modifying the algorithm implementations.

Result:

All 126 existing tests passed after correcting the directory structure.

Learning outcome:

Distinguishing module resolution errors from algorithm implementation errors.

## 06 / Verified Development Results

| Metric | Result |
| --- | --- |
| Data structures | 6 |
| Algorithms | 8 |
| Local unit tests | 150 |
| Test suites | 14 |
| Local test failures | 0 |

## 07 / Further Improvements

- Dynamic Hash Map resizing.
- Self-balancing search trees.
- Custom sorting comparators.
- Performance benchmarking.
- Shortest path reconstruction.
- Additional input validation.

## 08 / Reflection

The project demonstrates a progression from isolated programming exercises towards interconnected software components.

The main learning objective is to understand why specific algorithms and data structures are selected, how they behave and how their implementations can be verified.