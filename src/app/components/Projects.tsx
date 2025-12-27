import { motion } from "motion/react";
import { ExternalLink, Github, AlertCircle, CheckCircle, Target, Shield, Lock, Code } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "POS System",
      category: "Retail Tech",
      description: "Système de point de vente pour commerces de détail, permettant la gestion en temps réel des transactions et l'optimisation des stocks physiques.",
      image: "https://images.unsplash.com/photo-1742238896849-303d74d8a8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxQT1MlMjBzeXN0ZW0lMjByZXRhaWx8ZW58MXx8fHwxNzY2ODIzNzU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Angular", "FastAPI", "PostgreSQL", "WebSockets"],
      context: "Commerce de détail nécessitant une solution moderne pour remplacer un système obsolète",
      problem: "Difficulté à gérer manuellement l'inventaire et les transactions avec des systèmes papier obsolètes",
      solution: "Système POS intégré avec suivi en temps réel et rapports automatisés",
      security: [
        "Authentification par rôles (admin, caissier, manager)",
        "Validation backend de toutes les transactions",
        "Protection contre les injections SQL",
        "Logs d'audit pour traçabilité",
      ],
      result: "Gestion efficace des transactions sur plusieurs points de vente avec sécurité renforcée",
      highlights: [
        "Gestion temps réel des stocks",
        "Interface tactile intuitive",
        "Rapports de vente automatiques",
      ],
    },
    {
      title: "CodeMaster E-Learning",
      category: "Education",
      description: "Plateforme d'apprentissage interactive pour développeurs en herbe avec un système intégré de suivi des progrès et environnements de code.",
      image: "https://images.unsplash.com/photo-1565688695721-2b6f5a880a15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlLWxlYXJuaW5nJTIwb25saW5lJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc2NjgyMzc1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React", "Node.js", "MongoDB", "AWS S3"],
      context: "Besoin d'une plateforme pour l'apprentissage du code avec pratique intégrée",
      problem: "Manque d'environnements pratiques pour l'apprentissage du code en ligne",
      solution: "Création d'une plateforme complète avec éditeur de code intégré et validation automatique",
      security: [
        "Sandbox isolé pour l'exécution de code",
        "Validation et sanitisation des entrées",
        "Gestion sécurisée des fichiers uploadés",
        "Protection XSS sur le contenu généré",
      ],
      result: "Environnement d'apprentissage sécurisé et engageant pour les étudiants",
      highlights: [
        "Éditeur de code en ligne",
        "Tests automatisés",
        "Suivi de progression",
      ],
    },
    {
      title: "Internship Management System",
      category: "HR Tool",
      description: "Application de gestion des stages pour universités permettant de rationaliser le processus de candidature et de communication.",
      image: "https://images.unsplash.com/photo-1709715357696-3c80fde2948d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbmFnZW1lbnQlMjBvZmZpY2V8ZW58MXx8fHwxNzY2ODIzNzU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      context: "Université cherchant à digitaliser la gestion des stages étudiants",
      problem: "Processus manuel de gestion des stages engendrant des retards et erreurs",
      solution: "Système centralisé automatisant les candidatures et le suivi des stages",
      security: [
        "Système de permissions multi-niveaux",
        "Protection CSRF sur tous les formulaires",
        "Requêtes préparées pour prévenir SQL injection",
        "Validation des documents uploadés",
      ],
      result: "Processus de gestion simplifié et sécurisé avec gain de temps considérable",
      highlights: [
        "Gestion centralisée",
        "Notifications automatiques",
        "Tableau de bord analytique",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-[#0F172A] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#38BDF8]/10 rounded-full mb-4">
            <span className="text-[#38BDF8]">Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5E7EB] mb-4">
            Selected <span className="text-[#38BDF8]">Works</span>
          </h2>
          <p className="text-lg text-[#E5E7EB]/70 max-w-2xl mx-auto">
            Chaque projet présenté répond à un besoin réel et met en avant mes compétences techniques, 
            ma capacité d'analyse et mon sens de l'organisation.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#1E293B] rounded-lg overflow-hidden border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 transition-all group"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Image */}
                <div className="relative overflow-hidden h-64 lg:h-auto">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#38BDF8] text-white text-sm rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-[#E5E7EB] mb-4 group-hover:text-[#38BDF8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#E5E7EB]/80 mb-6 leading-relaxed">{project.description}</p>

                  {/* Context */}
                  <div className="space-y-4 mb-6">
                    <div className="flex gap-3">
                      <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-blue-400 mb-1">Contexte</div>
                        <p className="text-sm text-[#E5E7EB]/70">{project.context}</p>
                      </div>
                    </div>
                  </div>

                  {/* Problem-Solution-Result */}
                  <div className="space-y-4 mb-6">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-red-400 mb-1">Problème identifié</div>
                        <p className="text-sm text-[#E5E7EB]/70">{project.problem}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Target className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-yellow-400 mb-1">Solution développée</div>
                        <p className="text-sm text-[#E5E7EB]/70">{project.solution}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-green-400 mb-1">Résultat obtenu</div>
                        <p className="text-sm text-[#E5E7EB]/70">{project.result}</p>
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div className="space-y-4 mb-6">
                    <div className="flex gap-3">
                      <Lock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-gray-400 mb-1">Sécurité</div>
                        <ul className="list-disc list-inside text-sm text-[#E5E7EB]/70">
                          {project.security.map((sec, i) => (
                            <li key={i}>{sec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <div className="text-sm text-[#E5E7EB]/70 mb-3">Points clés :</div>
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[#38BDF8]/10 text-[#38BDF8] text-sm rounded-full border border-[#38BDF8]/20"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="text-sm text-[#E5E7EB]/70 mb-3">Technologies :</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[#0F172A] text-[#E5E7EB] text-sm rounded-full border border-[#38BDF8]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#38BDF8]/10 text-[#38BDF8] rounded-lg hover:bg-[#38BDF8]/20 transition-all border border-[#38BDF8]/20">
                      <ExternalLink className="w-4 h-4" />
                      View Demo
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-transparent text-[#E5E7EB] rounded-lg hover:bg-[#E5E7EB]/10 transition-all border border-[#E5E7EB]/20">
                      <Github className="w-4 h-4" />
                      Source Code
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}