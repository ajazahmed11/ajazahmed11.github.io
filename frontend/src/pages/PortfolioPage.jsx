import StatusBar from "../components/StatusBar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import AboutSection from "./sections/AboutSection";
import WorkSection from "./sections/WorkSection";
import SkillsSection from "./sections/SkillsSection";
import ContactSection from "./sections/ContactSection";

export default function PortfolioPage() {
  return (
    <>
      <StatusBar />
      <Hero />
      <AboutSection />
      <WorkSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
