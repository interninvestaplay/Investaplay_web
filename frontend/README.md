# Investaplay static frontend

Run `npm ci` and `npm run build`. Serve the contents of `out/` at the site root with directory indexes enabled. For local preview use `npm start` at http://127.0.0.1:3000. No environment variables are required.

Edit lib/catalog.ts for sample content and rebuild to update routes. lib/content.ts, lib/api.ts and lib/dashboard.ts contain the local data adapters. Forms and admin actions simulate responses without storing submissions. All exported files including previews are public. Use dummy credentials only. Check the canonical domain before deployment.
