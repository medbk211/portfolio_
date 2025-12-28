import { motion } from "motion/react";
import { Code, Lightbulb, Target, TrendingUp } from "lucide-react";

export function About() {
  const stats = [
    { value: "10+", label: "Projets complétés" },
    { value: "Full Stack", label: "Stack maîtrisée" },
    { value: "100%", label: "Engagement" },
  ];

  const highlights = [
    {
      icon: Code,
      title: "Code de qualité",
      description: "Structure propre, maintenable et documentée",
    },
    {
      icon: Lightbulb,
      title: "Résolution de problèmes",
      description: "Approche analytique et solutions créatives",
    },
    {
      icon: Target,
      title: "Orienté résultats",
      description: "Focus sur l'impact et la valeur métier",
    },
    {
      icon: TrendingUp,
      title: "Apprentissage continu",
      description: "Veille technologique et amélioration constante",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#38BDF8]/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#38BDF8]/10 rounded-full mb-4">
            <span className="text-[#38BDF8]">À propos</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Qui je suis & Ce que je fais
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Étudiant en informatique spécialisé en développement web. Curieux, rigoureux et orienté solution, 
              j'aime transformer des besoins métiers en applications performantes et maintenables.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Je travaille aussi bien sur le frontend que le backend avec une attention particulière 
              à la structure et à la qualité du code.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Passionné par les nouvelles technologies et toujours à la recherche de défis qui 
              me permettent d'apprendre et de grandir en tant que développeur.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-[#38BDF8] mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 transition-all group"
              >
                <div className="bg-[#38BDF8]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#38BDF8]/20 transition-all">
                  <highlight.icon className="w-6 h-6 text-[#38BDF8]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#1E293B] p-8 rounded-lg border border-[#38BDF8]/20"
        >
          <h3 className="text-2xl font-bold text-[#E5E7EB] mb-8">Formation & Parcours</h3>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#38BDF8]/20 border-2 border-[#38BDF8] flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-[#38BDF8]"></div>
                </div>
                <div className="w-0.5 h-full bg-[#38BDF8]/20 mt-2"></div>
              </div>
              <div className="pb-8">
                <div className="text-[#38BDF8] mb-1">2023 – 2025</div>
                <h4 className="text-xl font-semibold text-[#E5E7EB] mb-2">
                  Licence DSI (Développement des Systèmes d'Information)
                </h4>
                <p className="text-[#E5E7EB]/70">
                  Formation spécialisée en développement web, bases de données et architecture logicielle
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#A855F7]/20 border-2 border-[#A855F7] flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-[#A855F7]"></div>
                </div>
              </div>
              <div>
                <div className="text-[#A855F7] mb-1">Projets & Stages</div>
                <h4 className="text-xl font-semibold text-[#E5E7EB] mb-2">
                  Expérience pratique
                </h4>
                <p className="text-[#E5E7EB]/70">
                  Réalisation de projets académiques et stages en entreprise pour développer mes compétences techniques
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
