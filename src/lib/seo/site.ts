// Constantes globales del sitio para SEO. Fuente única de verdad para URL
// canónica, nombre y descripción de marca. Ver docs/nomad-it-hub/04-seo.md.

import type { Metadata } from "next";
import { COMMUNITY_SOCIAL } from "@/lib/community";

export const SITE_URL = "https://mardelplata.dev.ar";

export const SITE_NAME = "mardelplata.dev.ar";

export const SITE_LEGAL_NAME = "mardelplata.dev.ar — Comunidad dev de Mar del Plata";

export const SITE_DESCRIPTION =
  "El Club Tech de Mar del Plata: meetups, hackathons, empleos y lo que sale en los medios.";

export const SITE_LOCALE = "es_AR";

export const SITE_LOGO = `${SITE_URL}/brand/mardelplata-dev-ar-icon-512.png`;

// Perfiles que resuelven hoy. La company page de LinkedIn
// (COMMUNITY_SOCIAL.linkedin) responde 404 desde diciembre 2026: no entra
// a sameAs hasta que exista la URL real.
export const SITE_SOCIALS: string[] = [COMMUNITY_SOCIAL.instagram, COMMUNITY_SOCIAL.x];

/** Construye una URL absoluta a partir de un path relativo ("/eventos"). */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return new URL(path, SITE_URL).toString();
}

/**
 * URL de la OG image dinámica (ver src/app/api/og/route.tsx). Relativa: Next la
 * resuelve a absoluta con metadataBase. Ver docs/nomad-it-hub/06-audit-qa-plan.md (S1).
 */
export function ogImageUrl(title: string, eyebrow?: string): string {
  const params = new URLSearchParams({ title });
  if (eyebrow) params.set("eyebrow", eyebrow);
  return `/api/og?${params.toString()}`;
}

/** Corta en un espacio para títulos y descriptions. */
export function clampMeta(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const space = sliced.lastIndexOf(" ");
  const base = space > 24 ? sliced.slice(0, space) : sliced;
  return `${base.trimEnd()}…`;
}

/**
 * Metadata de una ruta pública: canonical propio, og:url de esa ruta y
 * placa OG. El layout raíz no fija canonical ni og:url, así que cada
 * página que se indexa tiene que pasar por acá.
 */
export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogEyebrow?: string;
  ogDescription?: string;
  languages?: Record<string, string>;
  locale?: "es_AR" | "en_US";
  noIndex?: boolean;
  absoluteTitle?: boolean;
  type?: "website" | "article" | "profile";
}): Metadata {
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;
  const image = ogImageUrl(ogTitle, input.ogEyebrow);
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: input.path,
      ...(input.languages ? { languages: input.languages } : {}),
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: input.path,
      siteName: SITE_NAME,
      locale: input.locale ?? (input.path.startsWith("/en/") ? "en_US" : "es_AR"),
      type: input.type ?? "website",
      images: [{ url: image, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [image],
    },
    ...(input.noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
