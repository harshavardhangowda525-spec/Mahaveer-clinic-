import Image from "next/image";
import type { Photo as PhotoData } from "@/content/photos";

export function PhotoLabel({ photo, className = "" }: { photo: PhotoData; className?: string }) {
  if (!photo.temporary) return null;
  return (
    <span className={`rounded-full bg-midnight/75 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-sm ${className}`}>
      Illustrative photo
    </span>
  );
}

/** A photo that fills its (relative, clipped) frame. */
export function Photo({ photo, sizes, parallax = false, hero = false, className = "", label = false }: {
  photo: PhotoData; sizes: string; parallax?: boolean; hero?: boolean; className?: string; label?: boolean;
}) {
  const image = (
    <Image
      src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur"
      {...(hero ? { preload: true, fetchPriority: "high" as const } : {})}
      className={`object-cover ${className}`} style={{ objectPosition: photo.position }}
    />
  );
  return (
    <>
      {parallax ? <div data-parallax="6" className="absolute -inset-y-[8%] inset-x-0">{image}</div> : image}
      {label && <PhotoLabel photo={photo} className="absolute bottom-4 right-4" />}
    </>
  );
}
