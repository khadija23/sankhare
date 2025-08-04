import React from 'react'
import { motion } from 'framer-motion'
import { Award, BookOpen, Users, Star, MapPin, Calendar, Brain, Cpu, Zap, Target, Calculator, TrendingUp } from 'lucide-react'
import sankhareProfImage from '../assets/prof-sankhare.jpg'

const Hero = () => {
  const mathConcepts = [
    { icon: Calculator, text: "Algèbre Linéaire" },
    { icon: TrendingUp, text: "Algèbre Abstraite" },
    { icon: Brain, text: "Théorie des Groupes" },
    { icon: Target, text: "Algèbre Commutative" }
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center african-pattern">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-secondary-200 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-accent-200 rounded-full opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-2 text-primary-600"
              >
                <MapPin className="w-5 h-5" />
                <span className="font-medium">Sénégal • Dakar</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                <span className="gradient-text">Sankhare</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600 font-medium"
              >
                Étudiant en Algèbre • Passionné de Mathématiques
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600 mb-2">
                    "L'algèbre est la clé qui ouvre toutes les portes des mathématiques"
                  </div>
                  <div className="text-gray-600 italic">- Emmy Noether</div>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-lg text-gray-700 leading-relaxed"
              >
                Découvrez comment l'intelligence artificielle transforme l'apprentissage des mathématiques. 
                Ensemble, explorons les algorithmes qui façonnent notre avenir et maîtrisons 
                les outils mathématiques de demain.
              </motion.p>
            </div>

            {/* Algebraic Specializations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {mathConcepts.map((concept, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center space-x-3 p-3 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <concept.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{concept.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#courses" className="btn-primary text-center">
                Explorer l'Algèbre
              </a>
              <a href="#fascicules" className="btn-secondary text-center">
                Mes Notes & Ressources
              </a>
            </motion.div>

            {/* Student Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="pt-8 border-t border-gray-200"
            >
              <div className="text-center">
                <div className="text-lg font-medium text-gray-800 mb-2">
                  "Chaque équation résolue est une victoire sur l'inconnu"
                </div>
                <div className="text-sm text-gray-500">— Motivation d'étudiant</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Photo de Sankhare */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Photo de Sankhare */}
              <div className="w-full max-w-md mx-auto aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl shadow-2xl overflow-hidden">
                <img 
                  src={sankhareProfImage} 
                  alt="Sankhare - Étudiant en Algèbre" 
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Overlay avec nom et titre */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <div className="text-center text-white">
                    <h3 className="text-xl font-bold mb-1">Sankhare</h3>
                    <p className="text-primary-200">Étudiant en Algèbre</p>
                    
                    {/* Symboles algébriques en overlay */}
                    <div className="flex justify-center space-x-3 mt-3 text-sm opacity-80">
                      <span className="bg-primary-500/30 px-2 py-1 rounded" title="Groupe">G</span>
                      <span className="bg-secondary-500/30 px-2 py-1 rounded" title="Anneau">R</span>
                      <span className="bg-accent-500/30 px-2 py-1 rounded" title="Corps">K</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-secondary-400 to-secondary-500 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>

            {/* Student badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring" }}
              className="absolute top-4 right-4 bg-white rounded-full p-4 shadow-lg"
            >
              <div className="text-center">
                <BookOpen className="w-8 h-8 text-primary-600 mx-auto mb-1" />
                <div className="text-xs font-bold text-primary-600">Étudiant</div>
                <div className="text-xs text-gray-500">en Algèbre</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-400 rounded-full animate-bounce mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero 