import Link from "next/link";
import { Icon } from "@/components/icon";
import { searchProperties } from "@/lib/nemovizor";
import { formatPrice } from "@/lib/format";

export default async function AdminDashboard() {
  const all = await searchProperties({ listingType: "project", limit: 1000 });
  const newBuilds = all.items.filter((p) => p.isNewBuild);
  const cities = new Map<string, number>();
  for (const p of all.items) cities.set(p.city, (cities.get(p.city) ?? 0) + 1);
  const totalValue = all.items.reduce((sum, p) => sum + p.price, 0);
  const avgPrice = all.items.length ? Math.round(totalValue / all.items.length) : 0;

  const phaseCount: Record<string, number> = {};
  for (const p of all.items) phaseCount[p.phase ?? "—"] = (phaseCount[p.phase ?? "—"] ?? 0) + 1;

  const apiKeySet = !!process.env.NEMOVIZOR_API_KEY;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div>
        <h1 className="font-display mb-2">Přehled</h1>
        <p className="text-body-md text-[var(--on-surface-variant)]">
          Stav datového skladu Developmenta a napojení na Nemovizor.
        </p>
      </div>

      {/* API status */}
      <div
        className={`p-6 rounded-xl border flex items-center justify-between gap-6 ${
          apiKeySet
            ? "border-[var(--primary-container)] bg-[var(--primary-container)]/10"
            : "border-[var(--outline-variant)] bg-[var(--surface-lowest)]"
        }`}
      >
        <div className="flex items-center gap-4">
          <Icon
            name={apiKeySet ? "cloud_done" : "cloud_off"}
            className={apiKeySet ? "text-[var(--primary)]" : "text-[var(--on-surface-variant)]"}
            size={32}
            fill
          />
          <div>
            <div className="text-label-bold uppercase">
              {apiKeySet ? "Nemovizor API připojen" : "Nemovizor API nepřipojen"}
            </div>
            <div className="text-body-md text-[var(--on-surface-variant)]">
              {apiKeySet
                ? "Web čerpá z živého Nemovizor API. Můžeš spustit sync pro stažení nových dat."
                : "Aktuálně se používá lokální seed (data/projects.json). Pro live data nastav NEMOVIZOR_API_KEY."}
            </div>
          </div>
        </div>
        <Link href="/admin/sync" className="btn btn-primary">
          {apiKeySet ? "Spustit sync" : "Návod"}
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat icon="apartment" label="Celkem projektů" value={String(all.items.length)} />
        <Stat
          icon="auto_awesome"
          label="Z toho novostavby"
          value={String(newBuilds.length)}
          highlight
        />
        <Stat icon="payments" label="Průměrná cena" value={formatPrice(avgPrice)} />
        <Stat icon="location_city" label="Měst v nabídce" value={String(cities.size)} />
      </div>

      {/* Two columns: cities + phases */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]">
          <h2 className="text-label-bold uppercase text-[var(--secondary)] mb-4">
            Pokrytí měst
          </h2>
          <ul className="space-y-2">
            {Array.from(cities.entries())
              .sort((a, b) => b[1] - a[1])
              .map(([city, count]) => (
                <li
                  key={city}
                  className="flex justify-between items-center py-2 border-b border-[var(--outline-variant)] last:border-0"
                >
                  <span className="font-medium">{city}</span>
                  <span className="text-data text-[var(--primary)]">{count}</span>
                </li>
              ))}
          </ul>
        </div>

        <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]">
          <h2 className="text-label-bold uppercase text-[var(--secondary)] mb-4">
            Stav projektů
          </h2>
          <ul className="space-y-2">
            {Object.entries(phaseCount).map(([phase, count]) => (
              <li
                key={phase}
                className="flex justify-between items-center py-2 border-b border-[var(--outline-variant)] last:border-0"
              >
                <span className="font-medium capitalize">
                  {phase === "selling"
                    ? "V prodeji"
                    : phase === "construction"
                      ? "Ve výstavbě"
                      : phase === "planning"
                        ? "Plánování"
                        : phase === "completed"
                          ? "Dokončeno"
                          : phase}
                </span>
                <span className="text-data text-[var(--primary)]">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-3 gap-4">
        <ActionCard
          icon="list_alt"
          title="Spravovat projekty"
          text="Přehled všech projektů, detail, deaktivace"
          href="/admin/projekty"
        />
        <ActionCard
          icon="sync"
          title="Sync z Nemovizoru"
          text="Stáhnout čerstvá data z API"
          href="/admin/sync"
        />
        <ActionCard
          icon="open_in_new"
          title="Otevřít web"
          text="Zobrazit veřejnou verzi v novém okně"
          href="/"
          external
        />
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  highlight,
}: {
  icon: string;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-6 rounded-xl border ${
        highlight
          ? "border-[var(--primary-container)] bg-[var(--primary-container)]/10"
          : "border-[var(--outline-variant)] bg-[var(--surface-lowest)]"
      }`}
    >
      <Icon
        name={icon}
        className={highlight ? "text-[var(--primary)]" : "text-[var(--secondary)]"}
        size={24}
        fill={highlight}
      />
      <div className="mt-3 font-headline-md tnum">{value}</div>
      <div className="text-label-sm text-[var(--on-surface-variant)] mt-1">{label}</div>
    </div>
  );
}

function ActionCard({
  icon,
  title,
  text,
  href,
  external,
}: {
  icon: string;
  title: string;
  text: string;
  href: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)] hover:border-[var(--primary-container)] transition-colors group flex items-start gap-4"
    >
      <Icon name={icon} className="text-[var(--primary-container)]" size={28} fill />
      <div className="flex-1">
        <div className="text-label-bold flex items-center gap-1">
          {title}
          {external ? <Icon name="open_in_new" size={14} /> : null}
        </div>
        <div className="text-label-sm text-[var(--on-surface-variant)] mt-1">{text}</div>
      </div>
      <Icon
        name="arrow_forward"
        className="text-[var(--outline)] group-hover:text-[var(--primary)] transition-colors"
        size={20}
      />
    </Link>
  );
}
