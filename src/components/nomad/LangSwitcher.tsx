// Conmutador de idioma ES/EN entre páginas equivalentes. Server component.
// Ver docs/nomad-it-hub/04-seo.md §5.

import Link from "next/link";

interface LangSwitcherProps {
  es: string;
  en: string;
  current: "es" | "en";
}

export default function LangSwitcher({ es, en, current }: LangSwitcherProps) {
  return (
    <div
      style={{ display: "inline-flex", gap: "0.4rem", alignItems: "center" }}
      aria-label={current === "es" ? "Cambiar idioma" : "Change language"}
    >
      <Link
        href={es}
        hrefLang="es"
        className={`shell-tag inline-flex min-h-11 min-w-11 items-center justify-center text-[13px] tracking-[0.08em] ${current === "es" ? "shell-tag--violet" : ""}`}
        style={{ textDecoration: "none", color: current === "es" ? undefined : "#d0d0d0" }}
        aria-current={current === "es" ? "true" : undefined}
      >
        ES
      </Link>
      <Link
        href={en}
        hrefLang="en"
        className={`shell-tag inline-flex min-h-11 min-w-11 items-center justify-center text-[13px] tracking-[0.08em] ${current === "en" ? "shell-tag--violet" : ""}`}
        style={{ textDecoration: "none", color: current === "en" ? undefined : "#d0d0d0" }}
        aria-current={current === "en" ? "true" : undefined}
      >
        EN
      </Link>
    </div>
  );
}
