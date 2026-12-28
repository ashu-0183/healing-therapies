import { ArrowUp } from "lucide-react";
import { NAV, SERVICES, CONTACT, LOGO_PNG } from "@/content/site";
import { scrollToId } from "@/lib/scroll";

const Col = ({ title, children }) => (
  <div>
    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage">{title}</p>
    <ul className="mt-5 space-y-3 font-sans text-sm text-ivory/85">{children}</ul>
  </div>
);

export const Footer = () => (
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
                <button data-testid={`footer-link-${n.id}`} onClick={() => scrollToId(n.id)} className="transition-colors hover:text-sage">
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
            <li>Phone: {CONTACT.phoneNumber || "[PLACEHOLDER]"}</li>
            <li>Email: {CONTACT.email || "[PLACEHOLDER]"}</li>
            <li>Hours: {CONTACT.hours || "[PLACEHOLDER]"}</li>
            <li>Online &amp; In-Person Consultations</li>
          </Col>
        </div>
      </div>
    </div>
    <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap pb-6 text-center font-serif text-[13vw] font-light leading-[0.9] tracking-[-0.04em] text-[#1D3C39]">
      Healing Therapies
    </p>
    <div className="border-t border-ivory/10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 font-sans text-xs text-ivory/70 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>© {new Date().getFullYear()} Healing Therapies · healingtherapy.in</p>
        <button data-testid="footer-back-to-top" onClick={() => scrollToId("top")} className="flex items-center gap-2 self-start uppercase tracking-[0.2em] transition-colors hover:text-sage sm:self-auto">
          Back to top <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  </footer>
);
