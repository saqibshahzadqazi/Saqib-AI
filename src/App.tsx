import {useCallback, useState} from "react";
import Backdrop from "./components/Backdrop";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [booted, setBooted] = useState(false);
  const handleDone = useCallback(() => setBooted(true), []);

  return (
    <>
      <Preloader onDone={handleDone} />
      <Backdrop />
      <CursorGlow />
      <ScrollProgress />

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-cyanic focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <Navbar />

      {/* Content stays mounted through the preloader so the 3D scene and fonts
          warm up behind it — it just isn't revealed until boot finishes. */}
      <main
        className="relative transition-opacity duration-700"
        style={{opacity: booted ? 1 : 0}}
        aria-hidden={!booted}
      >
        <Hero />
        <Marquee />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
