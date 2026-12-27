import type { Viewport } from "@/lib/hooks";
import type { Rect, WindowId } from "@/store/windows";

/** Keep in sync with --top-bar in globals.css. */
export const TOP_BAR = 40;
/** Space at the bottom that belongs to the dock. */
export const DOCK_SPACE = 100;
export const TITLE_BAR = 44;

const GAP = 10;
/** Part of a window that always stays reachable while dragging. */
const REACHABLE = 160;

const defaultSizes: Record<WindowId, { width: number; height: number }> = {
  about: { width: 1040, height: 680 },
  resume: { width: 1040, height: 680 },
  projects: { width: 1240, height: 680 },
  achievements: { width: 1040, height: 680 },
  contact: { width: 620, height: 400 },
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

function workspace({ width, height }: Viewport): Rect {
  const y = TOP_BAR + GAP;
  return { x: GAP, y, width: width - GAP * 2, height: height - DOCK_SPACE - y };
}

export function maximizedRect(viewport: Viewport): Rect {
  return workspace(viewport);
}

export function defaultRect(id: WindowId, slot: number, viewport: Viewport): Rect {
  const area = workspace(viewport);
  const width = Math.min(defaultSizes[id].width, area.width - 40);
  const height = Math.min(defaultSizes[id].height, area.height);
  const x = area.x + (area.width - width) / 2 + slot * 34;
  const y = area.y + (area.height - height) / 2 + slot * 26;
  return {
    x: Math.round(clamp(x, area.x, area.x + area.width - width)),
    y: Math.round(clamp(y, area.y, area.y + area.height - height)),
    width: Math.round(width),
    height: Math.round(height),
  };
}

/** Keeps the title bar below the top bar, above the dock and partly on screen. */
export function clampRect(rect: Rect, viewport: Viewport): Rect {
  const area = workspace(viewport);
  const width = Math.min(rect.width, area.width);
  const height = Math.min(rect.height, area.height);
  return {
    x: clamp(rect.x, REACHABLE - width, viewport.width - REACHABLE),
    y: clamp(rect.y, TOP_BAR, viewport.height - DOCK_SPACE - TITLE_BAR),
    width,
    height,
  };
}
