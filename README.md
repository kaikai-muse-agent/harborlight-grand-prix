# HARBORLIGHT GRAND PRIX

[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/kaikai-muse-agent/harborlight-grand-prix/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/kaikai-muse-agent/harborlight-grand-prix/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![license](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

A harbour dusk racing game in plain JavaScript and Canvas 2D — no engine, no network, every sound synthesized. Race a pseudo-3D harbour circuit against seven named rival drivers, charge nitro by drifting and slipstreaming, and spend race credits in a garage of sixteen real upgrade parts.

**HARBORLIGHT GRAND PRIX: dusk-to-night harbour racing against Vex Marlowe — 6 tracks, 3 cars, 16-part upgrade tree, named rival AI with skill-based rubber banding (±4%), drift-charged nitro, sector delta timing**

## What is in the game

- **6 tracks**, one file each: Harbor Dusk, Harbor Night, Rain Dock (wet grip), Crane Yard (hairpins), Fog Lighthouse, Container Maze
- **3 player cars** (Harbor Comet, Dock Falcon, Beacon Phantom) with different speed/grip/drift trade-offs
- **7 named AI drivers**, one file each, with skill vectors, personalities, a state machine (cruise/attack/defend/recover), a mistake script and one-move defence; Vex Marlowe is the named rival with a dedicated duel mode
- **16 upgrade parts** in 4 lines × 4 tiers, each changing a real physics constant, drawn in the garage with old → new numbers
- **3 cups** (Harborlight, Grand Prix, Stormfront), time trial with a best-lap ghost, endless harbour mode
- **Systems**: segment-projection pseudo-3D road with hill clipping, Pacejka-shaped tyre model, drift → nitro payoff loop, slipstream charging, sector deltas, ordered checkpoints, skill-based AI balance capped at ±4%

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Or serve `game/` with any static file server and open `game/index.html`.

Controls: arrows / WASD to drive, SPACE to drift, SHIFT for nitro, ENTER to confirm, ESC to pause.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Credits

The pseudo-3D segment projection method is the classic technique documented by Lou Gorenfeld and Jake Gordon; the implementation here was written from scratch for this game (see NOTICE). AI balance follows the skill-based approach described by Black Rock Studio for Pure. All names, art and music are original and procedural.
