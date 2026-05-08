"use client";

import Image from "next/image";
import { useState } from "react";
import type { PropertyImage } from "@/lib/types";
import { Icon } from "@/components/icon";

export function BentoGallery({
  images,
  title,
  badge,
}: {
  images: PropertyImage[];
  title: string;
  badge?: string;
}) {
  const [showAll, setShowAll] = useState(false);
  if (!images.length) return null;

  const main = images[0];
  const thumbs = images.slice(1, 5);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[500px] md:h-[600px] overflow-hidden rounded-xl">
        {/* Main image — left, spans 2x2 */}
        <div className="md:col-span-2 md:row-span-2 relative group">
          <Image
            src={main.url}
            alt={main.title ?? title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          {badge ? (
            <span className="badge badge-onyx absolute top-4 left-4 shadow-sm">{badge}</span>
          ) : null}
        </div>

        {/* Thumbs */}
        {thumbs.map((img, i) => {
          const isLast = i === thumbs.length - 1 && images.length > 5;
          const isWide = thumbs.length === 4 && i === 3;
          return (
            <div
              key={`${img.url}-${i}`}
              className={`relative group ${isWide ? "md:col-span-2" : ""}`}
            >
              <Image
                src={img.url}
                alt={img.title ?? `${title} – obrázek ${i + 2}`}
                fill
                sizes="25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {isLast ? (
                <button
                  onClick={() => setShowAll(true)}
                  className="absolute inset-0 bg-[var(--on-surface)]/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span className="btn btn-outline bg-[var(--surface-lowest)] text-[var(--on-surface)]">
                    <Icon name="grid_view" size={18} />
                    Zobrazit všechny fotky
                  </span>
                </button>
              ) : null}
            </div>
          );
        })}
      </div>

      {showAll ? (
        <div
          onClick={() => setShowAll(false)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8 cursor-pointer overflow-y-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-[3/2]">
                <Image
                  src={img.url}
                  alt={img.title ?? ""}
                  fill
                  sizes="50vw"
                  className="object-cover rounded-lg"
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
