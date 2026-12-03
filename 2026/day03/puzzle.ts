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
    console.log({squares})
    total += squares
  })
  return total
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
};