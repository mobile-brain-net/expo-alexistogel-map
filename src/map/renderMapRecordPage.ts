import { mapColors } from '../theme/mapColors';
import type { MapInkLeg, MapNamedPath } from './mapTypes';

function escapeMapPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderMapRecordPage(input: {
  namedPaths: readonly MapNamedPath[];
  ink: readonly MapInkLeg[];
  walkByPath: readonly {
    pathName: string;
    legs: readonly MapInkLeg[];
  }[];
}): string {
  const walkLines = input.walkByPath
    .map((group) => {
      const legs =
        group.legs.length === 0
          ? '<em>Still faint. No leg committed.</em>'
          : group.legs
              .map((row) => `<li><span>${escapeMapPage(row.legName)}</span></li>`)
              .join('');
      return `<section><h2>${escapeMapPage(group.pathName)}</h2><ul>${legs}</ul></section>`;
    })
    .join('');

  const last = input.ink[input.ink.length - 1];
  const lead = last
    ? `Last ink: ${last.pathName} · ${last.legName}.`
    : 'The fold is still faint. Commit a leg to ink.';

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${mapColors.field}; color: ${mapColors.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${mapColors.gold}; font-size: 16px; line-height: 1.4; margin: 0 0 18px; }
  h2 { font-size: 15px; color: ${mapColors.gold}; margin: 18px 0 6px; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 8px 0; border-top: 1px solid rgba(255,210,0,0.28); font-size: 17px; }
  em { font-style: normal; color: rgba(255,255,255,0.55); font-size: 14px; }
</style>
</head>
<body>
  <h1>Map record</h1>
  <p class="lead">${escapeMapPage(lead)}</p>
  ${walkLines}
</body>
</html>`;
}
