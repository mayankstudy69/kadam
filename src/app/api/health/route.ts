import { NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { formatErrorMessage } from "@/lib/route-helpers";

export async function GET() {
  const config = {
    hasSupabaseUrl: Boolean(process.env.SUPABASE_URL?.trim()),
    hasSupabaseServiceKey: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
    hasAppPasscode: Boolean(process.env.APP_PASSCODE?.trim()),
    hasSessionSecret: Boolean(process.env.SESSION_SECRET?.trim()),
    hasSyncToken: Boolean(process.env.STEPS_SYNC_TOKEN?.trim()),
    hasCronSecret: Boolean(process.env.CRON_SECRET?.trim()),
    hasVapid: Boolean(
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() && process.env.VAPID_PRIVATE_KEY?.trim()
    ),
    hasLlmKey: Boolean(process.env.LLM_API_KEY?.trim()),
  };

  try {
    const profile = await getStore().getProfile();
    return NextResponse.json({
      ok: true,
      dbConnected: true,
      onboarded: profile.onboarded,
      config,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        dbConnected: false,
        error: formatErrorMessage(err, "Database connection failed"),
        config,
      },
      { status: 500 }
    );
  }
}
