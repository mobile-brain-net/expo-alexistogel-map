import { Canvas, Path, Rect, Skia, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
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
  const path = Skia.Path.Make();
  path.moveTo(width * 0.15, height * 0.75);
  path.lineTo(width * 0.4, height * 0.45);
  path.lineTo(width * 0.65, height * 0.55);
  path.lineTo(width * 0.85, height * 0.28);
  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={mapInk.field} />
      <Path path={path} color={leg?.state === 'ink' ? mapInk.ink : mapInk.faint} style="stroke" strokeWidth={8} />
      <SkiaText x={24} y={40} text={leg ? pathTitle(leg.pathName) : 'No path'} color={mapInk.mark} font={titleFont} />
    </Canvas>
  );
}
