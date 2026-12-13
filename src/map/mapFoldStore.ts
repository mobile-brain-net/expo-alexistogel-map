import AsyncStorage from '@react-native-async-storage/async-storage';

import type { MapFoldState, MapInkLeg, MapNamedPath, MapPathId } from './mapTypes';

const STORAGE_KEY = 'alexistogel.map.fold.v1';

type MapSnapshot = {
  ready: boolean;
  fold: MapFoldState;
};

type Listener = () => void;

function seedNamedPaths(): MapNamedPath[] {
  return [
    {
      id: 'quarry',
      name: 'Quarry crease',
      legs: ['mill stone', 'dry wall', 'lime kiln', 'spoil heap'],
    },
    {
      id: 'harbor',
      name: 'Harbor stitch',
      legs: ['jetty', 'salt house', 'lantern', 'slip'],
    },
    {
      id: 'ridge',
      name: 'Ridge fold',
      legs: ['wind gap', 'cairn', 'saddle', 'outcrop'],
    },
  ];
}

function seedFold(): MapFoldState {
  return {
    namedPaths: seedNamedPaths(),
    ink: [],
  };
}

let fold: MapFoldState = seedFold();
let ready = false;
let snapshot: MapSnapshot = { ready, fold };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commitFold(next: MapFoldState, isReady: boolean) {
  fold = next;
  ready = isReady;
  snapshot = { ready, fold };
  listeners.forEach((listener) => listener());
}

function persistFold() {
  const payload = JSON.stringify(fold);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeInkId(): string {
  return `ink-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function namedPathById(paths: readonly MapNamedPath[], id: MapPathId): MapNamedPath | null {
  return paths.find((row) => row.id === id) ?? null;
}

function inkAlongForPath(ink: readonly MapInkLeg[], pathId: MapPathId): number {
  let count = 0;
  for (const row of ink) {
    if (row.pathId === pathId) {
      count += 1;
    }
  }
  return count;
}

function normalizeFold(value: unknown): MapFoldState {
  const seeded = seedFold();
  if (!value || typeof value !== 'object') {
    return seeded;
  }
  const raw = value as Partial<MapFoldState>;
  const namedPaths = seeded.namedPaths;
  const ink: MapInkLeg[] = [];
  if (Array.isArray(raw.ink)) {
    for (const entry of raw.ink) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }
      const row = entry as Partial<MapInkLeg>;
      if (
        typeof row.id !== 'string' ||
        (row.pathId !== 'quarry' && row.pathId !== 'harbor' && row.pathId !== 'ridge') ||
        typeof row.pathName !== 'string' ||
        typeof row.legName !== 'string' ||
        typeof row.along !== 'number' ||
        typeof row.at !== 'string'
      ) {
        continue;
      }
      const path = namedPathById(namedPaths, row.pathId);
      if (!path || !path.legs.includes(row.legName)) {
        continue;
      }
      ink.push({
        id: row.id,
        pathId: row.pathId,
        pathName: path.name,
        legName: row.legName,
        along: row.along,
        at: row.at,
      });
    }
  }
  return { namedPaths, ink };
}

export function subscribeMapFold(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getMapFoldSnapshot(): MapSnapshot {
  return snapshot;
}

export function hydrateMapFold(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadMapFold();
  }
  return hydratePromise;
}

async function loadMapFold(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commitFold(seedFold(), true);
      persistFold();
      return;
    }
    commitFold(normalizeFold(JSON.parse(raw) as unknown), true);
  } catch {
    commitFold(seedFold(), true);
  }
}

export function nextFaintLegName(pathId: MapPathId): string | null {
  const path = namedPathById(fold.namedPaths, pathId);
  if (!path) {
    return null;
  }
  const along = inkAlongForPath(fold.ink, pathId);
  return path.legs[along] ?? null;
}

/** Commit the next faint leg on a named path. That segment goes to ink. */
export function commitNextMapLeg(pathId: MapPathId): MapInkLeg | null {
  const path = namedPathById(fold.namedPaths, pathId);
  if (!path) {
    return null;
  }
  const along = inkAlongForPath(fold.ink, pathId);
  const legName = path.legs[along];
  if (!legName) {
    return null;
  }
  const step: MapInkLeg = {
    id: makeInkId(),
    pathId,
    pathName: path.name,
    legName,
    along,
    at: new Date().toISOString(),
  };
  commitFold({ ...fold, ink: [...fold.ink, step] }, ready);
  persistFold();
  return step;
}

/** Replace the last committed leg. That path’s last inked segment returns to faint. */
export function replaceLastMapLeg(): MapInkLeg | null {
  if (fold.ink.length === 0) {
    return null;
  }
  const last = fold.ink[fold.ink.length - 1];
  commitFold({ ...fold, ink: fold.ink.slice(0, -1) }, ready);
  persistFold();
  return last;
}

export function resetMapFold(): void {
  commitFold(seedFold(), ready);
  persistFold();
}

export function walkLegsByPathName(foldState: MapFoldState): {
  pathName: string;
  pathId: MapPathId;
  legs: readonly MapInkLeg[];
}[] {
  return foldState.namedPaths.map((path) => ({
    pathName: path.name,
    pathId: path.id,
    legs: foldState.ink.filter((row) => row.pathId === path.id),
  }));
}
