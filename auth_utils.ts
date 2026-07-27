import { createHmac, timingSafeEqual, pbkdf2Sync, randomBytes } from "node:crypto";
import { Buffer } from "node:buffer";

// Placeholder for environment variable or persistent storage for the secret
// In a real Supabase Edge Function, this would likely come from Deno.env.get("MAP_AUTH_SECRET")
// or a secure configuration store.
const SECRET = Deno.env.get("MAP_AUTH_SECRET") || "super-secret-dev-key"; // TODO: Replace with a strong, persistent secret

export function hashPassword(password: string, salt: string = randomBytes(16).toString("hex")) {
  const hash = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return { hash, salt };
}

export function verifyPassword(password: string, salt: string, hash: string) {
  const check = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return timingSafeEqual(Buffer.from(check), Buffer.from(hash));
}

function base64url(input: string): string {
  return Buffer.from(input).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function createToken(payload: any, expiresInSeconds: number = 60 * 60 * 12): string {
  const body = { ...payload, exp: Date.now() + expiresInSeconds * 1000 };
  const bodyStr = base64url(JSON.stringify(body));
  const sig = createHmac("sha256", SECRET).update(bodyStr).digest("hex");
  return `${bodyStr}.${sig}`;
}

export function verifyToken(token: string | null): any | null {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [bodyStr, sig] = token.split(".");
  const expectedSig = createHmac("sha256", SECRET).update(bodyStr).digest("hex");

  const sigBuf = Buffer.from(sig || "", "hex");
  const expectedBuf = Buffer.from(expectedSig, "hex");

  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const body = JSON.parse(Buffer.from(bodyStr.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString());
    if (Date.now() > body.exp) return null;
    return body;
  } catch (e) {
    return null;
  }
}
