export function validateLevelResult(payload) {
  const { score, movesUsed, movesAllowed, elapsedMs, comboMax } = payload;
  if (score < 0 || movesUsed < 0 || elapsedMs < 0) return { valid: false, reason: 'negative_values' };
  if (movesUsed > movesAllowed) return { valid: false, reason: 'moves_exceeded' };
  const maxTheoretical = movesAllowed * 3500 + comboMax * 1200;
  if (score > maxTheoretical) return { valid: false, reason: 'score_spike' };
  if (elapsedMs < 5000 && score > 20000) return { valid: false, reason: 'too_fast' };
  return { valid: true };
}
