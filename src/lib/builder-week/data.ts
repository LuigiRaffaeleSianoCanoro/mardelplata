import type { BuilderWinner } from "./cycle";

/** Ganadores reales. Hoy la lista está vacía: todavía no hubo edición. */
export const REAL_WINNERS: BuilderWinner[] = [];

/**
 * Fichas ficticias para la vista de ejemplo fuera de producción.
 * Nombres inventados. Sin fotos de personas.
 */
export const EXAMPLE_WINNERS: BuilderWinner[] = [
  {
    editionNumber: 2,
    displayName: "Camila Ejemplo",
    projectName: "Cuaderno de mareas",
    projectSummary: "Anota la marea del día para salir a remar. Ficha ficticia de ejemplo.",
    projectUrl: null,
    builderLinks: ["@ejemplo.camila"],
    announcedAt: "2027-01-29T11:00:00-03:00",
    isExample: true,
  },
  {
    editionNumber: 1,
    displayName: "Nicolás Muestra",
    projectName: "Turnos del club",
    projectSummary: "Ordena la lista de espera de un taller. Ficha ficticia de ejemplo.",
    projectUrl: null,
    builderLinks: ["@ejemplo.nicolas"],
    announcedAt: "2027-01-22T11:00:00-03:00",
    isExample: true,
  },
];
