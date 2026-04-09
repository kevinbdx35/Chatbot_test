import ChatBot from 'react-chatbotify'
import './App.css'

const flow = {
  start: {
    message: "Bienvenue sur le chatbot de notre association MMA! Je suis votre assistant virtuel. Comment puis-je vous aider aujourd'hui?",
    options: [
      "Horaires des cours",
      "Inscription et adhésion",
      "Tarifs",
      "Types de cours",
      "Contact et localisation",
      "Équipement nécessaire"
    ],
    path: "process_choice"
  },

  process_choice: {
    path: (params) => {
      const choice = params.userInput;
      if (choice === "Horaires des cours") return "horaires";
      if (choice === "Inscription et adhésion") return "inscription";
      if (choice === "Tarifs") return "tarifs";
      if (choice === "Types de cours") return "cours";
      if (choice === "Contact et localisation") return "contact";
      if (choice === "Équipement nécessaire") return "equipement";
      return "start";
    }
  },

  horaires: {
    message: "📅 Horaires des cours:\n\n**LUNDI**\n• 18h00-19h30: MMA Débutants\n• 19h30-21h00: MMA Avancés\n\n**MARDI**\n• 18h00-19h30: BJJ (Tous niveaux)\n• 19h30-21h00: Grappling\n\n**MERCREDI**\n• 18h00-19h30: Striking & Muay Thai\n• 19h30-21h00: MMA Compétition\n\n**JEUDI**\n• 18h00-19h30: BJJ (Tous niveaux)\n• 19h30-21h00: MMA Technique\n\n**VENDREDI**\n• 18h00-19h30: Sparring libre\n• 19h30-21h00: Préparation physique\n\n**SAMEDI**\n• 10h00-12h00: Open Mat\n• 14h00-16h00: Cours enfants/ados",
    options: ["Cours enfants", "Cours adultes", "Retour au menu"],
    path: "process_horaires"
  },

  process_horaires: {
    message: (params) => {
      if (params.userInput === "Cours enfants") {
        return "👶 Cours ENFANTS/ADOS (8-16 ans):\n\n• Samedi: 14h00-16h00\n• Mercredi: 16h00-17h30 (vacances scolaires)\n\nInitiation au MMA, discipline, respect et confiance en soi!\n\nEncadrement par des instructeurs diplômés d'État.";
      } else if (params.userInput === "Cours adultes") {
        return "💪 Cours ADULTES (+16 ans):\n\nTous niveaux acceptés!\n• Débutants: introduction aux fondamentaux\n• Intermédiaires: perfectionnement technique\n• Avancés: préparation compétition\n\nEssai gratuit pour le premier cours!";
      }
      return "Je comprends uniquement les options proposées, merci de cliquer un bouton.";
    },
    options: ["Retour au menu"],
    path: "start"
  },

  inscription: {
    message: "📝 INSCRIPTION & ADHÉSION:\n\n**Documents nécessaires:**\n• Certificat médical (obligatoire)\n• Photo d'identité\n• Attestation d'assurance\n• Pièce d'identité\n• Autorisation parentale (mineurs)\n\n**Procédure:**\n1. Cours d'essai gratuit\n2. Remplir le formulaire d'inscription\n3. Fournir les documents\n4. Paiement de la cotisation\n\n**Inscriptions ouvertes toute l'année!**",
    options: ["Cours d'essai", "Documents requis", "Retour au menu"],
    path: "process_inscription"
  },

  process_inscription: {
    message: (params) => {
      if (params.userInput === "Cours d'essai") {
        return "🎯 COURS D'ESSAI GRATUIT:\n\n• Venez essayer gratuitement!\n• Aucun engagement\n• Matériel prêté pour l'essai\n• Tous niveaux bienvenus\n\nRéservez par téléphone ou email.\nN'oubliez pas une tenue de sport!";
      } else if (params.userInput === "Documents requis") {
        return "📄 DOCUMENTS OBLIGATOIRES:\n\n1. Certificat médical de non contre-indication à la pratique du MMA (< 1 an)\n2. Questionnaire de santé\n3. Photo d'identité récente\n4. Attestation d'assurance sport\n\nPour les mineurs:\n• Autorisation parentale signée\n• Copie pièce d'identité du tuteur légal";
      }
      return "Je comprends uniquement les options proposées, merci de cliquer un bouton.";
    },
    options: ["Retour au menu"],
    path: "start"
  },

  tarifs: {
    message: "💰 TARIFS 2025-2026:\n\n**ADULTES:**\n• Forfait annuel: 450€\n• Forfait semestriel: 250€\n• Carte 10 cours: 120€\n• Cours à l'unité: 15€\n\n**ENFANTS/ADOS:**\n• Forfait annuel: 350€\n• Forfait semestriel: 200€\n\n**OPTIONS:**\n• +50€ licence FFMMA (compétiteurs)\n• -10% tarif étudiant/chômeur\n• -20% 2ème membre de la famille",
    options: ["Moyens de paiement", "Réductions", "Retour au menu"],
    path: "process_tarifs"
  },

  process_tarifs: {
    message: (params) => {
      if (params.userInput === "Moyens de paiement") {
        return "💳 MOYENS DE PAIEMENT:\n\n• Espèces\n• Chèque bancaire\n• Virement bancaire\n• Carte bancaire (au club)\n• Paiement en 3x sans frais (forfait annuel)\n• Chèques vacances acceptés\n• Coupons sport acceptés";
      } else if (params.userInput === "Réductions") {
        return "🎁 RÉDUCTIONS DISPONIBLES:\n\n• Étudiants (-10%): sur présentation carte étudiante\n• Demandeurs d'emploi (-10%): justificatif < 3 mois\n• Famille (-20% à partir du 2ème membre)\n• Parrainage: 1 mois offert au parrain\n\nLes réductions ne sont pas cumulables.";
      }
      return "Je comprends uniquement les options proposées, merci de cliquer un bouton.";
    },
    options: ["Retour au menu"],
    path: "start"
  },

  cours: {
    message: "🥋 TYPES DE COURS PROPOSÉS:\n\n• **MMA (Mixed Martial Arts)**: Complet, pieds-poings-sol\n• **BJJ (Brazilian Jiu-Jitsu)**: Combat au sol, soumissions\n• **Grappling**: Lutte et projections\n• **Striking/Muay Thai**: Frappes debout\n• **Préparation physique**: Cardio, force, endurance\n• **Sparring**: Mise en pratique contrôlée\n• **Open Mat**: Entraînement libre",
    options: ["En savoir plus MMA", "En savoir plus BJJ", "Autres disciplines", "Retour au menu"],
    path: "process_cours"
  },

  process_cours: {
    message: (params) => {
      if (params.userInput === "En savoir plus MMA") {
        return "🥊 COURS MMA COMPLET:\n\n**Contenu:**\n• Striking: coups de pied/poing\n• Clinch et projections\n• Combat au sol (grappling)\n• Transitions debout/sol\n• Stratégie et tactique\n\n**Niveaux:**\n• Débutant: fondamentaux\n• Intermédiaire: combinaisons\n• Avancé: sparring et compétition\n\nEncadrement par des coaches diplômés BPJEPS.";
      } else if (params.userInput === "En savoir plus BJJ") {
        return "🥋 BRAZILIAN JIU-JITSU:\n\n**Spécialité:**\n• Art martial brésilien\n• Combat au sol\n• Soumissions (étranglements, clés)\n• Système de ceintures (blanche à noire)\n\n**Avantages:**\n• Efficace en self-défense\n• Technique plutôt que force\n• Tous âges et morphologies\n• Progression par grades";
      } else if (params.userInput === "Autres disciplines") {
        return "🎯 AUTRES DISCIPLINES:\n\n**Grappling:**\n• Lutte, contrôle, soumissions\n• Sans le kimono (NoGi)\n\n**Striking/Muay Thai:**\n• Boxe thaïlandaise\n• Coups de poing, pied, genou, coude\n• Excellent cardio\n\n**Préparation physique:**\n• Circuit training\n• Renforcement musculaire\n• Cardio et explosivité";
      }
      return "Je comprends uniquement les options proposées, merci de cliquer un bouton.";
    },
    options: ["Retour au menu"],
    path: "start"
  },

  contact: {
    message: "📍 CONTACT & LOCALISATION:\n\n**Adresse:**\nAssociation MMA Fight Club\n123 Avenue des Sports\n75000 Paris\n\n**Contact:**\n📞 Téléphone: 01 23 45 67 89\n📧 Email: contact@mmaclub.fr\n🌐 Site web: www.mmaclub.fr\n\n**Réseaux sociaux:**\nFacebook: @MMAClubParis\nInstagram: @mmaclub_paris\n\n**Accès:**\n• Métro: Ligne 1, station Sport\n• Bus: Lignes 24, 56\n• Parking gratuit disponible",
    options: ["Horaires d'accueil", "Plan d'accès", "Retour au menu"],
    path: "process_contact"
  },

  process_contact: {
    message: (params) => {
      if (params.userInput === "Horaires d'accueil") {
        return "🕐 HORAIRES D'ACCUEIL:\n\n**Secrétariat:**\n• Lundi-Vendredi: 17h00-21h00\n• Samedi: 9h00-18h00\n• Dimanche: Fermé\n\n**Installations:**\nOuvertes 30 min avant chaque cours et fermées 30 min après.\n\nPour les inscriptions, merci de venir aux heures d'ouverture du secrétariat.";
      } else if (params.userInput === "Plan d'accès") {
        return "🗺️ COMMENT NOUS TROUVER:\n\n**En métro:**\nLigne 1, arrêt \"Sport\" (5 min à pied)\n\n**En bus:**\nLignes 24, 56 - Arrêt \"Gymnase Municipal\"\n\n**En voiture:**\nParking gratuit rue des Athlètes\nEntrée par le portail principal\n\n**À vélo:**\nParc à vélos sécurisé disponible";
      }
      return "Je comprends uniquement les options proposées, merci de cliquer un bouton.";
    },
    options: ["Retour au menu"],
    path: "start"
  },

  equipement: {
    message: "🎒 ÉQUIPEMENT NÉCESSAIRE:\n\n**Pour débuter (minimum):**\n• Short de sport\n• T-shirt/rashguard\n• Protège-dents\n• Coquille (obligatoire)\n\n**Recommandé:**\n• Gants de MMA (4 oz)\n• Protège-tibias\n• Bandes de boxe\n• Kimono de BJJ\n\n**Pour la compétition:**\n• Tout l'équipement ci-dessus\n• Short homologué FFMMA\n• Casque de protection\n\n💡 Matériel disponible à la vente au club avec remise adhérents!",
    options: ["Acheter au club", "Marques recommandées", "Retour au menu"],
    path: "process_equipement"
  },

  process_equipement: {
    message: (params) => {
      if (params.userInput === "Acheter au club") {
        return "🛒 BOUTIQUE DU CLUB:\n\n**Disponible sur place:**\n• Gants MMA: à partir de 40€\n• Protège-tibias: à partir de 30€\n• Protège-dents: 15€\n• Rashguard club: 35€\n• Kimono BJJ: à partir de 80€\n\n**Avantages:**\n✓ -15% pour les adhérents\n✓ Conseils personnalisés\n✓ Essayage sur place\n✓ Produits de qualité sélectionnés";
      } else if (params.userInput === "Marques recommandées") {
        return "⭐ MARQUES RECOMMANDÉES:\n\n**Gants & Protection:**\n• Venum\n• Everlast\n• RDX\n\n**Kimonos BJJ:**\n• Tatami\n• Fuji\n• Scramble\n\n**Rashguards & Vêtements:**\n• Hayabusa\n• Under Armour\n• Bad Boy\n\nNos coachs sont disponibles pour vous conseiller!";
      }
      return "Je comprends uniquement les options proposées, merci de cliquer un bouton.";
    },
    options: ["Retour au menu"],
    path: "start"
  }
}

const settings = {
  general: {
    primaryColor: "#ff4444",
    secondaryColor: "#2d2d2d",
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
    showHeader: true,
    showFooter: true,
    embedded: false
  },
  header: {
    title: "🥊 Assistant MMA",
    showAvatar: true,
    avatar: "https://img.icons8.com/fluency/96/boxing-glove.png"
  },
  chatHistory: {
    storageKey: "mma_chatbot_history"
  },
  chatWindow: {
    showScrollbar: true,
    autoJumpToBottom: true,
    showMessagePrompt: true,
    messagePromptText: "Nouveau message!",
    defaultOpen: false
  },
  tooltip: {
    mode: "CLOSE",
    text: "Besoin d'aide? Cliquez ici!"
  },
  footer: {
    text: "Propulsé par React ChatBotify"
  },
  botBubble: {
    simStream: true,
    streamSpeed: 30
  },
  userBubble: {
    showAvatar: true
  },
  voice: {
    disabled: true
  },
  audio: {
    disabled: true
  }
}

const styles = {
  headerStyle: {
    background: "linear-gradient(135deg, #ff4444 0%, #cc0000 100%)",
    color: "#ffffff",
    padding: "15px"
  },
  chatWindowStyle: {
    backgroundColor: "#1a1a1a"
  },
  bodyStyle: {
    backgroundColor: "#2d2d2d"
  },
  botBubbleStyle: {
    backgroundColor: "#ff4444",
    color: "#ffffff",
    maxWidth: "70%"
  },
  userBubbleStyle: {
    backgroundColor: "#444444",
    color: "#ffffff",
    maxWidth: "70%"
  },
  footerStyle: {
    backgroundColor: "#1a1a1a",
    color: "#888888"
  },
  notificationBadgeStyle: {
    backgroundColor: "#ff4444"
  },
  tooltipStyle: {
    backgroundColor: "#ff4444",
    color: "#ffffff"
  }
}

function App() {
  return (
    <div className="app-container">
      <div className="app-header">
        <h1>ASSOCIATION MMA</h1>
        <p>Votre assistant virtuel pour toutes vos questions sur notre club</p>
      </div>
      <div className="chatbot-container">
        <ChatBot
          flow={flow}
          settings={settings}
          styles={styles}
        />
      </div>
    </div>
  )
}

export default App
