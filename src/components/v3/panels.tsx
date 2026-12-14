"use client";

import "./events-panel.css";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CalendarDays, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/shadcn/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/shadcn/toggle-group";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/shadcn/empty";
import { EventRow, ICON_STROKE, Label, NextEventCard, PressRow, PressTeaser, TextLink } from "./parts";
import type { EventVM, JobVM, PressVM } from "@/lib/v3/types";

export const panelCls = "flex h-full min-h-0 flex-col gap-3 lg:gap-4";

/* ── Eventos ─────────────────────────────────────────────────────────── */

export function EventsPanel({
  upcoming,
  past,
  press,
  jobs,
  view,
  onView,
  onEvent,
  onPress,
  onCalendar,
  onPressAll,
  onPublish,
  onJobs,
}: {
  upcoming: EventVM[];
  past: EventVM[];
  press: PressVM[];
  jobs: JobVM[];
  view: "proximos" | "pasados";
  onView: (v: "proximos" | "pasados") => void;
  onEvent: (slug: string) => void;
  onPress: (id: string) => void;
  onCalendar: () => void;
  onPressAll: () => void;
  onPublish: () => void;
  onJobs: () => void;
}) {
  const next = upcoming[0] ?? null;
  const second = upcoming[1] ?? null;
  const showPast = view === "pasados";

  return (
    <div className={cn(panelCls, "v3-events")}>
      <div className="flex shrink-0 items-center justify-between gap-1">
        <ToggleGroup
          type="single"
          value={view}
          onValueChange={(v) => v && onView(v as typeof view)}
          variant="outline"
          size="sm"
          aria-label="Filtrar eventos"
          className="rounded-xl border bg-muted/60 p-0.5"
        >
          {(["proximos", "pasados"] as const).map((key) => (
            <ToggleGroupItem key={key} value={key} className="px-2 text-[13px] sm:px-3">
              {key === "proximos" ? "Próximos" : "Pasados"}
              <span className="hidden font-mono text-xs opacity-80 sm:inline">
                {key === "proximos" ? upcoming.length : past.length}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <button
          type="button"
          onClick={onCalendar}
          aria-label="Ver calendario completo"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-[13px] font-medium hover-device:hover:bg-muted sm:px-3"
        >
          <CalendarDays className="size-4" strokeWidth={ICON_STROKE} aria-hidden />
          <span className="hidden min-[380px]:inline">Calendario</span>
        </button>
      </div>

      {showPast ? (
        <div className="flex shrink-0 flex-col gap-3 lg:gap-4">
          {past.length === 0 && <p className="p-4 text-sm">Todavía no hay encuentros en el archivo.</p>}
          {past.slice(0, 5).map((e, i) => (
            <EventRow key={e.slug} event={e} onOpen={() => onEvent(e.slug)} data-fit={i ? i + 6 : undefined} />
          ))}
        </div>
      ) : (
        <div className="v3-agenda flex shrink-0 flex-col gap-3 lg:gap-4">
          {next ? (
            <NextEventCard event={next} onDetails={() => onEvent(next.slug)} />
          ) : (
            <article className="v3-glass flex shrink-0 flex-col gap-3 rounded-xl border p-4 lg:p-5">
              <Label>Próxima juntada</Label>
              <h2 className="text-xl font-semibold leading-tight tracking-tight lg:text-2xl">
                Todavía no anunciamos la fecha.
              </h2>
              {past.length > 0 && (
                <button type="button" onClick={onCalendar} className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
                  Ver encuentros anteriores <ChevronRight className="size-4" strokeWidth={ICON_STROKE} aria-hidden />
                </button>
              )}
            </article>
          )}
          {second && <EventRow event={second} onOpen={() => onEvent(second.slug)} data-fit="2" />}
          {!next && past[0] && (
            <div className="flex flex-col gap-2" data-fit="2">
              <Label>Último encuentro</Label>
              <EventRow event={past[0]} onOpen={() => onEvent(past[0].slug)} />
            </div>
          )}
        </div>
      )}

      {press[0] ? (
        <PressTeaser item={press[0]} onOpen={() => onPress(press[0].id)} className="mt-auto lg:hidden short:hidden" data-fit="4" />
      ) : null}

      {press.length > 0 ? (
        <div className="v3-glass hidden shrink-0 flex-col rounded-xl border px-5 pt-3 pb-1 lg:flex" data-fit="5">
          <div className="flex items-center justify-between">
            <Label>Prensa reciente</Label>
            <button type="button" onClick={onPressAll} className="v3-label inline-flex h-8 items-center gap-1 hover-device:hover:text-foreground">
              Ver todo <ChevronRight className="size-3" strokeWidth={ICON_STROKE} aria-hidden />
            </button>
          </div>
          <div className="divide-y">
            {press.slice(0, 3).map((p, i) => (
              <PressRow key={p.id} item={p} onOpen={() => onPress(p.id)} data-fit={i === 2 ? "7" : undefined} />
            ))}
          </div>
        </div>
      ) : null}

      <div
        className="hidden min-h-[72px] flex-1 items-center gap-4 rounded-xl border border-dashed px-5 lg:flex dshort:!hidden"
        data-fit="6"
      >
        <Briefcase className="size-5 shrink-0 text-muted-foreground" strokeWidth={ICON_STROKE} aria-hidden />
        <div className="min-w-0 flex-1">
          <Label className="!text-[10px]">Empleos</Label>
          <div className="mt-1 text-[13.5px]">
            {jobs.length > 0
              ? `${jobs.length} ${jobs.length === 1 ? "búsqueda abierta" : "búsquedas abiertas"} en la comunidad.`
              : "Por ahora no hay búsquedas. ¿Contratás? Publicá la primera."}
          </div>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-[12.5px]" onClick={jobs.length > 0 ? onJobs : onPublish}>
          {jobs.length > 0 ? "Ver" : "Publicar"}
        </Button>
      </div>
    </div>
  );
}

/* ── Prensa ──────────────────────────────────────────────────────────── */

export function PressPanel({
  press,
  onPress,
  onPressAll,
}: {
  press: PressVM[];
  onPress: (id: string) => void;
  onPressAll: () => void;
}) {
  return (
    <div className={panelCls}>
      <section className="v3-glass flex shrink-0 flex-col rounded-xl border px-4 pt-3 pb-1 lg:px-5">
        <div className="flex items-center justify-between">
          <Label>Prensa reciente</Label>
          <button type="button" onClick={onPressAll} className="v3-label inline-flex min-h-11 items-center gap-1 hover-device:hover:text-foreground lg:min-h-8">
            Ver todo · {press.length} <ChevronRight className="size-3" strokeWidth={ICON_STROKE} aria-hidden />
          </button>
        </div>
        <div className="divide-y">
          {press.slice(0, 3).map((p, i) => (
            <PressRow key={p.id} item={p} onOpen={() => onPress(p.id)} data-fit={i === 0 ? undefined : String(4 - i)} />
          ))}
        </div>
      </section>
      <TextLink href="/prensa" className="shrink-0 self-start px-1">
        Archivo completo de prensa
      </TextLink>
    </div>
  );
}

/* ── Empleos ─────────────────────────────────────────────────────────── */

export function JobsPanel({ jobs, onPublish }: { jobs: JobVM[]; onPublish: () => void }) {
  if (jobs.length === 0) {
    return (
      <div className={panelCls}>
        <Empty className="v3-glass flex-1 justify-center gap-4 rounded-xl border border-dashed p-6 short:gap-3 short:p-4">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Briefcase strokeWidth={ICON_STROKE} />
            </EmptyMedia>
            <EmptyTitle className="text-[17px] tracking-[-0.02em]">Por ahora no hay búsquedas.</EmptyTitle>
            <EmptyDescription>¿Contratás? Publicá la primera.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <Button className="h-11 lg:h-9" onClick={onPublish}>
              Publicar búsqueda
            </Button>
            <Button variant="outline" className="h-11 lg:h-9" asChild>
              <Link href="/primer-trabajo">Primer trabajo</Link>
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    );
  }
  return (
    <div className={panelCls}>
      <section className="v3-glass flex shrink-0 flex-col rounded-xl border px-4 pt-3 pb-1 lg:px-5">
        <div className="flex items-center justify-between">
          <Label>Búsquedas abiertas · {jobs.length}</Label>
          <TextLink href="/bolsa" className="lg:min-h-8">Bolsa</TextLink>
        </div>
        <div className="divide-y">
          {jobs.slice(0, 4).map((j, i) => {
            const inner = (
              <>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium">{j.title}</span>
                  <span className="block truncate text-[12.5px] text-muted-foreground">
                    {[j.author, j.dateShort, ...j.tags].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <ArrowUpRight className="size-3.5 shrink-0 text-subtle" strokeWidth={ICON_STROKE} aria-hidden />
              </>
            );
            const cls = "flex min-h-14 items-center gap-3 py-2 hover-device:hover:opacity-80";
            return j.url ? (
              <a key={j.id} href={j.url} target="_blank" rel="noopener noreferrer" className={cls} data-fit={i > 0 ? String(5 - i) : undefined}>
                {inner}
              </a>
            ) : (
              <Link key={j.id} href="/bolsa" className={cls} data-fit={i > 0 ? String(5 - i) : undefined}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>
      <div className="mt-auto flex shrink-0 gap-2 pb-3 lg:pb-0">
        <Button className="h-11 flex-1 lg:h-10" onClick={onPublish}>
          Publicar búsqueda
        </Button>
        <Button variant="outline" className="h-11 lg:h-10" asChild>
          <Link href="/primer-trabajo">Primer trabajo</Link>
        </Button>
      </div>
    </div>
  );
}
