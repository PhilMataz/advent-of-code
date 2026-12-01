import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseDayArgs } from "./args.ts";

const { year, day, dir } = parseDayArgs(Bun.argv.slice(2), "bun run new <year> <day>");
const templateDir = join(import.meta.dir, "template");

await mkdir(dir, { recursive: true });

for (const name of ["solution.ts", "solution.test.ts", "example.txt"]) {
  const target = Bun.file(join(dir, name));
  if (await target.exists()) continue;
  const source = Bun.file(join(templateDir, `${name}.tmpl`));
  const text = (await source.exists()) ? await source.text() : "";
  await Bun.write(target, text.replace("__TITLE__", `${year} day ${day}`));
  console.log(`created ${target.name}`);
}

const inputFile = Bun.file(join(dir, "input.txt"));
if (await inputFile.exists()) process.exit(0);

// Puzzles unlock at midnight EST (UTC-5).
const unlock = Date.UTC(year, 11, day, 5);
if (Date.now() < unlock) {
  console.log(
    `Puzzle not unlocked yet (${new Date(unlock).toLocaleString()}); skipping input download.`,
  );
  process.exit(0);
}

const session = process.env.AOC_SESSION;
if (!session) {
  console.log("AOC_SESSION not set in .env; skipping input download.");
  process.exit(0);
}

const res = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
  headers: {
    cookie: `session=${session}`,
    "user-agent": "advent-of-code-bun-scaffold (personal solutions repo)",
  },
});
if (!res.ok) {
  console.error(`Input download failed: ${res.status} ${res.statusText}`);
  process.exit(1);
}
await Bun.write(inputFile, await res.text());
console.log(`downloaded ${inputFile.name}`);
