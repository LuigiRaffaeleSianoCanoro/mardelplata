import type { Metadata } from "next";
import { PageFrame } from "@/components/v3/Page";
import DirectoryHero from "@/components/discovery/DirectoryHero";
import JsonLd from "@/components/seo/JsonLd";
import SourceTag from "@/components/nomad/SourceTag";
import CompanyDirectory from "@/components/nomad/CompanyDirectory";
import { breadcrumbSchema, itemListSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl } from "@/lib/seo/site";
import { companies, companySectors } from "@/content/nomad";

// Contacto B2B por LinkedIn (sin WhatsApp como CTA).
const CONTACT_URL = "https://www.linkedin.com/company/mardelplata-dev";

export const metadata: Metadata = {
  title: "Empresas de tecnología en Mar del Plata",
  description:
    "Directorio del ecosistema tech de Mar del Plata: empresas de software, inteligencia artificial, agtech, e-commerce y más. El polo tech de la costa atlántica.",
  alternates: { canonical: "/empresas" },
  openGraph: {
    title: "Empresas de tecnología en Mar del Plata — MdPDev",
    description:
      "Directorio del ecosistema tech: software, IA, agtech, e-commerce y más.",
    url: "/empresas",
    type: "website",
    images: [ogImageUrl("Empresas tech de Mar del Plata", "El ecosistema, en un mapa")],
  },
};

export default function EmpresasPage() {
  const sectors = companySectors();
  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Empresas", path: "/empresas" },
    ]),
    itemListSchema(
      companies.companies.map((c) => ({ name: c.name, path: `/empresas/${c.slug}` })),
    ),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <DirectoryHero photo="puerto" eyebrow="Directorio local" title="Empresas tech de la costa" description={companies.intro} />
      <CompanyDirectory companies={companies.companies} sectors={sectors} />
      <div className="my-8 grid gap-2">
        {companies.sources.map((s) => (
          <SourceTag key={s.url} source={s.label} url={s.url} asOf={companies.updatedAt} />
        ))}
      </div>
      <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl border bg-card p-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">¿Falta tu empresa?</h2>
          <p className="mt-2 text-muted-foreground">Si tenés una empresa tech en Mar del Plata, escribinos por LinkedIn.</p>
        </div>
        <a className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground" href={CONTACT_URL} target="_blank" rel="noopener noreferrer">Sumar mi empresa</a>
      </section>
    </PageFrame>
  );
}
