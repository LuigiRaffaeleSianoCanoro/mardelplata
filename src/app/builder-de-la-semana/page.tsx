import type { Metadata } from "next";
import Image from "next/image";
import { PageFrame, PageSection } from "@/components/v3/Page";
import { Button } from "@/components/piedra/button";
import { ApplicationComposer } from "@/components/builder-week/ApplicationComposer";
import JsonLd from "@/components/seo/JsonLd";
import TrackedOutboundLink from "@/components/TrackedOutboundLink";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/community";
import { EXAMPLE_WINNERS, REAL_WINNERS } from "@/lib/builder-week/data";
import {
  canShowExampleView,
  formatEditionInstant,
  launchAt,
  resolveBuilderWeekView,
  type BuilderWeekView,
  type BuilderWinner,
} from "@/lib/builder-week/cycle";
import { breadcrumbSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { ogImageUrl, SITE_NAME } from "@/lib/seo/site";

const PATH = "/builder-de-la-semana";

type PageProps = {
  searchParams: Promise<{ vista?: string }>;
};

function exampleEnabled(): boolean {
  return canShowExampleView({
    vercelEnv: process.env.VERCEL_ENV,
    nodeEnv: process.env.NODE_ENV,
  });
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const example = exampleEnabled() && params.vista === "ejemplo";
  const title = example ? "Builder de la semana · vista de ejemplo" : "Builder de la semana";
  const description =
    "Postulate en el grupo de WhatsApp de mardelplata.dev.ar. Cada edición cierra el viernes a las 11:00, hora de Argentina.";
  return {
    title,
    description,
    alternates: { canonical: PATH },
    robots: example ? { index: false, follow: false } : undefined,
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url: PATH,
      type: "website",
      images: [ogImageUrl("Builder de la semana", "Comunidad · Mar del Plata")],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${SITE_NAME}`,
      description,
      images: [ogImageUrl("Builder de la semana", "Comunidad · Mar del Plata")],
    },
  };
}

function statusCopy(view: BuilderWeekView, example: boolean): { label: string; detail: string } {
  if (example) {
    return {
      label: "Vista de ejemplo",
      detail: "Nombres y proyectos ficticios, solo para revisar el archivo en desarrollo.",
    };
  }
  if (view.phase === "prelaunch") {
    return {
      label: "Todavía no abrió",
      detail: "Podés armar el texto y sumarte al grupo.",
    };
  }
  if (view.phase === "open" && view.currentEdition && view.nextCloseAt) {
    return {
      label: `Edición ${view.currentEdition.number} en curso`,
      detail: `Cierra el ${formatEditionInstant(view.nextCloseAt)}. Todavía no hay ganadores.`,
    };
  }
  if (view.currentEdition && view.nextCloseAt) {
    return {
      label: `Edición ${view.currentEdition.number} en curso`,
      detail: `Cierra el ${formatEditionInstant(view.nextCloseAt)}.`,
    };
  }
  return {
    label: "Builder de la semana",
    detail: `La primera edición abre el ${formatEditionInstant(launchAt())}.`,
  };
}

function WinnerList({ winners, example }: { winners: BuilderWinner[]; example: boolean }) {
  if (winners.length === 0) {
    return (
      <p className="rounded-xl border bg-card/60 p-5 text-[15px] leading-relaxed text-muted-foreground">
        Todavía no hay ganadores.
      </p>
    );
  }

  return (
    <ol className="grid gap-3">
      {winners.map((winner) => (
        <li key={`${winner.editionNumber}-${winner.displayName}`} className="rounded-xl border bg-card/70 p-5">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Edición {winner.editionNumber}
            {example || winner.isExample ? " · ejemplo" : ""}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">{winner.displayName}</h3>
          <p className="mt-1 text-[15px] font-medium">{winner.projectName}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{winner.projectSummary}</p>
          {winner.builderLinks.length > 0 ? (
            <p className="mt-2 text-[13px] text-muted-foreground">{winner.builderLinks.join(" · ")}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export default async function BuilderWeekPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const example = exampleEnabled() && params.vista === "ejemplo";
  const view = example
    ? resolveBuilderWeekView({
        now: new Date("2027-01-30T12:00:00-03:00"),
        winners: EXAMPLE_WINNERS,
      })
    : resolveBuilderWeekView({
        now: new Date(),
        winners: REAL_WINNERS,
      });
  const status = statusCopy(view, example);

  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Builder de la semana", path: PATH },
    ]),
  ];

  return (
    <PageFrame>
      <JsonLd schema={schemas} />

      {example ? (
        <p
          role="status"
          className="mb-6 rounded-xl border border-border-strong bg-secondary px-4 py-3 text-[14px] leading-relaxed"
        >
          Vista de ejemplo. Nombres y proyectos ficticios. Solo en desarrollo local.
        </p>
      ) : null}

      <header className="relative isolate mb-8 flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-black px-5 py-7 text-white sm:min-h-80 sm:p-10">
        <Image
          priority
          fill
          alt="Gente de la comunidad programando en mesas durante Merry Shipmas en Mar del Plata, 12 de diciembre de 2026"
          src="/builder-week/merry-sala.webp"
          sizes="(min-width: 1100px) 1052px, 100vw"
          className="-z-20 object-cover object-[center_58%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-black/25 to-transparent" />
        <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
          <span aria-hidden className="v3-dot" />
          Comunidad · Mar del Plata
        </p>
        <h1 className="v3-display max-w-[14ch] text-[clamp(42px,8vw,84px)] text-balance">
          Builder de la semana
        </h1>
        <p className="mt-4 max-w-lg text-pretty text-white/90">
          Cada viernes el grupo destaca un proyecto que alguien mostró funcionando. La postulación y el voto pasan en WhatsApp.
        </p>
      </header>

      <section className="mb-10 rounded-xl border bg-card/70 p-5" aria-labelledby="estado-edicion">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{status.label}</p>
        <h2 id="estado-edicion" className="mt-2 text-2xl font-semibold tracking-tight">
          {view.phase === "prelaunch" && !example
            ? "Primera edición: viernes 15 de enero de 2027, 11:00"
            : view.nextCloseAt
              ? `Cierre: ${formatEditionInstant(view.nextCloseAt)}`
              : "Edición en curso"}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{status.detail}</p>
        <div className="mt-5">
          <Button
            size="xl"
            className="h-12 w-full sm:w-auto"
            render={
              <TrackedOutboundLink
                href={WHATSAPP_COMMUNITY_URL}
                trackSource="builder_week_hero_whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Sumate al WhatsApp
          </Button>
        </div>
      </section>

      <PageSection title="Qué mandar al grupo">
        <ol className="grid gap-3">
          {[
            ["1", "Un video corto del proyecto funcionando"],
            ["2", "Una selfie real"],
            ["3", "Qué hace, qué resuelve y el link si está online"],
            ["4", "Tu recorrido y tus links o arrobas"],
          ].map(([n, text]) => (
            <li key={n} className="flex gap-3 rounded-xl border bg-card/60 px-4 py-3 text-[15px] leading-snug">
              <span className="font-mono text-sm text-muted-foreground">{n}</span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title="Cómo se vota y cuándo cierra">
        <div className="grid gap-4 text-[15px] leading-relaxed text-muted-foreground sm:grid-cols-2">
          <p>
            Se reacciona al mensaje de la postulación. Cada persona cuenta un voto por postulación. Si hay empate, gana quien completó primero.
          </p>
          <p>
            Cada edición va del viernes a las 11:00 al viernes siguiente a las 11:00, hora de Argentina. Si una semana no hay postulaciones completas, esa edición queda sin ganador. Quien gana sale ese mismo viernes en Instagram, X y LinkedIn de mardelplata.dev.ar.
          </p>
        </div>
      </PageSection>

      <PageSection title="Armá tu postulación">
        <ApplicationComposer />
      </PageSection>

      <PageSection title={example ? "Ganadores de ejemplo" : "Ganadores"}>
        <WinnerList winners={view.winners} example={example} />
      </PageSection>

      <PageSection title="En los encuentros">
        <p className="mb-4 text-[15px] leading-relaxed text-muted-foreground">
          Merry Shipmas, Mar del Plata, 12 de diciembre de 2026.
        </p>
        <ul className="grid gap-3 sm:grid-cols-3">
          <li className="overflow-hidden rounded-xl border">
            <Image
              src="/builder-week/merry-mesa.webp"
              alt="Dos personas con notebooks en una mesa; otra filma con el celular durante Merry Shipmas"
              width={1200}
              height={1598}
              sizes="(min-width: 640px) 33vw, 100vw"
              className="h-56 w-full object-cover object-[center_40%] sm:h-64"
            />
          </li>
          <li className="overflow-hidden rounded-xl border">
            <Image
              src="/builder-week/merry-barra.webp"
              alt="Gente trabajando con notebooks en la barra de un espacio durante Merry Shipmas"
              width={1200}
              height={1598}
              sizes="(min-width: 640px) 33vw, 100vw"
              className="h-56 w-full object-cover object-[center_45%] sm:h-64"
            />
          </li>
          <li className="overflow-hidden rounded-xl border">
            <Image
              src="/builder-week/merry-proto.webp"
              alt="Protoboard con sensor ultrasónico y notebooks sobre una mesa de trabajo"
              width={1200}
              height={1598}
              sizes="(min-width: 640px) 33vw, 100vw"
              className="h-56 w-full object-cover object-center sm:h-64"
            />
          </li>
        </ul>
      </PageSection>
    </PageFrame>
  );
}
