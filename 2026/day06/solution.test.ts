import { describe, expect, it, test } from "bun:test";
import { parseInput, part1, part2 } from "./solution.ts";

const example = await Bun.file(new URL("example.txt", import.meta.url)).text();

describe("2026 day 6", () => {
  test("part 1 example", () => {
    expect(part1(example)).toBe(397);
  });

  test("part 2 example", () => {
    expect(
      part2(example, { id: 1, coordinate: [47, 30] }, { id: 2, coordinate: [29, 59] }, 2026)
    ).toEqual([12, 22]);
  });

  describe("parseInput", () => {
    it("exists", () => {
      expect(parseInput).toBeDefined();
    });

    it("returns the combination of a single connection", () => {
      expect(parseInput("1-2")).toEqual([[1, 2]]);
    });
    it("returns the combination of a double connection", () => {
      expect(parseInput("1-2,3")).toEqual([
        [1, 2],
        [1, 3],
      ]);
    });
    it("returns the combination of a triple connection", () => {
      expect(parseInput("1-2,3,4")).toEqual([
        [1, 2],
        [1, 3],
        [1, 4],
      ]);
    });
  });
});
