# Mora Hiking Web

Web application for the **Mora Hiking Club** at the **University of Moratuwa**, developed by **Team CodeBlood (CodeBlood-UOM)**. Members can register, apply for club membership, manage their profile, join hiking events, submit achievements, explore the leaderboard, and browse the photo gallery. Admins manage members, events, media albums, and achievement approvals.

| | |
| --- | --- |
| Organization | [CodeBlood-UOM](https://github.com/CodeBlood-UOM) |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI & Language | React 19, Tailwind CSS 4, TypeScript |
| Icons & Fonts | `lucide-react`, `@fontsource/lato` |
| Backend API | REST API from [CodeBlood-UOM/mora-hiking-server](https://github.com/CodeBlood-UOM/mora-hiking-server) |
| Containers | Multi-stage standalone Docker & Docker Compose |

---

## Team & Member Contributions

| Member | Module | Frontend Responsibilities & Contributions |
| --- | --- | --- |
| **A. L. S. T. Liyanaarachchi** (Sandun) | Events & Outings | Events calendar & past-events preview (`/events`), event details & application flow (`/events/[id]`), my event applications (`/events/applications`), admin event creation (`/events/new`), destination photos, and events review guide |
| **D. Y. Samararathna** (Dumindu) | Registration, Auth, Shared UI & DevOps | Global `AuthProvider` & `useAuth` hook, `/login` and `/register` pages with client validation, `ProtectedRoute` role guard, safe internal `?next=` redirect validation (`src/lib/auth-redirect.ts`), Navbar auth state, landing `JoinSection`, shared Light/Dark glass theme foundation & reusable UI kit, Docker setup, and documentation |
| **S. N. Sathyawardhana** (Sihari) | Membership & Profiles | Membership plans (`/membership`), multi-step membership application flow (`/membership/apply`), member profile & digital membership card (`/membership/profile`, `/membership/profile/edit`), membership applications view, and membership glass UI redesign |
| **K. K. Jayasinghe** (Kavindu) | Media, Gallery, Announcements & Landing | Photo gallery & albums (`/gallery`), club announcements (`/announcements`), landing page sections (Hero, About, Activities, Memories, Explore), and media management UI |
| **R. D. T. A. Dayarathna** (Amaya) | Achievements, Leaderboard & Admin | Achievements showcase & submission pages (`/achievements`, `/achievements/submit`), public leaderboard (`/leaderboard`), Admin Dashboard (`/admin`, `/admin/achievements`), admin member activation/rejection panel, and glass theme integration |

---

## Pages

| Page | Address | Who can open it |
| --- | --- | --- |
| Landing page | `/` | Everyone |
| Log in, register | `/login`, `/register` | Everyone |
| Membership plans | `/membership` | Everyone |
| Apply for membership | `/membership/apply` | Signed-in users |
| My profile, edit profile | `/membership/profile`, `/membership/profile/edit` | Signed-in members |
| My membership applications | `/membership/applications` | Signed-in members |
| Events calendar & past trips | `/events` | Everyone |
| Event details & apply | `/events/[id]` | Everyone (apply requires sign-in) |
| My event applications | `/events/applications` | Signed-in members |
| Schedule an event | `/events/new` | Admins |
| Achievements & submit | `/achievements`, `/achievements/submit` | Signed-in members |
| Leaderboard | `/leaderboard` | Everyone |
| Gallery & announcements | `/gallery`, `/announcements` | Everyone |
| Admin dashboard & approvals | `/admin`, `/admin/achievements` | Admins |

---

## Prerequisites

| Tool | Check it works |
| --- | --- |
| Node.js 20 or newer | `node --version` |
| npm | `npm --version` |
| Git | `git --version` |
| Docker Desktop *(optional, for containerized setup)* | `docker --version` |
| The server running locally | http://localhost:8000/api/v1/health |

---

## Quick start (local)

### 1. Clone and switch to `dev`

```powershell
git clone https://github.com/CodeBlood-UOM/mora-hiking-web.git
cd mora-hiking-web
git checkout dev
```

### 2. Install the dependencies

```powershell
npm install
```

### 3. Create your `.env.local`

```powershell
copy .env.local.example .env.local
```

| Key | Meaning |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Address of the server, `http://localhost:8000` by default |

`.env.local` is ignored by Git and never committed.

### 4. Start the site

Start the server first, then:

```powershell
npm run dev
```

Open http://localhost:3000.

### Preview past events

Open [Past Events](http://localhost:3000/events?tab=past) with the web app and API running. When the API returns no past outings, the site shows three labeled, read-only examples with photos and itineraries. No database seeding is required. As soon as the API returns a past event, the calendar shows the server records instead. The examples do not affect club statistics.

The cards and details use [credited destination photos](docs/past-events.md) when a completed event matches one of the three locations. Other cards keep the existing illustrations.

---

## Running with Docker Compose

Make sure `mora-hiking-server` is running on port `8000` (locally or in Docker), then run:

```powershell
# Build and start the standalone Next.js container on http://localhost:3000
docker compose up -d --build

# Stop the container
docker compose down
```

---

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the site with live reload |
| `npm run build` | Make a production build and check types |
| `npm start` | Run the production build |
| `npm run lint` | Check the code style |

---

## How sign-in works

1. `AuthProvider` wraps the whole site in `src/app/layout.tsx`.
2. After login the JWT is saved as `access_token` and `useAuth()` loads the account from `GET /api/v1/auth/me`.
3. `ProtectedRoute` guards member and admin pages. It sends guests to `/login` with the original URL preserved and can restrict routes to admins.
4. The `next` parameter is preserved when moving between Login and Register, so users return to the page they started from (such as `/membership/apply?category=...`). `src/lib/auth-redirect.ts` strictly validates internal paths and blocks external or backslash-based redirects.

---

## Brand Theme & Shared UI

The application supports both **Light** and **Dark** modes (persisted with a pre-hydration theme script in `src/app/layout.tsx` to avoid flicker) built around the official Mora Hiking Club brand palette in `src/app/globals.css`:

| Colour | Hex | Role |
| --- | --- | --- |
| Deep Forest | `#06382D` | Primary dark surfaces, headings, deep accents |
| Trail Green | `#2E641B` | Primary actions, buttons, active indicators |
| Summit Green | `#45AC32` | Interactive highlights, icons, gradients |
| Neon Accent | `#48FD05` | High-contrast dark-mode accents |

Shared primitives in `src/components/ui/` (`Button`, `Card`, `Input`, `Select`, `Textarea`, `Badge`, `ThemeToggle`) keep all modules visually consistent across desktop and mobile viewports.

---

## Project structure

```text
mora-hiking-web/
├── public/               brand logos, event photos, and static assets
├── docs/                 events guide with screenshots and photo credits
├── Dockerfile            3-stage standalone production Docker build
├── compose.yaml          Docker Compose config for local container runs
└── src/
    ├── app/              Next.js App Router pages, layouts, and globals.css
    ├── components/
    │   ├── ui/           Button, Card, Input, Select, Textarea, Badge, ThemeToggle
    │   ├── auth/         LoginForm, RegisterForm, ProtectedRoute
    │   ├── admin/        AdminMembersPanel
    │   ├── achievements/ AchievementHero, AdminAchievementsPanel
    │   ├── landing/      Hero, About, Activities, Memories, Join, Explore sections
    │   ├── membership/   plan cards, application steps, profile & digital card
    │   ├── media/        gallery albums & announcements UI
    │   └── events/       calendar, details, forms, applications, sample trips
    ├── hooks/            useAuth, useTheme, useMemberProfile, useMembershipPlans
    ├── lib/              api.ts, auth-redirect.ts, and formatting helpers
    ├── styles/           theme and event styles
    └── types/            shared TypeScript interfaces
```

Pages stay thin and compose reusable components. Components fetch data through hooks, and API calls go through `src/lib/api.ts`.

---

## Team workflow

- Branch from `dev` and name it `feature/<name>`, `fix/<name>`, or `docs/<name>`.
- Open a pull request into `dev`. A teammate reviews it before it is merged.
- Nobody pushes directly to `dev` or `main`, and nobody force pushes.
- `main` only receives `dev` when the system is stable.
- Commit messages follow the pattern `type(scope): summary`, for example `feat(auth): add protected route`.
- Names: components in PascalCase, functions and variables in camelCase.

The events pages are explained in more detail in the [events guide](docs/events.md).
