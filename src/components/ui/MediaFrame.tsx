import Image from "next/image";
import type { ReactNode } from "react";
import { resolveImage, type ContentImage } from "@/content/images";
import { MapleLeaf } from "./MapleLeaf";
import { Placeholder } from "./Placeholder";

type MediaFrameProps = {
  image: ContentImage | null | undefined;
  /** Shown on the placeholder. */
  name?: string;
  /** Position in the list, so that placeholders next to each other differ. */
  index?: number;
  /** Used when the image has no alt text of its own. */
  alt: string;
  sizes: string;
  /** Sets the aspect ratio or size of the frame. */
  className: string;
  /** Drawn on top of the image. */
  children?: ReactNode;
};

/** Fills its frame with the image, or with a placeholder when there is none. */
export function MediaFrame({ image, name, index, alt, sizes, className, children }: MediaFrameProps) {
  if (!image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Placeholder name={name} index={index} />
      </div>
    );
  }
  const { src, alt: text, position, fit, background, sizes: ownSizes } = resolveImage(image, alt);
  return (
    <div className={`relative overflow-hidden bg-surface-raised ${className}`} style={{ backgroundColor: background }}>
      {fit !== "contain" && (
        <MapleLeaf variant="outline" className="absolute inset-0 m-auto size-1/3 text-gold/25" />
      )}
      <Image
        src={src}
        alt={text}
        fill
        sizes={ownSizes ?? sizes}
        className={fit === "contain" ? "object-contain p-2" : "object-cover"}
        style={{ objectPosition: position }}
      />
      {children}
    </div>
  );
}
