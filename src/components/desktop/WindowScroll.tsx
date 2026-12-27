"use client";

import { createContext, useContext, useEffect, useRef, type ReactNode, type RefObject } from "react";

const ScrollContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/** The scrolling element of the current window. */
export function useWindowScroll(): RefObject<HTMLDivElement | null> {
  const scroller = useContext(ScrollContext);
  if (!scroller) throw new Error("useWindowScroll must be used inside a window");
  return scroller;
}

type WindowScrollProps = {
  labelledBy: string;
  /** Focus moves here whenever this number changes. Null while another window has the request. */
  focusRequest: number | null;
  children: ReactNode;
};

/** Window body. Only this part scrolls, and it takes focus so the arrow keys work right away. */
export function WindowScroll({ labelledBy, focusRequest, children }: WindowScrollProps) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusRequest !== null) scroller.current?.focus({ preventScroll: true });
  }, [focusRequest]);

  return (
    <ScrollContext value={scroller}>
      <div
        ref={scroller}
        role="region"
        aria-labelledby={labelledBy}
        tabIndex={0}
        className="window-scroll @container relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain"
      >
        {children}
      </div>
    </ScrollContext>
  );
}
