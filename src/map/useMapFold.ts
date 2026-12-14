import { useSyncExternalStore } from 'react';
import { getMapSnapshot, subscribeMap } from './mapStore';
export function useMapFold() { return useSyncExternalStore(subscribeMap, getMapSnapshot, getMapSnapshot); }
