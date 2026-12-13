import { Canvas, Path, Rect, Skia, Text as SkiaText, matchFont } from '@shopify/react-native-skia';
import { Fragment } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { mapColors } from '../theme/mapColors';
import { foldStationsForPath, scaleFoldPoint } from './foldLayout';
import { letterAFold } from './letterAFold';
import type { MapInkLeg, MapNamedPath, MapPathId } from './mapTypes';

const SHEET_HEIGHT = 430;

function strokeFromPoints(points: { x: number; y: number }[]) {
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
  chosenPath: MapPathId;
};

export function FoldSheet({ namedPaths, ink, chosenPath }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = SHEET_HEIGHT;
  const pad = 22;
  const paperLeft = pad;
  const paperTop = 46;
  const paperW = width - pad * 2;
  const paperH = height - 62;
  const fontFamily = Platform.select({ ios: 'Helvetica', default: 'sans-serif' }) ?? 'sans-serif';
  const nameFont = matchFont({ fontFamily, fontSize: 12, fontWeight: '700' });
  const letter = letterAFold(pad + 4, 8, 26);

  return (
    <Canvas style={{ width, height }}>
      <Rect x={0} y={0} width={width} height={height} color={mapColors.field} />
      <Path path={letter} color={mapColors.mark} style="fill" opacity={0.7} />
      <Rect x={paperLeft} y={paperTop} width={paperW} height={paperH} color={mapColors.paper} />
      <Rect
        x={paperLeft}
        y={paperTop + paperH * 0.5 - 1}
        width={paperW}
        height={3}
        color={mapColors.crease}
      />

      {namedPaths.map((path) => {
        const pts = foldStationsForPath(path.id).map((pt) =>
          scaleFoldPoint(pt, paperLeft, paperTop, paperW, paperH),
        );
        const faint = strokeFromPoints(pts);
        const count = ink.filter((row) => row.pathId === path.id).length;
        const inkPts = pts.slice(0, count + 1);
        const chosen = path.id === chosenPath;
        const last = pts[pts.length - 1];
        return (
          <Fragment key={path.id}>
            <Path
              path={faint}
              color={chosen ? 'rgba(255,210,0,0.42)' : mapColors.faint}
              style="stroke"
              strokeWidth={chosen ? 4 : 3}
              strokeJoin="round"
              strokeCap="round"
            />
            {inkPts.length > 1 ? (
              <Path
                path={strokeFromPoints(inkPts)}
                color={mapColors.ink}
                style="stroke"
                strokeWidth={5.5}
                strokeJoin="round"
                strokeCap="round"
              />
            ) : null}
            {nameFont ? (
              <SkiaText
                x={last.x - 36}
                y={Math.max(paperTop + 16, last.y - 8)}
                text={path.name}
                font={nameFont}
                color={chosen ? mapColors.gold : mapColors.faintMark}
              />
            ) : null}
          </Fragment>
        );
      })}
    </Canvas>
  );
}
