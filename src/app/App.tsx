import { useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { SecuritySection } from "./components/SecuritySection";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  useEffect(() => {
    // Add dark class to html element
    document.documentElement.classList.add("dark");
    
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A] font-['Inter',sans-serif]">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <SecuritySection />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}