import test from 'node:test';
import assert from 'node:assert/strict';
import { findMatches, generatePlayableBoard, getValidMoves } from '../shared/game/match3.js';
import { generateBatch, generateLevel } from '../shared/game/levelGenerator.js';

test('findMatches catches horizontal and vertical', () => {
  const grid = [
    ['red', 'red', 'red', 'blue'],
    ['green', 'blue', 'yellow', 'blue'],
    ['green', 'blue', 'yellow', 'blue'],
    ['green', 'orange', 'yellow', 'purple']
  ];
  const matches = findMatches(grid);
  assert.ok(matches.length >= 6);
});

test('generatePlayableBoard creates board with >=3 moves and no immediate matches', () => {
  const { grid, validMoves } = generatePlayableBoard({ rows: 8, cols: 8, seed: 't-1', minMoves: 3 });
  assert.equal(findMatches(grid).length, 0);
  assert.ok(validMoves.length >= 3);
  assert.equal(getValidMoves(grid).length, validMoves.length);
});

test('level generator deterministic by seed', () => {
  const a = generateLevel({ levelNumber: 122, seed: 'abc' });
  const b = generateLevel({ levelNumber: 122, seed: 'abc' });
  assert.deepEqual(a.candies, b.candies);
  assert.deepEqual(a.blockers, b.blockers);
});

test('batch generation yields requested length and solvable simulations', () => {
  const levels = generateBatch({ startLevel: 101, count: 25, mode: 'generated' });
  assert.equal(levels.length, 25);
  for (const level of levels) {
    assert.equal(level.simulation.solvable, true);
    assert.ok(level.simulation.startMoveCount >= 3);
  }
});
