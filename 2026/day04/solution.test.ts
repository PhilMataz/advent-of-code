import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./solution.ts";

const example = await Bun.file(new URL("example.txt", import.meta.url)).text();

describe("2026 day 4", () => {
  test("part 1 example", () => {
    expect(part1(example)).toBe(31);
  });

  test("part 2 example", () => {
    expect(
      part2(example, { id: 1, coordinate: [11, 20] }, { id: 2, coordinate: [10, 22] }, 7)
    ).toBe(16);
  });
});
