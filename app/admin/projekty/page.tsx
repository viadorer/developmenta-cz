import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icon";
import { searchProperties } from "@/lib/nemovizor";
import { formatArea, formatPhase, formatPrice } from "@/lib/format";

export default async function AdminProjectsPage() {
  const all = await searchProperties({ listingType: "project", limit: 1000 });

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display mb-2">Projekty</h1>
          <p className="text-body-md text-[var(--on-surface-variant)]">
            Všechny záznamy v lokálním seedu. Pro úpravu obsahu pracujte v Nemovizor admin.
          </p>
        </div>
        <Link href="/admin/sync" className="btn btn-primary">
          <Icon name="sync" size={18} />
          Sync nyní
        </Link>
      </div>

      <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-xl overflow-hidden">
        <table className="w-full text-body-md">
          <thead>
            <tr className="border-b border-[var(--outline-variant)] bg-[var(--surface-low)]">
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Foto</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Projekt</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Lokalita</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Cena</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Plocha</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Stav</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Typ</th>
              <th className="text-left text-label-bold uppercase text-[var(--secondary)] p-4">Akce</th>
            </tr>
          </thead>
          <tbody>
            {all.items.map((p) => (
              <tr
                key={p.id}
                className="border-b border-[var(--outline-variant)] last:border-0 hover:bg-[var(--surface-low)]/50"
              >
                <td className="p-4">
                  <div className="relative w-16 h-12 rounded overflow-hidden bg-[var(--surface-variant)]">
                    {p.coverImage ? (
                      <Image
                        src={p.coverImage}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-label-bold line-clamp-1 max-w-xs">{p.title}</div>
                  <div className="text-label-sm text-[var(--on-surface-variant)]">
                    {p.brokers?.[0]?.name ?? "—"}
                  </div>
                </td>
                <td className="p-4">{p.city}</td>
                <td className="p-4 tnum">{formatPrice(p.price, p.priceCurrency)}</td>
                <td className="p-4 tnum">{formatArea(p.area)}</td>
                <td className="p-4">
                  <span className="badge badge-onyx">{formatPhase(p.phase)}</span>
                </td>
                <td className="p-4">
                  {p.isNewBuild ? (
                    <span className="badge badge-gold">Novostavba</span>
                  ) : (
                    <span className="text-label-sm text-[var(--on-surface-variant)]">
                      {p.condition || "—"}
                    </span>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Link
                      href={`/projekt/${p.slug}`}
                      target="_blank"
                      className="text-[var(--primary)] hover:underline text-label-sm flex items-center gap-1"
                    >
                      <Icon name="visibility" size={16} />
                      Náhled
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
