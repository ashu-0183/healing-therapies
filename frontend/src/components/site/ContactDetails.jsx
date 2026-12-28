import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CONTACT } from "@/content/site";
import { WhatsAppIcon } from "./Brand";
import { Reveal } from "./motion";

const ROWS = [
  { k: "Address", v: CONTACT.address, Icon: MapPin, hint: "online & in-person consultations offered" },
  { k: "Phone", v: CONTACT.phoneNumber, Icon: Phone },
  { k: "WhatsApp", v: CONTACT.whatsappNumber, Icon: WhatsAppIcon },
  { k: "Email", v: CONTACT.email, Icon: Mail },
  { k: "Hours", v: CONTACT.hours, Icon: Clock },
];

const MapSlot = () =>
  CONTACT.mapEmbedUrl ? (
    <iframe title="Healing Therapies location" src={CONTACT.mapEmbedUrl} className="h-full w-full border-0" loading="lazy" />
  ) : (
    <div className="relative flex h-full items-center justify-center">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M-20 ${30 + i * 28} C 80 ${10 + i * 28}, 160 ${60 + i * 28}, 240 ${30 + i * 28} S 380 ${10 + i * 28}, 420 ${40 + i * 28}`} fill="none" stroke="#1F4E4A" strokeOpacity="0.18" />
        ))}
      </svg>
      <div className="relative flex flex-col items-center text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-ivory">
          <MapPin className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-teal">Map — [PLACEHOLDER]</p>
      </div>
    </div>
  );

export const ContactDetails = () => (
  <Reveal delay={0.2} className="mt-12">
    <dl data-testid="contact-details" className="border-t border-forest/15">
      {ROWS.map(({ k, v, Icon, hint }) => (
        <div key={k} className="flex items-start gap-4 border-b border-forest/15 py-4">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={1.5} />
          <dt className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-teal">{k}</dt>
          <dd className={`font-sans text-sm ${v ? "text-forest" : "text-muted-ink"}`}>
            {v || "[PLACEHOLDER]"}
            {!v && hint && <span className="block text-xs">{hint}</span>}
          </dd>
        </div>
      ))}
    </dl>
    <div data-testid="map-placeholder" className="mt-8 h-52 overflow-hidden rounded-[24px] bg-stone">
      <MapSlot />
    </div>
  </Reveal>
);
