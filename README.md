# Chatbot Association MMA

Un chatbot interactif pour association de MMA construit avec React, Vite et React ChatBotify. Conçu pour répondre aux questions des adhérents et visiteurs sur les cours, inscriptions, tarifs et informations pratiques.

## Fonctionnalités

- Interface de chat interactive et moderne
- Thème personnalisé aux couleurs du MMA (rouge et noir)
- Flux de conversation structuré avec plusieurs catégories:
  - **Horaires des cours**: Planning hebdomadaire complet (adultes et enfants)
  - **Inscription et adhésion**: Procédure, documents requis, cours d'essai gratuit
  - **Tarifs**: Forfaits annuels/semestriels, réductions, moyens de paiement
  - **Types de cours**: MMA, BJJ, Grappling, Striking/Muay Thai, préparation physique
  - **Contact et localisation**: Adresse, horaires d'accueil, plan d'accès
  - **Équipement nécessaire**: Liste complète, boutique du club, marques recommandées
- Animation de streaming des messages
- Historique des conversations sauvegardé
- Design responsive et élégant

## Prérequis

- Node.js (version 14 ou supérieure)
- npm ou yarn

## Installation

1. Les dépendances sont déjà installées dans ce projet

2. Si vous devez réinstaller:
```bash
npm install
```

## Utilisation

### Démarrer le serveur de développement

```bash
npm run dev
```

Le chatbot sera accessible à l'adresse: `http://localhost:5173/` (ou un autre port si 5173 est occupé)

### Build pour la production

```bash
npm run build
```

### Prévisualiser le build de production

```bash
npm run preview
```

## Structure du projet

```
chatbot/
├── src/
│   ├── App.jsx          # Composant principal avec le chatbot
│   ├── App.css          # Styles de l'application
│   └── main.jsx         # Point d'entrée de l'application
├── index.html           # Template HTML
├── vite.config.js       # Configuration Vite
├── package.json         # Dépendances et scripts
└── README.md            # Documentation
```

## Technologies utilisées

- **Vite**: Build tool ultra-rapide
- **React**: Bibliothèque UI
- **React ChatBotify**: Bibliothèque de chatbot pour React
- **CSS3**: Styling avec gradients et animations

## Personnalisation

### Modifier les couleurs

Dans `src/App.jsx`, modifiez les paramètres de `settings.general`:

```javascript
primaryColor: "#ff4444",  // Couleur principale
secondaryColor: "#2d2d2d", // Couleur secondaire
```

### Ajouter de nouvelles conversations

Modifiez l'objet `flow` dans `src/App.jsx` pour ajouter de nouveaux chemins de conversation:

```javascript
const flow = {
  nouvelle_section: {
    message: "Votre message ici",
    options: ["Option 1", "Option 2"],
    path: "next_section"
  }
}
```

## Fonctionnalités du chatbot

- Sélection interactive par options
- Messages simulant une frappe en temps réel
- Sauvegarde automatique de l'historique
- Navigation fluide entre les différentes sections
- Informations détaillées pour les adhérents:
  - **Horaires complets**: Planning de tous les cours de la semaine
  - **Modalités d'inscription**: Documents, procédure, cours d'essai gratuit
  - **Tarifs détaillés**: Adultes, enfants, réductions (étudiants, famille, chômeurs)
  - **Cours disponibles**: MMA, BJJ, Grappling, Muay Thai, préparation physique
  - **Informations pratiques**: Contact, localisation, accès, horaires d'accueil
  - **Guide équipement**: Liste complète pour débutants et confirmés

## Captures d'écran

Le chatbot propose une interface moderne avec:
- Un header rouge dégradé
- Des bulles de message personnalisées
- Des options interactives
- Un design dark mode élégant

## Licence

ISC

## Support

Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue ou contribuer au projet.
