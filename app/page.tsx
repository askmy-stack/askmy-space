import Hero from "@/components/hero/Hero";
import CapabilitiesStrip from "@/components/capabilities/CapabilitiesStrip";
import ConnectGrid from "@/components/contact/ConnectGrid";
import SelectedWork from "@/components/work/SelectedWork";
import SkillsSection from "@/components/skills/SkillsSection";
import About from "@/components/about/About";
import Experience from "@/components/experience/Experience";
import Contact from "@/components/contact/Contact";
import ReportIssue from "@/components/report/ReportIssue";

export default function HomePage() {
  return (
    <div className="relative z-10">
      <Hero />
      <CapabilitiesStrip />
      <ConnectGrid />
      <SelectedWork />
      <SkillsSection />
      <About />
      <Experience />
      <Contact />
      <ReportIssue />
    </div>
  );
}
