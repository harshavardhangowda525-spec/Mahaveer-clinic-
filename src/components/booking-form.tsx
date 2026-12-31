"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Check, Copy, Phone } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { clinic, telHref, whatsappHref } from "@/content/site";
import { addDays, formatDate, formatMinutes, indiaNow, slotsFor, weekdayOf } from "@/lib/time";
import { WhatsAppIcon } from "./whatsapp-icon";

type Errors = Partial<Record<"name" | "phone" | "treatment" | "date" | "time", string>>;
const never = () => () => {};
const NOT_SURE = "Not sure yet, I need advice";
const MAX_DAYS = 90;

/** Accepts 98765 43210, 098765 43210 and +91 98765 43210. */
function normalisePhone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^(?:0091|91|0)(?=[6-9]\d{9}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : null;
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}

/** Takes focus when it appears, so screen readers announce the next step. */
function HandoffTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return <h3 ref={ref} tabIndex={-1} className="display-md outline-none">One more step: press send in WhatsApp</h3>;
}

export function BookingForm({ treatments }: { treatments: { slug: string; name: string }[] }) {
  const today = useSyncExternalStore(never, () => indiaNow().iso, () => "");
  const linked = useSyncExternalStore(never, () => new URLSearchParams(window.location.search).get("treatment") ?? "", () => "");
  const linkedName = treatments.find((t) => t.slug === linked)?.name ?? "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [chosen, setChosen] = useState<string | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [request, setRequest] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const treatment = chosen ?? linkedName;

  const dateProblem = (value: string) => {
    if (!value) return "Choose a date.";
    if (value < today) return "Choose today or a later date.";
    if (value > addDays(today, MAX_DAYS)) return "Choose a date within the next three months.";
    if (weekdayOf(value) === 0) return "The clinic is closed on Sundays. Choose another day.";
    if (!slotsFor(value).flat().length) return "No times are left today. Choose another day.";
  };
  const usableDate = date && !dateProblem(date);
  const [morning, evening] = usableDate ? slotsFor(date) : [[], []];
  const clear = (key: keyof Errors) => setErrors((e) => ({ ...e, [key]: undefined }));
  const aria = (key: keyof Errors, hint = false) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : hint ? `${key}-hint` : undefined,
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const cleanPhone = normalisePhone(phone);
    const found: Errors = {
      name: name.trim().length < 2 ? "Enter the patient's name." : undefined,
      phone: cleanPhone ? undefined : "Enter a 10-digit Indian mobile number.",
      treatment: treatment ? undefined : "Choose a treatment, or say you are not sure.",
      date: dateProblem(date),
    };
    if (!found.date && !slotsFor(date).flat().includes(Number(time))) found.time = "Choose a time.";
    setErrors(found);
    const first = (["name", "phone", "treatment", "date", "time"] as const).find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    const text = [
      `Hello ${clinic.name}, I would like to request an appointment.`,
      "",
      `Name: ${name.trim()}`,
      `Phone: ${cleanPhone}`,
      `Treatment: ${treatment}`,
      `Preferred date: ${formatDate(date)}`,
      `Preferred time: ${formatMinutes(Number(time))}`,
      ...(note.trim() ? [`Message: ${note.trim()}`] : []),
      "",
      "Please confirm if this time is available.",
    ].join("\n");
    setRequest(text);
    setCopied(false);
    window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
  }

  async function copy() {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(request);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-card bg-paper p-6 shadow-card sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {request ? (
          <m.div key="handoff" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <HandoffTitle />
            <p className="mt-4 text-slate">
              Your request is written and ready in WhatsApp. It reaches the clinic only when you send it, and the appointment is booked only once the clinic replies to confirm.
            </p>
            <pre className="mt-6 whitespace-pre-wrap rounded-2xl bg-ivory p-5 font-sans text-[0.95rem] leading-relaxed">{request}</pre>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-navy" href={whatsappHref(request)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Open WhatsApp again</a>
              <button type="button" className="btn btn-line" onClick={copy}>
                {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                <span aria-live="polite">{copied ? "Copied" : "Copy request"}</span>
              </button>
            </div>
            <p className="mt-6">
              No WhatsApp? <a className="link font-semibold" href={telHref}>Call {clinic.phoneDisplay}</a>
              <span className="mx-3 text-slate" aria-hidden>/</span>
              <button type="button" className="link font-semibold" onClick={() => setRequest(null)}>Edit details</button>
            </p>
          </m.div>
        ) : (
          <m.form
            key="form" ref={form} noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2"
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
          >
            <Field id="name" label="Patient name" error={errors.name}>
              <input id="name" className="field" autoComplete="name" required maxLength={80} value={name} onChange={(e) => { setName(e.target.value); clear("name"); }} {...aria("name")} />
            </Field>
            <Field id="phone" label="Phone number" error={errors.phone}>
              <input id="phone" className="field" type="tel" inputMode="tel" autoComplete="tel" required maxLength={18} placeholder="98765 43210" value={phone} onChange={(e) => { setPhone(e.target.value); clear("phone"); }} {...aria("phone")} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="treatment" label="Preferred treatment" error={errors.treatment}>
                <select id="treatment" className="field" required value={treatment} onChange={(e) => { setChosen(e.target.value); clear("treatment"); }} {...aria("treatment")}>
                  <option value="" disabled>Choose one</option>
                  <option>{NOT_SURE}</option>
                  <option>General check-up</option>
                  {treatments.map((t) => <option key={t.slug}>{t.name}</option>)}
                </select>
              </Field>
            </div>
            <Field id="date" label="Preferred date" error={errors.date} hint="Monday to Saturday">
              <input
                id="date" className="field" type="date" required min={today || undefined} max={today ? addDays(today, MAX_DAYS) : undefined} value={date}
                onChange={(e) => { const v = e.target.value; setDate(v); setTime(""); setErrors((x) => ({ ...x, time: undefined, date: v ? dateProblem(v) : undefined })); }}
                {...aria("date", true)}
              />
            </Field>
            <Field id="time" label="Preferred time" error={errors.time} hint={usableDate ? "India time" : "Choose a date first"}>
              <select id="time" className="field" required disabled={!usableDate} value={time} onChange={(e) => { setTime(e.target.value); clear("time"); }} {...aria("time", true)}>
                <option value="" disabled>Choose one</option>
                {morning?.length > 0 && <optgroup label="Morning">{morning.map((t) => <option key={t} value={t}>{formatMinutes(t)}</option>)}</optgroup>}
                {evening?.length > 0 && <optgroup label="Evening">{evening.map((t) => <option key={t} value={t}>{formatMinutes(t)}</option>)}</optgroup>}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field id="note" label="Additional message (optional)">
                <textarea id="note" className="field min-h-28 resize-y" maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
              </Field>
            </div>
            <div className="grid gap-4 sm:col-span-2">
              <button type="submit" className="btn btn-navy w-full"><WhatsAppIcon /> Continue on WhatsApp</button>
              <p className="text-sm text-slate">
                This opens WhatsApp with your details filled in. Nothing is stored on this website. Prefer to talk?{" "}
                <a href={telHref} className="link inline-flex items-center gap-1 font-semibold text-ink"><Phone className="size-3.5" aria-hidden /> Call the clinic</a>
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
