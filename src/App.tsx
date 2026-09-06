import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollProgress from "./components/ScrollProgress";
import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <div className="relative mx-2 my-2 overflow-hidden rounded-[24px] bg-bg text-ink sm:mx-3 sm:my-3 sm:rounded-[32px] md:mx-4 md:my-4 md:rounded-[40px]">
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
