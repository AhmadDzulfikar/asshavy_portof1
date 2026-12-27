import { palette, type Sprite } from "./sprites";

type PixelSpriteProps = {
  sprite: Sprite;
  className?: string;
};

const cache = new WeakMap<Sprite, { fill: string; d: string }[]>();

/** Joins neighbouring pixels of one color into runs and returns one path per color. */
function toPaths(sprite: Sprite) {
  const cached = cache.get(sprite);
  if (cached) return cached;
  const paths = new Map<string, string>();
  sprite.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const key = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === key) end += 1;
      if (key !== ".") paths.set(key, `${paths.get(key) ?? ""}M${x} ${y}h${end - x}v1h-${end - x}z`);
      x = end;
    }
  });
  const result = [...paths].map(([key, d]) => ({ fill: palette[key as keyof typeof palette], d }));
  cache.set(sprite, result);
  return result;
}

/** A layer of pixel art, meant to be placed inside an svg with a matching viewBox. */
export function PixelLayer({ sprite, className }: PixelSpriteProps) {
  return (
    <g className={className}>
      {toPaths(sprite).map(({ fill, d }) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </g>
  );
}

export function PixelSprite({ sprite, className }: PixelSpriteProps) {
  return (
    <svg viewBox={`0 0 ${sprite[0].length} ${sprite.length}`} shapeRendering="crispEdges" className={className} aria-hidden="true">
      <PixelLayer sprite={sprite} />
    </svg>
  );
}
