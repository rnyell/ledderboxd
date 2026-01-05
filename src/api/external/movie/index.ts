import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { moviesListSchema, movieDetailsSchema } from "../schema";
import { setUrlPath } from "../utils";

const movie = new Hono()
  .get("/test", (c) => {
    return c.json({ test: "yo" }, { status: 200 });
  })
  .get("/popular", async (c) => {
    const params = { page: "1", include_adult: "false" };
    const url = setUrlPath("3/movie/popular", params);
    try {
      const res = await fetch(url);
      if (!res.ok) {
        return c.json({ error: "External API failure" }, 500);
      }
      const result = await res.json();
      const parsedResult = moviesListSchema.safeParse(result);
      if (!parsedResult.data) {
        console.error(parsedResult.error);
        return c.json(null, { status: 500 });
      }
      const data = parsedResult.data;
      return c.json(data, { status: 200 });
    } catch (e) {
      console.error("Popular movies fetch failed:", e);
      return c.json({ error: "Failed to fetch movies" }, 500);
    }
  })
  .get("/trending", async (c) => {
    const params = {
      page: "1",
      include_adult: "false",
      include_video: "false",
      sort_by: "popularity.desc",
      "vote_count.gte": "200",
      without_genres: "16,99,10770",
    };
    const url = setUrlPath("3/discover/movie", params);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        return c.json({ error: "External API failure" }, 500);
      }
      const result = await response.json();
      const parsedResult = moviesListSchema.safeParse(result);
      if (!parsedResult.data) {
        console.error(parsedResult.error);
        return c.json(null, { status: 500 });
      }
      const data = parsedResult.data;
      return c.json(data, { status: 200 });
    } catch (e) {
      console.error("Trending movies fetch failed:", e);
      return c.json({ error: "Failed to fetch movies" }, 500);
    }
  })
  .get("/details/:id", async (c) => {
    const { id } = c.req.param();
    const params = {
      append_to_response: "credits,videos,images,recommendations",
    };
    const url = setUrlPath(`3/movie/${id}`, params);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        return c.json({ error: "External API failure" }, 500);
      }
      const result = await response.json();
      const parsedResult = movieDetailsSchema.safeParse(result);
      if (parsedResult.error) {
        console.error(parsedResult.error);
        return c.json(null, { status: 500 });
      }
      return c.json(parsedResult.data, { status: 200 });
    } catch (e) {
      console.error(`Failed to fetch movie details for id ${id}:`, e);
      return c.json({ error: "Failed to fetch movie details" }, 500);
    }
  })
  .post(
    "/search",
    zValidator("json", z.object({ query: z.string() })),
    async (c) => {
      const { query } = c.req.valid("json");
      const params = {
        query: query.split(" ").join("+"),
        include_adult: "false",
        sort_by: "popularity.desc",
        "vote_count.gte": "200",
      };
      const url = setUrlPath("3/search/movie", params);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          return c.json({ error: "External API failure" }, 500);
        }
        const result = await response.json();
        const parsedResult = moviesListSchema.safeParse(result);
        if (parsedResult.error) {
          console.error(parsedResult.error.flatten());
          return c.json(null, { status: 500 });
        }
        const data = parsedResult.data;
        return c.json(data, { status: 200 });
      } catch (e) {
        console.error(`Search failed for query "${query}":`, e);
        return c.json({ error: "Failed to fetch movie details" }, 500);
      }
    }
  );

export default movie;
