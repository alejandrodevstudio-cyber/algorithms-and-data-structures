<div align="center">

![ALEDEV Algorithms and Data Structures](algorithms-header.svg)

[![Continuous Integration](https://github.com/alejandrodevstudio-cyber/algorithms-and-data-structures/actions/workflows/ci.yml/badge.svg)](https://github.com/alejandrodevstudio-cyber/algorithms-and-data-structures/actions/workflows/ci.yml)

</div>

---

## 01 / Overview

This repository explores fundamental algorithms, data structures and computational thinking through practical JavaScript implementations.

The project focuses on algorithmic efficiency, modular software design, problem-solving, automated testing and continuous integration.

**Analyse. Design. Optimise. Validate.**

## 02 / Project Metrics

| Metric | Result |
| --- | --- |
| Data structures | 6 |
| Algorithms | 8 |
| Automated tests | 162 |
| Named test suites | 14 |
| Verified local test failures | 0 |
| Verified CI environments | Node.js 22, 24 and 26 |
| First CI workflow | Successful |
| External dependencies | 0 |

## 03 / Data Structures

| Implementation | Core concepts |
| --- | --- |
| [Stack](data-structures/stack.js) | LIFO, encapsulation |
| [Queue](data-structures/queue.js) | FIFO, indexed storage |
| [Linked List](data-structures/linked-list.js) | Nodes and references |
| [Hash Map](data-structures/hash-map.js) | Hashing and collision handling |
| [Binary Search Tree](data-structures/binary-search-tree.js) | Hierarchical data and recursion |
| [Graph](data-structures/graph.js) | Vertices, edges and adjacency lists |

## 04 / Searching Algorithms

| Algorithm | Best case | Worst case |
| --- | --- | --- |
| [Linear Search](algorithms/searching/linear-search.js) | O(1) | O(n) |
| [Binary Search](algorithms/searching/binary-search.js) | O(1) | O(log n) |

Binary Search requires a sorted numerical array.

## 05 / Sorting Algorithms

| Algorithm | Best case | Worst case | Stable |
| --- | --- | --- | --- |
| [Bubble Sort](algorithms/sorting/bubble-sort.js) | O(n) | O(n²) | Yes |
| [Selection Sort](algorithms/sorting/selection-sort.js) | O(n²) | O(n²) | No |
| [Insertion Sort](algorithms/sorting/insertion-sort.js) | O(n) | O(n²) | Yes |
| [Merge Sort](algorithms/sorting/merge-sort.js) | O(n log n) | O(n log n) | Yes |

All sorting implementations return a sorted copy without modifying the original input.

## 06 / Graph Traversal

| Algorithm | Strategy | Time complexity |
| --- | --- | --- |
| [Breadth-First Search](algorithms/traversal/breadth-first-search.js) | Queue / FIFO | O(V + E) |
| [Depth-First Search](algorithms/traversal/depth-first-search.js) | Stack / LIFO | O(V + E) |

Both implementations reuse previously developed data structures and prevent repeated visits through a visited Set.

## 07 / Getting Started

### Requirements

- Node.js 22 or later
- Git
- A terminal or development environment

### Clone the repository

```bash
git clone https://github.com/alejandrodevstudio-cyber/algorithms-and-data-structures.git
cd algorithms-and-data-structures
```

### Run automated tests

```bash
npm test
```

For Windows PowerShell environments where npm.ps1 is restricted:

```powershell
npm.cmd test
```

No external dependencies are required.

## 08 / Software Quality

The project uses the built-in Node.js Test Runner and strict assertions.

| Test category | Unit tests |
| --- | --- |
| Data Structures | 66 |
| Searching Algorithms | 20 |
| Sorting Algorithms | 40 |
| Graph Traversal | 24 |
| Audit regressions and benchmark utilities | 12 |
| **Total** | **162** |

Testing covers:

- Standard functional behaviour.
- Empty inputs and edge cases.
- Input validation.
- Duplicate values.
- Hash collisions.
- Graph cycles and disconnected components.
- Input immutability.
- Parameterized testing.

[View test suites](tests/) |
[CI configuration](.github/workflows/ci.yml) |
[Workflow results](https://github.com/alejandrodevstudio-cyber/algorithms-and-data-structures/actions)

## 09 / Repository Structure

```text
algorithms-and-data-structures/
├── .github/
│   └── workflows/
│       └── ci.yml
├── algorithms/
│   ├── searching/
│   ├── sorting/
│   └── traversal/
├── data-structures/
├── tests/
├── notes/
│   ├── big-o-notation.md
│   ├── learning-notes.md
│   └── ai-development-workflow.md
├── .gitignore
├── algorithms-header.svg
├── benchmarks/
├── CHANGELOG.md
├── package-lock.json
├── package.json
└── README.md
```

## 10 / Development Toolkit

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![AI](https://img.shields.io/badge/AI_Assisted_Development-8B5CF6?style=flat-square)

## 11 / Technical Documentation

- [Big O Notation](notes/big-o-notation.md)
- [Technical Learning Notes](notes/learning-notes.md)
- [AI-Assisted Development Workflow](notes/ai-development-workflow.md)

## 12 / Known Limitations

- The Hash Map uses a fixed bucket capacity.
- The Binary Search Tree does not automatically balance itself.
- Binary Search assumes a sorted numerical input.
- Sorting algorithms are designed for dense arrays of finite numbers.
- Graph traversal returns visitation order rather than reconstructed shortest paths.
- DFS may require O(V + E) auxiliary space because neighbour lists are copied.
- Complexity estimates are theoretical; measured benchmarks are environment-specific.

## 13 / Project Roadmap

- [x] Stack and Queue
- [x] Linked List and Hash Map
- [x] Binary Search Tree and Graph
- [x] Searching algorithms
- [x] Sorting algorithms
- [x] Graph traversal
- [x] Automated unit testing
- [x] Remote continuous integration verification
- [x] Technical documentation
- [x] Performance benchmarking
- [ ] Advanced algorithm implementations

Completed milestones represent implemented project activities rather than complete mastery of each topic.

---

<div align="center">

**ALEDEV / DEVELOPER STUDIO**

*Creativity × Technology × Intelligence*

[Developer Profile](https://github.com/alejandrodevstudio-cyber) ·
[JavaScript Fundamentals](https://github.com/alejandrodevstudio-cyber/javascript-fundamentals)

</div>


## Sorting Performance Lab

Run `npm run benchmark` to compare four sorting algorithms. See [methodology and limitations](notes/performance-benchmarks.md).
