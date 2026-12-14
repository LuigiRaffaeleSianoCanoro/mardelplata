import { ArrowUpRight } from "lucide-react";
import type { FeedItem } from "@/lib/feeds/types";

export default function FeedCard({ item }: { item: FeedItem }) {
  const date = new Date(item.publishedAt).toLocaleDateString("es-AR", {
    day: "2-digit", month: "long", year: "numeric", timeZone: "UTC",
  });

  return (
    <article className="border-b">
      <a href={item.url} target="_blank" rel="noopener noreferrer"
        className="group grid gap-4 rounded-lg px-2 py-7 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring md:grid-cols-[22%_1fr_auto] md:gap-8 md:px-5 md:py-10">
        <div className="flex flex-wrap items-baseline gap-3 md:flex-col">
          <span className="font-mono text-sm font-medium">{item.sourceLabel}</span>
          <time dateTime={item.publishedAt} className="text-sm text-muted-foreground">{date}</time>
          {item.author && <span className="text-sm">{item.author}</span>}
        </div>
        <div>
          <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight group-hover:underline decoration-oxido underline-offset-4 lg:text-3xl">{item.title}</h2>
          {item.excerpt && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.excerpt}</p>}
        </div>
        <span className="flex items-center gap-2 self-start text-sm font-medium">
          Leer en {item.sourceLabel}
          <ArrowUpRight className="size-5 text-oxido" aria-hidden />
        </span>
      </a>
    </article>
  );
}
