import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/v3/Page";
import CityGuide from "@/components/nomad/CityGuide";
import JsonLd from "@/components/seo/JsonLd";
import SourceTag from "@/components/nomad/SourceTag";
import LangSwitcher from "@/components/nomad/LangSwitcher";
import Faq from "@/components/nomad/Faq";
import { breadcrumbSchema, faqPageSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl } from "@/lib/seo/site";
import { living } from "@/content/nomad";
import { roomixUrl, ROOMIX_PRESETS } from "@/lib/integrations/roomix";

export const metadata: Metadata = {
  title: "Vivir y trabajar remoto en Mar del Plata",
  description:
    "Guía honesta para nómades digitales: costo de vida, internet, barrios y visa en Mar del Plata. Trabajá remoto con vista al mar, en el huso horario de las Américas.",
  alternates: {
    canonical: "/vivir-en-mardelplata",
    languages: {
      es: "/vivir-en-mardelplata",
      en: "/en/live-in-mar-del-plata",
      "x-default": "/vivir-en-mardelplata",
    },
  },
  openGraph: {
    title: "Vivir y trabajar remoto en Mar del Plata — MdPDev",
    description: "Costo de vida, internet, barrios y visa para nómades digitales en la costa atlántica.",
    url: "/vivir-en-mardelplata",
    type: "website",
    images: [ogImageUrl("Vivir en Mar del Plata", "Remoto, con vista al mar")],
  },
};

const ROUTES = [
  { href: "/trabajar", label: "Dónde trabajar", desc: "Cafés y coworkings work-friendly." },
  {
    href: "/vivir-en-mardelplata/visa",
    label: "Visa de nómade",
    desc: "Residencia, requisitos y trámite.",
  },
  { href: "/que-hacer", label: "Qué hacer", desc: "Playas, naturaleza y cultura." },
  { href: "/estudiar", label: "Estudiar", desc: "Carreras tech en la ciudad." },
];

export default function VivirPage() {
  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Vivir en MdP", path: "/vivir-en-mardelplata" },
    ]),
    faqPageSchema(living.faq),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <CityGuide
        guide="vivir"
        intro={living.intro}
        language={
          <LangSwitcher es="/vivir-en-mardelplata" en="/en/live-in-mar-del-plata" current="es" />
        }
        sections={{
          mudanza: "Mudanza",
          costo: "Costo de vida",
          internet: "Internet",
          barrios: "Barrios",
          alquiler: "Alquiler",
          preguntas: "Preguntas frecuentes",
        }}
      >
        <section tabIndex={-1} id="mudanza">
          <div className="shell-inner">
            <h2>Antes de mudarte</h2>
            <ul className="city-highlights mb-6">
              {living.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="shell-grid shell-grid--auto-280">
              {ROUTES.map((r) => (
                <Link key={r.href} href={r.href} className="shell-card">
                  <h3 className="shell-card__title">{r.label}</h3>
                  <p className="shell-card__desc">{r.desc}</p>
                  <span className="shell-link" style={{ marginTop: "0.3rem" }}>
                    Ver <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="costo">
          <div className="shell-inner">
            <h2>Costo de vida</h2>
            <p className="shell-lead">{living.costOfLiving.summary}</p>
            <div className="shell-grid shell-grid--auto-220" style={{ marginTop: "1.2rem" }}>
              {living.costOfLiving.items.map((item) => (
                <div key={item.label} className="shell-card">
                  <span className="shell-card__title">{item.value}</span>
                  <p className="shell-card__desc">{item.label}</p>
                </div>
              ))}
            </div>
            <p className="shell-card__desc" style={{ marginTop: "1rem", fontStyle: "italic" }}>
              {living.costOfLiving.disclaimer}
            </p>
            <div style={{ marginTop: "0.6rem" }}>
              <SourceTag
                source={living.costOfLiving.source}
                asOf={living.costOfLiving.asOf}
                url={living.costOfLiving.sourceUrl}
              />
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="internet">
          <div className="shell-inner">
            <h2>Internet y conectividad</h2>
            <p className="shell-lead">{living.internet.summary}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
              {living.internet.providers.map((p) => (
                <span key={p} className="shell-tag shell-tag--violet">
                  {p}
                </span>
              ))}
            </div>
            <div style={{ marginTop: "0.8rem" }}>
              <SourceTag
                source={living.internet.source}
                asOf={living.internet.asOf}
                url={living.internet.sourceUrl}
              />
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="barrios">
          <div className="shell-inner">
            <h2>Barrios</h2>
            <div className="shell-grid shell-grid--auto-280" style={{ marginTop: "1.4rem" }}>
              {living.neighborhoods.map((n) => (
                <div key={n.name} className="shell-card">
                  <h3 className="shell-card__title">{n.name}</h3>
                  <p className="shell-card__desc">{n.vibe}</p>
                  <p className="shell-card__meta">{n.forWhom}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section tabIndex={-1} id="alquiler">
          <div className="shell-inner">
            <h2>Dónde vivir: encontrá tu alquiler</h2>
            <p className="shell-lead">
              Usamos <strong>Roomix</strong>, el metabuscador inmobiliario con IA nacido en Mar del
              Plata: indexa los principales portales y ordena por relevancia. Tipeá tu búsqueda como si
              chatearas.
            </p>
            <div className="shell-grid shell-grid--auto-280" style={{ marginTop: "1.4rem" }}>
              {ROOMIX_PRESETS.map((p) => (
                <a
                  key={p.preset}
                  className="shell-card"
                  href={roomixUrl({ preset: p.preset })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="shell-card__title">{p.label}</h3>
                  <p className="shell-card__desc">{p.hint}</p>
                  <span className="shell-link" style={{ marginTop: "0.3rem" }}>
                    Buscar en Roomix <span aria-hidden>→</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="shell-card__meta" style={{ marginTop: "0.8rem" }}>
              Roomix es un servicio externo e independiente de MdPDev.
            </p>
          </div>
        </section>

        <section tabIndex={-1} id="preguntas">
          <div className="shell-inner shell-inner--narrow">
            <h2>Preguntas frecuentes</h2>
            <div style={{ marginTop: "1.2rem" }}>
              <Faq items={living.faq} />
            </div>
          </div>
        </section>
      </CityGuide>
    </PageFrame>
  );
}
