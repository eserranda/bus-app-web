# Authentication Setup

## Environment

Copy `.env.example` to `.env.local` and fill Google OAuth credentials:

```env
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_URL=http://localhost:3000
```

Generate `AUTH_SECRET` with:

```bash
npx auth secret
```

## Google OAuth Redirect URI

Use this redirect URI in Google Cloud Console:

```text
http://localhost:3000/api/auth/callback/google
```

## Architecture

Auth lives in `features/auth`:

- `features/auth/types/auth.ts` defines shared auth models.
- `data/mock-users.ts` contains mock users for customer, admin, and super admin.
- `services/auth.service.ts` simulates future Golang API contracts.
- `auth.config.ts` owns Auth.js provider and session callbacks.
- `components` contains sign-in and sign-out actions.

`proxy.ts` protects routes server-side before rendering:

- `/account`, `/profile`, `/my-bookings`: customer, admin, super admin
- `/admin`: admin, super admin
- `/super-admin`: super admin

Future Golang endpoints represented by `AuthServiceContract`:

- `POST /api/auth/google-sync`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/me`


