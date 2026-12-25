import { NextResponse } from "next/server";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ entries: [], setupRequired: true });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ entries: [], setupRequired: true });
  }

  const { data, error } = await supabase
    .from("wedding_guestbook")
    .select("id, guest_name, wishes, message, created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ error: "Failed to load guestbook." }, { status: 500 });
  }

  return NextResponse.json({ entries: data ?? [] });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured yet.", setupRequired: true },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const guestName = typeof body.guest_name === "string" ? body.guest_name.trim() : "";
  const wishes = typeof body.wishes === "string" ? body.wishes.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (guestName.length < 2 || wishes.length < 2 || message.length < 2) {
    return NextResponse.json(
      { error: "Please fill in your name, wishes, and message." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database client unavailable." }, { status: 503 });
  }

  const { error } = await supabase.from("wedding_guestbook").insert([
    {
      guest_name: guestName.slice(0, 100),
      wishes: wishes.slice(0, 120),
      message: message.slice(0, 500),
      approved: false,
    },
  ]);

  if (error) {
    return NextResponse.json(
      { error: "Unable to submit your blessing right now." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
