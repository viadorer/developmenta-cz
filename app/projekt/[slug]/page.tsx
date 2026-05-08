import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BentoGallery } from "@/components/bento-gallery";
import { InquiryForm } from "@/components/inquiry-form";
import { Icon } from "@/components/icon";
import { getPropertyBySlug } from "@/lib/nemovizor";
import { formatArea, formatDate, formatPhase, formatPrice } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getPropertyBySlug(slug);
  if (!project) return { title: "Projekt nenalezen" };
  return {
    title: project.title,
    description: project.description?.slice(0, 160),
    openGraph: {
      title: project.title,
      description: project.description?.slice(0, 160),
      images: project.coverImage ? [project.coverImage] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getPropertyBySlug(slug);
  if (!project) notFound();

  const phaseLabel = project.phase ? formatPhase(project.phase).toUpperCase() : undefined;

  return (
    <div className="container-x py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-label-sm text-[var(--on-surface-variant)] mb-6">
        <Link href="/" className="hover:text-[var(--primary)]">
          Domů
        </Link>
        <Icon name="chevron_right" size={14} />
        <Link href="/projekty" className="hover:text-[var(--primary)]">
          Projekty
        </Link>
        <Icon name="chevron_right" size={14} />
        <span className="text-label-bold uppercase text-[var(--primary)]">
          {project.title}
        </span>
      </nav>

      {/* Bento gallery */}
      <BentoGallery images={project.images} title={project.title} badge={phaseLabel} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        {/* Left content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Title + location */}
          <div>
            <h1 className="font-display mb-2">{project.title}</h1>
            <div className="flex items-center gap-2 text-[var(--on-surface-variant)]">
              <Icon name="location_on" size={20} />
              <span className="text-body-md">{project.city}</span>
              {project.developer ? (
                <>
                  <span className="opacity-50">·</span>
                  <span className="text-body-md">{project.developer}</span>
                </>
              ) : null}
            </div>
          </div>

          {/* Price + key specs */}
          <div className="bg-[var(--surface-low)] p-6 rounded-xl border border-[var(--outline-variant)] flex flex-wrap justify-between items-center gap-6">
            <div>
              <p className="text-label-bold uppercase text-[var(--secondary)] mb-1">
                Cena od
              </p>
              <p className="font-headline-lg text-[var(--primary)] tnum">
                {formatPrice(project.price, project.priceCurrency)}
              </p>
            </div>
            <div className="flex gap-8 flex-wrap">
              <KeySpec icon="square_foot" value={formatArea(project.area)} />
              <KeySpec icon="king_bed" value={project.subtype ?? "—"} />
              {project.energyClass ? (
                <KeySpec icon="energy_program_saving" value={`Třída ${project.energyClass}`} />
              ) : null}
              {project.completionDate ? (
                <KeySpec icon="event" value={formatDate(project.completionDate)} />
              ) : null}
            </div>
          </div>

          {/* Description */}
          {project.description ? (
            <section className="space-y-4">
              <h2 className="font-headline-md">O projektu</h2>
              <p className="text-body-lg text-[var(--on-surface-variant)] leading-relaxed">
                {project.description}
              </p>
            </section>
          ) : null}

          {/* Investment box */}
          <section className="bg-[var(--surface-variant)] p-8 rounded-xl space-y-6 border border-[var(--outline-variant)]">
            <h2 className="font-headline-md flex items-center gap-2">
              <Icon name="trending_up" className="text-[var(--primary)]" />
              Investiční potenciál
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-label-bold uppercase text-[var(--secondary)] mb-2">
                  Roční výnos
                </h3>
                <div className="flex items-end gap-2">
                  <span className="font-display text-[var(--on-surface)]">5,2 %</span>
                  <span className="text-body-md text-[var(--secondary)] mb-2">odhad</span>
                </div>
              </div>
              <div>
                <h3 className="text-label-bold uppercase text-[var(--secondary)] mb-2">
                  Růst lokality
                </h3>
                <div className="flex items-end gap-2">
                  <span className="font-display text-[var(--on-surface)]">+8,4 %</span>
                  <span className="text-body-md text-[var(--secondary)] mb-2">12 měs.</span>
                </div>
              </div>
            </div>
            <ul className="space-y-3 border-t border-[var(--outline-variant)] pt-6">
              {(project.features ?? [
                "Atraktivní lokalita s vysokou poptávkou po pronájmu",
                "Výborná dopravní dostupnost",
                "Energetický standard A — nízké provozní náklady",
              ]).slice(0, 4).map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Icon name="check_circle" className="text-[var(--primary)] mt-0.5" />
                  <p className="text-body-md">{f}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Map */}
          <section className="space-y-4">
            <h2 className="font-headline-md">Lokalita</h2>
            <div className="h-[400px] w-full bg-[var(--surface-variant)] rounded-xl overflow-hidden relative border border-[var(--outline-variant)]">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--surface-variant) 25%, transparent 25%, transparent 50%, var(--surface-variant) 50%, var(--surface-variant) 75%, transparent 75%, transparent)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[var(--surface-lowest)] p-4 rounded-lg shadow-lg flex items-center gap-2">
                  <Icon name="location_on" className="text-[var(--primary)]" fill />
                  <span className="text-label-bold">{project.city}</span>
                </div>
              </div>
              {project.lat && project.lon ? (
                <Link
                  href={`/mapa?lat=${project.lat}&lon=${project.lon}&zoom=14`}
                  className="btn btn-onyx absolute bottom-4 right-4"
                >
                  <Icon name="map" size={18} />
                  Otevřít na mapě
                </Link>
              ) : null}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 self-start">
          <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] p-6 rounded-xl shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-[var(--primary-container)]/30 border-2 border-[var(--primary-container)] flex items-center justify-center overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80"
                  alt="Makléř"
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <h3 className="font-headline-md">David Choc</h3>
                <p className="text-label-sm text-[var(--secondary)]">
                  Specialista na novostavby
                </p>
              </div>
            </div>

            <a
              href="tel:+420777123456"
              className="btn btn-primary w-full mb-2"
            >
              <Icon name="call" size={20} />
              +420 777 123 456
            </a>
            <a
              href="mailto:david@developmenta.cz"
              className="btn btn-outline w-full mb-6"
            >
              <Icon name="calendar_today" size={20} />
              Domluvit prohlídku
            </a>

            <div className="border-t border-[var(--outline-variant)] pt-6">
              <InquiryForm propertyTitle={project.title} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function KeySpec({ icon, value }: { icon: string; value: string }) {
  return (
    <div className="text-center min-w-[80px]">
      <Icon name={icon} className="text-[var(--secondary)] mb-1" size={24} />
      <p className="text-label-bold tnum">{value}</p>
    </div>
  );
}
