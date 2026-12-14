"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Moon, Sun, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/piedra/button";
import { Kbd } from "@/components/shadcn/kbd";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/shadcn/command";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/shadcn/tooltip";
import { BRAND } from "@/lib/v3/brand";
import { destinations, Explore, SiteIndex } from "./Explore";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/community";
import TrackedOutboundLink from "@/components/TrackedOutboundLink";
import { Lockup } from "./Logo";
import { ICON_STROKE } from "./parts";
import { UserMenu } from "./user-menu";
import { useSessionUser, useTheme } from "./hooks";

/** Activa tokens Piedra en cualquier ruta (el :has(.v3-shell) de v3.css). */
export function PiedraRoot({ page = true }: { page?: boolean }) {
  return (
    <div
      className={cn("v3-shell pointer-events-none !fixed inset-0 -z-10", page && "v3-shell--page")}
      aria-hidden
    >
      <div className="v3-piedra v3-piedra--fixed" />
    </div>
  );
}

const PRIMARY: { href: string; label: string; match?: (p: string) => boolean }[] = [
  { href: "/eventos", label: "Eventos", match: (p) => p.startsWith("/eventos") },
  { href: "/?tab=comunidad", label: "Comunidad", match: (p) => p === "/" },
  { href: "/prensa", label: "Prensa", match: (p) => p.startsWith("/prensa") },
  { href: "/bolsa", label: "Empleos", match: (p) => p.startsWith("/bolsa") },
];

function isActive(pathname: string, href: string, match?: (p: string) => boolean) {
  if (match) return match(pathname);
  if (href.startsWith("/?")) return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const user = useSessionUser();
  const [theme, setTheme] = useTheme();
  const [cmdOpen, setCmdOpen] = useState(false);

  const [modKey, setModKey] = useState("⌘");

  useEffect(() => {
    if (!/Mac|iP(hone|ad|od)/.test(navigator.platform || navigator.userAgent)) setModKey("Ctrl ");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setCmdOpen(false);
  }, [pathname]);

  const userName = (user?.user_metadata?.full_name as string | undefined)?.trim() || user?.email || "";
  const userAvatar = (user?.user_metadata?.avatar_url as string | undefined) ?? undefined;

  return (
    <TooltipProvider delayDuration={400}>
      <PiedraRoot page />
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-sm">
        <div className="relative z-10 mx-auto flex h-14 min-w-0 max-w-[1200px] items-center justify-between gap-2 px-3 sm:px-4 lg:px-6">
          <Link
            href="/"
            className="flex min-h-11 min-w-0 items-center rounded-lg"
            aria-label={`${BRAND} — inicio`}
          >
            <Lockup textClassName="lg:text-[16px]" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Secciones">
            {PRIMARY.map((l) => {
              const active = isActive(pathname, l.href, l.match);
              return (
                <Button
                  key={l.href}
                  aria-current={active ? "page" : undefined}
                  variant={active ? "secondary" : "ghost"}
                  size="sm"
                  render={<Link href={l.href} />}
                  className={cn("h-9 rounded-lg px-3 text-[13px]", active && "bg-muted")}
                >
                  {l.label}
                </Button>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-1 lg:gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="size-10 shrink-0 lg:hidden sm:size-11"
              aria-label="Buscar"
              onClick={() => setCmdOpen(true)}
            >
              <Search className="size-[18px]" strokeWidth={ICON_STROKE} aria-hidden />
            </Button>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="hidden lg:inline-flex">
                  <Button
                    variant="outline"
                    onClick={() => setCmdOpen(true)}
                    className="h-9 w-[min(200px,14vw)] justify-between pr-1.5 pl-3 text-[13px] font-normal text-muted-foreground"
                  >
                    <span className="flex items-center gap-2">
                      <Search className="size-4" strokeWidth={ICON_STROKE} aria-hidden />
                      Buscar…
                    </span>
                    <Kbd>{modKey}K</Kbd>
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>Ir a cualquier sección</TooltipContent>
            </Tooltip>

            {user ? (
              <UserMenu
                name={userName}
                avatarUrl={userAvatar}
                theme={theme}
                onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
              />
            ) : (
              <Button
                variant="outline"
                href="/auth/login"
                className="h-10 shrink-0 px-3 text-[13px] sm:h-11 sm:px-4 lg:h-9 lg:px-3.5"
              >
                Entrar
              </Button>
            )}

            <Explore />
          </div>
        </div>
      </header>

      <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <CommandInput placeholder="Buscá una sección…" />
        <CommandList>
          <CommandEmpty>Sin resultados.</CommandEmpty>
          <CommandGroup heading="Secciones">
            <CommandItem
              onSelect={() => {
                setCmdOpen(false);
                router.push("/");
              }}
            >
              Inicio
            </CommandItem>
            {PRIMARY.map((l) => (
              <CommandItem
                key={l.href}
                onSelect={() => {
                  setCmdOpen(false);
                  router.push(l.href);
                }}
              >
                {l.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          {destinations.map(({ title: group, links: items }) => (
            <CommandGroup key={group} heading={group}>
              {items
                .filter(([href]) => !PRIMARY.some((l) => l.href === href))
                .map(([href, label]) => (
                  <CommandItem
                    key={href}
                    onSelect={() => {
                      setCmdOpen(false);
                      router.push(href);
                    }}
                  >
                    {label}
                  </CommandItem>
                ))}
            </CommandGroup>
          ))}
        </CommandList>
        <div className="flex items-center justify-between border-t px-3 py-2 text-[11px] text-muted-foreground">
          <span className="font-mono">{BRAND}</span>
          <span>↵ abrir</span>
        </div>
      </CommandDialog>
    </TooltipProvider>
  );
}

export function SiteFooter() {
  const [theme, setTheme] = useTheme();
  return (
    <footer className="relative z-10 mt-auto border-t bg-background/90">
      <div className="mx-auto max-w-[1100px] px-4 py-10 lg:px-6">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <Link href="/">
            <Lockup markClassName="size-10" textClassName="text-xl" />
          </Link>
          <TrackedOutboundLink
            href={WHATSAPP_COMMUNITY_URL}
            trackSource="footer_sumate"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
          >
            Sumate al WhatsApp
          </TrackedOutboundLink>
        </div>
        <SiteIndex />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 border-t pt-4 text-sm">
          <span className="mr-auto text-muted-foreground">© {BRAND}</span>
          <button
            type="button"
            className="flex min-h-11 items-center gap-2"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
            Tema {theme === "dark" ? "claro" : "oscuro"}
          </button>
          <a href="#" className="flex min-h-11 items-center gap-2">
            Volver arriba <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
