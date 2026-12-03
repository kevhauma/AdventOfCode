const prepareData = (inputString: string) => {
  const fields = inputString.split(/\r?\n\r?\n/g).filter(Boolean)
    .map(field => field.split(/\r?\n/g).filter(Boolean)
      .map(line => line.split('').filter(Boolean))
    );

  return fields;
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const fields = prepareData(inputString);

  let total = 0
  fields.forEach(field=>{
    let squares = 0
    field.forEach((row, rowIndex)=>{
      row.forEach((space, colIndex) => {
        if(space === "#"){
          // check for other corners
          //find side length
          const maxSide = Math.min(field.length - 1 - rowIndex, row.length - 1 - colIndex);
          // look for corners in that sidesize
          for (let side = 1; side <= maxSide; side++) {
            if (field[rowIndex][colIndex + side] === "#" && 
              field[rowIndex + side][colIndex] === "#" && 
              field[rowIndex + side][colIndex + side]) {
              squares++;
            }
          }
        }
       })
    })
    total += squares
  })
  return total
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const fields = prepareData(inputString);

  let total = 0
  fields.forEach(field => {
    const isTree = (row: number, col: number) => field[row]?.[col] === "#";
    const trees: Array<[number, number]> = [];
    field.forEach((row, rowIndex) =>
      row.forEach((space, colIndex) => {
        if (space === "#") trees.push([rowIndex, colIndex]);
      })
    );

    let orientedSquares = 0
    for (const [aRow, aCol] of trees) {
      for (const [bRow, bCol] of trees) {
        const edgeRow = bRow - aRow;
        const edgeCol = bCol - aCol;
        if (edgeRow === 0 && edgeCol === 0) continue;
        // treat A->B as one edge, rotate it 90° to reach the square's other two corners
        if (
          isTree(bRow + edgeCol, bCol - edgeRow) &&
          isTree(aRow + edgeCol, aCol - edgeRow)
        ) {
          orientedSquares++;
        }
      }
    }
    console.log(orientedSquares / 4)
    total += orientedSquares / 4 // each square is found once per edge
  })
  return total
};