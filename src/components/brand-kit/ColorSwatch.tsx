"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

export function ColorSwatch({
  name,
  hex,
  usage,
  className,
}: {
  name: string;
  hex: string;
  usage: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  }, [hex]);

  const light = isLightHex(hex);

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group flex w-full flex-col gap-2 rounded-xl border border-border bg-card/50 p-3 text-left transition-colors hover:bg-card",
        className,
      )}
    >
      <span
        className="h-14 w-full rounded-lg border border-border"
        style={{ backgroundColor: hex }}
        aria-hidden
      />
      <span className="text-sm font-medium text-foreground">{name}</span>
      <span className="font-mono text-[11px] text-muted-foreground">
        {copied ? "Copiado" : hex}
      </span>
      <span className={cn("text-xs leading-snug", light ? "text-muted-foreground" : "text-muted-foreground")}>
        {usage}
      </span>
    </button>
  );
}

function isLightHex(hex: string): boolean {
  const h = hex.replace("#", "");
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}