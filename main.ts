// NUSANTARA DRIFT: the tide redraws the map every dawn — 12 islands,
// 48 landmarks, 36 quests, 24 harbors, 6 vessels, 1 living sea
// ----------------------------------------------------------------------------
// Entry program for the make.fun open world bounty. Copies the static game
// (game/index.html + game/src/game.js + bundled Three.js, a dependency-free
// 3D archipelago: walk 12 named islands, sail 6 vessels between 24 harbors,
// light 48 landmark beacons, run 36 chained quests for 24 islanders, collect
// 120 tide shells — while a real tide clock raises and drowns the sandbar
// roads between islands, day turns to night and weather rolls in) plus its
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
