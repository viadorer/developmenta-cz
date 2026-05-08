import Image from "next/image";
import Link from "next/link";
import type { PropertyListItem } from "@/lib/types";
import { formatArea, formatPhase, formatPrice } from "@/lib/format";
import { Icon } from "@/components/icon";
import { FavoriteButton } from "@/components/favorite-button";

const PHASE_BADGE: Record<string, { label: string; cls: string }> = {
  selling: { label: "Na prodej", cls: "badge-onyx" },
  construction: { label: "Ve výstavbě", cls: "badge-onyx" },
  planning: { label: "Předprodej", cls: "badge-gold" },
  completed: { label: "Dokončeno", cls: "badge-onyx" },
};

export function PropertyCard({ item }: { item: PropertyListItem }) {
  const cover = item.coverImage ?? item.images?.[0]?.url;
  const phase = item.phase ? PHASE_BADGE[item.phase] : null;

  return (
    <Link href={`/projekt/${item.slug}`} className="card card-hover block group">
      <div className="relative aspect-[3/2] overflow-hidden bg-[var(--surface-variant)]">
        {cover ? (
          <Image
            src={cover}
            alt={item.title}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        {phase ? (
          <span className={`badge ${phase.cls} absolute top-4 left-4 shadow-sm`}>
            {phase.label}
          </span>
        ) : null}
        <FavoriteButton id={item.id} />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-headline-md text-[var(--primary)] tnum leading-tight">
            {formatPrice(item.price, item.priceCurrency)}
          </h3>
          {item.availableUnits != null && item.unitCount ? (
            <span className="text-label-sm text-[var(--on-surface-variant)] mt-1">
              {item.availableUnits} z {item.unitCount}
            </span>
          ) : null}
        </div>

        <p className="text-label-bold uppercase text-[var(--on-surface)] mb-1">
          {item.title}
        </p>
        <p className="text-label-sm text-[var(--on-surface-variant)] mb-5 flex items-center gap-1">
          <Icon name="location_on" size={16} />
          {item.city}
        </p>

        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--outline-variant)]">
          <Spec icon="king_bed" value={item.subtype ?? "—"} />
          <Spec icon="square_foot" value={formatArea(item.area)} />
          <Spec
            icon="construction"
            value={item.phase ? formatPhase(item.phase) : "—"}
          />
        </div>
      </div>
    </Link>
  );
}

function Spec({ icon, value }: { icon: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-[var(--secondary)]">
      <Icon name={icon} size={20} />
      <span className="text-label-bold tnum text-[var(--on-surface)]">{value}</span>
    </div>
  );
}
