import { motion } from "motion/react";
import { ExternalLink, Github, AlertCircle, CheckCircle, Target, Shield, Lock, Code } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import projects from "../../data/data.json";

export function Projects() {
  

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
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Selected <span className="text-[#38BDF8]">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Chaque projet présenté répond à un besoin réel et met en avant mes compétences techniques, 
            ma capacité d'analyse et mon sens de l'organisation.
          </p>
        </motion.div>

        <div className="space-y-12">
          {(projects as any[]).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-lg overflow-hidden border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 transition-all group"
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
                  <h3 className="text-3xl font-bold text-foreground mb-4 group-hover:text-[#38BDF8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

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
                          {project.security.map((sec: string, i: number) => (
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
                      {project.highlights.map((highlight: string, i: number) => (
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
                      {project.technologies.map((tech: string, i: number) => (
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
