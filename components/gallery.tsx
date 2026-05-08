"use client";

import Image from "next/image";
import { useState } from "react";
import type { PropertyImage } from "@/lib/types";

export function Gallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const [active, setActive] = useState(0);
  if (!images.length) return null;

  return (
    <div className="grid gap-3 md:grid-cols-[1fr_120px]">
      <div className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden bg-[var(--surface-muted)]">
        <Image
          src={images[active].url}
          alt={images[active].title ?? title}
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          priority
          className="object-cover"
        />
      </div>

      {images.length > 1 ? (
        <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[500px]">
          {images.map((img, i) => (
            <button
              key={`${img.url}-${i}`}
              onClick={() => setActive(i)}
              className={`relative w-24 h-20 md:w-full md:h-24 flex-shrink-0 rounded-lg overflow-hidden border-2 ${i === active ? "border-[var(--primary)]" : "border-transparent"}`}
              aria-label={`Obrázek ${i + 1}`}
            >
              <Image src={img.url} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
