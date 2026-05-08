import Link from "next/link";
import { Icon } from "@/components/icon";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--surface-low)] border-t border-[var(--outline-variant)] mt-20">
      <div className="container-x py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="font-headline-md font-bold text-[var(--on-surface)] flex items-center gap-2"
            >
              <Icon name="corporate_fare" fill className="text-[var(--primary-container)]" size={28} />
              Developmenta
            </Link>
            <p className="text-body-md text-[var(--on-surface-variant)] pr-6">
              Pečlivě vybíráme nové developerské projekty v Česku. Jen ty, na které bychom se
              sami šli podívat.
            </p>
            <div className="flex gap-2">
              <SocialLink icon="public" />
              <SocialLink icon="mail" />
              <SocialLink icon="share" />
            </div>
          </div>

          <FooterCol title="Projekty">
            <FooterLink href="/projekty">Všechny projekty</FooterLink>
            <FooterLink href="/mapa">Mapa</FooterLink>
            <FooterLink href="/projekty?city=Praha">Praha</FooterLink>
            <FooterLink href="/projekty?city=Brno">Brno</FooterLink>
          </FooterCol>

          <FooterCol title="Služby">
            <FooterLink href="/ocenit">Ocenění nemovitosti</FooterLink>
            <FooterLink href="/poradna">Poradna</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/pro-developery">Pro developery</FooterLink>
          </FooterCol>

          <div>
            <h4 className="text-label-bold uppercase text-[var(--primary)] mb-4">
              Newsletter
            </h4>
            <p className="text-label-sm text-[var(--on-surface-variant)] mb-3">
              Získejte přístup k novým projektům jako první.
            </p>
            <form className="flex gap-1">
              <input
                type="email"
                className="input flex-1"
                placeholder="vas@email.cz"
                style={{ padding: "8px 12px", fontSize: "14px" }}
              />
              <button className="btn btn-onyx" style={{ padding: "8px 16px" }}>
                Odebírat
              </button>
            </form>
          </div>
        </div>

        <div className="divider mt-12 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-label-sm text-[var(--on-surface-variant)]">
          <p>© {new Date().getFullYear()} Developmenta · Data z Nemovizor.cz</p>
          <div className="flex gap-6">
            <Link href="/podminky" className="hover:text-[var(--primary)]">Podmínky</Link>
            <Link href="/soukromi" className="hover:text-[var(--primary)]">Ochrana soukromí</Link>
            <Link href="/cookies" className="hover:text-[var(--primary)]">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-label-bold uppercase text-[var(--primary)] mb-4">{title}</h4>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-body-md text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}

function SocialLink({ icon }: { icon: string }) {
  return (
    <a
      href="#"
      className="w-9 h-9 rounded-full bg-[var(--surface-lowest)] border border-[var(--outline-variant)] flex items-center justify-center text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:border-[var(--primary-container)] transition-colors"
    >
      <Icon name={icon} size={18} />
    </a>
  );
}
