import { Canvas, Circle, Path, Rect, Skia, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Platform, useWindowDimensions } from 'react-native';

import { mapColors } from '../theme/mapColors';
import { foldStationsForPath, scaleFoldPoint } from './foldLayout';
import type { MapInkLeg, MapNamedPath } from './mapTypes';

const VIEW_HEIGHT = 480;

type BuiltPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

function routeStroke(points: { x: number; y: number }[]): BuiltPath | null {
  if (points.length < 2) {
    return null;
  }
  const builder = Skia.PathBuilder.Make();
  builder.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    builder.lineTo(points[i].x, points[i].y);
  }
  return builder.build();
}

type Props = {
  namedPaths: readonly MapNamedPath[];
  ink: readonly MapInkLeg[];
};

export function RouteAloneView({ namedPaths, ink }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = VIEW_HEIGHT;
  const left = 28;
  const top = 36;
  const innerW = width - 56;
  const innerH = height - 72;
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const labelFont = matchFont({ fontFamily, fontSize: 13, fontWeight: '700' });

  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={mapColors.field} />
      <Rect x={left} y={top} width={innerW} height={innerH} color={mapColors.paper} />

      {namedPaths.map((path) => {
        const count = ink.filter((row) => row.pathId === path.id).length;
        if (count === 0) {
          return null;
        }
        const pts = foldStationsForPath(path.id)
          .slice(0, count + 1)
          .map((pt) => scaleFoldPoint(pt, left, top, innerW, innerH));
        const stroke = routeStroke(pts);
        const end = pts[pts.length - 1];
        const start = pts[0];
        return (
          <RouteInk
            key={path.id}
            stroke={stroke}
            start={start}
            end={end}
            name={path.name}
            labelFont={labelFont}
          />
        );
      })}
    </Canvas>
  );
}

function RouteInk({
  stroke,
  start,
  end,
  name,
  labelFont,
}: {
  stroke: BuiltPath | null;
  start: { x: number; y: number };
  end: { x: number; y: number };
  name: string;
  labelFont: ReturnType<typeof matchFont>;
}) {
  return (
    <>
      {stroke ? (
        <Path
          path={stroke}
          color={mapColors.ink}
          style="stroke"
          strokeWidth={6}
          strokeJoin="round"
          strokeCap="round"
        />
      ) : null}
      <Circle cx={start.x} cy={start.y} r={6} color={mapColors.mark} />
      <Circle cx={end.x} cy={end.y} r={7} color={mapColors.gold} />
      {labelFont ? (
        <SkiaText x={end.x - 24} y={end.y - 12} text={name} font={labelFont} color={mapColors.mark} />
      ) : null}
    </>
  );
}
