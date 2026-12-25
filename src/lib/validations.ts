export interface RsvpInput {
  guest_name: string;
  phone?: string;
  email?: string;
  attendance_status: "attending" | "not_attending";
  guest_count: number;
  events_attending: string[];
  dietary_preferences?: string;
  message?: string;
}

export function validateRsvpInput(data: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: RsvpInput;
} {
  const errors: Record<string, string> = {};
  if (!data || typeof data !== "object") {
    return { valid: false, errors: { form: "Invalid submission payload." } };
  }

  const d = data as Record<string, unknown>;
  const guestName = typeof d.guest_name === "string" ? d.guest_name.trim() : "";
  const phone = typeof d.phone === "string" ? d.phone.trim() : "";
  const email = typeof d.email === "string" ? d.email.trim() : "";
  const attendanceStatus = d.attendance_status;
  const guestCount = Number(d.guest_count ?? 1);
  const eventsAttending = Array.isArray(d.events_attending)
    ? d.events_attending.filter((e): e is string => typeof e === "string")
    : [];
  const dietaryPreferences =
    typeof d.dietary_preferences === "string" ? d.dietary_preferences.trim() : "";
  const message = typeof d.message === "string" ? d.message.trim() : "";

  if (guestName.length < 2 || guestName.length > 120) {
    errors.guest_name = "Please enter your full name (2–120 characters).";
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (attendanceStatus !== "attending" && attendanceStatus !== "not_attending") {
    errors.attendance_status = "Please select your attendance status.";
  }

  if (
    attendanceStatus === "attending" &&
    (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 15)
  ) {
    errors.guest_count = "Guest count must be between 1 and 15.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      guest_name: guestName,
      phone: phone || undefined,
      email: email || undefined,
      attendance_status: attendanceStatus as "attending" | "not_attending",
      guest_count: attendanceStatus === "attending" ? guestCount : 1,
      events_attending: attendanceStatus === "attending" ? eventsAttending : [],
      dietary_preferences: dietaryPreferences || undefined,
      message: message || undefined,
    },
  };
}

export function sanitizeGuestNameParam(raw: string | string[] | undefined): string | null {
  if (!raw || Array.isArray(raw)) return null;
  const cleaned = raw.replace(/[<>"'&]/g, "").trim();
  if (!cleaned || cleaned.length > 60) return null;
  return cleaned;
}
