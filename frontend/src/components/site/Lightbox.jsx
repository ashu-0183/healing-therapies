import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { getLenis } from "@/lib/scroll";
import { EASE } from "./motion";

const pad = (n) => String(n).padStart(2, "0");

const NavBtn = ({ onClick, label, children, testid }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    data-testid={testid}
    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-forest"
  >
    {children}
  </button>
);

export const Lightbox = ({ images, index, onIndex, onClose, label = "Photos" }) => {
  const open = index !== null && index !== undefined;
  const n = images.length;
  const go = (d) => onIndex((index + d + n) % n);

  useEffect(() => {
    if (!open) return undefined;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, index, n, onClose, onIndex]);

  const img = open ? images[index] : null;
  if (!open) return null;

  return createPortal(
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          data-testid="lightbox"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex flex-col bg-forest/95 text-ivory backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sage" data-testid="lightbox-counter">
              {label} · {pad(index + 1)} / {pad(n)}
            </p>
            <NavBtn onClick={onClose} label="Close" testid="lightbox-close-button">
              <X className="h-5 w-5" strokeWidth={1.5} />
            </NavBtn>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
            <motion.img
              key={img.src}
              src={img.src}
              alt={img.alt}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              drag={n > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="max-h-full max-w-full cursor-grab rounded-[12px] object-contain shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] active:cursor-grabbing"
              data-testid="lightbox-image"
            />
          </div>
          {n > 1 && (
            <div className="flex items-center gap-3 px-5 py-5 sm:px-8">
              <NavBtn onClick={() => go(-1)} label="Previous photo" testid="lightbox-prev-button">
                <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
              </NavBtn>
              <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1" data-lenis-prevent>
                {images.map((im, k) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => onIndex(k)}
                    aria-label={`Show photo ${k + 1}`}
                    className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg transition-[opacity,box-shadow] duration-300 ${k === index ? "opacity-100 ring-2 ring-sage" : "opacity-45 hover:opacity-90"}`}
                  >
                    <img src={im.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <NavBtn onClick={() => go(1)} label="Next photo" testid="lightbox-next-button">
                <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
              </NavBtn>
            </div>
          )}
        </motion.div>,
    document.body
  );
};
