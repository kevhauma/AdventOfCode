const prepareDataP1 = (inputString: string) => {
  const muls = inputString.match(/mul\([0-9]+,[0-9]+\)/g);

  const pairs = muls?.map((mul) =>
    mul[0].split(",").map((part) => Number(part.replace(/[^0-9]+/gi, "")))
  );

  return pairs;
};
const prepareDataP2 = (inputString: string) => {
  const muls = inputString.matchAll(/mul\([0-9]+,[0-9]+\)/g);

  const donts = inputString
    .matchAll(/don't\(\)/g)
    .map((regexResult) => regexResult.index);

  const dos = inputString
    .matchAll(/do\(\)/g)
    .map((regexResult) => regexResult.index);

  const pairs = muls?.map((mul) => ({
    index: mul.index,
    pair: mul[0]
      .split(",")
      .map((part) => Number(part.replace(/[^0-9]+/gi, ""))),
  }));

  return {
    dos: [...dos].toSorted((a, b) => a - b),
    donts: [...donts].toSorted((a, b) => a - b),
    pairs,
  };
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const data = prepareDataP1(inputString);
  return data?.reduce((sum, curr) => sum + (curr[0] || 0) * (curr[1] || 0), 0);
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareDataP2(inputString);

  return data?.pairs.reduce((sum, curr) => {
    const do_index = data.dos.findLast((doIndex) => doIndex < curr.index);
    const dont_index = data.donts.findLast(
      (dontIndex) => dontIndex < curr.index
    );

    if ((do_index || 0) >= (dont_index || 0))
      return sum + (curr.pair[0] || 0) * (curr.pair[1] || 0);
    else return sum;
  }, 0);
};



type Input = string;

export function parse(input: string): Input {
  return input;
}

const regex = /mul\((\d{1,3}),(\d{1,3})\)/g;
const doRegex = /do\(\)/g;
const dontRegex = /don't\(\)/g;

export const p1_other = (input: string): number => {
  const matches = parse(input).match(regex) || [];

  return matches.reduce((acc, match) => {
    const [_, a, b] = match.match(/mul\((\d{1,3}),(\d{1,3})\)/) || [];
    return acc + (parseInt(a!) || 0) * (parseInt(b!) || 0);
  }, 0);
}

export const p2_other = (input: string): number => {
  let enabled = true;
  const instructions = parse(input).split(/(?=mul\(|do\(\)|don't\(\))/);

  return instructions.reduce((acc, instruction) => {
    if (instruction.match(doRegex)) {
      enabled = true;
    } else if (instruction.match(dontRegex)) {
      enabled = false;
    } else if (enabled && instruction.match(regex)) {
      const [_, a, b] = instruction.match(/mul\((\d{1,3}),(\d{1,3})\)/) || [];
      acc += (parseInt(a!) || 0) * (parseInt(b!) || 0);
    }
    return acc;
  }, 0);
}