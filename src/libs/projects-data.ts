import type { StaticImageData } from "next/image";
import ipponHome from "../../public/assets/images/ippon.jpg";
import ipponModes from "../../public/assets/images/ippon-modes.jpg";
import terminalDocs from "../../public/assets/images/documentation_terminal.png";
import footballForm from "../../public/assets/images/football2.png";
import footballResult from "../../public/assets/images/football3.png";
import studioHome from "../../public/assets/images/Studio.png";
import studioDetails from "../../public/assets/images/Studio2.png";

// =========================
// TYPES
// =========================

export interface Project {
  id: number;
  title: string;
  role: string;
  description: string;
  fullDescription: string;
  loadingNotice?: string;
  image: string;
  tech: string[];
  features: string[];
  challenges?: string;
  screenshots?: StaticImageData[];
  liveUrl?: string;
  githubUrl?: string;
}

// =========================
// DATA
// =========================

export const PROJECTS: Project[] = [
  {
    id: 7,
    title: "IPPON (Anime Duel)",
    role: "Conception et pilotage technique du projet full-stack",
    description:
      "Quiz d’anime compétitif avec duels en temps réel, réponses libres et mode solo classé.",
    fullDescription:
      "IPPON est un jeu de quiz d’anime en ligne. Deux joueurs peuvent se défier dans un salon privé en sept manches, sans QCM : chaque réponse est saisie librement et évaluée selon un barème. Un mode solo classé, Number 1, permet de progresser dans le catalogue et de défendre son rang au fil des saisons. L’application est hébergée sur Cloudflare, avec un backend serverless, une base D1 et des Durable Objects pour coordonner l’état des duels en temps réel.",
    image: "/assets/images/ippon.jpg",
    tech: [
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Cloudflare Durable Objects",
      "Cloudflare D1",
      "WebSocket",
      "OAuth 2.0 (Google)",
      "Vite",
    ],
    features: [
      "Duels privés à deux joueurs avec invitation par lien",
      "Sept manches avec réponses libres et verdict justifié",
      "Synchronisation en temps réel des parties et des scores",
      "Mode solo classé Number 1 avec classement saisonnier",
      "Connexion sécurisée avec Google et espace joueur",
      "Catalogue thématique avec gestion des questions et des seuils anti-spoiler",
    ],
    challenges:
      "Synchroniser les états de partie et les réponses des joueurs sans dépendre d’un serveur traditionnel, garantir la cohérence des scores et gérer les reconnexions. Concevoir un barème qui accepte les variantes légitimes de réponses libres tout en refusant les confusions, structurer un catalogue évolutif et tester les migrations, la persistance et les scénarios multijoueur avant le déploiement.",
    screenshots: [
      ipponHome,
      ipponModes,
    ],
    liveUrl: "https://anime-duel-production.oscarmoyede.workers.dev/",
  },
  {
    id: 6,
    title: "Level Up",
    role: "Conception et développement full-stack",
    description:
      "Plateforme e-learning permettant de suivre des formations en ligne, de consulter des modules vidéo et de suivre sa progression.",
    fullDescription:
      "Level Up est une mini-plateforme d’apprentissage en ligne qui permet aux apprenants de parcourir un catalogue de formations, de consulter le détail des cours et de suivre leur progression au fil des modules. L’application comprend une authentification par JWT, une bibliothèque personnelle, la gestion des favoris et un lecteur de modules avec sélection de pistes audio et sous-titres. L’API s’appuie sur une base PostgreSQL et Prisma pour organiser les cours, les modules et les inscriptions.",
    image: "/assets/images/level-up.png",
    loadingNotice: "Le serveur peut mettre environ 1 à 1 min 30 à démarrer lors de la première visite, car l’API est hébergée sur une offre gratuite. Si le chargement prend un peu de temps, patientez quelques instants.",
    tech: [
      "Angular 22",
      "Tailwind CSS v4",
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "Prisma 7",
      "JWT",
      "Docker",
    ],
    features: [
      "Inscription, connexion et déconnexion avec authentification JWT",
      "Catalogue avec recherche et filtres par langue et niveau",
      "Fiches de cours avec modules présentés dans l’ordre",
      "Lecteur de modules vidéo avec choix de piste audio et sous-titres",
      "Suivi de progression et validation des modules terminés",
      "Passage automatique au module suivant",
      "Bibliothèque personnelle avec tri, filtres, pagination et favoris",
      "API Express avec TypeScript, Prisma et PostgreSQL",
    ],
    challenges:
      "Assurer la cohérence du parcours utilisateur à travers l’authentification et les redirections, sans perdre la destination initialement demandée. Synchroniser les inscriptions, les modules terminés, les favoris et la progression entre les différentes interfaces. Concevoir un lecteur respectant les règles d’accès et d’enchaînement des modules, puis résoudre les problèmes de configuration et de performances apparus lors du déploiement séparé du frontend, de l’API et de la base de données.",
    liveUrl: "https://elearning-kappa-one.vercel.app",
    githubUrl: "https://github.com/odounlami/elearning",
  },
  {
    id: 1,
    title: "Terminal Web Interactif",
    role: "Développeur Frontend",
    description:
      "Interface de terminal moderne et entièrement interactive intégrée dans le navigateur.",
    fullDescription:
      "Un terminal web dynamique construit avec Next.js et Tailwind CSS, offrant une expérience proche d’un terminal natif directement dans le navigateur. Le projet inclut un moteur de commandes personnalisées, un historique complet, l’autocomplétion, une documentation intégrée, ainsi qu’une structure modulaire permettant d’ajouter facilement de nouvelles commandes. L’objectif est de créer une interface réactive, immersive et extensible, destinée à démontrer des compétences avancées en développement frontend.",
    image: "/assets/images/terminal.png",
    tech: ["Next.js ", "React", "Tailwind CSS", "TypeScript"],
    features: [
      "Moteur de commandes personnalisées",
      "Historique de commandes avec navigation",
      "Autocomplétion intelligente",
      "Documentation intégrée",
      "Scroll automatique contextuel",
    ],
    challenges:
      "Le défi principal a été de gérer correctement les effets liés au scroll et au rendu dynamique des lignes de terminal, tout en assurant une UX cohérente et fluide lors de l'exécution des commandes.",
    screenshots: [terminalDocs],
    liveUrl: "https://terminal-six-blush.vercel.app/",
    githubUrl: "https://github.com/odounlami/terminal",
  },
  {
    id: 2,
    title: "Générateur de Pronostics IA",
    role: "Développeur Full-Stack (Front-End oriented)",
    description:
      "Application générant des coupons de pronostics personnalisés selon le budget et les cotes souhaitées.",
    fullDescription:
      "Une application intelligente qui prend en entrée le budget de l'utilisateur et la cote désirée pour générer automatiquement des pronostics optimisés.",
    image: "/assets/images/football.png",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "IA"],
    features: [
      "Saisie dynamique du budget et des cotes",
      "Génération automatique de coupons de pronostics",
      "Interface responsive et intuitive",
      "Conseils de jeu responsable intégrés",
    ],
    challenges:
      "Optimiser les combinaisons générées par l'IA pour qu'elles respectent le budget et la cote tout en restant réalistes, et maintenir la performance avec des requêtes fréquentes à l'API.",
    screenshots: [
      footballForm,
      footballResult,
    ],
    liveUrl: "https://football-generateur.vercel.app/",
    githubUrl: "https://github.com/odounlami/FootballGenerateur",
  },

 {
    id: 3,
    title: "ArchRoot",
    role: "Développeur Front-End",
    description:
      "Site vitrine pour un studio d'architecture et d'aménagement d'intérieur (interface en anglais).",
    fullDescription:
      "Une interface moderne mettant en valeur les projets du studio, avec galerie dynamique, informations détaillées sur les réalisations et responsive design adapté à tous les écrans.",
    image:
      "/assets/images/Studio.png",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Responsive Design"],
    features: [
      "Galerie interactive des projets d'aménagement",
      "Navigation fluide et responsive",
      "Sections détaillées pour chaque projet",
      "Animations légères pour l'expérience utilisateur",
    ],
    challenges:
      "Organiser une présentation visuelle des projets de manière élégante tout en maintenant un temps de chargement optimal et une compatibilité mobile complète.",   
    screenshots: [studioHome, studioDetails],
    liveUrl: "https://archroot.netlify.app/",
    githubUrl: "https://github.com/odounlami/architecture-studio",
  },

  {
    id: 4,
    title: "La Maison",
    role: "Développeur Front-End",
    description:
      "Site vitrine pour un restaurant avec menu interactif et informations pratiques.",
    fullDescription:
      "Un site responsive présentant le restaurant, son menu, ses horaires et son emplacement, avec une interface attractive et facile à naviguer pour les clients potentiels.",
    image: "/assets/images/Restaurant.png",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Responsive Design"],
    features: [
      "Affichage dynamique du menu avec sections et images",
      "Carte interactive et informations de contact",
      "Animations d'apparition et transitions fluides",
      "Design orienté conversion et expérience client",
    ],
    challenges:
      "Créer une interface claire et appétissante qui reflète l'identité du restaurant tout en restant légère et rapide à charger sur mobile et desktop.",
    liveUrl: "https://mmaison.netlify.app/",
    githubUrl: "https://github.com/odounlami/restaurant-app",
  },
{
  id: 5,
  title: "Mindsync",
  role: "Développeur Full Stack",
  description:
    "Jeu multijoueur temps réel basé sur la synchronisation mentale entre joueurs.",
  fullDescription:
    "Mindsync est un jeu multijoueur en temps réel où les joueurs doivent écrire le même mot à partir d’un mot de référence donné par le serveur. Chaque round est chronométré et les points sont attribués uniquement en cas de synchronisation parfaite entre au moins deux joueurs. Le projet met l’accent sur la gestion d’état en temps réel, la synchronisation des timers côté client et serveur, ainsi que la gestion robuste des connexions et déconnexions.",
  image:
    "/assets/images/mindsync.png",
  tech: ["Next.js", "TypeScript", "Node.js", "WebSocket (ws)", "Render"],
  features: [
    "Parties multijoueur en temps réel (2 à 4 joueurs)",
    "Timer synchronisé côté serveur et client",
    "Mot de référence unique à chaque round",
    "Système de score basé sur la synchronisation",
    "Gestion des départs en cours de partie",
  ],
  challenges:
    "Gérer la synchronisation des états et des timers en temps réel via WebSocket tout en assurant la stabilité lors des connexions et déconnexions des joueurs.",
  liveUrl: "https://mindsync-mu.vercel.app/",
}
  // {
  //   id: 6,
  //   title: "Real Estate CRM",
  //   role: "Développeur Full Stack",
  //   description:
  //     "CRM immobilier avec géolocalisation et visites virtuelles 360°.",
  //   fullDescription:
  //     "Système CRM complet pour agences immobilières incluant la géolocalisation, les visites virtuelles 360° et un système de gestion des leads intelligent.",
  //   image:
  //     "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
  //   tech: ["Angular", "Laravel", "MySQL", "Mapbox", "Three.js"],
  //   features: [
  //     "Visites virtuelles 360°",
  //     "Carte interactive avec géolocalisation",
  //     "Gestion automatisée des leads",
  //     "Système de rendez-vous intégré",
  //     "Rapports et analytics",
  //   ],
  //   challenges:
  //     "Optimiser le chargement des visites 360° haute résolution pour une expérience fluide même sur mobile.",
  //   liveUrl: "#",
  //   githubUrl: "#",
  // },
];

// Fonction helper pour récupérer un projet par ID
export function getProjectById(id: number): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
