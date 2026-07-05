import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import ExperienceSection from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import { getPortfolioData } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, projects, skills, experience } = await getPortfolioData();

  return (
    <>
      <Navbar />
      <main>
        <Hero settings={settings} />
        <About settings={settings} />
        <Skills skills={skills} />
        <Projects projects={projects} settings={settings} />
        <ExperienceSection experience={experience} settings={settings} />
        <Contact settings={settings} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
