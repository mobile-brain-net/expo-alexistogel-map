export type PathName = 'ridge' | 'creek' | 'market';
export type LegState = 'faint' | 'ink';
export type MapLeg = { id: string; pathName: PathName; label: string; state: LegState };

export const PATH_NAMES: readonly PathName[] = ['ridge', 'creek', 'market'];

export function pathTitle(p: PathName): string {
  if (p === 'ridge') return 'Ridge walk';
  if (p === 'creek') return 'Creek walk';
  return 'Market walk';
}

export function seedLegs(): MapLeg[] {
  return [
    { id: 'ridge-1', pathName: 'ridge', label: 'First ridge leg', state: 'faint' },
    { id: 'creek-1', pathName: 'creek', label: 'First creek leg', state: 'faint' },
    { id: 'market-1', pathName: 'market', label: 'First market leg', state: 'faint' },
  ];
}
