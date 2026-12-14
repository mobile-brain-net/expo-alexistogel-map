import { Canvas, Path, Rect, Skia, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Platform, useWindowDimensions } from 'react-native';
import { mapInk } from '../theme/mapInk';
import type { MapLeg } from './mapKinds';
import { pathTitle } from './mapKinds';

const ROUTES: [number, number][][] = [
  [[0.15, 0.75], [0.35, 0.45], [0.55, 0.55], [0.8, 0.25]],
  [[0.2, 0.8], [0.4, 0.65], [0.6, 0.7], [0.85, 0.5]],
  [[0.1, 0.55], [0.35, 0.35], [0.6, 0.3], [0.85, 0.2]],
];

export function MapFoldView({ legs }: { legs: readonly MapLeg[] }) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = Math.round(width * 0.85);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const titleFont = matchFont({ fontFamily, fontSize: 14, fontWeight: '700' });
  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={mapInk.paper} />
      {legs.map((leg, i) => {
        const pts = ROUTES[i] ?? ROUTES[0];
        const path = Skia.Path.Make();
        path.moveTo(pts[0][0] * width, pts[0][1] * height);
        for (let p = 1; p < pts.length; p += 1) {
          path.lineTo(pts[p][0] * width, pts[p][1] * height);
        }
        const color = leg.state === 'ink' ? mapInk.ink : mapInk.faint;
        return <Path key={leg.id} path={path} color={color} style="stroke" strokeWidth={leg.state === 'ink' ? 6 : 3} />;
      })}
      <SkiaText
        x={20}
        y={32}
        text={legs.filter((l) => l.state === 'ink').map((l) => pathTitle(l.pathName)).join(' · ') || 'All paths faint'}
        color={mapInk.mark}
        font={titleFont}
      />
    </Canvas>
  );
}
