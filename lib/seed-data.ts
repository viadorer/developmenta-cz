// Reálná data z Nemovizor.cz, stažená přes Nemovizor API.
// Refresh: spusť `npm run sync:nemovizor`.
import seed from "@/data/projects.json";
import type { PropertyDetail, PropertyListItem } from "./types";

export const REAL_PROJECTS: PropertyDetail[] = seed as unknown as PropertyDetail[];

export const REAL_LIST: PropertyListItem[] = REAL_PROJECTS.map((p) => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  listingType: p.listingType,
  category: p.category,
  subtype: p.subtype,
  city: p.city,
  country: p.country,
  price: p.price,
  priceCurrency: p.priceCurrency,
  area: p.area,
  description: p.description,
  coverImage: p.coverImage,
  images: p.images,
  lat: p.lat,
  lon: p.lon,
  brokers: p.brokers,
  isProject: p.isProject,
  isNewBuild: p.isNewBuild,
  condition: p.condition,
  developer: p.developer,
  phase: p.phase,
  unitCount: p.unitCount,
  availableUnits: p.availableUnits,
  completionDate: p.completionDate,
}));
