import { parseArgs } from "node:util";
import { join } from "node:path";

export function parseDayArgs(argv: string[], usage: string) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      example: { type: "boolean", default: false },
      part: { type: "string" },
    },
  });
  const year = Number(positionals[0]);
  const day = Number(positionals[1]);
  if (!Number.isInteger(year) || year < 2015 || !Number.isInteger(day) || day < 1 || day > 25) {
    console.error(`Usage: ${usage}`);
    process.exit(1);
  }
  const dir = join(import.meta.dir, "..", String(year), `day${String(day).padStart(2, "0")}`);
  return { year, day, dir, ...values };
}
