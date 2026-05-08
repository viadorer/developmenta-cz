"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import type { SortOption } from "@/lib/types";

const SORTS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Nejnovější" },
  { value: "price_asc", label: "Nejnižší cena" },
  { value: "price_desc", label: "Nejvyšší cena" },
  { value: "area_desc", label: "Největší rozloha" },
];

export function SortSelect({ current }: { current: SortOption }) {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <span className="text-label-sm text-[var(--on-surface-variant)]">Seřadit:</span>
      <select
        defaultValue={current}
        disabled={pending}
        className="bg-transparent border-none text-label-bold text-[var(--primary)] cursor-pointer focus:outline-none focus:ring-0 pr-6"
        onChange={(e) => {
          const usp = new URLSearchParams(params.toString());
          usp.set("sort", e.target.value);
          usp.delete("page");
          startTransition(() => router.push(`/projekty?${usp.toString()}`));
        }}
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
