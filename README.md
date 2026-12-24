# NUSANTARA DRIFT: the tide redraws the map every dawn — 12 islands, 48 landmarks, 36 quests, 24 harbors, 6 vessels, 1 living sea

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/nusacreativenetwork/nusantara-drift/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/nusacreativenetwork/nusantara-drift/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**The tide redraws the map every dawn.** You are the tide courier of a
living Indonesian archipelago. The sea rises and falls on a real tide clock:
at **low tide**, golden sandbar roads rise between islands and you can walk
them; at **high tide** they drown, and only a hull will do. The map, the
quest routes and your plan all have to read the tide.

## The numbers, up front

- **12 named islands** — Pulau Emas (golden obelisk), Pulau Api (live
  volcano), Pulau Karang, Pulau Kabut, Pulau Rempah, Pulau Danau, Pulau
  Pasir, Pulau Bambu, Pulau Batu, Pulau Bintang, Pulau Ombak, Pulau Senja —
  each with its own biome palette, village, palms and shoreline.
- **48 landmarks** (4 per island): lighthouses, temple gates, dragon statues,
  giant banyans, stone circles, windmills, waterfalls, coral arches, sky
  bridges, observatories, hot springs and volcano shrines. Light each beacon
  and its gold beam turns green and guides you home.
- **36 chained quests** for **24 named islanders** (harbor keepers, spice
  traders, tide readers, pearl divers…): deliver sealed parcels, light
  beacons, gather tide shells and pearls, ring harbor bells — always against
  the turning tide.
- **24 harbors** (2 per island) with piers, flags and lamps, and **6 vessels**
  to board and sail: Perahu Layar, Jukung Cepat, Pinisi Kecil, Katamaran,
  Kapal Rempah and the fastest, the red-sailed Naga Laut.
- **10 named sandbar roads** that exist only at low tide; sail over them at
  high tide. The big map (M) shows which roads are true right now.
- **120 glowing tide shells** to collect, coins, XP and levels, island
  discovery (12/12), a live minimap, compass, quest tracker with gold route
  beam, quest log (Q), autosave + Continue.
- **A living world**: full day–night cycle with dawn/dusk colour grading,
  five weathers (clear, golden breeze, rain squall, sea mist, storm) with
  real rain and fog, wandering NPCs with walk cycles, swaying palms, drifting
  clouds, volcano smoke, procedural gamelan music and sound effects.
- **Controls**: WASD/arrows walk, drag mouse to look, SHIFT sprint, SPACE
  jump, E talk / board / step ashore, M map, Q quest log. Touch joystick +
  ACT/JUMP buttons on phones. Graphics setting HD / Balanced / Eco.

## Run it

```sh
node serve.ts          # → http://localhost:8080
```

Or open `game/index.html` in a desktop browser. No network, no build step:
Three.js is bundled under `game/lib/`, the whole game is `game/src/game.js`.

## Architecture

`DATA` (islands, landmarks, harbors, NPCs, quests, vessels, sandbars) →
`WORLD BUILD` (heightfield terrain with vertex colours, villages, landmark
meshes, harbors) → `SIM` (player, sailing, NPC wander, tide clock, weather,
day–night, quest state machine) → `RENDER/HUD` (minimap, big map, compass,
dialog, title). Tuning lives in one `TUNING` table; the tide level feeds
movement, sailing depth checks, the map and the HUD from a single source.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
