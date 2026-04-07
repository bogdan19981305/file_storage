import type { AuthError } from "@supabase/supabase-js";

/**
 * Turns Supabase Auth errors into short, user-facing copy (English).
 */
export function formatAuthError(error: AuthError): string {
  const raw = error.message?.trim() || "Something went wrong.";
  const lower = raw.toLowerCase();

  if (lower.includes("already registered") || lower.includes("already been registered")) {
    return "An account with this email already exists. Try signing in instead.";
  }
  if (lower.includes("invalid email")) {
    return "Please enter a valid email address.";
  }
  if (
    lower.includes("invalid login") ||
    lower.includes("invalid credentials") ||
    lower.includes("wrong password")
  ) {
    return "Wrong email or password. Try again or use “Forgot password?”.";
  }
  if (lower.includes("email not confirmed") || lower.includes("not confirmed")) {
    return "Confirm your email first. Check your inbox for the link we sent.";
  }
  if (lower.includes("password") && (lower.includes("least") || lower.includes("short"))) {
    return "Password does not meet the minimum requirements.";
  }
  if (lower.includes("rate limit") || error.status === 429) {
    return "Too many attempts. Please wait a moment and try again.";
  }
  if (lower.includes("network") || error.status === 0) {
    return "Network error. Check your connection and try again.";
  }

  return raw;
}
