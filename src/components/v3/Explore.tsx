"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ArrowUpRight, Compass, X } from "lucide-react";
import { MARKETPLACE_NAV_ENABLED } from "@/lib/flags";

export const destinations = [
  {
    title: "Comunidad",
    links: [
      ["/eventos", "Eventos"],
      ["/?tab=comunidad", "Comunidad"],
      ["/proyectos", "Proyectos"],
      ["/builder-de-la-semana", "Builder de la semana"],
      ["/red", "Red"],
      ["/red/ideas", "Ideas"],
      ["/red/modulos", "Módulos"],
      ["/blog", "Blog y lecturas"],
      ["/prensa", "Prensa"],
    ],
  },
  {
    title: "Formación y trabajo",
    links: [
      ["/estudiar", "Dónde estudiar"],
      ["/primer-trabajo", "Primer trabajo"],
      ["/primer-trabajo/entrevista-hr", "Practicá una entrevista"],
      ["/bolsa", "Bolsa de empleos"],
      ["/empresas", "Empresas"],
      ["/invertir", "Invertir"],
      ...(MARKETPLACE_NAV_ENABLED ? [["/marketplace", "Marketplace"]] : []),
    ],
  },
  {
    title: "Mar del Plata",
    links: [
      ["/que-hacer", "Qué hacer"],
      ["/trabajar", "Cafés y coworkings"],
      ["/vivir-en-mardelplata", "Vivir en Mar del Plata"],
      ["/vivir-en-mardelplata/visa", "Visa para nómades"],
      ["/en/live-in-mar-del-plata", "Living in Mar del Plata (EN)"],
    ],
  },
  {
    title: "Recursos",
    links: [
      ["/codigo-de-conducta", "Código de conducta"],
      ["/reglamento", "Reglamento"],
      ["/brand", "Identidad visual"],
      ["/marketing-kit", "Kit de prensa"],
    ],
  },
];

export function SiteIndex({
  onNavigate,
  onCommunity,
}: {
  onNavigate?: () => void;
  onCommunity?: () => void;
}) {
  const path = usePathname();
  return (
    <nav aria-label="Índice del sitio" className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {destinations.map(({ title, links }) => (
        <section key={title}>
          <h2 className="v3-label mb-2 flex items-center gap-2 border-b pb-3">
            <span className="v3-dot" aria-hidden />
            {title}
          </h2>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              onClick={onNavigate}
              onNavigate={
                href === "/?tab=comunidad" && onCommunity
                  ? (e) => {
                      e.preventDefault();
                      onCommunity();
                    }
                  : undefined
              }
              aria-current={path === href ? "page" : undefined}
              className="group flex min-h-11 items-center justify-between gap-1 rounded-md px-2 text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-muted aria-[current=page]:font-semibold"
            >
              {label}
              <ArrowUpRight aria-hidden className="size-4 shrink-0 opacity-40 group-hover:opacity-100" />
            </Link>
          ))}
        </section>
      ))}
    </nav>
  );
}

export function Explore({ onCommunity }: { onCommunity?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <button
        type="button"
        aria-label="Explorar el sitio"
        aria-haspopup="dialog"
        className="flex size-10 shrink-0 items-center justify-center gap-2 rounded-lg hover:bg-muted lg:h-9 lg:w-auto lg:border lg:px-3 lg:text-[13px]"
        onClick={() => dialog.current?.showModal()}
      >
        <Compass className="size-[18px]" aria-hidden />
        <span className="hidden xl:inline">Explorar</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="explore-heading"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(1080px,94vw)] overscroll-contain rounded-2xl border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      >
        <div className="px-5 pb-8 sm:px-8">
          <div className="sticky top-0 z-10 mb-6 flex items-center justify-between border-b bg-background py-4">
            <h2 id="explore-heading" className="v3-display text-4xl sm:text-5xl">
              Explorá el sitio
            </h2>
            <button
              type="button"
              aria-label="Cerrar índice"
              className="grid size-11 place-items-center rounded-full border hover:bg-muted"
              onClick={close}
            >
              <X aria-hidden />
            </button>
          </div>
          <SiteIndex onNavigate={close} onCommunity={onCommunity} />
        </div>
      </dialog>
    </>
  );
}
