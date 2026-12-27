"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { loadFonts } from "@/lib/fonts";
import { useScene } from "@/store/scene";
import { BonsaiIcon, HouseIcon, LanternIcon, LeafIcon } from "./LoaderIcons";
import { PixelSprite } from "./PixelSprite";
import { gustLeaf } from "./sprites";

/** The whole loader, gust included, is visible for at least MIN and at most MAX milliseconds. */
const MIN_VISIBLE = 1200;
const MAX_VISIBLE = 2500;
/** Room for timers that fire a little late. */
const MARGIN = 120;
const GUST = 820;
const REDUCED_FADE = 300;
/** Shortest time between two icons lighting up. */
const STEP = 180;

const icons = [LeafIcon, BonsaiIcon, LanternIcon, HouseIcon];

const gustLeaves = Array.from({ length: 34 }, (_, index) => {
  const spread = (index * 37) % 100;
  return {
    "--y": `${(index * 61) % 100}%`,
    "--size": `${[18, 27, 36, 27, 45][index % 5]}px`,
    "--delay": `${(spread / 100) * 210}ms`,
    "--duration": `${520 + ((index * 53) % 130)}ms`,
    "--drift": `${((index * 29) % 34) - 20}vh`,
    "--turn": `${index % 2 ? "" : "-"}${240 + ((index * 47) % 300)}deg`,
  } as CSSProperties;
});

export function Loader() {
  const phase = useScene((state) => state.phase);
  const setReady = useScene((state) => state.setReady);
  const [lit, setLit] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exit = reduced ? REDUCED_FADE : GUST;
    const shownAt = Number(root.dataset.introStart) || performance.now();
    const loaded = { fonts: false, poster: false };
    let finished = false;
    let count = 0;
    let lastStep = 0;
    let exitTimer = 0;

    loadFonts().then(() => {
      loaded.fonts = true;
    });
    const poster = new Image();
    poster.src = "/background/poster.jpg";
    poster
      .decode()
      .catch(() => undefined)
      .then(() => {
        loaded.poster = true;
      });

    const tick = window.setInterval(() => {
      if (finished) return;
      const now = performance.now();
      const elapsed = now - shownAt;
      const outOfTime = elapsed >= MAX_VISIBLE - MARGIN - exit;
      // The first icon stands for the page itself, the others for fonts, poster and video.
      const ready = 1 + Number(loaded.fonts) + Number(loaded.poster) + Number(useScene.getState().videoReady);

      if (outOfTime) count = icons.length;
      else if (count < ready && now - lastStep >= STEP) {
        count += 1;
        lastStep = now;
      }
      setLit(count);

      const settled = now - lastStep >= STEP && elapsed >= MIN_VISIBLE - exit;
      if (count === icons.length && (outOfTime || settled)) {
        finished = true;
        window.clearInterval(tick);
        setLeaving(true);
        exitTimer = window.setTimeout(setReady, exit);
      }
    }, 40);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(exitTimer);
    };
  }, [setReady]);

  if (phase === "ready") return null;

  return (
    <div className="loader fixed inset-0 z-[100] overflow-hidden" data-state={leaving ? "leaving" : "loading"} role="status">
      <div className="loader-backdrop absolute inset-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-4">
        <div className="flex items-end gap-3 sm:gap-9">
          {icons.map((Icon, index) => (
            <div key={index} className="loader-carried" style={{ "--i": index } as CSSProperties}>
              <div className="loader-icon" data-lit={index < lit}>
                <Icon />
              </div>
            </div>
          ))}
        </div>
        <p className="loader-label text-base tracking-wide text-cream">Loading...</p>
      </div>
      {leaving && (
        <div className="absolute inset-0 motion-reduce:hidden" aria-hidden="true">
          {gustLeaves.map((style, index) => (
            <span key={index} className="gust-leaf" style={style}>
              <PixelSprite sprite={gustLeaf} className="size-full" />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
