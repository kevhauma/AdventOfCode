import fs from "node:fs";

import { tryImport } from "./scripts/tryImport.ts";

// Solutions contain leftover debug logging; silence it so --json output stays clean.
console.log = () => {};

type FunctionEntryType = [string, (str: string) => unknown];

const years = fs
  .readdirSync(".")
  .filter((name) => /^\d{4}$/.test(name))
  .toSorted();

for (const year of years) {
  const days = fs
    .readdirSync(`./${year}`)
    .filter((name) => name.startsWith("day"))
    .toSorted();

  for (const folder of days) {
    const inputPath = `./${year}/${folder}/input.txt`;
    if (!fs.existsSync(inputPath)) continue;

    const module = await tryImport(`${year}/${folder}/puzzle`);
    if (!module) continue;

    const { p1, p2, ...otherFunctions } = module;
    const inputString = fs.readFileSync(inputPath, { encoding: "utf8" });

    const otherPart1s = Object.entries(otherFunctions).filter(([name]) =>
      name.includes("1")
    ) as Array<FunctionEntryType>;
    const otherPart2s = Object.entries(otherFunctions).filter(([name]) =>
      name.includes("2")
    ) as Array<FunctionEntryType>;

    const part1s = [["Own", p1] as FunctionEntryType, ...otherPart1s].filter(
      ([, fn]) => typeof fn === "function"
    );
    const part2s = [["Own", p2] as FunctionEntryType, ...otherPart2s].filter(
      ([, fn]) => typeof fn === "function"
    );

    Deno.bench({
      name: `${year}/${folder}: Read File`,
      fn: () => {
        fs.readFileSync(inputPath, { encoding: "utf8" });
      },
    });

    part1s.forEach(([name, fn], index) => {
      Deno.bench({
        name: `${year}/${folder}: ${name}`,
        group: `${year}/${folder} Part 1`,
        baseline: index === 0,
        fn: () => {
          fn(inputString);
        },
      });
    });

    part2s.forEach(([name, fn], index) => {
      Deno.bench({
        name: `${year}/${folder}: ${name}`,
        group: `${year}/${folder} Part 2`,
        baseline: index === 0,
        fn: () => {
          fn(inputString);
        },
      });
    });
  }
}
