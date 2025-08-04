import React from 'react'
import { motion } from 'framer-motion'
import { Calculator, Mail, Phone, MapPin, BookOpen, FileText, MessageCircle, Heart, Brain, Cpu, GraduationCap } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: "Navigation",
      links: [
        { name: "Accueil", href: "#home", icon: BookOpen },
        { name: "Passion Algèbre", href: "#about", icon: Brain },
        { name: "Études", href: "#courses", icon: GraduationCap },
        { name: "Notes & Ressources", href: "#fascicules", icon: FileText },
        { name: "Blog", href: "#blog", icon: MessageCircle },
        { name: "Contact", href: "#contact", icon: Mail }
      ]
    },
    {
      title: "Domaines d'Étude",
      links: [
        { name: "Algèbre Linéaire", href: "#courses" },
        { name: "Algèbre Abstraite", href: "#courses" },
        { name: "Théorie des Groupes", href: "#courses" },
        { name: "Espaces Vectoriels", href: "#fascicules" },
        { name: "Anneaux et Corps", href: "#fascicules" }
      ]
    },
    {
      title: "Apprentissage",
      links: [
        { name: "Théorèmes Étudiés", href: "#contact" },
        { name: "Exercices Résolus", href: "#contact" },
        { name: "Projets Algébriques", href: "#contact" },
        { name: "Recherche & IA", href: "#contact" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Email", href: "mailto:sankhare.math@gmail.com", icon: Mail },
    { name: "Téléphone", href: "tel:+221771234567", icon: Phone }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max section-padding">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Sankhare</h3>
                <p className="text-gray-400 text-sm">Étudiant en Algèbre</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Passionné par l'algèbre et ses structures fascinantes. 
              Explorant l'intersection entre théorie algébrique et intelligence artificielle 
              pour comprendre les mathématiques modernes.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span className="text-sm">Dakar, Sénégal</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-4 h-4 text-primary-400" />
                <span className="text-sm">sankhare.math@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-4 h-4 text-primary-400" />
                <span className="text-sm">+221 77 123 45 67</span>
              </div>
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (sectionIndex + 1) * 0.1 }}
            >
              <h4 className="text-lg font-bold mb-6 text-white">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="flex items-center space-x-2 text-gray-300 hover:text-primary-400 transition-colors duration-200 group"
                    >
                      {link.icon && <link.icon className="w-4 h-4 group-hover:text-primary-400" />}
                      <span className="text-sm">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Student Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gray-800 rounded-2xl p-8 mb-12"
        >
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Calculator className="w-8 h-8 text-primary-400 mr-3" />
              <h4 className="text-xl font-bold">Citation Inspirante</h4>
            </div>
            <blockquote className="text-lg text-gray-300 italic mb-4">
              "L'algèbre est généreuse : souvent elle donne plus qu'on ne lui demande."
            </blockquote>
            <cite className="text-primary-400 font-medium">— Jean le Rond d'Alembert</cite>
          </div>
        </motion.div>

        {/* Algebraic Structures Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { symbol: "G", label: "Groupes", desc: "Structures étudiées" },
            { symbol: "R", label: "Anneaux", desc: "Théorie approfondie" },
            { symbol: "K", label: "Corps", desc: "Applications pratiques" },
            { symbol: "V", label: "Espaces", desc: "Vectoriels maîtrisés" }
          ].map((concept, index) => (
            <div key={index} className="text-center p-4 bg-gray-800 rounded-lg">
              <div className="text-3xl font-bold text-primary-400 mb-2">{concept.symbol}</div>
              <div className="text-sm font-semibold text-white mb-1">{concept.label}</div>
              <div className="text-xs text-gray-300">{concept.desc}</div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pt-8 border-t border-gray-700"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-300">
              <span>&copy; {currentYear} Sankhare. Tous droits réservés.</span>
            </div>

            <div className="flex items-center space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="flex items-center space-x-2 text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  title={social.name}
                >
                  <social.icon className="w-5 h-5" />
                  <span className="text-sm">{social.name}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Fait avec</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>pour l'Algèbre</span>
            </div>
          </div>
        </motion.div>

        {/* Additional Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 pt-6 border-t border-gray-800"
        >
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-primary-400 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Plan du site</a>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
        title="Retour en haut"
      >
        <Calculator className="w-6 h-6" />
      </motion.button>
    </footer>
  )
}

export default Footer 