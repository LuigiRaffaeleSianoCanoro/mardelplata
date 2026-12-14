import type { Metadata } from "next";
import { PageFrame } from "@/components/v3/Page";
import CityGuide from "@/components/nomad/CityGuide";
import JsonLd from "@/components/seo/JsonLd";
import StatCard from "@/components/nomad/StatCard";
import LangSwitcher from "@/components/nomad/LangSwitcher";
import Faq from "@/components/nomad/Faq";
import { breadcrumbSchema, faqPageSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl } from "@/lib/seo/site";
import { cityStats } from "@/content/nomad";

// Contacto B2B por LinkedIn (sin WhatsApp como CTA).
const CONTACT_URL = "https://www.linkedin.com/company/mardelplata-dev";
const ATICMA_URL = "https://www.aticma.org.ar/";

export const metadata: Metadata = {
  title: "Invertir en tecnología en Mar del Plata",
  description:
    "Por qué instalar tu empresa de tecnología en Mar del Plata: 3er polo tech de Argentina y 1er clúster de IA del país. 200+ empresas, 10.000+ talentos, USD 600M de facturación (fuente: ATICMA).",
  alternates: {
    canonical: "/invertir",
    languages: { es: "/invertir", en: "/en/invest", "x-default": "/invertir" },
  },
  openGraph: {
    title: "Invertir en tecnología en Mar del Plata — MdPDev",
    description:
      "3er polo tecnológico de Argentina y 1er clúster de IA. Talento, costos competitivos y calidad de vida costera.",
    url: "/invertir",
    type: "website",
    images: [ogImageUrl("Invertí en el tech de la costa", "El polo de IA frente al mar")],
  },
};

export default function InvertirPage() {
  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Invertir", path: "/invertir" },
    ]),
    faqPageSchema(cityStats.faq),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <CityGuide
        guide="invertir"
        intro="Mar del Plata es el tercer polo tecnológico de Argentina y el primer clúster de inteligencia artificial del país. Talento que se renueva, costos competitivos en dólares y calidad de vida costera, en el huso horario de las Américas."
        language={<LangSwitcher es="/invertir" en="/en/invest" current="es" />}
        actions={
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="shell-btn-primary"
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hablemos
            </a>
            <a className="shell-btn-ghost" href={ATICMA_URL} target="_blank" rel="noopener noreferrer">
              Conocé ATICMA
            </a>
          </div>
        }
        sections={{
          cifras: "Cifras",
          ventajas: "Ventajas",
          casos: "Casos",
          preguntas: "Preguntas frecuentes",
          contacto: "Contacto",
        }}
      >
        <section tabIndex={-1} id="cifras">
          <div className="shell-inner">
            <h2>Los números del polo</h2>
            <p className="shell-lead" style={{ marginBottom: "1.6rem" }}>
              {cityStats.intro}
            </p>
            <div className="shell-grid shell-grid--auto-220">
              {cityStats.stats.map((s) => (
                <StatCard
                  key={s.label}
                  value={s.value}
                  label={s.label}
                  detail={s.detail}
                  source={s.source}
                  asOf={s.asOf}
                  sourceUrl={s.sourceUrl}
                />
              ))}
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="ventajas">
          <div className="shell-inner">
            <h2>¿Por qué Mar del Plata?</h2>
            <div className="shell-grid shell-grid--auto-280" style={{ marginTop: "1.4rem" }}>
              {cityStats.reasons.map((r) => (
                <div key={r.title} className="shell-card">
                  <h3 className="shell-card__title">{r.title}</h3>
                  <p className="shell-card__desc">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="casos">
          <div className="shell-inner">
            <h2>Casos que ya escalaron desde acá</h2>
            <div className="shell-grid shell-grid--auto-280" style={{ marginTop: "1.4rem" }}>
              {cityStats.cases.map((c) => (
                <a
                  key={c.name}
                  className="shell-card"
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="shell-card__title">{c.name}</h3>
                  <p className="shell-card__desc">{c.description}</p>
                  <span className="shell-card__meta">{c.source} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="preguntas">
          <div className="shell-inner shell-inner--narrow">
            <h2>Preguntas frecuentes</h2>
            <div style={{ marginTop: "1.2rem" }}>
              <Faq items={cityStats.faq} />
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="contacto">
          <div className="shell-inner shell-inner--narrow" style={{ textAlign: "center" }}>
            <h2>¿Pensás traer tu empresa a la costa?</h2>
            <p className="shell-lead" style={{ marginInline: "auto" }}>
              Conectamos con la comunidad, las universidades y ATICMA. Escribinos y te ayudamos a
              aterrizar en el ecosistema.
            </p>
            <div style={{ marginTop: "1.4rem" }}>
              <a
                className="shell-btn-primary"
                href={CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hablemos por LinkedIn
              </a>
            </div>
          </div>
        </section>
      </CityGuide>
    </PageFrame>
  );
}
