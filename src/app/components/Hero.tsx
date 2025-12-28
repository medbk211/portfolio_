import { motion } from "motion/react";
import { ArrowRight, Download, Code2, Sparkles } from "lucide-react";

export function Hero() {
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
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#A855F7]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-[#38BDF8]" />
              <span className="text-[#38BDF8]">Available for work</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-foreground">Salut, je suis </span>
              <span className="text-[#38BDF8]">Mohamed Briki</span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-foreground mb-6">
              Développeur <span className="text-[#A855F7]">Full Stack</span> orienté performance et qualité logicielle
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Je développe des applications web modernes, fiables et bien structurées, pensées pour résoudre de vrais problèmes.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="group px-8 py-4 bg-[#38BDF8] text-white rounded-lg hover:bg-[#38BDF8]/90 transition-all hover:shadow-lg hover:shadow-[#38BDF8]/30 flex items-center gap-2"
              >
                Voir mes projets
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="../../../public/cv.pdf"
                className="px-8 py-4 bg-transparent border-2 border-[#38BDF8] text-[#38BDF8] rounded-lg hover:bg-[#38BDF8]/10 transition-all flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Télécharger CV
              </a>
            </div>
          </motion.div>

          {/* Right Content - Code Block Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="bg-card rounded-lg shadow-2xl overflow-hidden border border-[#38BDF8]/20">
              {/* Window Controls */}
              <div className="bg-background px-4 py-3 flex items-center gap-2 border-b border-[#38BDF8]/20">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-muted-foreground text-sm ml-4">App.tsx</span>
              </div>

              {/* Code Content */}
              <div className="p-6 font-mono text-sm">
                <div className="space-y-2">
                  <div>
                    <span className="text-[#A855F7]">const</span>{" "}
                    <span className="text-[#38BDF8]">developer</span>{" "}
                    <span className="text-[#E5E7EB]">= () =&gt; {"{"}</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-[#A855F7]">const</span>{" "}
                    <span className="text-[#38BDF8]">skills</span>{" "}
                    <span className="text-[#E5E7EB]">= [</span>
                  </div>
                  <div className="ml-8 text-[#86E1A6]">
                    'React', 'Node.js', 'TypeScript', 'TailwindCSS'
                  </div>
                  <div className="ml-4 text-[#E5E7EB]">];</div>
                  <div className="ml-4 mt-4">
                    <span className="text-[#A855F7]">return</span>{" "}
                    <span className="text-[#E5E7EB]">(</span>
                  </div>
                  <div className="ml-8 text-[#86E1A6]">
                    &lt;div className="passionate-coder"&gt;
                  </div>
                  <div className="ml-12">
                    <span className="text-[#E5E7EB]">{"{"}</span>
                    <span className="text-[#38BDF8]">skills</span>
                    <span className="text-[#E5E7EB]">.map(skill =&gt; (</span>
                  </div>
                  <div className="ml-16 text-[#86E1A6]">
                    &lt;Skill key={"{"}skill{"}"} /&gt;
                  </div>
                  <div className="ml-12 text-[#E5E7EB]">)){"}"}</div>
                  <div className="ml-8 text-[#86E1A6]">&lt;/div&gt;</div>
                  <div className="ml-4 text-[#E5E7EB]">);</div>
                  <div className="text-[#E5E7EB]">{"}"};</div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-[#38BDF8] p-4 rounded-lg shadow-xl"
            >
              <Code2 className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
