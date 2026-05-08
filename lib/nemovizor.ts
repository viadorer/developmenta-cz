import type {
  FilterOptions,
  MapPoint,
  PropertyDetail,
  SearchParams,
  SearchResponse,
  ValuationRequest,
  ValuationResponse,
} from "./types";
import { REAL_LIST, REAL_PROJECTS } from "./seed-data";

const API_BASE = process.env.NEMOVIZOR_API_BASE ?? "https://api.nemovizor.cz";
const API_KEY = process.env.NEMOVIZOR_API_KEY;

// Když není nastavený API klíč, používáme nasazený seed (reálná data z Nemovizoru).
const USE_SEED = !process.env.NEMOVIZOR_API_KEY;
const PROJECTS = REAL_PROJECTS;
const LIST = REAL_LIST;

class NemovizorError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "NemovizorError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (API_KEY) headers["Authorization"] = `Bearer ${API_KEY}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { ...headers, ...(init?.headers as Record<string, string>) },
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new NemovizorError(res.status, `Nemovizor API ${res.status}: ${path}`);
  }
  return (await res.json()) as T;
}

function toQuery(params: Record<string, unknown>): string {
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    if (Array.isArray(v)) {
      if (v.length > 0) usp.set(k, v.join(","));
    } else {
      usp.set(k, String(v));
    }
  }
  const s = usp.toString();
  return s ? `?${s}` : "";
}

function paginate<T>(items: T[], page = 1, limit = 12) {
  const start = (page - 1) * limit;
  const slice = items.slice(start, start + limit);
  return {
    items: slice,
    total: items.length,
    page,
    limit,
    hasMore: start + slice.length < items.length,
  };
}

function applySearchFilters<T extends { city?: string; price: number; area: number; subtype?: string; category: string; isNewBuild?: boolean }>(
  items: T[],
  p: SearchParams,
): T[] {
  return items.filter((x) => {
    if (p.city && !x.city?.toLowerCase().includes(p.city.toLowerCase())) return false;
    if (p.priceMin && x.price < p.priceMin) return false;
    if (p.priceMax && x.price > p.priceMax) return false;
    if (p.areaMin && x.area < p.areaMin) return false;
    if (p.areaMax && x.area > p.areaMax) return false;
    if (p.subtype && p.subtype.length > 0 && !p.subtype.includes(x.subtype ?? "")) return false;
    if (p.category && p.category.length > 0 && !p.category.includes(x.category as never)) return false;
    if (p.newBuildOnly && !x.isNewBuild) return false;
    return true;
  });
}

function sortItems<T extends { price: number; area: number }>(items: T[], sort?: SearchParams["sort"]): T[] {
  const arr = [...items];
  switch (sort) {
    case "price_asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price_desc":
      return arr.sort((a, b) => b.price - a.price);
    case "area_asc":
      return arr.sort((a, b) => a.area - b.area);
    case "area_desc":
      return arr.sort((a, b) => b.area - a.area);
    default:
      return arr;
  }
}

// ─── Public API ──────────────────────────────────────────────────────────────

export async function searchProperties(params: SearchParams = {}): Promise<SearchResponse> {
  if (USE_SEED) {
    const filtered = applySearchFilters(LIST, params);
    const sorted = sortItems(filtered, params.sort);
    return paginate(sorted, params.page ?? 1, params.limit ?? 12);
  }
  return request<SearchResponse>(`/v1/properties${toQuery(params as Record<string, unknown>)}`);
}

export async function getProperty(id: string): Promise<PropertyDetail | null> {
  if (USE_SEED) {
    return PROJECTS.find((p) => p.id === id) ?? null;
  }
  return request<PropertyDetail>(`/v1/properties/${id}`);
}

export async function getPropertyBySlug(slug: string): Promise<PropertyDetail | null> {
  if (USE_SEED) {
    return PROJECTS.find((p) => p.slug === slug) ?? null;
  }
  return request<PropertyDetail>(`/v1/properties/by-slug/${slug}`);
}

export async function getMapPoints(params: SearchParams = {}): Promise<MapPoint[]> {
  if (USE_SEED) {
    return LIST.filter((p) => p.lat && p.lon).map((p) => ({
      id: p.id,
      slug: p.slug,
      lat: p.lat!,
      lon: p.lon!,
      price: p.price,
      priceCurrency: p.priceCurrency,
      category: p.category,
      listingType: p.listingType,
    }));
  }
  return request<MapPoint[]>(`/v1/map-points${toQuery(params as Record<string, unknown>)}`);
}

export async function getFilterOptions(params: Partial<SearchParams> = {}): Promise<FilterOptions> {
  if (USE_SEED) {
    const cities = Array.from(new Set(LIST.map((x) => x.city)));
    const subtypes = Array.from(new Set(LIST.map((x) => x.subtype).filter(Boolean) as string[]));
    return {
      categories: [{ value: "apartment", count: LIST.length }],
      cities: cities.map((c) => ({ value: c, count: LIST.filter((x) => x.city === c).length })),
      subtypes: subtypes.map((s) => ({ value: s, count: LIST.filter((x) => x.subtype === s).length })),
      listingTypes: [{ value: "project", count: LIST.length }],
      countries: [{ value: "cz", count: LIST.length }],
      priceRange: { min: Math.min(...LIST.map((x) => x.price)), max: Math.max(...LIST.map((x) => x.price)) },
      areaRange: { min: Math.min(...LIST.map((x) => x.area)), max: Math.max(...LIST.map((x) => x.area)) },
    };
  }
  return request<FilterOptions>(`/v1/filter-options${toQuery(params as Record<string, unknown>)}`);
}

export async function aiSearch(query: string): Promise<SearchParams> {
  if (USE_SEED) {
    // Velmi jednoduchý mock: rozpozná Praha/Brno/Ostrava + ceny + dispozice
    const params: SearchParams = { listingType: "project" };
    const q = query.toLowerCase();
    if (q.includes("praha")) params.city = "Praha";
    else if (q.includes("brno")) params.city = "Brno";
    else if (q.includes("ostrava")) params.city = "Ostrava";
    const subtypeMatch = q.match(/\b([1-5]\+kk|[1-5]\+1)\b/);
    if (subtypeMatch) params.subtype = [subtypeMatch[1]];
    const priceMax = q.match(/do\s+(\d+)\s*(m|mil|milion)/);
    if (priceMax) params.priceMax = Number(priceMax[1]) * 1_000_000;
    return params;
  }
  return request<SearchParams>(`/v1/ai-search`, {
    method: "POST",
    body: JSON.stringify({ query }),
  });
}

export async function createValuation(data: ValuationRequest): Promise<ValuationResponse> {
  if (USE_SEED) {
    const base = data.area * 95_000;
    return {
      id: `mock-${Date.now()}`,
      estimateMin: Math.round(base * 0.9),
      estimateMax: Math.round(base * 1.15),
      currency: "czk",
      status: "pending",
    };
  }
  return request<ValuationResponse>(`/v1/valuations`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getBrokerContact(id: string): Promise<{ id: string; phone?: string; email?: string }> {
  if (USE_SEED) {
    return { id, phone: "+420 777 123 456", email: "david@developmenta.cz" };
  }
  return request(`/v1/brokers/${id}/contact`);
}

export { NemovizorError, USE_SEED };
