import type { MapPathId } from './mapTypes';

export type FoldPoint = { x: number; y: number };

/** Station points for each named path on the fold, in unit space 0..1. */
export function foldStationsForPath(pathId: MapPathId): FoldPoint[] {
  if (pathId === 'quarry') {
    return [
      { x: 0.12, y: 0.78 },
      { x: 0.28, y: 0.62 },
      { x: 0.44, y: 0.5 },
      { x: 0.62, y: 0.36 },
      { x: 0.8, y: 0.22 },
    ];
  }
  if (pathId === 'harbor') {
    return [
      { x: 0.14, y: 0.28 },
      { x: 0.32, y: 0.42 },
      { x: 0.5, y: 0.54 },
      { x: 0.68, y: 0.68 },
      { x: 0.86, y: 0.8 },
    ];
  }
  return [
    { x: 0.18, y: 0.86 },
    { x: 0.36, y: 0.7 },
    { x: 0.5, y: 0.5 },
    { x: 0.62, y: 0.32 },
    { x: 0.78, y: 0.16 },
  ];
}

export function scaleFoldPoint(point: FoldPoint, left: number, top: number, width: number, height: number): FoldPoint {
  return {
    x: left + point.x * width,
    y: top + point.y * height,
  };
}
