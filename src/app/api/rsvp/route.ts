import { NextResponse } from "next/server";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { validateRsvpInput } from "@/lib/validations";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase is not configured yet. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        setupRequired: true,
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const validation = validateRsvpInput(body);
  if (!validation.valid || !validation.sanitized) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: validation.errors },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database client unavailable." }, { status: 503 });
  }

  const { error } = await supabase.from("wedding_rsvps").insert([
    {
      guest_name: validation.sanitized.guest_name,
      phone: validation.sanitized.phone ?? null,
      email: validation.sanitized.email ?? null,
      attendance_status: validation.sanitized.attendance_status,
      guest_count: validation.sanitized.guest_count,
      events_attending: validation.sanitized.events_attending,
      dietary_preferences: validation.sanitized.dietary_preferences ?? null,
      message: validation.sanitized.message ?? null,
    },
  ]);

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        {
          error:
            "An RSVP with this email or phone number has already been submitted. Please contact the hosts if you need to update it.",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Unable to save your RSVP right now. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
