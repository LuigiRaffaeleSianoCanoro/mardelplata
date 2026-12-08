// Eventos públicos curados desde Luma — fuente en repo para sync quincenal.
// Ver README.md en esta carpeta. Los JSON se cargan en server via lib/events/load-curated.ts.

export type { CuratedEvent, EventTier } from "./types";

/** Slugs de Luma que nunca deben publicarse (privados, no tech, embudos ajenos). */
export const LUMA_EXCLUDE_SLUGS = new Set([
  "b8qc0zng", // Inauguración PSICOCONECTA Castelli
  "ehqd3ps1", // Martes de Atenea — fuera de scope
  "uj5tsf5b", // Forward Watch Party (Basement MDP) — no aprobado para publicar
  "ot4itlsp", // MdP Data Challenge (16 oct 2026) — cancelado
  "ux0x0sjg", // Meet Team1 — URL vieja eliminada; ahora luma.com/ggrzeglh
  "akwp9rsf", // Especial Fin de Año ATEEZ — fan event, fuera de scope tech
]);

/** Títulos o hosts que indican evento fuera de scope (case-insensitive). */
export const EVENT_EXCLUDE_PATTERNS = [
  /psicoconecta/i,
  /\bpavla\b/i,
  /\bdisro\b/i,
  /builders\s+off\s+the\s+record/i,
  /inauguracion\s+psicoconecta/i,
];

export function lumaSlug(url: string | null | undefined): string | null {
  if (!url) return null;
  const m = url.match(/luma\.com\/(?:event\/)?([a-zA-Z0-9_-]+)/i);
  return m?.[1]?.toLowerCase() ?? null;
}

export function isExcludedEvent(input: {
  title?: string;
  hosts?: string[];
  lumaUrl?: string | null;
  registration_url?: string | null;
}): boolean {
  const slug = lumaSlug(input.lumaUrl ?? input.registration_url);
  if (slug && LUMA_EXCLUDE_SLUGS.has(slug)) return true;

  const haystack = [
    input.title ?? "",
    ...(input.hosts ?? []),
  ].join(" ");
  return EVENT_EXCLUDE_PATTERNS.some((re) => re.test(haystack));
}
