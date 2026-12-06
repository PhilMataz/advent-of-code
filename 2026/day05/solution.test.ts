import { describe, expect, it, test } from "bun:test";
import { calculateClockTime, part1, part2 } from "./solution.ts";

const example = await Bun.file(new URL("example.txt", import.meta.url)).text();

describe("2026 day 5", () => {
  test("part 1 example", () => {
    expect(part1(example)).toBe(4268);
  });

  test("part 2 example", () => {
    expect(part2(example)).toBe(35332647);
  });

  describe("parseButtonLabel", () => {
    it("should properly concats digits", () => {
      expect(calculateClockTime(0, "[9]")).toBe(9);
      expect(calculateClockTime(9, "[9]")).toBe(99);
    });
    it("should properly multiply digits", () => {
      expect(calculateClockTime(0, "[*9]")).toBe(0);
      expect(calculateClockTime(123, "[*11]")).toBe(1353);
    });
    it("should properly divide digits", () => {
      expect(calculateClockTime(0, "[/9]")).toBe(0);
      expect(calculateClockTime(18, "[/2]")).toBe(9);
      expect(calculateClockTime(16, "[/7]")).toBe(2);
      expect(calculateClockTime(118, "[/7]")).toBe(16);
    });
    it("should properly replace digits", () => {
      expect(calculateClockTime(191, "[1->9]")).toBe(999);
      expect(calculateClockTime(9, "[1->9]")).toBe(9);
      expect(calculateClockTime(0, "[0->7]")).toBe(7);
      expect(calculateClockTime(101, "[1->8]")).toBe(808);
    });
    it("should properly backspace", () => {
      expect(calculateClockTime(191, "bksp")).toBe(19);
      expect(calculateClockTime(1, "bksp")).toBe(0);
      expect(calculateClockTime(0, "bksp")).toBe(0);
    });
    it("should properly convert to octal", () => {
      expect(calculateClockTime(7, "oct")).toBe(7);
      expect(calculateClockTime(0, "oct")).toBe(0);
      expect(calculateClockTime(0, "oct")).toBe(0);
      expect(calculateClockTime(11, "oct")).toBe(13);
      expect(calculateClockTime(99, "oct")).toBe(143);
      expect(calculateClockTime(123, "oct")).toBe(173);
      expect(calculateClockTime(173, "oct")).toBe(255);
      expect(calculateClockTime(66, "oct")).toBe(102);
    });
  });
});
