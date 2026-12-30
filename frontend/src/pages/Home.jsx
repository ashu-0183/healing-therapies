import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { scrollToId } from "@/lib/scroll";
import { Hero } from "@/components/site/Hero";
import { EditorialMarquee } from "@/components/site/EditorialMarquee";
import { Challenges } from "@/components/site/Challenges";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Gallery } from "@/components/site/Gallery";
import { Stories } from "@/components/site/Stories";
import { Profile } from "@/components/site/Profile";
import { JourneyCta } from "@/components/site/JourneyCta";
import { Booking } from "@/components/site/Booking";

export default function Home({ ready }) {
  const location = useLocation();
  const [sessionType, setSessionType] = useState("");
  const [challenges, setChallenges] = useState([]);

  const toggleChallenge = useCallback(
    (c) => setChallenges((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c])),
    []
  );
  const bookSession = useCallback((type) => {
    setSessionType(type);
    scrollToId("booking");
  }, []);

  useEffect(() => {
    const id = location.state?.scrollTo;
    if (!id) return undefined;
    const t = setTimeout(() => scrollToId(id, true), 300);
    return () => clearTimeout(t);
  }, [location.state]);

  return (
    <main>
      <Hero ready={ready} />
      <EditorialMarquee />
      <Challenges selected={challenges} onToggle={toggleChallenge} />
      <About />
      <Services onBook={bookSession} />
      <Process />
      <WhyChoose />
      <Gallery />
      <Stories />
      <Profile />
      <JourneyCta />
      <Booking sessionType={sessionType} setSessionType={setSessionType} challenges={challenges} onToggleChallenge={toggleChallenge} />
    </main>
  );
}
