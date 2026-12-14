import type { Metadata } from "next";
import { PageFrame } from "@/components/v3/Page";
import GuideSearch from "@/components/nomad/GuideSearch";
import CityGuide from "@/components/nomad/CityGuide";
import JsonLd from "@/components/seo/JsonLd";
import Faq from "@/components/nomad/Faq";
import { breadcrumbSchema, faqPageSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl } from "@/lib/seo/site";
import { activities } from "@/content/nomad";

const QUE_HACER_FAQ = [
  {
    question: "¿Qué hacer en Mar del Plata cuando trabajás remoto?",
    answer:
      "Además de sus playas (Playa Grande, Varese, La Perla), Mar del Plata ofrece naturaleza muy cerca (Laguna y Sierra de los Padres, Bosque Peralta Ramos), una escena gastronómica fuerte en el barrio Güemes y el puerto, y cultura como el Museo MAR y la Villa Victoria Ocampo.",
  },
  {
    question: "¿Qué playas son las mejores en Mar del Plata?",
    answer:
      "Playa Grande es la más icónica, con zona gastronómica y spots de surf cerca. Playa Varese es una caleta protegida de agua más calma, y La Perla es amplia y céntrica.",
  },
];

export const metadata: Metadata = {
  title: "Qué hacer en Mar del Plata",
  description:
    "Playas, naturaleza, gastronomía y cultura en Mar del Plata. Qué hacer cuando cerrás la laptop, pensado para quien trabaja remoto desde la costa.",
  alternates: { canonical: "/que-hacer" },
  openGraph: {
    title: "Qué hacer en Mar del Plata — MdPDev",
    description:
      "Playas, naturaleza, gastronomía y cultura para quien vive y trabaja remoto desde la costa.",
    url: "/que-hacer",
    type: "website",
    images: [ogImageUrl("Qué hacer en Mar del Plata", "Cuando cerrás la laptop")],
  },
};

export default function QueHacerPage() {
  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Qué hacer", path: "/que-hacer" },
    ]),
    faqPageSchema(QUE_HACER_FAQ),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <CityGuide
        guide="planes"
        intro={activities.intro}
        sections={{
          ...Object.fromEntries(
            activities.categories.map((category, i) => [`categoria-${i + 1}`, category.title]),
          ),
          preguntas: "Preguntas frecuentes",
        }}
      >
        <GuideSearch
          label="Buscá un lugar o un plan"
          groups={activities.categories.map((cat, i) => ({
            id: `categoria-${i + 1}`,
            title: cat.title,
            cards: cat.items.map((item) => ({
              name: item.name,
              text: item.description,
              content: (
                <div className="shell-card">
                  <h3 className="shell-card__title">{item.name}</h3>
                  <p className="shell-card__desc">{item.description}</p>
                  <a
                    className="shell-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + ", Mar del Plata, Argentina")}`}
                    aria-label={`Buscar ${item.name} en Google Maps`}
                  >
                    Buscar en Google Maps <span aria-hidden>↗</span>
                  </a>
                </div>
              ),
            })),
          }))}
        />
        <section tabIndex={-1} id="preguntas">
          <div className="shell-inner shell-inner--narrow">
            <h2>Preguntas frecuentes</h2>
            <div style={{ marginTop: "1.2rem" }}>
              <Faq items={QUE_HACER_FAQ} />
            </div>
          </div>
        </section>
      </CityGuide>
    </PageFrame>
  );
}
