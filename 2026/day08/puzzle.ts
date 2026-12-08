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
    const partToAdd = sequence.slice(index - 1, (index - 1) + index)
    sequence += partToAdd.split('').reverse().join('')
    index++
  }
  const pass = sequence.slice(start - 1, (start - 1) + length)

  return pass
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const { seed, start, length } = prepareData(inputString);

  const seedLength = seed.length

  const charAt = (charIndex:number) => {
    while (charIndex > seedLength) {
      
      const target = charIndex - seedLength
      let newIndex = Math.ceil((Math.sqrt(8 * target + 1) - 1) / 2)
      while (newIndex * (newIndex + 1) / 2 < target) newIndex++          
      while ((newIndex - 1) * newIndex / 2 >= target) newIndex--         

      const lenPrev = seedLength + (newIndex - 1) * newIndex / 2  
      const k = charIndex - lenPrev                 

      charIndex = 2 * newIndex - k
    }
    return seed[charIndex - 1]
  }

  const passwordStart = start + 100000000000000    // start is 1-indexed position
  let password = ''
  for (let i = 0; i < length; i++) {
    password += charAt(passwordStart + i)
  }
  return password

};