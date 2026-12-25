export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatGoogleCalendarUrl(params: {
  title: string;
  startISO: string;
  endISO: string;
  location: string;
  details: string;
}): string {
  const formatUTC = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", params.title);
  url.searchParams.set("dates", `${formatUTC(params.startISO)}/${formatUTC(params.endISO)}`);
  url.searchParams.set("location", params.location);
  url.searchParams.set("details", params.details);
  return url.toString();
}
