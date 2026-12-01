import { join } from "node:path";
import { parseDayArgs } from "./args.ts";

const usage = "bun run solve <year> <day> [--example] [--part 1|2]";
const { year, day, dir, example, part } = parseDayArgs(Bun.argv.slice(2), usage);

const inputFile = Bun.file(join(dir, example ? "example.txt" : "input.txt"));
if (!(await inputFile.exists())) {
  console.error(`Missing ${inputFile.name}. Run: bun run new ${year} ${day}`);
  process.exit(1);
}
const input = await inputFile.text();
const solution = await import(join(dir, "solution.ts"));

console.log(`${year} day ${day}${example ? " (example)" : ""}`);
for (const p of ["1", "2"]) {
  if (part && part !== p) continue;
  const start = performance.now();
  const answer = solution[`part${p}`](input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`  part ${p}: ${answer}  (${ms} ms)`);
}
