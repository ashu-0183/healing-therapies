import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { CONTACT } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Brand";
import { EASE } from "./motion";

export const FloatingContact = ({ visible }) => (
  <motion.div
    className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8"
    initial={{ opacity: 0, y: 30 }}
    animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
    transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
  >
    {CONTACT.phoneNumber && (
      <a
        data-testid="floating-call-btn"
        href={`tel:${CONTACT.phoneNumber}`}
        aria-label="Call Healing Therapies"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-forest shadow-[0_12px_30px_-10px_rgba(23,48,46,0.5)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <Phone className="h-5 w-5" strokeWidth={1.5} />
      </a>
    )}
    <a
      data-testid="floating-whatsapp-btn"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a session on WhatsApp"
      className="group relative flex h-14 items-center gap-0 overflow-hidden rounded-full border-[3px] border-teal bg-forest pl-[13px] pr-[13px] text-ivory shadow-[0_16px_40px_-12px_rgba(23,48,46,0.6)] transition-[padding] duration-500 hover:pr-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-teal/40 [animation-duration:2.6s]" />
      <WhatsAppIcon className="relative h-6 w-6" />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap font-sans text-sm font-semibold transition-[max-width,margin] duration-500 group-hover:ml-3 group-hover:max-w-[160px]">
        Book on WhatsApp
      </span>
    </a>
  </motion.div>
);
