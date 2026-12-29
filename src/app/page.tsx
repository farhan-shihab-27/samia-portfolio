import AboutSection from "@/components/AboutSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";
import DesignSection from "@/components/DesignSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import NakshikaSection from "@/components/NakshikaSection";
import Navbar from "@/components/Navbar";
import OrgMarquee from "@/components/OrgMarquee";
import StageSection from "@/components/StageSection";
import VenturesSection from "@/components/VenturesSection";
import WritingSection from "@/components/WritingSection";
import { portfolioData } from "@/data/portfolioData";

const LIVE_SECTIONS: readonly string[] = [
  ...portfolioData.nav.map((item) => item.href),
  portfolioData.cta.contact.href,
];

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
        <StageSection />
        <WritingSection />
        <DesignSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}