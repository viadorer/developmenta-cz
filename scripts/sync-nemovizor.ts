#!/usr/bin/env tsx
/**
 * Sync čerstvých dat z Nemovizor.cz do data/projects.json.
 *
 * Použití:
 *   npm run sync:nemovizor                 # default: featured města
 *   npm run sync:nemovizor -- Praha Brno   # konkrétní města
 *   npm run sync:nemovizor -- --new-only   # jen novostavby
 *   npm run sync:nemovizor -- --limit 50   # počet záznamů na město
 *
 * Vyžaduje NEMOVIZOR_API_KEY v .env.local. Bez klíče skript skončí
 * s instrukcí, jak ho získat (v Nemovizor admin → API klíče).
 */

import fs from "node:fs/promises";
import path from "node:path";

const API_BASE = process.env.NEMOVIZOR_API_BASE ?? "https://api.nemovizor.cz";
const API_KEY = process.env.NEMOVIZOR_API_KEY;

const ROOT = path.resolve(__dirname, "..");
const RAW_FILE = path.join(ROOT, "data", "raw.json");
const OUT_FILE = path.join(ROOT, "data", "projects.json");

const DEFAULT_CITIES = [
  "Praha",
  "Brno",
  "Ostrava",
  "Plzeň",
  "Olomouc",
  "Liberec",
  "Hradec Králové",
  "České Budějovice",
  "Pardubice",
  "Zlín",
];

const NEW_BUILD_CONDITIONS = new Set([
  "novostavba",
  "ve_vystavbe",
  "rozestaveny",
  "projekt",
]);

interface Args {
  cities: string[];
  newOnly: boolean;
  limit: number;
}

function parseArgs(): Args {
  const args = process.argv.slice(2);
  const cities: string[] = [];
  let newOnly = false;
  let limit = 20;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--new-only") newOnly = true;
    else if (a === "--limit") limit = Number(args[++i]) || 20;
    else if (!a.startsWith("--")) cities.push(a);
  }
  return { cities: cities.length ? cities : DEFAULT_CITIES, newOnly, limit };
}

async function fetchCity(city: string, limit: number) {
  const usp = new URLSearchParams({
    listing_type: "sale",
    category: "apartment",
    city,
    country: "cz",
    limit: String(limit),
    sort: "featured",
  });
  const url = `${API_BASE}/v1/properties?${usp.toString()}`;
  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
  });
  if (!res.ok) {
    throw new Error(`Nemovizor API ${res.status} pro ${city}: ${await res.text()}`);
  }
  const json = (await res.json()) as { data: NemovizorRaw[]; total: number };
  return json;
}

interface NemovizorRaw {
  id: string;
  slug: string;
  title: string;
  listing_type: string;
  category: string;
  subtype?: string;
  rooms_label?: string;
  price?: number;
  city?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  area?: number;
  description?: string;
  summary?: string;
  condition?: string;
  energy_rating?: string;
  year_built?: number;
  floor?: number;
  matterport_url?: string;
  image_src?: string;
  image_alt?: string;
  images?: string[];
  balcony?: boolean;
  terrace?: boolean;
  garden?: boolean;
  elevator?: boolean;
  cellar?: boolean;
  garage?: boolean;
  pool?: boolean;
  loggia?: boolean;
  low_energy?: boolean;
  ftv_panels?: boolean;
  solar_panels?: boolean;
  brokers?: {
    id: string;
    name: string;
    photo?: string;
    agency_name?: string;
  } | null;
}

function adapt(p: NemovizorRaw) {
  const cond = (p.condition ?? "").toLowerCase();
  const isNewBuild = NEW_BUILD_CONDITIONS.has(cond);
  const phase =
    cond === "novostavba"
      ? "selling"
      : cond === "ve_vystavbe"
        ? "construction"
        : cond === "rozestaveny" || cond === "pred_rekonstrukci"
          ? "construction"
          : ["po_rekonstrukci", "velmi_dobry", "dobry"].includes(cond)
            ? "completed"
            : "selling";

  const broker = p.brokers ?? null;
  const imagesRaw = (p.images ?? []).filter(Boolean);
  const images = imagesRaw.map((url) => ({ url, title: p.image_alt }));
  if (!images.length && p.image_src) images.push({ url: p.image_src, title: p.image_alt });

  return {
    id: p.id,
    slug: p.slug,
    title: p.title ?? "",
    listingType: "project" as const,
    category: p.category ?? "apartment",
    subtype: p.subtype || p.rooms_label,
    city: p.city ?? "",
    country: p.country ?? "cz",
    price: p.price ?? 0,
    priceCurrency: "czk" as const,
    area: p.area ?? 0,
    description: p.description || p.summary || "",
    coverImage: p.image_src,
    images,
    lat: p.latitude,
    lon: p.longitude,
    brokers: broker
      ? [
          {
            id: broker.id,
            name: broker.name,
            photo: broker.photo,
            agencyName: broker.agency_name,
          },
        ]
      : [],
    isProject: true,
    isNewBuild,
    condition: cond,
    developer: broker?.agency_name ?? "",
    phase,
    unitCount: null,
    availableUnits: null,
    completionDate: null,
    features: [
      ["Balkón", p.balcony],
      ["Terasa", p.terrace],
      ["Zahrada", p.garden],
      ["Výtah", p.elevator],
      ["Sklep", p.cellar],
      ["Garáž", p.garage],
      ["Bazén", p.pool],
      ["Lodžie", p.loggia],
      ["Nízkoenergetický dům", p.low_energy],
      ["Fotovoltaické panely", p.ftv_panels || p.solar_panels],
    ]
      .filter(([, ok]) => ok)
      .map(([name]) => name as string),
    yearBuilt: p.year_built,
    floor: p.floor != null ? `${p.floor}. NP` : null,
    energyClass: p.energy_rating,
    rooms: p.rooms_label,
    matterportUrl: p.matterport_url,
  };
}

async function main() {
  if (!API_KEY) {
    console.error("\nNEMOVIZOR_API_KEY není nastavený.\n");
    console.error("Pro stažení čerstvých dat z Nemovizoru:");
    console.error("  1. Otevři Nemovizor admin (https://nemovizor.cz/admin)");
    console.error("  2. Sekce Vývojář → API klíče → Vytvořit klíč");
    console.error("  3. Zkopíruj klíč do .env.local jako NEMOVIZOR_API_KEY=...");
    console.error("  4. Spusť npm run sync:nemovizor znovu\n");
    process.exit(1);
  }

  const { cities, newOnly, limit } = parseArgs();
  console.log(`\nSync z Nemovizor → ${cities.length} měst, limit ${limit} na město${newOnly ? " (jen novostavby)" : ""}`);

  const allRaw: NemovizorRaw[] = [];
  for (const city of cities) {
    process.stdout.write(`  ${city.padEnd(20)} `);
    try {
      const { data, total } = await fetchCity(city, limit);
      allRaw.push(...data);
      console.log(`OK (${data.length}/${total} celkem)`);
    } catch (e) {
      console.log(`CHYBA: ${(e as Error).message}`);
    }
  }

  // Dedupe by id
  const seen = new Set<string>();
  const unique = allRaw.filter((p) => (seen.has(p.id) ? false : seen.add(p.id)));
  console.log(`\nStáhnuto ${allRaw.length} (po deduplikaci ${unique.length})`);

  const adapted = unique
    .map(adapt)
    .filter((a) => a.price > 0 && (!newOnly || a.isNewBuild));

  await fs.mkdir(path.dirname(RAW_FILE), { recursive: true });
  await fs.writeFile(RAW_FILE, JSON.stringify(unique, null, 2), "utf-8");
  await fs.writeFile(OUT_FILE, JSON.stringify(adapted, null, 2), "utf-8");

  const newBuilds = adapted.filter((a) => a.isNewBuild).length;
  console.log(`\nUloženo:`);
  console.log(`  data/raw.json       (${unique.length} surových záznamů)`);
  console.log(`  data/projects.json  (${adapted.length} adaptovaných, z toho ${newBuilds} novostaveb)\n`);
}

main().catch((e) => {
  console.error("Sync selhal:", e);
  process.exit(1);
});
