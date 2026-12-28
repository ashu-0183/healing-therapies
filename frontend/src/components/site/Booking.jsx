import { useState } from "react";
import { toast } from "sonner";
import { Send, X } from "lucide-react";
import { SESSION_TYPES } from "@/content/site";
import { buildBookingMessage, waLink } from "@/lib/whatsapp";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eyebrow, MaskTitle, Reveal } from "./motion";
import { ContactDetails } from "./ContactDetails";

const MODES = ["Online", "In-Person"];
const TIMES = ["Morning", "Afternoon", "Evening"];
const today = () => new Date().toISOString().slice(0, 10);
const fieldCls =
  "w-full border-0 border-b border-forest/25 bg-transparent px-0 py-3 font-sans text-base text-forest placeholder:text-forest/45 transition-colors focus:border-teal focus:outline-none focus:ring-0";

const Field = ({ label, error, children, className = "" }) => (
  <label className={`block ${className}`}>
    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">{label}</span>
    {children}
    {error && <span className="mt-1.5 block font-sans text-xs text-[#9B2C2C]" data-testid="booking-field-error">{error}</span>}
  </label>
);

const Chips = ({ items, onRemove }) => (
  <div data-testid="booking-challenge-chips" className="sm:col-span-2">
    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">From your check-in</span>
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((c) => (
        <button type="button" key={c} onClick={() => onRemove(c)} className="flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1.5 font-sans text-xs text-forest transition-colors hover:bg-sage">
          {c.replace("?", "")} <X className="h-3 w-3" strokeWidth={2} />
        </button>
      ))}
    </div>
  </div>
);

export const Booking = ({ sessionType, setSessionType, challenges, onToggleChallenge }) => {
  const [f, setF] = useState({ name: "", contact: "", mode: "Online", date: "", time: "", notes: "" });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (f.name.trim().length < 2) err.name = "Please share your name.";
    if (f.contact.replace(/\D/g, "").length < 10) err.contact = "Please enter a valid phone / WhatsApp number.";
    setErrors(err);
    if (Object.keys(err).length) return;
    const url = waLink(buildBookingMessage({ ...f, sessionType }, challenges));
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp", { description: "Your details are ready — just press send." });
  };

  return (
    <section id="booking" data-testid="booking-contact-section" className="bg-ivory py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <div className="lg:col-span-5">
          <Eyebrow index="08" label="Book & contact" />
          <MaskTitle lines={["Book Your", "Session"]} className="mt-6 font-serif text-[2.6rem] font-light leading-[1.02] tracking-[-0.015em] text-forest sm:text-6xl lg:text-7xl" lineClassName="[&:last-child]:italic" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md font-sans text-[15px] leading-relaxed text-ink">
              Fill in a few details and WhatsApp opens with your message ready to send to Healing Therapies. Nothing is stored on this website.
            </p>
          </Reveal>
          <ContactDetails />
        </div>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <form id="booking-form" data-testid="booking-form" onSubmit={submit} noValidate className="grid grid-cols-1 gap-x-8 gap-y-8 rounded-[32px] bg-stone p-6 sm:grid-cols-2 sm:p-10 lg:p-12">
            <Field label="Name *" error={errors.name}>
              <input data-testid="booking-name-input" value={f.name} onChange={set("name")} placeholder="Your full name" className={fieldCls} autoComplete="name" />
            </Field>
            <Field label="Contact number *" error={errors.contact}>
              <input data-testid="booking-contact-input" type="tel" value={f.contact} onChange={set("contact")} placeholder="Phone / WhatsApp" className={fieldCls} autoComplete="tel" />
            </Field>
            <Field label="Session type" className="sm:col-span-2">
              <Select value={sessionType} onValueChange={setSessionType}>
                <SelectTrigger data-testid="booking-session-type-select" className="h-auto rounded-none border-0 border-b border-forest/25 bg-transparent px-0 py-3 font-sans text-base text-forest shadow-none focus:ring-0 [&>span]:line-clamp-1">
                  <SelectValue placeholder="Choose a therapy" />
                </SelectTrigger>
                <SelectContent data-lenis-prevent className="rounded-2xl border-forest/10 bg-ivory">
                  {SESSION_TYPES.map((s) => (
                    <SelectItem key={s} value={s} className="rounded-xl py-2.5 font-sans text-sm text-forest focus:bg-stone" data-testid={`session-option-${SESSION_TYPES.indexOf(s) + 1}`}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <div className="sm:col-span-2">
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-teal">Mode</span>
              <div className="mt-3 inline-flex rounded-full bg-ivory p-1" role="radiogroup" aria-label="Session mode">
                {MODES.map((m) => (
                  <button
                    type="button"
                    key={m}
                    role="radio"
                    aria-checked={f.mode === m}
                    data-testid={`booking-mode-${m.toLowerCase()}`}
                    onClick={() => setF((p) => ({ ...p, mode: m }))}
                    className={`rounded-full px-6 py-2.5 font-sans text-sm font-medium transition-colors duration-300 ${f.mode === m ? "bg-forest text-ivory" : "text-forest hover:bg-stone"}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Preferred date">
              <input data-testid="booking-date-input" type="date" min={today()} value={f.date} onChange={set("date")} className={`${fieldCls} min-h-[50px]`} />
            </Field>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-teal">Preferred time</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {TIMES.map((t) => (
                  <button
                    type="button"
                    key={t}
                    data-testid={`booking-time-${t.toLowerCase()}`}
                    aria-pressed={f.time === t}
                    onClick={() => setF((p) => ({ ...p, time: p.time === t ? "" : t }))}
                    className={`rounded-full border px-4 py-2 font-sans text-sm transition-colors duration-300 ${f.time === t ? "border-forest bg-forest text-ivory" : "border-forest/25 text-forest hover:border-forest"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            {challenges.length > 0 && <Chips items={challenges} onRemove={onToggleChallenge} />}
            <Field label="Notes" className="sm:col-span-2">
              <textarea data-testid="booking-notes-input" rows={3} value={f.notes} onChange={set("notes")} placeholder="Anything you'd like Namrata to know before your session" className={`${fieldCls} resize-none`} />
            </Field>
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-sans text-xs text-muted-ink">Respectful, confidential and non-judgmental.</p>
              <button
                type="submit"
                data-testid="booking-submit-button"
                className="group flex items-center justify-between gap-4 self-start rounded-full bg-forest py-3 pl-7 pr-3 font-sans text-[13px] font-semibold tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-teal sm:self-auto"
              >
                SEND VIA WHATSAPP
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-forest transition-transform duration-500 group-hover:translate-x-1">
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
