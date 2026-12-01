const prepareData = (inputString: string) => {
  const [registersString, programString] = inputString.split(/\r?\n\r?\n/g);
  const [A, B, C] = registersString.split(/\r?\n/g).map(registerString => Number(registerString.replace(/[^0-9]+/g,"")))
  const program = programString.split(",").map(instructionString => Number(instructionString.replace(/[^0-9]+/g, "")))
  return {A,B,C,program};
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const data = prepareData(inputString);
  
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
};