"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MapleLeaf } from "@/components/ui/MapleLeaf";
import { profile } from "@/content/profile";
import { isMobileViewport, useClock, usePrefersReducedMotion } from "@/lib/hooks";
import { useScene } from "@/store/scene";
import { useWindows, type WindowId } from "@/store/windows";
import { appList } from "./apps";
import { SoundButton } from "./SoundButton";

const itemClass =
  "flex w-full items-center rounded-md px-3 py-1.5 text-left text-sm text-cream hover:bg-surface-raised focus-visible:bg-surface-raised max-md:min-h-11";

function Clock() {
  const clock = useClock();
  return (
    <p className="flex justify-end gap-2.5 text-sm whitespace-nowrap text-cream tabular-nums">
      {clock && (
        <>
          <span className="max-md:hidden">{clock.date}</span>
          <span>{clock.time}</span>
        </>
      )}
    </p>
  );
}

function MainMenu() {
  const [expanded, setExpanded] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const open = useWindows((state) => state.open);
  const resetLayout = useWindows((state) => state.resetLayout);
  const paused = useScene((state) => state.pausedByVisitor);
  const togglePaused = useScene((state) => state.togglePaused);
  const reducedMotion = usePrefersReducedMotion();

  const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  useEffect(() => {
    if (!expanded) return;
    menu.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setExpanded(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expanded]);

  const run = (action: () => void, returnFocus: boolean) => {
    setExpanded(false);
    if (returnFocus) button.current?.focus();
    action();
  };

  const openWindow = (id: WindowId) => run(() => open(id, { exclusive: isMobileViewport() }), false);

  const onKeyDown = (event: KeyboardEvent) => {
    if (!expanded) return;
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLElement);
    const focusAt = (next: number) => list[(next + list.length) % list.length]?.focus();
    switch (event.key) {
      case "ArrowDown":
        focusAt(index + 1);
        break;
      case "ArrowUp":
        focusAt(index - 1);
        break;
      case "Home":
        focusAt(0);
        break;
      case "End":
        focusAt(list.length - 1);
        break;
      case "Escape":
        setExpanded(false);
        button.current?.focus();
        break;
      case "Tab":
        setExpanded(false);
        return;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div ref={container} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
        className="flex h-7 items-center gap-1 rounded-md px-2.5 text-sm text-cream hover:bg-cream/10 aria-expanded:bg-cream/15 max-md:h-10 max-md:px-2"
      >
        Menu
        <ChevronDown className="size-3.5 text-sand" aria-hidden="true" />
      </button>
      {expanded && (
        <div
          ref={menu}
          role="menu"
          aria-label="Menu"
          className="absolute top-full left-0 mt-1.5 w-52 rounded-card border border-line bg-ink p-1.5 shadow-2xl shadow-black/60 max-md:right-0 max-md:left-auto"
        >
          {appList.map(({ id, title }) => (
            <button key={id} type="button" role="menuitem" tabIndex={-1} className={itemClass} onClick={() => openWindow(id)}>
              {title}
            </button>
          ))}
          <div role="separator" className="mx-3 my-1.5 h-px bg-line" />
          <button type="button" role="menuitem" tabIndex={-1} className={itemClass} onClick={() => run(resetLayout, true)}>
            Reset layout
          </button>
          {!reducedMotion && (
            <button type="button" role="menuitem" tabIndex={-1} className={itemClass} onClick={() => run(togglePaused, true)}>
              {paused ? "Play background" : "Pause background"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function TopBar() {
  return (
    <header className="shell-top fixed inset-x-0 top-0 z-50 flex h-(--top-bar) items-center justify-between gap-3 border-b border-line bg-ink/55 px-3 backdrop-blur-md md:px-4">
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        <MapleLeaf className="size-5 shrink-0 text-maple" />
        <p className="truncate text-sm font-medium text-cream max-[379px]:text-note">{profile.name}</p>
        <MainMenu />
      </div>
      <div className="flex shrink-0 items-center md:gap-2">
        <SoundButton />
        <Clock />
      </div>
    </header>
  );
}
