export type MapPathId = 'quarry' | 'harbor' | 'ridge';

export type MapNamedPath = {
  id: MapPathId;
  name: string;
  /** Named legs already drawn faint on the fold, in walk order along that path. */
  legs: readonly string[];
};

export type MapInkLeg = {
  id: string;
  pathId: MapPathId;
  pathName: string;
  legName: string;
  /** Index of this leg on its named path (0 is the first segment). */
  along: number;
  at: string;
};

export type MapFoldState = {
  namedPaths: readonly MapNamedPath[];
  /** Committed legs, oldest first. Replace pops the last. */
  ink: readonly MapInkLeg[];
};
