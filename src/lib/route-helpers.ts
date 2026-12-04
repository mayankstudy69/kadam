import { NextResponse } from "next/server";
import { isRequestAuthenticated, getTodayDateKey } from "@/lib/auth";
import { getStore } from "@/lib/db";

export async function requireSession(): Promise<NextResponse | null> {
  const ok = await isRequestAuthenticated();
  if (!ok) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function resolveDateParam(dateInput?: string | null): Promise<string> {
  if (dateInput && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    return dateInput;
  }
  const profile = await getStore().getProfile();
  return getTodayDateKey(profile.timezone || "Asia/Kolkata");
}

export function formatErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object") {
    const e = err as { message?: unknown; code?: unknown; hint?: unknown; details?: unknown };
    const parts = [e.message, e.code, e.details, e.hint]
      .filter((v) => typeof v === "string" && v.trim().length > 0)
      .map((v) => String(v).trim());
    if (parts.length > 0) return parts.join(" | ");
  }
  return fallback;
}
