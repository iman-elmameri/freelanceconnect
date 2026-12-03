/* ============================================================
   FreelanceConnect — app.js
   Démo front-end : données en mémoire, navigation par vues,
   filtre par catégorie, pagination, formulaires fonctionnels.
   ============================================================ */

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

/* ---------- Images locales (dossier images/) ---------- */
/* Une image par grande catégorie de mission */
const IMAGES_CATEGORIES = {
  'Développement web': 'images/mission-dev.jpg',
  'Design graphique': 'images/mission-design.jpg',
  'Montage vidéo': 'images/mission-video.jpg',
  'Marketing digital': 'images/mission-marketing.jpg'
};
/* Réalisations affichées dans le portfolio des profils */
const PORTFOLIO = [
  { img: 'images/portfolio-site.jpg', titre: 'Site vitrine WordPress' },
  { img: 'images/portfolio-ecommerce.jpg', titre: 'Boutique e-commerce' },
  { img: 'images/portfolio-logo.jpg', titre: 'Logo & identité visuelle' }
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
  { id: 1, nom: 'Sara El Amrani', metier: 'Développeuse Web', note: 4.9, avis: 32, categorie: 'Développement web', tags: ['React', 'Laravel', 'WordPress'] },
  { id: 2, nom: 'Karim Haddad', metier: 'Designer', note: 4.8, avis: 21, categorie: 'Design graphique', tags: ['Photoshop', 'Illustrator', 'Branding'] },
  { id: 3, nom: 'Lina Benali', metier: 'Développeuse', note: 4.8, avis: 18, categorie: 'Développement web', tags: ['JavaScript', 'PHP', 'MySQL'] },
  { id: 4, nom: 'Yasmine El Fassi', metier: 'Rédactrice', note: 4.8, avis: 27, categorie: 'Rédaction et traduction', tags: ['Rédaction', 'SEO', 'Traduction'] },
  { id: 5, nom: 'Omar Benjelloun', metier: 'Monteur vidéo', note: 4.7, avis: 15, categorie: 'Montage vidéo', tags: ['Premiere Pro', 'After Effects'] },
  { id: 6, nom: 'Salma Idrissi', metier: 'Community manager', note: 4.9, avis: 24, categorie: 'Community management', tags: ['Instagram', 'TikTok', 'Contenu'] }
];

/* ---------- Données : les candidatures reçues (vue Client) ---------- */
const candidatures = [
  { nom: 'Sara El Amrani', metier: 'Développeuse Web', prix: 750, delai: '12 jours', message: 'Bonjour, je suis développeuse web et j’ai déjà réalisé plusieurs boutiques en ligne. Je peux commencer dès lundi.', statut: 'En attente' },
  { nom: 'Karim Haddad', metier: 'Designer', prix: 800, delai: '2 semaines', message: 'Bonjour, designer spécialisé e-commerce, je propose aussi une maquette gratuite avant de commencer.', statut: 'En attente' },
  { nom: 'Lina Benali', metier: 'Développeuse', prix: 700, delai: '10 jours', message: 'Bonjour, disponible immédiatement, je vous propose un délai court et un suivi quotidien de l’avancement.', statut: 'En attente' }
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
const VUES_AVEC_NAV = ['missions', 'detail', 'postuler', 'publier', 'recherche', 'profil', 'candidatures', 'messages', 'evaluation', 'envoye'];

/* ---------- Navigation entre les vues ---------- */
function afficherVue(nom) {
  document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
  const cible = document.getElementById('view-' + nom);
  if (cible) cible.classList.add('active');
  document.getElementById('bottom-nav').hidden = VUES_AVEC_NAV.indexOf(nom) === -1;
  document.querySelectorAll('.bottom-nav button').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-nav') === nom);
  });
  window.scrollTo(0, 0);
  /* Animations : révélations au scroll et compteurs de l'accueil */
  if (cible) observerReveals(cible);
  if (nom === 'bienvenue') animerCompteurs();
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
function construireChips(conteneurId, actif, auClic, avecToutes) {
  const conteneur = document.getElementById(conteneurId);
  conteneur.innerHTML = '';
  const liste = avecToutes ? ['Toutes'].concat(DOMAINES) : DOMAINES;
  liste.forEach(function (d) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (d === actif ? ' active' : '');
    b.textContent = d;
    b.addEventListener('click', function () { auClic(d); });
    conteneur.appendChild(b);
  });
}

/* ============================================================
   VUE MISSIONS : liste, recherche, filtre par catégorie, pagination
   ============================================================ */
function missionsFiltrees() {
  return missions.filter(function (m) {
    const okCat = etat.categorieMissions === 'Toutes' || m.categorie === etat.categorieMissions;
    const okRecherche = m.titre.toLowerCase().indexOf(etat.rechercheMission.toLowerCase()) !== -1;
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
    const imgCat = IMAGES_CATEGORIES[m.categorie];
    const entete = imgCat
      ? '<img class="card-img" src="' + imgCat + '" alt="">'
      : '<div class="card-img card-img-fallback">' + m.categorie.charAt(0) + '</div>';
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
  const imgDetail = IMAGES_CATEGORIES[m.categorie]
    ? '<img class="detail-img" src="' + IMAGES_CATEGORIES[m.categorie] + '" alt="">' : '';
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
  const categorie = domaineLibre || etat.categoriePublier;
  if (!titre || !categorie || !description || !budget || !delai) {
    erreur.textContent = 'Merci de remplir tous les champs et de choisir une catégorie (ou d’écrire votre domaine).';
    return;
  }
  erreur.textContent = '';
  missions.unshift({
    id: Date.now(),
    titre: titre,
    client: etat.nomUtilisateur === 'Sara' ? 'Sara El Amrani' : etat.nomUtilisateur,
    note: 5.0,
    budget: Number(budget),
    delai: delai,
    categorie: categorie,
    tags: [categorie],
    description: description
  });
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
    carte.querySelector('button').addEventListener('click', function () { ouvrirProfil(f.id); });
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
    '<p class="muted metier"></p><p class="stars-line"></p>' +
    '<button class="btn btn-primary" type="button" id="btn-contacter" style="max-width:240px;margin:14px auto 0">Contacter</button></div>' +
    '<h3>Compétences</h3><div class="tags competences"></div>' +
    '<h3>Portfolio</h3><div class="portfolio">' +
    PORTFOLIO.map(function (p, i) {
      return '<button type="button" class="thumb" data-index="' + i + '"><img src="' + p.img + '" alt="' + p.titre + '"><span>' + p.titre + '</span></button>';
    }).join('') + '</div>' +
    '<h3>Avis clients</h3>' +
    '<div class="card"><p class="stars-line">★★★★★</p><p>« Très professionnelle, travail soigné et livré dans les délais. Je recommande ! »</p><p class="client-line">— Sophie Martin, cliente</p></div>' +
    '<div class="card"><p class="stars-line">★★★★★</p><p>« Communication facile et résultat au-dessus de nos attentes. »</p><p class="client-line">— Adam Cherif, client</p></div>' +
    '<button class="btn btn-outline" type="button" id="btn-vers-eval">Évaluer ce freelancer</button>';
  c.querySelector('.avatar').textContent = initiales(f.nom);
  c.querySelector('h2').textContent = f.nom;
  c.querySelector('.metier').textContent = f.metier;
  c.querySelector('.stars-line').textContent = etoiles(f.note) + ' (' + f.avis + ' avis)';
  const comp = c.querySelector('.competences');
  f.tags.forEach(function (t) {
    const s = document.createElement('span');
    s.className = 'tag'; s.textContent = t; comp.appendChild(s);
  });
  /* Cliquer sur une réalisation du portfolio l'ouvre en grand (lightbox) */
  c.querySelectorAll('.thumb').forEach(function (t) {
    t.addEventListener('click', function () {
      const p = PORTFOLIO[Number(t.getAttribute('data-index'))];
      if (p) ouvrirLightbox(p.img, p.titre + ' — portfolio de ' + f.nom);
    });
  });
  document.getElementById('btn-contacter').addEventListener('click', function () { afficherVue('messages'); });
  document.getElementById('btn-vers-eval').addEventListener('click', function () { afficherVue('evaluation'); });
  afficherVue('profil');
}

/* ============================================================
   VUE CANDIDATURES REÇUES (espace Client)
   ============================================================ */
function afficherCandidatures() {
  document.getElementById('candidatures-empty').hidden = candidatures.length !== 0;
  const conteneur = document.getElementById('liste-candidatures');
  conteneur.innerHTML = '';
  candidatures.forEach(function (cand) {
    const carte = document.createElement('article');
    carte.className = 'card';
    carte.innerHTML =
      '<div class="person-row"><div class="avatar"></div><div><h4></h4><p class="client-line"></p></div></div>' +
      '<p class="meta prix"></p><p class="desc"></p><span class="status"></span>' +
      '<div class="card-actions"><button class="btn btn-primary small" type="button">Accepter</button>' +
      '<button class="btn-refuse" type="button">Refuser</button></div>';
    carte.querySelector('.avatar').textContent = initiales(cand.nom);
    carte.querySelector('h4').textContent = cand.nom;
    carte.querySelector('.client-line').textContent = cand.metier;
    carte.querySelector('.prix').textContent = '💰 Prix proposé : ' + cand.prix + ' € • ⏱ Délai proposé : ' + cand.delai;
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
  alert('Démo : un lien de réinitialisation serait envoyé à votre adresse e-mail.');
});

/* ---------- Initialisation ---------- */
afficherMissions();
afficherChipsPublier();
afficherFreelances();
afficherCandidatures();
afficherVue('bienvenue');

/* ============================================================
   ANIMATIONS & INTERACTIONS (JavaScript fait maison)
   Slogan tapé lettre par lettre, compteurs animés, révélations
   au scroll (IntersectionObserver), visionneuse du portfolio,
   pluie de confettis et notifications (toasts).
   ============================================================ */

/* ----- 1. Slogan « Connect • Work • Grow » tapé en direct ----- */
let saisieLancee = false;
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
let observateurReveals = null;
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
function ouvrirLightbox(src, legende) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightbox-img').src = src;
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
  const couleurs = ['#17B8C4', '#0B2A4A', '#F5B041', '#2BD4C0', '#FFFFFF'];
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
