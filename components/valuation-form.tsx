"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { Icon } from "@/components/icon";

type Result = {
  estimateMin: number;
  estimateMax: number;
  currency: string;
};

export function ValuationForm() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      const fd = new FormData(e.currentTarget);
      const payload = Object.fromEntries(fd) as Record<string, string>;
      const res = await fetch("/api/valuation", {
        method: "POST",
        body: JSON.stringify({
          ...payload,
          area: Number(payload.area),
          yearBuilt: payload.yearBuilt ? Number(payload.yearBuilt) : undefined,
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Nepodařilo se odeslat poptávku");
    } finally {
      setPending(false);
    }
  }

  if (result) {
    return (
      <div className="bg-[var(--surface-lowest)] p-10 rounded-xl border border-[var(--outline-variant)] shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="check_circle" className="text-[var(--primary)]" fill />
          <span className="text-label-bold uppercase text-[var(--primary)]">
            Odhad je hotový
          </span>
        </div>
        <p className="text-label-bold uppercase text-[var(--secondary)] mb-2">
          Odhadovaná tržní cena
        </p>
        <div className="font-display text-[var(--primary)] tnum mb-4">
          {formatPrice(result.estimateMin, result.currency)} —{" "}
          {formatPrice(result.estimateMax, result.currency)}
        </div>
        <p className="text-body-md text-[var(--on-surface-variant)] mb-8">
          Toto je předběžný odhad podle vámi zadaných údajů. Podrobnou tržní analýzu vám
          pošleme do 24 hodin na e-mail.
        </p>
        <button onClick={() => setResult(null)} className="btn btn-outline">
          Spočítat další nemovitost
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="bg-[var(--surface-lowest)] p-8 md:p-10 rounded-xl border border-[var(--outline-variant)] shadow-sm grid gap-5 md:grid-cols-2"
    >
      <Field label="Typ nemovitosti">
        <select name="category" className="select" required defaultValue="apartment">
          <option value="apartment">Byt</option>
          <option value="house">Dům</option>
          <option value="land">Pozemek</option>
          <option value="commercial">Komerční</option>
        </select>
      </Field>

      <Field label="Dispozice">
        <select name="roomsLabel" className="select">
          <option value="">—</option>
          {["1+kk", "1+1", "2+kk", "2+1", "3+kk", "3+1", "4+kk", "4+1", "5+kk"].map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Plocha (m²)">
        <input className="input tnum" name="area" type="number" required min={1} step={1} />
      </Field>

      <Field label="Rok výstavby">
        <input className="input tnum" name="yearBuilt" type="number" min={1800} max={2030} />
      </Field>

      <Field label="Město" full>
        <input className="input" name="city" required placeholder="Praha" />
      </Field>

      <Field label="Ulice">
        <input className="input" name="street" placeholder="Vinohradská 1" />
      </Field>

      <Field label="PSČ">
        <input className="input tnum" name="zip" placeholder="110 00" />
      </Field>

      <Field label="Stav nemovitosti" full>
        <select name="condition" className="select">
          <option value="">Vyberte…</option>
          <option value="new">Novostavba</option>
          <option value="excellent">Po kompletní rekonstrukci</option>
          <option value="good">V dobrém stavu</option>
          <option value="bad">Před rekonstrukcí</option>
        </select>
      </Field>

      <div className="md:col-span-2 divider my-2" />

      <Field label="Vaše jméno">
        <input className="input" name="name" placeholder="Jan Novák" required />
      </Field>

      <Field label="Telefon">
        <input className="input" name="phone" type="tel" placeholder="+420 …" />
      </Field>

      <Field label="E-mail" full>
        <input className="input" name="email" type="email" required />
      </Field>

      {error ? (
        <div className="md:col-span-2 text-label-sm text-[var(--error)]">{error}</div>
      ) : null}

      <div className="md:col-span-2">
        <button disabled={pending} className="btn btn-primary w-full md:w-auto">
          {pending ? "Počítám odhad…" : "Spočítat odhad"}
          <Icon name="arrow_forward" size={18} />
        </button>
        <p className="mt-3 text-label-sm text-[var(--on-surface-variant)]">
          Odesláním souhlasíte se zpracováním osobních údajů. Odhad je zdarma a nezávazný.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-label-bold mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}
