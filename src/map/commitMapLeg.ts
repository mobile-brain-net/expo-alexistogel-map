import { commitNextMapLeg } from './mapFoldStore';
import type { MapInkLeg, MapPathId } from './mapTypes';

export function commitMapLeg(pathId: MapPathId): MapInkLeg | null {
  return commitNextMapLeg(pathId);
}
