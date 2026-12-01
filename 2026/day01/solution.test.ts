import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./solution.ts";

const example = await Bun.file(new URL("example.txt", import.meta.url)).text();

describe("2026 day 1", () => {
  test("part 1 example", () => {
    expect(part1(example)).toBe(186276);
  });

  test("part 2 example", () => {
    expect(part2(example)).toBe(193050);
  });
});
