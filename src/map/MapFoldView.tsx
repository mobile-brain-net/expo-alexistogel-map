import { Canvas, Line, Rect, Text as SkiaText, matchFont, vec } from '@shopify/react-native-skia';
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
        const color = leg.state === 'ink' ? mapInk.ink : mapInk.faint;
        const strokeWidth = leg.state === 'ink' ? 6 : 3;
        const segments = [];
        for (let p = 1; p < pts.length; p += 1) {
          const a = pts[p - 1];
          const b = pts[p];
          segments.push(
            <Line
              key={`${leg.id}-${p}`}
              p1={vec(a[0] * width, a[1] * height)}
              p2={vec(b[0] * width, b[1] * height)}
              color={color}
              strokeWidth={strokeWidth}
            />,
          );
        }
        return segments;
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
