import { create } from "zustand";

type SceneStore = {
  /** "loading" while the loader covers the page, "ready" once the desktop is shown. */
  phase: "loading" | "ready";
  videoReady: boolean;
  pausedByVisitor: boolean;
  setReady: () => void;
  setVideoReady: () => void;
  togglePaused: () => void;
};

export const useScene = create<SceneStore>((set) => ({
  phase: "loading",
  videoReady: false,
  pausedByVisitor: false,
  setReady: () => set({ phase: "ready" }),
  setVideoReady: () => set({ videoReady: true }),
  togglePaused: () => set((state) => ({ pausedByVisitor: !state.pausedByVisitor })),
}));
