import Link from "next/link";
import { ArrowUpRight, Building2, Route, MessagesSquare } from "lucide-react";
import BolsaClient from "@/components/bolsa/BolsaClient";
import { PageFrame } from "@/components/v3/Page";

const resources = [
  { href: "/primer-trabajo", label: "Prepará tu perfil", icon: Route },
  { href: "/primer-trabajo/entrevista-hr", label: "Practicá una entrevista", icon: MessagesSquare },
  { href: "/empresas", label: "Explorá empresas", icon: Building2 },
];

export default function BolsaPage() {
  return (
    <PageFrame>
      <header className="mb-9 grid items-end gap-5 border-b border-border-strong pb-8 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="v3-label mb-4 flex items-center gap-2"><span className="v3-dot" aria-hidden /> Empleos · Mar del Plata</p>
          <h1 className="v3-display text-[clamp(2.6rem,6vw,5rem)]">Bolsa de trabajo</h1>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">
          Encontrá trabajo o mostrá tus servicios freelance. Los avisos de la comunidad duran 30 días.
        </p>
      </header>
      <BolsaClient />
      <nav aria-label="Recursos de empleo" className="mt-12">
        <h2 className="v3-label mb-4">Para tu búsqueda</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {resources.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} prefetch={false} className="flex items-center gap-3 rounded-xl border bg-card p-5 text-sm font-medium hover:border-border-strong hover:bg-accent focus-visible:outline-ring">
              <Icon size={20} strokeWidth={1.5} aria-hidden />{label}
              <ArrowUpRight className="ml-auto shrink-0 text-muted-foreground" size={16} aria-hidden />
            </Link>
          ))}
        </div>
      </nav>
    </PageFrame>
  );
}
