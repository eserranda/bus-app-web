# BusVelocity.id

Next.js bus ticket booking app with Auth.js foundation, mock auth service, and role-based route protection.

## Getting Started

Install dependencies:

```bash
npm install
```

Create local env:

```bash
cp .env.example .env.local
npx auth secret
```

Fill Google OAuth variables in `.env.local`:

```env
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_URL=http://localhost:3000
```

Use this Google OAuth redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

Run development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Auth Architecture

Auth code uses feature-based structure in `features/auth`:

- `features/auth/types/auth.ts`: role, user, session, provider models.
- `features/auth/services/auth.service.ts`: mock backend contract for future Golang APIs.
- `features/auth/auth.config.ts`: Auth.js Google provider, JWT session callbacks.
- `features/auth/components`: Google sign-in and sign-out server actions.

Route protection runs server-side in `proxy.ts`:

- `/account`, `/profile`, `/my-bookings`: `customer`, `admin`, `super_admin`
- `/admin`: `admin`, `super_admin`
- `/super-admin`: `super_admin`

Detailed auth notes live in `docs/auth_setup.md`.

## Validation

```bash
npm run lint
npm run build
```

