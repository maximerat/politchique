export type StatutCandidature =
  | "declare"
  | "pressenti"
  | "retire"
  | "ecarte";

// Niveau de substance programmatique constaté dans les sources publiques, à
// distinguer du statut de la candidature : une candidature peut être
// officiellement déclarée sans qu'aucune proposition ne soit publiée.
export type NiveauProgramme =
  | "detaille"
  | "thematique"
  | "sommaire"
  | "absent";

export type Candidat = {
  id: string;
  nom: string;
  parti: string;
  partiIcone: string;
  photo: string;
  resume: string;
  statut: StatutCandidature;
  statutDetail: string;
  // Obligatoire : chaque fiche est auditée selon le même critère, afin qu'une
  // absence de programme ne puisse pas passer pour un oubli de renseignement.
  programme: NiveauProgramme;
  programmeDetail?: string;
  source: { label: string; url: string };
};

// Les classes de couleur vivent dans main.css (.fr-statut--*), indexées par la
// clé du statut, pour rester dans la palette bleu / blanc / rouge du site.
export const statutsCandidature: Record<
  StatutCandidature,
  { label: string; icone: string }
> = {
  declare: {
    label: "Candidature déclarée",
    icone: "i-lucide-badge-check",
  },
  pressenti: {
    label: "Candidature pressentie",
    icone: "i-lucide-circle-help",
  },
  retire: {
    label: "Candidature retirée",
    icone: "i-lucide-circle-x",
  },
  ecarte: {
    label: "Hors course",
    icone: "i-lucide-user-minus",
  },
};

// Les trois niveaux signalés au lecteur. « detaille » n'est volontairement pas
// listé ici : un programme publié et structuré n'appelle pas de marqueur.
export const niveauxProgramme: Record<
  Exclude<NiveauProgramme, "detaille">,
  { label: string; icone: string }
> = {
  thematique: {
    label: "Programme mono-thématique",
    icone: "i-lucide-file-search",
  },
  sommaire: {
    label: "Programme sommaire",
    icone: "i-lucide-file-question",
  },
  absent: {
    label: "Aucun programme publié",
    icone: "i-lucide-file-x",
  },
};

export const candidats: Candidat[] = [
  {
    id: "edouard-philippe",
    nom: "Édouard Philippe",
    parti: "Horizons",
    partiIcone: "i-lucide-compass",
    photo: "/photos/edouard-philippe.jpg",
    resume:
      "Synthèse du Manifeste d'Horizons, avec principaux axes programmatiques, sources et positions publiques.",
    statut: "declare",
    statutDetail: "Candidature annoncée le 3 septembre 2024.",
    programme: "detaille",
    source: {
      label: "Horizons — Le Manifeste",
      url: "https://horizonsleparti.fr/le-manifeste/",
    },
  },
  {
    id: "david-lisnard",
    nom: "David Lisnard",
    parti: "Nouvelle Énergie",
    partiIcone: "i-lucide-bolt",
    photo: "/photos/david-lisnard.jpg",
    resume:
      "Synthèse des positions de David Lisnard et de Nouvelle Énergie, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Intention annoncée le 17 janvier 2025, candidature déclarée le 31 mars 2026.",
    programme: "detaille",
    source: {
      label: "Nouvelle Énergie — Programme",
      url: "https://www.nouvelleenergie.fr/",
    },
  },
  {
    id: "gabriel-attal",
    nom: "Gabriel Attal",
    parti: "Renaissance",
    partiIcone: "i-lucide-sun",
    photo: "/photos/gabriel-attal.jpg",
    resume:
      "Synthèse des positions de Gabriel Attal et de Renaissance, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 22 mai 2026 ; le 28 octobre 2026, au 20 h de TF1, il a proposé une « grande primaire des démocrates », rejetée à ce stade par Édouard Philippe.",
    programme: "detaille",
    source: {
      label: "Renaissance — Site officiel",
      url: "https://www.parti-renaissance.fr/",
    },
  },
  {
    id: "jerome-guedj",
    nom: "Jérôme Guedj",
    parti: "Parti socialiste",
    partiIcone: "i-lucide-flower-2",
    photo: "/photos/jerome-guedj.jpg",
    resume:
      "Synthèse neutre des positions de Jérôme Guedj et du Parti socialiste, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidature annoncée le 5 février 2026 hors primaire, puis ralliée le 23 août 2026 à la primaire de l'espace social-démocrate ; cinquième au premier tour du 11 octobre 2026 avec 5,83 % des voix, il s'est retiré et soutient Raphaël Glucksmann.",
    programme: "detaille",
    source: {
      label: "Parti socialiste — Projet",
      url: "https://ressources-militantes.parti-socialiste.fr/assets/pdf/PROJET_PS_V21avril-2.pdf",
    },
  },
  {
    id: "segolene-royal",
    nom: "Ségolène Royal",
    parti: "Parti socialiste",
    partiIcone: "i-lucide-flower-2",
    photo: "/photos/segolene-royal.jpg",
    resume:
      "Synthèse neutre des positions de Ségolène Royal, candidate à la primaire socialiste, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidate à la primaire de l'espace social-démocrate (déclarée le 10 juillet 2026), troisième au premier tour du 11 octobre 2026 avec 7,62 % des voix ; elle s'est retirée et apporte un soutien conditionnel à Raphaël Glucksmann.",
    programme: "sommaire",
    programmeDetail:
      "Plan en cinq points annoncé oralement le 10 juillet 2026 et orientations rapportées par la presse ; aucun document programmatique publié pour cette candidature à ce jour.",
    source: {
      label: "LCP — Annonce de candidature à la primaire socialiste",
      url: "https://lcp.fr/actualites/presidentielle-2027-segolene-royal-annonce-sa-candidature-a-la-primaire-socialiste",
    },
  },
  {
    id: "jean-luc-melenchon",
    nom: "Jean-Luc Mélenchon",
    parti: "La France insoumise",
    partiIcone: "i-lucide-megaphone",
    photo: "/photos/jean-luc-melenchon.jpg",
    resume:
      "Synthèse des positions de Jean-Luc Mélenchon et de La France insoumise, avec sources et état des procédures.",
    statut: "declare",
    statutDetail: "Candidature déclarée le 3 mai 2026.",
    programme: "detaille",
    source: {
      label: "LFI — Avenir en commun 2025",
      url: "https://melenchon2027.fr/programme2025/livre/",
    },
  },
  {
    id: "marine-le-pen",
    nom: "Marine Le Pen",
    parti: "Rassemblement National",
    partiIcone: "i-lucide-flag",
    photo: "/photos/marine-le-pen.jpg",
    resume:
      "Synthèse des positions de Marine Le Pen et du RN, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature confirmée le 7 juillet 2026, jour de sa condamnation en appel ; la peine d'inéligibilité ferme étant déjà purgée, elle est éligible, mais son pourvoi en cassation doit être examiné avant le premier tour.",
    programme: "detaille",
    source: {
      label: "RN — 22 mesures",
      url: "https://rassemblementnational.fr/22-mesures",
    },
  },
  {
    id: "bruno-retailleau",
    nom: "Bruno Retailleau",
    parti: "Les Républicains",
    partiIcone: "i-lucide-shield",
    photo: "/photos/bruno-retailleau.jpg",
    resume:
      "Synthèse neutre des positions de Bruno Retailleau et des Républicains, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Désigné candidat des Républicains le 19 avril 2026 ; le 28 octobre 2026, il s'est dit ouvert à une primaire à la seule condition qu'Édouard Philippe y participe.",
    programme: "detaille",
    source: {
      label: "Les Républicains — Nos propositions",
      url: "https://republicains.fr/qrtravail/",
    },
  },
  {
    id: "laurent-wauquiez",
    nom: "Laurent Wauquiez",
    parti: "Les Républicains",
    partiIcone: "i-lucide-shield",
    photo: "/photos/laurent-wauquiez.jpg",
    resume:
      "Synthèse neutre des positions de Laurent Wauquiez et de la droite républicaine, avec sources et état des procédures.",
    statut: "ecarte",
    statutDetail:
      "N'est pas candidat : après avoir reconnu Bruno Retailleau comme « candidat légitime » en juin 2026, il a appelé le 1er juillet 2026 à un soutien à Édouard Philippe.",
    programme: "sommaire",
    programmeDetail:
      "Positions documentées à partir de son parcours et des orientations des Républicains ; candidature non déclarée et aucun programme présidentiel publié.",
    source: {
      label: "Les Républicains — Site officiel",
      url: "https://republicains.fr/",
    },
  },
  {
    id: "xavier-bertrand",
    nom: "Xavier Bertrand",
    parti: "Nous France",
    partiIcone: "i-lucide-map",
    photo: "/photos/xavier-bertrand.jpg",
    resume:
      "Synthèse neutre des positions de Xavier Bertrand et de Nous France, avec sources et état des procédures.",
    statut: "declare",
    statutDetail: "Candidature annoncée le 3 février 2024.",
    programme: "detaille",
    source: {
      label: "Nous France — La vision",
      url: "https://www.nousfrance.fr/vision/",
    },
  },
  {
    id: "nicolas-dupont-aignan",
    nom: "Nicolas Dupont-Aignan",
    parti: "Debout la France",
    partiIcone: "i-lucide-flag",
    photo: "/photos/nicolas-dupont-aignan.jpg",
    resume:
      "Synthèse neutre des positions de Nicolas Dupont-Aignan et de Debout la France, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Intention annoncée le 8 mars 2025, candidature officialisée le 19 septembre 2026 dans un entretien au Journal du dimanche.",
    programme: "detaille",
    source: {
      label: "Debout la France — Le projet",
      url: "https://www.debout-la-france.fr/notre-projet/",
    },
  },
  {
    id: "florian-philippot",
    nom: "Florian Philippot",
    parti: "Les Patriotes",
    partiIcone: "i-lucide-flag",
    photo: "/photos/florian-philippot.jpg",
    resume:
      "Synthèse neutre des positions de Florian Philippot et des Patriotes, avec sources et état des procédures.",
    statut: "declare",
    statutDetail: "Candidature déclarée le 9 mai 2026.",
    programme: "detaille",
    source: {
      label: "Les Patriotes — Grandes orientations",
      url: "https://les-patriotes.fr/wp-content/uploads/2025/09/lespatriotes_projet.pdf",
    },
  },
  {
    id: "francois-asselineau",
    nom: "François Asselineau",
    parti: "Union populaire républicaine",
    partiIcone: "i-lucide-landmark",
    photo: "/photos/francois-asselineau.jpg",
    resume:
      "Synthèse neutre des positions de François Asselineau et de l'Union populaire républicaine, avec sources et état des procédures.",
    statut: "declare",
    statutDetail: "Intention de candidature annoncée le 31 août 2023.",
    programme: "detaille",
    source: {
      label: "UPR — Programme 2022",
      url: "https://upr.fr/actualites/programme-presidentiel-2022",
    },
  },
  {
    id: "nathalie-arthaud",
    nom: "Nathalie Arthaud",
    parti: "Lutte ouvrière",
    partiIcone: "i-lucide-hammer",
    photo: "/photos/nathalie-arthaud.jpg",
    resume:
      "Synthèse neutre des positions de Nathalie Arthaud et de Lutte ouvrière, avec sources et état des procédures.",
    statut: "declare",
    statutDetail: "Candidature déclarée le 8 décembre 2025.",
    programme: "detaille",
    source: {
      label: "Lutte ouvrière — Portail",
      url: "https://www.lutte-ouvriere.org/",
    },
  },
  {
    id: "delphine-batho",
    nom: "Delphine Batho",
    parti: "Génération Écologie",
    partiIcone: "i-lucide-leaf",
    photo: "/photos/delphine-batho.jpg",
    resume:
      "Synthèse neutre des positions de Delphine Batho et de Génération Écologie, avec sources et état des procédures.",
    statut: "declare",
    statutDetail: "Candidature déclarée le 25 novembre 2025.",
    programme: "detaille",
    source: {
      label: "Génération Écologie — Notre projet",
      url: "https://www.generationecologie.fr/a-propos/generation-ecologie/notre-projet/",
    },
  },
  {
    id: "clementine-autain",
    nom: "Clémentine Autain",
    parti: "L'APRÈS",
    partiIcone: "i-lucide-leaf",
    photo: "/photos/clementine-autain.jpg",
    resume:
      "Synthèse neutre des positions de Clémentine Autain et de L'APRÈS, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidature annoncée en mars 2025, retirée le 11 juillet 2026 après l'enlisement de la primaire de la gauche unitaire, consécutif au retrait du PS.",
    programme: "detaille",
    source: {
      label: "Clémentine Autain — Mon manifeste",
      url: "https://clementine-autain.fr/mon-manifeste/",
    },
  },
  {
    id: "fabien-roussel",
    nom: "Fabien Roussel",
    parti: "Parti communiste français",
    partiIcone: "i-lucide-hammer",
    photo: "/photos/fabien-roussel.jpg",
    resume:
      "Synthèse neutre des positions de Fabien Roussel et du Parti communiste français, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Désigné candidat du PCF le 6 septembre 2026, après une consultation des adhérents du 3 au 6 septembre qui l'a approuvé à 72 % (24 112 votants, 64,09 % de participation) ; annonce le soir même au 20 h de TF1. Le PCF avait refusé de participer à la primaire de la gauche unitaire.",
    programme: "detaille",
    source: {
      label: "Fabien Roussel — La France des Jours heureux",
      url: "https://www.fabienroussel2022.fr/le_programme",
    },
  },
  {
    id: "marine-tondelier",
    nom: "Marine Tondelier",
    parti: "Les Écologistes",
    partiIcone: "i-lucide-leaf",
    photo: "/photos/marine-tondelier.jpg",
    resume:
      "Synthèse neutre des positions de Marine Tondelier et des Écologistes, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Désignée candidate des Écologistes le 21 septembre 2026, elle se retire le 13 décembre 2026 après l'approbation par 67 % des adhérents d'un accord de coalition avec La France insoumise, et soutient Jean-Luc Mélenchon.",
    programme: "detaille",
    source: {
      label: "Marine Tondelier — Site de campagne",
      url: "https://marinetondelier.fr/",
    },
  },
  {
    id: "yannick-jadot",
    nom: "Yannick Jadot",
    parti: "Les Écologistes",
    partiIcone: "i-lucide-leaf",
    photo: "/photos/yannick-jadot.jpg",
    resume:
      "Synthèse neutre des positions de Yannick Jadot et des Écologistes, avec sources et état des procédures.",
    statut: "ecarte",
    statutDetail:
      "N'est pas candidat pour 2027 : Les Écologistes ont désigné Marine Tondelier le 8 décembre 2025, et il soutient la candidature de Raphaël Glucksmann à la primaire de l'espace social-démocrate.",
    programme: "detaille",
    source: {
      label: "Yannick Jadot — Programme présidentiel 2022",
      url: "https://assets.nationbuilder.com/themes/6181b6eb4445ea720389b314/attachments/original/1643803625/programme_presidentiel_yannick_jadot.pdf?1643803625=",
    },
  },
  {
    id: "sandrine-rousseau",
    nom: "Sandrine Rousseau",
    parti: "Les Écologistes",
    partiIcone: "i-lucide-leaf",
    photo: "/photos/sandrine-rousseau.jpg",
    resume:
      "Synthèse neutre des positions de Sandrine Rousseau et des Écologistes, avec sources et état des procédures.",
    statut: "ecarte",
    statutDetail:
      "N'est pas candidate pour 2027 : la désignation interne des Écologistes du 8 décembre 2025 a retenu Marine Tondelier ; elle plaide désormais pour une alliance des Écologistes avec La France insoumise derrière Jean-Luc Mélenchon.",
    programme: "detaille",
    source: {
      label: "Sandrine Rousseau — Vivantes",
      url: "https://sandrinerousseau.fr/",
    },
  },
  {
    id: "dominique-de-villepin",
    nom: "Dominique de Villepin",
    parti: "La France humaniste",
    partiIcone: "i-lucide-landmark",
    photo: "/photos/dominique-de-villepin.jpg",
    resume:
      "Synthèse neutre des positions de Dominique de Villepin et de La France humaniste, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 20 novembre 2026 en conférence de presse à Paris, portée par La France humaniste, en alternative au macronisme, au RN et à LFI.",
    programme: "detaille",
    source: {
      label: "La France humaniste — Site officiel",
      url: "https://lafrancehumaniste.fr/",
    },
  },
  {
    id: "eric-zemmour",
    nom: "Éric Zemmour",
    parti: "Reconquête",
    partiIcone: "i-lucide-flag",
    photo: "/photos/eric-zemmour.jpg",
    resume:
      "Synthèse neutre des positions d'Éric Zemmour et de Reconquête, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature confirmée le 17 septembre 2026 sur BFMTV.",
    programme: "detaille",
    source: {
      label: "Éric Zemmour — Programme 2022",
      url: "https://programme.ericzemmour.fr/",
    },
  },
  {
    id: "karim-bouamrane",
    nom: "Karim Bouamrane",
    parti: "La France Humaine et Forte",
    partiIcone: "i-lucide-handshake",
    photo: "/photos/karim-bouamrane.jpg",
    resume:
      "Synthèse neutre des positions de Karim Bouamrane et de La France Humaine et Forte, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidat depuis le 9 juin 2026, il a retiré sa candidature le 3 décembre 2026 et soutient Raphaël Glucksmann.",
    programme: "detaille",
    source: {
      label: "Karim Bouamrane — La France Humaine et Forte",
      url: "https://www.lafrancehumaineetforte.fr/",
    },
  },
  {
    id: "clara-egger",
    nom: "Clara Egger",
    parti: "Solution démocratique",
    partiIcone: "i-lucide-vote",
    photo: "/photos/clara-egger.jpg",
    resume:
      "Synthèse neutre des positions de Clara Egger et de Solution démocratique, centrées sur le RIC, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 19 avril 2026, après une première campagne en 2022.",
    programme: "thematique",
    programmeDetail:
      "Mesure unique revendiquée — l'instauration du référendum d'initiative citoyenne — avec un calendrier de mise en œuvre publié, mais aucun programme économique, social ou écologique, ce que le mouvement assume.",
    source: {
      label: "Solution démocratique — Site officiel",
      url: "https://solutiondemocratique.fr/",
    },
  },
  {
    id: "antoine-mikolajczak",
    nom: "Antoine Mikolajczak",
    parti: "Équinoxe",
    partiIcone: "i-lucide-sun-moon",
    photo: "/photos/antoine-mikolajczak.jpg",
    resume:
      "Synthèse neutre des positions d'Antoine Mikolajczak et du parti Équinoxe, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Désigné par les adhérents d'Équinoxe, campagne lancée le 27 juin 2026 dans le Loiret.",
    programme: "detaille",
    source: {
      label: "Parti Équinoxe — Le projet",
      url: "https://parti-equinoxe.fr/le-projet/",
    },
  },
  {
    id: "raphael-glucksmann",
    nom: "Raphaël Glucksmann",
    parti: "Place publique",
    partiIcone: "i-lucide-users",
    photo: "/photos/raphael-glucksmann.jpg",
    resume:
      "Synthèse neutre des positions de Raphaël Glucksmann et de Place publique, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature déclarée le 23 août 2026 sur TF1 ; désigné le 11 octobre 2026, dès le premier tour de la primaire de l'espace social-démocrate (66,17 % des voix), candidat commun de Place publique, du PS et de la GRS.",
    programme: "detaille",
    source: {
      label: "Place publique — Le projet",
      url: "https://place-publique.eu/pages/69jA2SKIG5udlNX7wI3dmc/le-projet",
    },
  },
  {
    id: "olivier-faure",
    nom: "Olivier Faure",
    parti: "Parti socialiste",
    partiIcone: "i-lucide-flower-2",
    photo: "/photos/olivier-faure.jpg",
    resume:
      "Synthèse neutre des positions d'Olivier Faure et du Parti socialiste, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidat à la primaire de l'espace social-démocrate (déclaré le 30 août 2026), deuxième au premier tour du 11 octobre 2026 avec 14,46 % des voix ; il s'est retiré et soutient Raphaël Glucksmann.",
    programme: "detaille",
    source: {
      label: "Parti socialiste — Projet",
      url: "https://ressources-militantes.parti-socialiste.fr/assets/pdf/PROJET_PS_V21avril-2.pdf",
    },
  },
  {
    id: "francois-ruffin",
    nom: "François Ruffin",
    parti: "Debout !",
    partiIcone: "i-lucide-factory",
    photo: "/photos/francois-ruffin.jpg",
    resume:
      "Synthèse neutre des positions de François Ruffin et de Debout !, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidat depuis le 25 avril 2026 (campagne « Nous président ! »), il a retiré sa candidature le 21 novembre 2026, faute de primaire de toute la gauche, sans soutenir aucun autre candidat.",
    programme: "detaille",
    source: {
      label: "Ruffin 2027 — Cahiers de campagne",
      url: "https://nouspresident.fr/cahiers-de-campagne/",
    },
  },
  {
    id: "bernard-cazeneuve",
    nom: "Bernard Cazeneuve",
    parti: "La Convention",
    partiIcone: "i-lucide-scale",
    photo: "/photos/bernard-cazeneuve.jpg",
    resume:
      "Synthèse neutre des positions de Bernard Cazeneuve et de La Convention, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 28 avril 2026 dans Le Figaro, hors de toute primaire, et confirmée le 30 juillet 2026.",
    programme: "detaille",
    source: {
      label: "Bernard Cazeneuve — La France, ensemble",
      url: "https://bc2027.fr/",
    },
  },
  {
    id: "anasse-kazib",
    nom: "Anasse Kazib",
    parti: "Révolution permanente",
    partiIcone: "i-lucide-flame",
    photo: "/photos/anasse-kazib.jpg",
    resume:
      "Synthèse neutre des positions d'Anasse Kazib et de Révolution permanente, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 1er juin 2026, soutenue par Révolution permanente ; comme en 2022, l'obtention des 500 parrainages reste l'obstacle principal.",
    programme: "detaille",
    source: {
      label: "Anasse Kazib 2027 — Site de campagne",
      url: "https://anasse2027.fr/",
    },
  },
  {
    id: "juan-branco",
    nom: "Juan Branco",
    parti: "Les Ruches",
    partiIcone: "i-lucide-hexagon",
    photo: "/photos/juan-branco.jpg",
    resume:
      "Synthèse neutre des positions de Juan Branco et du mouvement Les Ruches, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Intention de candidature annoncée le 19 décembre 2025, portée par le mouvement citoyen Les Ruches ; la question des 500 parrainages reste ouverte.",
    programme: "detaille",
    source: {
      label: "Les Ruches — La Voie",
      url: "https://ruches.org/",
    },
  },
  {
    id: "philippe-brun",
    nom: "Philippe Brun",
    parti: "Parti socialiste",
    partiIcone: "i-lucide-flower-2",
    photo: "/photos/philippe-brun.jpg",
    resume:
      "Synthèse neutre des positions de Philippe Brun, candidat à la primaire socialiste sur la ligne des salaires, avec sources et état des procédures.",
    statut: "ecarte",
    statutDetail:
      "Candidature à la primaire annoncée le 30 juin 2026 ; suspendu du PS « à titre conservatoire » le 16 septembre 2026 à la suite d'accusations d'une militante, qu'il conteste, il n'a pas pu concourir. Ses demandes de réintégration ont été rejetées en référé puis en appel.",
    programme: "detaille",
    source: {
      label: "Wikipédia — Primaire présidentielle socialiste de 2026",
      url: "https://fr.wikipedia.org/wiki/Primaire_pr%C3%A9sidentielle_socialiste_fran%C3%A7aise_de_2026",
    },
  },
  {
    id: "emmanuel-maurel",
    nom: "Emmanuel Maurel",
    parti: "Gauche républicaine et socialiste",
    partiIcone: "i-lucide-flag-triangle-left",
    photo: "/photos/emmanuel-maurel.jpg",
    resume:
      "Synthèse neutre des positions d'Emmanuel Maurel et de la Gauche républicaine et socialiste, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidat à la primaire de l'espace social-démocrate (déclaré le 4 septembre 2026), quatrième au premier tour du 11 octobre 2026 avec 5,92 % des voix ; il s'est retiré et soutient Raphaël Glucksmann.",
    programme: "sommaire",
    programmeDetail:
      "Ligne annoncée en trois mots — démondialiser, démarchandiser, démocratiser — sans document programmatique publié à ce jour.",
    source: {
      label: "franceinfo — Annonce de candidature",
      url: "https://www.franceinfo.fr/politique/ps/primaire-socialiste/le-depute-emmanuel-maurel-annonce-sa-candidature-a-la-primaire-socialiste-pour-l-election-presidentielle_8176532.html",
    },
  },
  {
    id: "fabien-verdier",
    nom: "Fabien Verdier",
    parti: "Divers gauche",
    partiIcone: "i-lucide-map-pin",
    photo: "/photos/fabien-verdier.jpg",
    resume:
      "Synthèse neutre des positions de Fabien Verdier, candidat à la primaire socialiste sur la justice territoriale, avec sources et état des procédures.",
    statut: "ecarte",
    statutDetail:
      "Candidature à la primaire annoncée le 2 septembre 2026 dans un entretien à Libération ; faute d'avoir réuni les parrainages internes requis, il n'a pas concouru.",
    programme: "thematique",
    programmeDetail:
      "Un axe unique revendiqué — la justice territoriale et les villes sous-préfectures — sans programme thématique complet publié à ce jour.",
    source: {
      label: "Fabien Verdier — Site de campagne",
      url: "https://fabienverdier.fr/",
    },
  },
  {
    id: "lydie-massard",
    nom: "Lydie Massard",
    parti: "Union démocratique bretonne",
    partiIcone: "i-lucide-anchor",
    photo: "/photos/lydie-massard.jpg",
    resume:
      "Synthèse neutre des positions de Lydie Massard et de l'Union démocratique bretonne, centrées sur le fédéralisme, avec sources et état des procédures.",
    statut: "retire",
    statutDetail:
      "Candidature annoncée le 2 avril 2026 à la primaire de la gauche unitaire, retirée le 9 septembre 2026 après l'abandon de fait de ce processus.",
    programme: "thematique",
    programmeDetail:
      "Candidature centrée sur une revendication institutionnelle — la République fédérale — sans programme thématique complet publié à ce jour.",
    source: {
      label: "UDB — Candidate aux primaires de la gauche",
      url: "https://www.udb.bzh/non-classifiee/lydie-massard-candidate-aux-primaires-de-la-gauche/",
    },
  },
  {
    id: "selma-labib",
    nom: "Selma Labib",
    parti: "NPA-Révolutionnaires",
    partiIcone: "i-lucide-flame",
    // Aucune photographie libre de droits identifiée : repli sur les initiales.
    photo: "",
    resume:
      "Synthèse neutre des positions de Selma Labib et du NPA-Révolutionnaires, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Désignée candidate par le comité politique national du NPA-Révolutionnaires les 6 et 7 juin 2026, candidature annoncée publiquement le 17 juin 2026.",
    programme: "sommaire",
    programmeDetail:
      "Revendications d'urgence énoncées dans le communiqué de candidature (salaires, retraites, services publics), sans programme de gouvernement — la campagne étant revendiquée comme un « porte-voix » des luttes.",
    source: {
      label: "NPA-Révolutionnaires — Communiqué de candidature",
      url: "https://npa-revolutionnaires.org/communique-presidentielle-2027-selma-labib-une-candidature-ouvriere-et-revolutionnaire-soutenue-par-gael-quirante/",
    },
  },
  {
    id: "francis-lalanne",
    nom: "Francis Lalanne",
    parti: "France Libre",
    partiIcone: "i-lucide-music",
    photo: "/photos/francis-lalanne.jpg",
    resume:
      "Synthèse neutre de la candidature de Francis Lalanne et du mouvement France Libre, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée par communiqué le 19 août 2026, avec un premier meeting à Paris le 21 août 2026 ; la question des 500 parrainages reste ouverte.",
    programme: "sommaire",
    programmeDetail:
      "Trois axes annoncés par communiqué (souveraineté nationale, réforme de la justice, démocratie directe) ; aucun document programmatique consultable n'a pu être vérifié.",
    source: {
      label: "franceinfo — Annonce de candidature",
      url: "https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-le-chanteur-francis-lalanne-officiellement-candidat-premier-meeting-vendredi-a-paris_8153588.html",
    },
  },
  {
    id: "benoit-mathieu",
    nom: "Benoît Mathieu",
    parti: "Sans étiquette",
    partiIcone: "i-lucide-bike",
    // Aucune photographie libre de droits identifiée : repli sur les initiales.
    photo: "",
    resume:
      "Synthèse neutre de la candidature citoyenne de Benoît Mathieu, centrée sur la démocratie directe, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature déclarée le 30 mars 2026, sans parti ; il parcourt la France à vélo pour réunir les 500 parrainages, avec 30 signatures obtenues sur 150 maires rencontrés début août 2026.",
    programme: "thematique",
    programmeDetail:
      "Trois propositions institutionnelles (RIC, conventions citoyennes tirées au sort, assemblée constituante), sans programme thématique publié à ce jour.",
    source: {
      label: "France 3 Nouvelle-Aquitaine — Portrait du candidat",
      url: "https://france3-regions.franceinfo.fr/nouvelle-aquitaine/correze/brive/le-defi-le-plus-fou-de-toute-ma-vie-cet-ingenieur-sillonne-la-france-a-velo-pour-devenir-president-de-la-republique-3396664.html",
    },
  },
  {
    id: "sylvain-durif",
    nom: "Sylvain Durif",
    parti: "Sans étiquette",
    partiIcone: "i-lucide-sparkles",
    photo: "/photos/sylvain-durif.jpg",
    resume:
      "Fiche de constat sur la candidature de Sylvain Durif, dit « le Grand Monarque » : annonce, antécédents et absence de contenu programmatique vérifiable.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 23 août 2026 par vidéo sur les réseaux sociaux, sans parti ni mouvement ; déjà candidat déclaré en 2017, sans avoir réuni les 500 parrainages.",
    programme: "absent",
    programmeDetail:
      "Aucune proposition identifiée dans les sources consultées : l'annonce est composée de titres mystiques, sans mesure, chiffrage ni calendrier. Le site qui circule sous son nom est un site satirique, non attribuable au candidat.",
    source: {
      label: "Le Tribunal du Net — Annonce de candidature",
      url: "https://www.letribunaldunet.fr/politique/sylvain-durif-grand-monarque-candidat-presidentielle-2027.html",
    },
  },
  {
    id: "olivier-becht",
    nom: "Olivier Becht",
    parti: "Sans étiquette (centre)",
    partiIcone: "i-lucide-zap",
    photo: "/photos/olivier-becht.jpg",
    resume:
      "Synthèse neutre de la candidature d'Olivier Becht et de son « Projet France », avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 24 septembre 2026 à Rixheim (Haut-Rhin) et dans Paris Match ; député apparenté au groupe Ensemble pour la République, il se présente sans étiquette.",
    programme: "sommaire",
    programmeDetail:
      "Quatre axes rapportés par la presse (énergie 100 % française et décarbonée, contrat social universel, centres de redressement, fédéralisme), détaillés dans un livre non consulté ; aucun chiffrage publié.",
    source: {
      label: "ICI Alsace : annonce de candidature",
      url: "https://www.ici.fr/grand-est/alsace-cea/rixheim/il-faut-refonder-notre-modele-le-depute-alsacien-olivier-becht-est-candidat-a-la-presidentielle-1401407",
    },
  },
  {
    id: "gilles-platret",
    nom: "Gilles Platret",
    parti: "Divers droite",
    partiIcone: "i-lucide-landmark",
    photo: "/photos/gilles-platret.jpg",
    resume:
      "Synthèse neutre de la candidature de Gilles Platret, maire de Chalon-sur-Saône, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 8 octobre 2026 lors d'un meeting à Chalon-sur-Saône ; ancien vice-président des Républicains, il se présente hors des partis.",
    programme: "sommaire",
    programmeDetail:
      "Une dizaine de mesures annoncées par communiqué (39 heures, dette sous 100 % du PIB, frontières, interdiction du voile dans l'espace public), sans chiffrage ni calendrier.",
    source: {
      label: "France 3 Bourgogne-Franche-Comté : annonce de candidature",
      url: "https://france3-regions.franceinfo.fr/bourgogne-franche-comte/saone-et-loire/chalon-sur-saone/gilles-platret-le-maire-de-chalon-sur-saone-se-declare-candidat-a-l-election-presidentielle-je-m-engage-resolument-vers-2027-3430416.html",
    },
  },
  {
    id: "natacha-polony",
    nom: "Natacha Polony",
    parti: "Nous sommes la France",
    partiIcone: "i-lucide-wheat",
    photo: "/photos/natacha-polony.jpg",
    resume:
      "Synthèse neutre de la candidature de Natacha Polony, essayiste souverainiste, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 14 octobre 2026 sur France Inter, portée par le mouvement « Nous sommes la France » et soutenue par plusieurs petites formations souverainistes et républicaines.",
    programme: "sommaire",
    programmeDetail:
      "Propositions publiées surtout sur l'agriculture et la souveraineté (revenus agricoles, préférence nationale dans la commande publique, clauses miroirs) ; ni programme complet ni chiffrage à ce stade.",
    source: {
      label: "Pleinchamp : annonce et propositions agricoles",
      url: "https://www.pleinchamp.com/actualite/natacha-polony-candidate-a-l-elysee-avec-l-agriculture-comme-champ-de-bataille",
    },
  },
  {
    id: "mira-markovic",
    nom: "Mira Markovic",
    parti: "Parti animaliste",
    partiIcone: "i-lucide-paw-print",
    // Aucune photographie libre de droits identifiée : repli sur les initiales.
    photo: "",
    resume:
      "Synthèse neutre de la candidature de Mira Markovic et des positions du Parti animaliste, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 2 octobre 2026 en conférence de presse ; le Parti animaliste n'avait pas réuni les 500 parrainages en 2022.",
    programme: "thematique",
    programmeDetail:
      "Propositions centrées sur la condition animale (ministère dédié, sortie des animaux du régime des biens, fin de l'élevage intensif), sans positions documentées sur les autres thèmes.",
    source: {
      label: "HuffPost : annonce de candidature",
      url: "https://fr.news.yahoo.com/sport/pr%C3%A9sidentielle-2027-candidate-parti-animaliste-092813187.html",
    },
  },
  {
    id: "cedric-rouleau",
    nom: "Cédric Rouleau",
    parti: "Sans étiquette",
    partiIcone: "i-lucide-user",
    // Photographie fournie par le candidat, qui en autorise la diffusion.
    photo: "/photos/cedric-rouleau.jpg",
    resume:
      "Synthèse neutre de la candidature de Cédric Rouleau, candidat sans parti, centrée sur le pouvoir d'achat, la fiscalité et la réforme de l'État, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature présentée sur son site de campagne depuis juillet 2026, sans parti ; campagne de demande de parrainages auprès des maires lancée à l'automne 2026.",
    programme: "thematique",
    programmeDetail:
      "Propositions par thème (carburant plafonné à 1,35 €/L, zéro impôt sur le revenu au SMIC, division par deux du nombre de parlementaires, fin de l'AME), sans chiffrage d'ensemble publié.",
    source: {
      label: "Site de campagne du candidat",
      url: "https://cedricrouleau.com/",
    },
  },
  {
    id: "manolo-mlekuz",
    nom: "Manolo Mlekuz",
    parti: "Trajectoire",
    partiIcone: "i-lucide-route",
    photo: "/photos/manolo-mlekuz.jpg",
    resume:
      "Synthèse neutre de la candidature de Manolo Mlekuz et du mouvement Trajectoire, centrée sur une nouvelle Constitution, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature présentée début 2026, sans parti établi ; il parcourt la France en van pour réunir les 500 parrainages, avec 4 signatures confirmées fin octobre 2026.",
    programme: "thematique",
    programmeDetail:
      "Une proposition centrale : une nouvelle Constitution rédigée par 200 citoyens tirés au sort puis soumise à référendum ; pas de positions documentées sur les autres thèmes.",
    source: {
      label: "ICI Isère : portrait du candidat",
      url: "https://www.ici.fr/auvergne-rhone-alpes/isere-38/il-y-a-un-vrai-probleme-d-ecoute-a-20-ans-il-est-candidat-a-la-presidentielle-et-cherche-des-parrainages-en-isere-6140683",
    },
  },
  {
    id: "teddy-riner",
    nom: "Teddy Riner",
    parti: "Sans étiquette",
    partiIcone: "i-lucide-medal",
    photo: "/photos/teddy-riner.jpg",
    resume:
      "Synthèse neutre de la candidature de Teddy Riner, quintuple champion olympique de judo, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Candidature annoncée le 9 novembre 2026 par une vidéo sur les réseaux sociaux et un entretien au Parisien, sans parti, sous le slogan « La France qu'on veut ».",
    programme: "sommaire",
    programmeDetail:
      "Premières orientations sur les retraites (répartition avec une part de capitalisation possible), le salaire net, la dette et l'autorité de l'État ; ni programme complet ni chiffrage à ce stade.",
    source: {
      label: "LCP : annonce de candidature",
      url: "https://lcp.fr/actualites/le-judoka-teddy-riner-annonce-sa-candidature-a-l-election-presidentielle-de-2027-444920",
    },
  },  {
    id: "erwan-rohou",
    nom: "Erwan Rohou",
    parti: "Mouvement écologiste indépendant",
    partiIcone: "i-lucide-sprout",
    photo: "/photos/erwan-rohou.jpg",
    resume:
      "Synthèse neutre de la candidature d'Erwan Rohou et du Mouvement écologiste indépendant, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Présenté comme candidat du Mouvement écologiste indépendant le 11 septembre 2026 à Strasbourg ; il dit disposer de trois promesses de parrainage sur les 500 nécessaires.",
    programme: "sommaire",
    programmeDetail:
      "Programme annoncé en dix points autour du respect des principes démocratiques et de l'écologie ; seules quelques mesures sont documentées (gratuité des transports publics).",
    source: {
      label: "L'essentiel : annonce de candidature",
      url: "https://www.lessentiel.lu/fr/story/luxembourgfrance-un-employe-du-luxembourg-candidat-a-la-presidentielle-en-france-103633662",
    },
  },
  {
    id: "philippe-petit",
    nom: "Philippe Petit",
    parti: "Union des démocrates et écologistes de Martinique",
    partiIcone: "i-lucide-tree-palm",
    // Aucune photographie libre de droits identifiée : repli sur les initiales.
    photo: "",
    resume:
      "Synthèse neutre de la candidature de Philippe Petit, pharmacien martiniquais et président de l'UDEM, avec sources et état des procédures.",
    statut: "declare",
    statutDetail:
      "Intention annoncée publiquement fin 2022 ; candidat de l'UDEM, il cherche les 500 parrainages auprès des maires de l'Hexagone.",
    programme: "detaille",
    programmeDetail:
      "27 propositions chiffrées en neuf thèmes (régions, école, entreprise, revenu minimum universel, sécurité, immigration, logement, environnement), avec un tableau de financement.",
    source: {
      label: "Outre-mer La 1ère : recherche des 500 signatures",
      url: "https://la1ere.franceinfo.fr/martinique/presidentielle-2027-le-martiniquais-philippe-petit-cherche-les-500-signatures-pour-etre-candidat-1400938.html",
    },
  },
];

export const candidatsParId = Object.fromEntries(
  candidats.map((candidat) => [candidat.id, candidat]),
) as Record<string, Candidat>;

export const cheminCandidat = (id: string) => `/candidats/${id}`;
