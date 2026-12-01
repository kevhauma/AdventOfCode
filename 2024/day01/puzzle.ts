const prepareData = (inputString: string) => {
  const lines = inputString.split(/\r?\n/g).filter(Boolean);

  return lines.reduce(
    (lists, line) => {
      const [first, second] = line.split(/\s+/);
      lists[0].push(Number(first));
      lists[1].push(Number(second));
      return lists;
    },
    [[], []] as Array<Array<number>>
  );
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const [list1, list2] = prepareData(inputString);
  list1.sort((a, b) => a - b);
  list2.sort((a, b) => a - b);

  return list1.reduce(
    (sum, left, index) => sum + Math.abs(left - list2[index])
  );
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const [leftList, rightList] = prepareData(inputString);

  const rightDict = rightList.reduce((dict, curr) => {
    dict[curr] = (dict[curr] || 0) + 1;
    return dict;
  }, {} as Record<number, number>);

  return leftList.reduce((sum, left) => sum + left * (rightDict[left] || 0));
};



export function parse(input: string): [number[], number[]] {
  const row1: number[] = [];
  const row2: number[] = [];
  input.split("\r\n").forEach((line) => {
    const [a, b] = line.trim().split(/\s+/).map(Number);
    row1.push(a!);
    row2.push(b!);
  });
  return [row1, row2];
}

export function p1_other(str: string): number {
  const [row1,row2] = parse(str);
  row1.sort((a, b) => a - b);
  row2.sort((a, b) => a - b);
  return row1.reduce((sum, a, index) => sum + Math.abs(a - row2[index]!), 0);
}

export function p2_other(str: string): number {
  const [row1, row2] = parse(str);
  const row2Count = row2.reduce(
    (acc, num) => {
      acc[num] = (acc[num] || 0) + 1;
      return acc;
    },
    {} as Record<number, number>
  );
  return row1.reduce((sum, a) => sum + a * (row2Count[a] || 0), 0);
}