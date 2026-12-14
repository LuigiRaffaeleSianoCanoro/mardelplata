"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { read } from "@/lib/primer-trabajo/storage";

export default function Progress({ taskIds }: { taskIds: string[] }) {
  const [state, setState] = useState<ReturnType<typeof read>>();
  useEffect(() => {
    const refresh = () => setState(read());
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  const done = taskIds.filter((id) => state?.checklistCheckedIds.includes(id)).length;
  const started = state?.diagnosticResult || done > 0;
  const actions = [
    {
      href: "/primer-trabajo/diagnostico",
      label: state?.diagnosticResult ? "Revisá tu diagnóstico" : "Hacé el diagnóstico",
    },
    {
      href: "/primer-trabajo/plan",
      label: done > 0 && done < taskIds.length ? "Retomá tu plan" : "Ver plan de acción",
    },
  ];
  if (started) actions.reverse();

  return (
    <section aria-label="Tu progreso" className="rounded-2xl border border-border-strong bg-card p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h2 className="v3-label">Tu plan de acción</h2>
        <span className="font-mono text-xs" aria-live="polite">
          {state ? `${done} de ${taskIds.length} tareas` : "Cargando…"}
        </span>
      </div>
      <div className="my-5 flex h-9 gap-1" aria-hidden>
        {taskIds.map((id, i) => (
          <span key={id} className={`flex-1 rounded-sm ${i < done ? "bg-oxido" : "bg-border-strong"}`} />
        ))}
      </div>
      <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
        {started
          ? "Tu progreso queda guardado en este navegador. Podés volver al plan cuando quieras."
          : "El diagnóstico te ayuda a elegir las primeras tareas. Guardamos tu avance en este navegador."}
      </p>
      {actions.map(({ href, label }, index) => (
        <Link
          key={href}
          href={href}
          prefetch={false}
          className={`mt-2 flex min-h-12 items-center justify-between gap-2 rounded-lg px-4 text-sm font-medium focus-visible:outline-ring ${index ? "border border-border-strong hover:bg-accent" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
        >
          {label}
          <ArrowRight size={17} aria-hidden />
        </Link>
      ))}
    </section>
  );
}
