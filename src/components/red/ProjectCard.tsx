"use client";

import { GitBranch, ExternalLink, Users, Eye } from "lucide-react";
import type { ProjectCardData } from "@/lib/red/types";

const STATUS_LABEL = { active: "Activo", paused: "Pausado", archived: "Archivado" };

interface ProjectCardProps {
  project: ProjectCardData;
  onOpen?: (slug: string) => void;
}

export function ProjectCardSkeleton() {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border bg-card p-5 animate-pulse" aria-hidden>
      <div className="mb-4 h-3 w-16 rounded bg-muted" />
      <div className="mb-2 h-6 w-[75%] rounded bg-muted" />
      <div className="mb-5 space-y-2">
        <div className="h-3 w-full rounded bg-muted/80" />
        <div className="h-3 w-[90%] rounded bg-muted/80" />
        <div className="h-3 w-[60%] rounded bg-muted/80" />
      </div>
      <div className="mt-auto flex gap-3 border-t pt-2">
        <div className="h-3 w-10 rounded bg-muted" />
        <div className="h-3 w-10 rounded bg-muted" />
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="relative flex min-w-0 flex-col rounded-xl border bg-card p-5 hover:border-oxido focus-within:ring-2 focus-within:ring-ring">
      <p className="v3-label mb-4 flex items-center gap-2">
        {project.status === "active" && <span className="v3-dot" aria-hidden />}
        {STATUS_LABEL[project.status]}
      </p>
      <h2 className="mb-2 text-xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">
        {onOpen ? (
          <button
            className="cursor-pointer text-left after:absolute after:inset-0"
            onClick={() => onOpen(project.slug)}
          >
            {project.name}
          </button>
        ) : (
          project.name
        )}
      </h2>
      {project.description && (
        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-3 border-t pt-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Users aria-hidden size={14} />
          <span className="sr-only">Colaboradores</span>
          {project.contributors_count}
        </span>
        <span className="flex items-center gap-1">
          <Eye aria-hidden size={14} />
          <span className="sr-only">Seguidores</span>
          {project.followers_count}
        </span>
        {project.repo_url && (
          <a
            href={project.repo_url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative ml-auto flex min-h-10 items-center gap-1 hover:underline"
          >
            <GitBranch size={14} aria-hidden /> Código
          </a>
        )}
        {project.demo_url && (
          <a
            href={project.demo_url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex min-h-10 items-center gap-1 hover:underline"
          >
            Demo <ExternalLink size={14} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
