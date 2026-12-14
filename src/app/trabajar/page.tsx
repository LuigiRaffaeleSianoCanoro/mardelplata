import type { Metadata } from "next";
import { PageFrame } from "@/components/v3/Page";
import CityGuide from "@/components/nomad/CityGuide";
import JsonLd from "@/components/seo/JsonLd";
import CafeDirectory from "@/components/cafes/CafeDirectory";
import CafeSubmitForm from "@/components/cafes/CafeSubmitForm";
import CafeMap from "@/components/cafes/CafeMap";
import { breadcrumbSchema, itemListSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl } from "@/lib/seo/site";
import { getCafes, cafeZonas, cafeSlug } from "@/lib/cafes";

// ISR: la data sale de Supabase (vista pública sin cookies). Revalida cada 10 min
// para reflejar votos y altas de la comunidad.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Dónde trabajar en Mar del Plata: cafés y coworkings",
  description:
    "Cafés work-friendly y espacios de coworking en Mar del Plata, con WiFi y enchufes verificados por la comunidad. El mapa para nómades digitales y remote workers de la costa.",
  alternates: { canonical: "/trabajar" },
  openGraph: {
    title: "Dónde trabajar en Mar del Plata — MdPDev",
    description: "Cafés work-friendly y coworkings con WiFi, verificados por la comunidad.",
    url: "/trabajar",
    type: "website",
    images: [ogImageUrl("Dónde trabajar en Mar del Plata", "Cafés y coworkings work-friendly")],
  },
};

export default async function TrabajarPage() {
  const cafes = await getCafes();
  const zonas = cafeZonas(cafes);
  const hasMap = cafes.some((c) => c.lat != null && c.lng != null);

  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Trabajar", path: "/trabajar" },
    ]),
    itemListSchema(cafes.map((c) => ({ name: c.name, path: `/trabajar/${cafeSlug(c.name)}` }))),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <CityGuide
        guide="trabajar"
        intro="Cafés work-friendly y coworkings de Mar del Plata, con WiFi y enchufes verificados por la comunidad. ¿Trabajaste en uno? Sumá tu voto y ayudá a los que llegan."
        sections={{ ...(hasMap ? { mapa: "Mapa" } : {}), lugares: "Lugares", sumar: "Sumá un lugar" }}
      >
        {hasMap && (
          <section tabIndex={-1} id="mapa">
            <div className="shell-inner">
              <h2 style={{ marginBottom: "1rem" }}>En el mapa</h2>
              <CafeMap cafes={cafes} />
            </div>
          </section>
        )}

        <section tabIndex={-1} id="lugares">
          <div className="shell-inner">
            <h2>Cafés y coworkings</h2>
            {cafes.length === 0 ? (
              <p className="bolsa-x-empty">Por ahora no hay lugares para mostrar. Si conocés uno, podés proponerlo abajo.</p>
            ) : (
              <CafeDirectory cafes={cafes} zonas={zonas} />
            )}
          </div>
        </section>

        <section tabIndex={-1} id="sumar">
          <div className="shell-inner shell-inner--narrow">
            <h2>Sumá un lugar</h2>
            <CafeSubmitForm />
          </div>
        </section>
      </CityGuide>
    </PageFrame>
  );
}
