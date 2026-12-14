import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./city-guide.css";

const guides = {
  vivir: ["Vivir en Mar del Plata", "hero-costa", "/vivir-en-mardelplata"],
  trabajar: ["Dónde trabajar", "mesa", "/trabajar"],
  estudiar: ["Estudiar tecnología", "meetup", "/estudiar"],
  planes: ["Qué hacer en la costa", "puerto", "/que-hacer"],
  invertir: ["Tu empresa en la costa", "piedra", "/invertir"],
} as const;

type Props = {
  guide: keyof typeof guides;
  sections: Record<string, string>;
  intro: ReactNode;
  children: ReactNode;
  language?: ReactNode;
  actions?: ReactNode;
};

export default function CityGuide({ guide, sections, intro, language, actions, children }: Props) {
  const [title, photo, path] = guides[guide];
  return (
    <article className="city-guide">
      <header className="city-cover">
        <div>
          <div className="flex items-center gap-4">
            <p className="v3-label flex items-center gap-2">
              <span className="v3-dot" aria-hidden />
              Guía de Mar del Plata
            </p>
            {language}
          </div>
          <h1 className="v3-display">{title}</h1>
          <p>{intro}</p>
          {actions}
        </div>
        <div className="city-photo">
          <Image
            fill
            priority
            src={`/v3/photos/mdp-${photo}.jpg`}
            alt=""
            sizes="(min-width: 1100px) 475px, (min-width: 760px) 42vw, 100vw"
          />
        </div>
      </header>
      <nav className="city-index" aria-label="En esta guía">
        {Object.entries(sections).map(([id, name]) => (
          <a key={id} href={`#${id}`}>
            {name}
            <ArrowDown aria-hidden size={14} />
          </a>
        ))}
      </nav>
      {children}
      <nav className="city-more" aria-label="Otras guías de Mar del Plata">
        {Object.values(guides)
          .filter(([, , href]) => href !== path)
          .map(([label, , href]) => (
            <Link prefetch={false} href={href} key={href}>
              {label}
              <ArrowUpRight aria-hidden size={18} />
            </Link>
          ))}
      </nav>
    </article>
  );
}
