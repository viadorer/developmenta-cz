import { Icon } from "@/components/icon";

const DEFAULT_CITIES = [
  "Praha", "Brno", "Ostrava", "Plzeň", "Olomouc",
  "Liberec", "Hradec Králové", "České Budějovice", "Pardubice", "Zlín",
];

export default async function SyncPage() {
  const apiKeySet = !!process.env.NEMOVIZOR_API_KEY;

  let lastSync: { mtime: string; count: number } | null = null;
  try {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const file = path.join(process.cwd(), "data", "projects.json");
    const stat = await fs.stat(file);
    const data = JSON.parse(await fs.readFile(file, "utf-8")) as unknown[];
    lastSync = { mtime: stat.mtime.toISOString(), count: data.length };
  } catch {
    // ignore
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display mb-2">Sync z Nemovizor</h1>
        <p className="text-body-md text-[var(--on-surface-variant)]">
          Stáhne čerstvá data z Nemovizor REST API a uloží do{" "}
          <code className="bg-[var(--surface-variant)] px-1.5 py-0.5 rounded text-label-sm">
            data/projects.json
          </code>
          .
        </p>
      </div>

      {/* Status */}
      <div
        className={`p-6 rounded-xl border ${
          apiKeySet
            ? "border-[var(--primary-container)] bg-[var(--primary-container)]/10"
            : "border-[var(--outline-variant)] bg-[var(--surface-lowest)]"
        }`}
      >
        <div className="flex items-center gap-3 mb-2">
          <Icon
            name={apiKeySet ? "check_circle" : "warning"}
            className={apiKeySet ? "text-[var(--primary)]" : "text-[var(--on-surface-variant)]"}
            fill
          />
          <span className="text-label-bold uppercase">
            {apiKeySet ? "API klíč nastavený" : "API klíč chybí"}
          </span>
        </div>
        <p className="text-body-md text-[var(--on-surface-variant)]">
          {apiKeySet
            ? "Sync skript se připojí k Nemovizor API a stáhne data podle zadaných měst."
            : "Bez API klíče se sync neprovede. Nastav NEMOVIZOR_API_KEY v .env.local."}
        </p>
      </div>

      {/* Last sync */}
      {lastSync ? (
        <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]">
          <h2 className="text-label-bold uppercase text-[var(--secondary)] mb-3">
            Poslední sync
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-label-sm text-[var(--on-surface-variant)] mb-1">
                Datum a čas
              </div>
              <div className="text-data tnum">
                {new Date(lastSync.mtime).toLocaleString("cs-CZ")}
              </div>
            </div>
            <div>
              <div className="text-label-sm text-[var(--on-surface-variant)] mb-1">
                Počet projektů
              </div>
              <div className="text-data tnum text-[var(--primary)]">{lastSync.count}</div>
            </div>
          </div>
        </div>
      ) : null}

      {/* How to */}
      <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]">
        <h2 className="text-label-bold uppercase text-[var(--secondary)] mb-4">
          Spuštění sync z terminálu
        </h2>
        <ol className="space-y-4 text-body-md">
          <Step n={1} title="Otevři terminál v projektové složce" />
          <Step n={2} title="Spusť npm run sync:nemovizor">
            <pre className="bg-[var(--on-surface)] text-[var(--surface)] p-4 rounded-lg text-label-sm font-mono mt-2 overflow-x-auto">
              <code>{`# default: 10 měst, 20 záznamů na město
npm run sync:nemovizor

# konkrétní města
npm run sync:nemovizor -- Praha Brno Ostrava

# jen novostavby
npm run sync:nemovizor -- --new-only

# s vlastním limitem
npm run sync:nemovizor -- --limit 50 Praha`}</code>
            </pre>
          </Step>
          <Step n={3} title="Restartuj dev server">
            <pre className="bg-[var(--on-surface)] text-[var(--surface)] p-4 rounded-lg text-label-sm font-mono mt-2 overflow-x-auto">
              <code>npm run dev</code>
            </pre>
          </Step>
        </ol>
      </div>

      {/* Cities targeted */}
      <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]">
        <h2 className="text-label-bold uppercase text-[var(--secondary)] mb-4">
          Default města
        </h2>
        <div className="flex flex-wrap gap-2">
          {DEFAULT_CITIES.map((c) => (
            <span
              key={c}
              className="px-3 py-1.5 rounded-full bg-[var(--surface-variant)] text-label-sm"
            >
              {c}
            </span>
          ))}
        </div>
        <p className="text-label-sm text-[var(--on-surface-variant)] mt-3">
          Tato sada se použije pokud nezadáš konkrétní města jako argumenty.
        </p>
      </div>

      {!apiKeySet ? (
        <div className="bg-[var(--surface-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]">
          <h2 className="text-label-bold uppercase text-[var(--secondary)] mb-4">
            Jak získat API klíč
          </h2>
          <ol className="space-y-2 text-body-md list-decimal pl-5">
            <li>
              Přihlaš se do Nemovizor adminu na{" "}
              <a
                href="https://nemovizor.cz/admin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary)] underline"
              >
                nemovizor.cz/admin
              </a>
            </li>
            <li>Otevři sekci Vývojář → API klíče</li>
            <li>
              Vytvoř nový klíč se scopy <code>read:properties</code> a{" "}
              <code>write:webhooks</code>
            </li>
            <li>
              Zkopíruj klíč a vlož do <code>.env.local</code> jako{" "}
              <code>NEMOVIZOR_API_KEY=…</code>
            </li>
            <li>Restartuj dev server</li>
          </ol>
        </div>
      ) : null}
    </div>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--primary-container)] text-[var(--on-primary-container)] flex items-center justify-center text-label-bold">
        {n}
      </div>
      <div className="flex-1">
        <div className="text-label-bold">{title}</div>
        {children}
      </div>
    </li>
  );
}
