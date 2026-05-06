# Byepo FE

Feature management frontend built with **React**, **Vite**, **Redux Toolkit**, **React Router**, and **Bootstrap**. It supports role-based flows for super admins, organization admins, and end users, backed by a REST API (see `src/api/config.ts` for `BASE_URL`).

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (for example `http://localhost:5173/`).

### Other scripts

| Command        | Description        |
| -------------- | ------------------ |
| `npm run dev`  | Start dev server   |
| `npm run build`| Production build   |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint         |

## Configuration

- **API base URL**: `src/api/config.ts` (`BASE_URL`, default `http://localhost:3000`).
- Auth token is sent on requests via the Axios client in `src/api/client.ts` (`Authorization: Bearer …` from `localStorage`).

## Application overview

- **Login / Register** — Authentication; successful login stores `token`, `user`, and `roleName` in `localStorage` and syncs Redux.
- **Home (`/`)** — Redirects by role: `SUPER_ADMIN` → organization, `ORG_ADMIN` → features, `END_USER` → user check page.
- **Organization** — Super admin: create organizations and list them.
- **Feature flags** — Org admin: create flags (`key` + enabled), list and edit for their organization.
- **User** — End user: submit a feature `key` and see whether it is enabled for their organization.

## Screenshots

Screenshots live in the [`images/`](./images/) folder and are referenced below.

### Login

![Login page](./images/Login%20Page.png)

### Register

![Register page](./images/Register%20Page.png)

### Super admin (organization)

![Super admin page](./images/SUPER_ADMIN%20Page.png)

### Org admin (feature flags)

![Org admin page](./images/ORG_ADMIN%20Page.png)

![Org admin page (additional view)](./images/ORG_ADMIN%20Page%202.png)

### End user (feature check)

![User page](./images/USER%20Page.png)

## Project structure (high level)

- `src/pages/` — Route-level UI (login, register, organization, feature, user, home).
- `src/api/service/` — API helpers (auth, organizations, feature flags, roles, etc.).
- `src/components/` — Shared layout (navbar, private routes, role guards).
- `src/slices/` — Redux slices (`user`, `company`, `feature`).
- `src/store/` — Redux store configuration.

## License

Private project (`"private": true` in `package.json`).
