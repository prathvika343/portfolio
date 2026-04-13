import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillsExperience from "@/components/SkillsExperience";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="ui-divider" aria-hidden="true">
          <div className="ui-divider-line" />
        </div>
        <About />
        <div className="ui-divider" aria-hidden="true">
          <div className="ui-divider-line" />
        </div>
        <SkillsExperience />
        <div className="ui-divider" aria-hidden="true">
          <div className="ui-divider-line" />
        </div>
        <Process />
        <div className="ui-divider" aria-hidden="true">
          <div className="ui-divider-line" />
        </div>
        <Projects />
        <div className="ui-divider" aria-hidden="true">
          <div className="ui-divider-line" />
        </div>
        <Education />
        <div className="ui-divider" aria-hidden="true">
          <div className="ui-divider-line" />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
