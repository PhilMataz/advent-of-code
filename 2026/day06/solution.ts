export function part1(input: string): number | string {
  const connectionsMap: Map<number, number[]> = buildConnectionMap(input);

  const side: number[] = buildSide(connectionsMap);
  const grid = new Set(side);

  const iterator = grid.values();
  let currentElement = iterator.next();
  for (let i = 0; i < Math.floor(Math.pow(side.length, 2) / 2); i++) {
    if (currentElement.done) break;
    const connections = connectionsMap.get(currentElement.value);
    connections?.forEach((connec) => grid.add(connec));

    currentElement = iterator.next();
  }
  if (currentElement.done) return 0;
  return currentElement.value;
}

export function parseInput(input: string): [number, number][] {
  const pattern = /(\d+)-(\d+)((?:,\d+)*)/;
  const match = input.match(pattern);

  const [, pivot, firstConnection, otherConnections] = match ?? [];
  const result = [[pivot, firstConnection].map((el) => parseInt(el))];
  otherConnections.split(",").forEach((connection) => {
    if (connection) {
      result.push([parseInt(pivot), parseInt(connection)]);
    }
  });
  return result as [number, number][];
}

type IdCoordinate = {
  id: number;
  coordinate: [number, number];
};
export function part2(
  input: string,
  lightA: IdCoordinate,
  lightB: IdCoordinate,
  idToFind: number
): [number, number] {
  const delta = [
    lightB.coordinate[0] - lightA.coordinate[0],
    lightB.coordinate[1] - lightA.coordinate[1],
  ];

  let transformedA: IdCoordinate | null = null;
  let transformedB: IdCoordinate | null = null;
  let transformedC: IdCoordinate | null = null;

  const connectionsMap: Map<number, number[]> = buildConnectionMap(input);

  const side: number[] = buildSide(connectionsMap);
  side.reverse();
  let grid = new Set(side);

  let i = 0;

  for (const coordinate of grid) {
    if (coordinate === lightA.id) {
      transformedA = {
        id: coordinate,
        coordinate: [i % side.length, Math.floor(i / side.length)],
      };
    }
    if (coordinate === lightB.id) {
      transformedB = {
        id: coordinate,
        coordinate: [i % side.length, Math.floor(i / side.length)],
      };
    }
    if (coordinate === idToFind) {
      transformedC = {
        id: coordinate,
        coordinate: [i % side.length, Math.floor(i / side.length)],
      };
    }

    if (transformedA && transformedB && transformedC) break;

    const connections = connectionsMap.get(coordinate);
    connections?.forEach((connec) => grid.add(connec));

    i++;
  }

  if (!transformedA || !transformedB || !transformedC) {
    throw new Error("Not all target coordinates were found in the grid");
  }

  let transformedDelta = calculateDelta(transformedA, transformedB);

  let rotations = 0;

  while (!(transformedDelta[0] === delta[0] && transformedDelta[1] === delta[1]) && rotations < 4) {
    transformedDelta = rotateVector(transformedDelta);
    rotations++;
  }

  let transformedDeltaAC = calculateDelta(transformedA, transformedC);

  for (let j = 0; j < rotations; j++) {
    transformedDeltaAC = rotateVector(transformedDeltaAC);
  }

  return [
    lightA.coordinate[0] + transformedDeltaAC[0],
    lightA.coordinate[1] + transformedDeltaAC[1],
  ];
}

function calculateDelta(aLight: IdCoordinate, bLight: IdCoordinate): [number, number] {
  return [bLight.coordinate[0] - aLight.coordinate[0], bLight.coordinate[1] - aLight.coordinate[1]];
}

function rotateVector(vector: [number, number]): [number, number] {
  return [vector[1], -1 * vector[0]];
}

function buildConnectionMap(input: string) {
  const connectionsMap: Map<number, number[]> = new Map();
  input
    .trim()
    .split("\n")
    .forEach((line) => {
      const connections = parseInput(line);
      connections.forEach(([connectionId1, connectionId2]) => {
        connectionsMap.getOrInsertComputed(connectionId1, () => []).push(connectionId2);
        connectionsMap.getOrInsertComputed(connectionId2, () => []).push(connectionId1);
      });
    });

  return connectionsMap;
}

function buildSide(connectionsMap: Map<number, number[]>) {
  const corner = findCorner();

  const side: number[] = [corner.pivot];
  buildEdge(corner.connection, side, new Set([corner.pivot]));

  return side;

  function buildEdge(cornerId: number, result: number[], seen: Set<number>) {
    if (seen.has(cornerId)) {
      return;
    }
    if (connectionsMap.get(cornerId)?.length === 2) {
      result.push(cornerId);
      return;
    } else if (connectionsMap.get(cornerId)?.length === 4 || seen.has(cornerId)) {
      return;
    }
    result.push(cornerId);
    seen.add(cornerId);
    connectionsMap.get(cornerId)?.forEach((connection) => {
      buildEdge(connection, result, seen);
    });
  }

  function findCorner() {
    let result: { pivot: number; connection: number } | undefined;

    for (const [node, neighbours] of connectionsMap) {
      if (neighbours.length === 2) {
        result = { pivot: node, connection: neighbours[0] };
        break;
      }
    }

    if (result === undefined) throw new Error("No corner found");

    return result;
  }
}
