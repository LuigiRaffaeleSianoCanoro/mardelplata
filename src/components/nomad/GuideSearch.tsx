"use client";

import { useState, type ReactNode } from "react";
import { searchKey } from "@/components/discovery/search";
import { Search } from "lucide-react";

type Group = {
  id: string;
  title: string;
  cards: { name: string; text: string; content: ReactNode }[];
};

export default function GuideSearch({ label, groups }: { label: string; groups: Group[] }) {
  const [query, setQuery] = useState("");
  const terms = searchKey(query.trim()).split(/\s+/);
  const results = groups.map(({ cards, ...group }) => ({
    ...group,
    cards: cards.filter(({ text, name }) => {
      const haystack = searchKey([group.title, name, text].join(" "));
      return terms.every((term) => haystack.includes(term));
    }),
  }));
  const count = results.reduce((sum, group) => sum + group.cards.length, 0);
  return (
    <>
      <div className="city-search">
        <Search size={18} aria-hidden />
        <input
          type="search"
          value={query}
          placeholder={label}
          aria-label={label}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button onClick={() => setQuery("")} type="button">
            Limpiar
          </button>
        )}
      </div>
      <div role="status" className="mt-2 text-sm text-muted-foreground">
        {query.trim() &&
          (count === 0
            ? "No encontramos coincidencias. Probá con otra palabra."
            : count === 1
              ? "1 resultado"
              : `${count} resultados`)}
      </div>
      {results.map((group) => (
        <section key={group.id} id={group.id} tabIndex={-1}>
          <h2>{group.title}</h2>
          {group.cards.length > 0 ? (
            <div className="city-entries">
              {group.cards.map((card) => (
                <div key={card.name}>{card.content}</div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Sin coincidencias en esta sección.</p>
          )}
        </section>
      ))}
    </>
  );
}
