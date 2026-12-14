import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame, PageHero, PageSection } from "@/components/v3/Page";
import PressCard from "@/components/prensa/PressCard";
import { Archive } from "@/components/v3/Archive";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl } from "@/lib/seo/site";
import { getAllPressItems, getPressEventTags, hasArchive } from "@/content/prensa";

export const metadata: Metadata = {
  title: "Prensa e histórico de la comunidad",
  description:
    "Archivo público de notas periodísticas sobre Mar del Plata Dev, sus eventos y alianzas. Incluye enlaces a los medios y copias de respaldo disponibles.",
  alternates: { canonical: "/prensa" },
  openGraph: {
    title: "Prensa e histórico — Mar del Plata Dev",
    description:
      "Notas de medios locales y gacetillas oficiales sobre la comunidad tech de Mar del Plata, con archivo de respaldo.",
    url: "/prensa",
    type: "website",
    images: [ogImageUrl("Prensa e histórico", "Archivo de la comunidad")],
  },
};

export default function PrensaPage() {
  const items = getAllPressItems();
  const topics = getPressEventTags();
  const archivedCount = items.filter((item) => hasArchive(item)).length;

  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Prensa", path: "/prensa" },
    ]),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <PageHero
        photo="mesa"
        eyebrow="Archivo de prensa"
        title="Lo que dicen los medios"
        description="Buscá una nota sobre la comunidad por título, tema o medio. Cuando hay una copia de respaldo, la marcamos con la etiqueta Archivo."
      />

      <PageSection title="Notas por tema">
        <Archive
          topics={topics}
          placeholder="Buscá una nota o un medio"
          filter="Todos los medios"
          entries={items.map((item) => ({
            id: item.id,
            category: item.outlet,
            tags: item.events,
            text: [
              item.title,
              item.outletTitle,
              item.excerpt,
              ...topics.filter((t) => item.events.some((e) => e === t.tag)).map((t) => t.label),
            ].join(" "),
            card: <PressCard item={item} />,
          }))}
        />
      </PageSection>

      <p className="font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
        {items.length} notas · {archivedCount} con archivo en el sitio ·{" "}
        <Link href="/" className="normal-case tracking-normal hover:text-foreground">
          Volver al inicio
        </Link>
      </p>
    </PageFrame>
  );
}
