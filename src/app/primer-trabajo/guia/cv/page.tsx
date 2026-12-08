import type { Metadata } from "next";
import Link from "next/link";
import GuiaSubnav from "@/components/primer-trabajo/GuiaSubnav";
import PatternGuideList from "@/components/primer-trabajo/PatternGuideList";
import patternsCv from "@/content/primer-trabajo/patterns-cv.json";
import type { GuideBundle } from "@/lib/primer-trabajo/guideTypes";
import { PageFrame } from "@/components/v3/Page";
import { pageMeta } from "@/lib/seo/site";

const bundle = patternsCv as GuideBundle;

export const metadata: Metadata = pageMeta({
  title: "Guía de CV",
  description:
    "Patrones de CV para el primer trabajo tech: ejemplos, cómo te lee quien selecciona en Argentina y cómo mejorar el PDF antes de postular.",
  path: "/primer-trabajo/guia/cv",
  ogTitle: "Guía de CV",
  ogEyebrow: "Primer trabajo",
});

export default function GuiaCvPage() {
  return (
    <PageFrame>
      
      <div className="pt-2 pb-8">
        <div className="max-w-3xl mx-auto px-6">
          <Link href="/primer-trabajo" className="mb-4 inline-block text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:underline">
            ← Primer Trabajo OS
          </Link>
          <GuiaSubnav />
          <PatternGuideList bundle={bundle} />
          <p className="mt-10 text-center">
            <Link href="/primer-trabajo/diagnostico" className="text-sm font-semibold text-muted-foreground hover:text-foreground hover:underline">
              Hacé el diagnóstico para ver tu probabilidad y reglas activas →
            </Link>
          </p>
        </div>
      </div>
      
    </PageFrame>
  );

}
