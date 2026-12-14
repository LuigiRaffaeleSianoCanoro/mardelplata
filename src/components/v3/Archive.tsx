"use client";

import { useEffect, useState, type ReactNode } from "react";
import { searchKey } from "@/components/discovery/search";
import { Search } from "lucide-react";

type Entry = { id: string; text: string; category: string; tags?: string[]; card: ReactNode };
export function Archive({
  entries,
  placeholder,
  filter,
  topics,
}: {
  entries: Entry[];
  placeholder: string;
  filter: string;
  topics?: { tag: string; label: string; count: number }[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  useEffect(() => {
    if (!topics) return;
    const sync = () => {
      const selected = topics.find((t) => "#tema-" + t.tag === location.hash);
      setTopic(selected?.tag ?? "");
      if (selected) document.getElementById("temas")?.scrollIntoView();
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [topics]);
  const terms = searchKey(query.trim()).split(/\s+/);
  const categories = Array.from(new Set(entries.map((e) => e.category))).sort((a, b) =>
    a.localeCompare(b, "es"),
  );
  const matches = entries.filter((e) => {
    if (topic && !e.tags?.includes(topic)) return false;
    if (category && category !== e.category) return false;
    const text = searchKey(e.text + " " + e.category);
    return terms.every((term) => text.includes(term));
  });

  return (
    <div>
      {topics && (
        <nav id="temas" aria-label="Temas" className="mb-5 flex scroll-mt-20 flex-wrap gap-2">
          {[{ tag: "", label: "Todos", count: entries.length }, ...topics].map((t) => (
            <a
              key={t.tag}
              href={t.tag ? "#tema-" + t.tag : "#temas"}
              aria-current={topic === t.tag ? "true" : undefined}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border bg-card px-4 text-sm aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground"
            >
              {t.label} <span className="font-mono text-xs">{t.count}</span>
            </a>
          ))}
        </nav>
      )}
      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_minmax(180px,32%)]">
        <label className="flex min-w-0 items-center gap-3 rounded-xl border bg-card px-4 focus-within:ring-2 focus-within:ring-ring">
          <Search size={18} className="shrink-0" aria-hidden />
          <input
            type="search"
            aria-label={placeholder}
            placeholder={placeholder}
            className="h-12 w-full min-w-0 bg-transparent text-base outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label={filter}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-12 min-w-0 rounded-xl border bg-card px-3 text-sm text-foreground"
        >
          <option value="">{filter}</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="mb-4 flex min-h-10 items-center justify-between gap-2">
        <span role="status" className="v3-label">
          {matches.length} de {entries.length} resultados
        </span>
        {(query || category || topic) && (
          <button
            type="button"
            className="min-h-10 text-sm underline underline-offset-4"
            onClick={() => {
              setQuery("");
              setCategory("");
              if (topic) {
                setTopic("");
                location.hash = "temas";
              }
            }}
          >
            Limpiar filtros
          </button>
        )}
      </div>
      {matches.length ? (
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          {matches.map((e) => (
            <div key={e.id} className="grid min-w-0">
              {e.card}
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed p-8 text-center">
          No encontramos coincidencias. Probá con otra palabra o cambiá el filtro.
        </p>
      )}
    </div>
  );
}
