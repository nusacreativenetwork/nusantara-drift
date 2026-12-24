# NUSANTARA DRIFT: the tide redraws the map every dawn — 12 islands, 60 landmarks, 48 quests, 60 treasures, 120 shells, 8 vessels, 1 living sea

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/nusacreativenetwork/nusantara-drift/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/nusacreativenetwork/nusantara-drift/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**The tide redraws the map every dawn.** You are the tide courier of a
living Indonesian archipelago. The sea rises and falls on a real tide clock:
at **low tide**, ten golden sandbar roads rise between islands and you walk
them under their lantern posts; at **high tide** they drown, and only a hull
will do. A banner announces every turn — **LOW TIDE — ROAD OPEN** /
**HIGH TIDE — SAIL** — and the map, the quest routes and your plan all have
to read the tide. Every number below is really in the game.

## The numbers, up front

| Content | Count | What it is |
|---|---:|---|
| Named islands | **12** | Pulau Emas (golden obelisk), Api (live volcano), Karang, Kabut, Rempah, Danau, Pasir, Bambu, Batu, Bintang, Ombak, Senja — each with its own biome palette, village, market stalls and biome props (bamboo groves, cacti, star crystals, coral, pines, spice sacks, lava cracks) |
| Landmarks | **60** | 5 per island: lighthouses, temple gates, dragon statues, giant banyans, stone circles, windmills, waterfalls, coral arches, sky bridges, observatories, hot springs, volcano shrines. Light one and its gold beam turns green |
| Quests | **48** | Chained deliveries, beacon-lightings, shell/pearl gathering and bell-ringing for **24 named islanders** (harbor keepers, spice traders, tide readers, pearl divers…), always against the turning tide |
| Treasures | **60** | Buried chests, 5 per island, sparkling until opened |
| Tide shrines | **72** | Named shrines (Shrine of First Light, of the Drowned Bell…), 6 per island; pray once for XP |
| Shipwrecks | **24** | Named wrecks (Wreck of the Sinar Pagi, Kapal Hantu…) with torn sails in the shallows; loot each once |
| Tide shells | **120** | Glowing collectibles along every shore |
| Harbors | **24** | 2 per island, with piers, flags, lantern strings, crates and spice sacks |
| Vessels | **8** | Perahu Layar, Jukung Cepat, Pinisi Kecil, Katamaran, Kapal Rempah, Sandeq Balap, Perahu Emas and the fastest, the dragon-prowed red-sailed Naga Laut — each with wake, roll and pitch |
| Sandbar roads | **10** | Named tide roads that exist only at low tide; sail over them at high tide. The map shows which roads are true right now |
| Regatta gates | **12** | Gold rings on the sailing lanes; sail through for coin, clear all 12 for the champion bonus |
| Wildlife | **18 dolphins, 36 seabirds** | Dolphins leap in pods at the harbor mouths; birds circle every island |
| Weathers | **5** | Clear, golden breeze, rain squall, sea mist, storm — with real rain, fog and a day–night cycle with dawn/dusk grading, sun disc and stars |

Plus: coins, XP and levels, island discovery (12/12), a live minimap, a
dense labelled big map (M) with treasures/gates/tide routes, compass, quest
tracker with gold route beam, quest log with full collection counts (Q),
step-by-step guide chip, autosave + Continue, procedural gamelan music and
sound effects, foam-ring shores, instanced grass/flowers/rocks, market
stalls, sparkle bursts and a pooled vessel wake.

## Controls

- **Walk**: WASD / arrows / touch joystick (screen-relative: push up to run
  away from the camera, left/right match the screen), SHIFT sprint, SPACE jump
- **Look**: drag mouse / finger; camera auto-aligns behind your run
- **Interact**: E / ACT button — talk, board a vessel, step ashore
- **Sail**: W/S thrust, A/D or joystick steer; speed FOV kick, wake, shallows warning
- **Map** M · **Quest log** Q · graphics HD / Balanced / Eco on the title screen

## Run it

```sh
node serve.ts          # → http://localhost:8080
```

Or open `game/index.html` in a desktop browser. No network, no build step:
Three.js is bundled under `game/lib/`, the whole game is `game/src/game.js`.

## Architecture

`DATA` (islands, 60 landmarks, 24 harbors, 24 NPCs, 48 quests, 8 vessels,
10 sandbars, 60 treasures, 72 shrines, 24 wrecks, 12 regatta gates) →
`WORLD BUILD` (heightfield terrain with vertex colours, villages, market
stalls, biome props, instanced flora, foam rings, landmark/shrine/wreck/gate
meshes, dolphins, seabirds) → `SIM` (player, sailing + wake, NPC wander,
tide clock + banner, weather, day–night, quest state machine, collections)
→ `RENDER/HUD` (minimap, big map, compass, guide chip, dialog, title).
Tuning lives in one `TUNING` table; the tide level feeds movement, sailing
depth checks, the map, the banner and the HUD from a single source.
Particles and wake are pooled (no per-frame allocation); flora is GPU
instanced, so the world stays light on a phone.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
