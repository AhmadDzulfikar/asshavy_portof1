/**
 * An image in a content file is usually just a path, for example
 * "/images/awards/my-award.webp". Use the object form to adjust the crop.
 */
export type ContentImage =
  | string
  | {
      src: string;
      alt?: string;
      /** Visible part of the image in cards, as a CSS object-position value. */
      position?: string;
      /** "contain" shows the whole image, for wide or tall documents. */
      fit?: "cover" | "contain";
      /** Color behind a contained image. */
      background?: string;
      /** Displayed width. Set it when a very wide picture fills a narrow frame and looks soft. */
      sizes?: string;
    };

export type ResolvedImage = {
  src: string;
  alt: string;
  position: string;
  fit: "cover" | "contain";
  background?: string;
  sizes?: string;
};

export function resolveImage(image: ContentImage, fallbackAlt: string): ResolvedImage {
  const options = typeof image === "string" ? { src: image } : image;
  return { alt: fallbackAlt, position: "center", fit: "cover", ...options };
}
