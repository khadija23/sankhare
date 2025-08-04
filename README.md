# Site Web de Sankhare - Étudiant en Algèbre

Un site web moderne et élégant pour Sankhare, étudiant passionné d'algèbre. Le site explore l'univers fascinant des structures algébriques et leur intersection avec l'intelligence artificielle.

## 🌟 Fonctionnalités

- **Design moderne et responsive** : Interface élégante adaptée à tous les appareils
- **Citations algébriques inspirantes** : Grandes citations de mathématiciens célèbres
- **Domaines d'étude** : Algèbre linéaire, abstraite, théorie des groupes
- **Notes et ressources** : Partage de connaissances et découvertes
- **Blog étudiant** : Réflexions sur l'apprentissage de l'algèbre
- **Parcours d'apprentissage** : Progression et réalisations
- **Animations fluides** : Transitions et effets visuels attrayants
- **Symboles algébriques** : G, R, K, V et autres structures mathématiques

## 🧮 Contenu Algébrique

### Citations de Mathématiciens
- **Emmy Noether** : "L'algèbre est la clé qui ouvre toutes les portes des mathématiques"
- **Jean le Rond d'Alembert** : "L'algèbre est généreuse : souvent elle donne plus qu'on ne lui demande"
- **Sophie Germain** : "L'algèbre n'est qu'une géométrie écrite ; la géométrie n'est qu'une algèbre figurée"
- **David Hilbert** : "Chaque théorème d'algèbre est une pierre précieuse dans l'édifice des mathématiques"

### Structures Algébriques Étudiées
- **G (Groupes)** : Structures avec une opération
- **R (Anneaux)** : Addition et multiplication
- **K (Corps)** : Division et inversibilité
- **V (Espaces Vectoriels)** : Combinaisons linéaires

### Domaines d'Étude
- **Algèbre Linéaire** : Espaces vectoriels, matrices, transformations
- **Algèbre Abstraite** : Groupes, anneaux, corps
- **Théorie des Groupes** : Symétries et structures
- **Algèbre Commutative** : Anneaux commutatifs et idéaux

## 🚀 Technologies utilisées

- **React 18** : Framework JavaScript moderne
- **Vite** : Outil de build rapide
- **Tailwind CSS** : Framework CSS utilitaire
- **Framer Motion** : Animations et transitions
- **Lucide React** : Icônes modernes incluant GraduationCap, Calculator, etc.
- **React Router** : Navigation côté client

## 📦 Installation

1. **Cloner le repository**
```bash
git clone <repository-url>
cd sankhare-algebra-website
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**
Le site sera accessible à l'adresse : `http://localhost:3000`

## 🔧 Scripts disponibles

- `npm run dev` : Lance le serveur de développement
- `npm run build` : Crée une version optimisée pour la production
- `npm run preview` : Prévisualise la version de production
- `npm run lint` : Vérifie la qualité du code

## 📱 Structure du projet

```
src/
├── components/          # Composants React
│   ├── Navbar.jsx      # Barre de navigation
│   ├── Hero.jsx        # Section héro étudiant
│   ├── About.jsx       # Passion pour l'algèbre
│   ├── Courses.jsx     # Domaines d'étude
│   ├── Fascicules.jsx  # Notes et ressources
│   ├── Blog.jsx        # Blog étudiant
│   ├── Contact.jsx     # Contact
│   └── Footer.jsx      # Pied de page avec structures algébriques
├── App.jsx             # Composant principal
├── main.jsx            # Point d'entrée
└── index.css           # Styles globaux
```

## 🎨 Personnalisation

### Couleurs
Le site utilise une palette de couleurs moderne définie dans `tailwind.config.js` :
- **Primary** : Tons orangés (passion et créativité)
- **Secondary** : Tons bleus (rigueur mathématique)
- **Accent** : Tons dorés (excellence académique)

### Contenu
Pour modifier le contenu :
1. **Citations** : Éditez les tableaux dans `src/components/Hero.jsx` et `src/components/About.jsx`
2. **Domaines d'étude** : Modifiez les données dans `src/components/Courses.jsx`
3. **Notes** : Ajustez la liste dans `src/components/Fascicules.jsx`
4. **Blog** : Éditez les articles dans `src/components/Blog.jsx`

## 🧮 Symboles Algébriques Intégrés

### Structures Fondamentales
- **G** : Groupes et théorie des groupes
- **R** : Anneaux et algèbre commutative
- **K** : Corps et extensions
- **V** : Espaces vectoriels
- **M** : Matrices et transformations
- **det** : Déterminants

### Applications Modernes
- **Cryptographie** : Applications des corps finis
- **Informatique** : Structures de données algébriques
- **IA** : Algèbre linéaire pour l'apprentissage automatique
- **Géométrie** : Groupes de transformations

## 📊 Parcours d'Apprentissage

### Statistiques Personnelles
- **3+ années** d'étude en algèbre
- **50+ théorèmes** maîtrisés
- **200+ exercices** résolus
- **10+ projets** algébriques réalisés

## 📧 Configuration du contact

Pour activer l'envoi d'emails :
1. Remplacez l'email de contact dans `src/components/Contact.jsx`
2. Intégrez un service d'envoi d'emails (EmailJS, Formspree, etc.)
3. Configurez le gestionnaire de soumission du formulaire

## 🌐 Déploiement

### Netlify
1. Connectez votre repository GitHub à Netlify
2. Configurez la commande de build : `npm run build`
3. Définissez le dossier de publication : `dist`

### Vercel
1. Importez votre projet sur Vercel
2. La configuration est automatique pour les projets Vite

### Build manuel
```bash
npm run build
```
Les fichiers de production seront dans le dossier `dist/`.

## 🎓 Vision Étudiante

Ce site reflète la passion d'un étudiant pour l'algèbre :
- **Apprentissage continu** des structures algébriques
- **Citations inspirantes** de grands algébristes
- **Exploration** de l'intersection algèbre-IA
- **Partage** des connaissances et découvertes

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :
1. Forkez le projet
2. Créez une branche pour votre fonctionnalité
3. Commitez vos changements
4. Poussez vers la branche
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou support :
- Email : sankhare.math@gmail.com
- Téléphone : +221 77 123 45 67

---

**Fait avec ❤️ pour la passion de l'Algèbre** 