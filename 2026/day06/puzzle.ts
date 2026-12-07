

const prepareData = (inputString: string) => {
  const lines = inputString.split(/\r?\n/g).filter(Boolean);

  const nodeMap = lines.reduce((map, line) => {
    const [idStr, connectedToStr] = line.split('-');
    const id = Number(idStr)
    const connectedTo = connectedToStr.split(',').map(Number)

    if (!map[id])
      map[id] = new Set()

    connectedTo.forEach(conTo => {
      //add connectedTo to light
      map[id].add(conTo)

      //add reverse connection
      if (!map[conTo])
        map[conTo] = new Set()

      map[conTo].add(id)
    })
    return map;
  }, {} as Record<number, Set<number>>)

  return nodeMap;
};

/*
Part one
*/
const bfsDistances = (map: Record<number, Set<number>>, start: number) => {
  const distances: Record<number, number> = { [start]: 0 };
  const queue = [start];

  while (queue.length) {
    const current = queue.shift()!;
    const currentDistance = distances[current];

    map[current].forEach(neighbor => {
      if (distances[neighbor] === undefined) {
        distances[neighbor] = currentDistance + 1;
        queue.push(neighbor);
      }
    });
  }

  return distances;
};

export const p1 = (inputString: string) => {
  const map = prepareData(inputString);
  const nodes = Object.keys(map).map(Number);
  const corners = nodes.filter(node => map[node].size === 2);
  const cornerDistances = corners.map(corner => bfsDistances(map, corner));

  let center = nodes[0];
  let smallestReach = Infinity;

  nodes.forEach(node => {
    const reaches = cornerDistances.map(distances => distances[node]);
    const farthestCorner = Math.max(...reaches);

    if (farthestCorner < smallestReach) {
      smallestReach = farthestCorner;
      center = node;
    }
  });

  return center;
};

/*
Part two
*/
export const p2 = (inputString: string) => {
  const data = prepareData(inputString);
};