/**
 * Marca: siempre «mardelplata.dev.ar». Algunas fuentes externas (títulos de
 * Luma) traen el dominio sin «.ar»; lo normalizamos al mostrar, sin tocar
 * los JSON fuente.
 */
export const BRAND = "mardelplata.dev.ar";
export const BRAND_NAME = "mardelplata";
export const BRAND_TLD = ".dev.ar";

/** Tamaño de la comunidad: el único número de miembros que se muestra. */
export const COMMUNITY_SIZE_LABEL = "~700";

const BARE_DOMAIN = /mardelplata\.dev(?!\.ar)(?![\w.-]*\.[a-z])/gi;
const DOTTED_BRAND = /mardelplata\.dev\.ar/gi;

export function brandify(text: string): string;
export function brandify(text: string | null | undefined): string | null;
export function brandify(text: string | null | undefined): string | null {
  if (text == null) return null;
  return text
    .replace(DOTTED_BRAND, BRAND)
    .replace(BARE_DOMAIN, BRAND)
    // «Meet Team1 x mardelplata…» → «Meet Team1 × mardelplata…»
    .replace(/(\S) x (?=mardelplata\.dev)/gi, "$1 × ");
}

/** True cuando el lugar es solo el nombre de la ciudad, sin sede distinta. */
export function samePlaceName(a?: string | null, b?: string | null): boolean {
  const norm = (value: string) =>
    value
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  if (!a?.trim() || !b?.trim()) return false;
  return norm(a) === norm(b);
}
