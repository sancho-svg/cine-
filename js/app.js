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

/* ===== sources.js ===== */
/* Ciné — recherche large, progressive, SANS PLAFOND DE SITES.
   - plusieurs moteurs web et vidéo, en français ;
   - tout domaine public qui répond peut ramener des fiches, même inconnu ;
   - si une page contient un lien vers une vidéo publique, on suit ce lien,
     quel que soit le domaine ;
   - plafonds uniquement : le temps (45 s), le nombre de cartes, et les filtres
     de type, de langue et de bande-annonce. Timeout ~8 s par source. */
"use strict";

window.BOBINE_SOURCES = (() => {
  const TIMEOUT = 8000;
  const DELAI_GLOBAL = 45000;

  function avecTimeout(ms) {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), ms);
    return { signal: c.signal, fin: () => clearTimeout(t) };
  }

  async function fetchJSON(url, options = {}) {
    const { signal, fin } = avecTimeout(options.timeout || TIMEOUT);
    try {
      const { timeout, ...envoi } = options;
      const rep = await fetch(url, { signal, ...envoi });
      if (!rep.ok) throw new Error("http " + rep.status);
      return await rep.json();
    } finally { fin(); }
  }

  async function fetchTexte(url, options = {}) {
    const { signal, fin } = avecTimeout(options.timeout || TIMEOUT);
    try {
      const rep = await fetch(url, { signal });
      if (!rep.ok) throw new Error("http " + rep.status);
      return await rep.text();
    } finally { fin(); }
  }

  function domaine(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return "web"; }
  }

  function texte(s, n = 300) {
    return (s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  }

  /* ---------- Lecteurs intégrables : hôtes connus et sûrs seulement ---------- */
  function embedPour(url) {
    if (!url) return null;
    let u;
    try { u = new URL(url); } catch { return null; }
    const h = u.hostname.replace(/^www\./, "");
    const p = u.pathname;

    if (h === "youtube.com" || h === "m.youtube.com" || h === "youtu.be") {
      const id = h === "youtu.be" ? p.slice(1) : u.searchParams.get("v");
      return id ? `https://www.youtube-nocookie.com/embed/${id}?hl=fr&rel=0` : null;
    }
    if (h === "dailymotion.com" || h === "dai.ly") {
      const id = h === "dai.ly" ? p.slice(1) : (p.match(/\/video\/([a-z0-9]+)/i) || [])[1];
      return id ? `https://www.dailymotion.com/embed/video/${id}` : null;
    }
    if (h === "archive.org") {
      const id = (p.match(/\/details\/([^/]+)/) || [])[1];
      return id ? `https://archive.org/embed/${id}` : null;
    }
    if (h === "odysee.com") {
      return p.length > 1 ? `https://odysee.com/$/embed${p}` : null;
    }
    if (u.protocol === "https:" && /peer|tube|video/.test(h) && /^\/(videos\/)?watch\//.test(p)) {
      const id = (p.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i) || [])[1];
      return id ? `https://${h}/videos/embed/${id}` : null;
    }
    if (h === "ok.ru") {
      const id = (p.match(/\/video\/(\d+)/) || [])[1];
      return id ? `https://ok.ru/videoembed/${id}` : null;
    }
    if (h === "vk.com" || h === "vkvideo.ru") {
      const m = p.match(/video(-?\d+)_(\d+)/) || (u.searchParams.get("z") || "").match(/video(-?\d+)_(\d+)/) || [];
      return m[1] ? `https://vk.com/video_ext.php?oid=${m[1]}&id=${m[2]}` : null;
    }
    if (h === "upload.wikimedia.org") return { video: url };
    if (h === "commons.wikimedia.org") {
      const f = u.searchParams.get("title");
      return f ? { fichier: f } : null;
    }
    if (h === "arte.tv") {
      const id = (p.match(/([0-9]{6,7}-[0-9A-Z])/) || [])[1];
      const embed = url.includes("/embed") ? url : (id ? `https://www.arte.tv/embeds/fr/${id}` : null);
      return embed || null;
    }
    if (h === "rts.ch") {
      return url.includes("/embed/") ? url : null;
    }
    if (h === "onf.ca" || h === "nfb.ca") {
      const id = (p.match(/film\/([^/]+)/) || [])[1];
      return url.includes("/embed") ? url : (id ? `https://www.onf.ca/embed/${id}/` : null);
    }
    if (h === "vimeo.com") {
      const id = (p.match(/\/(\d{6,})/) || [])[1];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    /* Tout autre hôte : pas d'iframe inventée. Le résultat s'affiche quand même. */
    return null;
  }

  function ficheDepuisLien(url, extra = {}) {
    const emb = embedPour(url);
    return Object.assign({
      id: url,
      titre: extra.titre || "",
      createur: extra.createur || null,
      annee: extra.annee || null,
      duree: extra.duree || null,
      site: domaine(url),
      url,
      embed: emb,
      vignette: extra.vignette || null,
      resume: extra.resume || "",
      source: extra.source || "web",
      langue: extra.langue || null
    }, extra);
  }

  /* ---------- Moteurs ---------- */

  async function internetArchive(mode, requetes) {
    const lang = "AND (language:french OR language:fre OR language:français OR title:(vf OR vostfr OR français))";
    const champs = ["identifier", "title", "description", "year", "runtime", "creator", "collection"].map(encodeURIComponent).join("&fl%5B%5D=");
    const sortis = [];
    /* Toutes les requêtes, en parallèle : aucune limite sur leur nombre. */
    const taches = requetes.map(async (req) => {
      const q = encodeURIComponent(`(${req}) AND mediatype:(movies) ${lang}`);
      const url = `https://archive.org/advancedsearch.php?q=${q}&fl%5B%5D=${champs}&rows=40&page=1&output=json`;
      const data = await fetchJSON(url);
      const docs = (data.response && data.response.docs) || [];
      for (const d of docs) {
        let duree = null;
        if (d.runtime) {
          const rt = Array.isArray(d.runtime) ? d.runtime[0] : d.runtime;
          if (/^\d+$/.test(String(rt))) duree = Math.round(+rt / 60);
          else {
            const parts = String(rt).split(":").map(Number);
            if (parts.length === 3) duree = parts[0] * 60 + parts[1];
            else if (parts.length === 2) duree = parts[0];
          }
        }
        const coll = Array.isArray(d.collection) ? d.collection : [d.collection];
        sortis.push({
          id: "ia-" + d.identifier,
          titre: texte(Array.isArray(d.title) ? d.title[0] : d.title, 160),
          createur: Array.isArray(d.creator) ? d.creator[0] : (d.creator || null),
          annee: d.year ? +d.year : null,
          duree,
          site: "archive.org",
          url: "https://archive.org/details/" + d.identifier,
          embed: "https://archive.org/embed/" + d.identifier,
          vignette: `https://archive.org/services/img/${d.identifier}`,
          resume: texte(d.description, 320),
          source: "internet-archive",
          langue: null,
          sourceCinema: coll.some((c) => /feature_films|film_noir|silent_film|prelinger|sci-fi/i.test(String(c))),
          typeSource: coll.some((c) => /documentar/i.test(String(c))) ? "doc" : null
        });
      }
    });
    await Promise.allSettled(taches);
    return sortis;
  }

  async function dailymotion(mode, requetes) {
    const sortis = [];
    const taches = requetes.map(async (req) => {
      const url = "https://api.dailymotion.com/videos?search=" + encodeURIComponent(req) +
        "&fields=id,title,duration,owner.screenname,created_time,thumbnail_360_url,description,languages" +
        "&limit=50&language=fr&locale=fr";
      const data = await fetchJSON(url);
      for (const v of data.list || []) {
        const annee = v.created_time ? new Date(v.created_time * 1000).getFullYear() : null;
        sortis.push({
          id: "dm-" + v.id,
          titre: texte(v.title, 160),
          createur: v["owner.screenname"] || null,
          annee,
          duree: v.duration ? Math.round(v.duration / 60) : null,
          site: "dailymotion.com",
          url: "https://www.dailymotion.com/video/" + v.id,
          embed: "https://www.dailymotion.com/embed/video/" + v.id,
          vignette: v.thumbnail_360_url || null,
          resume: texte(v.description, 320),
          source: "dailymotion",
          langue: null,
          metaLangue: (v.languages && v.languages[0]) || null
        });
      }
    });
    await Promise.allSettled(taches);
    return sortis;
  }

  const INSTANCES_PEERTUBE = ["framatube.org", "video.lqdn.fr", "peertube.stream"];

  async function peertube(mode, requetes) {
    const sortis = [];
    /* toutes les requêtes × toutes les instances, en parallèle */
    const taches = requetes.flatMap((req) => INSTANCES_PEERTUBE.map(async (hote) => {
      const url = `https://${hote}/api/v1/search/videos?search=${encodeURIComponent(req)}&languageOneOf=fr&count=15`;
      const data = await fetchJSON(url, { timeout: 6000 });
      for (const v of data.data || data || []) {
        sortis.push({
          id: "pt-" + hote + "-" + (v.uuid || v.id),
          titre: texte(v.name, 160),
          createur: v.account && v.account.displayName || null,
          annee: v.publishedAt ? new Date(v.publishedAt).getFullYear() : null,
          duree: v.duration ? Math.round(v.duration / 60) : null,
          site: hote,
          url: `https://${hote}/videos/watch/${v.uuid || v.id}`,
          embed: `https://${hote}/videos/embed/${v.uuid || v.id}`,
          vignette: v.thumbnailUrl || null,
          resume: texte(v.description, 320),
          source: "peertube",
          langue: null,
          metaLangue: "fr"
        });
      }
    }));
    await Promise.allSettled(taches);
    return sortis;
  }

  async function odysee(mode, requetes) {
    const url = "https://api.na-backend.odysee.com/api/v1/proxy?m=claim_search";
    const taches = requetes.map(async (req) => {
      const corps = {
        jsonrpc: "2.0", id: 1, method: "claim_search",
        params: { text: req, claim_type: ["stream"], media_type: ["video"],
                  any_language: ["fr"], page_size: 20, order_by: ["relevance"] }
      };
      const data = await fetchJSON(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corps)
      });
      const items = (data.result && data.result.items) || [];
      return items.map((it) => ({
        id: "od-" + it.claim_id,
        titre: texte(it.name && it.value ? (it.value.title || it.name) : it.name, 160),
        createur: it.signing_channel && it.signing_channel.name || null,
        annee: null,
        duree: it.value && it.value.video && it.value.video.duration ? Math.round(it.value.video.duration / 60) : null,
        site: "odysee.com",
        url: "https://odysee.com/" + (it.canonical_url || "").replace("lbry://", "").replace(/#/g, ":"),
        embed: it.canonical_url ? "https://odysee.com/$/embed/" + it.canonical_url.replace("lbry://", "").replace(/#/g, ":") : null,
        vignette: it.value && it.value.thumbnail ? it.value.thumbnail.url : null,
        resume: texte(it.value && it.value.description, 320),
        source: "odysee",
        langue: null,
        metaLangue: "fr"
      }));
    });
    const lots = await Promise.allSettled(taches);
    return lots.filter((l) => l.status === "fulfilled").flatMap((l) => l.value);
  }

  async function wikimediaCommons(mode, requetes) {
    const taches = requetes.map(async (req) => {
      const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
        "&generator=search&gsrsearch=" + encodeURIComponent(req + " filetype:video") +
        "&gsrlimit=20&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=480";
      const data = await fetchJSON(url);
      const pages = (data.query && data.query.pages ? Object.values(data.query.pages) : []);
      return pages.map((p) => {
        const info = p.imageinfo && p.imageinfo[0];
        if (!info) return null;
        const annee = info.extmetadata && info.extmetadata.DateTimeOriginal
          ? parseInt((info.extmetadata.DateTimeOriginal.value || "").slice(0, 4), 10) : null;
        return {
          id: "wc-" + p.pageid,
          titre: texte(p.title.replace(/^File:|^Fichier:/, "").replace(/\.(webm|ogv|mp4|dv|mid)$/i, ""), 160),
          createur: info.extmetadata && info.extmetadata.Artist ? texte(info.extmetadata.Artist.value, 80) : null,
          annee: isNaN(annee) ? null : annee,
          duree: null,
          site: "commons.wikimedia.org",
          url: info.descriptionurl || ("https://commons.wikimedia.org/wiki/" + encodeURIComponent(p.title)),
          embed: { video: info.url, fichier: p.title },
          vignette: info.thumburl || null,
          resume: texte(info.extmetadata && info.extmetadata.ImageDescription ? info.extmetadata.ImageDescription.value : "", 320),
          source: "wikimedia-commons",
          langue: null
        };
      });
    });
    const lots = await Promise.allSettled(taches);
    return lots.filter((l) => l.status === "fulfilled").flatMap((l) => l.value).filter(Boolean);
  }

  /* ---------- Suivi de liens : tout domaine public ---------- */
  const MOTIFS_VIDEOS = [
    /https?:\/\/(?:www\.|m\.)?youtube\.com\/watch\?v=[\w-]{6,}/g,
    /https?:\/\/(?:www\.)?youtu\.be\/[\w-]{6,}/g,
    /https?:\/\/(?:www\.)?dailymotion\.com\/video\/[a-z0-9]+/gi,
    /https?:\/\/(?:www\.)?archive\.org\/details\/[\w.\-\/]+/g,
    /https?:\/\/odysee\.com\/@[\w:\-.\/]+/g,
    /https?:\/\/[a-z0-9.\-]+\/videos\/watch\/[0-9a-f\-]{20,}/gi,
    /https?:\/\/(?:www\.)?vimeo\.com\/\d{6,}/g,
    /https?:\/\/(?:www\.)?ok\.ru\/video\/\d+/g,
    /https?:\/\/vk\.com\/video-?\d+_\d+/g
  ];

  function liensVideosDans(textePage) {
    const trouves = new Set();
    for (const motif of MOTIFS_VIDEOS) {
      const ms = textePage.match(motif) || [];
      for (const m of ms) trouves.add(m.split("&")[0].replace(/[)\]"'>.,]+$/, ""));
    }
    return [...trouves].slice(0, 25);
  }

  async function lecturePublique(url) {
    /* D'abord direct. Si le CORS bloque, lecture via un service public de lecture
       de pages (aucune clé, aucune restriction de domaine). */
    try { return await fetchTexte(url, { timeout: 6000 }); } catch { /* CORS probable */ }
    const lecteurs = [
      "https://r.jina.ai/" + url,
      "https://api.allorigins.win/raw?url=" + encodeURIComponent(url)
    ];
    for (const l of lecteurs) {
      try { return await fetchTexte(l, { timeout: 8000 }); } catch { /* suivant */ }
    }
    return null;
  }

  async function suiviDeLiens(mode, requetes) {
    const moteur = "https://lite.duckduckgo.com/lite/?q=" + encodeURIComponent(requetes[0]);
    const page = await lecturePublique(moteur);
    if (!page) return [];
    const liens = liensVideosDans(page);
    const sortis = [];
    for (const lien of liens) {
      const f = ficheDepuisLien(lien, { source: "web-suivi", titre: "" });
      sortis.push(f);
    }
    return sortis;
  }

  /* ---------- Construction des requêtes par onglet.
     Aucune limite sur leur nombre : toutes les variantes francophones partent. ---------- */
  function requetes(mode, phrase) {
    const base = phrase.trim();
    if (!base) return [];
    if (mode === "film") {
      return [
        `${base} film complet`,
        `${base} film entier VF`,
        `${base} long métrage français`,
        `${base} film complet français -documentaire -reportage`
      ];
    }
    if (mode === "serie") {
      return [
        `${base} épisode VF`,
        `${base} saison VF`,
        `${base} VOSTFR`,
        `${base} version française`,
        `${base} sous-titré français`,
        `${base} épisode 1 VF`
      ];
    }
    return [
      `${base} documentaire`,
      `${base} documentaire français`,
      `${base} reportage VF`,
      `${base} doc français`
    ];
  }

  const MOTEURS = [internetArchive, dailymotion, peertube, wikimediaCommons, odysee, suiviDeLiens];

  /* ---------- Recherche progressive ---------- */
  async function chercher(mode, phrases, options = {}) {
    const cumul = [];
    const vus = new Set();
    let onLot = options.onLot || (() => {});
    let echecTotal = true;

    const requetesParMoteur = MOTEURS.map((m) => (Array.isArray(phrases) ? phrases : [phrases]));

    const taches = MOTEURS.map((moteur, i) =>
      moteur(mode, requetesParMoteur[i])
        .then((items) => {
          if (!Array.isArray(items)) return;
          if (items.length) echecTotal = false;
          let nouveautes = 0;
          for (const it of items) {
            if (!it || !it.titre) continue;
            const cle = normaliserTitre(it.titre) + "|" + domaine(it.url);
            if (vus.has(cle) || vus.has(normaliserTitre(it.titre))) continue;
            vus.add(cle);
            cumul.push(it);
            nouveautes++;
          }
          if (nouveautes) onLot(cumul.slice());
        })
        .catch(() => { /* source muette : on passe à la suivante */ })
    );

    const garde = new Promise((resoudre) => setTimeout(resoudre, DELAI_GLOBAL));
    await Promise.race([Promise.allSettled(taches), garde]);
    return { resultats: cumul, echecTotal };
  }

  function normaliserTitre(t) {
    return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\b(film complet|film entier|long m[eé]trage|vf|vostfr|hd|4k)\b/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  return { chercher, embedPour, requetes, normaliserTitre, ficheDepuisLien, lecturePublique };
})();
