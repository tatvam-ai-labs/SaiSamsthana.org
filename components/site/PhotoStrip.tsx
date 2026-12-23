import Image from "next/image";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { sevaPhotos } from "@/lib/content";

export function PhotoStrip() {
  return (
    <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {sevaPhotos.map((photo, i) => (
        <StaggerItem key={photo.src} className={i === 0 ? "col-span-2 md:col-span-1" : ""}>
          <figure className="group relative aspect-square overflow-hidden rounded-2xl shadow-md">
            <Image
              src={photo.src}
              alt={photo.caption}
              fill
              sizes={i === 0 ? "(max-width: 768px) 100vw, 20vw" : "(max-width: 768px) 50vw, 20vw"}
              className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
            />
            {/* Touch screens have no hover, so the caption is always shown there. */}
            <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-maroon-900/80 via-transparent to-transparent p-3 text-sm font-medium text-cream-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
              {photo.caption}
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
