import Link from "next/link";
import { FiltersSidebar } from "@/components/filters-sidebar";
import { PropertyCard } from "@/components/property-card";
import { SortSelect } from "@/components/sort-select";
import { Icon } from "@/components/icon";
import { aiSearch, getFilterOptions, searchProperties } from "@/lib/nemovizor";
import type { SearchParams, SortOption } from "@/lib/types";

export const metadata = {
  title: "Hledat projekty",
  description: "Všechny aktuální developerské projekty v České republice.",
};

interface PageProps {
  searchParams: Promise<{
    q?: string;
    city?: string;
    subtype?: string;
    priceMax?: string;
    newBuild?: string;
    page?: string;
    sort?: string;
  }>;
}

export default async function ProjectsPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const page = Number(sp.page ?? 1);
  const sort = (sp.sort as SortOption) ?? "featured";

  let parsed: SearchParams = {};
  if (sp.q) parsed = await aiSearch(sp.q);

  const baseParams: SearchParams = {
    listingType: "project",
    city: sp.city ?? parsed.city,
    subtype: sp.subtype ? [sp.subtype] : parsed.subtype,
    priceMax: sp.priceMax ? Number(sp.priceMax) : parsed.priceMax,
    newBuildOnly: sp.newBuild === "1",
    sort,
    page,
    limit: 12,
  };

  const [results, options] = await Promise.all([
    searchProperties(baseParams),
    getFilterOptions({ listingType: "project" }),
  ]);

  const totalPages = Math.max(1, Math.ceil(results.total / results.limit));

  return (
    <div className="container-x py-12">
      {/* Page header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1 text-[var(--on-surface-variant)] mb-2 text-label-sm">
            <Link href="/" className="hover:text-[var(--primary)]">
              Domů
            </Link>
            <Icon name="chevron_right" size={14} />
            <span className="text-label-bold uppercase text-[var(--primary)]">
              Hledat projekty
            </span>
          </nav>
          <h1 className="font-display">Hledat projekty</h1>
          <p className="text-body-md text-[var(--on-surface-variant)] mt-2">
            Objevte prémiové developerské projekty po celé ČR.
          </p>
        </div>

        <div className="flex bg-[var(--surface-low)] p-1 rounded-lg border border-[var(--outline-variant)]">
          <button className="flex items-center gap-2 px-4 py-2 bg-[var(--surface-lowest)] shadow-sm rounded text-label-bold uppercase text-[var(--primary)]">
            <Icon name="grid_view" size={20} />
            Mřížka
          </button>
          <Link
            href="/mapa"
            className="flex items-center gap-2 px-4 py-2 text-label-bold uppercase text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
          >
            <Icon name="map" size={20} />
            Mapa
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-3">
          <FiltersSidebar
            cities={options.cities.slice(0, 30)}
            subtypes={options.subtypes.slice(0, 20)}
            priceRange={options.priceRange}
          />
        </div>

        <div className="lg:col-span-9">
          {/* Results bar */}
          <div className="flex items-center justify-between mb-6 bg-[var(--surface-low)] p-4 rounded-lg border border-[var(--outline-variant)]">
            <p className="text-label-bold uppercase text-[var(--on-surface-variant)]">
              Nalezeno {results.total} projektů
            </p>
            <SortSelect current={sort} />
          </div>

          {results.items.length === 0 ? (
            <div className="card p-12 text-center bg-[var(--surface-lowest)]">
              <Icon name="search_off" size={48} className="text-[var(--outline)] mb-3" />
              <div className="font-headline-md mb-2">Nic jsme nenašli</div>
              <div className="text-body-md text-[var(--on-surface-variant)] mb-6">
                Zkuste rozvolnit kritéria nebo zrušit některé filtry.
              </div>
              <Link href="/projekty" className="btn btn-outline">
                Zrušit filtry
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {results.items.map((p) => (
                <PropertyCard key={p.id} item={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 ? (
            <nav className="flex justify-center mt-16 items-center gap-2">
              {page > 1 ? (
                <PageLink
                  page={page - 1}
                  sp={sp}
                  ariaLabel="Předchozí stránka"
                  variant="arrow"
                  icon="chevron_left"
                />
              ) : null}
              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1;
                return (
                  <PageLink
                    key={p}
                    page={p}
                    sp={sp}
                    label={String(p)}
                    active={p === page}
                  />
                );
              })}
              {page < totalPages ? (
                <PageLink
                  page={page + 1}
                  sp={sp}
                  ariaLabel="Další stránka"
                  variant="arrow"
                  icon="chevron_right"
                />
              ) : null}
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function PageLink({
  page,
  sp,
  label,
  active,
  ariaLabel,
  variant,
  icon,
}: {
  page: number;
  sp: Record<string, string | undefined>;
  label?: string;
  active?: boolean;
  ariaLabel?: string;
  variant?: "arrow";
  icon?: string;
}) {
  const usp = new URLSearchParams(sp as Record<string, string>);
  usp.set("page", String(page));
  return (
    <Link
      href={`/projekty?${usp.toString()}`}
      aria-label={ariaLabel}
      className={`w-10 h-10 flex items-center justify-center rounded-lg text-label-bold transition-colors ${
        active
          ? "bg-[var(--primary-container)] text-[var(--on-primary-container)]"
          : "border border-[var(--outline-variant)] text-[var(--on-surface-variant)] hover:border-[var(--primary-container)] hover:text-[var(--primary)]"
      }`}
    >
      {variant === "arrow" && icon ? <Icon name={icon} size={20} /> : label}
    </Link>
  );
}
