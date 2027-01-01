# Mora Hiking Web

Website for the **Mora Hiking Club** at the University of Moratuwa. Members can register, manage their profile, join hikes, submit achievements and browse the gallery. Admins manage members, events and approvals.

| | |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4, TypeScript |
| Icons and fonts | lucide-react, Lato |
| Data | REST API from [mora-hiking-server](https://github.com/DuminduYasith/mora-hiking-server) |

---

## Pages

| Page | Address | Who can open it |
| --- | --- | --- |
| Landing page | `/` | Everyone |
| Log in, register | `/login`, `/register` | Everyone |
| Membership plans | `/membership` | Everyone |
| My profile, edit profile | `/membership/profile`, `/membership/profile/edit` | Signed-in members |
| My membership applications | `/membership/applications` | Signed-in members |
| Events calendar | `/events` | Everyone |
| Event details and apply | `/events/[id]` | Everyone, apply needs sign-in |
| My event applications | `/events/applications` | Signed-in members |
| Schedule an event | `/events/new` | Admins |
| Gallery | `/gallery` | Everyone |
| Admin dashboard | `/admin` | Admins |

---

## Prerequisites

| Tool | Check it works |
| --- | --- |
| Node.js 20 or newer | `node --version` |
| npm | `npm --version` |
| Git | `git --version` |
| The server running locally | http://localhost:8000/api/v1/health |

---

## Quick start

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
2. After login the token is saved as `access_token` and `useAuth()` loads the account from `/auth/me`.
3. `ProtectedRoute` guards a page. It sends guests to `/login` and can limit a page to admins.
4. The `next` address is kept when moving between login and register, so people return to the page they wanted. `src/lib/auth-redirect.ts` only accepts safe addresses inside the site.

---

## Theme

| Colour | Hex | Used for |
| --- | --- | --- |
| Forest green | `#1F4D36` | Buttons, headings, links |
| Dark green | `#12301F` | Text, hover states |
| Earth brown | `#A9744F` | Accents and labels |
| Background | `#FAF7F0` | Page background |

Use the shared `Button`, `Input` and `Card` in `src/components/ui` so every page looks the same. Every page should work on mobile and show loading, error and empty states.

---

## Project structure

```
mora-hiking-web/
├── public/               images and brand assets
├── docs/                 events guide with screenshots
└── src/
    ├── app/              pages and layouts, one folder per route
    ├── components/
    │   ├── ui/           Button, Input, Card
    │   ├── auth/         LoginForm, RegisterForm, ProtectedRoute
    │   ├── landing/      sections of the landing page
    │   ├── membership/   plan cards and profile feedback
    │   └── events/       calendar, details, forms, applications
    ├── hooks/            useAuth, useMemberProfile, useMembershipPlans
    ├── lib/              api.ts and small helpers
    ├── styles/           theme and event styles
    └── types/            shared TypeScript types
```

Pages stay thin and use components. Components get data through hooks, and every request to the server goes through `src/lib/api.ts`.

---

## Team workflow

- Branch from `dev` and name it `feature/<name>`.
- Open a pull request into `dev`. A teammate reviews it before it is merged.
- Nobody pushes directly to `dev` or `main`, and nobody force pushes.
- `main` only receives `dev` when the system is stable.
- Commit messages follow the pattern `type(scope): summary`, for example `feat(auth): add protected route`.
- Names: components in PascalCase, functions and variables in camelCase.

The events pages are explained in more detail in the [events guide](docs/events.md).
