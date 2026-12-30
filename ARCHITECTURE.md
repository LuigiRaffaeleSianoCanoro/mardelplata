# Arquitectura — MdPDev

> Documento vivo. Refleja el estado actual del repo. Si tocás algo estructural (rutas, esquema de Supabase, dependencias, flujos de auth), actualizá la sección correspondiente en el mismo PR.

---

## 1. Overview

**MdPDev** (`mardelplata.dev.ar`) es la plataforma de la comunidad tech de Mar del Plata — "El Hub Tech de la Costa Atlántica". No es solo una landing: combina contenido estático de marca con funcionalidad dinámica respaldada por Supabase.

Lo que hay hoy:

- **Landing pública** con eventos, fundadores y miembros recientes.
- **Auth completa** (signup/login/email verification) con Supabase Auth.
- **Perfiles de miembros** con avatar, bio, redes, QR personal y huevsite.
- **Integración huevsite** — cada miembro conecta su [huevsite.io](https://huevsite.io) y la home muestra su card (vía la API pública de perfiles) + el perfil embebido en un modal.
- **Vista pública de miembro** vía QR (`/miembro?code=…`).
- **Admin dashboard** (eventos, usuarios) restringido a `is_admin`.
- **Scanner QR** para registrar asistencia a eventos en tiempo real.
- **Bolsa de trabajo** (clasificados de empleo y freelance con votos).
- **Marketplace de startups** (`/marketplace`) — oferta (startups) y demanda (pedidos), con cola de moderación. Nav pública apagada hasta OK de Luigi (`NEXT_PUBLIC_MARKETPLACE_NAV`).
- **Primer Trabajo OS** — herramienta autocontenida con diagnóstico, plan de acción, guías y simulador HR (estado en `localStorage`, sin backend).
- **Marketing Kit y Brand Book** estáticos.

---

## 2. Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| Lenguaje | TypeScript 5 (strict mode) |
| Estilos | Tailwind CSS v4 vía `@tailwindcss/postcss` |
| Fuentes | Inter + Space Grotesk (`next/font/google`) |
| Backend | Supabase (Auth + Postgres + Row Level Security) |
| QR | `qrcode.react` (generación) + `@zxing/library` (escaneo) |
| Deploy | Vercel (CNAME → `mardelplata.dev.ar`) |
| Linting | ESLint 9 con `eslint-config-next` |

**Dependencias de runtime** (ver `package.json`):

```json
"@supabase/ssr": "^0.5.2",
"@supabase/supabase-js": "^2.49.1",
"@zxing/library": "^0.21.3",
"next": "^15",
"qrcode.react": "^4.2.0",
"react": "^19",
"react-dom": "^19"
```

Sin librerías de UI (shadcn/MUI/Radix), sin state management, sin librerías de animación. Todos los íconos son SVG inline.

---

## 3. Variables de entorno

Definir en `.env.local` (no se commitea — `.gitignore` cubre `.env*.local`):

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | API key pública (anon role) |
| `NEXT_PUBLIC_MARKETPLACE_NAV` | Opcional. `true` para mostrar Marketplace en el dropdown Ecosistema. Default: ausente/false (Luigi no aprobó el ship público). |

Sin estas variables:
- La home renderiza pero los queries fallan en silencio y los datos quedan en `[]`.
- Auth, perfil, admin, scanner y bolsa **no funcionan**.
- `/primer-trabajo`, `/reglamento`, `/codigo-de-conducta`, `/brand`, `/marketing-kit` siguen funcionando porque son estáticos.

---

## 4. Estructura de carpetas

```
mardelplata/
├── src/
│   ├── app/
│   │   ├── globals.css                     # tema Tailwind v4 + utilidades + animaciones
│   │   ├── layout.tsx                      # root layout (metadata, fuentes)
│   │   ├── page.tsx                        # home (/) — server component, Supabase
│   │   ├── reglamento/page.tsx             # reglamento interno (cards)
│   │   ├── codigo-de-conducta/page.tsx     # código de conducta (CC BY 4.0)
│   │   ├── prensa/
│   │   │   ├── page.tsx                    # listado por tema
│   │   │   └── [id]/page.tsx               # ficha + snapshot archivado
│   │   ├── brand/page.tsx                  # brand book público
│   │   ├── marketing-kit/page.tsx          # templates de comunicación
│   │   ├── miembro/page.tsx                # /miembro?code=… — vista pública vía QR
│   │   ├── perfil/
│   │   │   ├── page.tsx                    # gate de auth + carga de perfil
│   │   │   └── ProfileClient.tsx           # editor de perfil, avatar picker, QR
│   │   ├── admin/
│   │   │   ├── layout.tsx                  # gate por is_admin (client-side)
│   │   │   ├── page.tsx                    # carga events + profiles
│   │   │   ├── AdminDashboard.tsx          # tabs: events / users / scanner
│   │   │   └── scanner/page.tsx            # cámara + zxing + registro asistencia
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   ├── registro/page.tsx           # con cooldown anti rate-limit
│   │   │   ├── callback/page.tsx           # exchange de code → session, crea profile
│   │   │   ├── verificar/page.tsx          # "revisá tu email"
│   │   │   └── error/page.tsx
│   │   ├── bolsa/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx                    # → BolsaClient
│   │   ├── marketplace/
│   │   │   ├── page.tsx                    # hub Oferta/Demanda (ISR)
│   │   │   ├── startups/page.tsx
│   │   │   ├── startups/[slug]/page.tsx
│   │   │   ├── pedidos/page.tsx
│   │   │   ├── pedidos/[id]/page.tsx
│   │   │   └── aplicar/{startup,pedido}/page.tsx
│   │   └── primer-trabajo/
│   │       ├── layout.tsx                  # metadata
│   │       ├── page.tsx                    # índice de la herramienta
│   │       ├── diagnostico/page.tsx
│   │       ├── plan/page.tsx
│   │       ├── empresas/page.tsx
│   │       ├── entrevista-hr/page.tsx
│   │       ├── entrevista-hr-en/page.tsx
│   │       └── guia/
│   │           ├── layout.tsx
│   │           ├── cv/page.tsx
│   │           └── linkedin/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx                      # client — scroll + auth state + mobile menu
│   │   ├── marketplace/
│   │   │   ├── MarketplaceShell.tsx
│   │   │   ├── StartupApplyForm.tsx / PedidoApplyForm.tsx / LeadForm.tsx
│   │   │   └── MarketplaceModeration.tsx   # cola admin (approve/reject)
│   │   ├── Hero.tsx
│   │   ├── Collaborators.tsx               # marquee de miembros
│   │   ├── CommunityPlatforms.tsx
│   │   ├── Events.tsx
│   │   ├── Team.tsx                        # co-fundadores con datos de Supabase
│   │   ├── CodeOfConduct.tsx
│   │   ├── WaveDivider.tsx
│   │   ├── Footer.tsx
│   │   ├── bolsa/
│   │   │   ├── BolsaClient.tsx             # listado + voto + filtros
│   │   │   ├── ClassifiedCard.tsx
│   │   │   ├── ClassifiedModal.tsx
│   │   │   ├── PublishWizard.tsx           # form multi-step
│   │   │   └── ShareButton.tsx
│   │   └── primer-trabajo/
│   │       ├── DiagnosticoClient.tsx
│   │       ├── PlanClient.tsx
│   │       ├── EmpresasClient.tsx
│   │       ├── HrInterviewQuizClient.tsx
│   │       ├── PatternGuideList.tsx
│   │       ├── GuiaSubnav.tsx
│   │       └── MissionCallout.tsx
│   ├── content/
│   │   ├── events/                       # eventos públicos Luma (sync automático)
│   │   │   ├── items/*.json              # un JSON por evento (glob en index.ts)
│   │   │   ├── sources.json              # fuentes geo para --discover
│   │   │   ├── index.ts
│   │   │   ├── types.ts
│   │   │   └── README.md
│   │   ├── prensa/                         # archivo de clippings periodísticos
│   │   │   ├── items.ts                    # metadata curada
│   │   │   ├── types.ts
│   │   │   ├── index.ts                    # loaders (readArchive, etc.)
│   │   │   └── archives/*.md               # copias de respaldo por clipping
│   │   ├── codigo-de-conducta/
│   │   │   ├── codigo-de-conducta.md       # texto fuente del código de conducta
│   │   │   └── index.ts
│   │   └── primer-trabajo/                 # bundles JSON + index TS
│   │       ├── bundle-base.json
│   │       ├── bundle-sections.json
│   │       ├── bundle-checklist.json
│   │       ├── empresas.json
│   │       ├── hr-interview-quiz.json
│   │       ├── patterns-cv.json
│   │       ├── patterns-linkedin.json
│   │       └── index.ts
│   └── lib/
│       ├── avatarPresets.ts                # presets, allowlist de fotos, retiros
│       ├── huevsite.ts                      # API/embed de huevsite.io + normalización de handle
│       ├── urls.ts                         # normalización de URLs externas
│       ├── events/
│       │   ├── index.ts                    # merge Luma curado + Supabase
│       │   └── format.ts                   # helpers de fecha/tag para cards
│       ├── supabase/
│       │   ├── client.ts                   # createBrowserClient
│       │   ├── server.ts                   # createServerClient (RSC)
│       │   └── middleware.ts               # updateSession para edge middleware
│       ├── primer-trabajo/
│       │   ├── engine.ts                   # runDiagnostic + scoring
│       │   ├── persist.ts                  # hook con localStorage v1
│       │   ├── types.ts
│       │   ├── guideTypes.ts
│       │   ├── hr-quiz.ts
│       │   ├── mission-callouts.ts
│       │   └── silver-dev.ts
│       └── types/
│           ├── classifieds.ts
│           └── marketplace.ts
├── scripts/                                # SQL de Supabase (correr en SQL Editor)
│   ├── 001_create_profiles_and_events.sql
│   ├── 019_cafes.sql
│   └── 013_profiles_huevsite.sql            # columna huevsite_username
│   ├── 018_profiles_public_security_invoker.sql  # vista profiles_public (security_invoker) + RPC admin
│   ├── 019_cafes.sql                             # tablas cafes + cafe_votes + RLS (antes de 015 view)
│   └── 020_marketplace.sql                       # startups + pedidos + leads + RLS
├── public/
│   ├── avatar-icons/                       # presets servidos a /perfil
│   ├── avatars/
│   ├── mdpdev.png
│   └── CNAME
├── docs/
│   └── admin-qr-scanner-runbook.md         # checklist operativo del scanner
├── avatar-icons/                           # source assets (no servidos directamente)
├── config/
│   └── mcporter.json
├── index.html, reglamento.html             # versiones HTML legacy (no usadas por Next)
├── next.config.ts                          # images.unoptimized + Permissions-Policy scanner
├── vercel.json
├── tsconfig.json, eslint.config.mjs, postcss.config.mjs
├── AGENTS.md, BRAND.md, ARCHITECTURE.md
└── package.json
```

---

## 5. Rutas

| Ruta | Tipo | Datos |
|---|---|---|
| `/` | Static + ISR (revalidate 5m) | Luma curado (`content/events`) + merge Supabase `events`, `profiles_public`, jobs |
| `/reglamento` | Static | — |
| `/codigo-de-conducta` | Static | Markdown `content/codigo-de-conducta/codigo-de-conducta.md` |
| `/brand` | Static | Brand kit v3 (tokens `v3.css`, `Logo.tsx`); ver `docs/brand/BRAND.md` |
| `/marketing-kit` | Static | Copy de difusión; complementa `/brand` |
| `/prensa` | Static (RSC) | JSON `content/prensa/items.ts` + markdown `archives/` |
| `/prensa/[id]` | SSG (`generateStaticParams`) | Ítem + archivo markdown por clipping |
| `/miembro?code=:qr_code` | Client (Suspense) | Supabase: `profiles` por `qr_code` |
| `/auth/login` | Client | Supabase Auth (`signInWithPassword`) |
| `/auth/registro` | Client | Supabase Auth (`signUp`) + cooldown sessionStorage |
| `/auth/callback` | Client (Suspense) | `exchangeCodeForSession` + upsert de `profiles` |
| `/auth/verificar` | Static | — |
| `/auth/error` | Static | — |
| `/perfil` | Client | Supabase: `profiles` del usuario actual |
| `/admin` | Client | Gate por `is_admin`; carga `events` + `profiles` |
| `/admin/scanner` | Client | `getUserMedia` + zxing + insert en `event_attendance` |
| `/bolsa` | Client | Supabase: `classified_listings` + `classified_votes` |
| `/marketplace` | Static + ISR 5m (Navbar) | Hub Oferta/Demanda; vistas `marketplace_*_public` |
| `/marketplace/startups` | ISR 5m | Startups `published` |
| `/marketplace/startups/[slug]` | ISR 5m | Ficha pública (404 si pending) |
| `/marketplace/pedidos` | ISR 5m | Pedidos `published` |
| `/marketplace/pedidos/[id]` | ISR 5m | Detalle pedido aprobado |
| `/marketplace/aplicar/startup` | Static + form client | Insert `pending` |
| `/marketplace/aplicar/pedido` | Static + form client | Insert `pending` |
| `/primer-trabajo` | Static | Índice — links a sub-páginas |
| `/primer-trabajo/diagnostico` | Client | `localStorage` (`mdpdev-primer-trabajo-v1`) |
| `/primer-trabajo/plan` | Client | `localStorage` |
| `/primer-trabajo/entrevista-hr` | Client | `localStorage` |
| `/primer-trabajo/entrevista-hr-en` | Client | `localStorage` (`hrQuizEnResult`) |
| `/primer-trabajo/empresas` | Client | JSON bundle |
| `/primer-trabajo/guia/cv` | Client | JSON bundle |
| `/primer-trabajo/guia/linkedin` | Client | JSON bundle |
| `/eventos` | Static + ISR (revalidate 5m) | Luma curado (`content/events`) + merge Supabase `events`; canonical de agenda |
| `/builder-de-la-semana` | Dynamic (reloj ART) | Ediciones y ganadores tipados en `src/lib/builder-week/`. Sin Supabase. `?vista=ejemplo` solo en desarrollo local. |
| `/invertir` | Static (RSC en AppShell) | JSON `content/nomad/city-stats.json` |
| `/estudiar` | Static (RSC en AppShell) | JSON `content/nomad/institutions.json` |
| `/vivir-en-mardelplata` | Static (RSC en AppShell) | JSON `content/nomad/living.json` + deep-link Roomix |
| `/vivir-en-mardelplata/visa` | Static (RSC en AppShell) | JSON `content/nomad/visa.json` |
| `/que-hacer` | Static (RSC en AppShell) | JSON `content/nomad/activities.json` |
| `/empresas` | Static (RSC en AppShell) | JSON `content/nomad/companies.json` + filtros (isla cliente) |
| `/empresas/[slug]` | SSG (`generateStaticParams`) | JSON `content/nomad/companies.json` |
| `/trabajar` | Static + ISR 10m (RSC en AppShell) | Supabase `cafes_public` + filtros + alta comunidad |
| `/trabajar/[slug]` | SSG + ISR 10m (`generateStaticParams`) | Supabase `cafes_public` + voto comunidad |
| `/en/invest` | Static (RSC en AppShell) | JSON `content/nomad/invest.en.json` |
| `/en/live-in-mar-del-plata` | Static (RSC en AppShell) | JSON `content/nomad/living.en.json` |
| `/sitemap.xml` | Metadata route (dinámica) | Rutas estáticas + empresas + cafés + startups/pedidos publicados + clippings `/prensa/[id]` + fecha del último evento |
| `/robots.txt` | Metadata route (estática) | — |

> No hay API routes propias. Toda la lectura/escritura va directo al cliente Supabase desde el browser o desde server components.

---

## 6. Modelo de rendering

App Router con **React Server Components por defecto**. Los componentes que usan estado, eventos, `useEffect`, cámara, localStorage, o Supabase desde el browser están marcados con `"use client"`.

| Componente | Tipo | Motivo |
|---|---|---|
| `app/layout.tsx` | Server | Metadata + fuentes |
| `app/page.tsx` | **Server (async)** | Fetch directo a Supabase con server client |
| `Hero`, `Collaborators`, `CommunityPlatforms`, `Events`, `Team`, `CodeOfConduct`, `Footer`, `WaveDivider` | Server | Composición pura |
| `Navbar` | Client | Scroll listener, menú móvil, suscripción a `auth.onAuthStateChange` |
| `app/perfil/page.tsx` + `ProfileClient` | Client | Form + avatar picker + QR + redirect post-auth |
| `app/admin/*` | Client | Gate por rol + dashboards interactivos |
| `app/admin/scanner/page.tsx` | Client | `getUserMedia` + zxing |
| `app/bolsa/page.tsx` (+ children) | Client | Wizard de publicación + votos |
| `marketplace` apply/lead/moderation | Client | Forms + cola admin |
| `app/marketplace/**` listados | Server ISR | Vistas públicas |
| `app/auth/login` / `registro` / `callback` / `miembro` | Client | Forms con submit a Supabase, querystring |
| `app/primer-trabajo/*` (la mayoría) | Client | Persistencia en localStorage |

---

## 7. Supabase

### 7.1 Clientes

Tres puntos de entrada en `src/lib/supabase/`:

- **`client.ts`** — `createBrowserClient` para componentes `"use client"`.
- **`server.ts`** — `createServerClient` con cookies de Next, para RSC y server actions. El proyecto usa Fluid Compute → instanciar uno por request, nunca compartirlo.
- **`middleware.ts` (lib)** — `updateSession(request)` refresca cookies y redirige a login en rutas protegidas.
- **`middleware.ts` (raíz)** — matcher acotado (`middleware-config.ts`): solo `/admin`, `/perfil`, `/asistencias`, `/auth` y `/api`. El resto del tráfico (home, marketplace, blog, etc.) no pasa por edge middleware → menos invocaciones Fluid en Vercel. Sesión en páginas públicas sigue en el cliente (`client.ts`); el refresh server-side ocurre al entrar a auth, API o rutas protegidas.

### 7.2 Esquema (migraciones en `scripts/`)

**Tablas:**

```
profiles
  id                  UUID PK → auth.users(id) ON DELETE CASCADE
  email               TEXT
  full_name           TEXT
  avatar_url          TEXT
  qr_code             TEXT UNIQUE              -- usado en /miembro y scanner
  bio                 TEXT
  github_url, linkedin_url, twitter_url TEXT
  huevsite_username   TEXT                     -- handle de huevsite.io (solo username)
  is_admin            BOOLEAN DEFAULT false    -- gate de /admin
  created_at, updated_at TIMESTAMPTZ

profiles_public (VIEW, security_invoker=true)
  Columnas públicas de profiles (sin email ni is_admin). Lectura vía policy
  `profiles_select_public` + grants de columna segura en `profiles`.
  Admins listan perfiles completos con RPC `admin_list_profiles()` (018).

events
  id                  UUID PK
  title, subtitle, description TEXT
  date, end_date      TIMESTAMPTZ
  location            TEXT
  tags                TEXT[]
  image_url, registration_url TEXT
  is_mystery          BOOLEAN
  codename, teaser    TEXT                     -- para eventos misteriosos
  is_published        BOOLEAN DEFAULT true
  created_by          UUID → auth.users(id)
  created_at, updated_at TIMESTAMPTZ

event_attendance
  id                  UUID PK
  event_id            UUID → events(id)
  user_id             UUID → auth.users(id)
  scanned_at          TIMESTAMPTZ
  scanned_by          UUID → auth.users(id)
  UNIQUE(event_id, user_id)                    -- evita duplicados

classified_listings
  id                  UUID PK
  author_id           UUID → profiles(id)
  kind                TEXT CHECK ('job' | 'freelance')
  title, description, external_url TEXT
  positions           JSONB DEFAULT '[]'        -- array de {title, description, link}
  tags                TEXT[]
  created_at          TIMESTAMPTZ
  expires_at          TIMESTAMPTZ DEFAULT now() + INTERVAL '30 days'

classified_votes
  PRIMARY KEY (listing_id, user_id)
  vote                SMALLINT CHECK (1 | -1)

marketplace_startups
  id UUID PK, slug UNIQUE, name, one_liner, description
  stage CHECK (idea|mvp|early_revenue|growth)
  tags TEXT[], city, website, logo_url, founders JSONB
  looking_for TEXT[] (capital|clientes|talento|partners|mentores)
  ticket_range, contact_email, contact_phone, deck_url, extra_docs_url
  has_deck GENERATED, status DEFAULT 'pending'
  admin_notes, reviewed_by, reviewed_at, published_at
  UNIQUE (email_lc, día ART) WHERE status IN (pending, published)

marketplace_pedidos
  id UUID PK, title, kind, description, publisher_display, organization
  tags, budget, deadline, preferred_contact
  contact_email, linkedin_url (privados)
  status DEFAULT 'pending' + cola admin

marketplace_leads
  kind CHECK (startup_contact|startup_deck|pedido_interest)
  startup_id / pedido_id, from_name, from_email, message, status

marketplace_startups_public / marketplace_pedidos_public
  Vistas SECURITY DEFINER: solo status=published, sin emails/decks/teléfonos
```

### 7.3 Row Level Security

Todas las tablas tienen RLS habilitado.

| Tabla | Lectura | Escritura |
|---|---|---|
| `profiles` | Pública (todos) | Sólo el dueño (`auth.uid() = id`) |
| `events` | `is_published = true` (público) | Sólo `is_admin()` |
| `event_attendance` | Sólo `is_admin()` | Sólo `is_admin()` |
| `classified_listings` | Autenticados, vigentes (o propio si vencido) | Insert/delete del autor |
| `classified_votes` | Autenticados, sobre listings vigentes | Sólo voto propio |
| `marketplace_startups` | Admin (`is_admin()`). Público vía vista | INSERT anon/auth solo `pending`. UPDATE/DELETE admin |
| `marketplace_pedidos` | Idem | Idem |
| `marketplace_leads` | Admin | INSERT si el target está `published` |

Helper `public.is_admin()` con `SECURITY DEFINER` evita recursión leyendo `profiles.is_admin` por fuera de las policies.

### 7.4 Triggers

- `on_auth_user_created` — al crear un usuario en `auth.users`, inserta en `profiles` con `qr_code = gen_random_uuid()`. Idempotente (`ON CONFLICT DO NOTHING`).
- `set_profiles_updated_at` y `set_events_updated_at` — autoupdate de `updated_at`.

> El callback de auth (`/auth/callback`) hace además un upsert defensivo por si el trigger no corrió.

---

## 8. Flujo de autenticación

```
/auth/registro
  └── supabase.auth.signUp({ email, password, data: { full_name } })
      └── (si rate-limited) cooldown 60s en sessionStorage
      └── trigger crea profiles row con qr_code
      └── Supabase envía email de verificación
          └── /auth/verificar (mensaje "revisá tu email")

Click en email
  └── /auth/callback?code=…&next=/perfil
      └── exchangeCodeForSession(code)        -- dedupe in-memory
      └── upsert defensivo en profiles si no existe
      └── router.replace(next)                 -- default /perfil

/auth/login
  └── supabase.auth.signInWithPassword
      └── router.push('/perfil') + router.refresh()
```

Sign out: `supabase.auth.signOut()` desde Navbar/Profile/Admin.

---

## 9. Flujo del Scanner QR (`/admin/scanner`)

```
1. Gate de admin (admin/layout.tsx) — chequea is_admin, redirige si no.
2. Selección de evento activo (dropdown de events más recientes).
3. Iniciar Cámara →
   - chequea isSecureContext (HTTPS) y getUserMedia
   - enumera cámaras, prefiere "back/rear/environment/trasera"
   - BrowserMultiFormatReader.decodeFromConstraints
4. Por cada lectura:
   - extrae qr_code (acepta /miembro?code=… o /miembro/…)
   - dedupe ventana 2.5s + Set de pendientes + Set de ya-escaneados
   - busca profile por qr_code
   - INSERT en event_attendance (UNIQUE constraint detecta duplicados → 23505)
   - feedback: lastScanned banner + navigator.vibrate(200)
5. Fallback: ingreso manual (input de texto + Buscar).
```

Headers en `next.config.ts` para `/admin/scanner`:
- `Permissions-Policy: camera=(self)`
- `X-Frame-Options: SAMEORIGIN`

Runbook operativo: [`docs/admin-qr-scanner-runbook.md`](docs/admin-qr-scanner-runbook.md).

---

## 10. Bolsa de trabajo

`/bolsa` (cliente) consume `classified_listings` + `classified_votes`:

- **Listado**: query con join a `profiles` (autor), agregación de votos.
- **Filtros**: por `kind` (job/freelance) y por tags.
- **Publicación**: `PublishWizard` multi-step (kind → datos → posiciones → review → submit).
- **Votos**: `1` / `-1` por `(listing_id, user_id)`. Sólo sobre listings vigentes.
- **Vencimiento**: 30 días desde `created_at`. RLS oculta vencidos a terceros pero el autor sigue viéndolos.

Tipos en [`src/lib/types/classifieds.ts`](src/lib/types/classifieds.ts). Constantes: `CLASSIFIED_TITLE_MAX = 120`, `CLASSIFIED_DESC_MAX = 2000`, `CLASSIFIED_NEW_DAYS = 7`.

---

## 10.1 Marketplace de startups

Sección **separada de `/bolsa`**. Hub `/marketplace` con caras Oferta (startups) y Demanda (pedidos / RFS). MVP forms-first: apply → `pending` → admin aprueba → card pública.

**Ship gate:** Luigi aprueba listings, pedidos y el link de nav. `NEXT_PUBLIC_MARKETPLACE_NAV` (default off) es el único interruptor de nav. Las rutas existen para review en preview.

**Datos:** [`scripts/020_marketplace.sql`](scripts/020_marketplace.sql). Fetchers en [`src/lib/marketplace.ts`](src/lib/marketplace.ts) leen solo las vistas `*_public`. Inserts de formularios van a las tablas base (trigger fuerza `pending` y sanitiza `founders` para que no viajen emails).

**Moderación:** tab Marketplace en `/admin`. Approve / reject / archive. Los leads de “Contactar / Pedir deck / Me interesa” quedan en `marketplace_leads` (sin inbox ni mail transaccional en v1: el admin reenvía a mano).

**Privacidad:** emails, teléfonos, deck URLs y LinkedIn de verificación no salen en HTML público. Badge “Deck a pedido” usa la columna generada `has_deck`.

---

## 11. Primer Trabajo OS

Herramienta autocontenida — **no usa Supabase**. Todo en `localStorage` con clave `mdpdev-primer-trabajo-v1` (ver `src/lib/primer-trabajo/persist.ts`).

Estado persistido (`PrimerTrabajoPersisted`):

```ts
{
  schemaVersion: 1,
  diagnosticResult?: DiagnosticResult,
  checklistCheckedIds: string[],
  hrQuizResult?: HrQuizResult,
  hrQuizEnResult?: HrQuizResult,
}
```

Componentes:

- **Diagnóstico** — preguntas con scoring por señales (ver `engine.ts` + `bundle-sections.json`).
- **Plan** — checklist con bad/good rewrites (`bundle-checklist.json`).
- **Guías CV / LinkedIn** — patrones (`patterns-cv.json`, `patterns-linkedin.json`).
- **Simulador HR** — quiz que actualiza la señal de entrevista del diagnóstico (`hr-interview-quiz.json`, `hr-quiz.ts`).
- **Empresas** — directorio (`empresas.json`).

El bundle se carga estáticamente desde JSON via `src/content/primer-trabajo/index.ts`.

---

## 12. Avatares

`src/lib/avatarPresets.ts` maneja:

- **`FLATICON_AVATARS`, `TECH_AVATARS`** — presets por defecto en `/avatar-icons/`.
- **`isAvatarPhotoAuthorizedEmail`** — allowlist de emails que pueden subir foto custom (resto se limita a presets).
- **Retirados** — `RETIRED_PRESET_AVATAR_URLS` incluye assets que se quitaron por error de uso (sponsor NextSolution, ícono whatsapp-02 mal categorizado). Las migraciones `004_*.sql` y `005_*.sql` los limpian de la DB.
- **`resolveAvatarDisplayUrl`** — fallback determinístico por nombre/email para perfiles sin avatar.

Reglas:

- Email autorizado → puede usar `avatar_url` arbitraria, salvo que esté en la lista de retirados.
- Email no autorizado → sólo URLs en la allowlist de presets; cualquier otra cae al fallback.

---

## 13. Sistema de estilos

### 13.1 Tailwind v4 con tema personalizado

Tema en [`src/app/globals.css`](src/app/globals.css) usando `@theme`. **No hay `tailwind.config.js`**.

**Paleta `ocean`** (primaria):

```
ocean-50  #CAF0F8   ocean-500 #0096C7
ocean-100 #ADE8F4   ocean-600 #0077B6
ocean-200 #90E0EF   ocean-700 #023E8A
ocean-300 #48CAE4   ocean-800 #03045E
ocean-400 #00B4D8   ocean-900 #020030
```

**Paleta `sand`** (acento cálido, no reemplaza a ocean):

```
sand-100 #FEF9EE   sand-400 #E9D5A0
sand-200 #F8EDD8   sand-500 #D4B483
sand-300 #F4E4C1
```

**Tipografía:**

- `--font-sans` → Inter
- `--font-display` → Space Grotesk

### 13.2 Utilidades globales

| Clase | Uso |
|---|---|
| `.hero-bg` | Gradiente diagonal deep-ocean (hero + auth + admin states) |
| `.gradient-text` | Texto con clip-path en gradiente ocean |
| `.ocean-tint` | Fondo degradado claro (sky → celeste suave) |
| `.dots-bg` | Patrón radial-gradient de puntos |
| `.event-header` | Gradiente azul para cabeceras de eventos |

### 13.3 Animaciones CSS puras

| Clase | Uso |
|---|---|
| `.wave-drift` | Olas del hero (16s linear infinite) |
| `.float-1`/`-2`/`-3` | Levitación con delays escalonados (5s) |
| `.pulse-dot` | Indicador pulsante de estado (2.2s) |
| `.community-marquee` | Carrusel infinito en `Collaborators` |

---

## 14. Pipeline de deploy

```mermaid
graph LR
  Dev["npm run dev"] --> PR["PR a main"]
  PR --> Vercel["Vercel CI: npm ci + next build"]
  Vercel --> Edge["CDN Vercel"]
  Edge --> DNS["mardelplata.dev.ar (CNAME)"]
```

`vercel.json`:

```json
{ "framework": "nextjs", "buildCommand": "npm run build", "installCommand": "npm ci" }
```

`next.config.ts`:

- `images.unoptimized: true` (avatares vienen de Supabase Storage / paths arbitrarios).
- Headers específicos para `/admin/scanner` (camera + frame-options).

### Sync de eventos Luma (sin PR de contenido)

Los eventos públicos viven en `src/content/events/items/*.json` (Luma = fuente de verdad). Antes, cada sync abría un PR de contenido (#59, #61). Ahora:

| Componente | Rol |
|---|---|
| `scripts/sync-luma-events.mjs` | Refresca fechas/título/hosts desde `api.lu.ma`; opción `--discover` para eventos nuevos |
| `scripts/verify-events.mjs` | Smoke test (`npm run verify:events`) |
| `.github/workflows/events-sync.yml` | Cron lun/jue 08:00 ART → commit directo a `main` (patrón `social-publish.yml`) |

`/admin` sigue editando solo Supabase legacy — no los JSON curados. Grok Bot puede disparar el workflow vía `workflow_dispatch` en lugar de abrir PRs.

---

## 15. Comandos

| Tarea | Comando |
|---|---|
| Instalar | `npm install` |
| Dev server | `npm run dev` |
| Lint | `npm run lint` (deprecated en Next 16; warnings de `<img>` vs `<Image>` son pre-existentes) |
| Build | `npm run build` |
| Start (prod local) | `npm run start` |
| Sync eventos Luma | `npm run sync:events` / `npm run sync:events:discover` |
| Verificar eventos | `npm run verify:events` |

Scripts SQL: ejecutar en orden desde el SQL Editor de Supabase. Marketplace requiere `020_marketplace.sql` (después de `is_admin()` de `001`).

---

## 16. Decisiones de diseño y convenciones

- **Cero dependencias de UI**: todo escrito a mano con Tailwind. Sin shadcn/MUI/Radix.
- **Iconos SVG inline**: nada de `lucide-react`. Reutilizar paths existentes (especialmente el león marino y el de WhatsApp).
- **Animaciones sólo CSS**: sin Framer Motion ni GSAP. Definir keyframes en `globals.css`.
- **CTA principal unificado**: el grupo de WhatsApp es el embudo único. No fragmentar.
- **Brand book es la fuente de verdad visual**: ver [`BRAND.md`](BRAND.md). Si extendés tokens, actualizá ambos archivos en el mismo PR.
- **Identidad oceánica**: paleta `ocean`, mascot león marino, olas, faro como decoración (nunca como logo).
- **Páginas dinámicas usan client components**: la mayoría de la app interactiva (auth, perfil, admin, bolsa) corre client-side con el browser client de Supabase. La home es la única ruta dinámica server-rendered.
- **Identifica `is_admin` por DB, no por env**: el rol vive en `profiles.is_admin`. Las policies dependen del helper `is_admin()`.
- **`qr_code` es opaco**: UUID v4, no derivable. El scanner acepta tanto el UUID puro como las URLs `/miembro?code=…` y `/miembro/…`.
- **Migraciones idempotentes**: todos los scripts SQL se pueden re-correr (uso de `IF NOT EXISTS`, `DROP POLICY IF EXISTS`, `ON CONFLICT`).

---

## 17. Integración huevsite

Cada miembro puede conectar su perfil de [huevsite.io](https://huevsite.io) desde `/perfil`. La idea está basada en el blog [API pública de perfiles](https://huevsite.io/blog/api-publica-de-perfiles): la comunidad muestra los huevsites de su gente y manda tráfico de vuelta a cada builder.

**Datos:**

- Columna `profiles.huevsite_username` (`scripts/013_profiles_huevsite.sql`) — guarda **solo el username** (ej. `ada`), no la URL. Se expone en la vista `profiles_public`.
- El front normaliza lo que el usuario pegue (`ada`, `@ada`, `https://huevsite.io/ada?embed=1`) con `normalizeHuevsiteUsername` y arma las URLs derivadas.

**Helper** [`src/lib/huevsite.ts`](src/lib/huevsite.ts):

| Función | Uso |
|---|---|
| `normalizeHuevsiteUsername(input)` | Saca el handle limpio de un handle/URL; `null` si es inválido o reservado. |
| `huevsiteProfileUrl(u)` | `https://huevsite.io/{u}` |
| `huevsiteEmbedUrl(u)` | `https://huevsite.io/{u}?embed=1` (sin nav/footer, para `<iframe>`). |
| `huevsiteApiUrl(u)` | `https://huevsite.io/api/public/profile/{u}` (GET sin auth, CORS abierto, cachea 5 min). |
| `fetchHuevsiteProfile(u, signal)` | Trae la card. Devuelve `ok` / `not_found` (404 → ocultar) / `error` (red → fallback local). |

**UI:**

- [`src/components/Huevsites.tsx`](src/components/Huevsites.tsx) — sección `huevsites de la comunidad` en la home, debajo de `Community`. Recibe los miembros con huevsite (query a `profiles_public` en `page.tsx`, límite 12), trae cada card client-side y la pinta con el `accentColor` del builder. "Ver huevsite" abre el perfil completo embebido en un modal (`?embed=1`). Si no hay miembros con huevsite, la sección no se renderiza.
- `/perfil` (`ProfileClient`) — input para conectar el huevsite + botón "Ver huevsite" en la vista.
- `/miembro` — la card pública del QR también muestra "Ver huevsite".

> No agregamos CSP propia, así que el `<iframe>` de huevsite.io embebe out of the box. El `accentColor` se sanitiza a hex (`#RGB`/`#RRGGBB`) antes de inyectarlo como `--huevsite-accent`.

---

## 18. SEO y datos estructurados

Fundaciones del proyecto **Nomad & IT Hub** (plan completo en [`docs/nomad-it-hub/`](docs/nomad-it-hub/), spec en [`04-seo.md`](docs/nomad-it-hub/04-seo.md)).

**Constantes** — [`src/lib/seo/site.ts`](src/lib/seo/site.ts): `SITE_URL`, `SITE_NAME`, descripción, logo, socials y `absoluteUrl(path)`. Fuente única de verdad de la URL canónica.

**Metadata global** — [`src/app/layout.tsx`](src/app/layout.tsx) define `metadataBase`, `title.template` (`"%s — MdPDev"`), `alternates.canonical`, OpenGraph y Twitter. Cada ruta puede setear su `title` corto (se completa con el template) y su `alternates.canonical`.

**JSON-LD** — builders tipados en [`src/lib/seo/jsonLd.ts`](src/lib/seo/jsonLd.ts) y el componente server [`src/components/seo/JsonLd.tsx`](src/components/seo/JsonLd.tsx) que los inyecta como `<script type="application/ld+json">` (escapa `<` para no romper el script).

| Builder | Schema | Uso |
|---|---|---|
| `organizationSchema()` | `Organization` | global (layout) |
| `webSiteSchema()` | `WebSite` | global (layout) |
| `eventSchema(input)` | `Event` | `/eventos` (próximos, no misteriosos) |
| `breadcrumbSchema(items)` | `BreadcrumbList` | rutas anidadas |
| `faqPageSchema(items)` | `FAQPage` | guías / FAQs |
| `itemListSchema(items)` | `ItemList` | listados (empresas, work spots) |

**OG images dinámicas** — [`src/app/api/og/route.tsx`](src/app/api/og/route.tsx) genera la imagen OpenGraph por página con `next/og` (`ImageResponse`, gradiente oceánico + título). Las páginas la referencian con `ogImageUrl(title, eyebrow)` de [`src/lib/seo/site.ts`](src/lib/seo/site.ts) en su `openGraph.images`.

**Acordeones FAQ** — [`src/components/nomad/Faq.tsx`](src/components/nomad/Faq.tsx): `<details>` con chevron visible que rota en `[open]` (audit A1). Reutilizado en invertir, vivir, visa, estudiar, qué hacer y las EN.

**Home con ISR** — la home lee datos públicos con [`createPublicClient`](src/lib/supabase/public.ts) (cliente Supabase **sin cookies**) para poder usar `export const revalidate = 300`. Antes era dinámica por request (el cliente de `server.ts` usa `cookies()`, que fuerza render dinámico). Ahora es estática con revalidación cada 5 min.

**Metadata routes** (Next 15, no archivos en `public/`):
- [`src/app/robots.ts`](src/app/robots.ts) — permite el crawl, bloquea `/admin`, `/auth`, `/perfil`, `/asistencias`, `/preview`; apunta al sitemap.
- [`src/app/sitemap.ts`](src/app/sitemap.ts) — rutas públicas estáticas + `lastModified` de `/eventos` según el último evento (curado en `content/events` o Supabase). Las rutas-entidad futuras (`/empresas/[slug]`, `/trabajar/[slug]`) se generan acá desde su fuente.

> Regla: cada ruta nueva debe cumplir el checklist SEO de [`04-seo.md §8`](docs/nomad-it-hub/04-seo.md) (metadata propia + canonical + JSON-LD del tipo correcto + alta en `sitemap.ts`).

---

## 19. Nomad & IT Hub — páginas de ciudad

Primeras páginas del proyecto **Nomad & IT Hub** (plan en [`docs/nomad-it-hub/`](docs/nomad-it-hub/)). Renderizan dentro de `AppShell` (como `/eventos`) y son **server components estáticos** (buen SEO).

| Ruta | Feature | Contenido |
|---|---|---|
| `/invertir` | F8 — landing B2B | Métricas del polo, por qué MdP, casos faro, FAQ. Datos de ATICMA. |
| `/estudiar` | F6 — instituciones | Universidades + institutos con carreras tech. Datos del Municipio + ATICMA. |
| `/vivir-en-mardelplata` | F4 — guía nómade | Costo de vida, internet, barrios, FAQ + bloque de alquileres (Roomix). |
| `/vivir-en-mardelplata/visa` | F4 — visa | Residencia de nómade digital: datos, requisitos, trámite. Fuente: Migraciones. |
| `/que-hacer` | F5 — actividades | Playas, naturaleza, gastronomía y cultura, ángulo nómade. |
| `/empresas` (+`[slug]`) | F1 — directorio | Empresas tech filtrables por sector + ficha individual. Datos de ATICMA + Municipio. |
| `/trabajar` (+`[slug]`) | F3 — cafés/coworkings | Directorio filtrable + señales de la comunidad (votos) + alta self-service. Datos en Supabase (`cafes`). |

**Contenido curado** — JSON estático en [`src/content/nomad/`](src/content/nomad/) con índice tipado en `index.ts` (patrón `content/primer-trabajo`). **Toda métrica lleva `source` + `as_of`** (regla `.cursor/rules/40-nomad-hub-content.mdc`):
- `city-stats.json` — números del polo, razones, casos, FAQ.
- `institutions.json` — universidades e institutos con sus carreras y fuentes.
- `living.json` — costo de vida, internet, barrios y FAQ (fuentes: Argentina Visa Law, Selectra).
- `visa.json` — visa de nómade digital (fuente: Dirección Nacional de Migraciones).
- `activities.json` — actividades turísticas por categoría.
- `companies.json` — directorio de empresas tech (fuentes: ATICMA Nuestros Socios, Municipio).

> **F1 v1 es JSON, no Supabase.** El plan (`02-feature-plan.md`) preveía tabla `companies`; para v1 se eligió JSON curado porque el dataset es de baja rotación y permite páginas 100% estáticas con SEO óptimo y `generateStaticParams`. La **migración a Supabase** (tabla + RLS + alta self-service de empresas) es el follow-up F1c, cuando se necesite que la comunidad cargue sus empresas. El filtrado (sector / exporta / búsqueda) es una isla cliente: [`CompanyDirectory`](src/components/nomad/CompanyDirectory.tsx).

**F3 — cafés y coworkings (`/trabajar`):** **convergido sobre Supabase** (tablas `cafes` + `cafe_votes`, que ya existían con 22 lugares seedeados).
- **Datos**: vista [`cafes_public`](scripts/015_cafes_public_view.sql) une `cafes` con señales agregadas de `cafe_votes` (cuántos confirmaron WiFi/enchufes/asientos/silencio + score). No expone `added_by`. Capa de acceso en [`src/lib/cafes.ts`](src/lib/cafes.ts) (tipos + fetchers con cliente público sin cookies + `cafeSlug`).
- **Listado/ficha** server-rendered con ISR 10m. Slug derivado del nombre (`cafeSlug`). JSON-LD `CafeOrCoffeeShop`/`LocalBusiness` con geo, `aggregateRating` y mapa. Filtros en la isla [`CafeDirectory`](src/components/cafes/CafeDirectory.tsx).
- **Comunidad** (gated por login, según RLS):
  - **Voto/amenities**: [`CafeVote`](src/components/cafes/CafeVote.tsx) hace upsert en `cafe_votes` (RLS: authenticated, `user_id = auth.uid()`). Las señales se recalculan vía la vista en la próxima revalidación.
  - **Alta**: [`CafeSubmitForm`](src/components/cafes/CafeSubmitForm.tsx) inserta en `cafes` con `source='community'` y `added_by` (RLS lo exige).
- **Deprecado**: el approach previo (JSON `work-spots.json` + tabla `work_spot_submissions` + `/api/work-spots`) fue removido. La tabla `work_spot_submissions` quedó sin uso (se puede DROP).

**Componentes compartidos** — [`src/components/nomad/`](src/components/nomad/): `StatCard` (valor + label + detalle + fuente) y `SourceTag` (microcita "Fuente: X · fecha"). Reutilizables por las próximas features (F1 empresas, F3 work spots).

**Integración Roomix (F7a)** — [`src/lib/integrations/roomix.ts`](src/lib/integrations/roomix.ts): deep-link con UTM a roomix.ai (metabuscador inmobiliario marplatense). Sin API pública confirmada (jun 2026): por ahora linkeamos a la home con UTM y presets descritos como sugerencias de búsqueda; cuando se confirme el esquema de URL de búsqueda o haya partnership (F7b) se amplía en ese único archivo.

**Acceso público en AppShell** — `AppShell` permite `/invertir` y `/estudiar` sin login (lista `publicPrefixes`). **JSON-LD**: `/invertir` emite `FAQPage`; `/estudiar` emite `EducationalOrganization` por institución; ambas `BreadcrumbList`.

**Navegación (rediseño T9)** — el navbar agrupa los destinos en dropdowns: **"Vivir acá"** (Vivir en MdP, Qué hacer, Estudiar), **"Ecosistema"** (Empresas, Invertir) y **"Recursos"** (Blog, Reglamento). `Navbar.tsx` soporta múltiples menús con un único estado `openMenu` y un contenedor `menusRef` para el click-outside; en mobile cada menú es una sección.

**Internacionalización (i18n EN)** — rutas en inglés bajo `/en/*` para la audiencia internacional (CTOs, nómades extranjeros): `/en/invest` (↔ `/invertir`) y `/en/live-in-mar-del-plata` (↔ `/vivir-en-mardelplata`). Contenido EN traducido en `invest.en.json` / `living.en.json` (misma forma que sus pares ES, reusa los tipos). Cada par declara `alternates.languages` (hreflang `es`/`en`/`x-default`) en su `generateMetadata`, y el `sitemap.ts` emite los `alternates.languages`. [`LangSwitcher`](src/components/nomad/LangSwitcher.tsx) conmuta ES/EN. Las páginas EN marcan `lang="en"` en su `<main>` (el `<html lang>` global sigue en `es`; cambiarlo por ruta requeriría volver dinámico el layout raíz — pendiente si se amplía i18n).

**Home (rediseño T9)** — dos secciones nuevas (server components, sistema `shell-*`):
- [`AudienceSwitchboard`](src/components/AudienceSwitchboard.tsx) — tras `Pillars`: tres caminos (comunidad / nómade / empresa) que resuelven la IA de "3 audiencias, 1 home".
- [`CityHubStrip`](src/components/CityHubStrip.tsx) — tras `Huevsites`: franja de métricas del polo (de `city-stats.json`, con fuente) con CTA a `/invertir` y `/empresas`.

---

## 20. Mapa de cafés (MapLibre) y geocoding

**Dependencia nueva: `maplibre-gl`.** Es la **excepción** a la regla "cero dependencias de UI"
(`.cursor/rules/00`), prevista justamente para mapas. Justificación: el directorio de cafés
(`/trabajar`) gana mucho con un mapa (patrón Freework/Dealroom) y no hay forma razonable de hacerlo a
mano.

- **Componente** [`CafeMap`](src/components/cafes/CafeMap.tsx) (`"use client"`): importa `maplibre-gl`
  **dinámicamente dentro del `useEffect`** → la librería **no entra al bundle compartido ni al SSR**,
  sólo carga client-side cuando el mapa monta. El build confirma que el First Load JS compartido sigue
  en ~102 kB y `/trabajar` apenas creció.
- **Tiles**: OpenStreetMap raster (`tile.openstreetmap.org`) — **sin API key**. Con atribución. Para
  escalar conviene mover a un proveedor con plan (MapTiler/Protomaps); está aislado en un solo lugar.
- **Markers**: uno por café con coordenadas; popup con link a la ficha. Color por tipo (café/coworking).
- Se monta en `/trabajar` por encima del directorio, sólo si hay cafés con coordenadas.

**Geocoding** — [`scripts/geocode-cafes.mjs`](scripts/geocode-cafes.mjs): utilidad one-off que
geocodifica los cafés sin coordenadas vía **Nominatim (OpenStreetMap, sin API key)**, valida contra el
bounding box de Mar del Plata y emite `UPDATE`s. Estado actual: **11/22 cafés con `lat/lng`** (los
otros 11 tienen direcciones vagas que Nominatim no resuelve). Rellenar `lat/lng` también mejora el
JSON-LD (`GeoCoordinates`) de cada ficha. Para completar el resto: direcciones más precisas o Google
Places API (requiere key).
