# Advent of Code

My solutions to [Advent of Code](https://adventofcode.com), written in TypeScript and run with [Deno](https://deno.com).

## Layout

```
<year>/day<NN>/
  puzzle.ts    # exports p1(input) and p2(input)
  input.txt    # my puzzle input
  test.txt     # the example input from the problem
```

Years 2020–2024 and 2026 are present. `scripts/` holds the runner helpers and `index.ts` is the entry point that executes a year's days and times each one.

## Running

Tasks are defined in `deno.json`:

```sh
deno task real      # run against input.txt
deno task test      # run against test.txt
deno task bench     # benchmark (performance.ts)
deno task scaffold  # create a new day folder from the template
```

By default the current year is used. Narrow the run with flags passed after the task:

```sh
deno task real --year 2024           # all days in 2024
deno task real --year 2024 --day 7   # just day 07
deno task real --year 2024 last      # only the most recent day
```

`scaffold` creates `<year>/day<NN>/` with a `puzzle.ts` stub plus empty `input.txt`/`test.txt`, defaulting to today's date:

```sh
deno task scaffold --year 2024 --day 7
```

## Notes

Each `puzzle.ts` receives the raw file contents as a string; parsing lives in a
local `prepareData` helper. `index.ts` prints each part's answer and a per-day
timing table.
