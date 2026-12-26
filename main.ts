// NUSANTARA DRIFT: the tide redraws the map every dawn — 12 islands,
// 12 sky isles, 12 ferris wheels, 12 colossi, 12 port towns,
// 240 landmarks, 72 quests, 120 treasures, 144 festival stalls,
// 24 balloons, 36 sky lanterns, festival fireworks, 1 sea serpent
// ----------------------------------------------------------------------------
// Entry program for the make.fun open world bounty. Copies the static game
// (game/index.html + game/src/game.js + bundled Three.js, a dependency-free
// 3D archipelago: walk 12 named islands guarded by 12 named colossi
// (awaken each by interact) and their 12 port towns (72 townfolk with
// swinging arms, 144 festival stalls, 24 rigged hot-air balloons, a
// market caravan on the low-tide road, kites, chickens), 12 floating
// sky isles with waterfalls bobbing over the islands, 12 turning ferris
// wheels beside the port towns, fireworks over the nearest town and
// 36 rising sky lanterns,
// sail 10 vessels between 24 harbors, sight Naga Purba the sea serpent,
// fish for 24 species,
// light 240 landmark beacons, run 72 chained quests for 24 islanders, open
// 120 treasures, pray at 144 tide shrines, loot 48 wrecks, sail 24 regatta
// gates, collect 240 tide shells — while a real tide clock raises and
// drowns the 12 sandbar roads between islands, day turns to night and
// weather rolls in) plus its
// four screenshots into the output directory, then writes dossier.json with
// the vendored buildDossier so the handed-in dossier matches exactly what
// the scorer recomputes.
//
//   node main.ts                          → writes to /output
//   MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('NUSANTARA DRIFT dossier written to ' + join(outDir, 'dossier.json') +
  ' (' + dossier.length + ' bytes)');
