# Sorting Performance Lab

Run `npm run benchmark` (PowerShell: `npm.cmd run benchmark`). Use `npm run benchmark -- --quick` for a smaller run.

Four sorting implementations are compared on deterministic random, ascending, descending and duplicate-heavy arrays of 100, 1,000 and 5,000 elements. Each scenario uses seed 42, two warm-ups and seven timed calls. Median, minimum and maximum durations are reported in milliseconds. Input generation, reference sorting and assertions are outside timing; validation and copying inside the implementation are included. Each trial checks correctness, immutability and independent output.

The JSON report records Node version, CPU, platform and parameters. Generated reports are ignored by Git. Timings vary with hardware, JIT compilation, garbage collection and system load. The fixed execution order can introduce bias; this educational benchmark does not prove asymptotic bounds or guarantee performance. No timing thresholds are used as test assertions.

## Contracts and complexity

- Sorting requires dense arrays of finite numbers; validation costs O(n), auxiliary storage including the returned copy is O(n).
- Binary search assumes sorted dense finite numeric input. It deliberately does not scan the array to preserve O(log n) worst-case search time; duplicates may return any matching index.
- Tree operations depend on height h: insertion/search O(h), recursive traversals O(n) time and O(h) call stack excluding output. Deep skewed trees may exhaust the JavaScript call stack. No balancing or deletion is implemented.
- Hash map capacity is fixed; collisions increase lookup cost. Queue complexity assumes efficient Map operations. DFS retains copied adjacency arrays, so auxiliary space can be O(V+E).
