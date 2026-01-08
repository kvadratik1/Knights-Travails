const knightOffsets = [
  [2, 1],
  [1, 2],
  [-1, 2],
  [-2, 1],
  [-2, -1],
  [-1, -2],
  [1, -2],
  [2, -1],
];

function isOnBoard([x, y]) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

function knightMoves(start, end) {
  const queue = [];
  const visited = new Set();

  queue.push([start]);
  visited.add(start.toString());

  while (queue.length > 0) {
    const path = queue.shift();
    const [x, y] = path[path.length - 1];

    if (x === end[0] && y === end[1]) {
      console.log(`You made it in ${path.length - 1} moves!`);
      console.log(path);
      return path;
    }

    for (const [dx, dy] of knightOffsets) {
      const next = [x + dx, y + dy];

      if (!isOnBoard(next)) continue;
      if (visited.has(next.toString())) continue;

      visited.add(next.toString());
      queue.push([...path, next]);
    }
  }
}

knightMoves([0, 0], [7, 7]);
