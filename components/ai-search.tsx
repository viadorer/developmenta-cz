"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Icon } from "@/components/icon";

const SUGGESTIONS = [
  "2+kk v Praze do 8 milionů",
  "Novostavba 3+kk Brno",
  "Investiční byt na Smíchově",
  "Projekty s dokončením v 2027",
];

export function AiSearch({ onLight = false }: { onLight?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(q: string) {
    if (!q.trim()) return;
    const params = new URLSearchParams({ q });
    startTransition(() => {
      router.push(`/projekty?${params.toString()}`);
    });
  }

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
        className="flex items-stretch w-full bg-[var(--surface-lowest)] rounded-xl shadow-lg overflow-hidden p-2"
        style={{ borderRadius: "12px" }}
      >
        <div className="flex items-center pl-4 text-[var(--secondary)]">
          <Icon name="search" size={22} />
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Co hledáte? Třeba „2+kk v Praze do 8 milionů"
          className="flex-1 bg-transparent border-none outline-none px-3 py-3 text-body-md text-[var(--on-surface)] placeholder:text-[var(--on-surface-variant)]"
          aria-label="AI vyhledávání"
        />
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? "Hledám…" : "Najít projekt"}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setQuery(s);
              submit(s);
            }}
            className={`text-label-sm px-3 py-1.5 rounded-full border transition-colors ${
              onLight
                ? "bg-[var(--surface-lowest)]/15 border-white/30 text-white hover:bg-[var(--surface-lowest)]/25"
                : "bg-[var(--surface-lowest)] border-[var(--outline-variant)] text-[var(--on-surface-variant)] hover:border-[var(--primary-container)] hover:text-[var(--primary)]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
