import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Lightbulb, Target, Zap, Cpu, BookOpen, Calculator, TrendingUp, Award, Users, GraduationCap } from 'lucide-react'

const About = () => {
  const algebraQuotes = [
    {
      quote: "L'algèbre est généreuse : souvent elle donne plus qu'on ne lui demande.",
      author: "Jean le Rond d'Alembert",
      icon: BookOpen,
      theme: "Générosité de l'Algèbre"
    },
    {
      quote: "En algèbre, on ne comprend pas les choses, on s'y habitue.",
      author: "John von Neumann",
      icon: Brain,
      theme: "Apprentissage"
    },
    {
      quote: "L'algèbre n'est qu'une géométrie écrite ; la géométrie n'est qu'une algèbre figurée.",
      author: "Sophie Germain",
      icon: Lightbulb,
      theme: "Unité Mathématique"
    },
    {
      quote: "Les structures algébriques révèlent l'harmonie cachée des mathématiques.",
      author: "Emmy Noether",
      icon: Target,
      theme: "Structures Algébriques"
    },
    {
      quote: "L'intelligence artificielle aide à visualiser des concepts algébriques complexes.",
      author: "Terence Tao",
      icon: Cpu,
      theme: "IA & Algèbre"
    },
    {
      quote: "Chaque théorème d'algèbre est une pierre précieuse dans l'édifice des mathématiques.",
      author: "David Hilbert",
      icon: Calculator,
      theme: "Beauté Théorique"
    }
  ]

  const studyAreas = [
    {
      icon: Calculator,
      title: "Algèbre Linéaire",
      description: "Étude des espaces vectoriels, matrices et transformations linéaires qui forment la base de nombreuses applications modernes."
    },
    {
      icon: Brain,
      title: "Algèbre Abstraite",
      description: "Exploration des structures algébriques : groupes, anneaux, corps et leurs propriétés fondamentales."
    },
    {
      icon: Target,
      title: "Applications Pratiques",
      description: "Connexion entre théorie algébrique et applications en cryptographie, informatique et intelligence artificielle."
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Passion pour l'<span className="gradient-text">Algèbre</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez l'univers fascinant de l'algèbre à travers les yeux d'un étudiant passionné. 
            Explorez les structures mathématiques qui gouvernent notre monde numérique.
          </p>
        </motion.div>



        {/* Citations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {algebraQuotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group hover:scale-105"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <quote.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-primary-600 text-sm">{quote.theme}</h4>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-4xl text-primary-400 mb-2">"</div>
                <blockquote className="text-gray-700 italic leading-relaxed mb-3">
                  {quote.quote}
                </blockquote>
                <cite className="text-primary-600 font-medium text-sm">
                  — {quote.author}
                </cite>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Student Motivation Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <GraduationCap className="w-16 h-16 text-primary-500" />
            </div>
            <div className="text-6xl text-primary-400 mb-6">"</div>
            <blockquote className="text-2xl text-gray-700 font-medium italic mb-6 leading-relaxed">
              En tant qu'étudiant en algèbre, chaque jour apporte de nouvelles découvertes. 
              Les structures mathématiques révèlent leur beauté cachée, et l'intelligence artificielle 
              devient un compagnon précieux pour explorer des territoires algébriques inexplorés.
            </blockquote>
            <cite className="text-primary-600 font-bold text-lg">— Sankhare, Étudiant Passionné</cite>
          </div>
        </motion.div>

        {/* Algebraic Structures */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gray-900 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Structures Algébriques Étudiées</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { symbol: "G", name: "Groupes", desc: "Structures avec une opération" },
                { symbol: "R", name: "Anneaux", desc: "Addition et multiplication" },
                { symbol: "K", name: "Corps", desc: "Division et inversibilité" },
                { symbol: "V", name: "Espaces Vectoriels", desc: "Combinaisons linéaires" }
              ].map((structure, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary-400 mb-2">{structure.symbol}</div>
                  <div className="text-lg font-semibold mb-1">{structure.name}</div>
                  <div className="text-sm text-gray-300">{structure.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About 