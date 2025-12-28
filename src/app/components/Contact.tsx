import { motion } from "motion/react";
import { Mail, Github, Linkedin, Send, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Merci pour votre message ! Je vous répondrai bientôt.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "mohamedbriki211@gmail.com",
      link: "mailto:mohamedbriki211@gmail.com",
    },
    {
      icon: Phone,
      label: "Téléphone",
      value: "+216 96 998 941",
      link: "tel:+21696998941",
    },
    {
      icon: MapPin,
      label: "Localisation",
      value: "Tunisie",
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      link: "https://github.com/medbk211",
      color: "#E5E7EB",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      link: "https://linkedin.com",
      color: "#0A66C2",
    },
    {
      icon: Mail,
      label: "Email",
      link: "mailto:mohamedbriki211@gmail.com",
      color: "#38BDF8",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#A855F7]/10 rounded-full blur-3xl"></div>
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
            <span className="text-[#38BDF8]">Contactez-moi</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Travaillons <span className="text-[#38BDF8]">Ensemble</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vous avez un projet en tête ou simplement envie de discuter ? 
            N'hésitez pas à me contacter, je serais ravi d'échanger avec vous.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-card p-8 rounded-lg border border-[#38BDF8]/20">
              <h3 className="text-2xl font-bold text-foreground mb-6">Envoyez-moi un message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-foreground mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input-background border border-[#38BDF8]/20 rounded-lg text-foreground focus:border-[#38BDF8] focus:outline-none transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input-background border border-[#38BDF8]/20 rounded-lg text-foreground focus:border-[#38BDF8] focus:outline-none transition-colors"
                    placeholder="votre.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-input-background border border-[#38BDF8]/20 rounded-lg text-foreground focus:border-[#38BDF8] focus:outline-none transition-colors resize-none"
                    placeholder="Parlez-moi de votre projet..."
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full px-8 py-4 bg-[#38BDF8] text-white rounded-lg hover:bg-[#38BDF8]/90 transition-all hover:shadow-lg hover:shadow-[#38BDF8]/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Envoyer le message
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="bg-card p-8 rounded-lg border border-[#38BDF8]/20">
              <h3 className="text-2xl font-bold text-foreground mb-6">Informations de contact</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="bg-[#38BDF8]/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-[#38BDF8]" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{info.label}</div>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-foreground hover:text-[#38BDF8] transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-foreground">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-[#1E293B] p-8 rounded-lg border border-[#38BDF8]/20">
              <h3 className="text-2xl font-bold text-[#E5E7EB] mb-6">Réseaux sociaux</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-14 h-14 bg-[#0F172A] rounded-lg border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 flex items-center justify-center transition-all hover:shadow-lg"
                    style={{ "--hover-shadow": `${social.color}40` } as any}
                  >
                    <social.icon className="w-6 h-6 text-[#E5E7EB]/70 group-hover:text-[#38BDF8] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-gradient-to-br from-[#38BDF8]/10 to-[#A855F7]/10 p-8 rounded-lg border border-[#38BDF8]/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-[#E5E7EB] font-semibold">Disponible pour de nouveaux projets</span>
              </div>
              <p className="text-[#E5E7EB]/70">
                Je suis actuellement ouvert aux opportunités de stage et aux projets freelance. 
                Contactez-moi pour discuter de votre projet !
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
