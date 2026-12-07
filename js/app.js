/* ===== seeds.js ===== */
/* Ciné — graines, genres, thèmes et sélection locale ARTE.
   Les graines sont des points de départ à compléter, pas une limite. */
"use strict";

window.BOBINE_SEEDS = (() => {
  const THEMES_FILMS = {
    calme: {
      mots: ["calme", "apaisant", "contemplatif", "poetique", "paisible", "doux", "zen"],
      titres: ["Un homme qui dort", "Le genou de Claire", "La chambre verte", "Conte d'automne"]
    },
    comedie: {
      mots: ["drole", "comedie", "rigoler", "amusant", "rire"],
      titres: ["Le dîner de cons", "La chèvre", "Les visiteurs", "La grande vadrouille"]
    },
    triste: {
      mots: ["triste", "melancolique", "emouvant", "pleurer"],
      titres: ["Les parapluies de Cherbourg", "Amour", "La vie d'Adèle"]
    },
    horreur: {
      mots: ["peur", "horreur", "effrayant", "terrifiant", "frisson"],
      titres: ["Les diaboliques", "Eyes Without a Face", "Martyrs"]
    },
    amour: {
      mots: ["amour", "romantique", "romance", "amoureux"],
      titres: ["Le fabuleux destin d'Amélie Poulain", "La boum", "Un homme et une femme"]
    },
    bataille: {
      mots: ["bataille", "guerre", "militaire", "combats"],
      titres: ["La grande illusion", "Le vieux fusil", "La bataille du rail", "Capitaine Conan"]
    },
    historique: {
      mots: ["historique", "royaute", "chevalerie"],
      titres: ["La reine Margot", "La prise du pouvoir par Louis XIV", "Cyrano de Bergerac"]
    },
    enfants: {
      mots: ["enfants", "famille", "enfant", "petits"],
      titres: ["Le petit prince", "Kirikou et la sorcière", "Les vacances du petit Nicolas"]
    },
    scifi: {
      mots: ["science-fiction", "science fiction", "sf", "futuriste", "espace"],
      titres: ["La jetée", "Alphaville", "Le cinquième élément"]
    },
    polar: {
      mots: ["policier", "polar", "enquete", "crime", "meurtre"],
      titres: ["Le samouraï", "Quai des orfèvres", "Le cercle rouge"]
    },
    aventure: {
      mots: ["aventure", "tresor", "periple"],
      titres: ["Le salaire de la peur", "Fanfan la tulipe", "Les aventuriers"]
    },
    classique: {
      mots: ["classique", "classiques", "patrimoine"],
      titres: ["Les enfants du paradis", "Les quatre cents coups", "La règle du jeu",
               "Le salaire de la peur", "Hiroshima mon amour", "Les tontons flingueurs",
               "Le corbeau", "La grande illusion"]
    },
    politique: {
      mots: ["scandale", "politique", "pouvoir", "corruption"],
      titres: ["L'exercice de l'État", "Quai d'Orsay", "L'ivresse du pouvoir",
               "Section spéciale", "Le promeneur du Champ-de-Mars", "La raison d'État",
               "Le capital", "Z"]
    },
    nature: {
      mots: ["nature", "ocean", "animaux", "animal", "bete", "loups", "lion"],
      titres: ["L'ours", "Le règne animal", "Mia et le lion blanc", "Danse avec les loups",
               "Belle et Sébastien", "Le dernier des Mohicans"]
    }
  };

  const SERIES_THEMES = {
    politique: {
      mots: ["scandale", "politique", "pouvoir", "corruption"],
      titres: ["Baron noir", "Les hommes de l'ombre", "Marseille", "Le bureau des légendes"]
    },
    nature: {
      mots: ["nature", "ocean", "animaux", "animal", "bete"],
      titres: ["Belle et Sébastien", "L'ami des bêtes"]
    }
  };

  const GENRES_FILMS = ["Tout", "Polar", "Science-fiction", "Comédie", "Drame", "Thriller",
    "Animation", "Aventure", "Fantastique", "Horreur", "Guerre", "Western", "Romance",
    "Historique", "Action", "Musical"];

  const GENRES_SERIES = ["Tout", "Policier", "Comédie", "Science-fiction", "Drame", "Thriller",
    "Animation", "Fantastique", "Horreur", "Historique", "Romance", "Aventure", "Médical"];

  const THEMES_DOCS = ["Tout", "Nature", "Science", "Histoire", "Société", "Portraits",
    "Arts", "Voyage", "Gastronomie"];

  const SUGGESTIONS_DOCS = ["océan", "climat", "Kafka", "Ukraine", "cuisine", "mythes", "Poutine"];

  const ARTE_COLLECTIONS = [
    { titre: "Arte Reportage", theme: "Société" },
    { titre: "Invitation au voyage", theme: "Voyage" },
    { titre: "360° Géographie", theme: "Voyage" },
    { titre: "Karambolage", theme: "Arts" },
    { titre: "Philosophie", theme: "Société" },
    { titre: "Xenius", theme: "Science" },
    { titre: "Tracks", theme: "Arts" },
    { titre: "Square", theme: "Arts" },
    { titre: "Le monde selon Monsanto", theme: "Société" },
    { titre: "Notre pain quotidien", theme: "Gastronomie" },
    { titre: "Planète océan", theme: "Nature" },
    { titre: "La fabrique du consentement", theme: "Société" },
    { titre: "Les nouveaux explorateurs", theme: "Voyage" }
  ];

  const ARTE_THEMES = ["océan", "climat", "volcan", "Kafka", "Ukraine", "Poutine",
    "cuisine", "mythes", "nature", "espace", "montagne", "désert",
    "musique", "peinture", "Rome antique", "Égypte", "cerveau", "animaux",
    "forêt", "Arctique", "seconde guerre mondiale", "philosophie", "architecture",
    "photographie", "vin", "fromage", "jazz", "opéra", "littérature française"];

  function slug(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  const ARTE_LOCALES = (() => {
    const fiches = ARTE_COLLECTIONS.map((c) => ({
      id: "arte-" + slug(c.titre),
      titre: c.titre,
      createur: "ARTE",
      annee: null,
      duree: null,
      site: "arte.tv",
      url: "https://www.arte.tv/fr/search/?q=" + encodeURIComponent(c.titre),
      embed: null,
      vignette: null,
      resume: "Collection ARTE à retrouver sur arte.tv.",
      source: "arte-local",
      langue: "VF",
      type: "doc"
    }));
    const fichesTheme = ARTE_THEMES.map((t) => ({
      id: "arte-theme-" + slug(t),
      titre: "Documentaires ARTE — " + t,
      createur: "ARTE",
      annee: null,
      duree: null,
      site: "arte.tv",
      url: "https://www.arte.tv/fr/search/?q=" + encodeURIComponent(t + " documentaire"),
      embed: null,
      vignette: null,
      resume: "Documentaires ARTE sur « " + t + " », à retrouver sur arte.tv.",
      source: "arte-local",
      langue: "VF",
      type: "doc"
    }));
    return fiches.concat(fichesTheme);
  })();

  function sansAccent(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function detecterTheme(phrase, mode) {
    const p = " " + sansAccent(phrase) + " ";
    const tables = mode === "serie" ? [SERIES_THEMES, THEMES_FILMS] : [THEMES_FILMS, SERIES_THEMES];
    for (const table of tables) {
      for (const [nom, theme] of Object.entries(table)) {
        for (const mot of theme.mots) {
          const m = sansAccent(mot);
          if (p.includes(" " + m + " ") || p.includes(m)) return { theme: nom, titres: theme.titres.slice() };
        }
      }
    }
    return null;
  }

  function detecterPeriode(phrase) {
    const p = sansAccent(phrase);
    if (/soixante.dix|ann[e]es 70/.test(p)) return { debut: 1970, fin: 1979 };
    if (/quatre.vingt|ann[e]es 80/.test(p)) return { debut: 1980, fin: 1989 };
    if (/ann[e]es 90/.test(p)) return { debut: 1990, fin: 1999 };
    if (/ann[e]es 2000|ann[e]es deux mille/.test(p)) return { debut: 2000, fin: 2009 };
    if (/ann[e]es 2010/.test(p)) return { debut: 2010, fin: 2019 };
    let m = p.match(/(19\d0|20[01]0)\s*[-–]\s*(19\d{2}|20[012]\d)/);
    if (m) return { debut: parseInt(m[1], 10), fin: parseInt(m[2], 10) };
    m = p.match(/ann[e]es\s*(19\d0|20[01]0)/);
    if (m) { const d = parseInt(m[1], 10); return { debut: d, fin: d + 9 }; }
    return null;
  }

  return {
    THEMES_FILMS, SERIES_THEMES, GENRES_FILMS, GENRES_SERIES, THEMES_DOCS,
    SUGGESTIONS_DOCS, ARTE_LOCALES, detecterTheme, detecterPeriode, slug
  };
})();

/* ===== classify.js ===== */
/* Ciné — étanchéité des trois onglets, langue VF/VOSTFR, rejet des bandes-annonces.
   Règle absolue : un doute n'est affiché dans aucun onglet. */
"use strict";

window.BOBINE_CLASSIFY = (() => {
  const N = (s) => (s || "").toLowerCase();

  const TRAILER_MOTS = [
    "bande-annonce", "bande annonce", "bande-annonce officielle", "trailer", "teaser",
    "teasing", "extrait", "making-of", "making of", "avant-premiere", "avant-première",
    "sneak peek", "clip officiel", "preview", "spot", "promo", "трейлер"
  ];

  function estBandeAnnonce(c) {
    const t = N(c.titre) + " " + N(c.resume);
    if (TRAILER_MOTS.some((m) => t.includes(m))) return true;
    if (c.sourceMarque === "extrait" || c.sourceMarque === "bonus") return true;
    if (c.duree && c.duree <= 12 && /(spot|promo|publicit[eé])/.test(t)) return true;
    return false;
  }

  const LANGUE_OK = ["vf", "vff", "vfi", "vostfr", "vost", "stfr", "truefrench", "french",
    "français", "francais", "sous-titré", "sous-titre", "sous titres", "sous-titres",
    "version française", "version francaise", "subtitles fr", "st fr"];
  const SOURCES_FR = ["arte.tv", "onf.ca", "nfb.ca", "rts.ch", "france.tv", "tv5mondeplus.com",
    "tv5monde.com", "cinematheque.fr", "wikiflix.toolforge.org", "henri", "ina.fr"];

  function estEcritureNonLatine(s) {
    return /[\u0400-\u04FF\u0600-\u06FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/.test(s || "");
  }

  function langueFrancaise(c) {
    const t = N(c.titre) + " " + N(c.resume) + " " + N(c.metaLangue);
    if (c.langue === "VF" || c.langue === "VOSTFR") return c.langue;
    if (c.metaLangue && /^(fr|fre|fra|french)$/i.test(c.metaLangue)) return "VF";
    if (LANGUE_OK.some((m) => t.includes(m))) {
      return /vost|st fr|stfr|sous-titr|sous titr/.test(t) ? "VOSTFR" : "VF";
    }
    if ((c.site && SOURCES_FR.some((d) => c.site.includes(d))) || SOURCES_FR.some((d) => (c.url || "").includes(d))) return "VF";
    if (estEcritureNonLatine(c.titre)) return null;
    const sansAccent = N(c.titre).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const motsFr = [" le ", " la ", " les ", " des ", " une ", " un ", " et ", " du ", " qui ", " dans "];
    const titrePadded = " " + sansAccent + " ";
    const fr = motsFr.filter((m) => titrePadded.includes(m)).length;
    const anglo = /\b(the|of|and|from|with|full movie|watch|episode)\b/.test(sansAccent);
    if (fr >= 1 && !anglo) return "VF";
    if (!anglo && !/[a-z]{3,}/.test(sansAccent)) return "VF";
    return null;
  }

  const DOC_MARQUES = [
    "documentaire", "documentary", "reportage", "docu", "magazine", "investigation",
    "grand format", "les dessous", "révélations", "grand reportage",
    "journal", "jt ", "émission d'info", "emission d'info", "débat", "debat", "entretien",
    "cash investigation", "complément d'enquête", "complement d'enquete", "envoyé spécial",
    "envoye special", "zone interdite", "sept à huit", "c dans l'air", "mediapart",
    "thinkerview", "public sénat", "public senat", "france 24", "arte reportage",
    "infrarouge", "le monde en face", "c'est pas sorcier", "c est pas sorcier",
    "échappées belles", "echappees belles", "des racines et des ailes", "thalassa",
    "blast", "le monde", "lcp", "cnews", "bfm", "ina", "cours", "tutoriel", "masterclass",
    "webinaire", "mooc", "conférence", "conference", "leçon", "lecon"
  ];
  const DOC_MARQUES_MOTS = ["doc", "documentaires", "reportages", "débat", "debat"];

  const SERIE_MARQUES = [
    "série", "serie", "saison", "season", "épisode", "episode", "épisodes", "episodes",
    "feuilleton", "intégrale", "integrale"
  ];

  const FILM_MARQUES = ["film complet", "film entier", "long métrage", "long metrage", "téléfilm", "telefilm"];

  function marqueSerie(t) {
    const s = N(t);
    if (SERIE_MARQUES.some((m) => s.includes(m))) return true;
    if (/\bs\d{1,2}\s?e\s?\d{1,3}\b/.test(s)) return true;
    if (/\b\d{1,2}x\d{1,3}\b/.test(s)) return true;
    if (/(saison|s[ée]ries|episode|épisode)\s+(un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|premier|premi[èe]re)\b/.test(s)) return true;
    return false;
  }

  function marqueDoc(t) {
    const s = N(t);
    if (DOC_MARQUES.some((m) => s.includes(m))) return true;
    const sansAccent = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return DOC_MARQUES_MOTS.some((m) => new RegExp("\\b" + m + "\\b").test(sansAccent));
  }

  function marqueFilm(t) {
    const s = N(t);
    return FILM_MARQUES.some((m) => s.includes(m));
  }

  function numEpisode(t) {
    const s = N(t);
    let m = s.match(/\bs(\d{1,2})\s?e\s?(\d{1,3})\b/);
    if (m) return { saison: +m[1], ep: +m[2] };
    m = s.match(/\b(\d{1,2})x(\d{1,3})\b/);
    if (m) return { saison: +m[1], ep: +m[2] };
    m = s.match(/saison\s*(\d{1,2}).*?[eé]pisode\s*(\d{1,3})/);
    if (m) return { saison: +m[1], ep: +m[2] };
    m = s.match(/[eé]pisode\s*(\d{1,3})/);
    if (m) return { saison: null, ep: +m[1] };
    return null;
  }

  function matchEpisodeTitre(requete, titre) {
    const rq = numEpisode(requete);
    const rt = numEpisode(titre);
    if (!rq) return true;
    if (!rt) return false;
    if (rq.saison && rt.saison && rq.saison !== rt.saison) return false;
    if (rq.ep !== rt.ep) return false;
    return true;
  }

  function typeDuCandidat(c) {
    if (estBandeAnnonce(c)) return null;

    const doc = c.typeSource || marqueDoc(c.titre + " " + (c.resume || ""));
    const serie = c.typeSource === "serie" || marqueSerie(c.titre);
    const filmMarque = c.typeSource === "film" || marqueFilm(c.titre);
    const d = c.duree || 0;

    if (doc) return "doc";
    if (serie) return "serie";

    if (filmMarque) {
      if (d && d < 8) return null;
      return "film";
    }

    if (c.sourceCinema && d >= 10) return "film";
    if (c.typeSource === "replay-fiction" && d >= 40) return "film";

    if (d >= 75) return c.sourceCinema ? "film" : null;
    if (d > 0 && d < 8) return null;

    return null;
  }

  function garder(c, mode) {
    if (estBandeAnnonce(c)) return null;
    const langue = langueFrancaise(c);
    if (!langue) return null;
    const type = typeDuCandidat(c);
    if (type !== mode) return null;
    return langue;
  }

  return {
    estBandeAnnonce, langueFrancaise, typeDuCandidat, garder,
    marqueDoc, marqueSerie, marqueFilm, numEpisode, matchEpisodeTitre
  };
})();
