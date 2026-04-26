import { Router } from 'express';
import { z } from 'zod';
import { getLevel, getFixedLevels, generateLevelsAdmin } from '../services/levelService.js';
import { validateLevelResult } from '../security/antiCheat.js';

const router = Router();

const resultSchema = z.object({
  levelNumber: z.number().int().positive(),
  score: z.number().int().nonnegative(),
  movesUsed: z.number().int().nonnegative(),
  movesAllowed: z.number().int().positive(),
  elapsedMs: z.number().int().nonnegative(),
  comboMax: z.number().int().nonnegative()
});

router.get('/health', (_req, res) => res.json({ ok: true }));

router.get('/levels', (_req, res) => {
  const levels = getFixedLevels();
  res.json({ total: levels.length, levels });
});

router.get('/levels/:levelNumber', (req, res) => {
  const level = getLevel(Number(req.params.levelNumber));
  if (!level) return res.status(404).json({ error: 'Level not found' });
  res.json(level);
});

router.post('/levels/generate', (req, res) => {
  const { startLevel, count, difficulty, objective } = req.body ?? {};
  const levels = generateLevelsAdmin({ startLevel, count, difficulty, objective });
  res.json({ count: levels.length, levels });
});

router.post('/analytics/level-result', (req, res) => {
  const payload = resultSchema.parse(req.body);
  const verdict = validateLevelResult(payload);
  if (!verdict.valid) return res.status(422).json({ accepted: false, reason: verdict.reason });
  res.json({ accepted: true, rewards: { coins: Math.floor(payload.score / 120) } });
});

export default router;
