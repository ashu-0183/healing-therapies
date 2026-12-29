import { Link } from "react-router-dom";
import { ArrowUp, Phone, MapPin, Clock } from "lucide-react";
import { NAV, SERVICES, CONTACT, LOGO_PNG, DISCLAIMER } from "@/content/site";
import { scrollToTop } from "@/lib/scroll";
import { useGoTo } from "@/lib/nav";

const Col = ({ title, children }) => (
  <div>
    <p className="font-mono text-xs uppercase tracking-[0.22em] text-sage">{title}</p>
    <ul className="mt-5 space-y-3 font-sans text-sm text-ivory/85">{children}</ul>
  </div>
);

const LEGAL_LINKS = [
  { to: "/privacy-policy", label: "Privacy Policy", id: "privacy" },
  { to: "/terms-and-conditions", label: "Terms & Conditions", id: "terms" },
];

export const Footer = () => {
  const goTo = useGoTo();
  return (
  <footer data-testid="main-footer" className="relative overflow-hidden bg-forest pt-20 text-ivory">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="h-28 w-28 overflow-hidden rounded-2xl ring-1 ring-ivory/10">
            <img src={LOGO_PNG} alt="Healing Therapies logo" className="h-full w-full scale-[1.7] object-cover" data-testid="footer-logo" />
          </div>
          <p className="mt-6 max-w-xs font-serif text-2xl italic leading-snug text-ivory">
            Transform Your Mind. Restore Your Balance. Rediscover Yourself.
          </p>
        </div>
        <div className="lg:col-span-2">
          <Col title="Explore">
            {NAV.map((n) => (
              <li key={n.id}>
                <button data-testid={`footer-link-${n.id}`} onClick={() => goTo(n.id)} className="transition-colors hover:text-sage">
                  {n.label}
                </button>
              </li>
            ))}
          </Col>
        </div>
        <div className="lg:col-span-3">
          <Col title="Therapies">
            {SERVICES.map((s) => (
              <li key={s.id}>{s.title}</li>
            ))}
          </Col>
        </div>
        <div className="lg:col-span-3">
          <Col title="Contact">
            <li>
              <a href={`tel:${CONTACT.phoneTel}`} data-testid="footer-phone-link" className="flex items-start gap-3 transition-colors hover:text-sage">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" strokeWidth={1.5} /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="footer-address-link" className="flex items-start gap-3 transition-colors hover:text-sage">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" strokeWidth={1.5} /> {CONTACT.address}
              </a>
            </li>
            <li className="flex items-start gap-3" data-testid="footer-hours">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" strokeWidth={1.5} /> {CONTACT.hours}
            </li>
            <li className="pl-7">In-Person &amp; Online Consultations</li>
          </Col>
        </div>
      </div>
      <div data-testid="footer-disclaimer" className="mt-16 rounded-[24px] border border-ivory/15 p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-sage">Disclaimer</p>
        <p className="mt-3 max-w-4xl font-sans text-sm leading-relaxed text-ivory/85">{DISCLAIMER}</p>
      </div>
    </div>
    <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap pb-6 text-center font-serif text-[13vw] font-light leading-[0.9] tracking-[-0.04em] text-[#1D3C39]">
      Healing Therapies
    </p>
    <div className="border-t border-ivory/10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 font-sans text-xs text-ivory/70 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p>© {new Date().getFullYear()} Healing Therapies · healingtherapy.in</p>
          <nav className="flex gap-5">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.id} to={l.to} data-testid={`footer-${l.id}-link`} className="underline-offset-4 transition-colors hover:text-sage hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <button data-testid="footer-back-to-top" onClick={() => scrollToTop()} className="flex items-center gap-2 self-start uppercase tracking-[0.2em] transition-colors hover:text-sage sm:self-auto">
          Back to top <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  </footer>
  );
};
