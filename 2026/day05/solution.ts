const buttonLabelPatterns = [
  {
    pattern: /\[(\d+)\]/,
    calculator: (value: number, [, anotherValue]: RegExpMatchArray) =>
      parseInt(`${value}${anotherValue}`),
  },
  {
    pattern: /\[\*(\d+)\]/,
    calculator: (value: number, [, anotherValue]: RegExpMatchArray) =>
      value * parseInt(anotherValue),
  },
  {
    pattern: /\[\/(\d+)\]/,
    calculator: (value: number, [, anotherValue]: RegExpMatchArray) => {
      return Math.floor(value / parseInt(anotherValue));
    },
  },
  {
    pattern: /\[(\d+)->(\d+)\]/,
    calculator: (value: number, [, replace, replaceWith]: RegExpMatchArray) => {
      return parseInt(value.toString().replaceAll(replace, replaceWith));
    },
  },
  {
    pattern: /bksp/,
    calculator: (value: number) => {
      return parseInt(value.toString().slice(0, -1)) || 0;
    },
  },
  {
    pattern: /oct/,
    calculator: (value: number) => {
      return toOctal(value);
    },
  },
];

function toOctal(value: number): number {
  if (value < 8) return value;

  return parseInt(`${toOctal(Math.floor(value / 8))}${value % 8}`);
}

export function part1(input: string): number | string {
  const buttons = input.trim().split(" ");
  const seen = new Set([0]);
  let queue = [...seen];

  for (let i = 0; i < 3; i++) {
    const nextQueue: number[] = [];
    while (queue.length) {
      const currentElement = queue.pop();
      if (currentElement === undefined) continue;
      buttons.forEach((button) => {
        const result = calculateClockTime(currentElement, button);
        if (!seen.has(result)) {
          seen.add(result);
          nextQueue.push(result);
        }
      });
    }
    queue = nextQueue;
  }

  return [...seen].reduce((acc, curr) => acc + curr);
}

export function calculateClockTime(currentValue: number, buttonLabel: string): number {
  for (const { pattern, calculator } of buttonLabelPatterns) {
    const match = buttonLabel.match(pattern);
    if (match !== null) {
      return calculator(currentValue, match);
    }
  }
  return 0;
}

export function part2(input: string): number | string {
  const buttons = input.trim().split(" ");
  const seen = new Set([0]);
  let queue = [...seen];

  while (queue.length) {
    const nextQueue: number[] = [];
    while (queue.length) {
      const currentElement = queue.pop();
      if (currentElement === undefined) continue;
      buttons.forEach((button) => {
        const result = calculateClockTime(currentElement, button);
        if (!seen.has(result) && result < 10000) {
          seen.add(result);
          nextQueue.push(result);
        }
      });
    }
    queue = nextQueue;
  }

  return [...seen].reduce((acc, curr) => acc + curr);
}
