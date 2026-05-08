export function formatPrice(value: number, currency = "czk"): string {
  const code = currency.toUpperCase();
  const formatter = new Intl.NumberFormat("cs-CZ", {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  });
  return formatter.format(value);
}

export function formatArea(value: number): string {
  return `${value.toLocaleString("cs-CZ")} m²`;
}

export function formatPricePerM2(price: number, area: number, currency = "czk"): string {
  if (!area) return "—";
  return `${formatPrice(Math.round(price / area), currency)}/m²`;
}

export function formatPhase(phase?: string): string {
  switch (phase) {
    case "planning":
      return "Plánování";
    case "construction":
      return "Ve výstavbě";
    case "selling":
      return "V prodeji";
    case "completed":
      return "Dokončeno";
    default:
      return "—";
  }
}

export function formatDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return new Intl.DateTimeFormat("cs-CZ", { year: "numeric", month: "long" }).format(d);
}
