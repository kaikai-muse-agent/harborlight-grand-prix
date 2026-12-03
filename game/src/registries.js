// Central registries: every track, car, driver and cup the game ships,
// gathered from their one-file-per-unit modules. Screens and modes read
// from here; the title screen's counts come from these lists, so the
// numbers the game advertises are the numbers it contains.

import { harborDusk } from './tracks/harbor-dusk.js';
import { harborNight } from './tracks/harbor-night.js';
import { rainDock } from './tracks/rain-dock.js';
import { craneYard } from './tracks/crane-yard.js';
import { fogLighthouse } from './tracks/fog-lighthouse.js';
import { containerMaze } from './tracks/container-maze.js';
import { harborComet } from './cars/harbor-comet.js';
import { dockFalcon } from './cars/dock-falcon.js';
import { beaconPhantom } from './cars/beacon-phantom.js';
import { vexMarlowe } from './ai/drivers/vex-marlowe.js';
import { odileFenn } from './ai/drivers/odile-fenn.js';
import { bramKessler } from './ai/drivers/bram-kessler.js';
import { sukiTanaka } from './ai/drivers/suki-tanaka.js';
import { miloHargreaves } from './ai/drivers/milo-hargreaves.js';
import { inesDuarte } from './ai/drivers/ines-duarte.js';
import { pavelOstrov } from './ai/drivers/pavel-ostrov.js';
import { harborlightCup } from './cups/harborlight-cup.js';
import { grandprixCup } from './cups/grandprix-cup.js';
import { stormfrontCup } from './cups/stormfront-cup.js';

export const TRACKS = [harborDusk, harborNight, rainDock, craneYard, fogLighthouse, containerMaze];
export const CARS = [harborComet, dockFalcon, beaconPhantom];
export const DRIVERS = [vexMarlowe, odileFenn, bramKessler, sukiTanaka, miloHargreaves, inesDuarte, pavelOstrov];
export const CUPS = [harborlightCup, grandprixCup, stormfrontCup];

export function trackById(id) { return TRACKS.find((t) => t.id === id) ?? TRACKS[0]; }
export function carById(id) { return CARS.find((c) => c.id === id) ?? CARS[0]; }
export function driverById(id) { return DRIVERS.find((d) => d.id === id); }
export function cupById(id) { return CUPS.find((c) => c.id === id) ?? CUPS[0]; }
