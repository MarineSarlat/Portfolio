// ✏️ Toutes les infos de la page Distinctions sont ici : modifie, ajoute ou supprime des lignes.
// Les textes entre [crochets] sont des exemples à remplacer.

// Les 4 chiffres clés en haut de page
export const stats = [
  { value: "6", label: "titres de championne de France" },
  { value: "3", label: "médailles internationales" },
  { value: "17 h", label: "d'entraînement par semaine" },
  { value: "6 ans", label: "de création de chorégraphies pour une association de comédie musicale" },
];

// Palmarès sportif. tone : gold | silver | bronze | rose | lilac
export const sport = {
  title: "Gymnastique aérobic",
  period: "2017 – 2020",
  text: "Cinq années de sport de haut niveau, au club formateur de Toulouse, jusqu'à 17 heures d'entraînement par semaine. Une discipline à la croisée du sport, de la danse et de la scène, qui a forgé ma rigueur et mon sens du spectacle.",
   groups: [
    {
      title: "Compétition internationale",
      medals: [
        { count: 2, label: "Médailles d'or", tone: "gold" },
        { count: 1, label: "Médaille d'argent", tone: "silver" },
      ],
    },
    {
      title: "Championnats de France",
      medals: [
        { count: 6, label: "Titres de championne de France", tone: "gold" },
        { count: 5, label: "Titres de vice-championne de France", tone: "silver" },
        { count: 2, label: "Médailles de bronze", tone: "bronze" },
      ],
    },
  ],
};

// Expérience sur scène (comédie musicale, chorégraphie…)
export const stage = [
  {
    year: "Depuis 6 ans",
    title: "Chorégraphe",
    place: "C Comme Comédie, Vendargues",
    text: "Création des chorégraphies de comédie musicale pour l'association : conception, transmission aux artistes (environ 20 adultes débutants) et mise en scène des tableaux dansés.",
  },
  {
    year: "2025",
    title: "Rouge bohème",
    place: "Interprète - chorégraphe · C Comme Comédie, Vendargues",
    text: "J'interprête le rôle de Babydoll dans ce spectacle de comédie musicale, inspiré du musical 'Moulin Rouge', et j'ai également créé les chorégraphies d'une partie des tableaux dansés.",
  },
  {
    year: "2023",
    title: "Broadway Show Effroi : Le Retour",
    place: "Interprète - chorégraphe · C Comme Comédie, Vendargues",
    text: "J'interprête le rôle de Mercredi Addams dans ce spectacle de comédie musicale, inspiré de nombreux musical comme 'La Famille Addams', 'Le Fantome de l'Opéra' et 'The rocky Horror Show'. J'ai également créé les chorégraphies d'une partie des tableaux dansés.",
  },
];

export const videos = [
  { label: "Solo 2019", url: "https://youtu.be/-AVMpgeFulI" },
  { label: "Trio 2019", url: "https://youtu.be/CWFqW6B_jUs" },
  { label: "Hilo 2019", url: "https://youtu.be/9xzD57DyOI8" },
  { label: "Trio 2020 - International", url: "https://youtu.be/bxobcKxUtgw" },
  { label: "Trio 2024", url: "https://youtu.be/TArmFwp6lds" },
];