import { Header } from "@/components/Header";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PageBackdrop } from "@/components/PageBackdrop";
import { SectionDivider } from "@/components/SectionDivider";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <PageBackdrop />
      <ScrollProgress />
      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <Hero />
        <SectionDivider tone="metric" align="left" />
        <Experience />
        <SectionDivider tone="accent" align="right" />
        <Projects />
        <SectionDivider tone="metric" align="center" />
        <Skills />
        <SectionDivider tone="accent" align="left" />
        <Education />
        <SectionDivider tone="metric" align="right" />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </div>
  );
}
