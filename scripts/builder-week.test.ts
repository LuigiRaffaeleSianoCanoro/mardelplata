import assert from "node:assert/strict";
import test from "node:test";
import {
  EDITION_MS,
  FIRST_EDITION_START_ISO,
  buildApplicationMessage,
  canShowExampleView,
  editionAt,
  formatEditionInstant,
  resolveBuilderWeekView,
  type BuilderWinner,
} from "../src/lib/builder-week/cycle.ts";

const FIRST = Date.parse(FIRST_EDITION_START_ISO);

test("antes del 15/01/2027 11:00 ART la vista real está en prelanzamiento", () => {
  const view = resolveBuilderWeekView({
    now: new Date("2026-12-29T12:00:00-03:00"),
    winners: [],
  });
  assert.equal(view.phase, "prelaunch");
  assert.equal(view.currentEdition, null);
  assert.equal(view.winners.length, 0);
  assert.equal(view.nextCloseAt, null);
  assert.equal(view.launchAt.toISOString(), new Date(FIRST_EDITION_START_ISO).toISOString());
});

test("un minuto antes del lanzamiento sigue en prelanzamiento", () => {
  const view = resolveBuilderWeekView({
    now: new Date(FIRST - 60_000),
    winners: [],
  });
  assert.equal(view.phase, "prelaunch");
});

test("al abrir la primera edición no hay ganadores y el cierre es el viernes siguiente a las 11:00", () => {
  const view = resolveBuilderWeekView({
    now: new Date(FIRST),
    winners: [],
  });
  assert.equal(view.phase, "open");
  assert.equal(view.currentEdition?.number, 1);
  assert.equal(view.currentEdition?.startsAt.toISOString(), new Date(FIRST).toISOString());
  assert.equal(
    view.nextCloseAt?.toISOString(),
    new Date(FIRST + EDITION_MS).toISOString(),
  );
  assert.equal(view.winners.length, 0);
});

test("el viernes a las 11:00 cierra una edición y abre la siguiente", () => {
  const secondStart = FIRST + EDITION_MS;
  const justBefore = resolveBuilderWeekView({
    now: new Date(secondStart - 1),
    winners: [],
  });
  assert.equal(justBefore.currentEdition?.number, 1);

  const atClose = resolveBuilderWeekView({
    now: new Date(secondStart),
    winners: [],
  });
  assert.equal(atClose.phase, "open");
  assert.equal(atClose.currentEdition?.number, 2);
  assert.equal(atClose.nextCloseAt?.toISOString(), new Date(secondStart + EDITION_MS).toISOString());
});

test("editionAt numera desde 1 y cubre viernes 11:00 inclusive hasta el viernes siguiente exclusive", () => {
  const first = editionAt(new Date(FIRST));
  assert.equal(first?.number, 1);
  const lastMs = editionAt(new Date(FIRST + EDITION_MS - 1));
  assert.equal(lastMs?.number, 1);
  const next = editionAt(new Date(FIRST + EDITION_MS));
  assert.equal(next?.number, 2);
  assert.equal(editionAt(new Date(FIRST - 1)), null);
});

test("con ganadores reales la fase pasa a with_winners y la edición en curso sigue abierta", () => {
  const winner: BuilderWinner = {
    editionNumber: 1,
    displayName: "Nombre de ejemplo",
    projectName: "Proyecto de ejemplo",
    projectSummary: "Ficha ficticia para tests.",
    projectUrl: null,
    builderLinks: [],
    announcedAt: new Date(FIRST + EDITION_MS).toISOString(),
    isExample: false,
  };
  const view = resolveBuilderWeekView({
    now: new Date(FIRST + EDITION_MS + 3_600_000),
    winners: [winner],
  });
  assert.equal(view.phase, "with_winners");
  assert.equal(view.currentEdition?.number, 2);
  assert.equal(view.winners[0]?.displayName, "Nombre de ejemplo");
});

test("en prelanzamiento, ganadores vacíos no inventan una edición abierta", () => {
  const view = resolveBuilderWeekView({
    now: new Date("2027-01-15T10:59:59-03:00"),
    winners: [],
  });
  assert.equal(view.phase, "prelaunch");
  assert.equal(view.currentEdition, null);
});

test("formatEditionInstant usa hora de Argentina y el viernes", () => {
  const label = formatEditionInstant(new Date(FIRST_EDITION_START_ISO));
  assert.match(label, /viernes/i);
  assert.match(label, /15/);
  assert.match(label, /enero/i);
  assert.match(label, /2027/);
  assert.match(label, /11:00/);
});

test("la vista de ejemplo solo se habilita en desarrollo local", () => {
  assert.equal(canShowExampleView({ vercelEnv: "production", nodeEnv: "production" }), false);
  assert.equal(canShowExampleView({ vercelEnv: "preview", nodeEnv: "production" }), false);
  assert.equal(canShowExampleView({ vercelEnv: undefined, nodeEnv: "development" }), true);
  assert.equal(canShowExampleView({ vercelEnv: undefined, nodeEnv: "production" }), false);
});

test("el texto para WhatsApp junta los campos y recuerda video y selfie", () => {
  const message = buildApplicationMessage({
    builderName: "Ana Pérez",
    projectName: "Marea",
    whatItDoes: "Anota mareas para salir a remar.",
    whatItSolves: "Evita mirar tres apps antes de salir.",
    projectUrl: "https://ejemplo.test/marea",
    background: "Hago software en Mar del Plata.",
    links: "@ana · github.com/ana",
  });
  assert.match(message, /Builder de la semana/);
  assert.match(message, /Ana Pérez/);
  assert.match(message, /Marea/);
  assert.match(message, /Anota mareas/);
  assert.match(message, /Evita mirar tres apps/);
  assert.match(message, /https:\/\/ejemplo.test\/marea/);
  assert.match(message, /Hago software/);
  assert.match(message, /@ana/);
  assert.match(message, /video corto/i);
  assert.match(message, /selfie/i);
  assert.doesNotMatch(message, /—/);
});

test("si no hay link online, el texto lo dice sin inventar una URL", () => {
  const message = buildApplicationMessage({
    builderName: "Ana Pérez",
    projectName: "Marea",
    whatItDoes: "Anota mareas.",
    whatItSolves: "Menos vueltas.",
    projectUrl: "",
    background: "Armo cosas.",
    links: "@ana",
  });
  assert.match(message, /todavía no está online/i);
  assert.doesNotMatch(message, /https?:\/\//);
});
