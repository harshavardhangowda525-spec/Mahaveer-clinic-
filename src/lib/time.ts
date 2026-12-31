import { hours, SLOT_MINUTES } from "@/content/site";

export function indiaNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata", hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    }).formatToParts(date).map((p) => [p.type, p.value]),
  );
  const iso = `${parts.year}-${parts.month}-${parts.day}`;
  return { iso, day: weekdayOf(iso), minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export const weekdayOf = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();

export function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatMinutes(m: number) {
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h % 12 || 12}${mm ? `:${String(mm).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

/** Start times a patient can ask for on a given date, skipping any already past. */
export function slotsFor(iso: string, now = indiaNow()) {
  return hours[weekdayOf(iso)]
    .map((range) => {
      const out: number[] = [];
      for (let m: number = range.open; m + SLOT_MINUTES <= range.close; m += SLOT_MINUTES)
        if (iso !== now.iso || m > now.minutes) out.push(m);
      return out;
    });
}

export function openStatus(now = indiaNow()): { open: boolean; text: string } {
  const today = hours[now.day];
  const current = today.find((r) => now.minutes >= r.open && now.minutes < r.close);
  if (current) return { open: true, text: `Open now, until ${formatMinutes(current.close)}` };
  const later = today.find((r) => r.open > now.minutes);
  if (later) return { open: false, text: `Closed now, opens at ${formatMinutes(later.open)}` };
  for (let i = 1; i <= 7; i++) {
    const d = (now.day + i) % 7;
    if (hours[d].length) {
      const name = i === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d];
      return { open: false, text: `Closed now, opens ${name} at ${formatMinutes(hours[d][0].open)}` };
    }
  }
  return { open: false, text: "Closed now" };
}
