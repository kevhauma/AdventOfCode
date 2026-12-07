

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
type Coord = [number,number]
const reconstructCoordinates = (map: Record<number, Set<number>>) => {
  const nodes = Object.keys(map).map(Number);
  const corners = nodes.filter(node => map[node].size === 2);

  const origin = corners[0];
  const fromOrigin = bfsDistances(map, origin);

  const otherCorners = corners.filter(corner => corner !== origin);
  const adjacentCorner = otherCorners.reduce((nearest, corner) =>
    fromOrigin[corner] < fromOrigin[nearest] ? corner : nearest
  );
  const fromAdjacent = bfsDistances(map, adjacentCorner);
  const side = fromOrigin[adjacentCorner];

  const coordinates: Record<number, Coord> = {};
  nodes.forEach(node => {
    const column = (fromOrigin[node] - fromAdjacent[node] + side) / 2;
    const row = (fromOrigin[node] + fromAdjacent[node] - side) / 2;
    coordinates[node] = [row, column];
  });

  return coordinates;
};

const difference = (a: Coord, b: Coord): Coord => [a[0] - b[0], a[1] - b[1]];

export const p2 = (inputString: string) => {
  const map = prepareData(inputString);

  const coordinates = reconstructCoordinates(map);

  const targets: Record<number, Coord> = {
    1: [47, 30],
    2: [29, 59],
    3: [56, 35],
  };

  const anchor1 = coordinates[1];
  const anchor2 = coordinates[2];
  const anchor3 = coordinates[3];

  const u = difference(anchor2, anchor1);
  const v = difference(anchor3, anchor1);
  const uTarget = difference(targets[2], targets[1]);
  const vTarget = difference(targets[3], targets[1]);

  const determinant = u[0] * v[1] - u[1] * v[0];

  // R = [uTarget vTarget] · inverse([u v]): rotates/flips the reconstructed grid onto its true orientation
  const r00 = (uTarget[0] * v[1] - vTarget[0] * u[1]) / determinant;
  const r01 = (vTarget[0] * u[0] - uTarget[0] * v[0]) / determinant;
  const r10 = (uTarget[1] * v[1] - vTarget[1] * u[1]) / determinant;
  const r11 = (vTarget[1] * u[0] - uTarget[1] * v[0]) / determinant;

  const offsetX = targets[1][0] - (r00 * anchor1[0] + r01 * anchor1[1]);
  const offsetY = targets[1][1] - (r10 * anchor1[0] + r11 * anchor1[1]);

  const node = coordinates[2026];
  const x = r00 * node[0] + r01 * node[1] + offsetX;
  const y = r10 * node[0] + r11 * node[1] + offsetY;

  return [Math.round(x), Math.round(y)];

};