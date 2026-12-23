"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface EventPhoto {
  src: string;
  alt: string;
}

interface EventPhotoGalleryProps {
  title: string;
  photos: EventPhoto[];
  sizes: string;
}

export function EventPhotoGallery({
  title,
  photos,
  sizes,
}: EventPhotoGalleryProps) {
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const activePhoto = photos[index] ?? photos[0];

  if (!activePhoto) return null;

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-800 bg-[#0D0D0D]">
      <Image
        src={activePhoto.src}
        alt={activePhoto.alt}
        width={800}
        height={500}
        sizes={sizes}
        className="h-full w-full object-cover"
      />

      {total > 1 && (
        <>
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3">
            <span className="rounded bg-[#0D0D0D]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
              {index + 1} / {total}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Previous photo for ${title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0D0D0D]/85 text-white backdrop-blur-sm transition-colors hover:border-[#E10600] hover:bg-[#E10600]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={`Next photo for ${title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0D0D0D]/85 text-white backdrop-blur-sm transition-colors hover:border-[#E10600] hover:bg-[#E10600]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
