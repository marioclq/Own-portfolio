import { LangProvider } from "@/context/LangContext";
import CyberneticGridShader from "@/components/ui/cybernetic-grid-shader";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <LangProvider>
      {/* Interactive WebGL background (replaces the old particle canvas) */}
      <CyberneticGridShader />
      {/* Readability scrim so neon grid never breaks text contrast */}
      <div className="bg-scrim" aria-hidden="true" />
      <CursorGlow />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </LangProvider>
  );
}
