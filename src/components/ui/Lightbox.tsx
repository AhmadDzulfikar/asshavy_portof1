"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { resolveImage, type ContentImage } from "@/content/images";
import { MapleLeaf } from "./MapleLeaf";

type LightboxProps = {
  images: ContentImage[];
  title: string;
  caption: string;
  /** Puts the title and caption under the picture instead of above it. */
  captionBelow?: boolean;
  onClose: () => void;
};

const roundButton =
  "flex size-11 items-center justify-center rounded-full border border-line bg-ink/90 text-cream hover:border-gold/50 hover:bg-surface-raised";

/** Full-screen image viewer. The native dialog keeps focus inside and returns it on close. */
export function Lightbox({ images, title, caption, captionBelow = false, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const several = images.length > 1;
  const current = resolveImage(images[index], `${title}, ${caption}`);

  // A layout effect, so that close() runs while the dialog is still in the page and can return focus.
  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  const step = (offset: number) => setIndex((value) => (value + offset + images.length) % images.length);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    else if (several && event.key === "ArrowRight") step(1);
    else if (several && event.key === "ArrowLeft") step(-1);
    else return;
    // Keeps Escape from also closing the window behind the viewer.
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <dialog
      ref={dialog}
      aria-label={`${title}, ${caption}`}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-cream backdrop:bg-ink open:flex open:flex-col"
    >
      <div className="flex shrink-0 items-start justify-between gap-4 p-4 md:px-6">
        {!captionBelow && (
          <div className="min-w-0">
            <p className="font-display text-xl leading-snug font-semibold">{title}</p>
            <p className="mt-0.5 text-sm text-sand">{caption}</p>
          </div>
        )}
        <button type="button" aria-label="Close image" onClick={onClose} className={`${roundButton} ml-auto shrink-0`}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div
        className="relative min-h-0 flex-1"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="pointer-events-none absolute inset-x-4 inset-y-0 md:inset-x-24">
          {/* Covered by the picture as soon as it has loaded. */}
          <MapleLeaf variant="outline" className="absolute inset-0 m-auto size-24 text-gold/40 motion-safe:animate-pulse" />
          <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(min-width: 768px) 85vw, 100vw" className="object-contain" />
        </div>
        {several && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className={`${roundButton} absolute top-1/2 left-6 -translate-y-1/2 max-md:hidden`}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className={`${roundButton} absolute top-1/2 right-6 -translate-y-1/2 max-md:hidden`}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {captionBelow && (
        <div className={`shrink-0 px-5 pt-5 text-center ${several ? "" : "pb-7"}`}>
          <p className="font-display text-xl leading-snug font-semibold">{title}</p>
          <p className="mt-0.5 text-sm text-sand">{caption}</p>
        </div>
      )}
      <div className={`flex h-18 shrink-0 items-center justify-center gap-6 ${captionBelow && !several ? "hidden" : ""}`}>
        {several && (
          <>
            <button type="button" aria-label="Previous image" onClick={() => step(-1)} className={`${roundButton} md:hidden`}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <p className="text-sm text-sand tabular-nums" aria-live="polite">
              {index + 1} of {images.length}
            </p>
            <button type="button" aria-label="Next image" onClick={() => step(1)} className={`${roundButton} md:hidden`}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
