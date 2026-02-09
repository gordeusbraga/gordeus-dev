import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import BackgroundLines from "@/components/ui/BackgroundLines";

export default function Home() {
  return (
    <main className="bg-dark min-h-screen relative selection:bg-neon selection:text-black">

      <BackgroundLines />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Contact />
      </div>

    </main>
  );
}