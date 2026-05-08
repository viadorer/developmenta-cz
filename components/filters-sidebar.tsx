"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Icon } from "@/components/icon";

interface FilterCount {
  value: string;
  count: number;
}

const PHASES = [
  { value: "selling", label: "Na prodej" },
  { value: "construction", label: "Ve výstavbě" },
  { value: "planning", label: "Předprodej" },
  { value: "completed", label: "Dokončeno" },
];

export function FiltersSidebar({
  cities,
  subtypes,
  priceRange,
}: {
  cities: FilterCount[];
  subtypes: FilterCount[];
  priceRange: { min: number; max: number };
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const [city, setCity] = useState(params.get("city") ?? "");
  const [subtype, setSubtype] = useState(params.get("subtype") ?? "");
  const [priceMax, setPriceMax] = useState(params.get("priceMax") ?? "");
  const [phase, setPhase] = useState(params.get("phase") ?? "");
  const [newBuildOnly, setNewBuildOnly] = useState(params.get("newBuild") === "1");

  function apply() {
    const usp = new URLSearchParams(params.toString());
    if (city) usp.set("city", city); else usp.delete("city");
    if (subtype) usp.set("subtype", subtype); else usp.delete("subtype");
    if (priceMax) usp.set("priceMax", priceMax); else usp.delete("priceMax");
    if (phase) usp.set("phase", phase); else usp.delete("phase");
    if (newBuildOnly) usp.set("newBuild", "1"); else usp.delete("newBuild");
    usp.delete("page");
    startTransition(() => router.push(`/projekty?${usp.toString()}`));
  }

  function reset() {
    setCity("");
    setSubtype("");
    setPriceMax("");
    setPhase("");
    setNewBuildOnly(false);
    startTransition(() => router.push("/projekty"));
  }

  return (
    <aside className="space-y-6 lg:sticky lg:top-24 self-start">
      <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)] shadow-sm">
        <h3 className="text-label-bold uppercase text-[var(--secondary)] mb-6">
          Filtrování
        </h3>

        <label
          className={`flex items-center justify-between gap-3 p-3 mb-6 rounded-lg border cursor-pointer transition-colors ${
            newBuildOnly
              ? "border-[var(--primary-container)] bg-[var(--primary-container)]/10"
              : "border-[var(--outline-variant)] hover:border-[var(--primary-container)]"
          }`}
        >
          <div>
            <div className="text-label-bold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[var(--primary)]" style={{ fontSize: 18 }}>auto_awesome</span>
              Pouze novostavby
            </div>
            <div className="text-label-sm text-[var(--on-surface-variant)] mt-1">
              Skryje rekonstruované byty a starší nemovitosti
            </div>
          </div>
          <input
            type="checkbox"
            checked={newBuildOnly}
            onChange={(e) => setNewBuildOnly(e.target.checked)}
            className="w-5 h-5 rounded accent-[var(--primary-container)]"
          />
        </label>

        <FilterGroup label="Lokalita">
          <select
            className="select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">Všechny lokality</option>
            {cities.map((c) => (
              <option key={c.value} value={c.value}>
                {c.value} ({c.count})
              </option>
            ))}
          </select>
        </FilterGroup>

        <FilterGroup label="Dispozice">
          <select
            className="select"
            value={subtype}
            onChange={(e) => setSubtype(e.target.value)}
          >
            <option value="">Všechny</option>
            {subtypes.map((s) => (
              <option key={s.value} value={s.value}>
                {s.value} ({s.count})
              </option>
            ))}
          </select>
        </FilterGroup>

        <FilterGroup label="Maximální cena (Kč)">
          <input
            type="number"
            className="input tnum"
            placeholder={priceRange.max.toLocaleString("cs-CZ")}
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            min={0}
            step={100000}
          />
        </FilterGroup>

        <FilterGroup label="Stav projektu">
          <div className="flex flex-wrap gap-2">
            {PHASES.map((p) => {
              const active = phase === p.value;
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPhase(active ? "" : p.value)}
                  className={`px-3 py-1.5 rounded-full text-label-sm border transition-colors ${
                    active
                      ? "border-[var(--primary-container)] bg-[var(--primary-container)]/10 text-[var(--primary)]"
                      : "border-[var(--outline-variant)] text-[var(--on-surface-variant)] hover:border-[var(--primary-container)]"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </FilterGroup>

        <button
          onClick={apply}
          disabled={pending}
          className="btn btn-onyx w-full mt-2"
          style={{ padding: "14px 24px" }}
        >
          {pending ? "Hledám…" : "Použít filtry"}
        </button>
        <button
          onClick={reset}
          className="w-full mt-2 text-label-sm text-[var(--on-surface-variant)] hover:text-[var(--primary)] underline underline-offset-4"
        >
          Vymazat vše
        </button>
      </div>

      <div className="bg-[var(--primary-container)]/5 p-6 rounded-xl border border-[var(--primary-container)]/30">
        <Icon name="notifications_active" className="text-[var(--primary)] mb-2" size={32} />
        <h4 className="text-label-bold mb-1">Hlídací pes</h4>
        <p className="text-label-sm text-[var(--on-surface-variant)] mb-4">
          Dostávejte upozornění na nové projekty podle vašich filtrů.
        </p>
        <button className="text-label-bold uppercase text-[var(--primary)] flex items-center gap-1 group">
          Nastavit upozornění
          <Icon
            name="arrow_forward"
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </div>
    </aside>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <label className="block text-label-bold mb-2">{label}</label>
      {children}
    </div>
  );
}
