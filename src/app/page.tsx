import AboutSection from "@/components/AboutSection";
import Hero from "@/components/Hero";
import NakshikaSection from "@/components/NakshikaSection";
import Navbar from "@/components/Navbar";
import OrgMarquee from "@/components/OrgMarquee";
import VenturesSection from "@/components/VenturesSection";

// Add each section id here once built
const LIVE_SECTIONS: readonly string[] = ["#about", "#nakshika"];

export default function Home() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-midnight font-sans text-ink">
      <Navbar liveSections={LIVE_SECTIONS} />
      <main>
        <Hero liveSections={LIVE_SECTIONS} />
        <OrgMarquee />
        <AboutSection />
        <NakshikaSection />
        <VenturesSection />
      </main>
    </div>
  );
}