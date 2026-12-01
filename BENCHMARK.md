# Benchmark

Output of `deno task bench` (`performance.ts`), run on 2026-12-01.

```
    CPU | Apple M2 Pro
Runtime | Deno 2.5.6 (x86_64-apple-darwin)

| benchmark               | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ----------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| 2026/day01: Read File   |         54.0 µs |        18,530 | ( 43.8 µs …   1.7 ms) |  54.4 µs | 113.0 µs | 164.8 µs |

group Part 1
| 2026/day01: Own         |        254.2 µs |         3,934 | (213.2 µs …   3.7 ms) | 250.5 µs | 487.2 µs | 804.2 µs |

group Part 2
| 2026/day01: Own         |        242.5 µs |         4,124 | (214.5 µs …   1.0 ms) | 243.3 µs | 371.5 µs | 419.6 µs |
```

Only `2026/day01` is benchmarked; `performance.ts` currently registers that day alone.
