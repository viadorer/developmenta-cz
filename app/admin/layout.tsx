import Link from "next/link";
import { Icon } from "@/components/icon";

export const metadata = {
  title: "Admin",
  description: "Developmenta — administrace",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--surface-low)]">
      <div className="container-x py-12">
        <header className="flex items-center justify-between mb-10 pb-6 border-b border-[var(--outline-variant)]">
          <div>
            <div className="text-label-bold uppercase text-[var(--secondary)] mb-1">
              Administrace
            </div>
            <Link href="/admin" className="font-headline-md font-bold flex items-center gap-2">
              <Icon name="corporate_fare" fill className="text-[var(--primary-container)]" size={28} />
              Developmenta · Admin
            </Link>
          </div>
          <nav className="flex items-center gap-6 text-label-bold uppercase">
            <Link href="/admin" className="hover:text-[var(--primary)]">Přehled</Link>
            <Link href="/admin/projekty" className="hover:text-[var(--primary)]">Projekty</Link>
            <Link href="/admin/sync" className="hover:text-[var(--primary)]">Sync</Link>
            <Link href="/" className="text-[var(--on-surface-variant)] hover:text-[var(--primary)]">
              <Icon name="open_in_new" size={16} className="mr-1" />
              Web
            </Link>
          </nav>
        </header>
        {children}
      </div>
    </div>
  );
}
