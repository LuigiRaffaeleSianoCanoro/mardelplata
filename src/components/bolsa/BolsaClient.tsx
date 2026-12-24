"use client";

import { useCallback, useEffect, useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { ArrowRight, LockKeyhole, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import type { ClassifiedKind, ClassifiedListing, JobPosition } from "@/lib/types/classifieds";
import ClassifiedCard from "./ClassifiedCard";
import ClassifiedModal from "./ClassifiedModal";
import PublishWizard from "./PublishWizard";

type VoteRow = { listing_id: string; vote: number; user_id: string };

type VoteAgg = { likes: number; dislikes: number; myVote: number | null };

function parseListing(row: Record<string, unknown>): ClassifiedListing {
  let positions: JobPosition[] = [];
  const raw = row.positions;
  if (Array.isArray(raw)) {
    positions = raw.map((p) => {
      if (typeof p !== "object" || p === null) return { title: "", description: "", link: "" };
      const o = p as Record<string, unknown>;
      return {
        title: typeof o.title === "string" ? o.title : "",
        description: typeof o.description === "string" ? o.description : "",
        link: typeof o.link === "string" ? o.link : "",
      };
    });
  }
  const tags = Array.isArray(row.tags) ? (row.tags as string[]).filter((t) => typeof t === "string") : [];

  return {
    id: String(row.id),
    author_id: String(row.author_id),
    kind: row.kind === "job" ? "job" : "freelance",
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    external_url: row.external_url == null ? null : String(row.external_url),
    positions,
    tags,
    created_at: String(row.created_at ?? ""),
    expires_at: String(row.expires_at ?? ""),
    author: (() => {
      const p = row.author;
      if (!p || typeof p !== "object") return null;
      const one = Array.isArray(p) ? p[0] : p;
      if (!one || typeof one !== "object") return null;
      const o = one as Record<string, unknown>;
      return {
        full_name: typeof o.full_name === "string" ? o.full_name : null,
      };
    })(),
  };
}

function buildVoteMap(
  votes: VoteRow[] | null,
  listingIds: string[],
  userId: string | undefined,
): Map<string, VoteAgg> {
  const map = new Map<string, VoteAgg>();
  for (const id of listingIds) {
    map.set(id, { likes: 0, dislikes: 0, myVote: null });
  }
  if (!votes) return map;
  for (const v of votes) {
    const cur = map.get(v.listing_id);
    if (!cur) continue;
    if (v.vote === 1) cur.likes += 1;
    else if (v.vote === -1) cur.dislikes += 1;
    if (userId && v.user_id === userId) cur.myVote = v.vote;
  }
  return map;
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function BolsaInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const deepId = searchParams.get("id");

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [listings, setListings] = useState<ClassifiedListing[]>([]);
  const [voteMap, setVoteMap] = useState<Map<string, VoteAgg>>(new Map());
  const [dataLoading, setDataLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [filterKind, setFilterKind] = useState<"all" | ClassifiedKind>("all");
  const [modalListing, setModalListing] = useState<ClassifiedListing | null>(null);
  const [publishOpen, setPublishOpen] = useState(false);

  const supabase = useMemo(() => createClient(), []);

  const loadListings = useCallback(async () => {
    setDataLoading(true);
    setLoadError(null);
    const { data: rows, error } = await supabase
      .from("classified_listings")
      .select(
        `
        *,
        author:profiles_public!author_id (
          full_name
        )
      `,
      )
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[bolsa] list", error);
      setLoadError(error.message);
      setListings([]);
      setVoteMap(new Map());
      setDataLoading(false);
      return;
    }

    const parsed = (rows ?? []).map((r: Record<string, unknown>) => parseListing(r));
    setListings(parsed);

    const ids = parsed.map((l) => l.id);
    if (ids.length === 0) {
      setVoteMap(new Map());
      setDataLoading(false);
      return;
    }

    const { data: votes, error: vErr } = await supabase
      .from("classified_votes")
      .select("listing_id, vote, user_id")
      .in("listing_id", ids);

    if (vErr) {
      console.error("[bolsa] votes", vErr);
    }

    const uid = (await supabase.auth.getUser()).data.user?.id;
    setVoteMap(buildVoteMap((votes as VoteRow[]) ?? null, ids, uid));
    setDataLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (!user) {
      setListings([]);
      setVoteMap(new Map());
      setModalListing(null);
      setDataLoading(false);
      return;
    }
    void loadListings();
  }, [user, loadListings]);

  useEffect(() => {
    let cancelled = false;
    supabase.auth.getUser().then(({ data: { user: u } }) => {
      if (!cancelled) {
        setUser(u);
        setAuthLoading(false);
      }
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [supabase.auth]);

  useEffect(() => {
    if (!deepId || listings.length === 0) return;
    const found = listings.find((l: ClassifiedListing) => l.id === deepId);
    if (found) setModalListing(found);
  }, [deepId, listings]);

  const setDeepLink = useCallback(
    (id: string | null) => {
      const url = new URL(window.location.href);
      if (id) url.searchParams.set("id", id);
      else url.searchParams.delete("id");
      router.replace(url.pathname + url.search, { scroll: false });
    },
    [router],
  );

  const openModal = useCallback(
    (l: ClassifiedListing) => {
      setPublishOpen(false);
      setModalListing(l);
      setDeepLink(l.id);
    },
    [setDeepLink],
  );

  const closeModal = useCallback(() => {
    setModalListing(null);
    setDeepLink(null);
  }, [setDeepLink]);

  useEffect(() => {
    if (!modalListing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalListing, closeModal]);

  const voteAgg = useCallback(
    (id: string): VoteAgg =>
      voteMap.get(id) ?? { likes: 0, dislikes: 0, myVote: null },
    [voteMap],
  );

  const handleVote = useCallback(
    async (listingId: string, dir: 1 | -1) => {
      if (!user) return;
      if (voteMap.get(listingId)?.myVote === dir) {
        const { error } = await supabase
          .from("classified_votes")
          .delete()
          .eq("listing_id", listingId)
          .eq("user_id", user.id);
        if (error) {
          console.error(error);
          return;
        }
      } else {
        const { error } = await supabase.from("classified_votes").upsert(
          { listing_id: listingId, user_id: user.id, vote: dir },
          { onConflict: "listing_id,user_id" },
        );
        if (error) {
          console.error(error);
          return;
        }
      }

      const { data: votes } = await supabase
        .from("classified_votes")
        .select("listing_id, vote, user_id")
        .in("listing_id", listings.map((l) => l.id));

      setVoteMap(
        buildVoteMap((votes as VoteRow[]) ?? null, listings.map((l) => l.id), user.id),
      );
    },
    [user, supabase, listings, voteMap],
  );

  const handleDelete = useCallback(
    async (listingId: string) => {
      if (!user) return;
      if (!window.confirm("¿Borrar este anuncio? No se puede deshacer.")) return;
      const { error } = await supabase.from("classified_listings").delete().eq("id", listingId);
      if (error) {
        console.error(error);
        return;
      }
      setListings((prev) => prev.filter((l) => l.id !== listingId));
      setModalListing((m) => (m?.id === listingId ? null : m));
      setDeepLink(null);
    },
    [user, supabase, setDeepLink],
  );

  const handlePublish = useCallback(
    async (payload: {
      kind: ClassifiedKind;
      title: string;
      description: string;
      external_url: string | null;
      positions: JobPosition[];
      tags: string[];
    }) => {
      if (!user) throw new Error("No hay sesión.");
      const { error } = await supabase.from("classified_listings").insert({
        author_id: user.id,
        kind: payload.kind,
        title: payload.title,
        description: payload.description,
        external_url: payload.external_url,
        positions: payload.positions,
        tags: payload.tags,
      });
      if (error) throw new Error(error.message);
      await loadListings();
    },
    [user, supabase, loadListings],
  );

  const filtered = useMemo(() => {
    const terms = normalize(query.trim()).split(/\s+/);
    return listings.filter((listing) => {
      if (filterKind !== "all" && listing.kind !== filterKind) return false;
      if (!query.trim()) return true;
      const text = normalize([
        listing.title, listing.description, ...listing.tags,
        ...listing.positions.flatMap((position) => [position.title, position.description]),
      ].join(" "));
      return terms.every((term) => text.includes(term));
    });
  }, [listings, filterKind, query]);

  if (authLoading) return <Loading />;

  if (!user) {
    return (
      <section className="grid items-center gap-6 rounded-2xl border border-border-strong bg-card p-6 sm:p-9 md:grid-cols-[1fr_auto]">
        <div>
          <LockKeyhole className="mb-5 text-oxido" strokeWidth={1.5} aria-hidden />
          <h2 className="text-2xl font-semibold tracking-tight">Entrá para ver los avisos</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Con tu cuenta también podés publicar una búsqueda y votar los clasificados.
          </p>
        </div>
        <div className="grid gap-2 md:w-56">
          <Link href="/auth/login" className="flex min-h-12 items-center justify-between rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Iniciar sesión <ArrowRight size={17} aria-hidden />
          </Link>
          <Link href="/auth/registro" className="flex min-h-12 items-center justify-center rounded-lg border border-border-strong text-sm font-medium hover:bg-accent">Crear cuenta</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section aria-label="Avisos">
        <header className="mb-5 flex flex-wrap items-center gap-3">
          <label className="flex min-h-12 min-w-0 flex-auto items-center gap-3 rounded-xl border border-border-strong bg-card px-4 focus-within:ring-2 focus-within:ring-ring">
            <Search size={18} className="shrink-0 text-muted-foreground" aria-hidden />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar por puesto, servicio o tecnología" placeholder="Puesto, servicio o tecnología"
              className="min-w-0 flex-1 bg-transparent outline-none" />
          </label>
          <button
            type="button"
            onClick={() => {
              setModalListing(null);
              setPublishOpen(true);
            }}
            className="min-h-12 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            + Publicar aviso
          </button>
          <div className="flex w-full flex-wrap items-center gap-2">
            {([["all", "Todos"], ["job", "Trabajos"], ["freelance", "Freelance"]] as const).map(([value, label]) => (
              <button key={value} type="button" aria-pressed={filterKind === value} onClick={() => setFilterKind(value)}
                className={`min-h-11 rounded-full border px-3 text-sm font-medium ${filterKind === value ? "border-foreground bg-primary text-primary-foreground" : "border-border-strong hover:bg-accent"}`}>
                {label}
              </button>
            ))}
            <p role="status" className="ml-auto text-sm text-muted-foreground">
              {!loadError && !dataLoading && `${filtered.length} ${filtered.length === 1 ? "aviso" : "avisos"}`}
            </p>
          </div>
        </header>

        {loadError ? (
          <div role="alert" className="rounded-xl border p-6 text-center">
            No pudimos cargar los avisos.{" "}
            <button type="button" onClick={() => void loadListings()} className="underline underline-offset-4">Volvé a intentar</button>
          </div>
        ) : dataLoading && listings.length === 0 ? (
          <Loading />
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center text-sm">
            {listings.length === 0 ? "Todavía no hay avisos vigentes." : (
              <>
                No encontramos avisos con esos filtros.{" "}
                <button type="button" className="underline underline-offset-4" onClick={() => { setFilterKind("all"); setQuery(""); }}>
                  Limpiar filtros
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="bolsa-x-grid" key={filterKind}>
            {filtered.map((l) => {
              const v = voteAgg(l.id);
              return (
                <ClassifiedCard
                  key={l.id}
                  listing={l}
                  likes={v.likes}
                  dislikes={v.dislikes}
                  myVote={v.myVote}
                  onOpen={() => openModal(l)}
                  onVote={(dir) => void handleVote(l.id, dir)}
                  canDelete={l.author_id === user.id}
                  onDelete={() => void handleDelete(l.id)}
                />
              );
            })}
          </div>
        )}
      </section>

      {modalListing && (
        <ClassifiedModal
          listing={modalListing}
          open={!!modalListing}
          onClose={closeModal}
          likes={voteAgg(modalListing.id).likes}
          dislikes={voteAgg(modalListing.id).dislikes}
          myVote={voteAgg(modalListing.id).myVote}
          onVote={(dir) => void handleVote(modalListing.id, dir)}
          canDelete={modalListing.author_id === user.id}
          onDelete={() => void handleDelete(modalListing.id)}
        />
      )}

      <PublishWizard
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        onSubmit={handlePublish}
      />
    </>
  );
}

function Loading() {
  return (
    <div className="bolsa-x-grid" role="status" aria-label="Cargando avisos">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ClassifiedCardSkeleton key={i} />
      ))}
    </div>
  );
}

function ClassifiedCardSkeleton() {
  return (
    <article className="shell-card classified-card animate-pulse" aria-hidden>
      <div className="mb-3 h-2.5 w-14 rounded bg-muted" />
      <div className="mb-2 h-4 w-[85%] rounded bg-muted" />
      <div className="mb-1 h-3 w-full rounded bg-muted/80" />
      <div className="mb-1 h-3 w-[92%] rounded bg-muted/80" />
      <div className="h-3 w-[70%] rounded bg-muted/80" />
      <div className="mt-4 border-t border-border-strong pt-3">
        <div className="h-3 w-24 rounded bg-muted" />
      </div>
    </article>
  );
}

export default function BolsaClient() {
  return <Suspense fallback={<Loading />}><BolsaInner /></Suspense>;
}
