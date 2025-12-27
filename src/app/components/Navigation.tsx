import { useState, useEffect } from "react";
import { Menu, X, Code } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0F172A]/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 text-[#38BDF8] hover:text-[#38BDF8]/80 transition-colors"
          >
            <Code className="w-6 h-6" />
            <span className="font-bold text-lg">DevPortfolio</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-[#E5E7EB] hover:text-[#38BDF8] transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-[#E5E7EB] hover:text-[#38BDF8] transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-[#E5E7EB] hover:text-[#38BDF8] transition-colors"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-[#E5E7EB] hover:text-[#38BDF8] transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 bg-[#38BDF8] text-white rounded-lg hover:bg-[#38BDF8]/90 transition-all hover:shadow-lg hover:shadow-[#38BDF8]/20"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#E5E7EB] hover:text-[#38BDF8] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-6 space-y-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-[#E5E7EB] hover:text-[#38BDF8] transition-colors py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-[#E5E7EB] hover:text-[#38BDF8] transition-colors py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="block w-full text-left text-[#E5E7EB] hover:text-[#38BDF8] transition-colors py-2"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="block w-full text-left text-[#E5E7EB] hover:text-[#38BDF8] transition-colors py-2"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full px-6 py-2 bg-[#38BDF8] text-white rounded-lg hover:bg-[#38BDF8]/90 transition-all"
            >
              Hire Me
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
