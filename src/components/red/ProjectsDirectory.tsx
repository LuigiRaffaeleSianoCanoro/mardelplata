"use client";

// Directorio de proyectos opensource. Se monta tanto desde /red (dentro
// del AppShell autenticado) como desde /proyectos (publico, con Navbar y
// Footer del landing) — feedback Franco: el cambio brusco a la app
// cuando tocas "Comunidad" desde el landing es molesto, queremos que la
// gente pueda ver los proyectos sin entrar al app.

import { useEffect, useState } from "react";
import Link from "next/link";
import { searchKey } from "@/components/discovery/search";
import { LogIn, Plus } from "lucide-react";
import RedHeader from "@/components/red/RedHeader";
import ProjectCard, { ProjectCardSkeleton } from "@/components/red/ProjectCard";
import ProjectSheet from "@/components/red/ProjectSheet";
import NewProjectDialog from "@/components/red/NewProjectDialog";
import { listPublicProjects } from "@/lib/red/queries";
import { useCurrentUserId } from "@/lib/red/useCurrentUserId";
import { useSheetSlugParam } from "@/lib/red/useSheetUrlSync";
import type { ProjectCardData } from "@/lib/red/types";

export default function ProjectsDirectory() {
  const userId = useCurrentUserId();
  const [projects, setProjects] = useState<ProjectCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [openSlug, setOpenSlug] = useSheetSlugParam("p");
  const [creatingOpen, setCreatingOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [retry, setRetry] = useState(0);
  const [failed, setFailed] = useState(false);
  const results = projects.filter((p) =>
    (!status || status === p.status) &&
    searchKey([p.name, p.description].join(" ")).includes(searchKey(search))
  );

  useEffect(() => {
    let cancelled = false;
    listPublicProjects({ throwOnError: true }).then((rows) => {
      if (!cancelled) {
        setProjects(rows);
        setLoading(false);
      }
    }).catch(() => {
      if (!cancelled) {
        setLoading(false);
        setFailed(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [retry]);

  return (
    <main className="max-w-6xl mx-auto py-10">
      <RedHeader
        eyebrow="red · open source"
        title="Proyectos de la comunidad"
        description="Explorá el código que compartimos en Mar del Plata. Seguí un proyecto, sumate al equipo o creá el tuyo."
        action={
          userId ? (
            <button
              type="button"
              onClick={() => {
                setOpenSlug(null);
                setCreatingOpen(true);
              }}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              <Plus size={14} /> Nuevo proyecto
            </button>
          ) : (
            <Link
              href="/auth/login"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              <LogIn size={14} /> Iniciá sesión
            </Link>
          )
        }
      />

      <nav aria-label="Explorar la red" className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link className="py-2 underline underline-offset-4" href="/red/ideas">Ideas de la comunidad</Link>
        <Link className="py-2 underline underline-offset-4" href="/red/modulos">Módulos reutilizables</Link>
        {userId && <Link className="py-2 underline underline-offset-4" href="/red/mis-proyectos">Mis proyectos</Link>}
      </nav>
      {projects.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <input type="search" aria-label="Buscar proyectos" value={search} onChange={(e) => setSearch(e.target.value)}
            className="h-11 min-w-0 flex-auto rounded-lg border bg-card px-4" placeholder="Buscá por nombre o descripción" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Estado del proyecto" className="h-11 rounded-lg border bg-card px-3 text-sm">
            <option value="">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="paused">Pausados</option>
            <option value="archived">Archivados</option>
          </select>
          <span role="status" className="text-sm text-muted-foreground">{results.length} de {projects.length}</span>
        </div>
      )}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      ) : failed ? (
        <div role="status" className="rounded-xl border bg-card p-6">
          <p>No pudimos cargar los proyectos.</p>
          <button className="mt-3 min-h-11 underline" onClick={() => { setLoading(true); setFailed(false); setRetry(retry + 1); }}>Volver a intentar</button>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/70 p-10 text-center">
          <p className="text-muted-foreground font-light">Todavía no hay proyectos. Sé el primero en arrancar uno.</p>
        </div>
      ) : results.length === 0 ? (
        <button className="min-h-11 underline" onClick={() => { setStatus(""); setSearch(""); }}>Limpiar filtros y ver todos los proyectos</button>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setOpenSlug} />
          ))}
        </div>
      )}

      <ProjectSheet slug={openSlug} onClose={() => setOpenSlug(null)} />
      <NewProjectDialog
        open={creatingOpen}
        onClose={() => setCreatingOpen(false)}
        userId={userId}
        onCreated={(p) => {
          setFailed(false);
          setSearch("");
          setStatus("");
          setProjects((prev) => [p, ...prev]);
          setOpenSlug(p.slug);
        }}
      />
    </main>
  );
}
