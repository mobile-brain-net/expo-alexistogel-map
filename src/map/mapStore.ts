import AsyncStorage from '@react-native-async-storage/async-storage';
import { seedLegs, type MapLeg, type PathName } from './mapKinds';

const KEY = 'alexistogel-map-v1';
type State = { legs: MapLeg[]; selectedId: string; committedPath: PathName | null };
let state: State = { legs: seedLegs(), selectedId: 'ridge-1', committedPath: null };
const listeners = new Set<() => void>();
function emit() { listeners.forEach((l) => l()); }
async function persist() { await AsyncStorage.setItem(KEY, JSON.stringify(state)); }

export async function hydrateMapFold() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<State>;
    if (Array.isArray(parsed.legs) && parsed.legs.length) state.legs = parsed.legs as MapLeg[];
    if (typeof parsed.selectedId === 'string') state.selectedId = parsed.selectedId;
    if (parsed.committedPath) state.committedPath = parsed.committedPath;
  } catch {}
  emit();
}
export function getMapSnapshot(): State { return state; }
export function subscribeMap(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener); }

export function selectMapLeg(id: string) {
  if (!state.legs.some((l) => l.id === id)) return;
  state = { ...state, selectedId: id };
  void persist(); emit();
}

export function commitMapLeg() {
  const leg = state.legs.find((l) => l.id === state.selectedId);
  if (!leg) return;
  const legs = state.legs.map((l) => {
    if (l.pathName === leg.pathName) return { ...l, state: 'ink' as const };
    return { ...l, state: 'faint' as const };
  });
  state = { ...state, legs, committedPath: leg.pathName };
  void persist(); emit();
}

export function replaceMapLeg() {
  const legs = state.legs.map((l) => ({ ...l, state: 'faint' as const }));
  state = { ...state, legs, committedPath: null };
  void persist(); emit();
}
