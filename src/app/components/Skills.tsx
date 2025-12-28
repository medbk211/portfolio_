import { motion } from "motion/react";
import { Code, Server, Database, Settings } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend",
      color: "#38BDF8",
      skills: ["HTML", "CSS", "JavaScript", "Angular", "React", "TypeScript"],
    },
    {
      icon: Server,
      title: "Backend",
      color: "#A855F7",
      skills: ["PHP", "FastAPI", "Node.js", "REST APIs"],
    },
    {
      icon: Database,
      title: "Database",
      color: "#10B981",
      skills: ["PostgreSQL", "MySQL", "Database Design", "SQL"],
    },
    {
      icon: Settings,
      title: "Tools & DevOps",
      color: "#F59E0B",
      skills: ["Git", "VS Code", "Figma", "Linux", "Docker"],
    },
  ];

  const services = [
    {
      title: "Développement Web Full Stack",
      description: "Conception et développement d'applications web complètes, du frontend au backend",
    },
    {
      title: "Création d'API REST sécurisées",
      description: "Développement d'APIs robustes, bien documentées et sécurisées",
    },
    {
      title: "Conception UI/UX moderne",
      description: "Design d'interfaces utilisateur modernes et intuitives",
    },
    {
      title: "Modélisation Base de Données",
      description: "Architecture et optimisation de bases de données relationnelles",
    },
    {
      title: "Sécurisation des applications web",
      description: "Implémentation des bonnes pratiques de sécurité et protection contre les failles",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#A855F7]/10 rounded-full blur-3xl"></div>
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
            <span className="text-[#38BDF8]">Compétences Techniques</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Technical <span className="text-[#38BDF8]">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Je me spécialise dans la création d'applications web scalables et centrées sur l'utilisateur. 
            Voici une liste des technologies et outils que j'utilise pour donner vie aux idées.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card p-6 rounded-lg border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 transition-all h-full">
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-all"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <category.icon className="w-7 h-7" style={{ color: category.color }} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-input-background rounded-full text-sm text-muted-foreground border border-[#38BDF8]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Services proposés</h3>
            <p className="text-lg text-muted-foreground">
              Ce que je peux apporter à votre projet
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-lg border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#38BDF8] mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2 group-hover:text-[#38BDF8] transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
