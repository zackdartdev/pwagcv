# Grupo Com Você · React portal

The portal separates public pages for healthcare, real estate, vehicles, education and tourism from the dashboard. See [App.tsx](src/App.tsx) for routes.

Create `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the development project. [The client](src/lib/supabase.ts) reads both at startup. Use Node.js and npm. Open the URL printed by the development server.

## Terminal

Run these commands from the repository root.

```sh
npm ci
# Build before starting the development server
npm run build
npm run dev
```

## Development notes

Open `/saude` while signed out, then navigate directly to `/dashboard`. The latter passes through `ProtectedRoute`. Review the database policies in [supabase/migrations](supabase/migrations/) to check data access separately.

If the console reports missing configuration, check the variable names and restart Vite. Run `npm run lint` before submitting changes.
