import type { CSSProperties } from "react";
import { PixelLayer } from "./PixelSprite";
import { bonsaiPot, bonsaiTree, house, houseLight, lantern, lanternGlow, leaf, type Sprite } from "./sprites";

const iconClass = "size-[72px] overflow-visible sm:size-24";
const svgProps = { viewBox: "0 0 24 24", shapeRendering: "crispEdges", className: iconClass } as const;

/** Splits the lit house windows into four groups: upper left, upper right, lower left, lower right. */
const houseWindows: Sprite[] = [
  [0, 12, 0, 12],
  [12, 24, 12, 24],
  [12, 24, 0, 12],
  [0, 12, 12, 24],
].map(([top, bottom, left, right]) =>
  houseLight.map((row, y) =>
    [...row].map((pixel, x) => (y >= top && y < bottom && x >= left && x < right ? pixel : ".")).join(""),
  ),
);

export function LeafIcon() {
  return (
    <svg {...svgProps}>
      <PixelLayer sprite={leaf} className="pixel-spin" />
    </svg>
  );
}

export function BonsaiIcon() {
  return (
    <svg {...svgProps}>
      <PixelLayer sprite={bonsaiTree} className="pixel-sway" />
      <PixelLayer sprite={bonsaiPot} />
    </svg>
  );
}

export function LanternIcon() {
  return (
    <svg {...svgProps}>
      <PixelLayer sprite={lantern} />
      <PixelLayer sprite={lanternGlow} className="pixel-flicker" />
    </svg>
  );
}

export function HouseIcon() {
  return (
    <svg {...svgProps}>
      <PixelLayer sprite={house} />
      {houseWindows.map((sprite, index) => (
        <g key={index} style={{ "--w": index } as CSSProperties}>
          <PixelLayer sprite={sprite} className="pixel-window" />
        </g>
      ))}
    </svg>
  );
}
