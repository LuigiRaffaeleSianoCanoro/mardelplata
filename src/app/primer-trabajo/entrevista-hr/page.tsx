import type { Metadata } from "next";
import Link from "next/link";
import HrInterviewQuizClient from "@/components/primer-trabajo/HrInterviewQuizClient";
import { PageFrame } from "@/components/v3/Page";
import { pageMeta } from "@/lib/seo/site";

export const metadata: Metadata = pageMeta({
  title: "Simulador de entrevista",
  description:
    "Preguntas de entrevista de selección con feedback inmediato. El puntaje queda en el navegador y actualiza el diagnóstico.",
  path: "/primer-trabajo/entrevista-hr",
  ogTitle: "Simulador de entrevista",
  ogEyebrow: "Primer trabajo",
});

export default function EntrevistaHrPage() {
  return (
    <PageFrame>
      
      <div className="pt-2 pb-8">
        <div className="max-w-2xl mx-auto px-6">
          <p className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Primer Trabajo OS</p>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground leading-tight mb-3">Simulador Recursos Humanos</h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-8">
            Preguntas tipo screening con feedback inmediato. El puntaje se guarda en el navegador y actualiza la señal de entrevista en el
            diagnóstico principal.
          </p>
          <HrInterviewQuizClient />
          <p className="mt-10 text-center text-muted-foreground text-sm">
            <Link href="/primer-trabajo" className="font-medium text-muted-foreground hover:text-foreground hover:underline">
              ← Volver a Primer trabajo
            </Link>
          </p>
        </div>
      </div>
      
    </PageFrame>
  );

}
