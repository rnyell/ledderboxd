import { Hono } from "hono";

const auth = new Hono()
  .basePath("/api/auth")
  .get("/test", (c) => {
    return c.text("test");
  })
  .get("/verify", async (c) => {
    return c.json(null);
  });

export type AuthType = typeof auth;

export default auth;
