/** Points at the WebP sizes that scripts/build-images.mjs makes after a build. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/\.(?:jpe?g|png)$/i, `-${width}.webp`);
}
