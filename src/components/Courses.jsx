import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Calculator, PieChart, TrendingUp, Users, Clock, Star, ChevronRight } from 'lucide-react'

const Courses = () => {
  const [activeLevel, setActiveLevel] = useState('seconde')

  const levels = [
    { id: 'seconde', name: 'Seconde', icon: BookOpen },
    { id: 'premiere', name: 'Première', icon: Calculator },
    { id: 'terminale', name: 'Terminale', icon: TrendingUp },
    { id: 'superieur', name: 'Supérieur', icon: PieChart }
  ]

  const coursesData = {
    seconde: [
      {
        title: "Algèbre et Équations",
        description: "Maîtrise des équations du premier et second degré, systèmes d'équations",
        duration: "12 semaines",
        students: 45,
        rating: 4.9,
        topics: ["Équations du 1er degré", "Équations du 2nd degré", "Systèmes d'équations", "Inéquations"]
      },
      {
        title: "Géométrie Plane",
        description: "Étude des figures géométriques, théorèmes fondamentaux et démonstrations",
        duration: "10 semaines",
        students: 38,
        rating: 4.8,
        topics: ["Triangles", "Cercles", "Théorème de Pythagore", "Trigonométrie"]
      },
      {
        title: "Fonctions Numériques",
        description: "Introduction aux fonctions, représentations graphiques et propriétés",
        duration: "14 semaines",
        students: 42,
        rating: 4.9,
        topics: ["Fonctions affines", "Fonctions du 2nd degré", "Représentations graphiques"]
      }
    ],
    premiere: [
      {
        title: "Analyse Mathématique",
        description: "Dérivées, primitives et étude de fonctions avancées",
        duration: "16 semaines",
        students: 35,
        rating: 4.9,
        topics: ["Dérivées", "Primitives", "Étude de fonctions", "Optimisation"]
      },
      {
        title: "Probabilités et Statistiques",
        description: "Introduction aux probabilités et analyse statistique",
        duration: "12 semaines",
        students: 40,
        rating: 4.7,
        topics: ["Probabilités conditionnelles", "Variables aléatoires", "Lois de probabilité"]
      },
      {
        title: "Géométrie dans l'Espace",
        description: "Géométrie 3D, vecteurs et coordonnées dans l'espace",
        duration: "10 semaines",
        students: 32,
        rating: 4.8,
        topics: ["Vecteurs 3D", "Plans et droites", "Coordonnées dans l'espace"]
      }
    ],
    terminale: [
      {
        title: "Analyse Complexe",
        description: "Fonctions complexes, intégrales et équations différentielles",
        duration: "18 semaines",
        students: 28,
        rating: 4.9,
        topics: ["Intégrales", "Équations différentielles", "Suites numériques", "Limites"]
      },
      {
        title: "Probabilités Avancées",
        description: "Lois continues, intervalles de confiance et tests d'hypothèses",
        duration: "14 semaines",
        students: 30,
        rating: 4.8,
        topics: ["Loi normale", "Intervalles de confiance", "Tests statistiques"]
      },
      {
        title: "Géométrie Vectorielle",
        description: "Espaces vectoriels, produit scalaire et applications",
        duration: "12 semaines",
        students: 25,
        rating: 4.9,
        topics: ["Espaces vectoriels", "Produit scalaire", "Applications linéaires"]
      }
    ],
    superieur: [
      {
        title: "Algèbre Linéaire",
        description: "Matrices, déterminants et systèmes linéaires avancés",
        duration: "20 semaines",
        students: 20,
        rating: 4.9,
        topics: ["Matrices", "Déterminants", "Valeurs propres", "Diagonalisation"]
      },
      {
        title: "Analyse Réelle",
        description: "Topologie, continuité et convergence dans R^n",
        duration: "18 semaines",
        students: 15,
        rating: 4.8,
        topics: ["Topologie", "Continuité", "Convergence", "Séries numériques"]
      },
      {
        title: "Mathématiques Appliquées",
        description: "Optimisation, recherche opérationnelle et modélisation",
        duration: "16 semaines",
        students: 18,
        rating: 4.9,
        topics: ["Optimisation", "Programmation linéaire", "Modélisation"]
      }
    ]
  }

  return (
    <section id="courses" className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Mes <span className="gradient-text">Cours</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Des cours structurés et adaptés à chaque niveau, conçus pour développer 
            la compréhension profonde des mathématiques et la réussite académique.
          </p>
        </motion.div>

        {/* Level Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {levels.map((level) => (
            <button
              key={level.id}
              onClick={() => setActiveLevel(level.id)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeLevel === level.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-md'
              }`}
            >
              <level.icon className="w-5 h-5" />
              <span>{level.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Courses Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLevel}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {coursesData[activeLevel].map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card group hover:scale-105 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                      <Calculator className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-600">{course.rating}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {course.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {course.description}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students} élèves</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Chapitres inclus :</h4>
                    <div className="flex flex-wrap gap-2">
                      {course.topics.slice(0, 3).map((topic, topicIndex) => (
                        <span
                          key={topicIndex}
                          className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                      {course.topics.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{course.topics.length - 3} autres
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-2 px-4 rounded-lg font-medium hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 transform hover:-translate-y-1">
                    Accéder au cours
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Besoin d'un accompagnement personnalisé ?
            </h3>
            <p className="text-gray-600 mb-6">
              Contactez-moi pour des cours particuliers adaptés à vos besoins spécifiques.
            </p>
            <a href="#contact" className="btn-primary">
              Demander un cours particulier
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Courses 