import { create } from "zustand";

export const windowIds = ["about", "resume", "projects", "achievements", "contact"] as const;
export type WindowId = (typeof windowIds)[number];

export type Rect = { x: number; y: number; width: number; height: number };

export type WindowState = {
  status: "closed" | "open" | "minimized";
  maximized: boolean;
  /** Set once the visitor moves the window. Null means the default place. */
  rect: Rect | null;
  /** Position in the cascade, so that new windows open slightly offset. */
  slot: number;
};

type WindowsStore = {
  windows: Record<WindowId, WindowState>;
  /** Stacking order, front window last. */
  order: WindowId[];
  /** The window that should take keyboard focus. The count changes with every request. */
  focusRequest: { id: WindowId | null; count: number };
  open: (id: WindowId, options?: { exclusive?: boolean }) => void;
  close: (id: WindowId) => void;
  minimize: (id: WindowId) => void;
  toggleMaximize: (id: WindowId) => void;
  bringToFront: (id: WindowId) => void;
  setRect: (id: WindowId, rect: Rect) => void;
  resetLayout: () => void;
};

const closed: WindowState = { status: "closed", maximized: false, rect: null, slot: 0 };

const allClosed = (): Record<WindowId, WindowState> => ({
  about: closed,
  resume: closed,
  projects: closed,
  achievements: closed,
  contact: closed,
});

const toFront = (order: WindowId[], id: WindowId) => [...order.filter((item) => item !== id), id];

function firstFreeSlot(windows: Record<WindowId, WindowState>): number {
  const used = new Set(windowIds.filter((id) => windows[id].status !== "closed").map((id) => windows[id].slot));
  let slot = 0;
  while (used.has(slot)) slot += 1;
  return slot;
}

export const useWindows = create<WindowsStore>((set) => ({
  windows: allClosed(),
  order: [],
  focusRequest: { id: null, count: 0 },

  open: (id, options) =>
    set((state) => {
      const windows = options?.exclusive
        ? { ...allClosed(), [id]: state.windows[id] }
        : { ...state.windows };
      const current = windows[id];
      windows[id] =
        current.status === "closed"
          ? { ...closed, status: "open", slot: firstFreeSlot(windows) }
          : { ...current, status: "open" };
      const order = options?.exclusive ? [id] : toFront(state.order, id);
      return { windows, order, focusRequest: { id, count: state.focusRequest.count + 1 } };
    }),

  close: (id) =>
    set((state) => ({
      windows: { ...state.windows, [id]: closed },
      order: state.order.filter((item) => item !== id),
    })),

  minimize: (id) =>
    set((state) => ({
      windows: { ...state.windows, [id]: { ...state.windows[id], status: "minimized" } },
      order: [id, ...state.order.filter((item) => item !== id)],
    })),

  toggleMaximize: (id) =>
    set((state) => ({
      windows: { ...state.windows, [id]: { ...state.windows[id], maximized: !state.windows[id].maximized } },
      order: toFront(state.order, id),
    })),

  bringToFront: (id) =>
    set((state) => (state.order.at(-1) === id ? state : { order: toFront(state.order, id) })),

  setRect: (id, rect) =>
    set((state) => ({ windows: { ...state.windows, [id]: { ...state.windows[id], rect } } })),

  resetLayout: () =>
    set((state) => {
      const windows = { ...state.windows };
      let slot = 0;
      for (const id of state.order) {
        windows[id] = { ...windows[id], rect: null, maximized: false, slot };
        slot += 1;
      }
      return { windows };
    }),
}));

/** The front window that is actually visible, or null. */
export function selectFrontWindow(state: WindowsStore): WindowId | null {
  const front = state.order.at(-1);
  return front && state.windows[front].status === "open" ? front : null;
}

export function selectAnyMaximized(state: WindowsStore): boolean {
  return windowIds.some((id) => state.windows[id].status === "open" && state.windows[id].maximized);
}
