import "server-only";

import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET!;

const key = new TextEncoder().encode(JWT_SECRET);

const sessionDuration = 7 * 24 * 3600 * 1000;

const cookieConfig = {
  path: "/",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  expires: new Date(Date.now() + sessionDuration),
};

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(cookieConfig.expires)
    .sign(key);
}

export async function decrypt(session: string | undefined = "") {
  try {
    const { payload } = await jwtVerify(session, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (e) {
    console.log("Failed to verify session;", e);
  }
}
