import Image from "next/image";
import type { ReactNode } from "react";

export default function DirectoryHero({
  eyebrow,
  title,
  description,
  photo,
  action,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  photo: "mesa" | "meetup" | "puerto";
  action?: ReactNode;
}) {
  return (
    <header className="mb-8 grid min-w-0 gap-5 border-b pb-7 md:grid-cols-[minmax(0,1fr)_32%] md:gap-10 lg:mb-10">
      <div className="min-w-0 self-center py-2">
        <p className="v3-label mb-4 flex items-center gap-3">
          <span aria-hidden className="v3-dot" />
          {eyebrow}
        </p>
        <h1 className="v3-display text-balance text-[clamp(2.45rem,5.2vw,4.6rem)] [overflow-wrap:anywhere]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-[60ch] text-pretty leading-relaxed text-muted-foreground">{description}</p>
        )}
        {action && <div className="mt-5 flex flex-wrap gap-3">{action}</div>}
      </div>
      <div className="relative isolate min-h-32 overflow-hidden rounded-xl md:min-h-56">
        <Image
          src={`/v3/photos/mdp-${photo}.jpg`}
          fill
          priority
          alt=""
          sizes="(min-width: 768px) 340px, 100vw"
          className="object-cover"
        />
      </div>
    </header>
  );
}
