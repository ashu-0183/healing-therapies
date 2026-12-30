import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV } from "@/content/site";
import { getLenis } from "@/lib/scroll";
import { useGoTo } from "@/lib/nav";
import { LogoMark, Wordmark } from "./Brand";
import { EASE } from "./motion";

const MobileMenu = ({ onNav, onClose }) => (
  <motion.div
    data-testid="mobile-menu"
    className="fixed inset-0 z-[60] flex flex-col bg-forest px-6 pb-10 pt-6 text-ivory"
    initial={{ clipPath: "circle(0% at 92% 4%)" }}
    animate={{ clipPath: "circle(150% at 92% 4%)" }}
    exit={{ clipPath: "circle(0% at 92% 4%)" }}
    transition={{ duration: 0.8, ease: EASE }}
  >
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-3">
        <LogoMark ring="#1F4E4A" letter="#F2EFEA" />
        <Wordmark tone="dark" />
      </span>
      <button
        data-testid="mobile-menu-close-button"
        onClick={onClose}
        aria-label="Close menu"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25"
      >
        <X className="h-5 w-5" strokeWidth={1.5} />
      </button>
    </div>
    <nav className="mt-14 flex flex-col">
      {NAV.map((n, i) => (
        <motion.button
          key={n.id}
          data-testid={`mobile-nav-${n.id}`}
          onClick={() => onNav(n.id)}
          className="flex items-baseline justify-between border-b border-ivory/10 py-4 text-left font-serif text-4xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.05 }}
        >
          {n.label}
          <span className="font-mono text-xs text-sage">0{i + 1}</span>
        </motion.button>
      ))}
    </nav>
    <p className="mt-auto font-serif text-xl italic text-sage">
      Transform Your Mind. Restore Your Balance. Rediscover Yourself.
    </p>
  </motion.div>
);

export const Header = ({ visible }) => {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const goTo = useGoTo();
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(v > 40);
    setHidden(v > 500 && v > prev);
  });

  useEffect(() => {
    const l = getLenis();
    if (!l) return undefined;
    if (open) l.stop();
    else l.start();
    return undefined;
  }, [open]);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => goTo(id), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        data-testid="main-navbar"
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid ? "bg-ivory/80 shadow-[0_1px_0_rgba(23,48,46,0.08)] backdrop-blur-xl" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: visible && !hidden ? 0 : -100 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
          <button
            data-testid="navbar-logo-link"
            onClick={() => go("top")}
            className="flex items-center gap-3"
            aria-label="Healing Therapies — back to top"
          >
            <LogoMark className="h-9 w-9 lg:h-10 lg:w-10" />
            <Wordmark />
          </button>
          <nav className="hidden items-center gap-8 xl:flex">
            {NAV.map((n) => (
              <button
                key={n.id}
                data-testid={`nav-link-${n.id}`}
                onClick={() => go(n.id)}
                className="group relative font-sans text-[13px] font-medium text-forest/80 transition-colors duration-300 hover:text-forest"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-forest transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              data-testid="navbar-book-button"
              onClick={() => go("booking")}
              className="group hidden items-center gap-2 rounded-full bg-forest py-2.5 pl-5 pr-2.5 font-sans text-[12px] font-semibold tracking-[0.14em] text-ivory transition-colors duration-300 hover:bg-teal sm:flex"
            >
              BOOK A SESSION
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ivory/10 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </button>
            <button
              data-testid="mobile-menu-open-button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-ivory xl:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>{open && <MobileMenu onNav={go} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
};
