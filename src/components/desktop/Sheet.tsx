"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import { useWindows, type WindowId } from "@/store/windows";
import { apps, getDockIcon } from "./apps";
import { WindowScroll } from "./WindowScroll";

/** Mobile version of a window: fills the screen above the bottom bar. */
export function Sheet({ id }: { id: WindowId }) {
  const { title, Content } = apps[id];
  const close = useWindows((state) => state.close);
  const focusRequest = useWindows((state) => (state.focusRequest.id === id ? state.focusRequest.count : null));
  const titleId = `window-title-${id}`;

  return (
    <motion.div
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      data-window={id}
      initial={{ opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 48 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="window fixed inset-x-0 top-0 bottom-(--mobile-dock) z-[55] flex flex-col border-line bg-ink"
    >
      <header className="grid h-12 shrink-0 grid-cols-[44px_1fr_44px] items-center border-b border-line bg-surface px-1.5">
        <h2 id={titleId} className="col-start-2 text-center text-base font-medium text-cream">
          {title}
        </h2>
        <button
          type="button"
          aria-label={`Close ${title}`}
          onClick={() => {
            close(id);
            getDockIcon(id)?.focus({ preventScroll: true });
          }}
          className="flex size-11 items-center justify-center rounded-card text-cream"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </header>
      <WindowScroll labelledBy={titleId} focusRequest={focusRequest}>
        <Content />
      </WindowScroll>
    </motion.div>
  );
}
