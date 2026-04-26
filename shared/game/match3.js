export const TILE_TYPES = ["red", "blue", "green", "yellow", "purple", "orange"];

export function createRng(seed) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function emptyGrid(rows, cols, fill = null) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => fill));
}

export function findMatches(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const matched = new Set();

  for (let r = 0; r < rows; r += 1) {
    let streak = 1;
    for (let c = 1; c <= cols; c += 1) {
      const same = c < cols && grid[r][c] && grid[r][c] === grid[r][c - 1];
      if (same) streak += 1;
      else {
        if (streak >= 3) {
          for (let k = 0; k < streak; k += 1) matched.add(`${r},${c - 1 - k}`);
        }
        streak = 1;
      }
    }
  }

  for (let c = 0; c < cols; c += 1) {
    let streak = 1;
    for (let r = 1; r <= rows; r += 1) {
      const same = r < rows && grid[r][c] && grid[r][c] === grid[r - 1][c];
      if (same) streak += 1;
      else {
        if (streak >= 3) {
          for (let k = 0; k < streak; k += 1) matched.add(`${r - 1 - k},${c}`);
        }
        streak = 1;
      }
    }
  }

  return [...matched].map((m) => m.split(",").map(Number));
}

function swap(grid, a, b) {
  const next = grid.map((row) => [...row]);
  [next[a.r][a.c], next[b.r][b.c]] = [next[b.r][b.c], next[a.r][a.c]];
  return next;
}

export function getValidMoves(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const moves = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const neighbors = [
        { r: r + 1, c },
        { r, c: c + 1 }
      ].filter((n) => n.r < rows && n.c < cols);

      for (const n of neighbors) {
        if (grid[r][c] === grid[n.r][n.c]) continue;
        const test = swap(grid, { r, c }, n);
        if (findMatches(test).length > 0) moves.push({ from: { r, c }, to: n });
      }
    }
  }
  return moves;
}

export function generatePlayableBoard({ rows, cols, seed, tileTypes = TILE_TYPES, minMoves = 3 }) {
  const rand = createRng(seed);
  const grid = emptyGrid(rows, cols);

  const pick = () => tileTypes[Math.floor(rand() * tileTypes.length)];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      let tries = 0;
      do {
        grid[r][c] = pick();
        tries += 1;
      } while (
        tries < 20 &&
        ((c >= 2 && grid[r][c] === grid[r][c - 1] && grid[r][c] === grid[r][c - 2]) ||
          (r >= 2 && grid[r][c] === grid[r - 1][c] && grid[r][c] === grid[r - 2][c]))
      );
    }
  }

  let validMoves = getValidMoves(grid);
  let attempts = 0;
  while (validMoves.length < minMoves && attempts < 30) {
    attempts += 1;
    const r1 = Math.floor(rand() * rows);
    const c1 = Math.floor(rand() * cols);
    const r2 = Math.floor(rand() * rows);
    const c2 = Math.floor(rand() * cols);
    [grid[r1][c1], grid[r2][c2]] = [grid[r2][c2], grid[r1][c1]];
    if (findMatches(grid).length > 0) {
      [grid[r1][c1], grid[r2][c2]] = [grid[r2][c2], grid[r1][c1]];
    }
    validMoves = getValidMoves(grid);
  }

  if (validMoves.length < minMoves) throw new Error("Could not build playable board with enough moves");
  return { grid, validMoves };
}
