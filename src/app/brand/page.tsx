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
  description: "Logo, colores, tipografía, voz y componentes UI del sitio mardelplata.dev.ar.",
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
  { name: "--background", hex: "#0a0a0a", usage: "Fondo principal (dark). En light: #fafafa." },
  { name: "--foreground", hex: "#ededed", usage: "Texto principal (dark). En light: #0a0a0a." },
  { name: "--card", hex: "#0f0f0f", usage: "Superficies y tarjetas (dark)." },
  { name: "--border", hex: "#1f1f1f", usage: "Líneas de 1px entre bloques." },
  { name: "--border-strong", hex: "#2e2e2e", usage: "Contornos de controles y inputs." },
  { name: "--muted-foreground", hex: "#a1a1a1", usage: "Bajadas, metadata y .dev.ar en el lockup." },
  { name: "--primary", hex: "#ededed", usage: "Botón primario (relleno claro sobre fondo oscuro)." },
  { name: "--oxido", hex: "#ff5c26", usage: "Único acento de color en la UI: dot «Próximo», focus, toasts." },
] as const;

const SOCIAL_COLORS = [
  { name: "Duotono azul", hex: "#0077B6", usage: "Capa sobre fotos reales en placas IG/X (Marea duotono)." },
  { name: "Celeste ¿?", hex: "#48CAE4", usage: "Signos de pregunta en el gancho inferior de la placa." },
] as const;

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
        description="Referencia viva del sitio: logo real, tokens de v3 y voz rioplatense. Para copy y difusión, usá también el marketing kit."
      />

      <KitNav items={NAV.map(([href, label]) => ({ href, label }))} />

      <KitSection id="logo">
        <KitHeading
          label="01"
          title="Logo"
          lead="La marca en producción es Rambla (lobo de la rambla) con lockup mardelplata.dev.ar. Ficha se usa en favicon y avatares. Fuente: components/v3/Logo.tsx."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <KitPanel className="flex flex-col items-center gap-8 bg-background text-foreground">
            <Lockup className="scale-125" />
            <LogoMark variant="rambla" className="size-10" title="Marca rambla" />
            <p className="text-center text-xs text-muted-foreground">Sobre fondo oscuro (header y sitio)</p>
          </KitPanel>
          <KitPanel className="flex flex-col items-center gap-8 bg-[#fafafa] text-[#0a0a0a]">
            <Image
              src="/brand/lockup-rambla-claro.png"
              alt="Lockup oficial mardelplata.dev.ar sobre fondo claro"
              width={320}
              height={80}
              className="h-auto w-full max-w-[280px]"
            />
            <p className="text-center text-xs text-[#6b6b6b]">Lockup PNG para fondos claros (prensa, slides)</p>
          </KitPanel>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <KitPanel>
            <p className="v3-label mb-3 text-muted-foreground">Header</p>
            <p className="text-[15px] text-foreground">
              Marca a 26px de alto dentro de una barra de ~56px. Nunca escalar el logo como elemento hero.
            </p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-3 text-muted-foreground">Área de respeto</p>
            <p className="text-[15px] text-foreground">
              Dejá al menos la altura del ícono libre alrededor del lockup en piezas impresas o placas.
            </p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-3 text-muted-foreground">Descargas</p>
            <ul className="space-y-2 text-[15px]">
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/mark-rambla.svg" download>
                  mark-rambla.svg
                </a>
              </li>
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/mark-ficha.svg" download>
                  mark-ficha.svg
                </a>
              </li>
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/lockup-rambla-claro.png" download>
                  lockup-rambla-claro.png
                </a>
              </li>
              <li>
                <a className="text-foreground underline underline-offset-2" href="/brand/mardelplata-dev-ar-icon-512.png" download>
                  icono 512px
                </a>
              </li>
            </ul>
          </KitPanel>
        </div>

        <KitPanel className="mt-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Evitá</h3>
          <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            <li>Nombres viejos (MdPDev, mardelplata.dev sin .ar) o mayúsculas inventadas.</li>
            <li>Redibujar el lobo: usá el componente o los SVG del repo.</li>
            <li>Logo gigante en el hero del sitio o sobre fotos sin contraste.</li>
            <li>Deformar el ícono o cambiar la proporción del tile Ficha.</li>
          </ul>
        </KitPanel>
      </KitSection>

      <KitSection id="color">
        <KitHeading
          label="02"
          title="Color en la UI"
          lead="Tokens en src/styles/v3.css dentro de .v3-shell. Un solo acento de color: óxido. El resto es escala de grises estilo Vercel."
        />
        <ColorTokenGrid tokens={UI_COLORS} />
        <KitPanel className="mt-6">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            <strong className="font-medium text-foreground">Regla óxido:</strong> usá{" "}
            <code className="font-mono text-sm">--oxido</code> y{" "}
            <code className="font-mono text-sm">--ring</code> solo para estados que necesitan atención (próximo evento,
            foco de teclado, toast). No conviertas óxido en color de marca de fondos completos.
          </p>
          <p className="mt-3 text-[15px] text-muted-foreground">
            En tema claro, óxido pasa a <span className="font-mono text-sm">#e5480f</span> automáticamente.
          </p>
        </KitPanel>
      </KitSection>

      <KitSection id="tipo">
        <KitHeading
          label="03"
          title="Tipografía"
          lead="Oswald para titulares display, Inter para cuerpo, Geist Mono para labels. Cargadas en el layout del shell v3."
        />
        <div className="space-y-6">
          <KitPanel>
            <p className="v3-label mb-4 text-muted-foreground">Display · Oswald 700</p>
            <p className="v3-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase">COMUNIDAD EN LA COSTA</p>
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">.v3-display · tracking -0.005em · leading 0.95</p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-4 text-muted-foreground">Cuerpo · Inter</p>
            <p className="text-lg leading-relaxed text-foreground">
              Sumate a las juntadas, mirá los próximos eventos y seguí lo que pasa en la escena tech de Mar del Plata.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Texto secundario y párrafos largos en 15–16px con buen interlineado.
            </p>
          </KitPanel>
          <KitPanel>
            <p className="v3-label mb-4 text-muted-foreground">Labels · Geist Mono</p>
            <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              Próximo encuentro · Mar del Plata
            </p>
          </KitPanel>
          <KitPanel>
            <p className="text-[15px] text-muted-foreground">
              Nombre del sitio en UI:{" "}
              <span className="font-semibold text-foreground">mardelplata</span>
              <span className="font-mono text-muted-foreground">.dev.ar</span>
            </p>
          </KitPanel>
        </div>
      </KitSection>

      <KitSection id="redes">
        <KitHeading
          label="04"
          title="Placas para redes (Marea duotono)"
          lead="Plantilla para Instagram y X: foto real a sangre, duotono azul con grano, gancho en negrita abajo con ¿? en celeste, lockup chico abajo."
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
          <h3 className="mb-3 text-base font-semibold text-foreground">Paleta solo para redes</h3>
          <ColorTokenGrid tokens={SOCIAL_COLORS} />
          <ul className="mt-6 list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            <li>Foto de archivo o propia con permiso. Sin logos ajenos ni texto incrustado en la imagen base.</li>
            <li>Gancho en una o dos líneas, voseo, signos ¿? resaltados en #48CAE4.</li>
            <li>Lockup chico centrado abajo; en Instagram no pongas URL minúscula arriba a la izquierda.</li>
          </ul>
        </KitPanel>
      </KitSection>

      <KitSection id="voz">
        <KitHeading
          label="05"
          title="Voz"
          lead="Español rioplatense con voseo. Comunidad abierta, concreta, sin corporate speak ni inglés en CTAs."
        />
        <div className="space-y-2">
          <VoiceRow
            context="CTA principal"
            prefer="Sumate a la comunidad"
            avoid="Join our community"
          />
          <VoiceRow
            context="Invitación"
            prefer="Anotate al próximo encuentro"
            avoid="Registrate ahora"
          />
          <VoiceRow
            context="Identidad"
            prefer="La comunidad tech de Mar del Plata y la costa"
            avoid="El hub líder de networking"
          />
          <VoiceRow
            context="Redes"
            prefer="Más info en mardelplata.dev.ar"
            avoid="Link en la bio"
          />
        </div>
      </KitSection>

      <KitSection id="ui">
        <KitHeading
          label="06"
          title="Componentes UI"
          lead="shadcn en components/shadcn. Cards con borde 1px, radio 12px, sin sombras pesadas en dark."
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
          <p className="v3-label mb-4 text-muted-foreground">Tarjeta tipo lista</p>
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
              <li>Usá tokens v3, no hex sueltos en componentes nuevos.</li>
              <li>Priorizá fotos reales y copy en voseo.</li>
              <li>Mantené un solo acento óxido en la web.</li>
            </ul>
          </KitPanel>
          <KitPanel>
            <h3 className="mb-3 font-semibold text-foreground">Evitá</h3>
            <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
              <li>Paletas ocean/sand v2 y tipografía Space Grotesk del brand book viejo.</li>
              <li>Métricas inventadas (solo ~700 personas si hace falta citar tamaño).</li>
              <li>Bordes de color en cards, badges en cada fila, subtítulos redundantes.</li>
              <li>Tuteo («únete», «anótate») en copy nuevo.</li>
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