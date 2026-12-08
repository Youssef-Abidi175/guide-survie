/* =============================================================
   LES FICHES DU GUIDE

   Chaque fiche est un bloc entre accolades { }, séparé du suivant
   par une virgule. Pour en ajouter une, copiez ce modèle :

     {
       titre: "Le titre de votre fiche",
       categorie: "Vie pratique",
       texte: "Votre conseil, en une ou deux phrases.",
       auteur: "Votre prénom"
     },

   Catégories disponibles :
     "Vie pratique"   "Études"   "Transport"   "Bons plans"

   ATTENTION
     - Ne supprimez ni le crochet [ du début, ni le ]; de la fin.
     - Chaque bloc se termine par une virgule, accolade comprise : },
     - Si votre texte contient une apostrophe, tout va bien :
       les guillemets utilisés ici sont des guillemets droits ".
   ============================================================= */

const FICHES = [

  {
    titre: "Quoi manger à midi ?",
    categorie: "Alimentation",
    texte: "Je vous conseille de manger des fruits et légumes, ainsi que des protéines pour rester en forme.",
    auteur: "Med Amine Cherif"
  },
  {
    titre: "La salle de travail du premier",
    categorie: "Études",
    texte: "Silencieuse jusqu'à 16h, beaucoup moins après. Si vous avez un partiel à réviser, venez le matin.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Comment réussir ses examens",
    categorie: "études",
    texte: "Afin de réussir ses examens il faut toujours être à jour dans toutes les matières ",
    auteur: "Skander"
  },

    {
    titre: "Comment rejoindre un club universitaire ?",
    categorie: "Vie pratique",
    texte: "Renseignez-vous sur les clubs disponibles et leurs modalités d'inscription pour participer à leurs activités.",
    auteur: "Mayssa"
  },
  
  {
    titre: "comment combattre le stress",
    categorie: "études",
    texte: "Pour certains les clubs sont une perte de temps mais en vrai ce sont des activités essentielles du quotidien    que chaque élève en a besoin afin de combattre le stress",
    auteur: "Skander"
  },
  {
    titre: "Organisation",
    categorie: "Vie pratique",
    texte: "Il faut s'organiser dès le début de l'année pour mieux progresser.",
    auteur: "Molka"
  },
  {
    titre: "Le café du matin",
    categorie: "Vie pratique",
    texte: "Si tu n'arrives pas à garder les yeux ouverts à 9h du matin, pense à prendre un café",
    auteur: "Zakaria"
  },

  {
    titre: "Révision github",
    categorie: "Études",
    texte: "Faut refaire les TD vite fait pour ne pas oublier ce qu'on a appris et rester à jour",
    auteur: "Zakaria"
  },


  {
    titre: "Commander à manger",
    categorie: "Bons plans",
    texte: "Sur Glovo, il y'a toujours des promos à -30% à partir de 11h30",
    auteur: "Zakaria"
  },
  {
    titre:"L'organisation",
    categorie:"Gestion du temps",
    texte:"Il faut bien s'organiser et gérer son temps",
    auteur:"Kenza"
  },
  {
    titre: "Taxi",
    categorie: "Transport",
    texte: "Covoiturage>Taxi indrive",
    auteur: "Zakaria"
  },



  {
    titre: "Le distributeur du deuxième",
    categorie: "Vie pratique",
    texte: "Il rend la monnaie. Celui du rez-de-chaussée, non. L'information vaut son pesant de pièces jaunes.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "L'importance d'un bon petit-dej",
    categorie: "Vie pratique",
    texte: "Le petit-déjeuner est une partie indispensable de notre vie quotidienne qui nous aide à bien commencer la journée. ",
    auteur: "Skander"
  },


  
  {
    titre: "Bouger chaque jour : un petit effort, de grands bénéfices",
    categorie: "Bonne santée",
    texte: "L’activité physique est une partie importante de notre vie quotidienne qui nous aide à garder la forme, à réduire le stress et à mieux dormir.",
    auteur: "Skander"
  },


  {
    titre: "Bien dormir : le secret d'une journée réussie",
    categorie: "Santé et bien-être",
    texte: "Le sommeil est une partie indispensable de notre vie quotidienne qui nous aide à récupérer, à mémoriser et à rester en bonne santé.",
    auteur: "Skander"  },
  

  {
    titre: "Arriver avant 8h30",
    categorie: "Transport",
    texte: "Entre 8h30 et 9h, le trajet double de durée. Partir vingt minutes plus tôt vous en fait gagner quarante.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Le bonheur",
    categorie: "Vie pratique",
    texte: "il faut etre sage, pour etre heureux",
    auteur: "Youssef"
  },
  {
    titre: "soyons gentil avec les autres",
    categorie: "Bons plans",
    texte: "Etre gentil est la meilleur maniere de gagner de l'argent et d'exploiter les autres",
    auteur: "Toujour Youssef"
  },
  {
    titre: "Bonjour les amis",
    categorie: "Motivation",
    texte: "le monde appartient a ceux qui se lève tot",
    auteur: "Youssef"
  },

  {
    titre: "Le premier rang n'est pas un piège",
    categorie: "Études",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Conseils",
    categorie: "Études",
    texte: "Il ne faut pas stresser pour les examens.",
    auteur: "Kenza"
  },

  {
    titre: "Sport",
    categorie: "Loisirs",
    texte: "Il faut pratiquer du sport.",
    auteur: "Kenza"
  },
  {
    titre: "Gestion du temps",
    categorie: "Vie pratique",
    texte: "Il faut bien gérer son temps",
    auteur: "Kenza"
  },


  {
    titre: "Manger sans se ruiner",
    categorie: "Bons plans",
    texte: "Les sandwicheries de la rue derrière sont deux fois moins chères qu'en face du campus, à cinq minutes à pied.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Poser sa question tout de suite",
    categorie: "Études",
    texte: "Une incompréhension non traitée en cours devient une heure de travail le soir. Le calcul est vite fait.",
    auteur: "L'équipe pédagogique"
  },

  // ===== AJOUTEZ VOS FICHES CI-DESSOUS =====
  {
    titre: "Comprendre avant d'avancer",
    categorie: "Études",
    texte: "Ne passez jamais à la suite d'un cours si une étape vous échappe encore. Une notion mal comprise aujourd'hui devient un blocage demain. Prenez le temps de poser vos questions, de refaire les exemples et de reformuler avec vos propres mots : apprendre lentement mais solidement va toujours plus loin qu'apprendre vite et à moitié.",
    auteur: "Hana"
  },

  {
    titre: "Demandez de l'aide à vos proches quand vous ne vous sentez pas bien",
    categorie: "Bonheur et amour",
    texte: "Quand tout vas mal, il faut consulté de l'aide a vos amis, ils peuvent s'avérer plus sage qu'ils n'en n'ont l'air(sauf si votre ami c'est Skander)",
    auteur: "Youssef"
  },

    {
    titre: "Le stress au travail",
    categorie: "bien etre",
    texte: "il faut penser a boire de l'eau et a bien respirer pour etre plus detendue",
    auteur: "Yogaman"
  }, 
  {
    titre: "Bien dormir",
    categorie: "santé",
    texte: "il faut bien dormir pour etre en forme pour faire des math et du travail forcé dans la société",
    auteur: "Le Capitaliste"
  },
  {
    titre: "prendre soin de son bien étre psychologique",
    categorie: "santé",
    texte: "méme en travaillant il faut toujours faire ses loisirs afin d'éviter la depression",
    auteur: "La piece"
  },

  {
    titre: "Bien travailler",
    categorie: "Études",
    texte: "Il faut bien s'organiser",
    auteur: "Kenza"
  },

  {
    titre: "Comment bien larp",
    categorie: "Larping",
    texte: "Il ne faut jamais donner trop de détails. Utiliser <ça dépend> quand tu ne connait pas le sujet. Il faut connaître quelques mot clés et les spam",
    auteur: "Larp king"
  },
  


  // ===== FIN DE VOS FICHES =====

];
