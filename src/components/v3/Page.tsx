import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

/** Marco público Piedra: header + footer + main scrolleable. */
export function PageFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:p-3 focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main
        id="contenido"
        tabIndex={-1}
        className={cn(
          "relative z-10 scroll-mt-16 mx-auto w-full min-w-0 max-w-[1100px] flex-1 overflow-x-clip px-4 pb-16 pt-10 lg:px-6 lg:pb-24 lg:pt-14",
          className,
        )}
      >
        {children}
      </main>
      <Footer />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  photo,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  photo?: "meetup" | "mesa";
  align?: "left" | "center";
}) {
  if (photo)
    return (
      <header className="relative isolate mb-8 flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-black px-5 py-7 text-[#fff] sm:min-h-80 sm:p-10">
        <Image
          priority
          fill
          alt=""
          src={`/v3/photos/mdp-${photo}.jpg`}
          sizes="(min-width: 1100px) 1052px, 100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/90 to-black/15" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 to-transparent" />
        <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
          <span aria-hidden className="v3-dot" />
          {eyebrow}
        </p>
        <h1 className="v3-display max-w-[16ch] text-[clamp(46px,7.6vw,92px)] text-balance">{title}</h1>
        <p className="mt-4 max-w-lg text-pretty text-white/90">{description}</p>
      </header>
    );
  return (
    <header className={cn("mb-10 max-w-3xl lg:mb-14", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <p className="v3-label mb-3 text-muted-foreground">{eyebrow}</p> : null}
      <h1 className="[overflow-wrap:anywhere] text-[clamp(32px,5vw,60px)] font-semibold tracking-[-0.045em] leading-[1.05] text-foreground">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground lg:text-[16px]">{description}</p>
      ) : null}
    </header>
  );
}

export function PageSection({
  title,
  muted,
  children,
  className,
}: {
  title?: string;
  muted?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mb-12 lg:mb-16", className)}>
      {title ? (
        <h2
          className={cn(
            "mb-5 border-t pt-5 text-2xl font-semibold tracking-tight",
            muted ? "text-muted-foreground" : "text-foreground",
          )}
        >
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
