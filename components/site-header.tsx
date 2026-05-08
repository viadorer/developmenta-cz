"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icon";

const NAV = [
  { href: "/projekty", label: "Projekty" },
  { href: "/mapa", label: "Mapa" },
  { href: "/ocenit", label: "Ocenit nemovitost" },
  { href: "/o-nas", label: "O nás" },
  { href: "/kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[var(--surface)] border-b border-[var(--outline-variant)] shadow-sm">
      <nav className="container-x flex items-center justify-between h-20">
        <div className="flex items-center gap-12">
          <Link
            href="/"
            className="font-headline-md font-bold text-[var(--on-surface)] flex items-center gap-2"
          >
            <Icon name="corporate_fare" fill className="text-[var(--primary-container)]" size={28} />
            Developmenta
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {NAV.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-label-bold uppercase pb-1 transition-colors ${
                    active
                      ? "text-[var(--primary)] border-b-2 border-[var(--primary-container)]"
                      : "text-[var(--on-surface-variant)] hover:text-[var(--primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/kontakt"
            className="hidden lg:inline text-label-bold uppercase text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
          >
            Klientská zóna
          </Link>
          <Link href="/projekty" className="btn btn-primary">
            Najít projekt
          </Link>
        </div>
      </nav>
    </header>
  );
}
