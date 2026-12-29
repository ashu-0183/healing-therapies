let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export const getLenis = () => lenis;

export const scrollToId = (id, immediate = false) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(el, { offset: -72, duration: 1.6, immediate });
  } else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
};

export const scrollToTop = (immediate = false) => {
  if (lenis) lenis.scrollTo(0, { duration: 1.4, immediate });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
};
