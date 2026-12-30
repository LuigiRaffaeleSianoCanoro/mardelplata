import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageFrame, PageHero } from "@/components/v3/Page";
import { Button } from "@/components/shadcn/button";
import { CopySample, KitCrossLinks, KitHeading, KitNav, KitPanel, KitSection } from "@/components/brand-kit/layout";
import { BRAND, COMMUNITY_SIZE_LABEL } from "@/lib/v3/brand";

export const metadata: Metadata = {
  title: `Marketing kit — ${BRAND}`,
  description: "Copy base, prensa y difusión para mardelplata.dev.ar. Complemento del brand kit.",
  alternates: { canonical: "/marketing-kit" },
};

const NAV = [
  ["#press", "Prensa"],
  ["#social", "Redes"],
  ["#eventos", "Eventos"],
  ["#colaborar", "Colaborar"],
] as const;

export default function MarketingKitPage() {
  return (
    <PageFrame className="max-w-[900px]">
      <PageHero
        eyebrow="Comunicación"
        title={
          <>
            Marketing kit{" "}
            <span className="font-mono text-[0.92em] font-normal tracking-[-0.04em] text-muted-foreground">
              {BRAND}
            </span>
          </>
        }
        description="Textos listos para adaptar en redes, prensa y mails. Identidad visual y placas: brand kit."
      />

      <div className="mb-8 flex flex-wrap gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/brand">Ver brand kit</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href="/prensa">Archivo de prensa</Link>
        </Button>
      </div>

      <KitNav items={NAV.map(([href, label]) => ({ href, label }))} />

      <KitSection id="press">
        <KitHeading
          label="01"
          title="Prensa"
          lead={`Descripciones cortas y largas sin métricas inventadas. Tamaño de comunidad: solo si lo necesitás, ${COMMUNITY_SIZE_LABEL} personas.`}
        />

        <ExportNote />

        <CopyGrid>
          <CopySample
            platform="Bio corta"
            context="~140 caracteres"
            text={`${BRAND}: eventos, comunidad y oportunidades para quienes trabajan en tech en Mar del Plata y la costa.`}
          />
          <CopySample
            platform="Párrafo largo"
            context="Nota o presentación"
            text={`${BRAND} es la comunidad de tecnología de Mar del Plata y la costa atlántica. Organizamos encuentros presenciales, compartimos oportunidades y damos visibilidad al talento local. El sitio concentra eventos, recursos y formas de sumarse.`}
          />
        </CopyGrid>

        <KitPanel className="mt-6">
          <p className="text-[15px] text-muted-foreground">
            Contacto para prensa y reportes del código de conducta:{" "}
            <a href="mailto:mardevplata@gmail.com" className="text-foreground underline underline-offset-2">
              mardevplata@gmail.com
            </a>
            . Medios citados en{" "}
            <Link href="/prensa" className="text-foreground underline underline-offset-2">
              /prensa
            </Link>
            .
          </p>
        </KitPanel>
      </KitSection>

      <KitSection id="social">
        <KitHeading
          label="02"
          title="Redes sociales"
          lead="Voseo, sin emojis obligatorios, sin «link en la bio». CTA al sitio o al encuentro concreto."
        />

        <h3 className="mb-4 text-lg font-semibold text-foreground">LinkedIn</h3>
        <CopyGrid>
          <CopySample
            platform="LinkedIn"
            context="Presentación"
            text={`Estamos armando la escena tech en la costa atlántica desde Mar del Plata.

En ${BRAND} juntamos a quienes desarrollan, diseñan y emprenden. Si estás en la zona, sumate a la comunidad.

${BRAND}`}
          />
          <CopySample
            platform="LinkedIn"
            context="Evento"
            text={`El [FECHA] nos encontramos en [LUGAR] para [NOMBRE DEL EVENTO].

Encuentro presencial de la comunidad tech marplatense. Entrada libre.

Más info y agenda: ${BRAND}`}
          />
        </CopyGrid>

        <h3 className="mb-4 mt-10 text-lg font-semibold text-foreground">Instagram y X</h3>
        <p className="mb-4 text-[15px] text-muted-foreground">
          Para imágenes usá la plantilla <strong className="font-medium text-foreground">Marea duotono</strong> del{" "}
          <Link href="/brand#redes" className="underline underline-offset-2">
            brand kit
          </Link>
          . Texto de apoyo:
        </p>
        <CopyGrid>
          <CopySample
            platform="IG / X"
            context="Post con placa"
            text={`¿Vivís en Mar del Plata y trabajás en tech?

En ${BRAND} publicamos eventos y noticias de la comunidad.

${BRAND}`}
          />
          <CopySample
            platform="IG / X"
            context="Recordatorio"
            text={`Mañana: [NOMBRE DEL EVENTO], [HORA], [LUGAR].

Nos vemos ahí. Cupos y detalles en ${BRAND}`}
          />
        </CopyGrid>
      </KitSection>

      <KitSection id="eventos">
        <KitHeading
          label="03"
          title="Difusión de eventos"
          lead="Misma voz en todos los canales. Reemplazá los corchetes y revisá fecha y lugar antes de publicar."
        />
        <CopyGrid>
          <CopySample
            platform="Anuncio"
            context="Primera publicación"
            text={`Próximo encuentro de la comunidad

[NOMBRE DEL EVENTO]
[Fecha] · [Hora]
[Lugar]

[Una o dos líneas sobre el formato o la charla]

Entrada libre. Anotate en ${BRAND}`}
          />
          <CopySample
            platform="Cierre"
            context="Después del evento"
            text={`Gracias a quienes vinieron a [NOMBRE DEL EVENTO].

[Foto o una línea sobre cómo salió]

Seguimos en ${BRAND} con el calendario del mes.`}
          />
        </CopyGrid>

        <KitPanel className="mt-6">
          <h3 className="mb-4 text-base font-semibold text-foreground">Checklist de comunicación</h3>
          <ul className="space-y-3 text-[15px] text-muted-foreground">
            <li>
              <span className="font-mono text-xs text-foreground">T-14 días</span> Anuncio en redes y en el sitio
            </li>
            <li>
              <span className="font-mono text-xs text-foreground">T-2 días</span> Recordatorio con lugar y hora
            </li>
            <li>
              <span className="font-mono text-xs text-foreground">Día 0</span> Mensaje corto el mismo día
            </li>
            <li>
              <span className="font-mono text-xs text-foreground">T+3 días</span> Agradecimiento o resumen con fotos
            </li>
          </ul>
        </KitPanel>
      </KitSection>

      <KitSection id="colaborar">
        <KitHeading
          label="04"
          title="Colaboradores"
          lead="Para empresas o instituciones que quieran apoyar encuentros o visibilizar oportunidades. Sin prometer cifras de alcance."
        />
        <KitPanel>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            {BRAND} conecta talento tech local con encuentros, contenido y visibilidad en la costa atlántica. Podemos
            co-organizar un meetup, difundir oportunidades laborales serias o aparecer como colaboradores en el sitio
            cuando haya acuerdo claro.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a
                href="https://www.linkedin.com/company/mardelplata-dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribinos por LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="mailto:mardevplata@gmail.com">Correo</a>
            </Button>
          </div>
        </KitPanel>

        <div className="mt-6">
          <CopySample
            platform="Mail / DM"
            context="Primer contacto"
            text={`Hola [NOMBRE],

Te escribo de ${BRAND}, la comunidad tech de Mar del Plata. Organizamos encuentros y damos visibilidad al talento local.

Nos gustaría explorar [colaboración concreta] con [EMPRESA].

¿Te parece una llamada de 15 minutos esta semana?

Saludos,
[Tu nombre]`}
          />
        </div>
      </KitSection>

      <KitCrossLinks />
    </PageFrame>
  );
}

function ExportNote() {
  return (
    <p className="mb-6 text-[15px] text-muted-foreground">
      Tamaño de referencia de la comunidad: {COMMUNITY_SIZE_LABEL} personas (dato interno aprobado en docs). No uses otros
      números en piezas públicas sin confirmación.
    </p>
  );
}

function CopyGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2">{children}</div>;
}