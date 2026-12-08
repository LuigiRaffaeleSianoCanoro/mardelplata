import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import MarketplaceShell from "@/components/marketplace/MarketplaceShell";
import PedidoApplyForm from "@/components/marketplace/PedidoApplyForm";
import { breadcrumbSchema, type JsonLdObject } from "@/lib/seo/jsonLd";
import { pageMeta } from "@/lib/seo/site";

export const metadata: Metadata = pageMeta({
  title: "Publicar un pedido",
  description: "Pedido de la comunidad de Mar del Plata. Se publica después de la revisión.",
  path: "/marketplace/aplicar/pedido",
  ogTitle: "Publicar un pedido",
  ogEyebrow: "Marketplace",
  noIndex: true,
});

export default function AplicarPedidoPage() {
  const schemas: JsonLdObject[] = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Marketplace", path: "/marketplace" },
      { name: "Aplicar pedido", path: "/marketplace/aplicar/pedido" },
    ]),
  ];

  return (
    <MarketplaceShell>
      <JsonLd schema={schemas} />
      <header className="shell-section shell-section--lg">
        <div className="shell-inner shell-inner--narrow">
          <Link href="/marketplace?cara=demanda" className="shell-link">
            ← Marketplace
          </Link>
          <h1 className="shell-title">Publicar pedido</h1>
          <p className="shell-lead">
            Invertirías, necesitás un producto, buscás cofounder o tenés un desafío
            de empresa. El email real no se publica.
          </p>
        </div>
      </header>
      <section className="shell-section shell-section--soft">
        <div className="shell-inner shell-inner--narrow">
          <PedidoApplyForm />
        </div>
      </section>
    </MarketplaceShell>
  );
}
