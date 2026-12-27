import { useSyncExternalStore } from "react";

export type Viewport = { width: number; height: number };

const serverViewport: Viewport = { width: 1440, height: 900 };
let viewport: Viewport = serverViewport;

function readViewport(): Viewport {
  const { innerWidth: width, innerHeight: height } = window;
  if (width !== viewport.width || height !== viewport.height) viewport = { width, height };
  return viewport;
}

function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

export function useViewport(): Viewport {
  return useSyncExternalStore(subscribeToResize, readViewport, () => serverViewport);
}

export const MOBILE_BREAKPOINT = 768;

export const isMobileViewport = () => window.innerWidth < MOBILE_BREAKPOINT;

function subscribeToMedia(query: string) {
  return (onChange: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  };
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeToReducedMotion = subscribeToMedia(reducedMotionQuery);

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export function usePageHidden(): boolean {
  return useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false,
  );
}

function subscribeToClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });
const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/** Local date and time as "Sun 27 Dec|01:52". Empty on the server. */
export function useClock(): { date: string; time: string } | null {
  const value = useSyncExternalStore(
    subscribeToClock,
    () => {
      const now = new Date();
      return `${dateFormat.format(now).replace(",", "")}|${timeFormat.format(now)}`;
    },
    () => "",
  );
  if (!value) return null;
  const [date, time] = value.split("|");
  return { date, time };
}
