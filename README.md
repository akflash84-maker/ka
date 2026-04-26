# Premium Original Match-3 Platform

Production-oriented monorepo scaffold for a mobile-first original match-3 game with:

- 100 fixed levels (`data/handcrafted-levels.json`).
- Infinite generated levels from 101+ with deterministic seeds.
- Express backend APIs for level delivery, generator controls, and anti-cheat score validation.
- PostgreSQL schema for users, progress, purchases, analytics, and settings.
- Admin/client integration contracts.

## What is implemented now

### Gameplay and level intelligence
- Deterministic RNG by seed.
- Initial board generation with no immediate matches.
- Minimum 3 valid moves at start.
- Move scanning and match detection.
- Difficulty profile system (easy/medium/hard/expert).
- Level generation by level number, seed, objective, grid size, and blocker density.

### Content pipeline
- Script to build 100 curated baseline levels.
- Level JSON structure includes objectives, blockers, spawn rules, thresholds, and simulation metadata.

### Backend
- `GET /api/levels` fixed set.
- `GET /api/levels/:levelNumber` (fixed 1–100, generated 101+).
- `POST /api/levels/generate` for admin bulk generation.
- `POST /api/analytics/level-result` anti-cheat guard for score submissions.

## Run

```bash
npm install
npm run generate:levels
npm test
npm run start:api
```

## Next production steps

1. Add Next.js apps for player client and admin dashboard with Phaser scene host.
2. Add authentication (guest tokens + email/OAuth) and RBAC middleware for admin APIs.
3. Add live analytics workers (Kafka/SQS optional) and materialized KPI views.
4. Integrate monetization SDKs (rewarded/interstitial + IAP receipt verification).
5. Add load tests and deterministic simulator validation in CI for all levels.
