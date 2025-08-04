import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, User, Clock, ArrowRight, Tag, MessageCircle, Heart, Share2 } from 'lucide-react'

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('tous')

  const categories = [
    { id: 'tous', name: 'Tous les articles' },
    { id: 'pedagogie', name: 'Pédagogie' },
    { id: 'conseils', name: 'Conseils aux étudiants' },
    { id: 'methodes', name: 'Méthodes de travail' },
    { id: 'actualites', name: 'Actualités mathématiques' }
  ]

  const articles = [
    {
      id: 1,
      title: "Comment réussir en mathématiques : 10 conseils essentiels",
      excerpt: "Découvrez les stratégies éprouvées pour exceller dans l'apprentissage des mathématiques et développer une compréhension durable.",
      content: "Les mathématiques peuvent sembler intimidantes, mais avec les bonnes méthodes...",
      category: "conseils",
      author: "Mr Sankhare",
      date: "2024-02-15",
      readTime: "8 min",
      image: "/api/placeholder/400/250",
      tags: ["étude", "méthodes", "réussite"],
      likes: 156,
      comments: 23,
      featured: true
    },
    {
      id: 2,
      title: "L'importance de la visualisation en géométrie",
      excerpt: "Pourquoi dessiner et visualiser les problèmes géométriques est crucial pour la compréhension et la résolution.",
      content: "La géométrie est une branche des mathématiques qui se prête naturellement à la visualisation...",
      category: "pedagogie",
      author: "Mr Sankhare",
      date: "2024-02-10",
      readTime: "6 min",
      image: "/api/placeholder/400/250",
      tags: ["géométrie", "visualisation", "pédagogie"],
      likes: 89,
      comments: 12,
      featured: false
    },
    {
      id: 3,
      title: "Préparer efficacement le Baccalauréat en mathématiques",
      excerpt: "Guide complet pour organiser ses révisions et aborder sereinement l'épreuve de mathématiques du Bac.",
      content: "La préparation du Baccalauréat en mathématiques nécessite une approche méthodique...",
      category: "conseils",
      author: "Mr Sankhare",
      date: "2024-02-05",
      readTime: "12 min",
      image: "/api/placeholder/400/250",
      tags: ["baccalauréat", "révisions", "examens"],
      likes: 234,
      comments: 45,
      featured: true
    },
    {
      id: 4,
      title: "Les erreurs courantes en algèbre et comment les éviter",
      excerpt: "Identification et correction des erreurs les plus fréquentes que commettent les élèves en algèbre.",
      content: "En tant qu'enseignant, j'observe régulièrement les mêmes erreurs chez mes élèves...",
      category: "methodes",
      author: "Mr Sankhare",
      date: "202501-30",
      readTime: "10 min",
      image: "/api/placeholder/400/250",
      tags: ["algèbre", "erreurs", "amélioration"],
      likes: 167,
      comments: 28,
      featured: false
    },
    {
      id: 5,
      title: "L'évolution des mathématiques au Sénégal",
      excerpt: "Retour sur l'histoire et l'évolution de l'enseignement des mathématiques dans le système éducatif sénégalais.",
      content: "L'enseignement des mathématiques au Sénégal a connu de nombreuses transformations...",
      category: "actualites",
      author: "Mr Sankhare",
      date: "2024-01-25",
      readTime: "15 min",
      image: "/api/placeholder/400/250",
      tags: ["histoire", "sénégal", "éducation"],
      likes: 78,
      comments: 15,
      featured: false
    },
    {
      id: 6,
      title: "Développer l'autonomie des élèves en mathématiques",
      excerpt: "Stratégies pédagogiques pour encourager l'apprentissage autonome et la confiance en soi chez les élèves.",
      content: "L'autonomie en mathématiques ne se développe pas du jour au lendemain...",
      category: "pedagogie",
      author: "Mr Sankhare",
      date: "2024-01-20",
      readTime: "9 min",
      image: "/api/placeholder/400/250",
      tags: ["autonomie", "confiance", "pédagogie"],
      likes: 112,
      comments: 19,
      featured: false
    }
  ]

  const filteredArticles = selectedCategory === 'tous' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory)

  const featuredArticles = articles.filter(article => article.featured)
  const regularArticles = filteredArticles.filter(article => !article.featured)

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <section id="blog" className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Mon <span className="gradient-text">Blog</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Retrouvez mes réflexions sur l'enseignement des mathématiques, des conseils pratiques 
            pour les étudiants et les dernières actualités du monde des mathématiques.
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
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-md'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Featured Articles */}
        {selectedCategory === 'tous' && featuredArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Articles à la une</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.slice(0, 2).map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="card group hover:scale-105 cursor-pointer overflow-hidden"
                >
                  <div className="h-48 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg mb-6 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative z-10 text-center text-white">
                      <MessageCircle className="w-16 h-16 mx-auto mb-2" />
                      <span className="text-sm font-medium">Article Vedette</span>
                    </div>
                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-white text-sm font-medium">★ À la une</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(article.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-tight">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {article.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="flex items-center space-x-1 px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                        >
                          <Tag className="w-3 h-3" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{article.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                      <button className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium">
                        <span>Lire l'article</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        )}

        {/* Regular Articles */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(selectedCategory === 'tous' ? regularArticles : filteredArticles).map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card group hover:scale-105 cursor-pointer"
                >
                  <div className="h-40 bg-gradient-to-r from-gray-400 to-gray-500 rounded-lg mb-6 flex items-center justify-center relative overflow-hidden">
                    <MessageCircle className="w-12 h-12 text-white" />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1">
                      <span className="text-white text-xs font-medium">{article.category}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(article.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors leading-tight">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed text-sm">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {article.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{article.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                      <button className="text-primary-600 hover:text-primary-700">
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ne manquez aucun article
            </h3>
            <p className="text-gray-600 mb-6">
              Abonnez-vous à ma newsletter pour recevoir mes derniers articles et conseils pédagogiques.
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

export default Blog 