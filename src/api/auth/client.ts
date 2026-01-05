import { hc } from "hono/client";
import type { AuthType } from "./index";

const rpc = hc<AuthType>("/");

export const auth = rpc.api.auth;
