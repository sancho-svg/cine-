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
/* ===== wiki.js ===== */
/* Ciné — Wikipédia francophone et Wikidata.
   Synopsis sans rien inventer, liste des épisodes par saison, résolution d'œuvre
   (titre canonique, alias, année, type) pour ne pas mélanger deux homonymes. */
"use strict";

window.BOBINE_WIKI = (() => {
  const FR = "https://fr.wikipedia.org/w/api.php";

  async function apiWiki(params) {
    const url = FR + "?format=json&origin=*&" + new URLSearchParams(params);
    const rep = await fetch(url);
    if (!rep.ok) throw new Error("http " + rep.status);
    return rep.json();
  }

  /* ---------- Synopsis ---------- */
  async function resume(titre) {
    try {
      const rep = await fetch("https://fr.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(titre) +
        "?redirect=true", { headers: { "Accept-Language": "fr" } });
      if (!rep.ok) return null;
      const data = await rep.json();
      if (data.type === "disambiguation") return { resume: null, homonymie: true, page: data.titles && data.titles.canonical };
      return data.extract ? { resume: data.extract, page: data.titles && data.titles.canonical, homonymie: false } : null;
    } catch { return null; }
  }

  /* ---------- Résolution d'œuvre (Wikidata) ---------- */
  const TYPES_WIKIDATA = {
    Q11424: "film", Q24869: "film", Q506240: "film", Q40860: "film",
    Q5398426: "serie", Q15744341: "serie", Q21197970: "serie",
    Q93204: "doc", Q2267305: "doc", Q130232: "doc", Q6913033: "doc"
  };

  async function resoudreOeuvre(titre) {
    try {
      const url = "https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&origin=*&language=fr&limit=5&search=" + encodeURIComponent(titre);
      const rep = await fetch(url);
      const data = await rep.json();
      const ids = (data.search || []).map((s) => s.id);
      if (!ids.length) return null;
      const urlEnt = "https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&props=labels|claims|aliases&languages=fr|en&ids=" + ids.join("|");
      const dataEnt = await (await fetch(urlEnt)).json();
      for (const id of ids) {
        const ent = dataEnt.entities && dataEnt.entities[id];
        if (!ent) continue;
        const p31 = (ent.claims && ent.claims.P31 || []).map((c) => c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value && c.mainsnak.datavalue.value.id);
        const type = (p31 || []).map((q) => TYPES_WIKIDATA[q]).find(Boolean) || null;
        const annees = (ent.claims && ent.claims.P577 || [])
          .map((c) => c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value && c.mainsnak.datavalue.value.time)
          .filter(Boolean).map((t) => parseInt(t.slice(1, 5), 10)).filter((n) => !isNaN(n));
        const label = ent.labels && (ent.labels.fr || ent.labels.en) ? (ent.labels.fr || ent.labels.en).value : null;
        if (!label) continue;
        const alias = ent.aliases && ent.aliases.fr ? ent.aliases.fr.map((a) => a.value) : [];
        return { id, label, alias, type, annee: annees.length ? Math.min(...annees) : null };
      }
      return null;
    } catch { return null; }
  }

  /* ---------- Grille des épisodes ---------- */
  function trouverPageEpisodes(titreSerie, recherche) {
    return apiWiki({
      action: "query", list: "search", srsearch: "Liste des épisodes de " + titreSerie,
      srlimit: 5, srnamespace: 0
    }).then((data) => {
      const hits = (data.query && data.query.search) || [];
      if (!hits.length) return null;
      const bon = hits.find((h) => /liste des [ée]pisodes/i.test(h.title)) || hits[0];
      return bon.title;
    }).catch(() => null);
  }

  async function wikitexte(titre) {
    const data = await apiWiki({ action: "parse", page: titre, prop: "wikitext", formatversion: 2 });
    return data.parse && data.parse.wikitext ? data.parse.wikitext[0].wikitext || "" : "";
  }

  function parseGrille(wiki) {
    /* Découpe par saisons (titres de section) puis lit les lignes d'épisodes. */
    const sections = wiki.split(/\n(?==+\s*[^\n]*[Ss]aison\s*\d+[^\n]*==+|\n)/g);
    const saisons = [];
    let courante = null;
    const lignes = wiki.split("\n");
    for (const ligne of lignes) {
      const hs = ligne.match(/^={2,4}\s*(?:Saison|Season)\s*(\d{1,2})/i);
      if (hs) { courante = { numero: +hs[1], episodes: [] }; saisons.push(courante); continue; }
      if (!courante) continue;
      const m = ligne.match(/^\|\s*(\d{1,3})\s*(?:\|\||\n)/);
      if (!m) continue;
      const nums = m[1];
      const liens = [...ligne.matchAll(/\[\[(?:[^\]|]*\|)?([^\]]+)\]\]/g)].map((x) => x[1].trim());
      const brut = ligne.replace(/\[\[([^\]|]*\|)?([^\]]+)\]\]/g, "$2").replace(/[{}<>|]/g, " ");
      const mots = brut.split(/\s+/).filter((w) => w && !/^\d+$/.test(w) && w.length > 2 && !/^(fr|vf|vostfr|ep|s\d)/i.test(w));
      const titre = (liens[0] || mots.slice(0, 8).join(" ") || "").trim();
      if (titre) courante.episodes.push({ numero: +nums, titre });
    }
    return saisons.filter((s) => s.episodes.length);
  }

  async function grilleEpisodes(titreSerie) {
    const page = await trouverPageEpisodes(titreSerie);
    if (!page) return null;
    try {
      const wiki = await wikitexte(page);
      const saisons = parseGrille(wiki);
      return saisons.length ? { page, saisons } : null;
    } catch { return null; }
  }

  return { resume, resoudreOeuvre, grilleEpisodes };
})();

/* ===== app.js ===== */
/* Ciné — application. Trois onglets étanches, VF/VOSTFR, recherche progressive. */
"use strict";

(() => {
  const C = window.BOBINE_CLASSIFY;
  const S = window.BOBINE_SEEDS;
  const W = window.BOBINE_WIKI;
  const SRC = window.BOBINE_SOURCES;

  const BANDEAUX = {
    doc: "Documentaires gratuits, en français",
    film: "Films entiers, en français",
    serie: "Séries, en français"
  };
  const PLACEHOLDERS = {
    doc: "Océan, Kafka, un sujet, une envie…",
    film: "Un titre, ou une envie : film calme, années 70…",
    serie: "Une série, un personnage, une envie…"
  };
  const VIDES = {
    doc: { gros: "Rien dans le ciné.", texte: "Aucun film en français, ni sous-titré en français, pour cette recherche." },
    film: { gros: "Rien dans le ciné.", texte: "Aucun film entier en français pour cette recherche." },
    serie: { gros: "Rien dans le ciné.", texte: "Aucune série en français pour cette recherche." }
  };
  const VIDE_FAVORIS = "Aucun favori pour l'instant. Le cœur sur une carte les garde dans ce navigateur.";
  const LIMITES = { doc: 80, film: 80, serie: 180 };
  const PAS = 18;

  const $ = (id) => document.getElementById(id);

  /* ================= État ================= */
  let etat = { q: "", mode: "doc", theme: "", duree: "", tri: "", fav: false };
  let groupes = [];
  let lotAffiche = PAS;
  let rechercheId = 0;
  let dejaAffiche = false;

  /* ================= Réglages (localStorage) ================= */
  const CLE_REGLAGES = "cine-reglages";
  const CLE_FAVORIS = "cine-favoris";
  const CLE_FAVORIS_WEB = "cine-favoris-web";

  function lireJSON(cle, defaut) {
    try {
      const v = localStorage.getItem(cle);
      return v ? JSON.parse(v) : defaut;
    } catch { return defaut; }
  }
  function ecrireJSON(cle, valeur) {
    try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch { /* plein ou refusé */ }
  }

  function sauverReglages() {
    ecrireJSON(CLE_REGLAGES, { version: 1, q: etat.q, mode: etat.mode, theme: etat.theme,
      duree: etat.duree, tri: etat.tri, fav: etat.fav });
  }
  function restaurerReglages() {
    const r = lireJSON(CLE_REGLAGES, null);
    if (!r || typeof r !== "object") return;
    etat.mode = ["doc", "film", "serie"].includes(r.mode) ? r.mode : etat.mode;
    etat.q = typeof r.q === "string" && r.q.length >= 2 ? r.q : etat.q;
    etat.theme = typeof r.theme === "string" ? r.theme : "";
    etat.duree = ["court", "moyen", "long"].includes(r.duree) ? r.duree : "";
    etat.tri = ["recent", "court", "long", "titre"].includes(r.tri) ? r.tri : "";
    etat.fav = !!r.fav;
  }

  function chargerFavoris() { return lireJSON(CLE_FAVORIS, []); }
  function estFavori(id) { return chargerFavoris().some((f) => f.id === id); }
  function basculerFavori(fiche) {
    let liste = chargerFavoris();
    if (liste.some((f) => f.id === fiche.id)) liste = liste.filter((f) => f.id !== fiche.id);
    else {
      liste.push(fiche);
      if (fiche.source !== "arte-local") {
        const web = lireJSON(CLE_FAVORIS_WEB, []).filter((f) => f.id !== fiche.id);
        web.push(fiche);
        ecrireJSON(CLE_FAVORIS_WEB, web.slice(-40));
      }
    }
    ecrireJSON(CLE_FAVORIS, liste);
  }

  /* ================= URL ================= */
  function ecrireURL() {
    const p = new URLSearchParams();
    if (etat.q) p.set("q", etat.q);
    if (etat.mode !== "doc") p.set("mode", etat.mode);
    if (etat.theme) p.set("theme", etat.theme);
    if (etat.duree) p.set("duree", etat.duree);
    if (etat.tri) p.set("tri", etat.tri);
    if (etat.fav) p.set("fav", "1");
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }

  function lireURL() {
    const p = new URLSearchParams(location.search);
    if (p.toString() === "") return false;
    if (p.has("q")) etat.q = p.get("q").trim();
    const mode = p.get("mode");
    if (mode === "film" || mode === "serie") etat.mode = mode;
    if (p.has("theme")) etat.theme = p.get("theme");
    if (["court", "moyen", "long"].includes(p.get("duree"))) etat.duree = p.get("duree");
    if (["recent", "court", "long", "titre"].includes(p.get("tri"))) etat.tri = p.get("tri");
    etat.fav = p.get("fav") === "1";
    return p.has("film") ? p.get("film") : true;
  }

  /* ================= Filtres, tri, classement ================= */
  function filtreDuree(groupe) {
    if (!etat.duree) return true;
    const d = groupe.representant.duree;
    if (!d) return true; /* durée inconnue : jamais éliminée par le filtre */
    if (etat.duree === "court") return d < 60;
    if (etat.duree === "moyen") return d >= 60 && d <= 95;
    return d > 95;
  }

  function score(groupe) {
    const f = groupe.representant;
    const q = etat.q.toLowerCase().trim();
    const t = (f.titre || "").toLowerCase();
    let s = 0;
    if (q && q.length >= 2) {
      const mots = q.split(/\s+/).filter((m) => m.length > 2);
      const tous = mots.length && mots.every((m) => t.includes(m));
      const certains = mots.some((m) => t.includes(m));
      s += tous ? 40 : certains ? 18 : 0;
    }
    const periode = S.detecterPeriode(etat.q);
    if (f.annee) {
      if (periode && f.annee >= periode.debut && f.annee <= periode.fin) s += 18;
      else if (!periode) s += 6;
    }
    if (f.langue === "VF") s += 8;
    else if (f.langue === "VOSTFR") s += 4;
    const d = f.duree;
    if (d) {
      if (etat.mode === "film" && d >= 70) s += 10;
      if (etat.mode === "serie" && d >= 18 && d <= 75) s += 10;
      if (etat.mode === "doc" && d >= 20) s += 10;
    }
    if (f.source === "arte-local") s -= 5;
    return s;
  }

  function trier(groupes) {
    const tri = etat.tri || (etat.mode === "serie" ? "episodes" : "pertinence");
    const copie = groupes.slice();
    if (tri === "pertinence") copie.sort((a, b) => score(b) - score(a));
    else if (tri === "recent") copie.sort((a, b) => (b.representant.annee || 0) - (a.representant.annee || 0));
    else if (tri === "court") copie.sort((a, b) => (a.representant.duree || 1e9) - (b.representant.duree || 1e9));
    else if (tri === "long") copie.sort((a, b) => (b.representant.duree || 0) - (a.representant.duree || 0));
    else if (tri === "titre") copie.sort((a, b) => a.representant.titre.localeCompare(b.representant.titre, "fr"));
    else if (tri === "episodes") copie.sort((a, b) => {
      const ea = C.numEpisode(a.representant.titre) || { saison: 99, ep: 999 };
      const eb = C.numEpisode(b.representant.titre) || { saison: 99, ep: 999 };
      return (ea.saison - eb.saison) || (ea.ep - eb.ep);
    });
    return copie;
  }

  function groupesVisibles() {
    return trier(groupes.filter(filtreDuree)).slice(0, LIMITES[etat.mode]);
  }

  /* ================= Recherche ================= */
  async function lancerRecherche() {
    const id = ++rechercheId;
    dejaAffiche = false;
    groupes = [];
    lotAffiche = PAS;
    majResultats();
    $("grille-series").hidden = true;
    $("une").hidden = true;

    const q = etat.q.trim();
    if (etat.fav) { finDeRecherche(id, false); return; }
    if (q.length < 2) { finDeRecherche(id, false); return; }

    let phrases = SRC.requetes(etat.mode, q);

    /* Phrase thématique : partir d'œuvres de fiction, jamais la phrase brute. */
    const theme = S.detecterTheme(q, etat.mode);
    if (theme && (etat.mode === "film" || etat.mode === "serie")) {
      /* tous les titres-graines du thème partent, aucun plafond */
      const marque = etat.mode === "film" ? "film complet français" : "saison épisode VF";
      phrases = theme.titres.map((t) => `${t} ${marque}`);
      chargerGrille(q);
    }

    $("statut").textContent = "";
    const lots = await SRC.chercher(etat.mode, phrases, {
      onLot: (candidats) => {
        if (id !== rechercheId) return;
        const accepte = filtrerCandidats(candidats);
        if (accepte.length) {
          $("statut").textContent = "Premiers résultats. La recherche continue.";
          majResultats();
        }
      }
    });
    if (id !== rechercheId) return;
    finDeRecherche(id, lots.echecTotal);
  }

  function filtrerCandidats(candidats) {
    const ajoutes = [];
    for (const c of candidats) {
      if (c.source === "arte-local") {
        if (etat.mode === "doc" && correspondThemeArte(c)) {
          ajoutes.push({ id: c.id, representant: c, versions: [c] });
        }
        continue;
      }
      const langue = C.garder(c, etat.mode);
      if (!langue) continue;
      c.langue = langue;
      const cle = SRC.normaliserTitre(c.titre);
      const existant = groupes.find((g) => SRC.normaliserTitre(g.representant.titre) === cle);
      if (existant) {
        if (!existant.versions.some((v) => v.url === c.url)) existant.versions.push(c);
      } else {
        groupes.push({ id: c.id, representant: c, versions: [c] });
        ajoutes.push(c);
      }
    }
    return ajoutes;
  }

  function correspondThemeArte(c) {
    if (!etat.theme) return true;
    return true; /* la sélection locale ARTE reste disponible, classée après les résultats web */
  }

  async function finDeRecherche(id, echecTotal) {
    if (id !== rechercheId) return;
    $("statut").textContent = "";
    dejaAffiche = true;
    majResultats();
    if (etat.mode === "serie" && etat.q.trim().length >= 2 && !S.detecterTheme(etat.q, "serie")) {
      chargerGrille(etat.q.trim());
    }
    if (!groupes.length && !echecTotal) return;
    if (!groupes.length && echecTotal && !etat.fav) {
      $("vide").hidden = false;
      $("vide").innerHTML = '<p class="gros">La recherche a échoué.</p><p>Réessayez, ou passez par les liens « Chercher aussi sur le web ».</p>';
    }
  }

  /* ================= Rendu ================= */
  function majResultats() {
    const visibles = groupesVisibles();
    const grille = $("grille");
    grille.innerHTML = "";
    const partie = visibles.slice(0, lotAffiche);

    for (const g of partie) grille.appendChild(carte(g));

    $("voir-plus").hidden = visibles.length <= lotAffiche;
    const vide = $("vide");
    if (!visibles.length && dejaAffiche) {
      vide.hidden = false;
      if (etat.fav) {
        vide.innerHTML = `<p class="gros">${VIDES.doc.gros}</p><p>${VIDE_FAVORIS}</p>`;
      } else {
        const v = VIDES[etat.mode];
        vide.innerHTML = `<p class="gros">${v.gros}</p><p>${v.texte}</p>`;
      }
    } else {
      vide.hidden = true;
    }
    if (partie.length || !dejaAffiche) vide.hidden = true;

    liensWeb();
    if (etat.mode === "doc") miseEnAvant();
  }

  function carte(g) {
    const f = g.representant;
    const el = document.createElement("article");
    el.className = "carte";
    el.tabIndex = 0;

    const vig = document.createElement("div");
    vig.className = "vignette";
    if (f.vignette) {
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = f.vignette;
      img.alt = "";
      img.onerror = () => { img.remove(); vig.innerHTML = '<span class="sans-image">▣</span>'; };
      vig.appendChild(img);
    } else {
      vig.innerHTML = '<span class="sans-image">▣</span>';
    }
    el.appendChild(vig);

    const corps = document.createElement("div");
    corps.className = "carte-corps";
    const titre = document.createElement("div");
    titre.className = "carte-titre";
    titre.textContent = f.titre;
    corps.appendChild(titre);

    const meta = document.createElement("div");
    meta.className = "carte-meta";
    meta.textContent = [f.createur, f.annee, f.duree ? f.duree + " min" : null].filter(Boolean).join(" · ");
    corps.appendChild(meta);

    if (g.versions.length > 1) {
      const v = document.createElement("div");
      v.className = "versions";
      v.textContent = g.versions.length + " versions";
      corps.appendChild(v);
    }

    const pied = document.createElement("div");
    pied.className = "carte-pied";
    if (f.langue) {
      const b = document.createElement("span");
      b.className = "badge" + (f.langue === "VOSTFR" ? " vostfr" : "");
      b.textContent = f.langue;
      pied.appendChild(b);
    }
    const site = document.createElement("span");
    site.className = "site";
    site.textContent = f.site;
    pied.appendChild(site);

    const coeur = document.createElement("button");
    coeur.className = "coeur" + (estFavori(f.id) ? " actif" : "");
    coeur.setAttribute("aria-label", "Garder dans les favoris");
    coeur.textContent = estFavori(f.id) ? "♥" : "♡";
    coeur.addEventListener("click", (e) => { e.stopPropagation(); basculerFavori(f); majResultats(); });
    pied.appendChild(coeur);
    corps.appendChild(pied);

    el.appendChild(corps);
    el.addEventListener("click", () => ouvrirPanneau(g));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") ouvrirPanneau(g); });
    return el;
  }

  /* ================= Séance à la une ================= */
  function miseEnAvant() {
    const accueil = !etat.q && !etat.theme && !etat.fav;
    const section = $("une");
    if (etat.mode !== "doc" || !accueil) { section.hidden = true; return; }
    const fiche = S.ARTE_LOCALES[Math.floor(Math.random() * S.ARTE_LOCALES.length)];
    section.hidden = false;
    $("une-carte").innerHTML = "";
    $("une-carte").appendChild(carte({ id: fiche.id, representant: fiche, versions: [fiche] }));
  }

  /* ================= Grille des épisodes (Séries) ================= */
  async function chargerGrille(titreSerie) {
    const donnees = await W.grilleEpisodes(titreSerie);
    if (!donnees || !donnees.saisons.length) return;
    const section = $("grille-series");
    $("grille-series-titre").textContent = "Épisodes — " + titreSerie;
    const corps = $("grille-series-corps");
    corps.innerHTML = "";

    for (const saison of donnees.saisons) {
      const bloc = document.createElement("div");
      bloc.className = "saison";
      const h = document.createElement("h3");
      h.textContent = "Saison " + saison.numero;
      bloc.appendChild(h);
      for (const ep of saison.episodes) {
        const ligne = document.createElement("div");
        ligne.className = "episode";
        const num = document.createElement("span");
        num.className = "num";
        num.textContent = ep.numero + ".";
        const titre = document.createElement("span");
        titre.className = "titre-ep";
        titre.textContent = ep.titre;

        const version = trouverVersionEpisode(titreSerie, saison.numero, ep.numero);
        ligne.appendChild(num);
        ligne.appendChild(titre);
        if (version) {
          const b = document.createElement("span");
          b.className = "badge" + (version.langue === "VOSTFR" ? " vostfr" : "");
          b.textContent = version.langue;
          ligne.appendChild(b);
          const voir = document.createElement("a");
          voir.href = version.url;
          voir.target = "_blank";
          voir.rel = "noopener";
          voir.textContent = "Voir";
          ligne.appendChild(voir);
          const autres = trouverAutresVersions(titreSerie, saison.numero, ep.numero, version);
          if (autres.length) {
            const span = document.createElement("span");
            span.className = "rien";
            span.textContent = "Autres versions françaises : " + autres.map((a) => a.site).join(", ");
            ligne.appendChild(span);
          }
        } else {
          const rien = document.createElement("span");
          rien.className = "rien";
          rien.textContent = "Pas de version française ";
          ligne.appendChild(rien);
          const ou = document.createElement("a");
          ou.href = "https://www.justwatch.com/fr/recherche?q=" + encodeURIComponent(titreSerie);
          ou.target = "_blank";
          ou.rel = "noopener";
          ou.textContent = "Voir où la regarder en français";
          ligne.appendChild(ou);
        }
        bloc.appendChild(ligne);
      }
      corps.appendChild(bloc);
    }
    section.hidden = false;
  }

  function trouverVersionEpisode(serie, saison, ep) {
    for (const g of groupesVisibles()) {
      const t = g.representant.titre.toLowerCase();
      const n = C.numEpisode(t);
      if (!n) continue;
      if (saison && n.saison && n.saison !== saison) continue;
      if (n.ep !== ep) continue;
      if (!t.includes(serie.toLowerCase().split(" ")[0])) continue;
      return g.representant;
    }
    return null;
  }
  function trouverAutresVersions(serie, saison, ep, sauf) {
    const autres = [];
    for (const g of groupesVisibles()) {
      for (const v of g.versions) {
        if (v.url === sauf.url) continue;
        const n = C.numEpisode(v.titre.toLowerCase());
        if (n && n.ep === ep && (!saison || !n.saison || n.saison === saison)) autres.push(v);
      }
    }
    return autres.slice(0, 3);
  }

  /* ================= Panneau fiche ================= */
  async function ouvrirPanneau(g) {
    const f = g.representant;
    const dlg = $("panneau");
    const corps = $("panneau-corps");
    corps.innerHTML = "";

    const h = document.createElement("h2");
    h.id = "panneau-titre";
    h.textContent = f.titre;
    corps.appendChild(h);

    const emb = f.embed;
    if (typeof emb === "string" && emb) {
      const ifr = document.createElement("iframe");
      ifr.className = "panneau-lecteur";
      ifr.src = emb;
      ifr.allowFullscreen = true;
      ifr.setAttribute("referrerPolicy", "strict-origin-when-cross-origin");
      ifr.setAttribute("allow", "fullscreen; encrypted-media; picture-in-picture");
      corps.appendChild(ifr);
    } else if (emb && emb.video) {
      const v = document.createElement("video");
      v.className = "panneau-lecteur";
      v.controls = true;
      v.src = emb.video;
      corps.appendChild(v);
    } else {
      const pas = document.createElement("div");
      pas.className = "panneau-sans-lecteur";
      pas.innerHTML = "Pas de lecteur intégré. Ce programme se lit sur <strong>" + f.site + "</strong>.";
      corps.appendChild(pas);
    }

    const meta = document.createElement("p");
    meta.className = "panneau-meta";
    meta.textContent = [
      f.createur ? "Réalisé par " + f.createur : null,
      f.annee ? String(f.annee) : null,
      f.duree ? f.duree + " min" : null,
      f.site,
      f.langue
    ].filter(Boolean).join(" · ");
    corps.appendChild(meta);

    const synopsis = document.createElement("p");
    synopsis.className = "panneau-synopsis";
    synopsis.textContent = f.resume || "Synopsis en cours de chargement…";
    corps.appendChild(synopsis);
    if (!f.resume) {
      W.resume(f.titre.replace(/\s*(VF|VOSTFR|film complet|film entier)\s*/i, "")).then((r) => {
        if (r && r.resume) synopsis.textContent = r.resume;
        else synopsis.textContent = "";
      });
    }

    const actions = document.createElement("div");
    actions.className = "panneau-actions";

    const garder = document.createElement("button");
    garder.className = "btn-garder" + (estFavori(f.id) ? " actif" : "");
    garder.textContent = "Garder";
    garder.addEventListener("click", () => {
      basculerFavori(f);
      garder.classList.toggle("actif");
      majResultats();
    });
    actions.appendChild(garder);

    const ouvrir = document.createElement("a");
    ouvrir.className = "btn-ouvrir";
    ouvrir.href = f.url;
    ouvrir.target = "_blank";
    ouvrir.rel = "noopener";
    ouvrir.textContent = "Ouvrir sur " + f.site;
    actions.appendChild(ouvrir);
    corps.appendChild(actions);

    if (g.versions.length > 1) {
      const titreV = document.createElement("h3");
      titreV.textContent = "Autres versions françaises";
      corps.appendChild(titreV);
      const ul = document.createElement("ul");
      ul.className = "versions-liste";
      for (const v of g.versions) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = v.url; a.target = "_blank"; a.rel = "noopener";
        a.textContent = v.site + (v.langue ? " — " + v.langue : "");
        li.appendChild(a);
        if (v.duree) li.appendChild(document.createTextNode(" · " + v.duree + " min"));
        ul.appendChild(li);
      }
      corps.appendChild(ul);
    }

    /* Dans le même esprit : 3 résultats du même onglet seulement. */
    const meme = document.createElement("div");
    meme.className = "meme-esprit";
    const h3 = document.createElement("h3");
    h3.textContent = "Dans le même esprit";
    meme.appendChild(h3);
    const grille = document.createElement("div");
    grille.className = "grille";
    const similaires = trier(groupes.filter((x) => x.id !== g.id)).slice(0, 3);
    for (const s2 of similaires) grille.appendChild(carte(s2));
    meme.appendChild(grille);
    corps.appendChild(meme);

    dlg.showModal();
  }

  /* ================= Liens « Chercher aussi sur le web » ================= */
  function liensWeb() {
    const q = etat.q.trim() || S.SUGGESTIONS_DOCS[0];
    let requete = q;
    if (etat.mode === "film") requete = q + " -documentaire -reportage";
    else if (etat.mode === "doc") requete = q + " documentaire";
    else requete = q + " épisode VF";
    const enc = encodeURIComponent(requete);
    const liens = [
      ["Google", `https://www.google.com/search?q=${enc}&hl=fr`],
      ["YouTube", `https://www.youtube.com/results?search_query=${enc}&hl=fr`],
      ["DuckDuckGo", `https://duckduckgo.com/?q=${enc}`],
      ["Bing vidéos", `https://www.bing.com/videos/search?q=${enc}`],
      ["Internet Archive", `https://archive.org/search?query=${enc}`],
      ["WikiFlix", "https://wikiflix.toolforge.org/"],
      ["HENRI", "https://www.cinematheque.fr/henri/"],
      ["CinéLibre", "https://cinelibre.fr/"],
      ["JustWatch", `https://www.justwatch.com/fr/recherche?q=${enc}`],
      ["france.tv", `https://www.france.tv/recherche/?q=${enc}`],
      ["ARTE", `https://www.arte.tv/fr/search/?q=${enc}`],
      ["TF1+", "https://www.tf1.fr/"],
      ["M6+", `https://www.m6.fr/recherche?q=${enc}`],
      ["Molotov", "https://www.molotov.tv/"],
      ["Pluto TV", "https://pluto.tv/"],
      ["Plex", `https://watch.plex.tv/fr/search?q=${enc}`],
      ["Rakuten TV", `https://www.rakuten.tv/fr/search?q=${enc}`],
      ["TV5MONDE+", "https://www.tv5mondeplus.com/"],
      ["Samsung TV Plus", "https://www.samsung.com/fr/tvs/smart-tv/samsung-tv-plus/"],
      ["Dailymotion", `https://www.dailymotion.com/search/${enc}`],
      ["ONF", "https://www.onf.ca/"]
    ];
    const cont = $("liens-web");
    cont.innerHTML = "";
    for (const [nom, url] of liens) {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = nom;
      cont.appendChild(a);
    }
  }

  /* ================= Onglets, filtres, formulaire ================= */
  function appliquerMode() {
    document.querySelectorAll(".onglet").forEach((o) =>
      o.setAttribute("aria-selected", String(o.dataset.mode === etat.mode)));
    $("bandeau-titre").textContent = BANDEAUX[etat.mode];
    const champ = $("q");
    champ.placeholder = PLACEHOLDERS[etat.mode];

    const selectTheme = $("theme");
    $("theme-label").textContent = etat.mode === "doc" ? "Thème" : "Genre";
    const options = etat.mode === "doc" ? S.THEMES_DOCS
      : etat.mode === "film" ? S.GENRES_FILMS : S.GENRES_SERIES;
    selectTheme.innerHTML = "";
    for (const opt of options) {
      const o = document.createElement("option");
      o.value = opt === "Tout" ? "" : opt;
      o.textContent = opt;
      selectTheme.appendChild(o);
    }
    selectTheme.value = etat.theme;

    $("tri").value = etat.tri;
    $("duree").value = etat.duree;
    const fav = $("fav");
    fav.setAttribute("aria-pressed", String(etat.fav));

    suggestions();
  }

  function suggestions() {
    if (etat.mode !== "doc" || etat.q) return;
    const statut = $("statut");
    statut.innerHTML = "Suggestions : " + S.SUGGESTIONS_DOCS
      .map((s) => `<a href="#" data-suggestion="${s}" style="color:var(--rouge);font-weight:600;margin-right:8px">${s}</a>`).join("");
    statut.querySelectorAll("[data-suggestion]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        $("q").value = a.dataset.suggestion;
        etat.q = a.dataset.suggestion;
        ecrireURL(); sauverReglages();
        lancerRecherche();
      }));
  }

  function changerMode(mode) {
    if (etat.mode === mode) return;
    etat.mode = mode;
    etat.theme = ""; /* changer d'onglet retire le thème, garde le texte */
    appliquerMode();
    ecrireURL(); sauverReglages();
    lancerRecherche();
  }

  /* ================= Initialisation ================= */
  function init() {
    const filmOuvert = lireURL();
    if (filmOuvert === false) restaurerReglages();

    appliquerMode();

    document.querySelectorAll(".onglet").forEach((o) =>
      o.addEventListener("click", () => changerMode(o.dataset.mode)));

    const champ = $("q");
    champ.value = etat.q;
    $("effacer").hidden = !etat.q;

    let minuteur = null;
    champ.addEventListener("input", () => {
      $("effacer").hidden = !champ.value;
      clearTimeout(minuteur);
      minuteur = setTimeout(() => {
        etat.q = champ.value.trim();
        ecrireURL(); sauverReglages();
        if (etat.q.length >= 2) lancerRecherche();
      }, 120);
    });
    champ.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        etat.q = champ.value.trim();
        ecrireURL(); sauverReglages();
        lancerRecherche();
      }
    });
    $("effacer").addEventListener("click", () => {
      champ.value = ""; $("effacer").hidden = true;
      etat.q = ""; ecrireURL(); sauverReglages();
      champ.focus();
      lancerRecherche();
    });
    $("form-recherche").addEventListener("submit", (e) => {
      e.preventDefault();
      etat.q = champ.value.trim();
      ecrireURL(); sauverReglages();
      lancerRecherche();
      $("resultats").scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== champ) {
        e.preventDefault();
        champ.focus();
      }
    });

    $("theme").addEventListener("change", (e) => { etat.theme = e.target.value; ecrireURL(); sauverReglages(); lancerRecherche(); });
    $("duree").addEventListener("change", (e) => { etat.duree = e.target.value; ecrireURL(); sauverReglages(); majResultats(); });
    $("tri").addEventListener("change", (e) => { etat.tri = e.target.value; ecrireURL(); sauverReglages(); majResultats(); });
    $("fav").addEventListener("click", () => {
      etat.fav = !etat.fav;
      $("fav").setAttribute("aria-pressed", String(etat.fav));
      ecrireURL(); sauverReglages();
      if (etat.fav) {
        const favs = chargerFavoris().map((f) => ({ id: f.id, representant: f, versions: [f] }));
        groupes = favs;
        dejaAffiche = true;
        lotAffiche = PAS;
        majResultats();
      } else {
        lancerRecherche();
      }
    });

    $("voir-plus").addEventListener("click", () => { lotAffiche += PAS; majResultats(); });
    $("panneau-fermer").addEventListener("click", () => $("panneau").close());
    $("panneau").addEventListener("click", (e) => { if (e.target === $("panneau")) $("panneau").close(); });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    if (etat.q.length >= 2) lancerRecherche();
    else if (typeof filmOuvert === "string" && filmOuvert) {
      ouvrirFicheParId(filmOuvert);
    } else majResultats();
  }

  async function ouvrirFicheParId(id) {
    const tous = chargerFavoris().find((f) => f.id === id);
    if (tous) ouvrirPanneau({ id: tous.id, representant: tous, versions: [tous] });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
