import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function KitNav({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Secciones" className="mb-10 flex flex-wrap gap-2">
      {items.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className="inline-flex h-9 items-center rounded-lg border border-border bg-card/70 px-3.5 font-mono text-[11px] tracking-[0.04em] text-foreground hover:bg-card"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export function KitSection({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 border-t border-border py-12 lg:py-14", className)}>
      {children}
    </section>
  );
}

export function KitHeading({
  label,
  title,
  lead,
}: {
  label: string;
  title: ReactNode;
  lead?: string;
}) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="v3-label mb-3 text-muted-foreground">{label}</p>
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground lg:text-3xl">{title}</h2>
      {lead ? <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{lead}</p> : null}
    </header>
  );
}

export function KitPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-card/60 p-6 lg:p-8", className)}>{children}</div>
  );
}

export function KitCrossLinks() {
  return (
    <p className="mt-14 border-t border-border pt-8 text-[15px] text-muted-foreground">
      <Link href="/marketing-kit" className="text-foreground underline underline-offset-2">
        Marketing kit
      </Link>
      {" · "}
      <Link href="/brand" className="text-foreground underline underline-offset-2">
        Brand kit
      </Link>
      {" · "}
      <a
        href="https://github.com/LuigiRaffaeleSianoCanoro/mardelplata/blob/main/docs/brand/BRAND.md"
        className="text-foreground underline underline-offset-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        docs/brand/BRAND.md
      </a>
    </p>
  );
}

export function VoiceRow({
  context,
  prefer,
  avoid,
}: {
  context: string;
  prefer: string;
  avoid: string;
}) {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-[1fr_1.2fr_1.2fr]">
      <KitCell className="bg-card/80 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
        {context}
      </KitCell>
      <KitCell className="bg-card/60 text-[15px] text-foreground">{prefer}</KitCell>
      <KitCell className="bg-card/40 text-[15px] text-muted-foreground line-through decoration-border">
        {avoid}
      </KitCell>
    </div>
  );
}

function KitCell({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-5 py-4", className)}>{children}</div>;
}

export function CopySample({
  platform,
  context,
  text,
}: {
  platform: string;
  context: string;
  text: string;
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card/70">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] tracking-[0.06em] text-muted-foreground uppercase">
            {platform}
          </span>
          <span className="text-xs text-muted-foreground">{context}</span>
        </div>
      </div>
      <p className="whitespace-pre-line p-5 text-[15px] leading-relaxed text-foreground">{text}</p>
    </article>
  );
}