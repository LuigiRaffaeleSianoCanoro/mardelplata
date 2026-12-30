/** Ciclo semanal de Builder de la semana. Sin base de datos. */

export const BUILDER_WEEK_TZ = "America/Argentina/Buenos_Aires";

/** Viernes 15/01/2027, 11:00 hora de Argentina. */
export const FIRST_EDITION_START_ISO = "2027-01-15T11:00:00-03:00";

export const EDITION_MS = 7 * 24 * 60 * 60 * 1000;

export type BuilderWeekPhase = "prelaunch" | "open" | "with_winners";

export interface BuilderWinner {
  editionNumber: number;
  displayName: string;
  projectName: string;
  projectSummary: string;
  projectUrl: string | null;
  builderLinks: string[];
  announcedAt: string;
  /** true solo en la vista de ejemplo fuera de producción. */
  isExample: boolean;
}

export interface EditionWindow {
  number: number;
  startsAt: Date;
  endsAt: Date;
}

export interface BuilderWeekView {
  phase: BuilderWeekPhase;
  launchAt: Date;
  currentEdition: EditionWindow | null;
  nextCloseAt: Date | null;
  winners: BuilderWinner[];
}

export interface ApplicationDraft {
  builderName: string;
  projectName: string;
  whatItDoes: string;
  whatItSolves: string;
  projectUrl: string;
  background: string;
  links: string;
}

export function launchAt(): Date {
  return new Date(FIRST_EDITION_START_ISO);
}

export function editionAt(now: Date): EditionWindow | null {
  const start = launchAt().getTime();
  const t = now.getTime();
  if (t < start) return null;
  const index = Math.floor((t - start) / EDITION_MS);
  const startsAt = new Date(start + index * EDITION_MS);
  return {
    number: index + 1,
    startsAt,
    endsAt: new Date(startsAt.getTime() + EDITION_MS),
  };
}

export function resolveBuilderWeekView(input: {
  now: Date;
  winners: BuilderWinner[];
}): BuilderWeekView {
  const launch = launchAt();
  const currentEdition = editionAt(input.now);
  const winners = [...input.winners].sort((a, b) => b.editionNumber - a.editionNumber);

  if (!currentEdition) {
    return {
      phase: "prelaunch",
      launchAt: launch,
      currentEdition: null,
      nextCloseAt: null,
      winners: [],
    };
  }

  return {
    phase: winners.length > 0 ? "with_winners" : "open",
    launchAt: launch,
    currentEdition,
    nextCloseAt: currentEdition.endsAt,
    winners,
  };
}

export function formatEditionInstant(date: Date): string {
  const formatted = new Intl.DateTimeFormat("es-AR", {
    timeZone: BUILDER_WEEK_TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return formatted.replace(",", "");
}

export function canShowExampleView(env: {
  vercelEnv: string | undefined;
  nodeEnv: string | undefined;
}): boolean {
  if (env.vercelEnv === "production" || env.vercelEnv === "preview") return false;
  return env.nodeEnv === "development";
}

function clean(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function buildApplicationMessage(draft: ApplicationDraft): string {
  const url = clean(draft.projectUrl);
  const linkLine = url ? `Link: ${url}` : "Link: todavía no está online";
  return [
    "Postulación · Builder de la semana",
    "",
    `Nombre: ${clean(draft.builderName)}`,
    `Proyecto: ${clean(draft.projectName)}`,
    `Qué hace: ${clean(draft.whatItDoes)}`,
    `Qué resuelve: ${clean(draft.whatItSolves)}`,
    linkLine,
    `Recorrido: ${clean(draft.background)}`,
    `Links o arrobas: ${clean(draft.links)}`,
    "",
    "Adjunto en este mensaje: video corto del proyecto funcionando y selfie real.",
  ].join("\n");
}
