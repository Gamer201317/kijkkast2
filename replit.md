# Kijkkast

Een persoonlijke collectie voor films, series, albums en boeken, met metadata en externe beoordelingen waar beschikbaar.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `TMDB_API_KEY`, `OMDB_API_KEY`, `GOOGLE_BOOKS_API_KEY`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/media-library` — React + Vite interface
- `artifacts/api-server` — Express API and external metadata providers
- `lib/api-spec/openapi.yaml` — API contract; regenerate clients with the API spec codegen command
- `lib/db/src/schema/media-library.ts` — Drizzle source of truth for saved media

## Architecture decisions

- TMDB provides movie and series metadata; OMDb provides IMDb and Rotten Tomatoes scores when available.
- Google Books provides book search and its public average rating/count when present.
- MusicBrainz provides album search and community scores out of 5; album ratings are fetched on selection.
- MusicBrainz's free API use is non-commercial; commercial use requires an appropriate plan or agreement.
- Catalog ratings are stored with their provider, source ID, source URL, and vote/review count; null means no score was reported.

## Product

- Search and save films, series, albums, and books in one collection.
- Track collection status and favorites.
- View external ratings with their source and number of votes/reviews when supplied by the provider.

## User preferences

_No additional user preferences have been recorded._

## Gotchas

- MusicBrainz requires a meaningful User-Agent and limits requests; keep its API calls serialized with the existing rate limiter.
- Adding database fields requires applying the Drizzle schema to the target development database.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
