"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { X, Plus, GitBranch } from "lucide-react";
import {
  listPublicProjects,
  linkIdeaToProject,
} from "@/lib/red/queries";
import type { ProjectCardData, IdeaLinkType } from "@/lib/red/types";

interface LinkProjectDialogProps {
  open: boolean;
  onClose: () => void;
  ideaId: string;
  ideaTitle: string;
  userId: string;
  alreadyLinkedProjectIds: string[];
  onLinked: (projectId: string, linkType: IdeaLinkType) => void;
  inline?: boolean;
}

export default function LinkProjectDialog({
  open,
  onClose,
  ideaId,
  ideaTitle,
  userId,
  alreadyLinkedProjectIds,
  onLinked,
  inline = false,
}: LinkProjectDialogProps) {
  const [mounted, setMounted] = useState(false);
  const [projects, setProjects] = useState<ProjectCardData[]>([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string>("");
  const [linkType, setLinkType] = useState<IdeaLinkType>("related");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    listPublicProjects().then(setProjects);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelected("");
      setLinkType("related");
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => !alreadyLinkedProjectIds.includes(p.id))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.slug.includes(q));
  }, [projects, query, alreadyLinkedProjectIds]);

  if ((!inline && !mounted) || !open) return null;

  const handleSubmit = async () => {
    if (!selected || submitting) return;
    setSubmitting(true);
    const ok = await linkIdeaToProject({ ideaId, projectId: selected, linkType, userId });
    setSubmitting(false);
    if (ok) {
      onLinked(selected, linkType);
      onClose();
    }
  };

  const panel = (
      <div
        className={inline ? "red-inline-panel p-6 sm:p-8" : "red-dialog-panel"}
        role={inline ? undefined : "dialog"}
        aria-modal={inline ? undefined : true}
        aria-label={inline ? undefined : "Linkear proyecto"}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground mb-1">red · linkear</p>
            <h3 className="font-semibold tracking-[-0.04em] text-foreground text-2xl leading-tight">Conectar con un proyecto</h3>
            <p className="text-muted-foreground text-[0.78rem] mt-1 font-light">
              <span className="text-white/75">{ideaTitle}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-card transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground block mb-2">Tipo de link</label>
            <div className="flex items-center gap-1.5">
              {(["related", "implements"] as IdeaLinkType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setLinkType(t)}
                  className={`px-3 py-1.5 rounded-full text-[0.74rem] border transition-colors ${
                    linkType === t
                      ? "text-foreground border-[rgba(59,130,246,0.45)] bg-[rgba(59,130,246,0.18)]"
                      : "text-muted-foreground border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="text-white/40 text-[0.7rem] mt-2 font-light">
              <span className="text-muted-foreground">implements</span> marca la idea como en construcción.{" "}
              <span className="text-muted-foreground">related</span> es una conexión temática.
            </p>
          </div>

          <div>
            <label className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground block mb-2">Buscar proyecto</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nombre o slug…"
              className="red-input"
              autoFocus
            />
            <div className="mt-3 max-h-[260px] overflow-y-auto space-y-1.5 pr-1">
              {filtered.length === 0 ? (
                <p className="text-muted-foreground text-[0.78rem] font-light text-center py-6">
                  Sin proyectos que coincidan.
                </p>
              ) : (
                filtered.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelected(p.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors flex items-center gap-3 ${
                      selected === p.id
                        ? "border-[rgba(59,130,246,0.45)] bg-[rgba(59,130,246,0.10)]"
                        : "border-white/[0.06] bg-white/[0.03] hover:bg-card"
                    }`}
                  >
                    <GitBranch size={13} className="text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-white/90 text-sm font-light truncate">{p.name}</p>
                      <p className="text-white/40 text-[0.7rem] truncate">{p.slug}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-full text-[0.78rem] text-muted-foreground hover:text-foreground transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!selected || submitting || !userId}
            className="px-4 py-1.5 rounded-full text-[0.78rem] text-foreground border border-border-strong bg-foreground text-background hover:opacity-90 disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus size={13} /> Linkear
          </button>
        </div>
      </div>
  );

  if (inline) return panel;

  return createPortal(
    <div className="red-dialog-root">
      <button type="button" onClick={onClose} aria-label="Cerrar" className="red-dialog-backdrop" />
      {panel}
    </div>,
    document.body,
  );
}
