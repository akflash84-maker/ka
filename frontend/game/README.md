# Mobile Game Client (Phaser + React shell)

Target screens:

1. Splash
2. Home
3. Level map with infinite path after level 100
4. Game board
5. Win/Lose modal
6. Store and boosters

Core runtime modules to wire:

- `board-engine`: swaps, cascades, special candy resolution, blocker propagation.
- `progress-service`: guest/account sync, cloud save, life regeneration timer.
- `economy-service`: coins, boosters, ads rewards, purchase validation.
- `analytics-service`: level start/finish/fail/moves-left/booster/ad/purchase events.

Performance budget:

- 60 FPS for 8x8 to 10x10 boards on 2019 Android baseline.
- Texture atlas and audio sprite loading with lazy scene hydration.
