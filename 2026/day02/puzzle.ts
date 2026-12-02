const pattern = Array.from({ length: 2000 }).flatMap(() => 'roygbv'.split(''));
const prepareData = (inputString: string) => {
  const program = inputString.split('').filter(Boolean);

  return program;
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const program = prepareData(inputString);

  let remainingPattern = pattern.slice(1)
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
export const p2 = (inputString: string) => {
  const program = prepareData(inputString);

  let remainingPattern = pattern.slice(1)
  let remainingProgram = [...program]
  let distance = 0
  while (remainingProgram.length > 0) {

    // find instruction of program that has the longest distance in the pattern
    const nextInstruction = remainingProgram.reduce((max, instruction) => {
      const nextIndex = remainingPattern.indexOf(instruction) + 1;
      if (nextIndex > max.distance)
        return { distance: nextIndex, nextStation: instruction }
      return max
    }, { distance: -1, nextStation: null } as { distance: number, nextStation: string | null })


    // add distance and move the pattern along
    distance += nextInstruction.distance;
    remainingPattern = remainingPattern.slice(nextInstruction.distance)
    // filter out the instruction found from the program
    const remainingProgramIndex = remainingProgram.indexOf(nextInstruction.nextStation || '')
    remainingProgram = remainingProgram.filter((_val, i) => i !== remainingProgramIndex)
  }

  return distance

};