import { Interview, AthleteSpotlight } from "./types";

export const INTERVIEWS_DATA: Interview[] = [
  {
    id: "int-7",
    youtubeId: "cW58QXZyU2w",
    title: "Mathieu BODMER Face o’sport, Reportage, sa jeunesse, sa carrière, ses choix, directeur sportif, HAC, Blue Crow.",
    category: "Reportage",
    duration: "1:25:18",
    date: "Juin 2026",
    thumbnailUrl: "https://image.noelshack.com/fichiers/2026/23/6/1780744555-chatgpt-image-6-juin-2026-13-15-47.jpg",
    interviewee: {
      name: "Mathieu BODMER Face o’sport",
      role: "Reportage",
      club: "HAC / Blue Crow"
    }
  },
  {
    id: "int-6",
    youtubeId: "w1V9nK_fSU4",
    title: "Partie 2 Havre Caucriauville Sport, Reportage, deuxième partie du club emblématique du football havrais.",
    category: "Reportage",
    duration: "1:13:06",
    date: "Juin 2026",
    thumbnailUrl: "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-00-28.jpg",
    interviewee: {
      name: "Havre Caucriauville Sport",
      role: "Partie 2",
      club: ""
    }
  },
  {
    id: "int-5",
    youtubeId: "nICCqFu8R5E",
    title: "Havre Caucriauville Sport, Reportage, première partie du club emblématique du football havrais.",
    category: "Reportage",
    duration: "49:15",
    date: "Juin 2026",
    thumbnailUrl: "https://image.noelshack.com/fichiers/2026/23/6/1780746199-chatgpt-image-6-juin-2026-13-43-13.jpg",
    interviewee: {
      name: "Havre Caucriauville Sport",
      role: "Reportage",
      club: ""
    }
  },
  {
    id: "int-4",
    youtubeId: "Q05dA7_Ahes",
    title: "Plongez au cœur du club de Frileuse.",
    category: "Reportage",
    duration: "1:17:36",
    date: "Mars 2026",
    thumbnailUrl: "https://image.noelshack.com/fichiers/2026/23/6/1780743752-chatgpt-image-6-juin-2026-13-02-22.jpg",
    interviewee: {
      name: "Club de Frileuse (Le Havre)",
      role: "Reportage",
      club: ""
    }
  }
];

export const SPOTLIGHT_ATHLETES: AthleteSpotlight[] = [
  {
    id: "spot-1",
    name: "Vikash Dhorasoo",
    category: "anciens",
    sport: "Football",
    role: "Légende du HAC & International Français",
    period: "Années 1993 - 2007",
    bio: "Formé au Havre Athletic Club (HAC), Vikash a marqué sa génération par son sens de la passe et sa technique soyeuse. Il incarne la réussite du centre de formation havrais au plus haut niveau.",
    achievements: [
      "Formé au Havre Athletic Club (HAC)",
      "Finaliste de la Coupe du Monde 2006",
      "Double champion de France avec Lyon"
    ],
    imageUrl: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=400&q=80",
    likes: 142
  },
  {
    id: "spot-2",
    name: "Althea Belmont",
    category: "moment",
    sport: "Sailing / Voile",
    role: "Skipper de Course au Large",
    bio: "Une navigatrice havraise exceptionnelle qui défie les éléments. Elle navigue avec fierté sous les couleurs de la cité océane lors des compétitions nationales majeures.",
    achievements: [
      "Top 5 Transat Jacques Vabre",
      "Vainqueur de la Solo Normandie",
      "Formatrice à la Ligue de Voile du Havre"
    ],
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80",
    likes: 98
  },
  {
    id: "spot-3",
    name: "Moussa Diakité",
    category: "talents",
    sport: "Basketball",
    role: "Espoir de Pro B",
    bio: "Un meneur de jeu vif et créatif qui fait les beaux jours du basketball havrais. Son ascension fulgurante inspire tous les jeunes des quartiers du Havre.",
    achievements: [
      "Meilleur marqueur espoir Région",
      "Champion départemental U18",
      "Sélectionné au Camp National All-Star"
    ],
    imageUrl: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=400&q=80",
    likes: 115
  },
  {
    id: "spot-4",
    name: "HAC Foot Féminin",
    category: "clubs",
    sport: "Football",
    role: "Club Féminin d'Élite",
    bio: "La section féminine du Havre Athletic Club continue de briller au plus haut échelon national (D1 Arkema), prouvant que Le Havre est une terre d'excellence pour le football de demain.",
    achievements: [
      "Maintien solide en D1 Arkema",
      "Infrastructures de formation de pointe",
      "Plus de 150 licenciées locales dévouées"
    ],
    imageUrl: "https://images.unsplash.com/photo-1543326114-148a1eaa5142?auto=format&fit=crop&w=400&q=80",
    likes: 210
  },
  {
    id: "spot-5",
    name: "Yannis 'Iron' Dubois",
    category: "histoires",
    sport: "Handisport / Athlétisme",
    role: "Coureur de fond & Conférencier inspirant",
    bio: "Après un grave accident de sport, Yannis s'est reconstruit grâce à la course à pied handisport. Aujourd'hui, il court des marathons et transmet sa rage de vivre dans les écoles havraises.",
    achievements: [
      "Finisher du Marathon de Seine-Maritime",
      "Ambassadeur de l'inclusion par le sport",
      "Médaillé de bronze aux championnats régionaux handisport"
    ],
    imageUrl: "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=400&q=80",
    likes: 345
  }
];

export const CAROUSEL_IMAGES = [
  {
    url: "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-07-07.jpg",
    title: "Média Sportif",
    description: "Raconter les récits"
  },
  {
    url: "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-02-22.jpg",
    title: "Club de Frileuse",
    description: "Plongez au cœur du sport havrais"
  },
  {
    url: "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-00-28.jpg",
    title: "Notre Passion",
    description: "La ferveur Havraise"
  },
  {
    url: "https://image.noelshack.com/fichiers/2026/23/6/1780744384-chatgpt-image-6-juin-2026-13-12-57.jpg",
    title: "Terrains de Jeu",
    description: "Faire vibrer le sport local"
  },
  {
    url: "https://image.noelshack.com/fichiers/2026/23/6/1780744555-chatgpt-image-6-juin-2026-13-15-47.jpg",
    title: "Le Havre Unifié",
    description: "Unis par la passion"
  }
];
