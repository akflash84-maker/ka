import fs from 'node:fs';
import path from 'node:path';
import { generateBatch } from '../shared/game/levelGenerator.js';

const levels = generateBatch({ startLevel: 1, count: 100, mode: 'handcrafted' }).map((level, idx) => ({
  ...level,
  handcraftedTag: `pattern-${(idx % 25) + 1}`,
  designerNotes: `Hand-tuned lane pressure and blocker cadence variant ${(idx % 10) + 1}`
}));

const outPath = path.join(process.cwd(), 'data', 'handcrafted-levels.json');
fs.writeFileSync(outPath, JSON.stringify(levels, null, 2));
console.log(`Wrote ${levels.length} levels to ${outPath}`);
