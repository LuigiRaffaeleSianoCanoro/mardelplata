"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COMMUNITY_SIZE_LABEL } from "@/lib/v3/brand";
import { Button } from "./button";
import { Label } from "./label";
import { trackWhatsappClick } from "@/lib/analytics";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/community";
import { ICON_STROKE } from "./event-card";


const HERO_WORDS = ["El", "Club", "Tech", "de", "Mar", "del", "Plata"] as const;

export function HomeHero({
  nextUrl,
  nextTitle,
  onCalendar,
}: {
  nextUrl?: string | null;
  nextTitle?: string;
  onCalendar: () => void;
}) {
  return (
    <section className="relative isolate min-w-0 shrink-0 overflow-hidden lg:overflow-y-auto px-4 pt-5 pb-4 shorter:pt-3 shorter:pb-2.5 lg:flex lg:min-w-0 lg:flex-col lg:justify-start lg:gap-6 lg:border-r lg:px-[min(56px,4vw)] lg:pt-[min(48px,5dvh)] lg:pb-[min(40px,4.4dvh)]">
      <div className="v3-hero-photo" aria-hidden>
        <Image src="/v3/photos/mdp-hero-costa.jpg" alt="" fill priority sizes="(min-width: 1024px) 64vw, 100vw" />
      </div>
      <span className="v3-cross hidden lg:block" style={{ left: -6, top: -6 }} aria-hidden />
      <span className="v3-cross hidden lg:block" style={{ right: -6, top: -6 }} aria-hidden />
      <div className="relative min-w-0">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 lg:justify-start lg:gap-6">
          <Label className="flex items-center gap-2"><span className="v3-dot" aria-hidden /> Comunidad tech</Label>
          <Label>{COMMUNITY_SIZE_LABEL} personas</Label>
        </div>
        <h1 className="v3-display mt-3 max-w-full text-[clamp(2rem,1.1rem+5.6vw,3rem)] short:text-[clamp(1.85rem,1rem+5vw,2.5rem)] shorter:text-[clamp(1.75rem,0.9rem+4.6vw,2.125rem)] lg:mt-[min(32px,3.5dvh)] lg:text-[min(112px,11dvh,7.1vw)]">
          {HERO_WORDS.map((w, i) => (
            <span key={w + i}>
              <span className="v3-word" style={{ ["--i" as string]: i }}>
                <span>{w}</span>
              </span>
              {i < HERO_WORDS.length - 1 ? " " : null}
              {w === "de" ? <br className="lg:hidden" /> : null}
            </span>
          ))}
        </h1>
        <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-pretty short:hidden lg:mt-5 lg:text-[clamp(16px,1.3vw,20px)]">
          Nos juntamos en Mar del Plata para hacer software. Vení a una meetup o sumate a un proyecto de la comunidad.
        </p>
        <div className="mt-6 hidden flex-wrap items-center gap-3 lg:flex">
          {nextUrl ? (
            <Button aria-label={nextTitle ? `Anotarme al próximo evento, ${nextTitle}` : undefined} href={nextUrl} target="_blank" size="xl">
              Anotarme al próximo evento <ArrowUpRight aria-hidden />
            </Button>
          ) : (
            <Button size="xl" onClick={onCalendar}>Ver calendario</Button>
          )}
          <Button variant="outline" size="xl" href={WHATSAPP_COMMUNITY_URL} onClick={() => trackWhatsappClick("home_hero_whatsapp")} target="_blank">
            Sumate al WhatsApp <ArrowUpRight aria-hidden />
          </Button>
        </div>
      </div>
      <nav aria-label="Recursos de la comunidad" className="mt-auto hidden rounded-xl border bg-background/90 lg:grid lg:grid-cols-3">
        {[
          ["/proyectos", "Proyectos", "Conocé qué hacemos"],
          ["/primer-trabajo", "Primer trabajo", "Guía para arrancar"],
          ["/estudiar", "Dónde estudiar", "Formación en la ciudad"],
        ].map(([href, title, detail]) => (
          <Link key={href} href={href} prefetch={false}
            className="min-w-0 rounded-lg p-4 hover:bg-accent focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
            <span className="flex items-center justify-between gap-1 text-sm font-semibold xl:text-base">
              {title}<ArrowUpRight className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden />
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">{detail}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
