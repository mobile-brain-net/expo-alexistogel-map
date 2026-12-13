import { useSyncExternalStore } from 'react';

import { getMapFoldSnapshot, nextFaintLegName, subscribeMapFold, walkLegsByPathName } from './mapFoldStore';
import type { MapInkLeg, MapNamedPath, MapPathId } from './mapTypes';

export function useMapFold(): {
  ready: boolean;
  namedPaths: readonly MapNamedPath[];
  ink: readonly MapInkLeg[];
  walkByPath: ReturnType<typeof walkLegsByPathName>;
  nextLegOn: (pathId: MapPathId) => string | null;
} {
  const snapshot = useSyncExternalStore(subscribeMapFold, getMapFoldSnapshot, getMapFoldSnapshot);
  return {
    ready: snapshot.ready,
    namedPaths: snapshot.fold.namedPaths,
    ink: snapshot.fold.ink,
    walkByPath: walkLegsByPathName(snapshot.fold),
    nextLegOn: nextFaintLegName,
  };
}
