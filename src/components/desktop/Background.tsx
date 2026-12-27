"use client";

import { useEffect, useRef, useState } from "react";
import { usePageHidden, usePrefersReducedMotion, useViewport, MOBILE_BREAKPOINT } from "@/lib/hooks";
import { useScene } from "@/store/scene";
import { selectAnyMaximized, selectFrontWindow, useWindows } from "@/store/windows";

export function Background() {
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const setVideoReady = useScene((state) => state.setVideoReady);
  const pausedByVisitor = useScene((state) => state.pausedByVisitor);
  const maximized = useWindows(selectAnyMaximized);
  const hasFrontWindow = useWindows((state) => selectFrontWindow(state) !== null);
  const isMobile = useViewport().width < MOBILE_BREAKPOINT;
  // On mobile an open window fills the screen, so the video would play unseen.
  const covered = maximized || (isMobile && hasFrontWindow);
  const hidden = usePageHidden();
  const reducedMotion = usePrefersReducedMotion();
  const shouldPlay = !pausedByVisitor && !covered && !hidden && !reducedMotion && !failed;

  useEffect(() => {
    // The video may be ready before React attaches its listeners.
    const element = video.current;
    if (element && element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) setVideoReady();
  }, [setVideoReady]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (shouldPlay) {
      // If autoplay is blocked, the poster stays visible.
      element.play().catch(() => undefined);
    } else {
      element.pause();
    }
  }, [shouldPlay]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- full-screen poster, already sized and preloaded */}
      <img src="/background/poster.jpg" alt="" className="scene-media absolute inset-0 size-full" fetchPriority="high" />
      <video
        ref={video}
        className={`scene-media scene-video absolute inset-0 size-full ${failed ? "invisible" : ""}`}
        src="/background/scene.mp4"
        poster="/background/poster.jpg"
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
        onCanPlay={setVideoReady}
        onError={() => setFailed(true)}
      />
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/75 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-ink/75 to-transparent" />
    </div>
  );
}
