import type { ToolDefinition } from '../types/textilo';

export const TOOLS: ToolDefinition[] = [
  {
    id: 'compteur',
    slug: 'compteur',
    name: 'Compteur de texte',
    shortName: 'Compteur',
    category: 'Analyse',
    tagline: 'Comptez mots, caractères, phrases et paragraphes en direct.',
    description:
      'Analysez instantanément la longueur et la structure de n’importe quel texte : nombre de mots, caractères avec ou sans espaces, phrases, paragraphes et temps de lecture.',
    keywords: ['compteur', 'mots', 'caractères', 'phrases', 'paragraphes', 'statistiques', 'lecture'],
    features: [
      'Comptage des mots en temps réel',
      'Caractères avec et sans espaces',
      'Nombre de phrases et de paragraphes',
      'Copie rapide du rapport statistique',
    ],
  },
  {
    id: 'nettoyeur',
    slug: 'nettoyeur',
    name: 'Nettoyeur de texte',
    shortName: 'Nettoyeur',
    category: 'Mise en forme',
    tagline: 'Supprimez espaces superflus, lignes vides et anomalies.',
    description:
      'Épurez automatiquement les textes copiés depuis un PDF, un e-mail ou une page web en supprimant les espaces doubles, tabulations, retraits et lignes vides.',
    keywords: ['nettoyeur', 'espaces', 'lignes vides', 'paragraphes', 'propre', 'formater'],
    features: [
      'Suppression des espaces en début et fin de ligne',
      'Réduction des espaces multiples',
      'Suppression des lignes vides',
      'Normalisation propre des paragraphes',
    ],
  },
  {
    id: 'convertisseur',
    slug: 'convertisseur',
    name: 'Convertisseur de texte',
    shortName: 'Convertisseur',
    category: 'Transformation',
    tagline: 'Passez en majuscules, minuscules ou casse titre en un clic.',
    description:
      'Modifiez la casse de vos titres, articles ou listes sans tout retaper : tout en majuscules, tout en minuscules, première lettre ou chaque mot en majuscule.',
    keywords: ['convertisseur', 'majuscules', 'minuscules', 'casse', 'titre', 'capitalisation'],
    features: [
      'Conversion complète en MAJUSCULES',
      'Conversion complète en minuscules',
      'Première lettre en majuscule',
      'Chaque mot en majuscule (Casse Titre)',
    ],
  },
  {
    id: 'comparateur',
    slug: 'comparateur',
    name: 'Comparateur de texte',
    shortName: 'Comparateur',
    category: 'Vérification',
    tagline: 'Repérez visuellement les ajouts et suppressions entre deux versions.',
    description:
      'Confrontez deux versions d’un document, d’un contrat ou d’un article et visualisez instantanément chaque mot ou ligne ajouté, supprimé ou conservé.',
    keywords: ['comparateur', 'diff', 'différences', 'ajouts', 'suppressions', 'versions'],
    features: [
      'Comparaison simultanée de deux zones de texte',
      'Mise en évidence des ajouts et suppressions',
      'Mode ligne par ligne ou mot à mot',
      'Taux de similitude et export du comparatif',
    ],
  },
  {
    id: 'qrcode',
    slug: 'qrcode',
    name: 'Générateur de QR Code',
    shortName: 'QR Code',
    category: 'Partage',
    tagline: 'Créez et téléchargez un QR code PNG depuis un texte ou une URL.',
    description:
      'Transformez instantanément une adresse web, un message, un contact ou une note en QR code haute résolution téléchargeable au format PNG.',
    keywords: ['qr code', 'qrcode', 'lien', 'url', 'png', 'générateur', 'télécharger'],
    features: [
      'Génération instantanée depuis texte ou URL',
      'Choix de résolution et de couleur',
      'Téléchargement direct en image PNG',
      'Copie rapide du contenu encodé',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Général' | 'Outils' | 'Confidentialité';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-textilo',
    category: 'Général',
    question: "Qu'est-ce que TEXTILO ?",
    answer:
      "TEXTILO est une boîte à outils numérique gratuite dédiée à la manipulation de texte et à la création de QR codes. Elle réunit cinq utilitaires essentiels — compteur de texte, nettoyeur, convertisseur de casse, comparateur de différences et générateur de QR code — dans une interface claire accessible depuis ordinateur et téléphone.",
  },
  {
    id: 'are-tools-free',
    category: 'Général',
    question: 'Les outils sont-ils gratuits ?',
    answer:
      'Oui, l’ensemble des cinq outils proposés sur TEXTILO est entièrement gratuit, sans limite artificielle de volume sur les usages courants et sans abonnement payant.',
  },
  {
    id: 'account-required',
    category: 'Général',
    question: 'Faut-il créer un compte ?',
    answer:
      'Non. Aucune inscription ni connexion n’est requise pour utiliser les outils de TEXTILO. Vous ouvrez la page et travaillez immédiatement sur vos textes.',
  },
  {
    id: 'how-to-count',
    category: 'Outils',
    question: 'Comment compter les mots ?',
    answer:
      'Ouvrez l’outil « Compteur de texte », puis collez ou tapez votre texte dans la zone prévue. Le nombre de mots, de caractères (avec et sans espaces), de phrases et de paragraphes se met à jour instantanément au fil de la frappe. Vous pouvez copier les résultats en un clic.',
  },
  {
    id: 'how-to-clean',
    category: 'Outils',
    question: 'Comment nettoyer un texte ?',
    answer:
      'Sélectionnez le « Nettoyeur de texte », collez votre contenu (par exemple issu d’un PDF ou d’un e-mail), cochez les règles souhaitées (suppression des espaces doubles, des lignes vides, des espaces en début/fin de ligne, normalisation des paragraphes) et cliquez sur « Nettoyer le texte » puis sur « Copier le résultat ».',
  },
  {
    id: 'how-to-compare',
    category: 'Outils',
    question: 'Comment comparer deux textes ?',
    answer:
      'Dans le « Comparateur de texte », collez la première version dans le champ de gauche (Texte original) et la seconde version dans le champ de droite (Texte modifié). Les différences apparaissent automatiquement : les suppressions sont signalées en rouge avec le symbole (-) et les ajouts en vert avec le symbole (+).',
  },
  {
    id: 'how-to-download-qr',
    category: 'Outils',
    question: 'Comment télécharger un QR code ?',
    answer:
      'Rendez-vous dans le « Générateur de QR Code », saisissez votre texte ou votre URL, choisissez éventuellement la taille et la couleur, puis cliquez sur « Télécharger en PNG ». L’image est générée directement sur votre appareil sans passer par un serveur externe.',
  },
  {
    id: 'data-saved',
    category: 'Confidentialité',
    question: 'Mes textes sont-ils enregistrés ?',
    answer:
      'Non. Tous les traitements (comptage, nettoyage, conversion, comparaison et génération de QR code) s’exécutent localement dans la mémoire de votre navigateur. Vos textes ne sont ni envoyés vers un serveur distant, ni conservés dans une base de données. Dès que vous fermez ou effacez l’outil, le contenu disparaît.',
  },
  {
    id: 'mobile-support',
    category: 'Général',
    question: 'TEXTILO fonctionne-t-il sur téléphone ?',
    answer:
      'Oui. L’interface est conçue pour s’adapter automatiquement aux écrans de smartphones Android, d’iPhone, de tablettes et d’ordinateurs de bureau, avec des boutons tactiles confortables et une navigation fluide.',
  },
  {
    id: 'report-issue',
    category: 'Général',
    question: 'Comment signaler un problème ?',
    answer:
      'Vous pouvez utiliser la page « Signaler un problème » accessible depuis le pied de page. Le formulaire vérifie les informations saisies et génère un récapitulatif structuré enregistrable localement ou copiable pour être transmis au responsable du site.',
  },
];

export const ADVANTAGES = [
  {
    number: '01',
    title: 'Traitement local dans le navigateur',
    description:
      'Vos textes sont analysés et transformés directement sur votre appareil, sans transfert vers un serveur tiers et sans conservation de vos écrits.',
  },
  {
    number: '02',
    title: 'Accès immédiat et gratuit',
    description:
      'Aucune création de compte, aucun mot de passe à retenir et aucun abonnement. Les cinq outils sont prêts dès l’ouverture de la page.',
  },
  {
    number: '03',
    title: 'Précision typographique',
    description:
      'Comptage rigoureux compatible avec les accents français, les apostrophes typographiques et les sauts de paragraphe.',
  },
  {
    number: '04',
    title: 'Confort sur mobile et ordinateur',
    description:
      'Interface légère pensée pour les téléphones Android, iPhone, tablettes et grands écrans, avec des actions rapides Copier et Télécharger.',
  },
];

export const USAGE_STEPS = [
  {
    step: '01',
    title: 'Choisissez votre outil',
    description:
      'Utilisez la barre de recherche sur l’accueil ou sélectionnez directement l’un des cinq modules : compteur, nettoyeur, convertisseur, comparateur ou QR code.',
  },
  {
    step: '02',
    title: 'Saisissez ou collez votre contenu',
    description:
      'Déposez votre texte ou votre lien dans la zone dédiée. Le résultat s’affiche instantanément ou en un clic selon l’outil choisi.',
  },
  {
    step: '03',
    title: 'Copiez ou téléchargez le résultat',
    description:
      'Récupérez votre texte nettoyé, vos statistiques, votre comparatif ou votre QR code en image PNG prête à l’emploi.',
  },
];
