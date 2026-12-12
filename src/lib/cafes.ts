// Capa de datos de cafés/coworkings (F3, convergido sobre Supabase).
// Lee de la vista `cafes_public` (cafes + señales agregadas de cafe_votes).
// Ver scripts/015_cafes_public_view.sql y docs/nomad-it-hub/02-feature-plan.md §F3.

import { createPublicClient } from "@/lib/supabase/public";

export type CafeKind = "cafe" | "cowork";
export type CafeSource = "seed" | "community";

export interface Cafe {
  id: string;
  name: string;
  address: string | null;
  neighborhood: string | null;
  lat: number | null;
  lng: number | null;
  google_place_id: string | null;
  google_rating: number | null;
  google_reviews_count: number | null;
  maps_url: string | null;
  source: CafeSource;
  kind: CafeKind;
  description: string | null;
  created_at: string;
  updated_at: string;
  votes_total: number;
  score: number;
  wifi_yes: number;
  power_yes: number;
  seating_yes: number;
  quiet_yes: number;
}

/** Slug estable derivado del nombre (la tabla no tiene columna slug). */
export function cafeSlug(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Etiqueta legible del tipo. */
export function cafeKindLabel(kind: CafeKind): string {
  return kind === "cowork" ? "Coworking" : "Café";
}

/** Zonas únicas presentes (para el filtro). */
export function cafeZonas(cafes: Cafe[]): string[] {
  const set = new Set<string>();
  for (const c of cafes) if (c.neighborhood) set.add(c.neighborhood);
  return Array.from(set).sort((a, b) => a.localeCompare(b, "es"));
}

const CAFE_COLUMNS =
  "id, name, address, neighborhood, lat, lng, google_place_id, google_rating, google_reviews_count, maps_url, source, kind, description, created_at, updated_at";

type CafeRow = Omit<
  Cafe,
  "votes_total" | "score" | "wifi_yes" | "power_yes" | "seating_yes" | "quiet_yes"
>;

type VoteRow = {
  cafe_id: string;
  vote: number;
  has_wifi: boolean;
  has_power: boolean;
  good_seating: boolean;
  is_quiet: boolean;
};

/**
 * La vista `cafes_public` es la lectura normal. En producción el GRANT de
 * esa vista no está para `anon` (401), aunque `cafes` y `cafe_votes` sí se
 * pueden leer. El fallback arma las mismas columnas públicas, sin `added_by`
 * ni `user_id`.
 */
async function getCafesFromTables(): Promise<Cafe[]> {
  const supabase = createPublicClient();
  const [cafesRes, votesRes] = await Promise.all([
    supabase.from("cafes").select(CAFE_COLUMNS).order("name", { ascending: true }),
    supabase
      .from("cafe_votes")
      .select("cafe_id, vote, has_wifi, has_power, good_seating, is_quiet"),
  ]);
  if (cafesRes.error || !cafesRes.data) return [];

  const byCafe = new Map<
    string,
    { votes_total: number; score: number; wifi_yes: number; power_yes: number; seating_yes: number; quiet_yes: number }
  >();
  for (const vote of (votesRes.data ?? []) as VoteRow[]) {
    const acc = byCafe.get(vote.cafe_id) ?? {
      votes_total: 0,
      score: 0,
      wifi_yes: 0,
      power_yes: 0,
      seating_yes: 0,
      quiet_yes: 0,
    };
    acc.votes_total += 1;
    acc.score += Number(vote.vote) || 0;
    if (vote.has_wifi) acc.wifi_yes += 1;
    if (vote.has_power) acc.power_yes += 1;
    if (vote.good_seating) acc.seating_yes += 1;
    if (vote.is_quiet) acc.quiet_yes += 1;
    byCafe.set(vote.cafe_id, acc);
  }

  return (cafesRes.data as CafeRow[]).map((cafe) => {
    const signals = byCafe.get(cafe.id);
    return {
      ...cafe,
      lat: cafe.lat == null ? null : Number(cafe.lat),
      lng: cafe.lng == null ? null : Number(cafe.lng),
      google_rating: cafe.google_rating == null ? null : Number(cafe.google_rating),
      votes_total: signals?.votes_total ?? 0,
      score: signals?.score ?? 0,
      wifi_yes: signals?.wifi_yes ?? 0,
      power_yes: signals?.power_yes ?? 0,
      seating_yes: signals?.seating_yes ?? 0,
      quiet_yes: signals?.quiet_yes ?? 0,
    };
  });
}

/** Trae todos los cafés publicados, ordenados por nombre. */
export async function getCafes(): Promise<Cafe[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("cafes_public")
    .select("*")
    .order("name", { ascending: true });
  if (!error && data) return data as Cafe[];
  return getCafesFromTables();
}

/** Busca un café por su slug derivado (dataset chico → match en memoria). */
export async function getCafeBySlug(slug: string): Promise<Cafe | null> {
  const cafes = await getCafes();
  return cafes.find((c) => cafeSlug(c.name) === slug) ?? null;
}
