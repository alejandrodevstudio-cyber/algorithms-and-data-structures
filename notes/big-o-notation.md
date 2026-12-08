# Big O Notation

**ALEDEV / Developer Studio**

## 01 / Introduction

Big O notation describes an asymptotic upper bound on the growth of an algorithm's resource requirements as input size increases.

It is commonly used to analyse time and space complexity.

## 02 / Common Complexity Classes

| Complexity | Name | Example |
| --- | --- | --- |
| O(1) | Constant | Stack peek operation |
| O(log n) | Logarithmic | Binary Search |
| O(n) | Linear | Linear Search |
| O(n log n) | Linearithmic | Merge Sort |
| O(n²) | Quadratic | Selection Sort |
| O(V + E) | Graph traversal | BFS and DFS |

## 03 / Data Structure Complexity

| Data structure | Operation | Time complexity |
| --- | --- | --- |
| Stack | Push | Amortized O(1) |
| Stack | Pop | O(1) |
| Queue | Enqueue / Dequeue | Expected O(1) |
| Linked List | Append / Prepend | O(1) |
| Linked List | Remove last | O(n) |
| Linked List | Search | O(n) |
| Hash Map | Lookup | Depends on bucket occupancy |
| Hash Map | Worst-case lookup | O(n), excluding hashing |
| Binary Search Tree | Balanced search | O(log n) |
| Binary Search Tree | Unbalanced worst-case search | O(n) |

Queue complexity assumes typical efficient Map operations.

Hash Map lookup also includes the cost of hashing and comparing string keys. The fixed bucket capacity limits scalability.

## 04 / Searching Algorithms

Linear Search examines elements sequentially.

Binary Search repeatedly reduces the remaining search interval, provided the input is sorted.

For 1,000,000 sorted elements:

- Linear Search: up to 1,000,000 iterations.
- Binary Search: up to 20 iterations.

These figures describe theoretical maximum iterations rather than measured execution times.

## 05 / Sorting Algorithms

Bubble Sort, Selection Sort and Insertion Sort have quadratic worst-case time complexity.

Merge Sort uses the Divide and Conquer strategy and maintains O(n log n) time complexity.

Our implementations preserve the original input by returning a new array.

## 06 / Graph Traversal

BFS and DFS examine reachable vertices and their connections.

Their time complexity is O(V + E), assuming efficient adjacency access and data structure operations.

BFS uses O(V) auxiliary space.

Our DFS implementation may require O(V + E) auxiliary space because adjacency lists are copied when retrieving neighbours.

## 07 / Time and Space Trade-offs

Algorithm selection involves balancing:

- Execution time.
- Memory usage.
- Input characteristics.
- Implementation complexity.
- Maintainability.
- Functional requirements.

A theoretically faster algorithm is not necessarily the most appropriate choice for every problem.

## 08 / Limitations

The complexity figures in this repository are theoretical analyses.

Automated functional tests verify behaviour but do not establish actual runtime performance or prove complexity bounds.

Future work may include reproducible benchmarks using different input sizes and distributions.