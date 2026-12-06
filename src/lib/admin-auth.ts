import "server-only";
import { createHash } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "gridx_admin";
const SALT = "gridx-admin-session-v1"; // fixed, non-secret — just keeps the cookie from being the raw password hash

function expectedToken() {
  const password = process.env.ADMIN_DASHBOARD_PASSWORD;
  if (!password) return null;
  return createHash("sha256").update(SALT + password).digest("hex");
}

export function checkPassword(candidate: string): boolean {
  const expected = expectedToken();
  return Boolean(expected && candidate === process.env.ADMIN_DASHBOARD_PASSWORD);
}

export async function setAdminSession() {
  const token = expectedToken();
  if (!token) return;
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14, // 2 weeks
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isAdminAuthed(): Promise<boolean> {
  const expected = expectedToken();
  if (!expected) return false;
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === expected;
}
