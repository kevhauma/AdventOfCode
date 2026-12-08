const prepareData = (inputString: string) => {
  const [seed, start, length] = inputString.split(/\r?\n/g).filter(Boolean);

  return { seed, start: Number(start), length: Number(length) };
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const { seed, start, length } = prepareData(inputString);
  let sequence = seed
  let index = 1
  while (sequence.length <= start + length) {
    const partToAdd = seed.slice(index - 1, (index - 1) + index)
    sequence += partToAdd.split('').reverse().join('')
    index++
  }

return sequence.slice(start-1,(start-1)+length)
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
};