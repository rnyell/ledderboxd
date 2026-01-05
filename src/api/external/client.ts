import { hc } from "hono/client";
import type { ExternalType } from "./index";

const rpc = hc<ExternalType>("/");

export const external = rpc.api.external;
