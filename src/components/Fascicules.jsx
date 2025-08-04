import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Download, Eye, Calendar, BookOpen, Star, Users } from 'lucide-react'

const Fascicules = () => {
  const [selectedCategory, setSelectedCategory] = useState('tous')

  const categories = [
    { id: 'tous', name: 'Tous les fascicules', icon: BookOpen },
    { id: 'exercices', name: 'Exercices', icon: FileText },
    { id: 'cours', name: 'Résumés de cours', icon: BookOpen },
    { id: 'examens', name: 'Examens blancs', icon: Star }
  ]

  const fascicules = [
    {
      id: 1,
      title: "Algèbre - Équations du Second Degré",
      description: "Fascicule complet avec théorie, méthodes et 50 exercices corrigés",
      category: "cours",
      level: "Seconde",
      pages: 45,
      downloads: 1250,
      rating: 4.9,
      date: "2024-01-15",
      preview: "Contient : définitions, discriminant, résolution graphique, applications",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      title: "Géométrie - Théorème de Pythagore",
      description: "Exercices variés avec démonstrations et applications pratiques",
      category: "exercices",
      level: "Seconde",
      pages: 32,
      downloads: 980,
      rating: 4.8,
      date: "2024-01-10",
      preview: "25 exercices progressifs avec corrections détaillées",
      color: "from-green-500 to-green-600"
    },
    {
      id: 3,
      title: "Analyse - Dérivées et Applications",
      description: "Cours complet sur les dérivées avec méthodes de calcul",
      category: "cours",
      level: "Première",
      pages: 58,
      downloads: 1450,
      rating: 4.9,
      date: "2024-01-20",
      preview: "Théorie, techniques de dérivation, optimisation",
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 4,
      title: "Probabilités - Lois Continues",
      description: "Fascicule avancé sur les lois de probabilité continues",
      category: "cours",
      level: "Terminale",
      pages: 42,
      downloads: 850,
      rating: 4.8,
      date: "2024-01-25",
      preview: "Loi normale, intervalles de confiance, applications",
      color: "from-red-500 to-red-600"
    },
    {
      id: 5,
      title: "Baccalauréat Blanc - Série S",
      description: "Examen complet avec barème et correction détaillée",
      category: "examens",
      level: "Terminale",
      pages: 24,
      downloads: 2100,
      rating: 4.9,
      date: "2024-02-01",
      preview: "4 exercices + 1 problème, durée 4h, coefficient 7",
      color: "from-orange-500 to-orange-600"
    },
    {
      id: 6,
      title: "Fonctions - Exercices d'Approfondissement",
      description: "Collection d'exercices difficiles pour élèves avancés",
      category: "exercices",
      level: "Première",
      pages: 38,
      downloads: 720,
      rating: 4.7,
      date: "2024-01-30",
      preview: "20 exercices niveau olympiades avec solutions complètes",
      color: "from-teal-500 to-teal-600"
    }
  ]

  const filteredFascicules = selectedCategory === 'tous' 
    ? fascicules 
    : fascicules.filter(f => f.category === selectedCategory)

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <section id="fascicules" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Mes <span className="gradient-text">Fascicules</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Téléchargez gratuitement mes fascicules de cours, exercices corrigés et examens blancs 
            pour approfondir vos connaissances en mathématiques.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              <category.icon className="w-5 h-5" />
              <span>{category.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Fascicules Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredFascicules.map((fascicule, index) => (
              <motion.div
                key={fascicule.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card group hover:scale-105"
              >
                {/* Header with gradient */}
                <div className={`h-32 bg-gradient-to-r ${fascicule.color} rounded-t-lg -m-6 mb-6 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <FileText className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-white text-sm font-medium">{fascicule.level}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-tight">
                      {fascicule.title}
                    </h3>
                    <div className="flex items-center space-x-1 ml-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-600">{fascicule.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    {fascicule.description}
                  </p>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Contenu :</span> {fascicule.preview}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <FileText className="w-4 h-4" />
                        <span>{fascicule.pages} pages</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{fascicule.downloads}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(fascicule.date)}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4 border-t border-gray-100">
                    <button className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-2 px-4 rounded-lg font-medium hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 transform hover:-translate-y-1">
                      <Download className="w-4 h-4" />
                      <span>Télécharger</span>
                    </button>
                    <button className="flex items-center justify-center p-2 border-2 border-primary-500 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">25+</div>
                <div className="text-gray-700 font-medium">Fascicules disponibles</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">10K+</div>
                <div className="text-gray-700 font-medium">Téléchargements</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">4.8★</div>
                <div className="text-gray-700 font-medium">Note moyenne</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">100%</div>
                <div className="text-gray-700 font-medium">Gratuit</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Restez informé des nouveaux fascicules
            </h3>
            <p className="text-gray-600 mb-6">
              Recevez une notification à chaque publication de nouveau contenu pédagogique.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Fascicules 