import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/v3/Page";
import JsonLd from "@/components/seo/JsonLd";
import SourceTag from "@/components/nomad/SourceTag";
import { breadcrumbSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { companies, companyBySlug, type Company } from "@/content/nomad";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return companies.companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = companyBySlug(slug);
  if (!company) return { title: "Empresa no encontrada" };
  return {
    title: `${company.name} — empresa tech en Mar del Plata`,
    description: `${company.name}: ${company.tagline}. Parte del ecosistema tecnológico de Mar del Plata.`,
    alternates: { canonical: `/empresas/${company.slug}` },
    openGraph: {
      title: `${company.name} — MdPDev`,
      description: company.tagline,
      url: `/empresas/${company.slug}`,
      type: "profile",
    },
  };
}

function organizationSchema(company: Company): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    ...(company.website ? { url: company.website } : {}),
    ...(company.founded ? { foundingDate: String(company.founded) } : {}),
    ...(company.neighborhood
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: company.neighborhood,
            addressLocality: "Mar del Plata",
            addressRegion: "Buenos Aires",
            addressCountry: "AR",
          },
        }
      : {}),
    areaServed: { "@type": "City", name: "Mar del Plata" },
    knowsAbout: company.sectors,
  };
}

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params;
  const company = companyBySlug(slug);
  if (!company) notFound();

  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Empresas", path: "/empresas" },
      { name: company.name, path: `/empresas/${company.slug}` },
    ]),
    organizationSchema(company),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <Link href="/empresas" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:underline">
        <span aria-hidden>←</span> Volver al directorio
      </Link>
      <article className="mt-6 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-12">
        <div>
          <h1 className="v3-display text-[clamp(2.5rem,6vw,5.5rem)] [overflow-wrap:anywhere]">{company.name}</h1>
          <p className="mt-5 text-xl leading-snug tracking-tight md:text-2xl">{company.tagline}</p>
          <div className="my-5 flex flex-wrap gap-2">
            {company.sectors.map((s) => (
              <span key={s} className="rounded-lg border bg-card px-3 py-1 text-sm">{s}</span>
            ))}
            {company.exports && <span className="flex items-center gap-2 px-2 text-sm"><span className="v3-dot" aria-hidden /> Exporta servicios</span>}
          </div>
          <p className="mb-5 border-t pt-6 leading-relaxed text-muted-foreground">{company.description}</p>
          <SourceTag source={company.source} asOf={companies.updatedAt} url={company.sourceUrl} />
        </div>
        <aside className="grid content-start gap-5 self-start rounded-xl border bg-card p-6">
          <div>
            <h2 className="v3-label mb-2">Ubicación</h2>
            <p>{[company.neighborhood, "Mar del Plata"].filter(Boolean).join(", ")}</p>
          </div>
          {company.founded && (
            <div>
              <h2 className="v3-label mb-2">Desde</h2>
              <p>{company.founded}</p>
            </div>
          )}
          {company.website && (
            <a className="rounded-lg bg-primary p-3 text-center text-sm font-medium text-primary-foreground" href={company.website} target="_blank" rel="noopener noreferrer">
              Visitar sitio web <span aria-hidden>↗</span>
            </a>
          )}
        </aside>
      </article>
    </PageFrame>
  );
}
