import Link from "next/link";
import { ProjectsMap } from "@/components/projects-map";
import { Icon } from "@/components/icon";
import { getMapPoints, searchProperties } from "@/lib/nemovizor";

export const metadata = {
  title: "Mapa projektů",
  description: "Developerské projekty zobrazené na mapě České republiky.",
};

export default async function MapPage() {
  const [points, items] = await Promise.all([
    getMapPoints({ listingType: "project" }),
    searchProperties({ listingType: "project", limit: 100 }),
  ]);

  return (
    <div className="container-x py-12">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1 text-label-sm text-[var(--on-surface-variant)] mb-2">
            <Link href="/" className="hover:text-[var(--primary)]">
              Domů
            </Link>
            <Icon name="chevron_right" size={14} />
            <span className="text-label-bold uppercase text-[var(--primary)]">Mapa</span>
          </nav>
          <h1 className="font-display">Mapa projektů</h1>
          <p className="text-body-md text-[var(--on-surface-variant)] mt-2 max-w-2xl">
            Klikněte na pin a otevřete detail projektu. Po napojení Apple MapKit zde bude
            plně interaktivní mapa se satelitním pohledem a shlukováním pinů.
          </p>
        </div>

        <div className="flex bg-[var(--surface-low)] p-1 rounded-lg border border-[var(--outline-variant)]">
          <Link
            href="/projekty"
            className="flex items-center gap-2 px-4 py-2 text-label-bold uppercase text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
          >
            <Icon name="grid_view" size={20} />
            Mřížka
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 bg-[var(--surface-lowest)] shadow-sm rounded text-label-bold uppercase text-[var(--primary)]">
            <Icon name="map" size={20} />
            Mapa
          </button>
        </div>
      </div>

      <ProjectsMap points={points} items={items.items} />
    </div>
  );
}
