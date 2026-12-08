import { pageMeta } from "@/lib/seo/site";

export const metadata = pageMeta({
  title: "Bolsa de trabajo",
  description:
    "Avisos de laburo y freelance de la comunidad de Mar del Plata. Entrá con tu cuenta para verlos, publicar y votar.",
  path: "/bolsa",
  ogTitle: "Bolsa de trabajo",
  ogEyebrow: "Empleos",
});

export default function BolsaLayout({ children }: { children: React.ReactNode }) {
  return <div className="bolsa-root min-h-screen font-sans antialiased">{children}</div>;
}
