"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import RedHeader from "@/components/red/RedHeader";
import IdeaCard from "@/components/red/IdeaCard";
import IdeaSheet from "@/components/red/IdeaSheet";
import NewIdeaDialog from "@/components/red/NewIdeaDialog";
import { followedIdeaIds, listIdeas } from "@/lib/red/queries";
import { useCurrentUserId } from "@/lib/red/useCurrentUserId";
import { useSheetSlugParam } from "@/lib/red/useSheetUrlSync";
import type { IdeaCardData } from "@/lib/red/types";

type FilterMode = "all" | "following" | "mine";

export default function IdeasPage() {
  const userId = useCurrentUserId();
  const [ideas, setIdeas] = useState<IdeaCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<FilterMode>("all");
  const [openSlug, setOpenSlug] = useSheetSlugParam("i");
  const [creatingOpen, setCreatingOpen] = useState(false);

  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    setLoading(true);
    setFailed(false);
    let cancelled = false;
    listIdeas({ throwOnError: true })
      .then((rows) => {
        if (!cancelled) {
          setIdeas(rows);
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

  const [following, setFollowing] = useState<Set<string> | null>(null);
  useEffect(() => {
    if (!userId || mode !== "following" || openSlug) return;
    let active = true;
    setFollowing(null);
    followedIdeaIds(userId)
      .then((ids) => {
        if (active) setFollowing(ids);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [userId, mode, openSlug, retry]);

  const visible =
    !userId || mode === "all"
      ? ideas
      : ideas.filter((idea) => (mode === "mine" ? idea.created_by === userId : following?.has(idea.id)));

  return (
    <main className="max-w-6xl mx-auto px-2 sm:px-4 py-10">
      <RedHeader
        eyebrow="red · ideas"
        title="Ideas para proyectos"
        description="Seguí las propuestas que te interesan. Si ya estás trabajando en una, vinculala con tu proyecto."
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
              <Plus size={14} /> Nueva idea
            </button>
          )
        }
      />

      {userId && (
        <div className="flex items-center gap-1 mb-6 p-1 rounded-full bg-card border w-fit">
          {(["all", "following", "mine"] as FilterMode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`px-3.5 min-h-10 rounded-full text-[0.78rem] transition-colors ${
                mode === m
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {m === "all" ? "Todas" : m === "following" ? "Sigo" : "Mías"}
            </button>
          ))}
        </div>
      )}

      {loading || (!failed && userId && mode === "following" && following === null) ? (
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
          <p className="text-muted-foreground font-light">
            {mode === "following"
              ? "Todavía no seguís ninguna idea."
              : mode === "mine"
                ? "Todavía no publicaste ideas."
                : "Todavía no hay ideas publicadas."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((i) => (
            <IdeaCard key={i.id} idea={i} onOpen={setOpenSlug} />
          ))}
        </div>
      )}

      <IdeaSheet slug={openSlug} onClose={() => setOpenSlug(null)} />
      <NewIdeaDialog
        open={creatingOpen}
        onClose={() => setCreatingOpen(false)}
        userId={userId}
        onCreated={(i) => {
          setIdeas((prev) => [i, ...prev]);
          setOpenSlug(i.slug);
        }}
      />
    </main>
  );
}
