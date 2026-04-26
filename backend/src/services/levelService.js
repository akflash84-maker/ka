import fs from 'node:fs';
import path from 'node:path';
import { generateBatch, generateLevel } from '../../../shared/game/levelGenerator.js';

const handcraftedPath = path.join(process.cwd(), 'data', 'handcrafted-levels.json');

export function getFixedLevels() {
  if (!fs.existsSync(handcraftedPath)) return [];
  return JSON.parse(fs.readFileSync(handcraftedPath, 'utf8'));
}

export function getLevel(levelNumber) {
  const fixed = getFixedLevels();
  if (levelNumber <= 100) return fixed.find((l) => l.levelNumber === levelNumber);
  return generateLevel({ levelNumber, seed: `infinite-${levelNumber}` });
}

export function generateLevelsAdmin({ startLevel = 101, count = 10, difficulty, objective }) {
  return generateBatch({ startLevel, count, mode: 'generated' }).map((level) => ({
    ...level,
    difficulty: difficulty ?? level.difficulty,
    objectives: objective ? [{ ...level.objectives[0], type: objective }] : level.objectives
  }));
}
