import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

function isAuthorized(request: Request): boolean {
  const adminPassword = process.env.ADMIN_DASHBOARD_PASSWORD;
  if (!adminPassword) return false;
  const provided = request.headers.get("x-admin-password");
  return provided === adminPassword;
}

export async function GET(request: Request) {
  if (!process.env.ADMIN_DASHBOARD_PASSWORD) {
    return NextResponse.json(
      { error: "ADMIN_DASHBOARD_PASSWORD is not configured on the server." },
      { status: 503 }
    );
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = getSupabaseAdmin();
  if (!adminClient) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL is missing." },
      { status: 503 }
    );
  }

  const [rsvpsRes, guestbookRes] = await Promise.all([
    adminClient.from("wedding_rsvps").select("*").order("created_at", { ascending: false }),
    adminClient.from("wedding_guestbook").select("*").order("created_at", { ascending: false }),
  ]);

  if (rsvpsRes.error || guestbookRes.error) {
    return NextResponse.json({ error: "Failed to fetch admin data." }, { status: 500 });
  }

  return NextResponse.json({
    rsvps: rsvpsRes.data ?? [],
    guestbook: guestbookRes.data ?? [],
  });
}
