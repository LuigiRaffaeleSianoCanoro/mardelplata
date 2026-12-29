"use client";

import { useMemo, useState } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";
import { Button } from "@/components/piedra/button";
import {
  buildApplicationMessage,
  type ApplicationDraft,
} from "@/lib/builder-week/cycle";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/community";
import TrackedOutboundLink from "@/components/TrackedOutboundLink";

const EMPTY: ApplicationDraft = {
  builderName: "",
  projectName: "",
  whatItDoes: "",
  whatItSolves: "",
  projectUrl: "",
  background: "",
  links: "",
};

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-border-strong bg-background px-3 py-2 text-[15px] text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

function ready(draft: ApplicationDraft): boolean {
  return Boolean(
    draft.builderName.trim() &&
      draft.projectName.trim() &&
      draft.whatItDoes.trim() &&
      draft.whatItSolves.trim() &&
      draft.background.trim() &&
      draft.links.trim(),
  );
}

export function ApplicationComposer() {
  const [draft, setDraft] = useState<ApplicationDraft>(EMPTY);
  const [copied, setCopied] = useState(false);
  const message = useMemo(() => buildApplicationMessage(draft), [draft]);
  const canCopy = ready(draft);

  function update<K extends keyof ApplicationDraft>(key: K, value: string) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setCopied(false);
  }

  async function copyMessage() {
    if (!canCopy) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        void copyMessage();
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="builderName">
          <FieldLabel className="text-sm font-medium">Tu nombre</FieldLabel>
          <Input
            className={fieldClass}
            autoComplete="name"
            value={draft.builderName}
            onValueChange={(value) => update("builderName", value)}
            required
          />
        </Field>
        <Field name="projectName">
          <FieldLabel className="text-sm font-medium">Nombre del proyecto</FieldLabel>
          <Input
            className={fieldClass}
            value={draft.projectName}
            onValueChange={(value) => update("projectName", value)}
            required
          />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="whatItDoes">
          <FieldLabel className="text-sm font-medium">Qué hace</FieldLabel>
          <Textarea
            className={`${fieldClass} min-h-20`}
            rows={2}
            value={draft.whatItDoes}
            onValueChange={(value) => update("whatItDoes", value)}
            required
          />
        </Field>
        <Field name="whatItSolves">
          <FieldLabel className="text-sm font-medium">Qué resuelve</FieldLabel>
          <Textarea
            className={`${fieldClass} min-h-20`}
            rows={2}
            value={draft.whatItSolves}
            onValueChange={(value) => update("whatItSolves", value)}
            required
          />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="projectUrl">
          <FieldLabel className="text-sm font-medium">Link, si está online</FieldLabel>
          <Input
            className={fieldClass}
            type="url"
            inputMode="url"
            autoComplete="url"
            value={draft.projectUrl}
            onValueChange={(value) => update("projectUrl", value)}
          />
        </Field>
        <Field name="links">
          <FieldLabel className="text-sm font-medium">Links o arrobas</FieldLabel>
          <Input
            className={fieldClass}
            value={draft.links}
            onValueChange={(value) => update("links", value)}
            required
          />
        </Field>
      </div>
      <Field name="background">
        <FieldLabel className="text-sm font-medium">Tu recorrido</FieldLabel>
        <Textarea
          className={`${fieldClass} min-h-20`}
          rows={2}
          value={draft.background}
          onValueChange={(value) => update("background", value)}
          required
        />
      </Field>

      <div className="rounded-xl border bg-card/70 p-4">
        <p className="text-sm font-medium">Texto para pegar en el grupo</p>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-muted-foreground">
          {canCopy ? message : "Completá los campos y acá aparece el texto listo."}
        </pre>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="xl" className="h-12 w-full sm:w-auto" disabled={!canCopy}>
          {copied ? "Texto copiado" : "Copiar texto"}
        </Button>
        <Button
          variant="outline"
          size="xl"
          className="h-12 w-full sm:w-auto"
          render={
            <TrackedOutboundLink
              href={WHATSAPP_COMMUNITY_URL}
              trackSource="builder_week_composer_whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          Abrir el grupo
        </Button>
      </div>
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        El video y la selfie van en el mismo mensaje del grupo.
      </p>
      <p className="sr-only" aria-live="polite">
        {copied ? "El texto quedó copiado." : ""}
      </p>
    </form>
  );
}
