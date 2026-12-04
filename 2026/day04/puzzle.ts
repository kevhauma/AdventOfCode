const prepareData = (inputString: string) => {
  const lines = inputString.split(/\r?\n/g).filter(Boolean);

  return lines;
};

/*
Part one
*/

const hasRepeat = (barcode: string[], len: number) => {
  const knownColors: Array<string> = []
  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];
    if (color === '?')
      continue;
    const slot = i % len;
    if (!knownColors[slot])
      knownColors[slot] = color
    else if (knownColors[slot] != color)
      return false
  }
  return true
}

const calculateBarcode = (barcode: string[]) => {
  for (let len = 1; len <= barcode.length; len++) {
    if (hasRepeat(barcode, len))
      return len;
  }
  return barcode.length
}

export const p1 = (inputString: string) => {
  const data = prepareData(inputString);

  let total = 0;
  data.forEach(barcode => {
    const answer = calculateBarcode(barcode.split(''))
    total += answer;
  })
return total;
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
  return calculateBarcode(data.join('').split(''))
};