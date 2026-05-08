"use client";

import { useState } from "react";

export function InquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd) as Record<string, string>;
    payload.property = propertyTitle;
    try {
      await fetch("/api/inquiry", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
      });
      setSent(true);
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="space-y-2 pt-4">
        <h4 className="text-label-bold uppercase text-[var(--secondary)]">Děkujeme</h4>
        <p className="text-body-md text-[var(--on-surface-variant)]">
          Zprávu máme. Ozveme se nejpozději do 24 hodin.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <h4 className="text-label-bold uppercase text-[var(--secondary)]">Poptávka</h4>
      <Field label="Jméno a příjmení">
        <input className="input" name="name" placeholder="Jan Novák" required />
      </Field>
      <Field label="E-mail">
        <input className="input" name="email" type="email" placeholder="vas@email.cz" required />
      </Field>
      <Field label="Telefon">
        <input className="input" name="phone" type="tel" placeholder="+420 …" />
      </Field>
      <Field label="Zpráva">
        <textarea
          className="textarea"
          name="message"
          rows={3}
          placeholder="Mám zájem o…"
        />
      </Field>
      <button disabled={pending} className="btn btn-onyx w-full">
        {pending ? "Odesílám…" : "Odeslat poptávku"}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-label-sm text-[var(--on-surface-variant)] mb-1">
        {label}
      </span>
      {children}
    </label>
  );
}
