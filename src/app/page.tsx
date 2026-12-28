import { AboutBento } from "@/components/AboutBento";
import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { Timeline } from "@/components/Timeline";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <AboutBento />
        <Projects />
        <Timeline />
        <SkillsMatrix />
      </main>
      <ContactFooter />
    </div>
  );
}
