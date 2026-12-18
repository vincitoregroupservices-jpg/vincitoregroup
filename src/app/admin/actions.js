"use server";
import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

// Simple in-memory throttle: 5 failed attempts per email+IP per 15 minutes.
// (Per server instance — for multi-instance deployments put a shared store
// such as Upstash Redis behind the same interface.)
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map();

function throttleKey(email, ip) {
  return `${email}|${ip}`;
}

function isLocked(key) {
  const entry = attempts.get(key);
  if (!entry) return false;
  if (Date.now() - entry.first > WINDOW_MS) {
    attempts.delete(key);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(key) {
  const entry = attempts.get(key);
  if (!entry || Date.now() - entry.first > WINDOW_MS) {
    attempts.set(key, { count: 1, first: Date.now() });
  } else {
    entry.count += 1;
  }
}

export async function loginAction(_prevState, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  const key = throttleKey(email, ip);

  if (isLocked(key)) {
    return { error: "Too many failed attempts. Try again in 15 minutes." };
  }

  try {
    await signIn("credentials", { email, password, redirectTo: "/admin" });
  } catch (err) {
    if (err instanceof AuthError) {
      recordFailure(key);
      return { error: "Invalid email or password." };
    }
    throw err; // the success redirect is thrown as an error — let it through
  }
  attempts.delete(key);
  return {};
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}
