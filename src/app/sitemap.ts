import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";
import { companies } from "@/content/nomad";
import { pressItems } from "@/content/prensa/items";
import { getCafes, cafeSlug } from "@/lib/cafes";
import { getCuratedPublicEvents } from "@/lib/events";
import { getPublishedPedidos, getPublishedStartups } from "@/lib/marketplace";

// Metadata route de Next 15. Rutas públicas estáticas + fecha dinámica de
// /eventos según el último evento publicado. A medida que se sumen rutas-entidad
// (/empresas/[slug], /trabajar/[slug]) se generan acá desde su fuente.
// Ver docs/nomad-it-hub/04-seo.md §1 y §3.

interface StaticRoute {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  /** hreflang alternates (ES/EN) para rutas con par traducido. */
  languages?: Record<string, string>;
}

const STATIC_ROUTES: StaticRoute[] = [
  { path: "/", changeFrequency: "daily", priority: 1.0 },
  { path: "/eventos", changeFrequency: "weekly", priority: 0.9 },
  {
    path: "/vivir-en-mardelplata",
    changeFrequency: "monthly",
    priority: 0.9,
    languages: { es: "/vivir-en-mardelplata", en: "/en/live-in-mar-del-plata", "x-default": "/vivir-en-mardelplata" },
  },
  { path: "/vivir-en-mardelplata/visa", changeFrequency: "monthly", priority: 0.7 },
  { path: "/trabajar", changeFrequency: "weekly", priority: 0.8 },
  { path: "/que-hacer", changeFrequency: "monthly", priority: 0.6 },
  {
    path: "/invertir",
    changeFrequency: "monthly",
    priority: 0.9,
    languages: { es: "/invertir", en: "/en/invest", "x-default": "/invertir" },
  },
  {
    path: "/en/invest",
    changeFrequency: "monthly",
    priority: 0.8,
    languages: { es: "/invertir", en: "/en/invest", "x-default": "/invertir" },
  },
  {
    path: "/en/live-in-mar-del-plata",
    changeFrequency: "monthly",
    priority: 0.8,
    languages: { es: "/vivir-en-mardelplata", en: "/en/live-in-mar-del-plata", "x-default": "/vivir-en-mardelplata" },
  },
  { path: "/empresas", changeFrequency: "weekly", priority: 0.9 },
  { path: "/estudiar", changeFrequency: "monthly", priority: 0.7 },
  { path: "/bolsa", changeFrequency: "daily", priority: 0.8 },
  { path: "/marketplace", changeFrequency: "weekly", priority: 0.7 },
  { path: "/marketplace/startups", changeFrequency: "weekly", priority: 0.6 },
  { path: "/marketplace/pedidos", changeFrequency: "weekly", priority: 0.6 },
  { path: "/proyectos", changeFrequency: "weekly", priority: 0.7 },
  { path: "/red/ideas", changeFrequency: "weekly", priority: 0.5 },
  { path: "/red/modulos", changeFrequency: "weekly", priority: 0.5 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.6 },
  { path: "/prensa", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo", changeFrequency: "monthly", priority: 0.7 },
  { path: "/primer-trabajo/diagnostico", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo/plan", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo/empresas", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo/entrevista-hr", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo/entrevista-hr-en", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo/guia/cv", changeFrequency: "monthly", priority: 0.5 },
  { path: "/primer-trabajo/guia/linkedin", changeFrequency: "monthly", priority: 0.5 },
  { path: "/reglamento", changeFrequency: "yearly", priority: 0.3 },
  { path: "/codigo-de-conducta", changeFrequency: "yearly", priority: 0.4 },
  { path: "/brand", changeFrequency: "yearly", priority: 0.3 },
  { path: "/marketing-kit", changeFrequency: "yearly", priority: 0.3 },
];

function latestEventDate(): Date | null {
  return getCuratedPublicEvents().reduce<Date | null>((acc, event) => {
    const date = new Date(event.date);
    if (Number.isNaN(date.getTime())) return acc;
    return !acc || date > acc ? date : acc;
  }, null);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const eventsLastMod = latestEventDate();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    ...((route.path === "/" || route.path === "/eventos") && eventsLastMod
      ? { lastModified: eventsLastMod }
      : {}),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.languages
      ? {
          alternates: {
            languages: Object.fromEntries(
              Object.entries(route.languages).map(([lang, p]) => [lang, absoluteUrl(p)]),
            ),
          },
        }
      : {}),
  }));

  // Rutas-entidad de empresas (curadas en JSON; se generan desde su fuente).
  const companyEntries: MetadataRoute.Sitemap = companies.companies.map((c) => ({
    url: absoluteUrl(`/empresas/${c.slug}`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Rutas-entidad de cafés/coworkings (desde Supabase, vista cafes_public).
  const cafes = await getCafes();
  const cafeEntries: MetadataRoute.Sitemap = cafes.map((c) => ({
    url: absoluteUrl(`/trabajar/${cafeSlug(c.name)}`),
    lastModified: new Date(c.updated_at),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const [publishedStartups, publishedPedidos] = await Promise.all([
    getPublishedStartups(),
    getPublishedPedidos(),
  ]);
  const marketplaceStartupEntries: MetadataRoute.Sitemap = publishedStartups.map((s) => ({
    url: absoluteUrl(`/marketplace/startups/${s.slug}`),
    ...(s.published_at ? { lastModified: new Date(s.published_at) } : {}),
    changeFrequency: "weekly",
    priority: 0.5,
  }));
  const marketplacePedidoEntries: MetadataRoute.Sitemap = publishedPedidos.map((p) => ({
    url: absoluteUrl(`/marketplace/pedidos/${p.id}`),
    ...(p.published_at ? { lastModified: new Date(p.published_at) } : {}),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const prensaEntries: MetadataRoute.Sitemap = pressItems.map((item) => ({
    url: absoluteUrl(`/prensa/${item.id}`),
    lastModified: new Date(`${item.date}T12:00:00Z`),
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  return [
    ...staticEntries,
    ...companyEntries,
    ...cafeEntries,
    ...prensaEntries,
    ...marketplaceStartupEntries,
    ...marketplacePedidoEntries,
  ];
}
