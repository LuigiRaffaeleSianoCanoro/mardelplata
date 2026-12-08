import type { Metadata } from "next";
import { PageFrame } from "@/components/v3/Page";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import CafeDirectory from "@/components/cafes/CafeDirectory";
import CafeSubmitForm from "@/components/cafes/CafeSubmitForm";
import CafeMap from "@/components/cafes/CafeMap";
import { breadcrumbSchema, itemListSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { pageMeta } from "@/lib/seo/site";
import { getCafes, cafeZonas, cafeSlug } from "@/lib/cafes";

// ISR: la data sale de Supabase (vista pública sin cookies). Revalida cada 10 min
// para reflejar votos y altas de la comunidad.
export const revalidate = 600;

export const metadata: Metadata = pageMeta({
  title: "Cafés y coworkings",
  description:
    "Cafés y coworkings de Mar del Plata con WiFi y enchufes que la comunidad confirma. El mapa para trabajar remoto en la costa.",
  path: "/trabajar",
  ogTitle: "Dónde trabajar en Mar del Plata",
  ogEyebrow: "Cafés y coworkings",
});

export default async function TrabajarPage() {
  const cafes = await getCafes();
  const zonas = cafeZonas(cafes);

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
      <main className="trabajar-x">
        <header className="shell-section shell-section--lg">
          <div className="shell-inner shell-inner--narrow" style={{ textAlign: "center" }}>
            <p className="shell-eyebrow">ABRÍ LA LAPTOP DONDE QUIERAS</p>
            <h1 className="shell-title shell-title--xl">
              Dónde trabajar en la <em>costa.</em>
            </h1>
            <p className="shell-lead" style={{ marginInline: "auto" }}>
              Cafés work-friendly y coworkings de Mar del Plata, con WiFi y enchufes verificados por
              la comunidad. ¿Trabajaste en uno? Sumá tu voto y ayudá a los que llegan.
            </p>
          </div>
        </header>

        {cafes.some((c) => c.lat != null && c.lng != null) && (
          <section className="shell-section">
            <div className="shell-inner">
              <Reveal>
                <h2 className="shell-title" style={{ marginBottom: "1rem" }}>En el mapa</h2>
                <CafeMap cafes={cafes} />
              </Reveal>
            </div>
          </section>
        )}

        <section className="shell-section shell-section--soft">
          <div className="shell-inner">
            {cafes.length === 0 ? (
              <p className="bolsa-x-empty">
                Todavía no hay cafés ni coworkings publicados. Si conocés uno con wifi, cargalo acá abajo.
              </p>
            ) : (
              <Reveal>
                <CafeDirectory cafes={cafes} zonas={zonas} />
              </Reveal>
            )}
          </div>
        </section>

        <section className="shell-section">
          <div className="shell-inner shell-inner--narrow">
            <Reveal>
              <CafeSubmitForm />
            </Reveal>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
