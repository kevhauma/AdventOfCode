const prepareData = (inputString: string) => {
  const lines = inputString.split(/\r?\n/g).filter(Boolean);

  return lines.map(x => Number(x))
};

/*
Part one
*/

const calculate = (containerIDs: Array<number>, mostOrLeast: 'most' | 'least') => {
  const occurenceMap = containerIDs.reduce((acc, id) => {
    acc[id] = (acc[id] ?? 0) + 1
    return acc
  }, {} as Record<number, number>);

  const top3 = Object.entries(occurenceMap)
    .map(([id, occurence]) => [Number(id), occurence])
    .sort(([_idA, occurenceA], [_idB, occurenceB]) => mostOrLeast === 'most' ? occurenceB - occurenceA : occurenceA - occurenceB)
    .slice(0, 3)

  return top3.reduce((acc, curr) => acc * curr[0], 1)
}

export const p1 = (inputString: string) => {
  const containerIDs = prepareData(inputString);
  return calculate(containerIDs, 'most')

};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const containerIDs = prepareData(inputString);
  return calculate(containerIDs, 'least')
};

