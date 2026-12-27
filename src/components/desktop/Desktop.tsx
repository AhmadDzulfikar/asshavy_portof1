"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { Loader } from "@/components/loader/Loader";
import { useScene } from "@/store/scene";
import { Background } from "./Background";
import { Dock } from "./Dock";
import { TopBar } from "./TopBar";
import { WindowManager } from "./WindowManager";

export function Desktop({ heading }: { heading: ReactNode }) {
  const phase = useScene((state) => state.phase);

  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed inset-0 overflow-hidden" data-phase={phase} inert={phase === "loading"}>
        <Background />
        <TopBar />
        <main>
          {heading}
          <WindowManager />
        </main>
        <Dock />
      </div>
      <Loader />
    </MotionConfig>
  );
}
