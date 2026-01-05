import { Hono } from "hono";

import movie from "./movie";
import series from "./series";

const external = new Hono()
  .basePath("/api/external")
  .route("/movie", movie)
  .route("/tv", series);

export type ExternalType = typeof external;

export default external;
