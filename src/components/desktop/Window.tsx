"use client";

import { Maximize2, Minimize2, Minus, X } from "lucide-react";
import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useLayoutEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { usePrefersReducedMotion, type Viewport } from "@/lib/hooks";
import { useWindows, type Rect, type WindowId } from "@/store/windows";
import { apps, getDockIcon } from "./apps";
import { clampRect, defaultRect, maximizedRect } from "./geometry";
import { WindowScroll } from "./WindowScroll";

const EASE = [0.22, 0.8, 0.24, 1] as const;

type WindowProps = {
  id: WindowId;
  viewport: Viewport;
  stack: number;
  isFront: boolean;
};

type ControlProps = {
  label: string;
  color: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

function Control({ label, color, active, onClick, children }: ControlProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="group/control flex size-6 items-center justify-center rounded-full"
    >
      <span
        className={`flex size-[13px] items-center justify-center rounded-full text-ink transition-colors ${active ? color : `bg-[#4a352c] ${color.replace("bg-", "group-hover/controls:bg-")}`}`}
      >
        <span className="opacity-0 group-hover/controls:opacity-100 group-focus-visible/control:opacity-100">{children}</span>
      </span>
    </button>
  );
}

export function DesktopWindow({ id, viewport, stack, isFront }: WindowProps) {
  const { title, Content } = apps[id];
  const { status, maximized, rect: moved, slot } = useWindows((state) => state.windows[id]);
  const focusRequest = useWindows((state) => (state.focusRequest.id === id ? state.focusRequest.count : null));
  const { close, minimize, toggleMaximize, bringToFront, setRect } = useWindows.getState();
  const reducedMotion = usePrefersReducedMotion();

  const rect: Rect = maximized
    ? maximizedRect(viewport)
    : clampRect(moved ?? defaultRect(id, slot, viewport), viewport);

  const x = useMotionValue(rect.x);
  const y = useMotionValue(rect.y);
  const width = useMotionValue(rect.width);
  const height = useMotionValue(rect.height);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const titleId = `window-title-${id}`;

  // Follow layout changes: maximize, restore, reset and browser resizes.
  useEffect(() => {
    if (dragging.current) return;
    const options = { duration: reducedMotion ? 0 : 0.24, ease: EASE };
    const controls = [
      animate(x, rect.x, options),
      animate(y, rect.y, options),
      animate(width, rect.width, options),
      animate(height, rect.height, options),
    ];
    return () => controls.forEach((control) => control.stop());
  }, [x, y, width, height, rect.x, rect.y, rect.width, rect.height, reducedMotion]);

  // Opening and minimizing scale from the center of the dock icon.
  useLayoutEffect(() => {
    const icon = getDockIcon(id)?.getBoundingClientRect();
    if (!icon || !frame.current) return;
    const originX = icon.left + icon.width / 2 - rect.x;
    const originY = icon.top + icon.height / 2 - rect.y;
    frame.current.style.transformOrigin = `${originX}px ${originY}px`;
  }, [id, rect.x, rect.y, rect.width, rect.height]);

  // A minimized window is hidden, and hidden elements cannot take focus. Show it before focus moves in.
  useLayoutEffect(() => {
    if (status === "open" && frame.current) frame.current.style.visibility = "visible";
  }, [status]);

  const leave = (action: (id: WindowId) => void) => {
    action(id);
    getDockIcon(id)?.focus({ preventScroll: true });
  };

  const startDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0 || maximized || (event.target as HTMLElement).closest("button")) return;
    const handle = event.currentTarget;
    const start = { pointerX: event.clientX, pointerY: event.clientY, x: x.get(), y: y.get() };
    const size = { width: rect.width, height: rect.height };
    let latest: Rect | null = null;
    dragging.current = true;
    handle.setPointerCapture(event.pointerId);

    const move = (moveEvent: PointerEvent) => {
      latest = clampRect(
        {
          x: start.x + moveEvent.clientX - start.pointerX,
          y: start.y + moveEvent.clientY - start.pointerY,
          ...size,
        },
        viewport,
      );
      x.set(latest.x);
      y.set(latest.y);
    };
    const stop = () => {
      dragging.current = false;
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", stop);
      handle.removeEventListener("pointercancel", stop);
      if (latest) setRect(id, latest);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  };

  const hiddenState = reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.06 };
  const shownState = { opacity: 1, scale: 1, visibility: "visible" as const };

  return (
    <motion.div className="pointer-events-none absolute top-0 left-0" style={{ x, y, width, height, zIndex: 10 + stack }}>
      <motion.div
        ref={frame}
        role="dialog"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-window={id}
        onPointerDownCapture={() => bringToFront(id)}
        onFocusCapture={() => bringToFront(id)}
        initial={hiddenState}
        animate={status === "minimized" ? { ...hiddenState, transitionEnd: { visibility: "hidden" } } : shownState}
        exit={hiddenState}
        transition={{ duration: 0.26, ease: EASE, opacity: { duration: 0.2 } }}
        className={`window pointer-events-auto flex size-full flex-col overflow-hidden rounded-window border border-line shadow-[0_24px_70px_-12px_rgba(0,0,0,0.75)] ${
          maximized ? "bg-ink" : "bg-ink/96"
        }`}
      >
        <header
          onPointerDown={startDrag}
          onDoubleClick={(event) => {
            if (!(event.target as HTMLElement).closest("button")) toggleMaximize(id);
          }}
          className="grid h-11 shrink-0 touch-none grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-surface px-2.5 select-none"
        >
          <div className="group/controls flex w-fit items-center">
            <Control label={`Close ${title}`} color="bg-[#e2553a]" active={isFront} onClick={() => leave(close)}>
              <X className="size-[9px]" strokeWidth={3.5} aria-hidden="true" />
            </Control>
            <Control label={`Minimize ${title}`} color="bg-[#f2b45a]" active={isFront} onClick={() => leave(minimize)}>
              <Minus className="size-[9px]" strokeWidth={4} aria-hidden="true" />
            </Control>
            <Control
              label={maximized ? `Restore ${title}` : `Maximize ${title}`}
              color="bg-[#8fa75a]"
              active={isFront}
              onClick={() => toggleMaximize(id)}
            >
              {maximized ? (
                <Minimize2 className="size-[8px]" strokeWidth={3.5} aria-hidden="true" />
              ) : (
                <Maximize2 className="size-[8px]" strokeWidth={3.5} aria-hidden="true" />
              )}
            </Control>
          </div>
          <h2 id={titleId} className={`text-sm font-medium ${isFront ? "text-cream" : "text-sand"}`}>
            {title}
          </h2>
        </header>
        <WindowScroll labelledBy={titleId} focusRequest={focusRequest}>
          <Content />
        </WindowScroll>
      </motion.div>
    </motion.div>
  );
}
