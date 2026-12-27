"use client";

import { AnimatePresence } from "motion/react";
import { useEffect } from "react";
import { preloadPortrait } from "@/components/windows/portrait";
import { isMobileViewport, MOBILE_BREAKPOINT, useViewport } from "@/lib/hooks";
import { useScene } from "@/store/scene";
import { selectFrontWindow, useWindows, windowIds } from "@/store/windows";
import { apps, getDockIcon, isWindowId } from "./apps";
import { Sheet } from "./Sheet";
import { DesktopWindow } from "./Window";

/** Opens the About window after the loader on desktop screens. */
export const OPEN_ABOUT_ON_LOAD = true;

const windowFromHash = () => {
  const id = window.location.hash.slice(1);
  return isWindowId(id) ? id : null;
};

/** Opens the first window and keeps the address bar in step with the front window. */
function useDeepLinks() {
  const phase = useScene((state) => state.phase);

  useEffect(() => {
    if (phase !== "ready") return;
    const { open } = useWindows.getState();

    const requested = windowFromHash();
    if (requested) open(requested, { exclusive: isMobileViewport() });
    else if (OPEN_ABOUT_ON_LOAD && !isMobileViewport()) open("about");

    const onHashChange = () => {
      const id = windowFromHash();
      if (id) open(id, { exclusive: isMobileViewport() });
    };
    window.addEventListener("hashchange", onHashChange);

    const unsubscribe = useWindows.subscribe((state) => {
      const front = selectFrontWindow(state);
      const hash = front ? `#${front}` : "";
      if (window.location.hash !== hash) {
        window.history.replaceState(window.history.state, "", hash || window.location.pathname);
      }
    });
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      unsubscribe();
    };
  }, [phase]);
}

/** Loads the first window behind the loader, so that it opens complete. */
function usePreloadFirstWindow() {
  useEffect(() => {
    const first = windowFromHash() ?? "about";
    apps[first].preload();
    if (first === "about") preloadPortrait();
  }, []);
}

function useEscapeToClose() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const front = selectFrontWindow(useWindows.getState());
      if (!front) return;
      const active = document.activeElement;
      const insideFront = active?.closest(`[data-window="${front}"]`);
      if (!insideFront && active !== document.body) return;
      useWindows.getState().close(front);
      getDockIcon(front)?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);
}

export function WindowManager() {
  const viewport = useViewport();
  const windows = useWindows((state) => state.windows);
  const order = useWindows((state) => state.order);
  const front = useWindows(selectFrontWindow);
  usePreloadFirstWindow();
  useDeepLinks();
  useEscapeToClose();

  if (viewport.width < MOBILE_BREAKPOINT) {
    return <AnimatePresence>{front && <Sheet key={front} id={front} />}</AnimatePresence>;
  }

  return (
    <AnimatePresence>
      {windowIds
        .filter((id) => windows[id].status !== "closed")
        .map((id) => (
          <DesktopWindow key={id} id={id} viewport={viewport} stack={order.indexOf(id)} isFront={front === id} />
        ))}
    </AnimatePresence>
  );
}
