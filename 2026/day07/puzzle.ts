import { off } from "node:process";

type Coord = [number, number]
type Instruction = {
  coord?: Coord
  offset?: Coord,
  ref?: string
  between?: [string, string]
}

const prepareData = (inputString: string) => {
  const lines = inputString.split(/\r?\n/g).filter(Boolean);
  const instructionMap = lines.reduce((map, line) => {
    const [id, instruction] = line.split('is').map(x => x.trim());
    if (instruction.includes('at')) {
      const [x, y] = instruction.replace("at", "").trim().split(",").map(Number)
      map[id] = { coord: [x, y] }
    }
    else if (instruction.includes('from')) {
      const [offsetStr, ref] = instruction.split('from').map(x => x.trim())
      const [offsetX, offsetY] = offsetStr.split(',').map(Number)
      map[id] = { ref, offset: [offsetX, offsetY] }
    }
    else if (instruction.includes('between')) {
      const [betweenA, betweenB] = instruction.replace('between', '').split("and").map(x => x.trim())
      map[id] = { between: [betweenA, betweenB] }
    }
    return map
  }, {} as Record<string, Instruction>)
  return instructionMap;
};

/*
Part one
*/

export const p1 = (inputString: string) => {
  const map = prepareData(inputString);

  const resolveID = (id: string): Coord => {
    const {coord,between,ref,offset} = map[id]

    if(between){
      const betweenA = resolveID(between[0])
      const betweenB = resolveID(between[1])
      const newX = (betweenA[0] + betweenB[0]) / 2
      const newY = (betweenA[1] + betweenB[1]) / 2
      map[id] = {coord:[newX,newY]}
      return [newX, newY]
    }
    else if(offset && ref){
      const [refX, refY] = resolveID(ref)
      const newCoord: Coord = [refX + offset[0], refY + offset[1]]
      map[id] = { coord:newCoord  }
      return newCoord
    }
    return coord || [0,0]
  }


  return resolveID('SHOVEL')

};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
};