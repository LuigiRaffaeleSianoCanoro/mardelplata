"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { Company } from "@/content/nomad";
import { searchKey } from "@/components/discovery/search";

interface CompanyDirectoryProps {
  companies: Company[];
  sectors: string[];
}

export default function CompanyDirectory({ companies, sectors }: CompanyDirectoryProps) {
  const [sector, setSector] = useState("");
  const [onlyExports, setOnlyExports] = useState(false);
  const [query, setQuery] = useState("");
  const [alphabetical, setAlphabetical] = useState(false);
  const q = searchKey(query);
  const filtered = companies.filter(
    (c) =>
      (!sector || c.sectors.includes(sector)) &&
      (!onlyExports || c.exports) &&
      (!q ||
        searchKey([c.name, c.tagline, c.description, c.neighborhood, ...c.sectors].join(" ")).includes(q)),
  );
  if (alphabetical) filtered.sort((a, b) => a.name.localeCompare(b.name, "es"));

  return (
    <section aria-label="Directorio de empresas">
      <div className="grid items-center gap-3 rounded-xl border bg-card p-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
        <label className="flex items-center gap-3 rounded-lg border bg-background px-3 focus-within:ring-2 focus-within:ring-ring">
          <Search aria-hidden size={18} />
          <input
            className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none"
            aria-label="Buscar por empresa, rubro o ubicación"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Empresa, rubro o ubicación"
          />
        </label>
        <select
          aria-label="Sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="h-11 min-w-0 rounded-lg border bg-background px-3 text-sm"
        >
          <option value="">Todos los sectores</option>
          {sectors.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-oxido"
            checked={onlyExports}
            onChange={(e) => setOnlyExports(e.target.checked)}
          />
          Exportan servicios
        </label>
      </div>
      <div className="my-4 flex flex-wrap items-center gap-3 text-sm">
        <p role="status">
          {filtered.length} {filtered.length === 1 ? "empresa" : "empresas"}
        </p>
        {(query || sector || onlyExports) && (
          <button
            className="min-h-10 underline underline-offset-4"
            onClick={() => {
              setQuery("");
              setSector("");
              setOnlyExports(false);
            }}
          >
            Limpiar filtros
          </button>
        )}
        <select
          className="ml-auto h-10 rounded-lg bg-background px-2"
          value={alphabetical ? "az" : "default"}
          onChange={(e) => setAlphabetical(e.target.value === "az")}
          aria-label="Ordenar empresas"
        >
          <option value="default">Orden del directorio</option>
          <option value="az">Nombre A–Z</option>
        </select>
      </div>
      {!filtered.length && (
        <p className="rounded-lg border border-dashed p-8 text-center">
          Probá con otro sector o borrá la búsqueda.
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((c) => (
          <Link
            key={c.slug}
            href={`/empresas/${c.slug}`}
            prefetch={false}
            className="group flex min-w-0 flex-col rounded-xl border bg-card/80 p-6 transition-colors hover:border-oxido focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight [overflow-wrap:anywhere]">{c.name}</h2>
              <ArrowUpRight className="shrink-0 text-muted-foreground group-hover:text-oxido" aria-hidden />
            </div>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">{c.tagline}</p>
            <div className="mt-auto flex flex-wrap gap-2 text-xs">
              {c.sectors.map((s) => (
                <span key={s} className="rounded-md bg-muted px-2 py-1">
                  {s}
                </span>
              ))}
              {c.exports && (
                <span className="flex items-center gap-2 px-2 py-1">
                  <span className="v3-dot" aria-hidden /> Exporta
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
