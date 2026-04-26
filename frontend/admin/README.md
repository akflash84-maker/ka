# Admin Panel (Next.js + Tailwind + Framer Motion)

This folder defines the production admin modules:

- Level CRUD with drag-paint grid editor.
- Generated level control (difficulty/objective/grid/filter).
- Publish/unpublish and JSON import/export.
- Live telemetry board (DAU, retention, failure hotspots, revenue).
- Economy controls (lives, booster pricing, reward cadence, ads toggles).

## API contracts

- `GET /api/levels`
- `GET /api/levels/:levelNumber`
- `POST /api/levels/generate`
- `POST /api/analytics/level-result`

Integrate with role-based auth middleware and signed audit logs before go-live.
