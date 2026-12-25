import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

function isAuthorized(request: Request): boolean {
  const adminPassword = process.env.ADMIN_DASHBOARD_PASSWORD;
  if (!adminPassword) return false;
  return request.headers.get("x-admin-password") === adminPassword;
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = getSupabaseAdmin();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase admin client unavailable." }, { status: 503 });
  }

  const body = await request.json();
  const { id, approved } = body as { id?: string; approved?: boolean };
  if (!id || typeof approved !== "boolean") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { error } = await adminClient
    .from("wedding_guestbook")
    .update({ approved })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: "Failed to update guestbook entry." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = getSupabaseAdmin();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase admin client unavailable." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }

  const { error } = await adminClient.from("wedding_guestbook").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: "Failed to delete guestbook entry." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
