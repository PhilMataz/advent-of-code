export function part1(input: string): number | string {
  const count = new Map();
  for (let el of parseInput(input)) {
    count.set(el, (count.get(el) ?? 0) + 1);
  }

  const sortedCount = [...count.entries()].toSorted((a, b) => b[1] - a[1]);

  return sortedCount[0][0] * sortedCount[1][0] * sortedCount[2][0];
}

export function part2(input: string): number | string {
  const count = new Map();
  for (let el of parseInput(input)) {
    count.set(el, (count.get(el) ?? 0) + 1);
  }

  const sortedCount = [...count.entries()].toSorted((a, b) => a[1] - b[1]);

  const res = sortedCount[0][0] * sortedCount[1][0] * sortedCount[2][0];
  return res;
}

const parseInput = (input: string): number[] =>
  input
    .trim()
    .split("\n")
    .map((el) => parseInt(el));
