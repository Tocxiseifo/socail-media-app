# Vesper — Web Client

A dark, minimal social platform for sharing short posts, comments, and real-time notifications. This repository contains the Next.js front end; the REST API and Socket.IO server live in [vesper-api](https://github.com/Tocxiseifo/vesper-api).

**Live Demo:** [vesper-phi-five.vercel.app](https://vesper-phi-five.vercel.app/) · **API Repository:** [Tocxiseifo/vesper-api](https://github.com/Tocxiseifo/vesper-api)

## Screenshots

![Vesper landing page](docs/screenshots/vesper-home.webp)

## Features

- Email/password registration and login with cookie-based sessions
- Home feed with post creation, editing, deletion, likes, and comments
- Public user profiles with follower/following lists and follow/unfollow actions
- Profile settings for display name, username, and bio
- Notification center with unread state, pagination, and real-time delivery through Socket.IO
- Protected application routes with server-side session checks
- Installable PWA shell with a service worker and web app manifest
- Responsive dark interface with accessible keyboard focus states

## Architecture

```text
Browser
  │  same-origin fetches + cookies
  ▼
Next.js App Router (Vercel)
  ├── Server Components ──► lib/api/server.ts ──► API_BASE_URL
  ├── Client Components ──► lib/api/client.ts ──► /api/* rewrite ──► Express API
  └── Socket.IO client ──► /socket.io rewrite ──► Express + Socket.IO
```

- The browser only talks to the Next.js origin. `next.config.ts` rewrites `/api/*` and `/socket.io` to the Express service so authentication cookies stay first-party.
- Server Components read cookies with `next/headers` and forward them through `lib/api/server.ts`. Client requests use `credentials: "include"` in `lib/api/client.ts`.
- Socket.IO is configured with `withCredentials: true` and HTTP polling because the rewrite proxy does not forward WebSocket upgrades.
- Code is organized by feature under `features/`; each module owns its components, schemas, mappers, types, and data-access functions.
- UI primitives come from shadcn/ui on Base UI, with Tailwind CSS v4 tokens defined in `app/globals.css`.
- Forms use React Hook Form with Zod schemas; icons use Lucide.

## Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI), tw-animate-css |
| Forms and validation | React Hook Form, Zod, `@hookform/resolvers` |
| Realtime | Socket.IO client |
| UI utilities | Lucide React, Sonner |
| Tooling | ESLint, npm |

## Folder Structure

```text
vesper/
├── app/
│   ├── (guest)/          # Welcome, login, signup
│   ├── (main)/           # Feed, profiles, posts, notifications, settings
│   ├── layout.tsx        # Fonts, metadata, providers, service worker
│   └── globals.css       # Design tokens and global styles
├── components/           # Shared app shell, navigation, and shadcn/ui primitives
├── docs/                 # Design reference and screenshots
├── features/
│   ├── auth/             # Session context, forms, schemas, DTO mappers
│   ├── comment/          # Comment data access and components
│   ├── notification/     # Notification list, state, realtime refresh
│   ├── post/             # Feed, composer, post cards, likes, API mapping
│   ├── settings/         # Profile settings form
│   └── user/             # Profiles, follow lists, follow actions
├── hooks/
├── lib/
│   ├── api/              # Browser/server fetch clients, config, errors, types
│   ├── socket.ts         # Shared Socket.IO client
│   └── utils.ts
├── providers/            # Socket lifecycle provider
├── public/               # Icons, manifest, service worker, static assets
├── next.config.ts        # API and Socket.IO rewrites
└── package.json
```

## Project Structure

Each feature follows the same internal shape:

- `components/` contains feature-specific UI.
- `schemas/` holds Zod validation rules shared by forms and types.
- `mappers/` converts backend payloads into typed front-end DTOs.
- `data.server.ts` is used by Server Components; `data.client.ts` is used by Client Components.
- `context.tsx` and `types/` hold feature state and contracts.

Shared transport code lives in `lib/api/`. Keep new API calls there rather than calling `fetch` directly from components.

## Installation

### Prerequisites

- Node.js 20 or newer (tested on Node 24)
- npm
- A running [vesper-api](https://github.com/Tocxiseifo/vesper-api) instance for full functionality

### Run locally

```bash
git clone https://github.com/Tocxiseifo/vesper.git
cd vesper
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Start the API on port `3300` first or update `API_BASE_URL`.

On PowerShell, create the env file with `Copy-Item .env.example .env.local`.

### Production build

```bash
npm run lint
npm run build
npm run start
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `API_BASE_URL` | Recommended | Server-side origin of the Vesper API used by Next.js rewrites and server fetches. No trailing slash. Defaults to `http://localhost:3300`. |
| `NEXT_PUBLIC_API_BASE_URL` | Optional | Fallback alias used when `API_BASE_URL` is absent. Set it to the same API origin. |

Only variables prefixed with `NEXT_PUBLIC_` are exposed to browser code. Do not place secrets in either variable.

### `.env.example`

```dotenv
# Server-side and rewrite target for the Vesper API (no trailing slash)
API_BASE_URL=http://localhost:3300

# Optional fallback alias for the same API origin
NEXT_PUBLIC_API_BASE_URL=http://localhost:3300
```

## API

This client consumes the REST API in [Tocxiseifo/vesper-api](https://github.com/Tocxiseifo/vesper-api):

| Area | Endpoints used |
|---|---|
| Auth | `/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/logOut` |
| Posts | `/api/posts`, `/api/posts/feed`, `/api/posts/:id`, `/api/posts/like/:id`, `/api/posts/comment/:id` |
| Users | `/api/users/:username`, `/api/users/me`, follow/follower/following routes |
| Notifications | `/api/notifications`, `/api/notifications/:id/read`, `/api/notifications/read-all` |
| Realtime | Socket.IO events for new notifications on the default namespace |

See the API repository for request bodies, response shapes, and environment setup.

## Engineering Decisions

- **First-party cookies over bearer tokens in storage:** routing both HTTP and Socket.IO traffic through Next.js rewrites keeps HttpOnly cookies on the front-end origin and avoids exposing tokens to JavaScript.
- **Server Components for initial data:** feeds and protected pages can read the session cookie directly on the server, reducing client-side loading states on first paint.
- **Feature-based modules:** post, comment, user, notification, and auth logic stay close to their UI, while `lib/api` centralizes transport behavior.
- **Typed DTO mappers:** backend `_id` records are normalized into front-end models rather than leaking database field names into components.
- **Progressive web app shell:** the manifest and service worker provide installable, offline-aware shell behavior without caching authenticated API responses.

## Known Limitations

- No automated tests are configured yet (`npm test` does not exist).
- Profile author-post pagination still reads the in-memory store in `features/post/mock-store.ts`; creating and deleting posts use the API, but the profile post list is not yet backed by the API.
- The Socket.IO client uses HTTP polling rather than WebSocket upgrades because of the Next.js rewrite proxy.
- Notifications depend on a live API connection; there is no offline queue.
- No license file is included.

## Future Improvements

- Replace the remaining post/profile fixtures with API queries and remove the legacy `mock-store` naming.
- Add Vitest and React Testing Library tests for auth forms, feed interactions, and DTO mappers.
- Add a GitHub Actions workflow for lint, type-check, and build.
- Add Playwright smoke tests against a seeded API.
- Validate environment variables at startup and document a production deployment checklist.
- Improve accessibility auditing with automated axe checks.

## License

No license has been specified for this repository. All rights are reserved by the author unless a license is added.

## Contact

**Seif Ahmad** — Full-Stack Software Engineer, Alexandria, Egypt

- Email: [seifahmad200811@gmail.com](mailto:seifahmad200811@gmail.com)
- LinkedIn: [linkedin.com/in/seif-venom-19646a438](https://www.linkedin.com/in/seif-venom-19646a438)
- Portfolio: [my-new-portfolio-gamma-eight.vercel.app](https://my-new-portfolio-gamma-eight.vercel.app/)
