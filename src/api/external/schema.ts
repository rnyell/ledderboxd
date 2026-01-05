import { z } from "zod";

const genreSchema = z.object({
  id: z.number(),
  name: z.string(),
});

const castSchema = z.object({
  id: z.number(),
  name: z.string(),
  profile_path: z.string().nullable(),
  character: z.string(),
  order: z.number(),
});

const crewSchema = z.object({
  name: z.string(),
  job: z.string(),
  department: z.string(),
});

const creditsSchema = z.object({
  cast: z.array(castSchema),
  crew: z.array(crewSchema),
});

const companySchema = z.object({
  id: z.number(),
  name: z.string(),
  logo_path: z.string(),
  origin_country: z.string(),
});

const imagesSchema = z.object({
  backdrops: z.array(
    z.object({
      file_path: z.string(),
    })
  ),
  posters: z.array(
    z.object({
      file_path: z.string(),
    })
  ),
  logos: z.array(
    z.object({
      file_path: z.string(),
    })
  ),
});

const videosSchema = z.object({
  results: z.array(
    z.object({
      name: z.string(),
      site: z.string(),
      key: z.string(),
      official: z.boolean(),
      published_at: z.string().optional(),
    })
  ),
});

const movieSummarySchema = z.object({
  id: z.number(),
  title: z.string(),
  overview: z.string(),
  release_date: z.string(),
  backdrop_path: z.string().nullable(),
  poster_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
});

export const movieDetailsSchema = z.object({
  id: z.number(),
  imdb_id: z.string(),
  title: z.string(),
  overview: z.string(),
  release_date: z.string(),
  vote_average: z.number(),
  backdrop_path: z.string(),
  poster_path: z.string(),
  runtime: z.number(),
  genres: z.array(genreSchema),
  credits: creditsSchema,
  images: imagesSchema,
  videos: videosSchema,
  budget: z.number(),
  revenue: z.number(),
  production_companies: z.array(companySchema),
  production_countries: z.array(z.object({ name: z.string() })),
});

export const moviesListSchema = z.object({
  page: z.number(),
  total_pages: z.number(),
  results: z.array(movieSummarySchema),
});

export type Genre = z.infer<typeof genreSchema>;

export type Cast = z.infer<typeof castSchema>;

export type Crew = z.infer<typeof crewSchema>;

export type MoviesList = z.infer<typeof moviesListSchema>;

export type MovieSummary = z.infer<typeof movieSummarySchema>;

export type MovieDetails = z.infer<typeof movieDetailsSchema>;
