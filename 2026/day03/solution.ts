export function part1(input: string): number | string {
  const rows = input.split("\n");
  let result = 0;

  rows.forEach((row, rowIndex) => {
    const treesInRow: [number, number][] = []; // [row, col][]
    for (let col = 0; col < row.length; col++) {
      if (row[col] === "#") treesInRow.push([rowIndex, col]);
    }

    for (let i = 0; i < treesInRow.length - 1; i++) {
      for (let j = i + 1; j < treesInRow.length; j++) {
        const delta = treesInRow[j][1] - treesInRow[i][1];
        const bottomRow = treesInRow[i][0] + delta;
        const bottomLeftcol = treesInRow[i][1];
        const bottomRightCol = treesInRow[j][1];
        const bottomLeft = rows[bottomRow]?.[bottomLeftcol];
        const bottomRight = rows[bottomRow]?.[bottomRightCol];
        if (bottomLeft === "#" && bottomRight === "#") result++;
      }
    }
  });

  return result;
}

export function part2(input: string): number | string {
  const rows = input.split("\n");
  let result = 0;
  const seenAnchors = new Set();

  for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
    for (let colIndex = 0; colIndex < rows[rowIndex].length; colIndex++) {
      if (rows[rowIndex][colIndex] === "#") {
        for (let innerRowIdx = rowIndex; innerRowIdx < rows.length; innerRowIdx++) {
          for (
            let innerColIndex = colIndex + 1;
            innerColIndex < rows[rowIndex].length;
            innerColIndex++
          ) {
            if (rows[innerRowIdx][innerColIndex] === "#") {
              const direction: [number, number] = [
                innerRowIdx - rowIndex,
                innerColIndex - colIndex,
              ];
              let rotatedDirection = rotateVector(direction);
              let nextCorner =
                rows[innerRowIdx + rotatedDirection[0]]?.[innerColIndex + rotatedDirection[1]];
              const temp = [innerRowIdx + rotatedDirection[0], innerColIndex + rotatedDirection[1]];
              if (
                nextCorner === "#" &&
                !seenAnchors.has(
                  JSON.stringify([
                    innerRowIdx + rotatedDirection[0],
                    innerColIndex + rotatedDirection[1],
                  ])
                )
              ) {
                rotatedDirection = rotateVector(rotatedDirection);
                nextCorner = rows[temp[0] + rotatedDirection[0]]?.[temp[1] + rotatedDirection[1]];
                if (
                  nextCorner === "#" &&
                  !seenAnchors.has(
                    JSON.stringify([temp[0] + rotatedDirection[0], temp[1] + rotatedDirection[1]])
                  )
                ) {
                  result++;
                }
              }
            }
          }
        }
      }
      seenAnchors.add(JSON.stringify([rowIndex, colIndex]));
    }
  }

  return result;
}

function rotateVector(vector: [number, number]): [number, number] {
  return [vector[1], -1 * vector[0]];
}
