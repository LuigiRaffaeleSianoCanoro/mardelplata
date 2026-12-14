import DirectoryHero from "@/components/discovery/DirectoryHero";
import FeedCard from "@/components/blog/FeedCard";
import type { FeedItem } from "@/lib/feeds/types";
import { PageFrame } from "@/components/v3/Page";

// Server component. Por ahora hay solo dos lecturas curadas — items
// hardcodeados aca. Cuando haya mas voces locales republicando volvemos
// al agregador (getAggregatedFeed + FEED_SOURCES).

export const revalidate = 1800;

export const metadata = {
  title: "Lectura",
  description:
    "Lecturas curadas de la red de mar del plata.",
};

const ITEMS: FeedItem[] = [
  {
    source: "xmcp",
    sourceLabel: "xmcp",
    sourceKind: "rss",
    title: "How to build an MCP App",
    url: "https://xmcp.dev/blog/mcp-apps",
    publishedAt: "2026-04-15T00:00:00.000Z",
    excerpt:
      "Learn how to build an MCP app using xmcp out-of-the-box support.",
  },
  {
    source: "luigipavla",
    sourceLabel: "Substack",
    sourceKind: "substack",
    title:
      "Pavla: la plataforma argentina que está transformando la gestión clínica de psicólogos con IA",
    url: "https://luigipavla.substack.com/p/pavla-la-plataforma-argentina-que",
    publishedAt: "2026-04-10T00:00:00.000Z",
    excerpt:
      "En un contexto donde los profesionales de la salud mental enfrentan cada vez más carga administrativa, Pavla emerge como una solución tecnológica diseñada para optimizar el tiempo clínico de psicólog@s y permitirles concentrarse en lo que realmente importa.",
    author: "Luigi Pavla",
  },
];

export default async function BlogPage() {
  const items = ITEMS;

  return (
    <PageFrame>
      <DirectoryHero eyebrow="Lecturas de la comunidad" photo="mesa"
        title="Lo que la red está leyendo"
        description="Elegimos artículos de quienes hacen tecnología. Cada enlace abre la publicación original en otra pestaña." />
      {items.length === 0 && <p>Por ahora no hay lecturas curadas.</p>}
      {items.map((item) => (
        <FeedCard key={item.url} item={item} />
      ))}
    </PageFrame>
  );
}
