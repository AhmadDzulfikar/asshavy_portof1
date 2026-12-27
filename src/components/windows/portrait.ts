import { getImageProps, type ImageProps } from "next/image";
import { profile } from "@/content/profile";

export const portraitImage = {
  src: profile.portrait.src,
  alt: profile.portrait.alt,
  width: 640,
  height: 640,
  sizes: "224px",
} satisfies ImageProps;

/** Fetches the exact file the About window will ask for. */
export function preloadPortrait() {
  const { props } = getImageProps(portraitImage);
  const image = new Image();
  if (props.sizes) image.sizes = props.sizes;
  if (props.srcSet) image.srcset = props.srcSet;
}
