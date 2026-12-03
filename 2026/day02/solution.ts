const waypoints = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
} as const;

type Waypoint = keyof typeof waypoints;

function isWaypoint(c: string): c is Waypoint {
  return Object.hasOwn(waypoints, c);
}

function parseRoute(input: string): Waypoint[] {
  return [...input.trim()].map((c, i) => {
    if (!isWaypoint(c)) throw new Error(`Invalid waypoint "${c}" at index ${i}`);
    return c;
  });
}
export function part1(input: string): number | string {
  const route = parseRoute(input);
  let result = waypoints[route[0]] - waypoints["r"];
  for (let i = 1; i < route.length; i++) {
    const prevWaypoint = route[i - 1];
    const currWaypoint = route[i];
    const delta = waypoints[currWaypoint] - waypoints[prevWaypoint];
    result += delta <= 0 ? delta + 6 : delta;
  }

  return result;
}

export function part2(input: string): number | string {
  const route = parseRoute(input);
  const routeMap: Map<Waypoint, number> = new Map();
  route.forEach((waypoint) => routeMap.set(waypoint, (routeMap.get(waypoint) ?? 0) + 1));

  let currentValue: Waypoint = "r";
  let result = 0;
  while (routeMap.size > 0) {
    const currentValueCount = routeMap.get(currentValue);
    if (currentValueCount !== undefined) {
      result += currentValueCount * 6;
      routeMap.delete(currentValue);
    } else {
      let nextFurthestWaypoint: Waypoint = currentValue;
      while (!routeMap.has(nextFurthestWaypoint)) {
        const indexOfNextFurthestWaypoint =
          waypoints[nextFurthestWaypoint] - 1 < 0 ? 5 : waypoints[nextFurthestWaypoint] - 1;
        nextFurthestWaypoint = Object.keys(waypoints)[indexOfNextFurthestWaypoint];
      }
      result +=
        waypoints[nextFurthestWaypoint] - waypoints[currentValue] <= 0
          ? waypoints[nextFurthestWaypoint] - waypoints[currentValue] + 6
          : waypoints[nextFurthestWaypoint] - waypoints[currentValue];
      routeMap.set(nextFurthestWaypoint, (routeMap.get(nextFurthestWaypoint) ?? 1) - 1);
      currentValue = nextFurthestWaypoint;
    }
  }

  return result;
}
