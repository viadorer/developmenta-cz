import Link from "next/link";
import { AiSearch } from "@/components/ai-search";
import { PropertyCard } from "@/components/property-card";
import { Icon } from "@/components/icon";
import { searchProperties } from "@/lib/nemovizor";

export default async function HomePage() {
  const featured = await searchProperties({
    listingType: "project",
    newBuildOnly: true,
    limit: 4,
    sort: "featured",
  });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[640px] md:h-[760px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=2400&q=85"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="font-display text-white drop-shadow-md mb-4">
            Budoucnost bydlení začíná zde
          </h1>
          <p className="text-body-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Pečlivě vybrané developerské projekty z celé České republiky. Najděte si nový
            domov nebo investici v novostavbě — přímo od ověřených developerů.
          </p>

          <div className="max-w-3xl mx-auto">
            <AiSearch onLight />
          </div>
        </div>
      </section>

      {/* Trust stats */}
      <section className="bg-[var(--surface-lowest)] py-12 border-b border-[var(--outline-variant)]">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <Stat value="120+" label="Aktivních projektů" />
          <Stat value="14" label="Měst po celém Česku" />
          <Stat value="AI" label="Chytré vyhledávání" />
          <Stat value="24/7" label="Hlídací pes nabídek" />
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container-x">
          <h2 className="font-headline-lg mb-10">Hledáte nemovitost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <CategoryCard
              icon="apartment"
              title="Byty"
              text="Novostavby v metropolích i krajských městech"
              href="/projekty?category=apartment"
            />
            <CategoryCard
              icon="home"
              title="Rodinné domy"
              text="Vily, řadovky a townhousy v rezidenčních projektech"
              href="/projekty?category=house"
            />
            <CategoryCard
              icon="landscape"
              title="Pozemky"
              text="Stavební a komerční parcely k nové výstavbě"
              href="/projekty?category=land"
            />
            <CategoryCard
              icon="business"
              title="Komerční"
              text="Kanceláře, retail i sklady v nových projektech"
              href="/projekty?category=commercial"
            />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="py-20 bg-[var(--surface-low)]">
        <div className="container-x">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-headline-lg">Nejnovější nabídky</h2>
              <p className="text-body-md text-[var(--on-surface-variant)] mt-2">
                Aktuální projekty v naší kurátorské nabídce
              </p>
            </div>
            <Link
              href="/projekty"
              className="hidden md:inline-flex items-center gap-1 text-label-bold uppercase text-[var(--primary)] hover:underline"
            >
              Zobrazit vše <Icon name="arrow_forward" size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.items.map((p) => (
              <PropertyCard key={p.id} item={p} />
            ))}
          </div>

          <div className="md:hidden text-center mt-10">
            <Link href="/projekty" className="btn btn-outline">
              Zobrazit všechny projekty
            </Link>
          </div>
        </div>
      </section>

      {/* 3-step process */}
      <section className="py-20 bg-[var(--surface-lowest)]">
        <div className="container-x grid grid-cols-1 lg:grid-cols-3 gap-10">
          <Step
            num="1"
            title="Najděte nemovitost"
            text="Procházejte aktuální nabídky z celé ČR. Filtry, mapa i AI vyhledávání pro maximální komfort."
            cta="Procházet projekty"
            href="/projekty"
          />
          <Step
            num="2"
            title="Zjistěte reálnou cenu"
            text="Odhad tržní hodnoty zdarma do 24 hodin. Bez závazků, jen přesná data pro vaše rozhodování."
            cta="Získat odhad"
            href="/ocenit"
          />
          <Step
            num="3"
            title="Spojte se s makléřem"
            text="Ověření makléři, kteří projekty osobně znají. Přímý kontakt bez prostředníků a robotů."
            cta="Kontakt"
            href="/kontakt"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container-x text-center">
          <h2 className="font-headline-lg mb-4">
            Prodáváte nemovitost?
          </h2>
          <p className="text-body-lg text-[var(--on-surface-variant)] mb-10 max-w-2xl mx-auto">
            Spočítáme vám tržní cenu zdarma a do 24 hodin. Bez závazků, jen přesná data.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/ocenit" className="btn btn-primary">
              Spočítat cenu nemovitosti
            </Link>
            <Link href="/kontakt" className="btn btn-outline">
              Najít makléře
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-headline-lg text-[var(--primary)] mb-1 tnum">{value}</div>
      <div className="text-label-bold uppercase text-[var(--on-surface-variant)]">
        {label}
      </div>
    </div>
  );
}

function CategoryCard({
  icon,
  title,
  text,
  href,
}: {
  icon: string;
  title: string;
  text: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="card card-hover bg-[var(--surface-lowest)] p-6 hover:border-[var(--primary-container)] group"
    >
      <div className="flex justify-between items-start mb-4">
        <Icon name={icon} className="text-[var(--primary-container)]" size={32} fill />
        <Icon
          name="arrow_forward"
          className="text-[var(--outline)] group-hover:text-[var(--primary)] transition-colors"
          size={20}
        />
      </div>
      <h3 className="font-headline-md mb-1">{title}</h3>
      <p className="text-body-md text-[var(--on-surface-variant)]">{text}</p>
    </Link>
  );
}

function Step({
  num,
  title,
  text,
  cta,
  href,
}: {
  num: string;
  title: string;
  text: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="bg-[var(--primary-container)] text-[var(--on-primary-container)] w-12 h-12 flex items-center justify-center rounded-lg font-headline-md font-bold">
        {num}
      </div>
      <h3 className="font-headline-md">{title}</h3>
      <p className="text-body-md text-[var(--on-surface-variant)]">{text}</p>
      <Link
        href={href}
        className="text-label-bold uppercase text-[var(--primary)] flex items-center gap-1 group"
      >
        {cta}
        <Icon
          name="arrow_forward"
          size={18}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}
