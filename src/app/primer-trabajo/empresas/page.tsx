import type { Metadata } from "next";
import Link from "next/link";
import EmpresasClient from "@/components/primer-trabajo/EmpresasClient";
import { PageFrame } from "@/components/v3/Page";
import { pageMeta } from "@/lib/seo/site";

export const metadata: Metadata = pageMeta({
  title: "Empresas para el primer trabajo",
  description:
    "Directorio de empresas tech en Mar del Plata y remotas en Argentina, con enlaces para investigar y preparar el contacto.",
  path: "/primer-trabajo/empresas",
  ogTitle: "Empresas para el primer trabajo",
  ogEyebrow: "Primer trabajo",
});

export default function EmpresasPage() {
  return (
    <PageFrame>
      
      <div className="pt-2 pb-8">
        <div className="max-w-3xl mx-auto px-6">
          <Link href="/primer-trabajo" className="mb-6 inline-block text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:underline">
            ← Primer Trabajo OS
          </Link>
          <h1 className="font-display font-bold text-3xl text-foreground mb-2">Empresas</h1>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            Punto de partida para investigar y contactar empresas (con o sin aviso publicado). Cada ficha enlaza a web o careers.
          </p>
          <EmpresasClient />
        </div>
      </div>
      
    </PageFrame>
  );

}
