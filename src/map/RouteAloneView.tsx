import { Canvas, Line, Rect, Text as SkiaText, matchFont, vec } from '@shopify/react-native-skia';
import { Platform, useWindowDimensions } from 'react-native';
import { mapInk } from '../theme/mapInk';
import type { MapLeg } from './mapKinds';
import { pathTitle } from './mapKinds';

export function RouteAloneView({ leg }: { leg: MapLeg | null }) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = Math.round(width * 1.05);
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const titleFont = matchFont({ fontFamily, fontSize: 18, fontWeight: '700' });
  const pts: [number, number][] = [
    [0.15, 0.75],
    [0.4, 0.45],
    [0.65, 0.55],
    [0.85, 0.28],
  ];
  const color = leg?.state === 'ink' ? mapInk.ink : mapInk.faint;
  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={mapInk.field} />
      {pts.slice(1).map((b, i) => {
        const a = pts[i];
        return (
          <Line
            key={i}
            p1={vec(a[0] * width, a[1] * height)}
            p2={vec(b[0] * width, b[1] * height)}
            color={color}
            strokeWidth={8}
          />
        );
      })}
      <SkiaText x={24} y={40} text={leg ? pathTitle(leg.pathName) : 'No path'} color={mapInk.mark} font={titleFont} />
    </Canvas>
  );
}
