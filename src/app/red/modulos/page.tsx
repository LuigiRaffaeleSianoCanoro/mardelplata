"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import RedHeader from "@/components/red/RedHeader";
import ModuleCard from "@/components/red/ModuleCard";
import ModuleSheet from "@/components/red/ModuleSheet";
import NewModuleDialog from "@/components/red/NewModuleDialog";
import { listModules } from "@/lib/red/queries";
import { useCurrentUserId } from "@/lib/red/useCurrentUserId";
import { useSheetSlugParam } from "@/lib/red/useSheetUrlSync";
import type { ModuleCardData, ModuleKind } from "@/lib/red/types";

const KIND_FILTERS: { id: ModuleKind | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "component", label: "Componentes" },
  { id: "hook", label: "Hooks" },
  { id: "helper", label: "Helpers" },
  { id: "integration", label: "Integraciones" },
  { id: "pattern", label: "Patterns" },
  { id: "snippet", label: "Snippets" },
];

export default function ModulesPage() {
  const userId = useCurrentUserId();
  const [modules, setModules] = useState<ModuleCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [openSlug, setOpenSlug] = useSheetSlugParam("m");
  const [creatingOpen, setCreatingOpen] = useState(false);
  const [filter, setFilter] = useState<ModuleKind | "all">("all");

  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    setLoading(true);
    setFailed(false);
    let cancelled = false;
    listModules({ throwOnError: true })
      .then((rows) => {
        if (!cancelled) {
          setModules(rows);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoading(false);
          setFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [retry]);

  const visible = filter === "all" ? modules : modules.filter((m) => m.kind === filter);

  return (
    <main className="max-w-6xl mx-auto px-2 sm:px-4 py-10">
      <RedHeader
        eyebrow="red · módulos"
        title="Módulos reutilizables"
        description="Explorá componentes, funciones y patrones de la comunidad para usar en tu proyecto. También podés compartir los tuyos."
        action={
          !userId ? (
            <Link
              className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm text-primary-foreground"
              href="/auth/login"
            >
              Iniciá sesión para participar
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setCreatingOpen(true)}
              className="rounded-lg bg-primary text-primary-foreground min-h-11 text-sm px-4 inline-flex items-center gap-2 disabled:opacity-50"
            >
              <Plus size={14} /> Nuevo módulo
            </button>
          )
        }
      />

      <div className="flex items-center gap-1 mb-6 p-1 rounded-full bg-card border w-fit overflow-x-auto max-w-full">
        {KIND_FILTERS.map((k) => (
          <button
            key={k.id}
            type="button"
            aria-pressed={filter === k.id}
            onClick={() => setFilter(k.id)}
            className={`px-3.5 min-h-10 rounded-full text-[0.78rem] transition-colors whitespace-nowrap ${
              filter === k.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-xl border bg-card p-5 h-[200px] animate-pulse opacity-50" />
          ))}
        </div>
      ) : failed ? (
        <div role="status" className="rounded-xl border bg-card p-6">
          <p>No pudimos cargar esta sección.</p>
          <button type="button" className="mt-3 min-h-11 underline" onClick={() => setRetry((n) => n + 1)}>
            Volver a intentar
          </button>
        </div>
      ) : visible.length === 0 ? (
        <div className="rounded-xl border bg-card p-10 text-center">
          <p className="text-muted-foreground font-light">Sin módulos en esta categoría.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((m) => (
            <ModuleCard key={m.id} module={m} onOpen={setOpenSlug} />
          ))}
        </div>
      )}

      <ModuleSheet slug={openSlug} onClose={() => setOpenSlug(null)} />
      <NewModuleDialog
        open={creatingOpen}
        onClose={() => setCreatingOpen(false)}
        userId={userId}
        onCreated={(m) => {
          setModules((prev) => [m, ...prev]);
          setOpenSlug(m.slug);
        }}
      />
    </main>
  );
}
