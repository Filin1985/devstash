# Current Feature

## Status

Implemented — Dashboard mock data; production build verification blocked by environment permissions

## Goals

- Add `src/lib/mock-data.ts` as the dashboard's single source of mock data.
- Include the current user, seven system item types, six collections, and representative items.
- Keep the file declarative, with no helper methods or database dependencies.

## Notes

- Use the dashboard screenshot for sample names, favorites, and pinned items.
- Store collection memberships on items; counts can be derived by the UI.
- File and image records contain display metadata only; no uploaded assets are provided.
- Validation: ESLint and TypeScript pass. Production build is blocked by Turbopack's local port binding permission error after retrying with elevated permissions.
- No unit test script exists, and this data-only change has no browser UI to verify yet.

## History

<!-- Keep this updated. Earliest to latest -->

### Initial Next.js Setup — Completed

- Initialized Next.js 16 with the App Router, React 19, and TypeScript.
- Configured Tailwind CSS v4 and ESLint.
- Added the root layout with Geist fonts, global styles, and a placeholder DevStash homepage.
- Added scripts for development (`npm run dev`), production builds (`npm run build`), production serving (`npm run start`), and linting (`npm run lint`).

### Dashboard Mock Data — Implemented

- Added typed, declarative exports for the current user, seven item types, six collections, and nine sample items in `src/lib/mock-data.ts`.
- Included tags, favorites, pinned items, timestamps, and collection memberships without helper methods.
- Lint and TypeScript checks pass; production build verification remains blocked by environment permissions.
