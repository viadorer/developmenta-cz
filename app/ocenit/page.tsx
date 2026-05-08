import Link from "next/link";
import { ValuationForm } from "@/components/valuation-form";
import { Icon } from "@/components/icon";

export const metadata = {
  title: "Ocenit nemovitost",
  description: "Bezplatný odhad tržní ceny vaší nemovitosti během 24 hodin.",
};

export default function ValuationPage() {
  return (
    <div className="container-x py-12">
      <nav className="flex items-center gap-1 text-label-sm text-[var(--on-surface-variant)] mb-6">
        <Link href="/" className="hover:text-[var(--primary)]">
          Domů
        </Link>
        <Icon name="chevron_right" size={14} />
        <span className="text-label-bold uppercase text-[var(--primary)]">
          Ocenit nemovitost
        </span>
      </nav>

      <div className="grid lg:grid-cols-[1fr_320px] gap-12 mb-12 items-end">
        <div className="max-w-2xl">
          <span className="badge badge-soft mb-5">Zdarma · Do 24 hodin</span>
          <h1 className="font-display mb-4">
            Kolik vaše nemovitost <span className="text-[var(--primary)]">opravdu stojí</span>?
          </h1>
          <p className="text-body-lg text-[var(--on-surface-variant)]">
            Stačí pár základních údajů. Hned dostanete cenové rozpětí podle reálných
            transakcí ve vašem okolí. Podrobnou tržní analýzu vám pošleme do 24 hodin.
          </p>
        </div>

        <ul className="space-y-3">
          <Check>Odhad od certifikovaných odhadců</Check>
          <Check>Tržní data z reálných transakcí</Check>
          <Check>Bez nutnosti návštěvy</Check>
          <Check>100 % nezávazné</Check>
        </ul>
      </div>

      <ValuationForm />
    </div>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5 text-body-md">
      <Icon name="check_circle" className="text-[var(--primary)]" fill />
      {children}
    </li>
  );
}
