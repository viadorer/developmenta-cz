"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { MapPoint, PropertyListItem } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { Icon } from "@/components/icon";

const CZ_BBOX = { minLat: 48.55, maxLat: 51.06, minLon: 12.09, maxLon: 18.86 };

export function ProjectsMap({
  points,
  items,
}: {
  points: MapPoint[];
  items: PropertyListItem[];
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const projectMap = useMemo(() => {
    const m = new Map<string, PropertyListItem>();
    items.forEach((p) => m.set(p.id, p));
    return m;
  }, [items]);

  function project(p: MapPoint) {
    const x = ((p.lon - CZ_BBOX.minLon) / (CZ_BBOX.maxLon - CZ_BBOX.minLon)) * 100;
    const y = ((CZ_BBOX.maxLat - p.lat) / (CZ_BBOX.maxLat - CZ_BBOX.minLat)) * 100;
    return { x, y };
  }

  const active = selected ? projectMap.get(selected) : null;

  return (
    <div className="grid lg:grid-cols-[1fr_400px] gap-6 h-[70vh] min-h-[560px]">
      <div className="relative bg-[var(--surface-lowest)] rounded-xl border border-[var(--outline-variant)] overflow-hidden shadow-sm">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 50%, var(--surface-lowest) 0%, var(--surface-low) 100%)",
          }}
        />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <pattern id="map-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="var(--outline-variant)"
                strokeWidth="0.15"
                opacity="0.6"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#map-grid)" />

          {points.map((p) => {
            const { x, y } = project(p);
            const isSel = selected === p.id;
            return (
              <g key={p.id} transform={`translate(${x} ${y})`}>
                <circle
                  r={isSel ? 1.8 : 1.3}
                  fill={isSel ? "var(--primary-container)" : "var(--on-surface)"}
                  stroke="white"
                  strokeWidth="0.4"
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelected(p.id)}
                />
              </g>
            );
          })}
        </svg>

        <div className="absolute top-4 left-4 z-10 bg-[var(--surface-lowest)]/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm flex items-center gap-2">
          <Icon name="location_on" className="text-[var(--primary)]" size={18} fill />
          <span className="text-label-bold tnum">{points.length} projektů</span>
        </div>

        <div className="absolute bottom-4 right-4 text-label-sm text-[var(--on-surface-variant)] bg-[var(--surface-lowest)]/85 backdrop-blur px-3 py-1.5 rounded">
          Schematické zobrazení · plná mapa po napojení Apple MapKit
        </div>
      </div>

      <aside className="bg-[var(--surface-lowest)] rounded-xl border border-[var(--outline-variant)] overflow-y-auto p-6 shadow-sm">
        {active ? (
          <div>
            <button
              onClick={() => setSelected(null)}
              className="text-label-sm text-[var(--on-surface-variant)] hover:text-[var(--primary)] mb-4 flex items-center gap-1"
            >
              <Icon name="arrow_back" size={16} />
              Zpět na výpis
            </button>
            <Link href={`/projekt/${active.slug}`} className="block">
              <div className="aspect-[3/2] rounded-lg bg-[var(--surface-variant)] mb-4 overflow-hidden relative">
                {active.coverImage ? (
                  <Image
                    src={active.coverImage}
                    alt={active.title}
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <p className="text-label-sm text-[var(--on-surface-variant)] flex items-center gap-1 mb-1">
                <Icon name="location_on" size={14} />
                {active.city}
              </p>
              <h3 className="font-headline-md mb-2">{active.title}</h3>
              <p className="font-headline-md text-[var(--primary)] tnum mb-4">
                {formatPrice(active.price, active.priceCurrency)}
              </p>
              <span className="btn btn-onyx w-full">
                Zobrazit detail projektu
                <Icon name="arrow_forward" size={18} />
              </span>
            </Link>
          </div>
        ) : (
          <>
            <h3 className="text-label-bold uppercase text-[var(--secondary)] mb-4">
              Projekty na mapě
            </h3>
            <ul className="space-y-1">
              {items.slice(0, 12).map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => setSelected(p.id)}
                    className="w-full text-left flex justify-between items-center p-3 rounded-lg hover:bg-[var(--surface-low)] transition-colors group"
                  >
                    <div>
                      <div className="text-label-bold text-[var(--on-surface)]">
                        {p.title}
                      </div>
                      <div className="text-label-sm text-[var(--on-surface-variant)]">
                        {p.city}
                      </div>
                    </div>
                    <div className="text-label-bold text-[var(--primary)] tnum">
                      {formatPrice(p.price, p.priceCurrency)}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
    </div>
  );
}
