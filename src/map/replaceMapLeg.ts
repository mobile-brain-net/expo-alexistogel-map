import { replaceLastMapLeg } from './mapFoldStore';
import type { MapInkLeg } from './mapTypes';

export function replaceMapLeg(): MapInkLeg | null {
  return replaceLastMapLeg();
}
