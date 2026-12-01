# advent-of-code

[Advent of Code](https://adventofcode.com) solutions in TypeScript, run with [Bun](https://bun.sh).

## Setup

```sh
bun install
cp .env.example .env   # paste your adventofcode.com "session" cookie into AOC_SESSION
```

## Daily workflow

```mermaid
flowchart LR
    A[bun run new 2026 1] --> B[paste example into example.txt<br/>+ expected answer into test]
    B --> C[bun test --watch]
    C --> D[bun run solve 2026 1]
    D --> E[submit on adventofcode.com]
    E -->|part 2 unlocked| B
```

## Commands

| Command                                | What it does                                                  |
| -------------------------------------- | ------------------------------------------------------------- |
| `bun run new <year> <day>`             | Scaffold `<year>/dayNN/` from the template and download input |
| `bun run solve <year> <day>`           | Run both parts on `input.txt`, with timings                   |
| `bun run solve <year> <day> --example` | Run on `example.txt` instead                                  |
| `bun run solve <year> <day> --part 2`  | Run only one part                                             |
| `bun test`                             | Run all example tests (`bun test 2026/day01` for one day)     |
| `bun run check`                        | `oxlint` + `oxfmt --check` + `tsc --noEmit`                   |
| `bun run format`                       | Format everything with `oxfmt`                                |

The input download is skipped if the puzzle hasn't unlocked yet or `AOC_SESSION` is missing. Re-running `new` is safe because existing files are never overwritten.

## Layout

```text
advent-of-code/
├── 2026/
│   └── day01/
│       ├── solution.ts        # export part1(input), part2(input)
│       ├── solution.test.ts   # example answers, bun:test
│       ├── example.txt        # from the puzzle text (committed)
│       └── input.txt          # your puzzle input (gitignored)
├── lib/                       # helpers extracted once they repeat, import via "@lib/<file>.ts"
└── scripts/
    ├── new.ts                 # scaffold + input download
    ├── solve.ts               # runner
    └── template/*.tmpl        # files copied into each new day
```

Each solution is two pure functions taking the raw input string, so the runner and the tests call them the same way:

```text
solve.ts / solution.test.ts
  read input.txt | example.txt
  import dayNN/solution.ts
    part1(input) → answer
    part2(input) → answer
```

## Puzzle inputs

Per the [AoC author's request](https://adventofcode.com/about), puzzle inputs are not committed. `input.txt` is gitignored, and the download script sends an identifying User-Agent.
