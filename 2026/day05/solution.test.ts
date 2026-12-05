import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./solution.ts";

const example = await Bun.file(new URL("example.txt", import.meta.url)).text();

describe("2026 day 5", () => {
  test.todo("part 1 example", () => {
    expect(part1(example)).toBe(0);
  });

  test.todo("part 2 example", () => {
    expect(part2(example)).toBe(0);
  });
});
