import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { AnimatePresence, MotionConfig } from "framer-motion";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { setLenis, scrollToId } from "@/lib/scroll";
import { Intro } from "@/components/site/Intro";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { EditorialMarquee } from "@/components/site/EditorialMarquee";
import { Challenges } from "@/components/site/Challenges";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Stories } from "@/components/site/Stories";
import { Profile } from "@/components/site/Profile";
import { JourneyCta } from "@/components/site/JourneyCta";
import { Booking } from "@/components/site/Booking";
import { FloatingContact } from "@/components/site/FloatingContact";
import { Footer } from "@/components/site/Footer";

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

function App() {
  useLenis();
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [intro, setIntro] = useState(!reduced);
  const [sessionType, setSessionType] = useState("");
  const [challenges, setChallenges] = useState([]);

  const endIntro = useCallback(() => setIntro(false), []);
  const toggleChallenge = useCallback(
    (c) => setChallenges((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c])),
    []
  );
  const bookSession = useCallback((type) => {
    setSessionType(type);
    scrollToId("booking");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="App grain bg-ivory text-forest">
        <AnimatePresence>{intro && <Intro onDone={endIntro} />}</AnimatePresence>
        <Header visible={!intro} />
        <main>
          <Hero ready={!intro} />
          <EditorialMarquee />
          <Challenges selected={challenges} onToggle={toggleChallenge} />
          <About />
          <Services onBook={bookSession} />
          <Process />
          <WhyChoose />
          <Stories />
          <Profile />
          <JourneyCta />
          <Booking sessionType={sessionType} setSessionType={setSessionType} challenges={challenges} onToggleChallenge={toggleChallenge} />
        </main>
        <Footer />
        <FloatingContact visible={!intro} />
        <Toaster position="bottom-left" />
      </div>
    </MotionConfig>
  );
}

export default App;
