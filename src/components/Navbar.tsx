import { SiteHeader, type HeaderEvent } from "@/components/v3/Chrome";
import { loadCuratedEvents } from "@/lib/events/load-curated";
import { brandify } from "@/lib/v3/brand";

/** Chrome público. Server component: le pasa los eventos curados al ⌘K. */
export default function Navbar() {
  const events: HeaderEvent[] = loadCuratedEvents().map((event) => ({
    id: event.id,
    title: brandify(event.title),
    venue: `${event.venue} ${event.city}`,
    tags: event.tags.join(" "),
  }));
  return <SiteHeader events={events} />;
}
