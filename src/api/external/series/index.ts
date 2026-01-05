import { Hono } from "hono";
import { setUrlPath } from "../utils";

const series = new Hono()
  .get("/trending", async (c) => {
    const params = {
      page: "1",
      include_adult: "false",
      include_video: "false",
      sort_by: "popularity.desc",
      "vote_count.gte": "200",
      include_null_first_air_dates: "false",
      without_genres: "99,10762,10763,10764,10766,10767",
    };
    // "3/discover/tv"
    const url = setUrlPath("3/trending/tv/week", params);
    const res = await fetch(url);
    const data = await res.json();
    return c.json(data);
  })
  .post("/search", async (c) => {
    const { query } = await c.req.json();
    // query?.split(" ").join("+")
    const params = { query };
    const url = setUrlPath("3/search/movie", params);
    const res = await fetch(url);
    const data = await res.json();
    return c.json(data);
  })
  .post("/details/:id", async (c) => {
    const { id } = c.req.param();
    const params = {
      append_to_response:
        "credits,videos,images,episode_groups,recommendations",
    };
    const url = setUrlPath(`3/tv/${id}`, params);
    const res = await fetch(url);
    const data = await res.json();
    return c.json(data);
  });

export default series;
