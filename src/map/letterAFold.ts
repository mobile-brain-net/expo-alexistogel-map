import { Skia } from '@shopify/react-native-skia';

type BuiltPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

export function letterAFold(x: number, y: number, size: number): BuiltPath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  const builder = Skia.PathBuilder.Make();
  builder.moveTo(sx(50), sy(6));
  builder.lineTo(sx(90), sy(94));
  builder.lineTo(sx(74), sy(94));
  builder.lineTo(sx(66), sy(74));
  builder.lineTo(sx(34), sy(74));
  builder.lineTo(sx(26), sy(94));
  builder.lineTo(sx(10), sy(94));
  builder.close();
  builder.moveTo(sx(50), sy(30));
  builder.lineTo(sx(58), sy(58));
  builder.lineTo(sx(42), sy(58));
  builder.close();
  return builder.build();
}
