import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageFrame, PageHero } from "@/components/v3/Page";
import { Lockup, LogoMark } from "@/components/v3/Logo";
import { Button } from "@/components/shadcn/button";
import { ColorSwatch } from "@/components/brand-kit/ColorSwatch";
import { KitCrossLinks, KitHeading, KitNav, KitPanel, KitSection, VoiceRow } from "@/components/brand-kit/layout";
import { BRAND } from "@/lib/v3/brand";

export const metadata: Metadata = {
  title: `Brand kit — ${BRAND}`,
  description: "Logo, colores, tipografía, voz y piezas de la comunidad mardelplata.dev.ar.",
  alternates: { canonical: "/brand" },
};

const NAV = [
  ["#logo", "Logo"],
  ["#color", "Color"],
  ["#tipo", "Tipografía"],
  ["#redes", "Redes"],
  ["#voz", "Voz"],
  ["#ui", "UI"],
  ["#reglas", "Reglas"],
] as const;

const UI_COLORS = [
  { name: "Fondo", hex: "#0a0a0a", usage: "Fondo principal del sitio (modo oscuro). En modo claro: #fafafa." },
  { name: "Texto", hex: "#ededed", usage: "Títulos y párrafos sobre fondo oscuro. En modo claro: #0a0a0a." },
  { name: "Tarjeta", hex: "#0f0f0f", usage: "Bloques y tarjetas sobre el fondo oscuro." },
  { name: "Borde", hex: "#1f1f1f", usage: "Líneas finas entre secciones y filas." },
  { name: "Borde fuerte", hex: "#2e2e2e", usage: "Contorno de botones y campos." },
  { name: "Texto suave", hex: "#a1a1a1", usage: "Bajadas, fechas y el .dev.ar del lockup." },
  { name: "Botón primario", hex: "#ededed", usage: "Relleno del botón principal sobre fondo oscuro." },
  { name: "Óxido", hex: "#ff5c26", usage: "Único acento de color en la web: avisos, foco y «próximo»." },
] as const;

const SOCIAL_COLORS = [
  { name: "Duotono azul", hex: "#0077B6", usage: "Capa sobre fotos reales en placas de Instagram y X." },
  { name: "Celeste ¿?", hex: "#48CAE4", usage: "Signos de pregunta en el gancho inferior de la placa." },
] as const;

const LIGHT_INK = "text-[#0a0a0a] [&_.font-mono]:text-[#6b6b6b]";

export default function BrandPage() {
  return (
    <PageFrame className="max-w-[900px]">
      <PageHero
        eyebrow="Identidad"
        title={
          <>
            Brand kit{" "}
            <span className="font-mono text-[0.92em] font-normal tracking-[-0.04em] text-muted-foreground">
              {BRAND}
            </span>
          </>
        }
        description="Guía para armar piezas de la comunidad: logo, colores, tipografía y placas de redes. Para textos de difusión, mirá el marketing kit."
      />

      <KitNav items={NAV.map(([href, label]) => ({ href, label }))} />

      <KitSection id="logo">
        <KitHeading
          label="01"
          title="Logo"
          lead="El lobo de la Rambla va con el nombre mardelplata.dev.ar. La ficha cuadrada sirve para íconos y avatares."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <KitPanel className="flex flex-col items-center gap-6 bg-background text-foreground">
            <Lockup className="scale-125" />
            <LogoMark variant="rambla" className="size-10" title="Marca rambla" />
            <p className="text-center text-xs text-muted-foreground">Sobre fondo oscuro, como en el sitio</p>
            <div className="w-full border-t border-border pt-6">
              <p className="mb-3 text-center text-xs text-muted-foreground">PNG claro para fondos oscuros (prensa, overlays)</p>
              <Image
                src="/brand/lockup-rambla-claro.png"
                alt=""
                width={280}
                height={70}
                className="mx-auto h-auto w-full max-w-[240px]"
              />
            </div>
          </KitPanel>
          <KitPanel className="flex flex-col items-center gap-8 bg-[#fafafa]">
            <Lockup
              className={`scale-125 ${LIGHT_INK}`}
              markClassName="text-[#0a0a0a]"
              textClassName="text-[#0a0a0a]"
            />
            <LogoMark variant="rambla" className="size-10 text-[#0a0a0a]" title="Marca rambla" />
            <p className="text-center text-xs text-[#6b6b6b]">Tinta oscura sobre fondo claro (folletos, documentos)</p>
          </KitPanel>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <KitPanel>
            <p className="v3-label mb-3 text-muted-foreground">Tamaño en el sitio</p>
            <p className="text-[15px] text-foreground">
              Ícono de 26px de alto en la barra (~56px). No lo uses como titular gigante del hero.
            </p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-3 text-muted-foreground">Área de respeto</p>
            <p className="text-[15px] text-foreground">
              Dejá al menos la altura del ícono libre alrededor del lockup en impresos y placas.
            </p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-3 text-muted-foreground">Descargas</p>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/lockup-rambla-ink.svg" download>
                  Lockup tinta oscura (SVG)
                </a>
              </li>
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/lockup-rambla-claro.png" download>
                  Lockup claro (PNG, fondos oscuros)
                </a>
              </li>
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/mark-rambla.svg" download>
                  Solo ícono Rambla (SVG)
                </a>
              </li>
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/mark-ficha.svg" download>
                  Ícono ficha (SVG)
                </a>
              </li>
              <li>
                <a
                  className="text-foreground underline underline-offset-2"
                  href="/brand/mardelplata-dev-ar-icon-512.png"
                  download
                >
                  Ícono app 512px (PNG)
                </a>
              </li>
            </ul>
          </KitPanel>
        </div>

        <KitPanel className="mt-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Evitá</h3>
          <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            <li>Nombres viejos (MdPDev, mardelplata.dev sin .ar) o mayúsculas inventadas.</li>
            <li>Redibujar el lobo: usá los archivos de esta página.</li>
            <li>Logo enorme en portadas o sobre fotos sin contraste.</li>
            <li>Achatar el ícono o cambiar la forma de la ficha cuadrada.</li>
          </ul>
        </KitPanel>
      </KitSection>

      <KitSection id="color">
        <KitHeading
          label="02"
          title="Color del sitio"
          lead="Casi todo es negro, gris y blanco. El naranja óxido es el único acento de color en la web."
        />
        <ColorTokenGrid tokens={UI_COLORS} />
        <KitPanel className="mt-6">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            <strong className="font-medium text-foreground">Óxido:</strong> usalo solo cuando algo pide atención
            (próximo evento, foco de teclado, aviso). No pintes secciones enteras de naranja.
          </p>
          <p className="mt-3 text-[15px] text-muted-foreground">
            En modo claro del sitio, el óxido es un poco más oscuro: <span className="font-mono text-sm">#e5480f</span>.
          </p>
        </KitPanel>
      </KitSection>

      <KitSection id="tipo">
        <KitHeading
          label="03"
          title="Tipografía"
          lead="Oswald para titulares, Inter para leer, Geist Mono para etiquetas chicas en mayúsculas."
        />
        <div className="space-y-6">
          <KitPanel>
            <p className="v3-label mb-4 text-muted-foreground">Titulares · Oswald 700</p>
            <p className="v3-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase">COMUNIDAD EN LA COSTA</p>
            <p className="mt-2 text-[13px] text-muted-foreground">Mayúsculas, peso 700, interletra compacta.</p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-4 text-muted-foreground">Cuerpo · Inter</p>
            <p className="text-lg leading-relaxed text-foreground">
              Sumate a las juntadas, mirá los próximos eventos y seguí lo que pasa en la escena tech de Mar del Plata.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Párrafos de 15 a 16px con buen espacio entre líneas.</p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-4 text-muted-foreground">Etiquetas · Geist Mono</p>
            <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              Próximo encuentro · Mar del Plata
            </p>
          </KitPanel>
          <KitPanel>
            <p className="text-[15px] text-muted-foreground">
              Nombre en piezas digitales:{" "}
              <span className="font-semibold text-foreground">mardelplata</span>
              <span className="font-mono text-muted-foreground">.dev.ar</span> (el dominio un poco más suave).
            </p>
          </KitPanel>
        </div>
      </KitSection>

      <KitSection id="redes">
        <KitHeading
          label="04"
          title="Placas para redes (Marea duotono)"
          lead="Para Instagram y X: foto real a sangre, filtro azul con grano, pregunta abajo con ¿? en celeste y lockup chico."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-border">
            <Image
              src="/brand/placas/mdp-eventos-ig.png"
              alt="Ejemplo de placa: gancho sobre foto con duotono azul"
              width={1080}
              height={1350}
              className="h-auto w-full"
            />
            <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              Eventos en la costa
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-border">
            <Image
              src="/brand/placas/mdp-estudiar-ig.png"
              alt="Ejemplo de placa: estudiar tech con duotono"
              width={1080}
              height={1350}
              className="h-auto w-full"
            />
            <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              Estudiar y crecer en tech
            </figcaption>
          </figure>
        </div>
        <KitPanel className="mt-6">
          <h3 className="mb-3 text-base font-semibold text-foreground">Colores solo para redes</h3>
          <ColorTokenGrid tokens={SOCIAL_COLORS} />
          <ul className="mt-6 list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            <li>Foto propia o con permiso. Sin logos ajenos ni texto quemado en la imagen base.</li>
            <li>Gancho en una o dos líneas, en voseo; los ¿? van en celeste #48CAE4.</li>
            <li>Lockup chico abajo al centro. En Instagram no pongas la URL arriba a la izquierda.</li>
          </ul>
        </KitPanel>
      </KitSection>

      <KitSection id="voz">
        <KitHeading
          label="05"
          title="Voz"
          lead="Español rioplatense con voseo. Cercano y claro, sin inglés en botones ni frases corporativas."
        />
        <div className="space-y-2">
          <VoiceRow context="CTA principal" prefer="Sumate a la comunidad" avoid="Join our community" />
          <VoiceRow context="Invitación" prefer="Anotate al próximo encuentro" avoid="Registrate ahora" />
          <VoiceRow
            context="Identidad"
            prefer="La comunidad tech de Mar del Plata y la costa"
            avoid="El hub líder de networking"
          />
          <VoiceRow context="Redes" prefer="Más info en mardelplata.dev.ar" avoid="Link en la bio" />
        </div>
      </KitSection>

      <KitSection id="ui">
        <KitHeading
          label="06"
          title="Botones y tarjetas"
          lead="Bordes finos, esquinas redondeadas suaves, poco brillo. Igual que el resto del sitio."
        />
        <KitPanel>
          <p className="v3-label mb-4 text-muted-foreground">Botones</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg">Primario</Button>
            <Button variant="outline" size="lg">
              Outline
            </Button>
            <Button variant="ghost" size="lg">
              Ghost
            </Button>
          </div>
        </KitPanel>
        <KitPanel className="mt-4">
          <p className="v3-label mb-4 text-muted-foreground">Fila clicable</p>
          <Link
            href="/eventos"
            className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card/70 px-4 py-4 transition-colors hover:bg-card"
          >
            <span className="text-[15px] font-medium text-foreground">Próximos eventos</span>
            <span className="text-muted-foreground" aria-hidden>
              ›
            </span>
          </Link>
        </KitPanel>
      </KitSection>

      <KitSection id="reglas">
        <KitHeading label="07" title="Reglas rápidas" />
        <div className="grid gap-4 md:grid-cols-2">
          <KitPanel>
            <h3 className="mb-3 font-semibold text-foreground">Hacé</h3>
            <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
              <li>Escribí siempre mardelplata.dev.ar.</li>
              <li>Reutilizá los colores de esta guía en piezas nuevas.</li>
              <li>Priorizá fotos reales y textos en voseo.</li>
              <li>Un solo acento naranja en la web.</li>
            </ul>
          </KitPanel>
          <KitPanel>
            <h3 className="mb-3 font-semibold text-foreground">Evitá</h3>
            <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
              <li>La paleta azul y arena del brand kit viejo.</li>
              <li>Números de comunidad inventados (si citás tamaño, ~700 personas).</li>
              <li>Bordes de color en cada tarjeta o etiquetas en todas las filas.</li>
              <li>Tuteo («únete», «anótate») en textos nuevos.</li>
            </ul>
          </KitPanel>
        </div>
      </KitSection>

      <KitCrossLinks />
    </PageFrame>
  );
}

function ColorTokenGrid({
  tokens,
}: {
  tokens: readonly { name: string; hex: string; usage: string }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {tokens.map((t) => (
        <ColorSwatch key={t.name} name={t.name} hex={t.hex} usage={t.usage} />
      ))}
    </div>
  );
}