import { createRng, generatePlayableBoard } from "./match3.js";

const objectivePool = ["score", "clear_jelly", "break_blockers", "collect_items", "drop_ingredients"];
const blockerPool = ["jelly", "chocolate", "ice", "stone", "locked", "crate"];

export function difficultyProfile(levelNumber) {
  if (levelNumber <= 20) return { difficulty: "easy", rows: 8, cols: 8, blockers: 0.08, moves: 30 };
  if (levelNumber <= 50) return { difficulty: "medium", rows: 8, cols: 9, blockers: 0.14, moves: 28 };
  if (levelNumber <= 80) return { difficulty: "hard", rows: 9, cols: 9, blockers: 0.2, moves: 26 };
  return { difficulty: "expert", rows: 9, cols: 10, blockers: 0.26, moves: 24 };
}

export function generateLevel({ levelNumber, seed = `level-${levelNumber}`, forcedDifficulty, objectiveType, gridSize, blockerDensity }) {
  const profile = difficultyProfile(levelNumber);
  const rows = gridSize?.rows ?? profile.rows;
  const cols = gridSize?.cols ?? profile.cols;
  const difficulty = forcedDifficulty ?? profile.difficulty;
  const density = blockerDensity ?? profile.blockers;
  const rand = createRng(seed);

  const { grid, validMoves } = generatePlayableBoard({ rows, cols, seed, minMoves: 3 });

  const objectives = [
    {
      type: objectiveType ?? objectivePool[Math.floor(rand() * objectivePool.length)],
      target: profile.moves * 120 + Math.floor(rand() * 500)
    }
  ];

  const blockers = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (rand() < density) {
        blockers.push({ row: r, col: c, type: blockerPool[Math.floor(rand() * blockerPool.length)], hp: 1 + Math.floor(rand() * 2) });
      }
    }
  }

  const targetScore = objectives[0].type === "score" ? objectives[0].target : profile.moves * 100;

  const level = {
    levelNumber,
    seed,
    difficulty,
    grid: { rows, cols },
    moves: profile.moves - Math.floor(Math.max(0, levelNumber - 1) / 30),
    objectives,
    candies: grid,
    blockers,
    jellies: blockers.filter((b) => b.type === "jelly").map((b) => ({ row: b.row, col: b.col, layers: b.hp })),
    spawnRules: {
      candyTypes: 6,
      specialRate: Math.min(0.05 + levelNumber * 0.0015, 0.2),
      bombEvery: difficulty === "expert" ? 8 : 12
    },
    starThresholds: {
      one: Math.floor(targetScore * 0.8),
      two: Math.floor(targetScore * 1.2),
      three: Math.floor(targetScore * 1.8)
    },
    simulation: {
      startMoveCount: validMoves.length,
      solvable: validMoves.length >= 3,
      estimatedDifficultyScore: Number((1 + blockers.length / (rows * cols) + (30 - profile.moves) * 0.08).toFixed(2))
    }
  };

  if (!level.simulation.solvable) {
    level.moves += 3;
  }

  return level;
}

export function generateBatch({ startLevel, count, mode = "fixed" }) {
  return Array.from({ length: count }, (_, i) => {
    const levelNumber = startLevel + i;
    const seed = `${mode}-${levelNumber}`;
    return generateLevel({ levelNumber, seed });
  });
}
