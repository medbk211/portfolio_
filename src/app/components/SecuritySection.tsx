import { motion } from "motion/react";
import { Shield, Lock, CheckCircle, Code2, FileSearch, AlertTriangle } from "lucide-react";

export function SecuritySection() {
  const bestPractices = [
    {
      icon: Shield,
      title: "Validation des données",
      description: "Validation côté serveur de toutes les entrées utilisateur",
    },
    {
      icon: Lock,
      title: "Authentification sécurisée",
      description: "Gestion des rôles et permissions avec JWT/sessions",
    },
    {
      icon: AlertTriangle,
      title: "Protection contre les failles",
      description: "SQL Injection, XSS, CSRF - protection systématique",
    },
    {
      icon: Code2,
      title: "Architecture propre",
      description: "Séparation claire MVC / Clean Architecture",
    },
    {
      icon: FileSearch,
      title: "Gestion des erreurs",
      description: "Logs structurés et gestion appropriée des exceptions",
    },
    {
      icon: CheckCircle,
      title: "Tests & validation",
      description: "Tests unitaires et validation continue du code",
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "Analyse du besoin",
      description: "Compréhension approfondie du problème métier",
    },
    {
      number: "02",
      title: "Modélisation",
      description: "UML, diagrammes de base de données, architecture",
    },
    {
      number: "03",
      title: "Choix techniques",
      description: "Sélection des technologies adaptées au contexte",
    },
    {
      number: "04",
      title: "Développement sécurisé",
      description: "Code propre avec bonnes pratiques de sécurité",
    },
    {
      number: "05",
      title: "Tests & amélioration",
      description: "Validation et optimisation continue",
    },
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-[#A855F7]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Security & Quality Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-[#A855F7]/10 rounded-full mb-4">
              <span className="text-[#A855F7]">Sécurité & Qualité</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Engineering <span className="text-[#A855F7]">Mindset</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            {/* Left - Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-[#A855F7]/10 to-[#38BDF8]/10 p-8 rounded-lg border border-[#A855F7]/20">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-8 h-8 text-[#A855F7]" />
                  <h3 className="text-2xl font-bold text-foreground">Approche Sécurité-First</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La sécurité et la qualité du code font partie intégrante de ma façon de travailler. 
                  J'applique des bonnes pratiques dès la conception afin de garantir des applications robustes, 
                  maintenables et protégées contre les erreurs courantes.
                </p>
                <div className="bg-background/50 px-4 py-3 rounded-lg border-l-4 border-[#A855F7]">
                  <p className="text-[#A855F7] italic">
                    "Il ne code pas juste, il pense comme un ingénieur"
                  </p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-[#38BDF8]/20">
                <h4 className="text-xl font-semibold text-foreground mb-4">Version anglaise</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Security and code quality are core parts of my development mindset. I apply best practices 
                  from the design phase to build reliable, maintainable, and secure applications.
                </p>
              </div>
            </motion.div>

            {/* Right - Best Practices Grid */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {bestPractices.map((practice, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card p-6 rounded-lg border border-[#A855F7]/20 hover:border-[#A855F7]/40 transition-all group"
                >
                  <div className="bg-[#A855F7]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#A855F7]/20 transition-all">
                    <practice.icon className="w-6 h-6 text-[#A855F7]" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{practice.title}</h4>
                  <p className="text-sm text-muted-foreground">{practice.description}</p>
              </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* How I Work Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Ma Méthode de Travail</h3>
            <p className="text-lg text-muted-foreground">
              Une approche structurée et professionnelle du développement
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {workflow.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-card p-6 rounded-lg border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 transition-all group">
                  <div className="text-4xl font-bold text-[#38BDF8]/20 mb-3">{step.number}</div>
                  <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#38BDF8]/20"></div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Professional Signals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-[#38BDF8]/10 via-[#A855F7]/10 to-[#38BDF8]/10 p-8 rounded-lg border border-[#38BDF8]/20">
            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
              Professional Signals
            </h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                "Code structuré et documenté",
                "README clairs",
                "Commits Git propres",
                "Standards respectés",
                "Solution métier orientée",
              ].map((signal, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#38BDF8] flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">{signal}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
