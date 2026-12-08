/** Conversión mínima de markdown a HTML para archivos de prensa (sin dependencias). */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function originOf(sourceUrl?: string): string | null {
  if (!sourceUrl) return null;
  try {
    return new URL(sourceUrl).origin;
  } catch {
    return null;
  }
}

/** Los recortes del medio traen href relativos (/nota, /tags). Se resuelven al dominio del medio. */
function resolveHref(href: string, origin: string | null): string {
  const trimmed = href.trim();
  if (origin && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return `${origin}${trimmed}`;
  }
  return trimmed;
}

function inlineMarkdown(text: string, origin: string | null): string {
  const links: string[] = [];
  const withSlots = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const safeHref = escapeHtml(resolveHref(href, origin));
    const safeLabel = escapeHtml(label);
    const token = `\u0000${links.length}\u0000`;
    links.push(`<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${safeLabel}</a>`);
    return token;
  });
  let s = escapeHtml(withSlots);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_match, index: string) => links[Number(index)] ?? "");
}

export function markdownToHtml(markdown: string, sourceUrl?: string): string {
  const origin = originOf(sourceUrl);
  const lines = markdown.split("\n");
  const parts: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      parts.push("</ul>");
      inList = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (trimmed.startsWith("#### ")) {
      closeList();
      parts.push(`<h4>${inlineMarkdown(trimmed.slice(5), origin)}</h4>`);
    } else if (trimmed.startsWith("### ")) {
      closeList();
      parts.push(`<h3>${inlineMarkdown(trimmed.slice(4), origin)}</h3>`);
    } else if (trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
      closeList();
      const sliceAt = trimmed.startsWith("## ") ? 3 : 2;
      parts.push(`<h2>${inlineMarkdown(trimmed.slice(sliceAt), origin)}</h2>`);
    } else if (trimmed.startsWith("- ")) {
      if (!inList) {
        parts.push("<ul>");
        inList = true;
      }
      parts.push(`<li>${inlineMarkdown(trimmed.slice(2), origin)}</li>`);
    } else {
      closeList();
      parts.push(`<p>${inlineMarkdown(trimmed, origin)}</p>`);
    }
  }
  closeList();
  return parts.join("\n");
}
