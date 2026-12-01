const prepareData = (inputString: string) => {
  const lines = inputString.split(/\r?\n/g).filter(Boolean);

  return lines.map(x => Number(x))
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const containerIDs = prepareData(inputString);

  const occurenceMap = containerIDs.reduce((acc, id) => {
    acc[id] = (acc[id] ?? 0) + 1
    return acc
  }, {} as Record<number, number>);

  const top3 = Object.entries(occurenceMap)
    .map(([id, occurence]) => [Number(id), occurence])
    .sort(([_idA, occurenceA], [_idB, occurenceB]) => occurenceB - occurenceA)
    .slice(0, 3)

  return top3.reduce((acc, curr) => acc * curr[0], 1)

};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const list = prepareData(inputString);

};



function parse(input: string): [number[], number[]] {
  const row1: number[] = [];
  const row2: number[] = [];
  input.split("\r\n").forEach((line) => {
    const [a, b] = line.trim().split(/\s+/).map(Number);
    row1.push(a!);
    row2.push(b!);
  });
  return [row1, row2];
}

