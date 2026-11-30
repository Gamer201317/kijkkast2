import {
  boolean,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const mediaLibraryTable = pgTable(
  "media_library",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    mediaType: text("media_type").notNull(),
    title: text("title").notNull(),
    creator: text("creator"),
    releaseYear: integer("release_year"),
    overview: text("overview"),
    posterUrl: text("poster_url"),
    backdropUrl: text("backdrop_url"),
    genres: text("genres").array().notNull().default([]),
    cast: text("cast").array().notNull().default([]),
    director: text("director"),
    tmdbId: integer("tmdb_id"),
    imdbId: text("imdb_id"),
    imdbRating: numeric("imdb_rating", { precision: 3, scale: 1, mode: "number" }),
    rottenTomatoesScore: integer("rotten_tomatoes_score"),
    tmdbRating: numeric("tmdb_rating", { precision: 3, scale: 1, mode: "number" }),
    sourceId: text("source_id"),
    sourceProvider: text("source_provider"),
    sourceRating: numeric("source_rating", { precision: 3, scale: 1, mode: "number" }),
    sourceRatingCount: integer("source_rating_count"),
    sourceUrl: text("source_url"),
    isbn: text("isbn"),
    pages: integer("pages"),
    format: text("format"),
    status: text("status").notNull().default("in_library"),
    isFavorite: boolean("is_favorite").notNull().default(false),
    addedAt: timestamp("added_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("media_library_type_tmdb_id_unique").on(
      table.mediaType,
      table.tmdbId,
    ),
    uniqueIndex("media_library_source_id_unique").on(
      table.mediaType,
      table.sourceProvider,
      table.sourceId,
    ),
    index("media_library_added_at_idx").on(table.addedAt),
  ],
);

export type MediaLibraryItem = typeof mediaLibraryTable.$inferSelect;
