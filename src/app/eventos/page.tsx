import { Archive } from "@/components/v3/Archive";
import { ArrowUpRight } from "lucide-react";
import { PageFrame, PageHero, PageSection } from "@/components/v3/Page";
import { createPublicClient } from "@/lib/supabase/public";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, eventSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { mergePublicEvents, partitionEvents, type PublicEvent } from "@/lib/events";
import {
  formatEventDay,
  formatEventMonth,
  formatEventTimeRange,
  getTagFlavor,
  isOnlineEvent,
} from "@/lib/events/format";
import { cn } from "@/lib/utils";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/community";
import TrackedOutboundLink from "@/components/TrackedOutboundLink";
import { Button } from "@/components/piedra/button";

export const metadata = {
  title: "Eventos",
  description: "Meetups, workshops, charlas y hackatones de la comunidad IT de Mar del Plata.",
  alternates: { canonical: "/eventos" },
};

// ISR: mismos datos públicos que la home (sin cookies de sesión).
export const revalidate = 300;

export default async function EventosPage() {
  const supabase = createPublicClient();
  const { data: supabaseEvents } = await supabase
    .from("events")
    .select("*")
    .eq("is_published", true)
    .order("date", { ascending: false });

  const all = mergePublicEvents(supabaseEvents);
  const { upcoming, pastCommunity, pastCity } = partitionEvents(all);

  const eventSchemas: JsonLdObject[] = upcoming
    .filter((e) => !e.is_mystery)
    .map((e) =>
      eventSchema({
        name: e.title,
        description: e.subtitle ?? e.description,
        startDate: e.date,
        endDate: e.end_date,
        locationName: e.location,
        url: e.registration_url,
        isOnline: isOnlineEvent(e.location, e.tags),
      }),
    );
  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Eventos", path: "/eventos" },
    ]),
    ...eventSchemas,
  ];

  const hasPast = pastCommunity.length > 0 || pastCity.length > 0;

  return (
    <PageFrame>
      <JsonLd schema={schemas} />
      <PageHero
        photo="meetup"
        eyebrow="Agenda de la comunidad"
        title="Eventos en Mar del Plata"
        description="Elegí una charla, un taller o una juntada. Los horarios están en hora argentina."
      />

      <div className="mb-6 flex min-w-0 flex-col gap-3 rounded-xl border bg-card/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 text-[14px] leading-snug text-muted-foreground">
          ¿Querés que te avisemos cuando haya una nueva fecha?
        </p>
        <Button
          className="h-11 w-full shrink-0 sm:w-auto lg:h-9"
          render={
            <TrackedOutboundLink
              href={WHATSAPP_COMMUNITY_URL}
              trackSource="eventos_whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          Sumate al WhatsApp
        </Button>
      </div>

      <PageSection title={upcoming.length > 0 ? `Próximos · ${upcoming.length}` : "Próximos"}>
        {upcoming.length > 0 ? (
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            {upcoming.map((e) => (
              <EventoCard key={e.id} event={e} past={false} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border bg-card/60 p-5 text-[14px] text-muted-foreground">
            Todavía no hay fechas nuevas publicadas.
          </p>
        )}
      </PageSection>

      {hasPast && (
        <PageSection title="Encuentros anteriores">
          <Archive
            placeholder="Buscá por evento, sede o mes"
            filter="Comunidad y ciudad"
            entries={[...pastCommunity, ...pastCity]
              .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
              .map((e) => {
                const city = pastCity.includes(e);
                const date = new Date(e.date).toLocaleDateString("es-AR", {
                  timeZone: "America/Argentina/Buenos_Aires",
                  dateStyle: "long",
                });
                return {
                  id: String(e.id),
                  category: city ? "Ciudad" : "Comunidad",
                  text: [
                    e.is_mystery ? (e.codename ?? e.title) : e.title,
                    e.location,
                    date,
                    getTagFlavor(e.tags).label,
                    ...e.hosts,
                  ].join(" "),
                  card: <EventoCard event={e} past cityTone={city} />,
                };
              })}
          />
        </PageSection>
      )}
    </PageFrame>
  );
}

function EventoCard({
  event,
  past,
  cityTone = false,
}: {
  event: PublicEvent;
  past: boolean;
  cityTone?: boolean;
}) {
  const day = formatEventDay(event.date);
  const month = formatEventMonth(event.date);
  const time = formatEventTimeRange(event.date, event.end_date);
  const tag = getTagFlavor(event.tags);
  const isMystery = event.is_mystery;
  const hostsLine = event.hosts.length > 0 ? event.hosts.join(" · ") : null;
  const title = isMystery ? (event.codename ?? event.title) : event.title;
  const desc = isMystery ? (event.teaser ?? "") : (event.subtitle ?? event.description ?? "");

  const body = (
    <>
      <div className="flex w-14 min-h-20 self-start shrink-0 flex-col items-center justify-center rounded-lg border bg-background font-mono">
        <span className="text-2xl font-semibold leading-none tracking-tight">{day}</span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{month}</span>
        <span className="text-xs">
          {new Date(event.date).toLocaleDateString("es-AR", {
            year: "numeric",
            timeZone: "America/Argentina/Buenos_Aires",
          })}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {!past ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[color:var(--oxido)]">
              <span className="v3-dot" aria-hidden /> Próximo
            </span>
          ) : null}
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{tag.label}</span>
          {cityTone ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">Ciudad</span>
          ) : null}
        </div>
        <h3 className="mt-1.5 text-lg leading-tight font-semibold tracking-[-0.02em] text-foreground">
          {title}
        </h3>
        {desc ? (
          <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-muted-foreground">{desc}</p>
        ) : null}
        {hostsLine ? <p className="mt-1.5 text-[12px] text-muted-foreground">{hostsLine}</p> : null}
        <p className="mt-2 break-words font-mono text-[11px] tracking-[0.02em] text-muted-foreground">
          {time}
          {event.location ? ` · ${event.location}` : ""}
          {event.city ? ` · ${event.city}` : ""}
        </p>
        {event.registration_url ? (
          <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] text-foreground">
            {event.registration_url.includes("luma.com")
              ? "Ver en Luma"
              : past
                ? "Ver evento"
                : "Inscripción"}{" "}
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
          </span>
        ) : null}
      </div>
    </>
  );

  const cls = cn(
    "v3-press flex min-w-0 gap-4 overflow-hidden rounded-xl border bg-card/70 p-4 transition-colors hover-device:hover:bg-card",
    !past && "sm:first:col-span-2 sm:first:p-7 sm:first:[&_h3]:text-3xl",
  );

  if (event.registration_url) {
    return (
      <a href={event.registration_url} target="_blank" rel="noopener noreferrer" className={cls}>
        {body}
      </a>
    );
  }
  return <article className={cls}>{body}</article>;
}
