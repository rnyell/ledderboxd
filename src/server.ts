import { serve } from "bun";

import index from "./index.html";

import auth from "./api/auth";
import external from "./api/external";

const server = serve({
  routes: {
    "/*": index,
    "/api/auth/*": auth.fetch,
    "/api/external/*": external.fetch,
  },
  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`Server running at ${server.url}`);
