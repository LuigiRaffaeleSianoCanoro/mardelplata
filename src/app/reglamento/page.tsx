import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/v3/Page";

export const metadata: Metadata = {
  title: "Código de Conducta",
  description: "Reglamento y código de conducta de la comunidad de desarrolladores de Mar del Plata.",
};

const sections = [
  {
    title: "Respeto mutuo",
    body: "Tratá a todos los integrantes de la comunidad con respeto y consideración, independientemente de su nivel de experiencia, género, edad, nacionalidad, religión u orientación sexual. Las críticas constructivas son bienvenidas; los ataques personales, no.",
  },
  {
    title: "Inclusión y diversidad",
    body: "mardelplata.dev.ar es un espacio abierto para toda persona interesada en tecnología. Valoramos la diversidad de perspectivas y experiencias. Cualquier forma de discriminación o exclusión está prohibida.",
  },
  {
    title: "Comunicación constructiva",
    body: "Expresá tus ideas con claridad y buena fe. Escuchá activamente antes de responder. El desacuerdo técnico es natural y enriquecedor; la hostilidad y los insultos no tienen lugar aquí.",
  },
  {
    title: "Sin acoso",
    body: "No se tolerará ningún tipo de acoso, ya sea en eventos presenciales, en los grupos de mensajería o en cualquier canal oficial de la comunidad. Esto incluye comentarios ofensivos, persecución, contacto no deseado y cualquier otra conducta que haga sentir incómodo a un integrante.",
  },
  {
    title: "Privacidad",
    body: "Respetá la privacidad de los demás miembros. No compartas información personal de otros sin su consentimiento explícito. Las conversaciones privadas dentro de la comunidad no deben difundirse sin permiso.",
  },
  {
    title: "Espíritu de colaboración",
    body: "Esta comunidad crece cuando sus miembros comparten conocimiento, ayudan a quienes están aprendiendo y celebran los logros colectivos. Te invitamos a participar con generosidad: compartí recursos, respondé dudas y contribuí a hacer de mardelplata.dev.ar un espacio que nos represente a todos.",
  },
  {
    title: "Consecuencias",
    body: "El incumplimiento de este código puede derivar en una advertencia, la suspensión temporal o la expulsión definitiva de los espacios de la comunidad, según la gravedad del caso. Las decisiones las toman los fundadores o administradores designados.",
  },
];

export default function ReglamentoPage() {
  return (
    <PageFrame>
      <header className="mb-10 max-w-2xl">
        <p className="v3-label mb-4">Código de conducta</p>
        <h1 className="v3-display text-[clamp(42px,6vw,84px)]">Reglamento de la comunidad</h1>
        <p className="mt-5 leading-relaxed text-muted-foreground">
          En mardelplata.dev.ar creemos que la comunidad crece cuando sus miembros se sienten seguros,
          respetados e incluidos. Este código define las expectativas de conducta para todos.
        </p>
      </header>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_320px]">
        <ol>
          {sections.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[auto_1fr] gap-5 border-t py-6">
              <span aria-hidden className="font-mono text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="mb-3 text-xl font-semibold tracking-tight">{s.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <aside className="rounded-xl border bg-card p-6 lg:sticky lg:top-20">
          <h2 className="mb-4 text-xl font-semibold">¿Necesitás ayuda?</h2>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            Si presenciás o experimentás una situación que no cumpla con este código, ponete en contacto con
            los fundadores por Instagram o LinkedIn.
          </p>
          <a
            href="https://www.instagram.com/mardelplata.dev.ar/"
            target="_blank"
            rel="noopener noreferrer"
            className="block py-3 text-sm underline"
          >
            Contactar a los fundadores <span aria-hidden>→</span>
          </a>
          <Link
            href="/codigo-de-conducta#reportar"
            className="block rounded-lg bg-primary px-4 py-3 text-center text-sm text-primary-foreground"
          >
            Reportar por correo
          </Link>
          <Link href="/codigo-de-conducta" className="mt-4 block text-sm underline">
            Código de conducta completo
          </Link>
        </aside>
      </div>
      <p className="mt-10 text-xs text-muted-foreground">
        Última actualización: mayo 2026 · mardelplata.dev.ar
      </p>
    </PageFrame>
  );
}
