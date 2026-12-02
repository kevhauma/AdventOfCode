const endlessPattern = Array.from({ length: 2000 }).flatMap(() => 'roygbv'.split(''));
const prepareData = (inputString: string) => {
  const program = inputString.split('').filter(Boolean);

  return program;
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const program = prepareData(inputString);

  let remainingPattern = endlessPattern.slice(1)
  let distance = 1
  program.forEach((instruction) => {
    const nextIndex = remainingPattern.indexOf(instruction) + 1;

    distance += nextIndex;
    remainingPattern = remainingPattern.slice(nextIndex)
  })
  return distance - 1
};

/*
Part two
*/
const pattern = 'roygbv';
const order = [pattern[0], ...pattern.slice(1).split('').reverse()]; // 'rvbgyo'

export const p2 = (inputString: string) => {
  const program = prepareData(inputString);

  const counts = program.reduce((acc, instruction) => {
    acc[instruction] = (acc[instruction] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const stations = order.filter((station) => counts[station]);

  let distance = program.length * pattern.length; // every instruction travels a full cycle
  let previous = pattern[0]; // we start sitting just after the first 'r'
  stations.forEach((station) => {
    if (station === previous) return; // the starting 'r' is not a change
    // changing station costs 1, plus 1 more for each empty station we skip over
    distance -= order.indexOf(station) - order.indexOf(previous);
    previous = station;
  });

  return distance;
};