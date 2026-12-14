import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  MessagesSquare,
  Building2,
  BriefcaseBusiness,
  Languages,
  ContactRound,
} from "lucide-react";
import { PageFrame } from "@/components/v3/Page";
import checklist from "@/content/primer-trabajo/bundle-checklist.json";
import Progress from "./Progress";

const stages = [
  {
    title: "Armá tu perfil",
    resources: [
      {
        icon: FileText,
        href: "/primer-trabajo/guia/cv",
        title: "Guía de CV",
        detail: "Compará ejemplos y ajustá cómo contás tus proyectos.",
      },
      {
        icon: ContactRound,
        href: "/primer-trabajo/guia/linkedin",
        title: "Guía de LinkedIn",
        detail: "Revisá el titular, el resumen y la experiencia junto con tu CV.",
      },
    ],
  },
  {
    title: "Practicá la entrevista",
    resources: [
      {
        icon: MessagesSquare,
        href: "/primer-trabajo/entrevista-hr",
        title: "En español",
        detail: "Ensayá la primera charla con Recursos Humanos y recibí devoluciones.",
      },
      {
        icon: Languages,
        href: "/primer-trabajo/entrevista-hr-en",
        title: "En inglés",
        detail: "Escuchá respuestas de ejemplo de nivel A2, B1 y B2 para las 12 preguntas.",
      },
    ],
  },
  {
    title: "Buscá oportunidades",
    resources: [
      {
        icon: Building2,
        href: "/primer-trabajo/empresas",
        title: "Directorio de empresas",
        detail: "Explorá empresas de Mar del Plata y opciones remotas en Argentina.",
      },
      {
        icon: BriefcaseBusiness,
        href: "/bolsa",
        title: "Bolsa de trabajo",
        detail: "Entrá con tu cuenta para ver los avisos de la comunidad.",
      },
    ],
  },
];

export default function PrimerTrabajoPage() {
  return (
    <PageFrame>
      <header className="mb-12 grid items-center gap-7 md:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <p className="v3-label mb-4 flex items-center gap-2">
            <span className="v3-dot" aria-hidden /> Empleos · Argentina
          </p>
          <h1 className="v3-display text-[clamp(3.25rem,8vw,6.7rem)]">
            Primer
            <br />
            trabajo <span className="text-muted-foreground">OS</span>
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            ¿Por dónde empezás si nunca trabajaste en tecnología? Revisá tu perfil con la mirada de quien
            selecciona y elegí qué mejorar esta semana.
          </p>
        </div>
        <Progress taskIds={checklist.checklistModules.flatMap((group) => group.items.map(({ id }) => id))} />
      </header>
      {stages.map(({ title, resources }, i) => (
        <section key={title} className="grid gap-5 border-t border-border-strong py-7 md:grid-cols-[1fr_2fr]">
          <h2 className="flex items-baseline gap-4 text-xl font-semibold tracking-tight md:block">
            <span className="v3-label md:mb-2 md:block">0{i + 1}</span>
            {title}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {resources.map(({ title, detail, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                className="group rounded-xl border bg-card p-5 transition-colors hover:border-border-strong hover:bg-accent focus-visible:outline-ring"
              >
                <div className="mb-5 flex items-center justify-between">
                  <Icon size={22} strokeWidth={1.5} aria-hidden />
                  <ArrowUpRight
                    size={18}
                    className="text-muted-foreground group-hover:text-oxido"
                    aria-hidden
                  />
                </div>
                <h3 className="font-semibold tracking-tight">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </PageFrame>
  );
}
