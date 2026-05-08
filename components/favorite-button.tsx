"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";

export function FavoriteButton({ id }: { id: string }) {
  const [active, setActive] = useState(false);
  return (
    <button
      type="button"
      aria-label="Přidat do oblíbených"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setActive((v) => !v);
      }}
      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--surface-lowest)]/80 backdrop-blur flex items-center justify-center text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:bg-[var(--surface-lowest)] transition-colors"
    >
      <Icon name="favorite" size={20} fill={active} />
    </button>
  );
}
