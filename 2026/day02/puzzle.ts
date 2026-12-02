const pattern = Array.from({length:2000}).flatMap(()=> 'roygbv'.split(''));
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
  program.forEach((nextStation)=>{
    const nextIndex = remainingPattern.indexOf(nextStation);

    distance += nextIndex + 1;
    remainingPattern = remainingPattern.slice(nextIndex + 1)
  })
return distance - 1
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const program = prepareData(inputString);
};