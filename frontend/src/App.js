import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { AnimatePresence, MotionConfig } from "framer-motion";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { setLenis, scrollToTop } from "@/lib/scroll";
import { Intro } from "@/components/site/Intro";
import { Header } from "@/components/site/Header";
import { FloatingContact } from "@/components/site/FloatingContact";
import { Footer } from "@/components/site/Footer";
import Home from "@/pages/Home";
import BlogPost from "@/pages/BlogPost";
import Legal from "@/pages/Legal";

const useLenis = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    setLenis(lenis);
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
};

const RouteScroll = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollToTop(true);
  }, [pathname]);
  return null;
};

function App() {
  useLenis();
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [intro, setIntro] = useState(!reduced && window.location.pathname === "/");
  const endIntro = useCallback(() => setIntro(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteScroll />
        <div className="App grain bg-ivory text-forest">
          <AnimatePresence>{intro && <Intro onDone={endIntro} />}</AnimatePresence>
          <Header visible={!intro} />
          <Routes>
            <Route path="/" element={<Home ready={!intro} />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/privacy-policy" element={<Legal doc="privacy" />} />
            <Route path="/terms-and-conditions" element={<Legal doc="terms" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
          <FloatingContact visible={!intro} />
          <Toaster position="bottom-left" />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
