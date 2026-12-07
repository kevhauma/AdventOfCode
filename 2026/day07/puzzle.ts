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
    if (!map[id]?.length) map[id] = []
    if (instruction.includes('at')) {
      const [x, y] = instruction.replace("at", "").trim().split(",").map(Number)
      map[id].push({ coord: [x, y] })
    }
    else if (instruction.includes('from')) {
      const [offsetStr, ref] = instruction.split('from').map(x => x.trim())
      const [offsetX, offsetY] = offsetStr.split(',').map(Number)
      map[id].push({ ref, offset: [offsetX, offsetY] })
    }
    else if (instruction.includes('between')) {
      const [betweenA, betweenB] = instruction.replace('between', '').split("and").map(x => x.trim())
      map[id].push({ between: [betweenA, betweenB] })
    }
    return map
  }, {} as Record<string, Array<Instruction>>)
  return instructionMap;
};

/*
Part one
*/


export const p1 = (inputString: string) => {
  const map = prepareData(inputString);
  const resolveID = (id: string): Coord => {

    const { coord, between, ref, offset } = map[id][0]

    if (between) {
      const betweenA = resolveID(between[0])
      const betweenB = resolveID(between[1])
      const newX = (betweenA[0] + betweenB[0]) / 2
      const newY = (betweenA[1] + betweenB[1]) / 2
      map[id] = [{ coord: [newX, newY] }]
      return [newX, newY]
    }
    else if (offset && ref) {
      const [refX, refY] = resolveID(ref)
      const newCoord: Coord = [refX + offset[0], refY + offset[1]]
      map[id] = [{ coord: newCoord }]
      return newCoord
    }
    return coord || [0, 0]
  }

  return resolveID('SHOVEL')

};

/*
Part two
*/

export const p2 = (inputString: string) => {
  const map = prepareData(inputString);
  const id = "X"

  const columns = new Map<string, number>()
  const columnOf = (id: string) => {
    if (!columns.has(id)) columns.set(id, columns.size)
    return columns.get(id)!
  }

  // One equation per definition. coord: v=c, offset: v-ref=offset, between: 2v-a-b=0.
  type Equation = { terms: Array<[number, number]>, righthand: Coord }
  const equations: Array<Equation> = []
  for (const [id, instructions] of Object.entries(map)) {
    for (const { coord, ref, offset, between } of instructions) {
      const own = columnOf(id)
      if (coord) equations.push({ terms: [[own, 1]], righthand: coord })
      else if (ref && offset) {
        const refColumn = columnOf(ref)
        equations.push({ terms: [[own, 1], [refColumn, -1]], righthand: offset })
      }
      else if (between) {
        const a = columnOf(between[0])
        const b = columnOf(between[1])
        equations.push({ terms: [[own, 2], [a, -1], [b, -1]], righthand: [0, 0] })
      }
    }
  }

  const width = columns.size
  const xColumn = width
  const yColumn = width + 1
  const rows = equations.map(({ terms, righthand }) => {
    const row = new Float64Array(width + 2)
    for (const [column, value] of terms) row[column] += value
    row[xColumn] = righthand[0]
    row[yColumn] = righthand[1]
    return row
  })

  // Gauss-Jordan with partial pivoting; pivotRow[column] is the row that solves that id.
  const pivotRow = new Int32Array(width).fill(-1)
  let rank = 0
  for (let column = 0; column < width && rank < rows.length; column++) {
    let pivot = -1
    let best = 1e-9
    for (let r = rank; r < rows.length; r++) {
      const magnitude = Math.abs(rows[r][column])
      if (magnitude > best) {
        best = magnitude
        pivot = r
      }
    }
    if (pivot < 0) continue

      ;[rows[rank], rows[pivot]] = [rows[pivot], rows[rank]]
    const scale = rows[rank][column]
    for (let c = column; c <= yColumn; c++) rows[rank][c] /= scale
    for (let r = 0; r < rows.length; r++) {
      const factor = rows[r][column]
      if (r === rank || !factor) continue
      for (let c = column; c <= yColumn; c++) rows[r][c] -= factor * rows[rank][c]
    }
    pivotRow[column] = rank
    rank++
  }

  const targetColumn = columns.get(id)
  const row = targetColumn === undefined ? -1 : pivotRow[targetColumn]
  if (row < 0) throw new Error(`${id} is not uniquely determined`)
  for (let c = 0; c < width; c++) {
    if (c !== targetColumn && Math.abs(rows[row][c]) > 1e-6)
      throw new Error(`${id} depends on an undetermined id`)
  }
  return [Math.round(rows[row][xColumn]), Math.round(rows[row][yColumn])]

};