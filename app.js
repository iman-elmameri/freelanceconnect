/* ============================================================
   FreelanceConnect — app.js
   Démo front-end : données en mémoire, navigation par vues,
   filtre par catégorie, pagination, formulaires fonctionnels.
   ============================================================ */

/* Déclarations avancées : afficherVue() est appelée pendant le chargement,
   avant les sections « animations » plus bas — ces variables doivent donc
   exister dès le début du script (sinon erreur TDZ qui bloque la suite). */
var observateurReveals = null;
var saisieLancee = false;

/* ---------- Les 7 domaines (exactement ceux du cahier des charges) ---------- */
const DOMAINES = [
  'Développement web',
  'Design graphique',
  'Marketing digital',
  'Rédaction et traduction',
  'Montage vidéo',
  'Photographie',
  'Community management'
];

/* Domaines supplémentaires, affichés avec le bouton « + » du filtre */
const AUTRES_DOMAINES = ['Coaching', 'Traduction', 'Data & IA', 'E-commerce', 'Architecture', 'Santé & bien-être', 'Éducation', 'Finance'];

/* Synonymes (anglais / formes courtes) → catégorie du filtre.
   Ex. « Web Development », « dev web » ou « programming » écrits dans
   « Ou écrivez votre domaine » sont rangés sous « Développement web »,
   pour que le filtre par catégorie retrouve la mission. */
const SYNONYMES_CATEGORIES = {
  'Développement web': ['web development', 'dev web', 'developpement web', 'development', 'programming', 'coding', 'web developer', 'full stack', 'frontend', 'backend'],
  'Design graphique': ['graphic design', 'design', 'logo design', 'branding', 'ui design', 'ux design'],
  'Marketing digital': ['digital marketing', 'marketing', 'seo', 'advertising', 'ads'],
  'Rédaction et traduction': ['writing', 'translation', 'copywriting', 'redaction', 'traduction', 'content writing'],
  'Montage vidéo': ['video editing', 'video', 'montage video', 'editing'],
  'Photographie': ['photography', 'photo', 'photographer'],
  'Community management': ['community manager', 'social media', 'social media management']
};
function normaliserTexte(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}
function categorieDepuisDomaine(domaine) {
  const d = normaliserTexte(domaine);
  for (const cat of DOMAINES) {
    if (normaliserTexte(cat) === d) return cat;
    if ((SYNONYMES_CATEGORIES[cat] || []).some(function (syn) { return normaliserTexte(syn) === d; })) return cat;
  }
  return domaine; /* domaine libre inconnu : on le garde tel quel */
}

/* ---------- Dégradés violets (aucune photo : bannières dégradées) ---------- */
/* Une classe de dégradé par grande catégorie de mission (charte violette) */
const GRADIENTS_CATEGORIES = {
  'Développement web': 'grad-dev',
  'Design graphique': 'grad-design',
  'Marketing digital': 'grad-marketing',
  'Rédaction et traduction': 'grad-redaction',
  'Montage vidéo': 'grad-video',
  'Photographie': 'grad-photo',
  'Community management': 'grad-community'
};
/* Classe de dégradé d'une catégorie (repli : dégradé violet par défaut) */
function classeBanniere(categorie) {
  return GRADIENTS_CATEGORIES[categorie] || 'grad-defaut';
}
/* Réalisations affichées dans le portfolio des profils (dégradés, sans photo) */
const PORTFOLIO = [
  { grad: 'grad-a', titre: 'Site vitrine WordPress' },
  { grad: 'grad-b', titre: 'Boutique e-commerce' },
  { grad: 'grad-c', titre: 'Logo & identité visuelle' }
];

/* ---------- Données : les missions ---------- */
const missions = [
  {
    id: 1, titre: 'Site vitrine WordPress', client: 'Yassine El Fassi', note: 4.7,
    budget: 500, delai: '1 semaine', categorie: 'Développement web',
    tags: ['WordPress', 'PHP', 'Site vitrine'],
    description: 'Création d’un site vitrine moderne sous WordPress pour présenter une activité de services : page d’accueil, page services, formulaire de contact et design responsive adapté au mobile.'
  },
  {
    id: 2, titre: 'Créer un site e-commerce', client: 'Sophie Martin', note: 4.8,
    budget: 800, delai: '2 semaines', categorie: 'Développement web',
    tags: ['WordPress', 'WooCommerce', 'E-commerce'],
    description: 'Création complète d’un site e-commerce moderne pour une boutique de cosmétiques naturels. Intégration de la boutique en ligne avec paiement sécurisé, gestion des produits et des catégories, design responsive mobile. L’objectif est un site clair, moderne et facile à gérer pour booster les ventes.'
  },
  {
    id: 3, titre: 'Logo et identité', client: 'Adam Cherif', note: 4.9,
    budget: 350, delai: '2 semaines', categorie: 'Design graphique',
    tags: ['Branding', 'Illustrator', 'Identité visuelle'],
    description: 'Création d’un logo et d’une identité visuelle complète pour une startup : logo principal et déclinaisons, palette de couleurs, typographies et mini charte graphique prête à l’emploi.'
  },
  {
    id: 4, titre: 'Vidéo promo produit', client: 'Lina Mansouri', note: 4.6,
    budget: 600, delai: '3 semaines', categorie: 'Montage vidéo',
    tags: ['Premiere Pro', 'Motion design', 'Montage'],
    description: 'Montage d’une vidéo promotionnelle courte (30 à 45 secondes) pour le lancement d’un produit : habillage, transitions, musique libre de droits et versions adaptées aux réseaux sociaux.'
  },
  {
    id: 5, titre: 'Campagne réseaux sociaux', client: 'Omar Radi', note: 4.7,
    budget: 450, delai: '1 mois', categorie: 'Marketing digital',
    tags: ['Publicité', 'Instagram Ads', 'Stratégie'],
    description: 'Mise en place d’une campagne publicitaire sur Instagram et Facebook pour une marque locale : ciblage, visuels, textes des annonces et suivi des résultats pendant un mois.'
  },
  {
    id: 6, titre: 'Rédaction articles de blog', client: 'Claire Dubois', note: 4.9,
    budget: 300, delai: '2 semaines', categorie: 'Rédaction et traduction',
    tags: ['Rédaction', 'SEO', 'Blog'],
    description: 'Rédaction de 6 articles de blog optimisés pour le référencement (SEO), autour des thèmes du bien-être et des cosmétiques naturels, avec titres, méta-descriptions et maillage interne.'
  },
  {
    id: 7, titre: 'Shooting photos produits', client: 'Nadia Berrada', note: 4.8,
    budget: 400, delai: '1 semaine', categorie: 'Photographie',
    tags: ['Photo produit', 'Retouche', 'Studio'],
    description: 'Séance photo studio pour une vingtaine de produits cosmétiques : prises de vue sur fond blanc et en situation, retouche légère et livraison des fichiers en haute définition.'
  },
  {
    id: 8, titre: 'Gestion page Instagram', client: 'Mehdi Alaoui', note: 4.5,
    budget: 380, delai: '1 mois', categorie: 'Community management',
    tags: ['Instagram', 'Contenu', 'Stories'],
    description: 'Gestion d’une page Instagram pendant un mois : calendrier de publications, création des visuels et des stories, réponses aux commentaires et petit rapport de fin de mois.'
  }
];

/* ---------- Données : les freelances ---------- */
const freelances = [
  { id: 1, nom: 'Sara El Amrani', metier: 'Développeuse Web', note: 4.9, avis: 32, categorie: 'Développement web', tarif: 350, tags: ['React', 'Laravel', 'WordPress'], portfolio: ['Boutique e-commerce — React/Laravel','Site vitrine WordPress','Application de gestion'], experiences: 'Développeuse web full-stack : création de sites vitrines WordPress, de boutiques e-commerce et d’applications web sur mesure (React, Laravel, MySQL). Plus de 30 projets réalisés pour des clients locaux et en ligne.' },
  { id: 2, nom: 'Karim Haddad', metier: 'Designer', note: 4.8, avis: 21, categorie: 'Design graphique', tarif: 300, tags: ['Photoshop', 'Illustrator', 'Branding'], portfolio: ['Logo startup','Charte graphique','Affiche événement'], experiences: 'Designer graphique spécialisé en identité visuelle : logos, chartes graphiques et supports print et digitaux pour startups et PME.' },
  { id: 3, nom: 'Lina Benali', metier: 'Développeuse', note: 4.8, avis: 18, categorie: 'Développement web', tarif: 320, tags: ['JavaScript', 'PHP', 'MySQL'], portfolio: ['Site dynamique PHP/MySQL','Intégration API','Dashboard JavaScript'], experiences: 'Développeuse web : sites dynamiques en JavaScript, PHP et MySQL, intégration d’API et optimisation des performances.' },
  { id: 4, nom: 'Yasmine El Fassi', metier: 'Rédactrice', note: 4.8, avis: 27, categorie: 'Rédaction et traduction', tarif: 200, tags: ['Rédaction', 'SEO', 'Traduction'], experiences: 'Rédactrice et traductrice : articles de blog optimisés SEO, contenus web et traductions français, anglais et arabe.' },
  { id: 5, nom: 'Omar Benjelloun', metier: 'Monteur vidéo', note: 4.7, avis: 15, categorie: 'Montage vidéo', tarif: 280, tags: ['Premiere Pro', 'After Effects'], experiences: 'Monteur vidéo : vidéos promotionnelles, contenus pour les réseaux sociaux et motion design sous Premiere Pro et After Effects.' },
  { id: 6, nom: 'Salma Idrissi', metier: 'Community manager', note: 4.9, avis: 24, categorie: 'Community management', tarif: 220, tags: ['Instagram', 'TikTok', 'Contenu'], experiences: 'Community manager : gestion de pages Instagram et TikTok, calendriers de contenu et campagnes d’engagement.' }
];

/* ---------- Données : les candidatures reçues (vue Client) ---------- */
const candidatures = [
  { nom: 'Sara El Amrani', metier: 'Développeuse Web', freelanceId: 1, note: 4.9, tags: ['React', 'Laravel', 'WordPress'], prix: 750, delai: '12 jours', message: 'Bonjour, je suis développeuse web et j’ai déjà réalisé plusieurs boutiques en ligne. Je peux commencer dès lundi.', statut: 'En attente' },
  { nom: 'Karim Haddad', metier: 'Designer', freelanceId: 2, note: 4.8, tags: ['Photoshop', 'Illustrator', 'Branding'], prix: 800, delai: '2 semaines', message: 'Bonjour, designer spécialisé e-commerce, je propose aussi une maquette gratuite avant de commencer.', statut: 'En attente' },
  { nom: 'Lina Benali', metier: 'Développeuse', freelanceId: 3, note: 4.8, tags: ['JavaScript', 'PHP', 'MySQL'], prix: 700, delai: '10 jours', message: 'Bonjour, disponible immédiatement, je vous propose un délai court et un suivi quotidien de l’avancement.', statut: 'En attente' }
];

/* ---------- État de l’application ---------- */
const etat = {
  nomUtilisateur: 'Sara',
  role: 'Freelancer',
  categorieMissions: 'Toutes',
  rechercheMission: '',
  page: 1,
  parPage: 3,
  missionOuverte: null,
  categoriePublier: null,
  categorieRecherche: 'Toutes',
  rechercheFreelance: '',
  freelanceOuvert: null,
  noteEvaluation: 0
};

/* Vues qui affichent la barre de navigation basse */
const VUES_AVEC_NAV = ['missions', 'detail', 'postuler', 'publier', 'recherche', 'profil', 'profil-client', 'modifier-profil', 'candidatures', 'messages', 'evaluation', 'envoye'];

/* ---------- Données : le profil Client (Sophie Martin) ---------- */
const profilClient = {
  nom: 'Sophie Martin',
  entreprise: 'Boutique de cosmétiques',
  secteur: 'Cosmétiques naturels'
};

/* Missions publiées par l'utilisateur via la vue « Publier une mission » :
   elles s'ajoutent à la liste « Mes missions » du profil Client. */
const missionsClient = [];

/* ---------- Navigation entre les vues ---------- */
/* ---------- Page d'accueil : domaines, missions et freelances à la une ---------- */
const ICONES_DOMAINES = {
  'Développement web': '💻', 'Design graphique': '🎨', 'Marketing digital': '📣',
  'Rédaction et traduction': '✍️', 'Montage vidéo': '🎬', 'Photographie': '📷',
  'Community management': '👥'
};
function afficherAccueil() {
  /* Les 7 domaines : un clic filtre la vue Missions sur le domaine choisi */
  const cd = document.getElementById('accueil-domaines');
  if (cd) {
    cd.innerHTML = '';
    const listeDomaines = window.__domainesEtendus ? DOMAINES.concat(AUTRES_DOMAINES) : DOMAINES;
    listeDomaines.forEach(function (d) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'domaine-card';
      b.innerHTML = '<span class="domaine-icone ' + classeBanniere(d) + '">' + (ICONES_DOMAINES[d] || '✦') + '</span>' +
        '<span class="domaine-nom"></span><span class="domaine-lien"></span>';
      b.querySelector('.domaine-nom').textContent = d;
      const nb = missions.filter(function (m) { return m.categorie === d; }).length;
      b.querySelector('.domaine-lien').textContent = nb + (nb > 1 ? ' missions' : ' mission') + ' →';
      b.addEventListener('click', function () {
        etat.categorieMissions = d;
        etat.page = 1;
        etat.rechercheMission = '';
        const champ = document.getElementById('recherche-mission');
        if (champ) champ.value = '';
        afficherMissions();
        afficherVue('missions');
      });
      cd.appendChild(b);
    });
    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'domaine-card domaine-plus';
    plus.innerHTML = '<span class="domaine-icone">' + (window.__domainesEtendus ? '−' : '+') + '</span><span class="domaine-nom">' + (window.__domainesEtendus ? 'Moins de domaines' : 'Autres domaines') + '</span><span class="domaine-lien">' + (window.__domainesEtendus ? 'Masquer' : 'Voir les 8 autres →') + '</span>';
    plus.addEventListener('click', function () { window.__domainesEtendus = !window.__domainesEtendus; afficherAccueil(); });
    cd.appendChild(plus);
  }
  /* Missions à la une : les 3 premières, même carte que la vue Missions */
  const cm = document.getElementById('accueil-missions');
  if (cm) {
    cm.innerHTML = '';
    missions.slice(0, 3).forEach(function (m) {
      const carte = document.createElement('article');
      carte.className = 'card mission-card';
      carte.innerHTML =
        '<div class="card-banner ' + classeBanniere(m.categorie) + '"><span>' + m.categorie + '</span></div>' +
        '<div class="card-top"><div><h4></h4><p class="client-line"></p></div>' +
        '<span class="price-badge"></span></div>' +
        '<p class="meta"></p><div class="tags"></div>' +
        '<button class="btn btn-primary" type="button">Postuler</button>';
      carte.querySelector('h4').textContent = m.titre;
      carte.querySelector('.client-line').textContent = m.client + ' • ' + etoiles(m.note);
      carte.querySelector('.price-badge').textContent = m.budget + ' €';
      carte.querySelector('.meta').textContent = '⏱ Délai : ' + m.delai + ' • ' + m.categorie;
      const tags = carte.querySelector('.tags');
      m.tags.forEach(function (t) {
        const sp = document.createElement('span');
        sp.className = 'tag'; sp.textContent = t; tags.appendChild(sp);
      });
      carte.addEventListener('click', function () { ouvrirDetail(m.id); });
      cm.appendChild(carte);
    });
  }
  /* Freelances à la une : les 3 premiers, même carte que la vue Recherche */
  const cf = document.getElementById('accueil-freelances');
  if (cf) {
    cf.innerHTML = '';
    freelances.slice(0, 3).forEach(function (f) {
      const carte = document.createElement('article');
      carte.className = 'card';
      carte.innerHTML =
        '<div class="person-row"><div class="avatar"></div><div>' +
        '<h4></h4><p class="client-line"></p><p class="stars-line"></p></div></div>' +
        '<div class="tags"></div>' +
        '<button class="btn btn-primary" type="button">Voir profil</button>';
      carte.querySelector('.avatar').textContent = initiales(f.nom);
      carte.querySelector('h4').textContent = f.nom;
      carte.querySelector('.client-line').textContent = f.metier;
      carte.querySelector('.stars-line').textContent = etoiles(f.note) + ' (' + f.avis + ' avis)';
      const tags = carte.querySelector('.tags');
      f.tags.forEach(function (t) {
        const sp = document.createElement('span');
        sp.className = 'tag'; sp.textContent = t; tags.appendChild(sp);
      });
      carte.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); ouvrirProfil(f.id); });
      carte.addEventListener('click', function () { ouvrirProfil(f.id); });
      cf.appendChild(carte);
    });
  }
}

function afficherVue(nom) {
  document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
  const cible = document.getElementById('view-' + nom);
  if (cible) cible.classList.add('active');
  document.getElementById('bottom-nav').hidden = VUES_AVEC_NAV.indexOf(nom) === -1;
  document.querySelectorAll('.bottom-nav button').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-nav') === nom);
  });
  /* Nouvelle mise en page : barre latérale violette pour les vues de
     l'application, barre supérieure blanche pour les vues publiques */
  const dansApp = VUES_AVEC_NAV.indexOf(nom) !== -1;
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.hidden = !dansApp;
  const topbar = document.getElementById('topbar');
  if (topbar) topbar.hidden = dansApp;
  /* Élément actif de la barre latérale (les vues filles suivent leur vue mère) */
  const SB_PARENT = { detail: 'missions', postuler: 'missions', envoye: 'missions', 'modifier-profil': 'profil' };
  const sbActif = SB_PARENT[nom] || nom;
  document.querySelectorAll('.sb-item').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-nav') === sbActif);
  });
  window.scrollTo(0, 0);
  /* Animations : révélations au scroll et compteurs de l'accueil */
  if (cible) observerReveals(cible);
  if (nom === 'bienvenue') { animerCompteurs(); afficherAccueil(); }
}

/* Tous les boutons avec data-nav naviguent vers la vue correspondante */
document.querySelectorAll('[data-nav]').forEach(function (el) {
  el.addEventListener('click', function (e) {
    e.preventDefault();
    const dest = el.getAttribute('data-nav');
    if (dest === 'profil' && !etat.freelanceOuvert) ouvrirProfil(1);
    else afficherVue(dest);
  });
});

/* ---------- Petits utilitaires ---------- */
function initiales(nom) {
  return nom.split(' ').map(function (m) { return m.charAt(0); }).slice(0, 2).join('').toUpperCase();
}
function etoiles(note) {
  return '★ ' + String(note).replace('.', ',');
}
const chipsEtendus = {};
function construireChips(conteneurId, actif, auClic, avecToutes) {
  const conteneur = document.getElementById(conteneurId);
  conteneur.innerHTML = '';
  const etendu = !!chipsEtendus[conteneurId];
  const domaines = etendu ? DOMAINES.concat(AUTRES_DOMAINES) : DOMAINES;
  const liste = avecToutes ? ['Toutes'].concat(domaines) : domaines;
  liste.forEach(function (d) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (d === actif ? ' active' : '');
    b.textContent = d;
    b.addEventListener('click', function () { auClic(d); });
    conteneur.appendChild(b);
  });
  /* Bouton « + » : affiche les autres domaines du filtre */
  const plus = document.createElement('button');
  plus.type = 'button';
  plus.className = 'chip chip-plus';
  plus.textContent = etendu ? '− Moins' : '+ Autres domaines';
  plus.setAttribute('aria-label', etendu ? 'Masquer les autres domaines' : 'Afficher les autres domaines');
  plus.addEventListener('click', function () {
    chipsEtendus[conteneurId] = !etendu;
    construireChips(conteneurId, actif, auClic, avecToutes);
  });
  conteneur.appendChild(plus);
}

/* ============================================================
   VUE MISSIONS : liste, recherche, filtre par catégorie, pagination
   ============================================================ */
function missionsFiltrees() {
  return missions.filter(function (m) {
    const okCat = etat.categorieMissions === 'Toutes' || m.categorie === etat.categorieMissions;
    const terme = etat.rechercheMission.toLowerCase();
    const okRecherche = m.titre.toLowerCase().indexOf(terme) !== -1 ||
      normaliserTexte(m.categorie).indexOf(normaliserTexte(terme)) !== -1 ||
      (SYNONYMES_CATEGORIES[m.categorie] || []).some(function (syn) { return normaliserTexte(syn).indexOf(normaliserTexte(terme)) !== -1; });
    return okCat && okRecherche;
  });
}

function afficherMissions() {
  construireChips('chips-missions', etat.categorieMissions, function (d) {
    etat.categorieMissions = d;
    etat.page = 1;
    afficherMissions();
  }, true);

  const liste = missionsFiltrees();
  const nbPages = Math.max(1, Math.ceil(liste.length / etat.parPage));
  if (etat.page > nbPages) etat.page = nbPages;
  const debut = (etat.page - 1) * etat.parPage;
  const pageItems = liste.slice(debut, debut + etat.parPage);

  document.getElementById('missions-count').textContent = liste.length + (liste.length > 1 ? ' missions' : ' mission');
  document.getElementById('missions-empty').hidden = liste.length !== 0;
  document.getElementById('page-indicator').textContent = 'Page ' + etat.page + ' / ' + nbPages;
  document.getElementById('btn-retour-page').disabled = etat.page <= 1;
  document.getElementById('btn-suivant-page').disabled = etat.page >= nbPages;

  const conteneur = document.getElementById('liste-missions');
  conteneur.innerHTML = '';
  pageItems.forEach(function (m) {
    const carte = document.createElement('article');
    carte.className = 'card mission-card';
    const entete = '<div class="card-banner ' + classeBanniere(m.categorie) + '"><span>' + m.categorie + '</span></div>';
    carte.innerHTML =
      entete +
      '<div class="card-top"><div><h4></h4><p class="client-line"></p></div>' +
      '<span class="price-badge"></span></div>' +
      '<p class="meta"></p><div class="tags"></div>' +
      '<button class="btn btn-primary" type="button">Postuler</button>';
    carte.querySelector('h4').textContent = m.titre;
    carte.querySelector('.client-line').textContent = m.client + ' • ' + etoiles(m.note);
    carte.querySelector('.price-badge').textContent = m.budget + ' €';
    carte.querySelector('.meta').textContent = '⏱ Délai : ' + m.delai + ' • ' + m.categorie;
    const tags = carte.querySelector('.tags');
    m.tags.forEach(function (t) {
      const s = document.createElement('span');
      s.className = 'tag'; s.textContent = t; tags.appendChild(s);
    });
    /* Cliquer sur la carte ouvre le détail ; le bouton Postuler aussi */
    carte.addEventListener('click', function () { ouvrirDetail(m.id); });
    conteneur.appendChild(carte);
  });
}

document.getElementById('recherche-mission').addEventListener('input', function (e) {
  etat.rechercheMission = e.target.value;
  etat.page = 1;
  afficherMissions();
});
document.getElementById('btn-retour-page').addEventListener('click', function () {
  if (etat.page > 1) { etat.page--; afficherMissions(); }
});
document.getElementById('btn-suivant-page').addEventListener('click', function () {
  const nbPages = Math.ceil(missionsFiltrees().length / etat.parPage);
  if (etat.page < nbPages) { etat.page++; afficherMissions(); }
});

/* ============================================================
   VUE DÉTAIL DE LA MISSION
   ============================================================ */
function ouvrirDetail(id) {
  const m = missions.find(function (x) { return x.id === id; });
  if (!m) return;
  etat.missionOuverte = m;
  const c = document.getElementById('detail-content');
  const imgDetail = '<div class="detail-banner ' + classeBanniere(m.categorie) + '"><span></span></div>';
  c.innerHTML =
    imgDetail +
    '<h2></h2><p class="client-line"></p>' +
    '<div class="big-price"></div>' +
    '<h3>Description</h3><p class="detail-desc"></p>' +
    '<h3>Compétences requises</h3><div class="tags"></div>' +
    '<p class="meta" style="margin-top:14px"></p>' +
    '<button class="btn btn-primary" type="button" id="btn-vers-postuler">Postuler à cette mission</button>';
  c.querySelector('h2').textContent = m.titre;
  c.querySelector('.client-line').textContent = m.client + ' • ' + etoiles(m.note);
  c.querySelector('.big-price').textContent = 'Budget : ' + m.budget + ' €';
  c.querySelector('.detail-desc').textContent = m.description;
  c.querySelector('.meta').textContent = '⏱ Délai : ' + m.delai + ' • Catégorie : ' + m.categorie;
  c.querySelector('.detail-banner span').textContent = m.categorie;
  const tags = c.querySelector('.tags');
  m.tags.forEach(function (t) {
    const s = document.createElement('span');
    s.className = 'tag'; s.textContent = t; tags.appendChild(s);
  });
  document.getElementById('btn-vers-postuler').addEventListener('click', function () {
    preparerPostuler();
    afficherVue('postuler');
  });
  afficherVue('detail');
}

/* ============================================================
   VUE POSTULER : formulaire de candidature
   ============================================================ */
function preparerPostuler() {
  const m = etat.missionOuverte;
  if (!m) return;
  const r = document.getElementById('postuler-recap');
  r.innerHTML = '<div class="card"><h4></h4><p class="meta"></p></div>';
  r.querySelector('h4').textContent = m.titre;
  r.querySelector('.meta').textContent = 'Client : ' + m.client + ' • Budget du client : ' + m.budget + ' € • Délai demandé : ' + m.delai;
  document.getElementById('cand-error').textContent = '';
}

function retourDepuisPostuler() {
  if (etat.missionOuverte) ouvrirDetail(etat.missionOuverte.id);
  else afficherVue('missions');
}
document.getElementById('btn-postuler-retour').addEventListener('click', retourDepuisPostuler);
document.getElementById('postuler-retour-haut').addEventListener('click', retourDepuisPostuler);

document.getElementById('form-postuler').addEventListener('submit', function (e) {
  e.preventDefault();
  const prix = document.getElementById('cand-prix').value.trim();
  const delai = document.getElementById('cand-delai').value.trim();
  const message = document.getElementById('cand-message').value.trim();
  const erreur = document.getElementById('cand-error');
  if (!prix || !delai || !message) {
    erreur.textContent = 'Merci de remplir tous les champs : prix, délai et message.';
    return;
  }
  erreur.textContent = '';
  /* La candidature est enregistrée et visible dans « Candidatures reçues » */
  candidatures.unshift({
    nom: etat.nomUtilisateur === 'Sara' ? 'Sara El Amrani' : etat.nomUtilisateur,
    metier: etat.role === 'Client' ? 'Client' : 'Freelancer',
    prix: Number(prix),
    delai: delai,
    message: message,
    statut: 'En attente'
  });
  e.target.reset();
  afficherCandidatures();
  afficherVue('envoye');
  lancerConfetti();
  afficherToast('Candidature envoyée au client !');
});

/* ============================================================
   VUE PUBLIER UNE MISSION (espace Client)
   ============================================================ */
function afficherChipsPublier() {
  construireChips('chips-publier', etat.categoriePublier, function (d) {
    etat.categoriePublier = (etat.categoriePublier === d) ? null : d;
    afficherChipsPublier();
  }, false);
}

document.getElementById('form-publier').addEventListener('submit', function (e) {
  e.preventDefault();
  const titre = document.getElementById('pub-titre').value.trim();
  const domaineLibre = document.getElementById('pub-domaine-libre').value.trim();
  const description = document.getElementById('pub-description').value.trim();
  const budget = document.getElementById('pub-budget').value.trim();
  const delai = document.getElementById('pub-delai').value.trim();
  const erreur = document.getElementById('pub-error');
  const categorie = domaineLibre ? categorieDepuisDomaine(domaineLibre) : etat.categoriePublier;
  if (!titre || !categorie || !description || !budget || !delai) {
    erreur.textContent = 'Merci de remplir tous les champs et de choisir une catégorie (ou d’écrire votre domaine).';
    return;
  }
  erreur.textContent = '';
  const nouvelleMission = {
    id: Date.now(),
    titre: titre,
    client: etat.nomUtilisateur === 'Sara' ? 'Sara El Amrani' : etat.nomUtilisateur,
    note: 5.0,
    budget: Number(budget),
    delai: delai,
    categorie: categorie,
    tags: [categorie],
    description: description
  };
  missions.unshift(nouvelleMission);
  /* La mission publiée apparaît aussi dans « Mes missions » du profil Client */
  missionsClient.push(nouvelleMission);
  afficherMissionsClient();
  e.target.reset();
  etat.categoriePublier = null;
  afficherChipsPublier();
  etat.categorieMissions = 'Toutes';
  etat.rechercheMission = '';
  document.getElementById('recherche-mission').value = '';
  etat.page = 1;
  afficherMissions();
  afficherVue('missions');
  lancerConfetti();
  afficherToast('Votre mission a été publiée !');
});

/* ============================================================
   VUE RECHERCHE FREELANCE + PROFIL FREELANCER
   ============================================================ */
function afficherFreelances() {
  construireChips('chips-recherche', etat.categorieRecherche, function (d) {
    etat.categorieRecherche = d;
    afficherFreelances();
  }, true);

  const q = etat.rechercheFreelance.toLowerCase();
  const liste = freelances.filter(function (f) {
    const okCat = etat.categorieRecherche === 'Toutes' || f.categorie === etat.categorieRecherche;
    const texte = (f.nom + ' ' + f.metier + ' ' + f.tags.join(' ')).toLowerCase();
    return okCat && texte.indexOf(q) !== -1;
  });

  document.getElementById('freelances-empty').hidden = liste.length !== 0;
  const conteneur = document.getElementById('liste-freelances');
  conteneur.innerHTML = '';
  liste.forEach(function (f) {
    const carte = document.createElement('article');
    carte.className = 'card';
    carte.innerHTML =
      '<div class="person-row"><div class="avatar"></div><div>' +
      '<h4></h4><p class="client-line"></p><p class="stars-line"></p></div></div>' +
      '<div class="tags"></div>' +
      '<button class="btn btn-primary" type="button">Voir profil</button>';
    carte.querySelector('.avatar').textContent = initiales(f.nom);
    carte.querySelector('h4').textContent = f.nom;
    carte.querySelector('.client-line').textContent = f.metier;
    carte.querySelector('.stars-line').textContent = etoiles(f.note) + ' (' + f.avis + ' avis)';
    const tags = carte.querySelector('.tags');
    f.tags.forEach(function (t) {
      const s = document.createElement('span');
      s.className = 'tag'; s.textContent = t; tags.appendChild(s);
    });
    carte.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); ouvrirProfil(f.id); });
    /* Toute la carte est cliquable, comme les cartes missions */
    carte.addEventListener('click', function () { ouvrirProfil(f.id); });
    conteneur.appendChild(carte);
  });
}

document.getElementById('recherche-freelance').addEventListener('input', function (e) {
  etat.rechercheFreelance = e.target.value;
  afficherFreelances();
});

function ouvrirProfil(id) {
  const f = freelances.find(function (x) { return x.id === id; });
  if (!f) return;
  etat.freelanceOuvert = f;
  const c = document.getElementById('profil-content');
  c.innerHTML =
    '<div class="profil-head"><div class="avatar big"></div><h2 style="color:#fff"></h2>' +
    '<p class="muted metier"></p><p class="stars-line"></p><p class="tarif-line"></p>' +
    '<button class="btn btn-primary" type="button" id="btn-contacter" style="max-width:240px;margin:14px auto 0">Contacter</button></div>' +
    '<h3>Compétences</h3><div class="tags competences"></div>' +
    '<div class="bloc-experiences"><h3>Expériences</h3><p class="experiences-text"></p></div>' +
    '<h3>Portfolio</h3><div class="portfolio">' +
    PORTFOLIO.map(function (p, i) {
      return '<button type="button" class="thumb ' + p.grad + '" data-index="' + i + '"><span>' + p.titre + '</span></button>';
    }).join('') + '</div>' +
    '<h3>Avis clients</h3>' +
    '<div class="card"><p class="stars-line">★★★★★</p><p>« Très professionnelle, travail soigné et livré dans les délais. Je recommande ! »</p><p class="client-line">— Sophie Martin, cliente</p></div>' +
    '<div class="card"><p class="stars-line">★★★★★</p><p>« Communication facile et résultat au-dessus de nos attentes. »</p><p class="client-line">— Adam Cherif, client</p></div>' +
    '<button class="btn btn-outline" type="button" id="btn-vers-eval">Évaluer ce freelancer</button>' +
    '<button class="btn btn-dark" type="button" id="btn-modifier-profil">Modifier le profil</button>';
  c.querySelector('.avatar').textContent = initiales(f.nom);
  c.querySelector('h2').textContent = f.nom;
  c.querySelector('.metier').textContent = f.metier;
  c.querySelector('.stars-line').textContent = etoiles(f.note) + ' (' + f.avis + ' avis)';
  const tarifLigne = c.querySelector('.tarif-line');
  if (f.tarif) tarifLigne.textContent = '💶 ' + f.tarif + ' € / jour';
  else tarifLigne.style.display = 'none';
  const blocExp = c.querySelector('.bloc-experiences');
  if (f.experiences) blocExp.querySelector('.experiences-text').textContent = f.experiences;
  else blocExp.style.display = 'none';
  const comp = c.querySelector('.competences');
  f.tags.forEach(function (t) {
    const s = document.createElement('span');
    s.className = 'tag'; s.textContent = t; comp.appendChild(s);
  });
  /* Cliquer sur une réalisation du portfolio l'ouvre en grand (lightbox) */
  c.querySelectorAll('.thumb').forEach(function (t) {
    t.addEventListener('click', function () {
      const p = PORTFOLIO[Number(t.getAttribute('data-index'))];
      if (p) ouvrirLightbox(p.grad, p.titre + ' — portfolio de ' + f.nom);
    });
  });
  document.getElementById('btn-contacter').addEventListener('click', function () { afficherVue('messages'); });
  document.getElementById('btn-vers-eval').addEventListener('click', function () { afficherVue('evaluation'); });
  document.getElementById('btn-modifier-profil').addEventListener('click', function () { ouvrirModifierProfil('freelancer'); });
  afficherVue('profil');
}

/* ============================================================
   VUE PROFIL CLIENT
   Profil de Sophie Martin (cliente) : bandeau d'en-tête,
   ses missions (les deux de démonstration + celles publiées
   via « Publier une mission ») et accès directs aux
   candidatures reçues, à la publication et à l'édition du
   profil (mode Client du formulaire « Modifier mon profil »).
   L'interrupteur Freelancer / Client, en haut des deux vues
   profil, navigue simplement entre les deux (data-nav).
   ============================================================ */
function afficherProfilClient() {
  document.getElementById('client-nom').textContent = profilClient.nom;
  document.getElementById('client-entreprise').textContent =
    'Cliente' + (profilClient.entreprise ? ' — ' + profilClient.entreprise : '');
  document.getElementById('client-secteur').textContent = profilClient.secteur || '';
  document.getElementById('client-avatar').textContent =
    (profilClient.nom.trim().charAt(0) || 'S').toUpperCase();
}

/* Ajoute, sous les deux missions de démonstration, les missions
   publiées par l'utilisateur (statut « En cours ») */
function afficherMissionsClient() {
  const conteneur = document.getElementById('client-missions-publiees');
  if (!conteneur) return;
  conteneur.innerHTML = '';
  missionsClient.forEach(function (m) {
    const ligne = document.createElement('div');
    ligne.className = 'card mission-row';
    ligne.innerHTML =
      '<div><h4></h4><p class="client-line"></p></div>' +
      '<span class="status">En cours</span>' +
      '<button type="button" class="btn-supprimer">🗑 Supprimer</button>';
    ligne.querySelector('h4').textContent = m.titre;
    ligne.querySelector('.client-line').textContent = 'Budget : ' + m.budget + ' € • Délai : ' + m.delai;
    ligne.querySelector('.btn-supprimer').addEventListener('click', function () {
      supprimerMission(m.titre, ligne);
    });
    conteneur.appendChild(ligne);
  });
}

/* Supprimer une mission : confirmation, retrait de la liste et des missions */
function supprimerMission(titre, ligne) {
  if (!confirm('Supprimer la mission « ' + titre + ' » ?')) return;
  const i = missions.findIndex(function (m) { return m.titre === titre; });
  if (i >= 0) missions.splice(i, 1);
  const j = missionsClient.findIndex(function (m) { return m.titre === titre; });
  if (j >= 0) missionsClient.splice(j, 1);
  if (ligne) ligne.remove();
  afficherMissions();
  afficherAccueil();
  afficherToast('Mission supprimée ✓');
}
document.querySelectorAll('[data-supprimer-mission]').forEach(function (b) {
  b.addEventListener('click', function () {
    supprimerMission(b.getAttribute('data-supprimer-mission'), b.closest('.mission-row'));
  });
});

document.getElementById('btn-modifier-profil-client').addEventListener('click', function () { ouvrirModifierProfil('client'); });

/* ============================================================
   VUE MODIFIER MON PROFIL
   Formulaire d'édition, en deux modes :
   — Freelancer (défaut) : nom, métier, tarif, compétences
     (ajout / retrait) et expériences du profil affiché
     (par défaut celui de Sara El Amrani).
   — Client : nom, entreprise et secteur d'activité de
     Sophie Martin ; les champs freelancer sont masqués.
   « Enregistrer » écrit dans les données, réaffiche le
   profil mis à jour et confirme par un toast + des confettis.
   ============================================================ */
let competencesEnEdition = [];

/* Mode d'édition du formulaire : 'freelancer' (défaut) ou 'client'.
   En mode client, la classe .mode-client sur la vue masque les
   champs propres au freelancer (métier, tarif, compétences,
   expériences) et affiche Entreprise + Secteur d'activité. */
let modeEditionProfil = 'freelancer';

/* Ouvre le formulaire, pré-rempli depuis le profil courant
   (le freelance affiché, ou le profil Client en mode client) */
function ouvrirModifierProfil(mode) {
  modeEditionProfil = (mode === 'client') ? 'client' : 'freelancer';
  const vue = document.getElementById('view-modifier-profil');
  vue.classList.toggle('mode-client', modeEditionProfil === 'client');
  /* Le lien « Retour » ramène vers le profil d'où l'on vient */
  vue.querySelector('.back-link').setAttribute('data-nav',
    modeEditionProfil === 'client' ? 'profil-client' : 'profil');
  document.getElementById('mod-error').textContent = '';
  if (modeEditionProfil === 'client') {
    document.getElementById('mod-sous-titre').textContent =
      'Mettez à jour vos informations et celles de votre entreprise';
    document.getElementById('mod-nom').value = profilClient.nom;
    document.getElementById('mod-entreprise').value = profilClient.entreprise;
    document.getElementById('mod-secteur').value = profilClient.secteur;
  } else {
    const f = etat.freelanceOuvert || freelances[0];
    if (!f) return;
    etat.freelanceOuvert = f;
    document.getElementById('mod-sous-titre').textContent =
      'Mettez à jour vos informations, vos compétences et vos expériences';
    document.getElementById('mod-nom').value = f.nom;
    document.getElementById('mod-metier').value = f.metier;
    document.getElementById('mod-tarif').value = (f.tarif != null ? f.tarif : '');
    document.getElementById('mod-experiences').value = f.experiences || '';
    document.getElementById('mod-nouvelle-competence').value = '';
    competencesEnEdition = f.tags.slice();
    afficherCompetencesEdition();
  }
  afficherVue('modifier-profil');
}

/* Affiche les pastilles de compétences éditables (avec un × pour retirer) */
function afficherCompetencesEdition() {
  const conteneur = document.getElementById('mod-competences');
  conteneur.innerHTML = '';
  competencesEnEdition.forEach(function (comp, i) {
    const s = document.createElement('span');
    s.className = 'tag tag-editable';
    s.appendChild(document.createTextNode(comp + ' '));
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'tag-remove';
    x.textContent = '×';
    x.setAttribute('aria-label', 'Retirer la compétence ' + comp);
    x.addEventListener('click', function () {
      competencesEnEdition.splice(i, 1);
      afficherCompetencesEdition();
    });
    s.appendChild(x);
    conteneur.appendChild(s);
  });
}

/* Ajoute la compétence saisie (sans doublon) à la liste en cours d'édition */
function ajouterCompetenceEdition() {
  const champ = document.getElementById('mod-nouvelle-competence');
  const valeur = champ.value.trim();
  if (!valeur) return;
  const existe = competencesEnEdition.some(function (c) { return c.toLowerCase() === valeur.toLowerCase(); });
  if (!existe) competencesEnEdition.push(valeur);
  champ.value = '';
  champ.focus();
  afficherCompetencesEdition();
}
document.getElementById('btn-ajouter-competence').addEventListener('click', ajouterCompetenceEdition);
document.getElementById('mod-nouvelle-competence').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') { e.preventDefault(); ajouterCompetenceEdition(); }
});

document.getElementById('form-modifier-profil').addEventListener('submit', function (e) {
  e.preventDefault();
  const nom = document.getElementById('mod-nom').value.trim();
  const erreur = document.getElementById('mod-error');
  if (!nom) {
    erreur.textContent = 'Le nom complet ne peut pas être vide.';
    return;
  }
  erreur.textContent = '';
  /* Mode Client : on met à jour le profil de Sophie Martin et on
     retourne à la vue Profil Client */
  if (modeEditionProfil === 'client') {
    profilClient.nom = nom;
    profilClient.entreprise = document.getElementById('mod-entreprise').value.trim();
    profilClient.secteur = document.getElementById('mod-secteur').value.trim();
    afficherProfilClient();
    afficherVue('profil-client');
    lancerConfetti();
    afficherToast('Profil mis à jour ✔');
    return;
  }
  const f = etat.freelanceOuvert || freelances[0];
  if (!f) return;
  f.nom = nom;
  const metier = document.getElementById('mod-metier').value.trim();
  if (metier) f.metier = metier;
  const tarif = document.getElementById('mod-tarif').value.trim();
  f.tarif = (tarif === '' ? null : Number(tarif));
  f.tags = competencesEnEdition.slice();
  f.experiences = document.getElementById('mod-experiences').value.trim();
  afficherFreelances();   /* la liste de la vue Recherche reflète aussi les changements */
  ouvrirProfil(f.id);     /* réaffiche le profil mis à jour (et y navigue) */
  lancerConfetti();
  afficherToast('Profil mis à jour ✔');
});

/* ============================================================
   VUE CANDIDATURES REÇUES (espace Client)
   ============================================================ */
let triCandidatures = null;
function delaiEnJours(delai) {
  const n = parseInt(delai, 10) || 999;
  return /semaine/.test(delai) ? n * 7 : /mois/.test(delai) ? n * 30 : n;
}
function afficherCandidatures() {
  document.getElementById('candidatures-empty').hidden = candidatures.length !== 0;
  const pastille = document.getElementById('sb-cnt-cand');
  if (pastille) pastille.textContent = candidatures.length;
  /* Barre de tri (UX : comparer les candidatures) */
  document.querySelectorAll('#tri-candidatures button').forEach(function (b) {
    b.classList.toggle('actif', b.getAttribute('data-tri') === triCandidatures);
    b.onclick = function () { triCandidatures = b.getAttribute('data-tri'); afficherCandidatures(); };
  });
  const liste = candidatures.slice();
  if (triCandidatures === 'prix') liste.sort(function (a, b) { return a.prix - b.prix; });
  if (triCandidatures === 'delai') liste.sort(function (a, b) { return delaiEnJours(a.delai) - delaiEnJours(b.delai); });
  if (triCandidatures === 'note') liste.sort(function (a, b) { return (b.note || 0) - (a.note || 0); });
  const meilleurPrix = Math.min.apply(null, candidatures.map(function (c) { return c.prix; }));
  const plusRapide = Math.min.apply(null, candidatures.map(function (c) { return delaiEnJours(c.delai); }));
  const conteneur = document.getElementById('liste-candidatures');
  conteneur.innerHTML = '';
  liste.forEach(function (cand) {
    const carte = document.createElement('article');
    carte.className = 'card';
    const badges = (cand.prix === meilleurPrix ? '<span class="badge-ux">Meilleur prix</span>' : '') +
      (delaiEnJours(cand.delai) === plusRapide ? '<span class="badge-ux">Plus rapide</span>' : '');
    carte.innerHTML =
      '<div class="person-row"><div class="avatar"></div><div><h4></h4><p class="client-line"></p></div></div>' +
      '<div class="badges-ux">' + badges + '</div>' +
      '<p class="meta prix"></p><p class="meta note-ligne"></p><div class="tags-ligne"></div>' +
      '<p class="desc"></p><span class="status"></span>' +
      '<div class="card-actions"><button class="btn btn-primary small" type="button">Accepter</button>' +
      '<button class="btn-refuse" type="button">Refuser</button>' +
      '<button class="btn-voir-profil" type="button">Voir profil et travaux</button></div>' +
      '<div class="profil-inline" hidden></div>';
    carte.querySelector('.avatar').textContent = initiales(cand.nom);
    carte.querySelector('h4').textContent = cand.nom;
    carte.querySelector('.client-line').textContent = cand.metier;
    carte.querySelector('.prix').textContent = '💰 Prix proposé : ' + cand.prix + ' € • ⏱ Délai proposé : ' + cand.delai;
    carte.querySelector('.note-ligne').textContent = cand.note ? '★ ' + String(cand.note).replace('.', ',') : '';
    const tagsZone = carte.querySelector('.tags-ligne');
    (cand.tags || []).forEach(function (t) {
      const sp = document.createElement('span'); sp.className = 'tag-ux'; sp.textContent = t; tagsZone.appendChild(sp);
    });
    carte.querySelector('.desc').textContent = '« ' + cand.message + ' »';
    const badge = carte.querySelector('.status');
    function majBadge() {
      badge.textContent = cand.statut;
      badge.className = 'status' + (cand.statut === 'Acceptée' ? ' ok' : cand.statut === 'Refusée' ? ' no' : '');
    }
    majBadge();
    const boutons = carte.querySelectorAll('.card-actions button');
    boutons[0].addEventListener('click', function () { cand.statut = 'Acceptée'; majBadge(); afficherToast('Candidature de ' + cand.nom + ' acceptée'); });
    boutons[1].addEventListener('click', function () { cand.statut = 'Refusée'; majBadge(); afficherToast('Candidature de ' + cand.nom + ' refusée'); });
    boutons[2].addEventListener('click', function () {
      const zone = carte.querySelector('.profil-inline');
      const f = freelances.find(function (x) { return x.id === cand.freelanceId; }) || {};
      if (zone.hidden) {
        zone.innerHTML = '<h5>Profil et travaux de ' + cand.nom + '</h5>' +
          '<p><strong>Compétences :</strong> ' + (cand.tags || []).join(', ') + '</p>' +
          '<p><strong>Expérience :</strong> ' + (f.experiences || '') + '</p>' +
          '<p><strong>Portfolio (travaux) :</strong></p><ul>' +
          (f.portfolio || []).map(function (t) { return '<li>✓ ' + t + '</li>'; }).join('') + '</ul>' +
          '<p><strong>Note :</strong> ★ ' + String(cand.note || '').replace('.', ',') + (f.avis ? ' (' + f.avis + ' avis)' : '') + ' • <strong>Tarif :</strong> ' + (f.tarif || '') + ' €/jour</p>';
        zone.hidden = false;
        boutons[2].textContent = 'Masquer le profil';
      } else {
        zone.hidden = true;
        boutons[2].textContent = 'Voir profil et travaux';
      }
    });
    conteneur.appendChild(carte);
  });
}

/* ============================================================
   VUE MESSAGES
   ============================================================ */
document.getElementById('form-message').addEventListener('submit', function (e) {
  e.preventDefault();
  const champ = document.getElementById('message-texte');
  const texte = champ.value.trim();
  if (!texte) return;
  const corps = document.getElementById('chat-body');
  const bulle = document.createElement('div');
  bulle.className = 'bubble out';
  bulle.textContent = texte;
  const heure = document.createElement('span');
  heure.className = 'time';
  const maintenant = new Date();
  heure.textContent = maintenant.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + ' ✓✓';
  bulle.appendChild(heure);
  corps.appendChild(bulle);
  champ.value = '';
  corps.scrollTop = corps.scrollHeight;
});

/* ============================================================
   VUE ÉVALUATION
   ============================================================ */
const boutonsEtoiles = document.querySelectorAll('#stars button');
boutonsEtoiles.forEach(function (b) {
  b.addEventListener('click', function () {
    etat.noteEvaluation = Number(b.getAttribute('data-note'));
    boutonsEtoiles.forEach(function (x) {
      x.classList.toggle('on', Number(x.getAttribute('data-note')) <= etat.noteEvaluation);
    });
    document.getElementById('note-label').textContent = 'Votre note : ' + etat.noteEvaluation + ' / 5';
    document.getElementById('eval-error').textContent = '';
  });
});
document.getElementById('btn-envoyer-avis').addEventListener('click', function () {
  if (etat.noteEvaluation === 0) {
    document.getElementById('eval-error').textContent = 'Merci de choisir une note en touchant les étoiles.';
    return;
  }
  document.getElementById('eval-error').textContent = '';
  document.getElementById('eval-success').hidden = false;
  afficherToast('Merci ! Votre avis a été envoyé.');
});

/* ============================================================
   INSCRIPTION et CONNEXION
   ============================================================ */
function majRole(role) {
  etat.role = role;
  document.getElementById('role-freelancer').classList.toggle('selected', role === 'Freelancer');
  document.getElementById('role-client').classList.toggle('selected', role === 'Client');
}
document.getElementById('role-freelancer').addEventListener('click', function () { majRole('Freelancer'); });
document.getElementById('role-client').addEventListener('click', function () { majRole('Client'); });

function entrerDansApp(nomComplet) {
  const prenom = (nomComplet || '').trim().split(' ')[0];
  etat.nomUtilisateur = prenom ? prenom : 'Sara';
  document.getElementById('bonjour').textContent = 'Bonjour, ' + etat.nomUtilisateur;
  /* La barre latérale affiche aussi le prénom et l'initiale de l'utilisateur */
  const sbNom = document.getElementById('sb-nom');
  if (sbNom) sbNom.textContent = nomComplet && nomComplet.trim() ? nomComplet.trim() : etat.nomUtilisateur;
  const sbAvatar = document.getElementById('sb-avatar');
  if (sbAvatar) sbAvatar.textContent = etat.nomUtilisateur.charAt(0).toUpperCase();
  const sbRole = document.getElementById('sb-role-libelle');
  if (sbRole) sbRole.textContent = etat.role;
  afficherMissions();
  afficherVue('missions');
}

document.getElementById('form-inscription').addEventListener('submit', function (e) {
  e.preventDefault();
  const nom = document.getElementById('ins-nom').value;
  const mdp = document.getElementById('ins-mdp').value;
  const mdp2 = document.getElementById('ins-mdp2').value;
  const erreur = document.getElementById('ins-error');
  if (mdp && mdp2 && mdp !== mdp2) {
    erreur.textContent = 'Les deux mots de passe ne sont pas identiques.';
    return;
  }
  erreur.textContent = '';
  entrerDansApp(nom);
});

document.getElementById('form-connexion').addEventListener('submit', function (e) {
  e.preventDefault();
  entrerDansApp(etat.nomUtilisateur);
});
document.getElementById('mdp-oublie').addEventListener('click', function (e) {
  e.preventDefault();
  ouvrirModaleReset();
});

/* ---------- Initialisation ---------- */
afficherMissions();
afficherChipsPublier();
afficherFreelances();
afficherCandidatures();
afficherProfilClient();
afficherMissionsClient();
afficherVue('bienvenue');

/* ============================================================
   ANIMATIONS & INTERACTIONS (JavaScript fait maison)
   Slogan tapé lettre par lettre, compteurs animés, révélations
   au scroll (IntersectionObserver), visionneuse du portfolio,
   pluie de confettis et notifications (toasts).
   ============================================================ */

/* ----- 1. Slogan « Connect • Work • Grow » tapé en direct ----- */
/* saisieLancee est déclaré en haut du fichier (appel précoce possible) */
function demarrerSaisie() {
  if (saisieLancee) return;
  saisieLancee = true;
  const el = document.getElementById('tagline-typed');
  if (!el) return;
  const texte = 'Connect • Work • Grow';
  let i = 0;
  (function taper() {
    if (i <= texte.length) {
      el.textContent = texte.slice(0, i);
      i++;
      setTimeout(taper, 65);
    }
  })();
}

/* ----- 2. Compteurs animés de l'écran d'accueil ----- */
function animerCompteurs() {
  document.querySelectorAll('.counter').forEach(function (el) {
    const source = el.getAttribute('data-source');
    const cible = source === 'missions' ? missions.length
      : source === 'freelances' ? freelances.length
      : DOMAINES.length;
    const debut = performance.now();
    const duree = 1100;
    (function pas(t) {
      const p = Math.min(1, (t - debut) / duree);
      el.textContent = Math.round(cible * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(pas);
    })(debut);
  });
}

/* ----- 3. Révélation douce des blocs marqués .reveal ----- */
/* observateurReveals est déclaré en haut du fichier (appel précoce possible) */
function observerReveals(conteneur) {
  const cibles = conteneur.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    cibles.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  if (!observateurReveals) {
    observateurReveals = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observateurReveals.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
  }
  cibles.forEach(function (el) { observateurReveals.observe(el); });
}

/* ----- 4. Visionneuse (lightbox) du portfolio ----- */
function ouvrirLightbox(classeDegrade, legende) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  const art = document.getElementById('lightbox-art');
  art.className = 'lightbox-art ' + (classeDegrade || 'grad-a');
  art.textContent = (legende || '').split(' — ')[0];
  document.getElementById('lightbox-caption').textContent = legende || '';
  lb.hidden = false;
  requestAnimationFrame(function () { lb.classList.add('open'); });
}
function fermerLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb || lb.hidden) return;
  lb.classList.remove('open');
  setTimeout(function () { lb.hidden = true; }, 200);
}
document.getElementById('lightbox-close').addEventListener('click', fermerLightbox);
document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) fermerLightbox();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') fermerLightbox();
});

/* ----- 5. Pluie de confettis (canvas, sans bibliothèque) ----- */
function lancerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const couleurs = ['#059669', '#10B981', '#34D399', '#022C22', '#F5A623', '#FFFFFF'];
  const parts = [];
  for (let i = 0; i < 120; i++) {
    parts.push({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 11 - 4,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      couleur: couleurs[i % couleurs.length],
      vie: 1
    });
  }
  let frames = 0;
  (function animer() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;         /* gravité */
      p.vx *= 0.99;         /* friction */
      p.rot += p.vr;
      p.vie -= 0.006;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.vie);
      ctx.fillStyle = p.couleur;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frames++;
    if (frames < 180) requestAnimationFrame(animer);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  })();
}

/* ----- 6. Notifications (toasts) ----- */
function afficherToast(message) {
  const zone = document.getElementById('toast-wrap');
  if (!zone) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  zone.appendChild(t);
  setTimeout(function () { t.classList.add('out'); }, 2600);
  setTimeout(function () { t.remove(); }, 3100);
}

/* Lancement de l'effet machine à écrire au chargement */
demarrerSaisie();

/* ============================================================
   CONNEXION SOCIALE : Google, Apple, Facebook
   Les boutons « Ou continuer avec » de l'écran Bienvenue
   ouvrent une fenêtre de connexion simulée, propre à chaque
   fournisseur. La fenêtre est construite entièrement ici,
   en JavaScript : les fichiers HTML ne changent pas, et les
   deux versions du site (site + application) en profitent.
   ============================================================ */

/* Le « G » multicolore de Google (SVG) */
var LOGO_GOOGLE =
  '<svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">' +
  '<path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>' +
  '<path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>' +
  '<path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>' +
  '<path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';

/* La pomme d'Apple (SVG, blanche sur la carte sombre) */
var LOGO_APPLE =
  '<svg viewBox="0 0 384 512" width="34" height="34" fill="#FFFFFF" aria-hidden="true">' +
  '<path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';

/* Contenu de la fenêtre, selon le fournisseur choisi */
function contenuSocialGoogle() {
  return '<div class="social-head">' + LOGO_GOOGLE + '</div>' +
    '<h3 class="social-title">Connexion</h3>' +
    '<p class="social-subtitle">Continuer vers <strong>FreelanceConnect</strong></p>' +
    '<button class="social-account" type="button" data-social-action="go">' +
      '<span class="social-avatar">I</span>' +
      '<span class="social-account-info"><strong>Iman Elmameri</strong><small>imanelmameri@gmail.com</small></span>' +
    '</button>' +
    '<p class="social-note">Pour continuer, Google partagera votre nom et votre adresse e-mail avec FreelanceConnect.</p>';
}
function contenuSocialApple() {
  return '<div class="social-head">' + LOGO_APPLE + '</div>' +
    '<h3 class="social-title">Se connecter avec Apple</h3>' +
    '<p class="social-subtitle">Utilisez votre identifiant Apple pour continuer vers FreelanceConnect.</p>' +
    '<button class="social-btn social-btn-apple" type="button" data-social-action="go">Continuer avec l\u2019identifiant Apple</button>';
}
function contenuSocialFacebook() {
  return '<div class="social-fb-head">Facebook</div>' +
    '<div class="social-fb-body">' +
      '<p class="social-text">FreelanceConnect recevra votre nom et votre adresse e-mail.</p>' +
      '<button class="social-btn social-btn-fb" type="button" data-social-action="go">Continuer en tant qu\u2019Iman</button>' +
    '</div>';
}

var FOURNISSEURS_SOCIAUX = {
  google:   { nom: 'Google',   classe: 'social-google',   contenu: contenuSocialGoogle },
  apple:    { nom: 'Apple',    classe: 'social-apple',    contenu: contenuSocialApple },
  facebook: { nom: 'Facebook', classe: 'social-facebook', contenu: contenuSocialFacebook }
};
var fournisseurSocialActuel = null;
var modaleSociale = null;         /* l'élément de la fenêtre (créé une seule fois) */
var delaiConnexionSociale = null; /* le minuteur de l'état « Connexion en cours... » */

/* Construit la fenêtre (une seule fois) et la branche : croix + clic sur le fond */
function construireModaleSociale() {
  if (modaleSociale) return modaleSociale;
  var overlay = document.createElement('div');
  overlay.className = 'social-overlay';
  overlay.id = 'social-overlay';
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="social-modal" role="dialog" aria-modal="true" aria-label="Connexion avec un réseau social">' +
      '<button class="social-close" type="button" aria-label="Fermer">✕</button>' +
      '<div class="social-content"></div>' +
    '</div>';
  document.body.appendChild(overlay);
  overlay.querySelector('.social-close').addEventListener('click', fermerModaleSociale);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) fermerModaleSociale();
  });
  modaleSociale = overlay;
  return overlay;
}

/* Ouvre la fenêtre du fournisseur choisi (google / apple / facebook) */
function ouvrirModaleSociale(cle) {
  var f = FOURNISSEURS_SOCIAUX[cle];
  if (!f) return;
  fournisseurSocialActuel = f;
  var overlay = construireModaleSociale();
  overlay.querySelector('.social-modal').className = 'social-modal ' + f.classe;
  var contenu = overlay.querySelector('.social-content');
  contenu.innerHTML = f.contenu();
  var bouton = contenu.querySelector('[data-social-action="go"]');
  if (bouton) bouton.addEventListener('click', demarrerConnexionSociale);
  overlay.hidden = false;
}

/* Étape « Connexion en cours... » (~1 seconde), puis entrée dans l'application */
function demarrerConnexionSociale() {
  var overlay = construireModaleSociale();
  overlay.querySelector('.social-content').innerHTML =
    '<div class="social-loading"><span class="social-spinner"></span><p>Connexion en cours...</p></div>';
  if (delaiConnexionSociale) clearTimeout(delaiConnexionSociale);
  delaiConnexionSociale = setTimeout(function () {
    delaiConnexionSociale = null;
    var nom = fournisseurSocialActuel ? fournisseurSocialActuel.nom : '';
    fermerModaleSociale();
    /* entrerDansApp met à jour le « Bonjour, ... » et affiche les missions */
    entrerDansApp('Iman Elmameri');
    lancerConfetti();
    afficherToast('Connectée avec ' + nom + ' ✔');
  }, 1000);
}

/* Ferme la fenêtre (croix, clic sur le fond, touche Échap) sans se connecter */
function fermerModaleSociale() {
  if (delaiConnexionSociale) {
    clearTimeout(delaiConnexionSociale);
    delaiConnexionSociale = null;
  }
  if (modaleSociale) modaleSociale.hidden = true;
}
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modaleSociale && !modaleSociale.hidden) fermerModaleSociale();
});

/* Clic délégué sur les boutons Google / Apple / Facebook de l'écran Bienvenue */
var rangeeSociale = document.querySelector('#view-bienvenue .social-row');
if (rangeeSociale) {
  rangeeSociale.addEventListener('click', function (e) {
    var bouton = e.target.closest ? e.target.closest('.btn-social') : null;
    if (!bouton) return;
    ouvrirModaleSociale(bouton.textContent.trim().toLowerCase());
  });
}

/* ============================================================
   MOT DE PASSE OUBLIÉ
   Le lien « Mot de passe oublié ? » de l'écran Connexion
   ouvre une petite fenêtre (construite ici, en JavaScript,
   sur le même principe que la connexion sociale) : un champ
   e-mail et un bouton « Envoyer le lien ». À l'envoi, la
   fenêtre se ferme et un toast confirme l'envoi du lien
   de réinitialisation. Fermeture : croix, clic sur le fond,
   touche Échap.
   ============================================================ */
var modaleReset = null;

function construireModaleReset() {
  if (modaleReset) return modaleReset;
  var overlay = document.createElement('div');
  overlay.className = 'social-overlay';
  overlay.id = 'reset-overlay';
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="social-modal" role="dialog" aria-modal="true" aria-label="Mot de passe oublié">' +
      '<button class="social-close" type="button" aria-label="Fermer">✕</button>' +
      '<h3 class="social-title">Mot de passe oublié</h3>' +
      '<p class="social-subtitle">Entrez votre adresse e-mail : nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>' +
      '<form class="reset-form" novalidate>' +
        '<label>Adresse e-mail' +
          '<input type="email" id="reset-email" placeholder="vous@exemple.com" autocomplete="email">' +
        '</label>' +
        '<p class="form-error" id="reset-error"></p>' +
        '<button class="social-btn reset-btn" type="submit">Envoyer le lien</button>' +
      '</form>' +
    '</div>';
  document.body.appendChild(overlay);
  overlay.querySelector('.social-close').addEventListener('click', fermerModaleReset);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) fermerModaleReset();
  });
  overlay.querySelector('.reset-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('reset-email').value.trim();
    var erreur = document.getElementById('reset-error');
    if (!email || email.indexOf('@') === -1) {
      erreur.textContent = 'Merci d’entrer une adresse e-mail valide.';
      return;
    }
    erreur.textContent = '';
    fermerModaleReset();
    afficherToast('Lien de réinitialisation envoyé à votre adresse e-mail ✔');
  });
  modaleReset = overlay;
  return overlay;
}

function ouvrirModaleReset() {
  var overlay = construireModaleReset();
  /* Pré-remplit avec l'e-mail déjà saisi sur l'écran Connexion */
  var saisie = document.getElementById('conn-email');
  var champ = document.getElementById('reset-email');
  if (saisie && champ && saisie.value.trim()) champ.value = saisie.value.trim();
  document.getElementById('reset-error').textContent = '';
  overlay.hidden = false;
  if (champ) champ.focus();
}

function fermerModaleReset() {
  if (modaleReset) modaleReset.hidden = true;
}
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modaleReset && !modaleReset.hidden) fermerModaleReset();
});

/* ============================================================
   CLOCHE « NOTIFICATIONS » (écran Missions)
   L'icône 🔔 à côté du « Bonjour » est cliquable : elle
   annonce le nombre de candidatures encore en attente.
   ============================================================ */
var clocheNotifications = document.querySelector('.bell');
if (clocheNotifications) {
  clocheNotifications.setAttribute('title', 'Notifications');
  clocheNotifications.setAttribute('role', 'button');
  clocheNotifications.addEventListener('click', function () {
    var enAttente = candidatures.filter(function (c) { return c.statut === 'En attente'; }).length;
    if (enAttente > 0) {
      afficherToast('🔔 Vous avez ' + enAttente + ' candidature' + (enAttente > 1 ? 's' : '') + ' en attente');
    } else {
      afficherToast('🔔 Aucune nouvelle notification');
    }
  });
}

/* Compteurs animés de l'accueil (données réelles) */
(function () {
  const valeurs = { missions: missions.length, freelances: freelances.length, domaines: DOMAINES.length + AUTRES_DOMAINES.length };
  document.querySelectorAll('[data-compteur]').forEach(function (el) {
    const cible = valeurs[el.getAttribute('data-compteur')] || 0;
    let n = 0;
    const pas = Math.max(1, Math.round(cible / 24));
    const timer = setInterval(function () {
      n += pas;
      if (n >= cible) { n = cible; clearInterval(timer); }
      el.textContent = n;
    }, 45);
  });
})();

/* Recherche depuis l'accueil → missions filtrées */
(function () {
  const form = document.getElementById('home-search-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const q = document.getElementById('home-search').value.trim();
    etat.rechercheMission = q;
    const champ = document.getElementById('recherche-mission');
    if (champ) champ.value = q;
    etat.page = 1;
    afficherMissions();
    afficherVue('missions');
  });
})();

document.querySelectorAll('[data-recherche]').forEach(function(b){b.addEventListener('click',function(){const q=b.getAttribute('data-recherche');etat.rechercheMission=q;etat.categorieMissions='Toutes';etat.page=1;const c=document.getElementById('recherche-mission');if(c)c.value=q;afficherMissions();afficherVue('missions');});});
