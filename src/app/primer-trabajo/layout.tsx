import { pageMeta } from "@/lib/seo/site";

export const metadata = pageMeta({
  title: "Primer trabajo",
  description:
    "Diagnóstico y plan para conseguir tu primer trabajo tech en Argentina: señales de empleabilidad, checklist y mercado local.",
  path: "/primer-trabajo",
  ogTitle: "Primer trabajo",
  ogEyebrow: "Herramienta",
});

export default function PrimerTrabajoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
