// Liste des articles de Scène : ajouter le plus récent EN HAUT
const articles = [
  {
    titre: "Le réseau électrique de Libreville",
    date: "20270210",
    fichier: "etudes/resilience-libreville/20270210_1_cap_reseau.html",
    resume: "Comment le courant arrive dans les quartiers, depuis la centrale jusqu'à la prise de courant, et où le réseau fragile cède en premier."
  },
  {
    titre: "Les barrages du Gabon",
    date: "20270120",
    fichier: "etudes/resilience-libreville/20270120_1_cap_barrages.html",
    resume: "Que se passe-t-il quand les pluies manquent, et de quoi dépend vraiment la production d'électricité ?"
  },
  {
    titre: "Libreville, le contexte",
    date: "20270105",
    fichier: "etudes/resilience-libreville/20270105_1_cap_contexte.html",
    resume: "La ville, sa croissance et ses enjeux."
  },
  {
    titre: "Article test",
    date: "20261213",
    fichier: "etudes/divers/scene_20261213_article-test.html",
    resume: "Ce texte vient de ma liste."
  },
];

const etudes = {
  "resilience-libreville": ["Libreville", "Climat"],
   "divers": ["Libreville", "Climat"]
};

const reflexions = {
  "resilience-libreville": {
    depart: {
      date: "20261205",
      texte: "Je voulais cartographier toutes les coupures d'électricité de Libreville."
    },
    actuel: {
      date: "20261219",
      texte: "Je cherche à comprendre pourquoi le réseau cède avant même que les barrages ne se vident."
    }
  }
};
