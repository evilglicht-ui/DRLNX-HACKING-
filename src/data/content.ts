export interface ServiceItem {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  icon: 'shield' | 'network' | 'lock' | 'graduation';
}

export interface LabChallenge {
  id: string;
  code: string;
  category: string;
  difficulty: 'Débutant' | 'Intermédiaire';
  title: string;
  description: string;
  artifact: string;
  placeholder: string;
  hint: string;
  answer: string;
  explanation: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'pentest',
    index: '01',
    category: 'Analyse',
    title: 'Pentest éthique',
    description:
      "Découvrir les méthodes de test d'intrusion dans un cadre autorisé et documenter les vulnérabilités de manière responsable.",
    icon: 'shield',
  },
  {
    id: 'network',
    index: '02',
    category: 'Infrastructure',
    title: 'Sécurité réseau',
    description:
      'Comprendre les réseaux, leurs points faibles et les bonnes pratiques de segmentation, filtrage et surveillance.',
    icon: 'network',
  },
  {
    id: 'privacy',
    index: '03',
    category: 'Confidentialité',
    title: 'Protection des données',
    description:
      'Maîtriser le chiffrement, les sauvegardes, la gestion des accès et les fondamentaux de la protection de la vie privée.',
    icon: 'lock',
  },
  {
    id: 'training',
    index: '04',
    category: 'Apprentissage',
    title: 'Formation pratique',
    description:
      'Développer des réflexes défensifs durables grâce à des exercices progressifs et des scénarios pédagogiques guidés.',
    icon: 'graduation',
  },
];

export const LAB_CHALLENGES: LabChallenge[] = [
  {
    id: 'lab-001',
    code: 'LAB 01',
    category: 'Cryptographie',
    difficulty: 'Débutant',
    title: 'Le message masqué',
    description:
      'Décode ce texte encodé en Base64 pour retrouver le mot-clé du laboratoire.',
    artifact: 'U0VDVVJF',
    placeholder: 'Ex. MOT_CLE',
    hint: "Le Base64 n'est pas un chiffrement : il transforme des octets en caractères ASCII lisibles. Chaque bloc de 4 caractères représente 3 octets.",
    answer: 'SECURE',
    explanation:
      'Exact : U0VDVVJF se décode en « SECURE ». Retenez que le Base64 encode des données mais ne les protège pas.',
  },
  {
    id: 'lab-002',
    code: 'LAB 02',
    category: 'Hygiène numérique',
    difficulty: 'Débutant',
    title: 'Mot de passe robuste',
    description:
      'Parmi ces trois exemples pédagogiques, recopie le mot de passe offrant la meilleure résistance.',
    artifact: '123456   ·   drlnx2026   ·   V!olet-7_Route#92',
    placeholder: 'Collez le mot de passe choisi',
    hint: 'Un mot de passe solide combine longueur (14+ caractères), majuscules, minuscules, chiffres et symboles imprévisibles.',
    answer: 'V!OLET-7_ROUTE#92',
    explanation:
      "Bien joué : V!olet-7_Route#92 mêle longueur élevée et diversité de caractères, ce qui augmente drastiquement le coût d'une attaque par force brute.",
  },
  {
    id: 'lab-003',
    code: 'LAB 03',
    category: 'Sécurité Web',
    difficulty: 'Intermédiaire',
    title: 'Le réflexe du navigateur',
    description:
      "Quel protocole indiqué dans la barre d'adresse confirme qu'une connexion web est chiffrée via TLS ?",
    artifact: 'Indice : protocole web sécurisé (5 lettres)',
    placeholder: 'Ex. HTTP',
    hint: 'Ajoutez la lettre correspondant à « Secure » à la fin du protocole web standard.',
    answer: 'HTTPS',
    explanation:
      'Parfait : HTTPS chiffre les échanges entre le navigateur et le serveur grâce à TLS, empêchant l’écoute passive sur le réseau.',
  },
];

export const HERO_TYPED_LINES = [
  'Analyse des risques en cours...',
  'Renforcement des défenses activé.',
  'Bienvenue dans le laboratoire DRLNX.',
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  help: [
    'Commandes disponibles :',
    '  whoami   — Afficher le profil éthique',
    '  mission  — Consulter les principes directeurs',
    '  ethics   — Lire la règle fondamentale',
    '  labs     — Lister les exercices locaux',
    '  date     — Afficher la date locale',
    '  clear    — Nettoyer le terminal',
  ],
  whoami: ['ethical_security_learner'],
  mission: [
    '→ Apprendre de manière responsable',
    '→ Tester uniquement avec autorisation explicite',
    '→ Protéger les personnes et les systèmes',
  ],
  ethics: [
    'Règle fondamentale : ne testez jamais un site, un réseau ou un appareil sans autorisation claire.',
    'Apprenez exclusivement dans des laboratoires conçus pour l’entraînement.',
  ],
  labs: [
    'LAB 01 · Cryptographie — Le message masqué (Base64)',
    'LAB 02 · Hygiène numérique — Mot de passe robuste',
    'LAB 03 · Sécurité Web — Le réflexe du navigateur',
  ],
};
