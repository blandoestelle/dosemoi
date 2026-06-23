// ===========================================================
// DoseMoi - Logique commune
// Pages : accueil, symptomes, resultat, recettes, agenda, complements
// ===========================================================

const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];
const LS_KEY_CURES = "dosemoi.cures";

function getCures() {
  try { return JSON.parse(localStorage.getItem(LS_KEY_CURES)) || []; }
  catch { return []; }
}
function saveCures(arr) {
  localStorage.setItem(LS_KEY_CURES, JSON.stringify(arr));
}
function jourEntre(dateA, dateB) {
  const a = new Date(dateA);
  const b = new Date(dateB);
  a.setHours(0,0,0,0); b.setHours(0,0,0,0);
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}
function formatDateFr(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

// ===========================================================
// PAGE ACCUEIL : aperçus symptômes + recettes
// ===========================================================
function initAccueil() {
  // Aperçu de 6 ressentis populaires
  const apercu = document.getElementById("symptomesApercu");
  if (apercu) {
    const populaires = ["fatigue", "sommeil", "stress", "immunite", "digestion", "peau"];
    apercu.innerHTML = populaires
      .filter(k => SYMPTOMES[k])
      .map(k => {
        const s = SYMPTOMES[k];
        const icon = (typeof SYMPT_ICONS !== "undefined" && SYMPT_ICONS[k]) ? SYMPT_ICONS[k] : `<span class="symp-emoji">${s.emoji}</span>`;
        return `
          <a href="resultat.html?s=${k}" class="symp-card">
            <span class="symp-icon">${icon}</span>
            <h3>${s.nom}</h3>
          </a>`;
      }).join("");
  }

  // Aperçu de 3 recettes (1 salée, 1 sucrée, 1 boisson)
  const rApercu = document.getElementById("recettesApercu");
  if (rApercu) {
    const choisies = [];
    ["salee", "sucree", "boisson"].forEach(type => {
      const found = Object.entries(RECETTES).find(([_, r]) => r.type === type);
      if (found) choisies.push(found);
    });
    rApercu.innerHTML = choisies.map(([rkey, r]) => `
      <a href="recettes.html#${rkey}" class="recette-card" style="text-decoration: none;">
        <div class="recette-photo">
          ${r.image ? `<img src="${r.image}" alt="${r.nom}" loading="lazy" data-fb="assets/recettes/${rkey}.jpg" onerror="if(this.dataset.fb){this.src=this.dataset.fb; delete this.dataset.fb;}else{this.remove();}">` : ""}
          <span class="recette-emoji">${r.emoji}</span>
        </div>
        <div class="recette-body">
          <h3>${r.nom}</h3>
          <div class="recette-meta"><span>⏱ ${r.temps}</span></div>
          <div class="recette-besoin">${r.besoin}</div>
        </div>
      </a>
    `).join("");
  }
}

// ===========================================================
// PAGE SYMPTOMES : grille de 12 boutons
// ===========================================================
function initGrilleSymptomes() {
  const grid = document.getElementById("grilleSymptomes");
  if (!grid) return;

  grid.innerHTML = Object.entries(SYMPTOMES).map(([key, s]) => {
    const icon = (typeof SYMPT_ICONS !== "undefined" && SYMPT_ICONS[key]) ? SYMPT_ICONS[key] : `<span class="symp-emoji">${s.emoji}</span>`;
    return `
      <a href="resultat.html?s=${key}" class="symp-card">
        <span class="symp-icon">${icon}</span>
        <h3>${s.nom}</h3>
      </a>
    `;
  }).join("");
}

// ===========================================================
// PAGE RESULTAT : ?s=fatigue
// ===========================================================
function initResultat() {
  const params = new URLSearchParams(window.location.search);
  const key = params.get("s");
  const symptome = key ? SYMPTOMES[key] : null;
  const target = document.getElementById("resultContent");

  if (!symptome) {
    target.innerHTML = `
      <div class="empty-state">
        <div class="big-emoji">🤔</div>
        <h3>Aucun symptôme sélectionné</h3>
        <p>Retournez sur la page Symptômes pour choisir ce que vous ressentez.</p>
        <a href="symptomes.html" class="btn btn-primary" style="margin-top: 1rem;">→ Choisir un symptôme</a>
      </div>`;
    return;
  }

  // Hero
  const heroIcon = (typeof SYMPT_ICONS !== "undefined" && SYMPT_ICONS[key])
    ? `<div class="symp-icon-big">${SYMPT_ICONS[key]}</div>`
    : `<div class="symp-emoji-big">${symptome.emoji}</div>`;
  let html = `
    <div class="result-hero">
      ${heroIcon}
      <h1>${symptome.nom}</h1>
      <p>${symptome.intro}</p>
    </div>
  `;

  // Conseil global
  if (symptome.conseil) {
    html += `
      <div class="bloc-conseil">
        <span class="label">Le bon réflexe avant tout</span>
        <p>${symptome.conseil}</p>
      </div>
    `;
  }

  // Compléments
  html += `<h2 class="h-section">Compléments souvent étudiés</h2>`;
  symptome.complements.forEach(item => {
    const comp = COMPLEMENTS[item.key];
    if (!comp) return;
    html += `
      <div class="comp-result">
        <div class="comp-result-head">
          <div class="comp-result-emoji">${comp.emoji}</div>
          <div>
            <h3>${comp.nom}</h3>
            <div class="reco-famille">${comp.famille}</div>
          </div>
        </div>

        <div class="comp-pourquoi">
          <strong>Pourquoi&nbsp;:</strong> ${item.pourquoi}
        </div>

        <div class="comp-facts">
          <div class="comp-fact">
            <div class="label">Dose courante</div>
            <div class="value">${comp.posologie}</div>
          </div>
          <div class="comp-fact">
            <div class="label">Quand le prendre</div>
            <div class="value">${comp.moment}</div>
          </div>
          <div class="comp-fact">
            <div class="label">Combien de temps</div>
            <div class="value">${comp.duree}</div>
          </div>
          <div class="comp-fact">
            <div class="label">Formes intéressantes</div>
            <div class="value">${comp.formes}</div>
          </div>
        </div>

        <details class="precautions">
          <summary>Précautions et interactions</summary>
          <p><strong>Interactions :</strong> ${comp.interactions}</p>
          <p style="margin-top: 0.4rem;"><strong>Contre-indications :</strong> ${comp.contreIndications}</p>
        </details>
      </div>
    `;
  });

  // Ajout rapide à l'agenda
  html += `
    <div class="bloc-agenda-cta">
      <div>
        <strong>Vous démarrez une cure&nbsp;?</strong>
        <p>Ajoutez-la à votre agenda pour ne pas oublier la durée et la dose.</p>
      </div>
      <a href="agenda.html?ajout=${key}" class="btn btn-primary">📅 Ajouter à mon agenda</a>
    </div>
  `;

  // CTA fin
  html += `
    <div class="fin-resultat">
      <a href="symptomes.html" class="btn btn-secondary">← Autre symptôme</a>
      <a href="recettes.html" class="btn btn-secondary">Voir les recettes →</a>
    </div>
  `;

  target.innerHTML = html;
  window.scrollTo({ top: 0, behavior: "instant" });
}

// ===========================================================
// PAGE RECETTES : filtrable par type
// ===========================================================
function initRecettes() {
  // Pré-sélection éventuelle via ?type=salee
  const params = new URLSearchParams(window.location.search);
  let startType = params.get("type") || "salee";
  // Compat : si quelqu'un arrive avec ?type=all on retombe sur salee
  if (!["salee", "sucree", "boisson"].includes(startType)) startType = "salee";
  switchRecette(startType);
}

function switchRecette(type) {
  // Mettre à jour les onglets
  $$(".recettes-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.type === type);
  });

  const grid = document.getElementById("recettesGrid");
  if (!grid) return;

  const entries = Object.entries(RECETTES).filter(
    ([_, r]) => r.type === type
  );

  if (entries.length === 0) {
    grid.innerHTML = `<div class="empty-state"><p>Aucune recette pour ce filtre.</p></div>`;
    return;
  }

  grid.innerHTML = entries.map(([rkey, r]) => `
    <div class="recette-card" onclick="ouvrirRecette('${rkey}')">
      <div class="recette-photo">
        ${r.image ? `<img src="${r.image}" alt="${r.nom}" loading="lazy" data-fb="assets/recettes/${rkey}.jpg" onerror="if(this.dataset.fb){this.src=this.dataset.fb; delete this.dataset.fb;}else{this.remove();}">` : ""}
        <span class="recette-emoji">${r.emoji}</span>
      </div>
      <div class="recette-body">
        <h3>${r.nom}</h3>
        <div class="recette-meta">
          <span>⏱ ${r.temps}</span>
        </div>
        <div class="recette-besoin">${r.besoin}</div>
      </div>
    </div>
  `).join("");
}

function ouvrirRecette(rkey) {
  const r = RECETTES[rkey];
  if (!r) return;
  const modal = document.getElementById("modal");
  if (!modal) return;

  document.getElementById("modalContent").innerHTML = `
    ${r.image ? `
      <div class="modal-photo">
        <img src="${r.image}" alt="${r.nom}" data-fb="assets/recettes/${rkey}.jpg" onerror="if(this.dataset.fb){this.src=this.dataset.fb; delete this.dataset.fb;}else{this.parentElement.style.display='none';}">
      </div>` : ""}

    <div class="modal-header">
      <div class="emoji">${r.emoji}</div>
      <div>
        <h2>${r.nom}</h2>
        <div style="margin-top: 0.4rem;">
          <span class="recette-besoin">${r.besoin}</span>
          <span style="margin-left: 0.6rem; color: var(--ink-mute); font-size: 0.9rem;">⏱ ${r.temps}</span>
        </div>
      </div>
    </div>

    <h3 class="recette-section">Ingrédients</h3>
    <ul class="recette-list ingredients">
      ${r.ingredients.map(i => `<li>${i}</li>`).join("")}
    </ul>

    <h3 class="recette-section">Préparation</h3>
    <ul class="recette-list steps">
      ${r.etapes.map(s => `<li>${s}</li>`).join("")}
    </ul>

    <h3 class="recette-section">Pourquoi c'est bon pour vous</h3>
    <p style="color: var(--ink); font-size: 0.95rem; line-height: 1.6;">${r.apports}</p>

    <div style="display: flex; gap: 0.7rem; margin-top: 1.5rem; flex-wrap: wrap;">
      <button class="btn btn-secondary btn-sm" onclick="fermerModal()">Fermer</button>
    </div>
  `;
  modal.classList.add("active");
}

function fermerModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.classList.remove("active");
  if (window.location.hash) history.replaceState(null, "", window.location.pathname);
}

// ===========================================================
// PAGE AGENDA : suivi des cures
// ===========================================================
function initAgenda() {
  // Préremplir le formulaire si arrivée via ?ajout=KEY
  const params = new URLSearchParams(window.location.search);
  const symptomeKey = params.get("ajout");

  // Remplir la liste déroulante des compléments
  const select = document.getElementById("cureComplement");
  if (select) {
    const options = Object.entries(COMPLEMENTS)
      .sort((a, b) => a[1].nom.localeCompare(b[1].nom, "fr"))
      .map(([k, c]) => `<option value="${k}">${c.emoji} ${c.nom}</option>`)
      .join("");
    select.innerHTML = `<option value="">— Choisir un complément —</option>${options}`;
    select.addEventListener("change", remplirInfosCure);
  }

  // Date par défaut = aujourd'hui
  const dateInput = document.getElementById("cureDateDebut");
  if (dateInput) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  // Si on arrive avec un symptôme, suggérer un complément et ouvrir le formulaire
  if (symptomeKey && SYMPTOMES[symptomeKey]) {
    const suggere = SYMPTOMES[symptomeKey].complements?.[0]?.key;
    if (suggere && select) {
      select.value = suggere;
      remplirInfosCure();
    }
    document.getElementById("formCureCard").classList.add("open");
  }

  afficherAgenda();
}

function remplirInfosCure() {
  const key = document.getElementById("cureComplement").value;
  const c = COMPLEMENTS[key];
  if (!c) return;
  const doseEl = document.getElementById("cureDose");
  const dureeEl = document.getElementById("cureDuree");
  if (doseEl && !doseEl.value) doseEl.value = c.posologie;
  if (dureeEl && !dureeEl.value) {
    // Extrait un nombre du champ "duree" (ex: "2-3 mois" → 60)
    const match = c.duree.match(/(\d+)\s*(jour|semaine|mois)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      const unit = match[2].toLowerCase();
      const facteur = unit.startsWith("mois") ? 30 : (unit.startsWith("sem") ? 7 : 1);
      dureeEl.value = n * facteur;
    } else {
      dureeEl.value = 30;
    }
  }
}

function ouvrirFormCure() {
  document.getElementById("formCureCard").classList.add("open");
  document.getElementById("cureComplement").focus();
  // Initialiser la zone horaires vide
  const horairesEl = document.getElementById("cureHoraires");
  if (horairesEl) horairesEl.innerHTML = "";
}
function fermerFormCure() {
  document.getElementById("formCureCard").classList.remove("open");
  document.getElementById("formCure").reset();
  // Réinitialiser la date d'aujourd'hui
  const dateInput = document.getElementById("cureDateDebut");
  if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
  // Vider les horaires
  const horairesEl = document.getElementById("cureHoraires");
  if (horairesEl) horairesEl.innerHTML = "";
}

function ajouterHoraireInput(valeur) {
  const cont = document.getElementById("cureHoraires");
  if (!cont) return;
  const row = document.createElement("div");
  row.className = "horaire-row";
  const def = valeur || "08:00";
  row.innerHTML = `
    <input type="time" class="horaire-input" value="${def}" required>
    <button type="button" class="btn-horaire-remove" onclick="supprimerHoraireInput(this)" aria-label="Supprimer cet horaire">×</button>
  `;
  cont.appendChild(row);
  // Focus sur le nouveau champ pour qu'on le règle tout de suite
  const inp = row.querySelector("input");
  if (inp) inp.focus();
}

function supprimerHoraireInput(btn) {
  const row = btn.closest(".horaire-row");
  if (row) row.remove();
}

function lireHorairesForm() {
  // Retourne un tableau d'horaires "HH:MM" triés, sans doublons
  const inputs = document.querySelectorAll("#cureHoraires .horaire-input");
  const set = new Set();
  inputs.forEach(i => {
    const v = (i.value || "").trim();
    if (/^\d{2}:\d{2}$/.test(v)) set.add(v);
  });
  return Array.from(set).sort();
}

function ajouterCure(e) {
  if (e) e.preventDefault();
  const key = document.getElementById("cureComplement").value;
  const dateDebut = document.getElementById("cureDateDebut").value;
  const dureeJours = parseInt(document.getElementById("cureDuree").value, 10);
  const doseTexte = document.getElementById("cureDose").value.trim();
  const notes = document.getElementById("cureNotes").value.trim();
  const horaires = lireHorairesForm();

  if (!key) { alert("Choisissez un complément."); return; }
  if (!dateDebut) { alert("Indiquez une date de début."); return; }
  if (!dureeJours || dureeJours < 1) { alert("Indiquez une durée valide (en jours)."); return; }

  const c = COMPLEMENTS[key];
  const cures = getCures();
  cures.push({
    id: Date.now().toString(36),
    key,
    nom: c.nom,
    emoji: c.emoji,
    doseTexte: doseTexte || c.posologie,
    dateDebut,
    dureeJours,
    notes,
    horaires,
    statut: "en_cours"
  });
  saveCures(cures);
  fermerFormCure();
  afficherAgenda();
  // Lance le scheduler de notifications si la cure a des horaires
  if (horaires.length > 0) demarrerScheduler();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function arreterCure(id) {
  if (!confirm("Marquer cette cure comme terminée ?")) return;
  const cures = getCures();
  const cure = cures.find(c => c.id === id);
  if (!cure) return;
  cure.statut = "terminee";
  cure.dateFin = new Date().toISOString().slice(0, 10);
  saveCures(cures);
  afficherAgenda();
}

function reprendreCure(id) {
  const cures = getCures();
  const cure = cures.find(c => c.id === id);
  if (!cure) return;
  cure.statut = "en_cours";
  delete cure.dateFin;
  saveCures(cures);
  afficherAgenda();
}

function supprimerCure(id) {
  if (!confirm("Supprimer définitivement cette cure de l'historique ?")) return;
  const cures = getCures().filter(c => c.id !== id);
  saveCures(cures);
  afficherAgenda();
}

// ===========================================================
// CALENDRIER VISUEL — style Flo
// ===========================================================
let calCurrentDate = new Date();   // Mois affiché
let calSelectedISO = new Date().toISOString().slice(0, 10);  // Jour sélectionné

function calIsoDay(date) {
  // ⚠ Important : on utilise les composantes LOCALES, pas toISOString()
  // (toISOString convertit en UTC → décalage d'un jour en France).
  const d = (date instanceof Date) ? date : new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function calCureDateRange(cure) {
  // Renvoie {debut, fin} en ISO
  const debut = cure.dateDebut;
  if (cure.statut === "terminee" && cure.dateFin) {
    return { debut, fin: cure.dateFin };
  }
  const d = new Date(cure.dateDebut);
  d.setDate(d.getDate() + (cure.dureeJours - 1));
  return { debut, fin: calIsoDay(d) };
}

function calCuresActivesLeJour(iso, cures) {
  return cures.filter(c => {
    const { debut, fin } = calCureDateRange(c);
    return iso >= debut && iso <= fin;
  });
}

function calRenderCalendrier() {
  // Version simple : on rend juste la frise des cures dans #calSimpleBody
  const body = document.getElementById("calSimpleBody");
  const titleEl = document.getElementById("calSimpleTitle");
  if (!body || !titleEl) return;

  const cures = getCures();
  const monthNames = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  const annee = calCurrentDate.getFullYear();
  const moisIdx = calCurrentDate.getMonth();
  titleEl.textContent = `${monthNames[moisIdx]} ${annee}`;

  if (cures.length === 0) {
    body.innerHTML = `
      <div class="cal-simple-empty">
        <span class="cal-simple-empty-icon">📅</span>
        <p>Aucune cure pour le moment. Ajoutez votre première cure ci-dessus, elle apparaîtra ici sur la frise.</p>
      </div>`;
    return;
  }

  // Palette (6 couleurs réutilisées en boucle)
  const palette = ["cal-c1","cal-c2","cal-c3","cal-c4","cal-c5","cal-c6"];
  const cureColor = {};
  cures.forEach((c, i) => { cureColor[c.id] = palette[i % palette.length]; });

  // Bornes du mois affiché
  const debutMois = new Date(annee, moisIdx, 1);
  const finMois = new Date(annee, moisIdx + 1, 0);
  const joursMois = finMois.getDate();

  // Aujourd'hui
  const aujourd = new Date();
  const todayInMonth = aujourd >= debutMois && aujourd <= finMois;
  const todayPct = todayInMonth ? ((aujourd.getDate() - 1 + 0.5) / joursMois) * 100 : null;
  const todayISO = calIsoDay(aujourd);

  // Tri : actives d'abord, puis terminées
  const sorted = [...cures].sort((a, b) => {
    if (a.statut !== b.statut) return a.statut === "en_cours" ? -1 : 1;
    return a.dateDebut.localeCompare(b.dateDebut);
  });

  const rows = sorted.map(c => {
    const range = calCureDateRange(c);
    const startC = new Date(range.debut);
    const endC = new Date(range.fin);
    const fini = c.statut === "terminee";

    // Intersection avec le mois affiché
    const startVis = startC > debutMois ? startC : debutMois;
    const endVis = endC < finMois ? endC : finMois;
    const visible = startVis <= endVis && startC <= finMois && endC >= debutMois;

    // Progression globale (jour X sur Y)
    const joursTotal = c.dureeJours;
    const joursFaits = Math.max(0, Math.min(joursTotal, jourEntre(c.dateDebut, todayISO) + 1));
    const progress = Math.round((joursFaits / joursTotal) * 100);

    const color = cureColor[c.id];
    const dateTexte = `${formatDateFr(range.debut).replace(/ \d{4}/, '')} → ${formatDateFr(range.fin).replace(/ \d{4}/, '')}`;

    if (!visible) {
      return `
        <div class="cal-simple-row cal-simple-row-out">
          <div class="cal-simple-label">
            <span class="cal-simple-emoji">${c.emoji}</span>
            <div class="cal-simple-info">
              <div class="cal-simple-nom">${c.nom}</div>
              <div class="cal-simple-dates">${dateTexte}</div>
            </div>
          </div>
          <div class="cal-simple-rail">
            <span class="cal-simple-out-msg">Hors de ${monthNames[moisIdx].toLowerCase()}</span>
          </div>
        </div>`;
    }

    const offset = startVis.getDate() - 1;
    const span = endVis.getDate() - startVis.getDate() + 1;
    const leftPct = (offset / joursMois) * 100;
    const widthPct = (span / joursMois) * 100;
    const tronqueGauche = startC < debutMois;
    const tronqueDroite = endC > finMois;

    return `
      <div class="cal-simple-row">
        <div class="cal-simple-label">
          <span class="cal-simple-emoji">${c.emoji}</span>
          <div class="cal-simple-info">
            <div class="cal-simple-nom">${c.nom}${fini ? ' <span class="cal-simple-tag-fini">terminée</span>' : ''}</div>
            <div class="cal-simple-dates">${dateTexte} · ${fini ? `${joursTotal} j` : `jour ${joursFaits}/${joursTotal} · ${progress}%`}</div>
          </div>
        </div>
        <div class="cal-simple-rail">
          <div class="cal-simple-bar ${color}-fill ${fini ? 'cal-track-bar-done' : ''}"
               style="left: ${leftPct}%; width: ${widthPct}%;"
               title="Du ${formatDateFr(range.debut)} au ${formatDateFr(range.fin)}">
            ${tronqueGauche ? '<span class="cal-simple-arrow-l">‹</span>' : ''}
            ${tronqueDroite ? '<span class="cal-simple-arrow-r">›</span>' : ''}
          </div>
          ${todayPct !== null ? `<div class="cal-simple-today" style="left: ${todayPct}%;"></div>` : ''}
        </div>
      </div>`;
  }).join("");

  body.innerHTML = `
    ${rows}
    <div class="cal-simple-scale">
      <span>1</span><span>5</span><span>10</span><span>15</span><span>20</span><span>25</span><span>${joursMois}</span>
    </div>
    ${todayInMonth ? `<div class="cal-simple-legend"><span class="cal-simple-today-dot"></span> Aujourd'hui</div>` : ''}
  `;
  return; // fin version simple

}

function calChangerMois(delta) {
  calCurrentDate = new Date(calCurrentDate.getFullYear(), calCurrentDate.getMonth() + delta, 1);
  calRenderCalendrier();
}

// Alias pour le nouveau calendrier simple
function calSimpleMois(delta) {
  calCurrentDate = new Date(calCurrentDate.getFullYear(), calCurrentDate.getMonth() + delta, 1);
  calRenderCalendrier();
}

function calAujourdhui() {
  calCurrentDate = new Date();
  calSelectedISO = calIsoDay(new Date());
  calRenderCalendrier();
}

function afficherAgenda() {
  // Bandeau "Vos prises du jour" en haut
  rendrePrisesDuJour();
  // Calendrier d'abord
  calRenderCalendrier();

  const cures = getCures();
  const enCours = cures.filter(c => c.statut === "en_cours");
  const terminees = cures.filter(c => c.statut === "terminee");

  // Statistique en haut
  const statEl = document.getElementById("agendaStat");
  if (statEl) {
    statEl.innerHTML = enCours.length === 0
      ? `<p>Aucune cure en cours pour le moment. Commencez en ajoutant votre première cure ci-dessous.</p>`
      : `<p><strong>${enCours.length} cure${enCours.length > 1 ? "s" : ""} en cours</strong> · ${terminees.length} terminée${terminees.length > 1 ? "s" : ""} dans l'historique.</p>`;
  }

  // Cures en cours
  const enCoursEl = document.getElementById("curesEnCours");
  if (enCoursEl) {
    if (enCours.length === 0) {
      enCoursEl.innerHTML = "";
    } else {
      enCoursEl.innerHTML = enCours
        .sort((a, b) => new Date(b.dateDebut) - new Date(a.dateDebut))
        .map(c => {
          const aujourd = new Date().toISOString().slice(0, 10);
          const joursPasses = Math.max(0, jourEntre(c.dateDebut, aujourd));
          const pourcent = Math.min(100, Math.round((joursPasses / c.dureeJours) * 100));
          const restant = c.dureeJours - joursPasses;
          const fini = restant <= 0;
          return `
            <div class="cure-card">
              <div class="cure-head">
                <div class="cure-emoji">${c.emoji}</div>
                <div class="cure-titre">
                  <h3>${c.nom}</h3>
                  <div class="cure-meta">Démarrée le ${formatDateFr(c.dateDebut)}</div>
                </div>
              </div>

              <div class="cure-progress">
                <div class="cure-progress-bar" style="width: ${pourcent}%;"></div>
              </div>
              <div class="cure-progress-text">
                ${fini
                  ? `<strong>Cure terminée ✓</strong> — ${joursPasses} jours sur ${c.dureeJours} prévus`
                  : `<strong>Jour ${joursPasses + 1}</strong> / ${c.dureeJours} · encore <strong>${restant} jour${restant > 1 ? "s" : ""}</strong>`}
              </div>

              <div class="cure-facts">
                <div><span class="lbl">Dose</span> ${c.doseTexte}</div>
                ${c.notes ? `<div><span class="lbl">Notes</span> ${c.notes}</div>` : ""}
              </div>

              <div class="cure-actions">
                <button class="btn btn-secondary btn-sm" onclick="arreterCure('${c.id}')">
                  ${fini ? "Marquer comme finie" : "J'arrête cette cure"}
                </button>
              </div>
            </div>
          `;
        }).join("");
    }
  }

  // Historique
  const histEl = document.getElementById("curesHistorique");
  const histWrap = document.getElementById("curesHistoriqueWrap");
  if (histEl && histWrap) {
    if (terminees.length === 0) {
      histWrap.style.display = "none";
    } else {
      histWrap.style.display = "";
      histEl.innerHTML = terminees
        .sort((a, b) => new Date(b.dateFin || b.dateDebut) - new Date(a.dateFin || a.dateDebut))
        .map(c => {
          const duree = c.dateFin ? jourEntre(c.dateDebut, c.dateFin) : c.dureeJours;
          return `
            <div class="cure-histo">
              <div class="cure-histo-emoji">${c.emoji}</div>
              <div class="cure-histo-info">
                <div class="cure-histo-nom">${c.nom}</div>
                <div class="cure-histo-dates">
                  Du ${formatDateFr(c.dateDebut)} au ${formatDateFr(c.dateFin)} · ${duree} jour${duree > 1 ? "s" : ""}
                </div>
              </div>
              <div class="cure-histo-actions">
                <button class="link-btn" onclick="reprendreCure('${c.id}')" title="Reprendre">↻</button>
                <button class="link-btn link-danger" onclick="supprimerCure('${c.id}')" title="Supprimer">×</button>
              </div>
            </div>
          `;
        }).join("");
    }
  }
}

// ===========================================================
// PAGE COMPLEMENTS (bibliothèque - conservée)
// ===========================================================
let compActiveCategorie = "tout";
let compSearchQ = "";

function initComplements() {
  const grid = document.getElementById("complementsGrid");
  if (!grid) return;

  // 1) Pills filtres catégories
  const filterEl = document.getElementById("categoriesFilter");
  if (filterEl && typeof CATEGORIES_COMPLEMENTS !== "undefined") {
    const total = Object.keys(COMPLEMENTS).length;
    let pills = `<button class="cat-pill active" data-cat="tout">Tout <span class="cat-pill-count">${total}</span></button>`;
    Object.entries(CATEGORIES_COMPLEMENTS).forEach(([catKey, cat]) => {
      const n = Object.values(COMPLEMENTS).filter(c => c.categorie === catKey).length;
      pills += `<button class="cat-pill" data-cat="${catKey}"><span class="cat-pill-emoji">${cat.emoji}</span>${cat.nom} <span class="cat-pill-count">${n}</span></button>`;
    });
    filterEl.innerHTML = pills;
    filterEl.addEventListener("click", e => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      $$(".cat-pill", filterEl).forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      compActiveCategorie = btn.dataset.cat;
      renderComplementsGrid();
    });
  }

  // 2) Recherche texte
  const search = document.getElementById("searchInput");
  if (search) {
    search.addEventListener("input", () => {
      compSearchQ = search.value.trim().toLowerCase();
      renderComplementsGrid();
    });
  }

  // 3) Première render
  renderComplementsGrid();

  // 4) Click sur une carte
  grid.addEventListener("click", e => {
    const card = e.target.closest(".complement-card");
    if (!card) return;
    ouvrirDetailComplement(card.dataset.key);
  });

  // 5) Ouverture directe via #ancre
  if (window.location.hash) {
    const key = window.location.hash.slice(1);
    if (COMPLEMENTS[key]) setTimeout(() => ouvrirDetailComplement(key), 100);
  }
}

function renderComplementsGrid() {
  const grid = document.getElementById("complementsGrid");
  const countEl = document.getElementById("complementsCount");
  if (!grid) return;

  // Sélection en cours
  const all = Object.entries(COMPLEMENTS).filter(([key, c]) => {
    const catOk = compActiveCategorie === "tout" || c.categorie === compActiveCategorie;
    if (!catOk) return false;
    if (!compSearchQ) return true;
    const hay = `${c.nom} ${c.famille} ${c.souventUtilise || ""} ${c.description || ""}`.toLowerCase();
    return hay.includes(compSearchQ);
  });

  if (countEl) {
    countEl.textContent = all.length === 0
      ? "Aucun complément ne correspond à votre recherche."
      : `${all.length} complément${all.length > 1 ? "s" : ""}`;
  }

  if (all.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><div class="big-emoji">🔍</div><h3>Rien trouvé</h3><p>Essayez un autre mot ou changez de catégorie.</p></div>`;
    return;
  }

  // Si « Tout » → regrouper par catégorie. Sinon → grille plate.
  if (compActiveCategorie === "tout" && !compSearchQ && typeof CATEGORIES_COMPLEMENTS !== "undefined") {
    let html = "";
    Object.entries(CATEGORIES_COMPLEMENTS).forEach(([catKey, cat]) => {
      const list = all.filter(([_, c]) => c.categorie === catKey);
      if (list.length === 0) return;
      html += `<div class="cat-section">
        <div class="cat-section-head">
          <span class="cat-section-emoji">${cat.emoji}</span>
          <div>
            <h2 class="cat-section-title">${cat.nom}</h2>
            <p class="cat-section-desc">${cat.description}</p>
          </div>
          <span class="cat-section-count">${list.length}</span>
        </div>
        <div class="complements-grid-inner">${list.map(([k, c]) => complementCardHTML(k, c)).join("")}</div>
      </div>`;
    });
    grid.innerHTML = html;
    grid.classList.add("by-category");
  } else {
    grid.innerHTML = `<div class="complements-grid-inner">${all.map(([k, c]) => complementCardHTML(k, c)).join("")}</div>`;
    grid.classList.add("by-category");
  }
}

function complementCardHTML(key, c) {
  const isLite = !c.posologie;
  const tag = isLite ? '<span class="lite-tag">Aperçu</span>' : "";
  const souvent = c.souventUtilise ? `<div class="souvent-utilise">${c.souventUtilise}</div>` : "";
  return `
    <div class="complement-card${isLite ? " lite" : ""}" data-key="${key}">
      <div class="emoji">${c.emoji}</div>
      <h3>${c.nom}${tag}</h3>
      <div class="famille">${c.famille}</div>
      ${souvent}
      <div class="desc">${c.description || ""}</div>
    </div>
  `;
}

function ouvrirDetailComplement(key) {
  const c = COMPLEMENTS[key];
  if (!c) return;
  const modal = document.getElementById("modal");

  // Catégorie (si présente)
  const cat = (typeof CATEGORIES_COMPLEMENTS !== "undefined" && c.categorie)
    ? CATEGORIES_COMPLEMENTS[c.categorie] : null;
  const catLine = cat ? `<div class="modal-categorie"><span>${cat.emoji}</span> ${cat.nom}</div>` : "";
  const souventBloc = c.souventUtilise
    ? `<div class="modal-souvent"><span class="label">Souvent utilisé pour</span><div>${c.souventUtilise}</div></div>`
    : "";

  // Si fiche LITE (pas de posologie détaillée) → afficher juste un message + lien
  const isLite = !c.posologie;
  let detailBloc;
  if (isLite) {
    detailBloc = `
      <div class="lite-notice">
        <span class="lite-notice-ico">📖</span>
        <div>
          <strong>Fiche aperçu</strong><br>
          La fiche détaillée (doses précises, formes, durée, précautions) sera disponible prochainement.
          En attendant, parlez-en à votre médecin, pharmacien ou diététicien avant toute supplémentation.
        </div>
      </div>
    `;
  } else {
    detailBloc = `
      <div class="comp-facts">
        <div class="comp-fact"><div class="label">Posologie</div><div class="value">${c.posologie}</div></div>
        <div class="comp-fact"><div class="label">Moment</div><div class="value">${c.moment}</div></div>
        <div class="comp-fact"><div class="label">Durée</div><div class="value">${c.duree}</div></div>
        <div class="comp-fact"><div class="label">Forme conseillée</div><div class="value">${c.formes}</div></div>
      </div>

      <details class="precautions" open style="margin-top: 1.2rem;">
        <summary>Précautions et interactions</summary>
        <p><strong>Interactions :</strong> ${c.interactions}</p>
        <p style="margin-top: 0.4rem;"><strong>Contre-indications :</strong> ${c.contreIndications}</p>
      </details>
    `;
  }

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-header">
      <div class="emoji">${c.emoji}</div>
      <div>
        <h2>${c.nom}</h2>
        <div style="color: var(--terra-500); text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.85rem; font-weight: 600;">${c.famille}</div>
        ${catLine}
      </div>
    </div>
    ${souventBloc}
    <p style="color: var(--ink); margin-bottom: 1rem;">${c.description || ""}</p>
    ${detailBloc}
    <div style="margin-top: 1.5rem;">
      <button class="btn btn-secondary btn-sm" onclick="fermerModal()">Fermer</button>
    </div>
  `;
  modal.classList.add("active");
}

// ===========================================================
// PAGE BILAN : quiz personnalisé en 6 questions
// ===========================================================

// Questions du bilan
const BILAN_QUESTIONS = [
  {
    id: "sexe",
    titre: "Vous êtes...",
    sousTitre: "Pour adapter les recommandations à votre profil.",
    type: "single",
    options: [
      { v: "femme", label: "Une femme", emoji: "👩" },
      { v: "homme", label: "Un homme", emoji: "👨" },
      { v: "autre", label: "Préfère ne pas préciser", emoji: "🌿" }
    ]
  },
  {
    id: "age",
    titre: "Votre tranche d'âge ?",
    sousTitre: "Les besoins évoluent au fil des décennies.",
    type: "single",
    options: [
      { v: "18-29", label: "18 – 29 ans" },
      { v: "30-44", label: "30 – 44 ans" },
      { v: "45-59", label: "45 – 59 ans" },
      { v: "60+",   label: "60 ans et plus" }
    ]
  },
  {
    id: "principal",
    titre: "Quel est votre ressenti principal ?",
    sousTitre: "Un seul choix : ce qui vous gêne le plus en ce moment.",
    type: "single",
    optionsFromSymptomes: true
  },
  {
    id: "secondaires",
    titre: "D'autres ressentis ?",
    sousTitre: "Optionnel — vous pouvez cocher plusieurs réponses (ou aucune).",
    type: "multi",
    optionsFromSymptomes: true,
    excludeFrom: "principal",
    skippable: true
  },
  {
    id: "alimentation",
    titre: "Votre alimentation est plutôt...",
    sousTitre: "Cela influence les apports possibles (B12, fer, oméga 3...).",
    type: "single",
    options: [
      { v: "omni",       label: "Omnivore",          desc: "Je mange de tout" },
      { v: "pesco",      label: "Pesco-végétarienne", desc: "Poisson mais pas de viande" },
      { v: "vege",       label: "Végétarienne",      desc: "Pas de viande ni poisson" },
      { v: "vegan",      label: "Végane",            desc: "Aucun produit animal" }
    ]
  },
  {
    id: "contexte",
    titre: "Votre contexte de vie en ce moment ?",
    sousTitre: "Cochez tout ce qui s'applique (ou rien).",
    type: "multi",
    skippable: true,
    options: [
      { v: "stress",    label: "Période de stress importante", emoji: "💢" },
      { v: "grossesse", label: "Grossesse en cours",            emoji: "🤰" },
      { v: "allaitement", label: "Allaitement",                 emoji: "🍼" },
      { v: "menopause", label: "Ménopause / périménopause",     emoji: "🌸" },
      { v: "antibio",   label: "Récemment sous antibiotiques",  emoji: "💊" },
      { v: "sport",     label: "Sport régulier (3+ /semaine)",  emoji: "🏃‍♀️" },
      { v: "hiver",     label: "On est en automne ou hiver",    emoji: "❄️" }
    ]
  }
];

// État du bilan
let bilanState = {
  current: 0,
  answers: {}
};

function initBilan() {
  if (!document.getElementById("bilanQuiz")) return;
  // Vérifie qu'il y a un bilan déjà fait dans l'URL
  if (window.location.hash === "#resultat") {
    const saved = sessionStorage.getItem("dosemoi.bilan");
    if (saved) {
      bilanState.answers = JSON.parse(saved);
      afficherResultatBilan();
      return;
    }
  }
}

function demarrerBilan() {
  bilanState = { current: 0, answers: {} };
  document.getElementById("bilanIntro").style.display = "none";
  document.getElementById("bilanQuiz").style.display = "block";
  document.getElementById("bilanResult").style.display = "none";
  renderBilanStep();
}

function renderBilanStep() {
  const idx = bilanState.current;
  const q = BILAN_QUESTIONS[idx];
  const step = document.getElementById("bilanStep");

  // Construit les options
  let options = q.options;
  if (q.optionsFromSymptomes) {
    const exclude = q.excludeFrom ? bilanState.answers[q.excludeFrom] : null;
    options = Object.entries(SYMPTOMES)
      .filter(([k]) => k !== exclude)
      .map(([k, s]) => ({
        v: k,
        label: s.nom,
        icon: (typeof SYMPT_ICONS !== "undefined" && SYMPT_ICONS[k]) ? SYMPT_ICONS[k] : null,
        emoji: s.emoji
      }));
  }

  // Récupère réponse déjà donnée
  const existing = bilanState.answers[q.id];
  const isChecked = (v) => {
    if (q.type === "single") return existing === v;
    return Array.isArray(existing) && existing.includes(v);
  };

  // Détermine layout : grid icône (symptômes) ou liste
  const isIconGrid = q.optionsFromSymptomes;

  step.innerHTML = `
    <div class="bilan-question">
      <h2>${q.titre}</h2>
      <p class="bilan-soustitre">${q.sousTitre}</p>

      <div class="${isIconGrid ? 'bilan-options-grid' : 'bilan-options-list'}">
        ${options.map(opt => `
          <button type="button"
                  class="bilan-option ${isChecked(opt.v) ? 'selected' : ''}"
                  data-v="${opt.v}"
                  onclick="selectionnerOption('${q.id}', '${opt.v}', '${q.type}')">
            ${opt.icon ? `<span class="bilan-option-icon">${opt.icon}</span>` : (opt.emoji ? `<span class="bilan-option-emoji">${opt.emoji}</span>` : '')}
            <div class="bilan-option-text">
              <span class="bilan-option-label">${opt.label}</span>
              ${opt.desc ? `<span class="bilan-option-desc">${opt.desc}</span>` : ''}
            </div>
            ${q.type === 'multi' ? `<span class="bilan-option-check">${isChecked(opt.v) ? '✓' : ''}</span>` : ''}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  // Bouton suivant : Skip / Suivant / Voir mes recommandations
  const btnNext = document.getElementById("btnNext");
  const btnPrev = document.getElementById("btnPrev");
  const isLast = idx === BILAN_QUESTIONS.length - 1;
  const hasAnswer = q.type === 'single' ? !!existing : (Array.isArray(existing) && existing.length > 0);

  btnPrev.style.visibility = idx === 0 ? "hidden" : "visible";

  if (isLast) {
    btnNext.textContent = q.skippable && !hasAnswer ? "Voir mes recommandations →" : "Voir mes recommandations ✨";
  } else if (q.skippable && !hasAnswer) {
    btnNext.textContent = "Passer cette question";
  } else {
    btnNext.textContent = "Suivant ›";
  }

  // Mise à jour barre de progression
  const pct = ((idx + 1) / BILAN_QUESTIONS.length) * 100;
  document.getElementById("progressBar").style.width = pct + "%";
  document.getElementById("qNum").textContent = idx + 1;
}

function selectionnerOption(qid, value, type) {
  if (type === "single") {
    bilanState.answers[qid] = value;
  } else {
    const arr = bilanState.answers[qid] || [];
    const i = arr.indexOf(value);
    if (i >= 0) arr.splice(i, 1);
    else arr.push(value);
    bilanState.answers[qid] = arr;
  }
  renderBilanStep();

  // Avance auto si single
  if (type === "single") {
    setTimeout(() => bilanNext(), 220);
  }
}

function bilanNext() {
  const q = BILAN_QUESTIONS[bilanState.current];
  const ans = bilanState.answers[q.id];
  const hasAnswer = q.type === 'single' ? !!ans : (Array.isArray(ans) && ans.length > 0);

  if (!q.skippable && !hasAnswer) {
    // Petite secousse pour signaler
    document.getElementById("bilanStep").classList.add("shake");
    setTimeout(() => document.getElementById("bilanStep").classList.remove("shake"), 400);
    return;
  }
  if (bilanState.current < BILAN_QUESTIONS.length - 1) {
    bilanState.current++;
    renderBilanStep();
  } else {
    afficherResultatBilan();
  }
}

function bilanPrev() {
  if (bilanState.current > 0) {
    bilanState.current--;
    renderBilanStep();
  }
}

// ===========================================================
// SCORING — calcule un score pour chaque complément
// ===========================================================
function calculerRecommandations(answers) {
  const scores = {};
  const raisons = {}; // raisons[key] = ["Fatigue", "Stress", ...]

  const addScore = (key, pts, raison) => {
    scores[key] = (scores[key] || 0) + pts;
    if (raison && !raisons[key]) raisons[key] = [];
    if (raison) raisons[key].push(raison);
  };

  // 1) Ressenti principal — poids 3
  if (answers.principal && SYMPTOMES[answers.principal]) {
    const s = SYMPTOMES[answers.principal];
    s.complements.forEach(c => addScore(c.key, 3, s.nom));
  }

  // 2) Ressentis secondaires — poids 2
  if (Array.isArray(answers.secondaires)) {
    answers.secondaires.forEach(k => {
      if (SYMPTOMES[k]) {
        SYMPTOMES[k].complements.forEach(c => addScore(c.key, 2, SYMPTOMES[k].nom));
      }
    });
  }

  // 3) Profil — femme menstruée 18-44 : boost fer
  if (answers.sexe === "femme" && (answers.age === "18-29" || answers.age === "30-44")) {
    addScore("fer", 2, "Femme menstruée");
  }

  // 4) 45-59 : ménopause-bonus (déjà couvert dans contexte)
  if (answers.age === "60+") {
    addScore("vitamineD3", 2, "60 ans et plus");
    addScore("vitamineB12", 2, "60 ans et plus");
    addScore("calcium", 1, "60 ans et plus");
    addScore("omega3", 1, "60 ans et plus");
  }

  // 5) Alimentation
  if (answers.alimentation === "vege" || answers.alimentation === "vegan") {
    addScore("vitamineB12", 3, "Alimentation végé/végane");
    addScore("fer", 1, "Alimentation végé/végane");
    addScore("zinc", 1, "Alimentation végé/végane");
    if (answers.alimentation === "vegan") {
      addScore("omega3", 2, "Alimentation végane (oméga 3 algue)");
      addScore("vitamineD3", 1, "Alimentation végane");
    }
  }
  if (answers.alimentation === "pesco" || answers.alimentation === "vege" || answers.alimentation === "vegan") {
    // moins de fer héminique
    if (!scores["fer"]) addScore("fer", 1, "Apport en fer héminique réduit");
  }

  // 6) Contexte
  if (Array.isArray(answers.contexte)) {
    if (answers.contexte.includes("stress")) {
      addScore("magnesium", 3, "Période de stress");
      addScore("ashwagandha", 2, "Période de stress");
      addScore("vitamineB6", 1, "Période de stress");
    }
    if (answers.contexte.includes("grossesse")) {
      addScore("vitamineB9", 3, "Grossesse");
      addScore("fer", 2, "Grossesse");
      addScore("omega3", 2, "Grossesse");
      addScore("vitamineD3", 1, "Grossesse");
    }
    if (answers.contexte.includes("allaitement")) {
      addScore("vitamineB9", 1, "Allaitement");
      addScore("omega3", 2, "Allaitement");
      addScore("vitamineD3", 2, "Allaitement");
      addScore("calcium", 1, "Allaitement");
    }
    if (answers.contexte.includes("menopause")) {
      addScore("calcium", 2, "Ménopause");
      addScore("vitamineD3", 2, "Ménopause");
      addScore("magnesium", 1, "Ménopause");
      addScore("omega3", 1, "Ménopause");
    }
    if (answers.contexte.includes("antibio")) {
      addScore("probiotiques", 3, "Post-antibiotiques");
      addScore("saccharomycesBoulardii", 3, "Post-antibiotiques");
      addScore("glutamine", 1, "Post-antibiotiques");
    }
    if (answers.contexte.includes("sport")) {
      addScore("magnesium", 2, "Sport régulier");
      addScore("electrolytes", 1, "Sport régulier");
      addScore("bcaa", 1, "Sport régulier");
    }
    if (answers.contexte.includes("hiver")) {
      addScore("vitamineD3", 3, "Automne / hiver");
      addScore("vitamineC", 2, "Automne / hiver");
      addScore("zinc", 1, "Automne / hiver");
    }
  }

  // Trie par score
  const sorted = Object.entries(scores)
    .filter(([k]) => COMPLEMENTS[k])
    .sort((a, b) => b[1] - a[1]);

  // Garde top 5
  return sorted.slice(0, 5).map(([key, score]) => ({
    key,
    score,
    raisons: [...new Set(raisons[key] || [])]
  }));
}

function afficherResultatBilan() {
  // Cache quiz et intro
  document.getElementById("bilanIntro").style.display = "none";
  document.getElementById("bilanQuiz").style.display = "none";
  const result = document.getElementById("bilanResult");
  result.style.display = "block";

  // Sauvegarde la session
  sessionStorage.setItem("dosemoi.bilan", JSON.stringify(bilanState.answers));

  // Calcul
  const recos = calculerRecommandations(bilanState.answers);

  // Construit le résumé du profil
  const a = bilanState.answers;
  const profilTags = [];
  if (a.sexe === "femme") profilTags.push("Femme");
  else if (a.sexe === "homme") profilTags.push("Homme");
  if (a.age) profilTags.push(a.age + " ans");
  if (a.principal && SYMPTOMES[a.principal]) profilTags.push(SYMPTOMES[a.principal].nom);
  if (Array.isArray(a.secondaires)) a.secondaires.forEach(k => { if (SYMPTOMES[k]) profilTags.push(SYMPTOMES[k].nom); });
  const alimentationLabels = { omni: "Omnivore", pesco: "Pesco-végétarienne", vege: "Végétarienne", vegan: "Végane" };
  if (a.alimentation && alimentationLabels[a.alimentation]) profilTags.push(alimentationLabels[a.alimentation]);
  const contexteLabels = {
    stress: "Stress", grossesse: "Grossesse", allaitement: "Allaitement",
    menopause: "Ménopause", antibio: "Post-antibiotiques", sport: "Sport régulier", hiver: "Hiver"
  };
  if (Array.isArray(a.contexte)) a.contexte.forEach(c => { if (contexteLabels[c]) profilTags.push(contexteLabels[c]); });

  // HTML des recommandations
  let recosHTML;
  if (recos.length === 0) {
    recosHTML = `<div class="empty-state"><div class="big-emoji">🌿</div><h3>Pas de recommandation forte</h3><p>Sur la base de vos réponses, nous n'avons pas identifié de besoin évident en complément. C'est bon signe ! Concentrez-vous sur l'assiette et le sommeil.</p></div>`;
  } else {
    recosHTML = recos.map((r, i) => {
      const c = COMPLEMENTS[r.key];
      const cat = (typeof CATEGORIES_COMPLEMENTS !== "undefined" && c.categorie) ? CATEGORIES_COMPLEMENTS[c.categorie] : null;
      const isLite = !c.posologie;
      const niveau = i === 0 ? "Priorité 1 — le plus pertinent"
                  : i === 1 ? "Priorité 2"
                  : i === 2 ? "Priorité 3"
                  : "À envisager aussi";
      const niveauClass = i === 0 ? "reco-niveau-1" : i <= 2 ? "reco-niveau-2" : "reco-niveau-3";
      return `
        <article class="reco-card ${niveauClass}">
          <div class="reco-rank">${i + 1}</div>
          <div class="reco-body">
            <div class="reco-niveau">${niveau}</div>
            <div class="reco-head">
              <div class="reco-emoji">${c.emoji}</div>
              <div>
                <h3>${c.nom}</h3>
                <div class="reco-famille">${c.famille}${cat ? ` · ${cat.nom}` : ''}</div>
              </div>
            </div>
            ${r.raisons.length ? `<div class="reco-pourquoi"><strong>Pourquoi pour vous :</strong> ${r.raisons.join(", ")}</div>` : ''}
            <p class="reco-desc">${c.description || ''}</p>
            ${!isLite ? `
              <div class="reco-facts">
                <div class="reco-fact"><span class="label">Dose courante</span><span class="value">${c.posologie}</span></div>
                <div class="reco-fact"><span class="label">Moment</span><span class="value">${c.moment}</span></div>
                <div class="reco-fact"><span class="label">Durée</span><span class="value">${c.duree}</span></div>
              </div>
            ` : `
              <div class="reco-lite-notice">Fiche détaillée bientôt disponible — demandez l'avis d'un professionnel de santé.</div>
            `}
            <a href="complements.html#${r.key}" class="btn btn-secondary btn-sm">Voir la fiche complète →</a>
          </div>
        </article>
      `;
    }).join("");
  }

  result.innerHTML = `
    <div class="bilan-result-header">
      <span class="eyebrow">Votre bilan</span>
      <h1>Voici ce qui pourrait<br/>vous être utile.</h1>
      <p class="lead">Recommandations classées par pertinence selon vos réponses.</p>

      <div class="bilan-profil-resume">
        ${profilTags.map(t => `<span class="bilan-profil-chip">${t}</span>`).join("")}
      </div>
    </div>

    <div class="recos-liste">
      ${recosHTML}
    </div>

    <div class="bilan-cta-bas">
      <h3>Avant de vous complémenter</h3>
      <ul class="bilan-conseils">
        <li>📅 <strong>Démarrez avec UN complément à la fois</strong> pour repérer ce qui fonctionne.</li>
        <li>🩺 <strong>Faites un bilan sanguin</strong> si vous suspectez une carence (fer, vitamine D, B12).</li>
        <li>🥗 <strong>L'assiette d'abord</strong> : les recettes DoseMoi couvrent beaucoup de besoins.</li>
        <li>👶 <strong>Grossesse, allaitement, traitement médical</strong> : avis médical obligatoire.</li>
      </ul>

      <div class="bilan-cta-actions">
        <button class="btn btn-primary" onclick="demarrerBilan()">↻ Refaire le bilan</button>
        <a href="agenda.html" class="btn btn-secondary">→ Programmer une cure</a>
        <a href="recettes.html" class="btn btn-ghost">→ Voir les recettes adaptées</a>
      </div>
    </div>

    <div class="disclaimer" style="margin-top: 2rem;">
      <span class="icon">ℹ️</span>
      <div>
        Ces recommandations sont fournies à titre informatif et ne remplacent en aucun cas l'avis d'un médecin,
        pharmacien ou diététicien. En cas de traitement, de pathologie chronique, de grossesse ou d'allaitement,
        consultez un professionnel de santé avant toute supplémentation.
      </div>
    </div>
  `;

  // Scroll en haut
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===========================================================
// PAGE JOURNAL : ressentis quotidiens + graphique 30 jours
// ===========================================================

const LS_KEY_JOURNAL = "dosemoi.journal";

function getJournal() {
  try { return JSON.parse(localStorage.getItem(LS_KEY_JOURNAL)) || {}; }
  catch { return {}; }
}
function saveJournal(obj) {
  localStorage.setItem(LS_KEY_JOURNAL, JSON.stringify(obj));
}
function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function dateKeyToDate(k) {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function formatDateLong(date) {
  return date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function formatDateShort(date) {
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

// Ressenti par défaut (un peu sous la médiane pour inciter à bouger le curseur)
const JOURNAL_DEFAULTS = { energie: 5, sommeil: 5, digestion: 5, humeur: 5 };

// État local de la saisie
let journalSaisieEnCours = {};

function initJournal() {
  if (!document.getElementById("journalSliders")) return;

  const today = todayKey();
  const journal = getJournal();
  const dejaSaisiAujourdHui = !!journal[today];

  // Date titre
  document.getElementById("journalDateTitre").textContent = formatDateLong(new Date());

  // Streak
  document.getElementById("journalStreak").innerHTML = computeStreakHTML(journal);

  // Sliders : charger valeurs existantes du jour ou défaut
  const startVals = dejaSaisiAujourdHui
    ? journal[today]
    : { ...JOURNAL_DEFAULTS };
  journalSaisieEnCours = { ...startVals };

  // Note
  if (dejaSaisiAujourdHui && journal[today].note) {
    document.getElementById("journalNote").value = journal[today].note;
  }

  // Rendre sliders
  renderJournalSliders();

  // Message si déjà saisi
  if (dejaSaisiAujourdHui) {
    document.getElementById("journalSaveMsg").innerHTML =
      `<span style="color: var(--sage-600);">Vous avez déjà noté votre journée. Modifiez et ré-enregistrez si besoin.</span>`;
  }

  // Toggles + graphique
  renderJournalChart();

  // Stats
  renderJournalStats();

  // Historique
  renderJournalHistorique();
}

function renderJournalSliders() {
  const cont = document.getElementById("journalSliders");
  cont.innerHTML = JOURNAL_AXES.map(ax => {
    const v = journalSaisieEnCours[ax.key] ?? 5;
    return `
      <div class="journal-slider" style="--journal-color: ${ax.color}; --journal-bg-soft: ${ax.bgSoft};">
        <div class="journal-slider-head">
          <div class="journal-slider-title">
            <span class="axis-emoji">${ax.emoji}</span>
            <span>${ax.nom}</span>
          </div>
          <span class="journal-slider-value" id="val-${ax.key}">${v}</span>
        </div>
        <div class="journal-slider-question">${ax.question}</div>
        <input type="range" min="1" max="10" step="1" value="${v}"
               class="journal-slider-range"
               oninput="updateJournalSlider('${ax.key}', this.value)"
               aria-label="${ax.nom}">
        <div class="journal-slider-labels">
          <span>1 · ${ax.low}</span>
          <span>${ax.high} · 10</span>
        </div>
      </div>
    `;
  }).join("");
}

function updateJournalSlider(key, value) {
  journalSaisieEnCours[key] = parseInt(value, 10);
  document.getElementById(`val-${key}`).textContent = value;
}

function enregistrerJournalDuJour() {
  const today = todayKey();
  const journal = getJournal();
  const note = document.getElementById("journalNote").value.trim();
  journal[today] = {
    ...journalSaisieEnCours,
    note: note || undefined,
    updatedAt: new Date().toISOString()
  };
  saveJournal(journal);

  const msg = document.getElementById("journalSaveMsg");
  msg.className = "journal-save-msg success";
  msg.textContent = "✓ Ressentis enregistrés. Bonne journée !";
  setTimeout(() => { msg.textContent = ""; msg.className = "journal-save-msg"; }, 4000);

  // Re-render le reste pour refléter la nouvelle saisie
  document.getElementById("journalStreak").innerHTML = computeStreakHTML(journal);
  renderJournalChart();
  renderJournalStats();
  renderJournalHistorique();
}

function reinitialiserSaisieJournal() {
  journalSaisieEnCours = { ...JOURNAL_DEFAULTS };
  document.getElementById("journalNote").value = "";
  renderJournalSliders();
}

// ============================ STREAK ============================

function computeStreakHTML(journal) {
  // Streak = nombre de jours consécutifs avec entrée, en finissant aujourd'hui ou hier
  const dates = Object.keys(journal).sort();
  if (!dates.length) {
    return `<span class="journal-streak empty">📓 Premier ressenti à noter</span>`;
  }
  // Compter en remontant depuis aujourd'hui
  const today = new Date(); today.setHours(0,0,0,0);
  let streak = 0;
  let cursor = new Date(today);
  // On accepte de démarrer aujourd'hui OU hier (pas raté la veille)
  let started = false;
  for (let i = 0; i < 366; i++) {
    const k = `${cursor.getFullYear()}-${String(cursor.getMonth()+1).padStart(2,"0")}-${String(cursor.getDate()).padStart(2,"0")}`;
    if (journal[k]) {
      streak++;
      started = true;
    } else {
      if (started) break;
      // Si pas démarré et c'est aujourd'hui, on regarde hier (tolérance d'un jour)
      if (i > 0) break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  if (streak === 0) {
    return `<span class="journal-streak empty">📓 Reprenez aujourd'hui</span>`;
  }
  if (streak === 1) {
    return `<span class="journal-streak">🌱 1 jour de suivi</span>`;
  }
  if (streak < 7) {
    return `<span class="journal-streak">🌿 ${streak} jours de suivi</span>`;
  }
  if (streak < 30) {
    return `<span class="journal-streak">🔥 ${streak} jours d'affilée</span>`;
  }
  return `<span class="journal-streak">⭐ ${streak} jours — bravo !</span>`;
}

// ============================ CHART ============================

// Quels axes sont affichés actuellement (toggle)
let chartVisibleAxes = new Set(JOURNAL_AXES.map(a => a.key));

// Période affichée par le graphique : 7, 14 ou 30 jours.
// Persistée dans localStorage. Défaut intelligent : on choisit la plus petite
// période qui contient toutes les données (ou 7 si l'utilisatrice débute).
const LS_KEY_CHART_PERIOD = "dosemoi.journal.period";
function getChartPeriod() {
  const saved = localStorage.getItem(LS_KEY_CHART_PERIOD);
  if (saved && ["7", "14", "30"].includes(saved)) return parseInt(saved, 10);
  // Pas de préf : on regarde combien de jours différents existent
  const journal = getJournal();
  const nb = Object.keys(journal).length;
  if (nb <= 7) return 7;
  if (nb <= 14) return 14;
  return 30;
}
function setChartPeriod(n) {
  localStorage.setItem(LS_KEY_CHART_PERIOD, String(n));
  renderJournalChart();
}

function renderJournalChart() {
  const cont = document.getElementById("journalChart");
  const togglesCont = document.getElementById("journalAxesToggles");

  const periode = getChartPeriod();

  // Toggles axes + sélecteur de période
  const periodPicker = `
    <div class="chart-period-picker" role="tablist" aria-label="Période">
      <button type="button" role="tab" aria-selected="${periode === 7}" class="chart-period-btn ${periode === 7 ? "active" : ""}" onclick="setChartPeriod(7)">7 j</button>
      <button type="button" role="tab" aria-selected="${periode === 14}" class="chart-period-btn ${periode === 14 ? "active" : ""}" onclick="setChartPeriod(14)">14 j</button>
      <button type="button" role="tab" aria-selected="${periode === 30}" class="chart-period-btn ${periode === 30 ? "active" : ""}" onclick="setChartPeriod(30)">30 j</button>
    </div>
  `;

  const axesToggles = JOURNAL_AXES.map(ax => {
    const on = chartVisibleAxes.has(ax.key);
    return `
      <button type="button"
              class="journal-axis-toggle ${on ? "" : "off"}"
              style="border-color: ${ax.color}; color: ${on ? ax.color : 'var(--ink-mute)'};"
              onclick="toggleAxis('${ax.key}')">
        <span class="axis-dot" style="background: ${ax.color};"></span>
        ${ax.nom}
      </button>
    `;
  }).join("");

  togglesCont.innerHTML = periodPicker + `<div class="chart-axes-row">${axesToggles}</div>`;

  // Met à jour le titre dynamique
  const titreEl = document.getElementById("journalChartTitle");
  if (titreEl) titreEl.textContent = `Mes ${periode} derniers jours`;

  // Données sur la période choisie
  const journal = getJournal();
  const today = new Date(); today.setHours(0,0,0,0);
  const N = periode;
  const days = [];
  for (let i = N - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    days.push({ date: d, key: k, entry: journal[k] || null });
  }

  const nbEntries = days.filter(d => d.entry).length;

  if (nbEntries === 0) {
    cont.innerHTML = `
      <div class="chart-empty">
        <div class="chart-empty-ico">📈</div>
        <strong>Votre courbe s'affichera ici</strong>
        <p style="margin-top: 0.4rem; max-width: 320px;">Notez vos ressentis quelques jours d'affilée pour voir apparaître votre tendance et l'effet de vos cures.</p>
      </div>
    `;
    return;
  }

  // Tailles : un peu plus haut pour des barres bien lisibles
  const W = 720;
  const H = 260;
  const padL = 34, padR = 18, padT = 26, padB = 36;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const baseY = padT + innerH;

  function yPos(v) { return padT + innerH - ((v - 1) / 9) * innerH; }

  // Gridlines horizontales (niveaux 1, 5, 10) + labels
  const gridLevels = [1, 5, 10];
  const gridLinesSvg = gridLevels.map(lv => {
    const y = yPos(lv);
    return `
      <line class="chart-gridline" x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"/>
      <text class="chart-axis-label" x="${padL - 8}" y="${y + 3}" text-anchor="end">${lv}</text>
    `;
  }).join("");

  // ===== BARRES GROUPÉES (façon bougies) =====
  // Chaque jour = un "groupe" qui contient jusqu'à 4 barres côte à côte
  const visibleAxes = JOURNAL_AXES.filter(ax => chartVisibleAxes.has(ax.key));
  const nVis = Math.max(1, visibleAxes.length);
  const groupW = innerW / N;
  // Largeur d'une barre : se partage 72% de la largeur du groupe entre les axes visibles
  const barW = Math.max(2.4, Math.min(22, (groupW * 0.72) / nVis));
  const barGap = Math.max(0.6, barW * 0.14);
  const totalBarSetW = nVis * barW + (nVis - 1) * barGap;

  function groupCenterX(i) { return padL + (i + 0.5) * groupW; }
  function barX(i, axIdx) {
    return groupCenterX(i) - totalBarSetW / 2 + axIdx * (barW + barGap);
  }

  // X labels : pour 7j on affiche chaque jour, pour 14j 5 labels, pour 30j 4 labels
  let labelIdx;
  if (N <= 7) labelIdx = days.map((_, i) => i);
  else if (N <= 14) labelIdx = [0, Math.floor(N/4), Math.floor(N/2), Math.floor(3*N/4), N - 1];
  else labelIdx = [0, Math.floor(N/3), Math.floor(2*N/3), N - 1];

  const xLabelsSvg = labelIdx.map(i => {
    const d = days[i].date;
    let lab;
    if (N <= 7) {
      const wd = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"][d.getDay()];
      lab = `${wd} ${d.getDate()}`;
    } else {
      lab = d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    }
    return `<text class="chart-axis-label" x="${groupCenterX(i)}" y="${H - 12}" text-anchor="middle">${lab}</text>`;
  }).join("");

  // Pour chaque jour avec data : tracer les barres des axes visibles
  // Chaque barre = un path avec coins arrondis uniquement en haut (effet bougie)
  const rxTop = Math.min(barW / 2, 3.5);
  const barsSvg = days.map((d, i) => {
    if (!d.entry) return "";
    return visibleAxes.map((ax, axIdx) => {
      const v = d.entry[ax.key];
      if (v == null) return "";
      const x = barX(i, axIdx);
      const y = yPos(v);
      const h = baseY - y;
      // Path : top-left arrondi, top-right arrondi, base droite
      const x0 = x.toFixed(2);
      const x1 = (x + barW).toFixed(2);
      const y0 = y.toFixed(2);
      const y0r = (y + rxTop).toFixed(2);
      const xL = (x + rxTop).toFixed(2);
      const xR = (x + barW - rxTop).toFixed(2);
      const baseYs = baseY.toFixed(2);
      const dPath = `M ${x0} ${y0r} Q ${x0} ${y0} ${xL} ${y0} L ${xR} ${y0} Q ${x1} ${y0} ${x1} ${y0r} L ${x1} ${baseYs} L ${x0} ${baseYs} Z`;
      // Petit halo derrière la barre pour la faire ressortir
      const haloW = barW + 2;
      const haloX = (x - 1).toFixed(2);
      return `
        <rect class="chart-bar-halo" x="${haloX}" y="${y0}" width="${haloW.toFixed(2)}" height="${h.toFixed(2)}" rx="${(rxTop+1).toFixed(2)}" fill="${ax.color}" opacity="0.08"/>
        <path class="chart-bar" d="${dPath}" fill="${ax.color}"
              data-date="${d.key}" data-axis="${ax.key}" data-val="${v}"
              onmouseenter="chartTooltipShow(event)" onmouseleave="chartTooltipHide()"/>
      `;
    }).join("");
  }).join("");

  // Ligne de base (axe X)
  const baselineSvg = `<line class="chart-baseline" x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}"/>`;

  // Petit indicateur "X jour(s) noté(s) sur N"
  const apercu = `<div class="chart-apercu">${nbEntries} jour${nbEntries > 1 ? "s" : ""} noté${nbEntries > 1 ? "s" : ""} sur ${N}</div>`;

  cont.innerHTML = `
    ${apercu}
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Mes ressentis sur ${N} jours">
      ${gridLinesSvg}
      ${barsSvg}
      ${baselineSvg}
      ${xLabelsSvg}
    </svg>
    <div class="chart-tooltip" id="chartTooltip"></div>
  `;
}

function toggleAxis(key) {
  if (chartVisibleAxes.has(key)) {
    if (chartVisibleAxes.size > 1) chartVisibleAxes.delete(key);
    else return; // au moins un axe visible
  } else {
    chartVisibleAxes.add(key);
  }
  renderJournalChart();
}

function chartTooltipShow(e) {
  const point = e.target;
  const dateK = point.dataset.date;
  const journal = getJournal();
  const entry = journal[dateK];
  if (!entry) return;
  const tt = document.getElementById("chartTooltip");
  const d = dateKeyToDate(dateK);
  let html = `<div class="tt-date">${formatDateShort(d)}</div>`;
  JOURNAL_AXES.forEach(ax => {
    if (chartVisibleAxes.has(ax.key) && entry[ax.key] != null) {
      html += `<div class="tt-row"><span class="tt-dot" style="background: ${ax.color};"></span>${ax.nom} : <strong>${entry[ax.key]}/10</strong></div>`;
    }
  });
  tt.innerHTML = html;
  // Positionner par rapport au container .journal-chart
  const chartRect = document.getElementById("journalChart").getBoundingClientRect();
  const ptRect = point.getBoundingClientRect();
  tt.style.left = (ptRect.left + ptRect.width / 2 - chartRect.left) + "px";
  tt.style.top  = (ptRect.top - chartRect.top) + "px";
  tt.classList.add("visible");
}
function chartTooltipHide() {
  const tt = document.getElementById("chartTooltip");
  if (tt) tt.classList.remove("visible");
}

// ============================ STATS ============================

function renderJournalStats() {
  const cont = document.getElementById("journalStats");
  if (!cont) return;
  const journal = getJournal();
  const today = new Date(); today.setHours(0,0,0,0);

  // Moyennes sur les 7 derniers jours, et tendance vs 7 jours précédents
  function avgLast(days, offset = 0) {
    const sums = { energie:0, sommeil:0, digestion:0, humeur:0 };
    const counts = { energie:0, sommeil:0, digestion:0, humeur:0 };
    for (let i = 0; i < days; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - offset - i);
      const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
      const e = journal[k];
      if (!e) continue;
      JOURNAL_AXES.forEach(ax => {
        if (e[ax.key] != null) {
          sums[ax.key] += e[ax.key];
          counts[ax.key]++;
        }
      });
    }
    const out = {};
    JOURNAL_AXES.forEach(ax => {
      out[ax.key] = counts[ax.key] ? sums[ax.key] / counts[ax.key] : null;
    });
    return out;
  }

  const last7 = avgLast(7);
  const prev7 = avgLast(7, 7);

  // S'il n'y a aucune donnée du tout
  const hasAny = Object.values(last7).some(v => v != null);
  if (!hasAny) {
    cont.innerHTML = "";
    return;
  }

  cont.innerHTML = JOURNAL_AXES.map(ax => {
    const m = last7[ax.key];
    const p = prev7[ax.key];
    let trend = "";
    if (m != null && p != null) {
      const diff = m - p;
      if (diff > 0.3)      trend = `<div class="journal-stat-trend up">↑ +${diff.toFixed(1)} vs semaine d'avant</div>`;
      else if (diff < -0.3)trend = `<div class="journal-stat-trend down">↓ ${diff.toFixed(1)} vs semaine d'avant</div>`;
      else                 trend = `<div class="journal-stat-trend flat">→ stable</div>`;
    }
    const val = m == null ? "—" : m.toFixed(1);
    return `
      <div class="journal-stat" style="--stat-color: ${ax.color};">
        <span class="journal-stat-label">${ax.emoji} ${ax.nom} 7j</span>
        <span class="journal-stat-value">${val}</span>
        ${trend}
      </div>
    `;
  }).join("");
}

// ============================ HISTORIQUE ============================

function renderJournalHistorique() {
  const cont = document.getElementById("journalHistorique");
  if (!cont) return;
  const journal = getJournal();
  const keys = Object.keys(journal).sort().reverse().slice(0, 14);

  if (!keys.length) {
    cont.innerHTML = `
      <div class="journal-historique-vide">
        <div style="font-size: 2rem; margin-bottom: 0.4rem;">🌱</div>
        <strong>Votre journal est vierge.</strong>
        <p style="margin-top: 0.4rem;">Commencez par enregistrer votre premier ressenti ci-dessus.</p>
      </div>
    `;
    return;
  }

  const today = todayKey();
  const yesterday = (function() {
    const d = new Date(); d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  })();

  cont.innerHTML = keys.map(k => {
    const e = journal[k];
    const d = dateKeyToDate(k);
    let dateLabel;
    if (k === today) dateLabel = `Aujourd'hui<small>${formatDateShort(d)}</small>`;
    else if (k === yesterday) dateLabel = `Hier<small>${formatDateShort(d)}</small>`;
    else dateLabel = `${d.toLocaleDateString("fr-FR", { weekday: "long" })}<small>${formatDateShort(d)}</small>`;

    const axesPills = JOURNAL_AXES.map(ax => {
      if (e[ax.key] == null) return "";
      return `<span class="journal-jour-axe" style="--axis-bg: ${ax.bgSoft}; --axis-color: ${ax.color};">${ax.emoji} <span class="ax-val">${e[ax.key]}</span><span style="opacity: 0.7;">/10</span></span>`;
    }).join("");

    const noteBloc = e.note ? `<div class="journal-jour-note">« ${e.note} »</div>` : `<div></div>`;

    return `
      <div class="journal-jour-card">
        <div class="journal-jour-date">${dateLabel}</div>
        <div class="journal-jour-axes">${axesPills}</div>
        ${noteBloc}
      </div>
    `;
  }).join("");
}

// ============================ MINI-WIDGET HOMEPAGE ============================

function initJournalMini() {
  const cont = document.getElementById("journalMini");
  if (!cont) return;
  const journal = getJournal();
  const today = todayKey();
  const has = !!journal[today];

  if (has) {
    const e = journal[today];
    const pills = JOURNAL_AXES.map(ax => {
      if (e[ax.key] == null) return "";
      return `<span class="journal-jour-axe" style="--axis-bg: ${ax.bgSoft}; --axis-color: ${ax.color};">${ax.emoji} <span class="ax-val">${e[ax.key]}</span><span style="opacity: 0.7;">/10</span></span>`;
    }).join("");
    cont.innerHTML = `
      <div class="journal-mini-left">
        <span class="eyebrow" style="display: block; margin-bottom: 0.4rem;">📓 Mon journal du jour</span>
        <h3>Vos ressentis sont notés.</h3>
        <p>Belle introspection — à demain pour la suite.</p>
        <div class="journal-mini-axes">${pills}</div>
      </div>
      <div class="journal-mini-cta">
        <a href="journal.html" class="btn btn-secondary">Voir mon journal</a>
        <small>Modifier ou voir le graphique</small>
      </div>
    `;
  } else {
    cont.innerHTML = `
      <div class="journal-mini-left">
        <span class="eyebrow" style="display: block; margin-bottom: 0.4rem;">📓 Journal de ressentis</span>
        <h3>Comment vous sentez-vous aujourd'hui ?</h3>
        <p>30 secondes pour noter votre énergie, sommeil, digestion et humeur. Au fil des jours, vous verrez l'effet de vos cures.</p>
      </div>
      <div class="journal-mini-cta">
        <a href="journal.html" class="btn btn-primary">＋ Noter mon ressenti</a>
        <small>100 % privé · sur votre appareil</small>
      </div>
    `;
  }
}

// ===========================================================
// PRISES DU JOUR — bandeau, persistance, notifications, son
// ===========================================================

const LS_KEY_PRISES = "dosemoi.prises";        // { "YYYY-MM-DD": { "<cureId>": { "HH:MM": true } } }
const LS_KEY_NOTIFS = "dosemoi.notifs.enabled"; // "1" si l'utilisatrice a activé
const LS_KEY_NOTIFS_FIRED = "dosemoi.notifs.fired"; // { "YYYY-MM-DD:cureId:HH:MM": true } — anti-doublon

function getPrisesAll() {
  try {
    const raw = localStorage.getItem(LS_KEY_PRISES);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}
function savePrisesAll(obj) {
  try { localStorage.setItem(LS_KEY_PRISES, JSON.stringify(obj)); } catch (e) {}
}
function getPrisesJour(iso) {
  const all = getPrisesAll();
  return all[iso] || {};
}
function setPrisesJour(iso, data) {
  const all = getPrisesAll();
  all[iso] = data;
  // Petit ménage : ne conserver que les 60 derniers jours pour éviter la boulimie de localStorage
  const keys = Object.keys(all).sort();
  while (keys.length > 60) {
    const k = keys.shift();
    delete all[k];
  }
  savePrisesAll(all);
}

function jourEntreCalc(iso) {
  // Convertit un ISO en Date (locale)
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function curesActivesAujourdhui() {
  // Une cure est active aujourd'hui si statut === 'en_cours' ET aujourd'hui ∈ [dateDebut, dateDebut + dureeJours - 1]
  const today = new Date();
  const todayISO = calIsoDay(today);
  const cures = getCures();
  return cures.filter(c => {
    if (c.statut !== "en_cours") return false;
    const debut = c.dateDebut;
    const finDate = new Date(c.dateDebut);
    finDate.setDate(finDate.getDate() + (c.dureeJours - 1));
    const finISO = calIsoDay(finDate);
    return todayISO >= debut && todayISO <= finISO;
  });
}

function calculerPrisesAttendues() {
  // Retourne la liste { id, cureId, nom, emoji, dose, heure } pour aujourd'hui,
  // triée par heure croissante.
  const list = [];
  curesActivesAujourdhui().forEach(c => {
    if (!Array.isArray(c.horaires)) return;
    c.horaires.forEach(h => {
      list.push({
        cureId: c.id,
        nom: c.nom,
        emoji: c.emoji,
        dose: c.doseTexte,
        heure: h
      });
    });
  });
  list.sort((a, b) => a.heure.localeCompare(b.heure));
  return list;
}

function estCoche(iso, cureId, heure) {
  const j = getPrisesJour(iso);
  return !!(j[cureId] && j[cureId][heure]);
}

function togglePrise(cureId, heure) {
  const iso = calIsoDay(new Date());
  const j = getPrisesJour(iso);
  if (!j[cureId]) j[cureId] = {};
  if (j[cureId][heure]) {
    delete j[cureId][heure];
    if (Object.keys(j[cureId]).length === 0) delete j[cureId];
  } else {
    j[cureId][heure] = true;
  }
  setPrisesJour(iso, j);
  rendrePrisesDuJour();
}

function heureToMinutes(hh) {
  const [h, m] = hh.split(":").map(Number);
  return h * 60 + m;
}

function nowMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function rendrePrisesDuJour() {
  // Rend le bandeau s'il existe sur la page.
  const cont = document.getElementById("prisesDuJour");
  if (!cont) return;

  const iso = calIsoDay(new Date());
  const attendues = calculerPrisesAttendues();
  const cures = getCures();
  const hasAnyCure = cures.length > 0;
  const hasCureAvecHoraires = cures.some(c => c.statut === "en_cours" && Array.isArray(c.horaires) && c.horaires.length > 0);

  // ===== ÉTAT 1 : aucune cure en cours avec horaires =====
  if (attendues.length === 0) {
    if (!hasAnyCure) {
      cont.innerHTML = `
        <div class="prises-jour">
          <div class="prises-jour-head">
            <div class="prises-jour-titre">
              <span class="eyebrow">💊 Vos prises du jour</span>
              <h2>Aucune prise prévue aujourd'hui</h2>
            </div>
          </div>
          <p class="prises-jour-vide">
            Ajoutez une cure ci-dessous avec ses horaires pour voir vos prises s'afficher ici chaque jour, et activer les rappels.
          </p>
        </div>`;
    } else if (!hasCureAvecHoraires) {
      cont.innerHTML = `
        <div class="prises-jour">
          <div class="prises-jour-head">
            <div class="prises-jour-titre">
              <span class="eyebrow">💊 Vos prises du jour</span>
              <h2>Aucun horaire renseigné</h2>
            </div>
          </div>
          <p class="prises-jour-vide">
            Vos cures n'ont pas d'horaires de prise. Modifiez-les en ajoutant des horaires (ex : 8h, 13h, 22h) pour voir votre planning du jour ici et recevoir des rappels.
          </p>
        </div>`;
    } else {
      // Cures avec horaires mais aujourd'hui hors période (improbable, mais possible)
      cont.innerHTML = "";
    }
    return;
  }

  // ===== ÉTAT 2 : il y a des prises attendues =====
  const totalPrises = attendues.length;
  const totalFaites = attendues.filter(p => estCoche(iso, p.cureId, p.heure)).length;
  const pct = Math.round((totalFaites / totalPrises) * 100);
  const allDone = totalFaites === totalPrises;

  // Identifier la prochaine prise à venir (la prochaine non cochée à venir dans la journée)
  const nowM = nowMinutes();
  let prochaineKey = null;
  for (const p of attendues) {
    if (estCoche(iso, p.cureId, p.heure)) continue;
    if (heureToMinutes(p.heure) >= nowM - 5) {
      prochaineKey = `${p.cureId}__${p.heure}`;
      break;
    }
  }

  const items = attendues.map(p => {
    const coche = estCoche(iso, p.cureId, p.heure);
    const isUpcoming = !coche && (`${p.cureId}__${p.heure}` === prochaineKey);
    const heureFr = p.heure.replace(":", "h");
    return `
      <button type="button"
              class="prise-item ${coche ? "done" : ""} ${isUpcoming ? "upcoming" : ""}"
              onclick="togglePrise('${p.cureId}', '${p.heure}')"
              aria-label="${coche ? "Marquer comme non prise" : "Marquer comme prise"} : ${p.nom} à ${heureFr}">
        <span class="prise-check" aria-hidden="true">${coche ? "✓" : ""}</span>
        <span class="prise-emoji">${p.emoji}</span>
        <span class="prise-info">
          <span class="prise-nom">${p.nom}</span>
          <span class="prise-dose">${p.dose || ""}</span>
        </span>
        <span class="prise-heure">${heureFr}</span>
      </button>
    `;
  }).join("");

  // Bouton notifications
  let notifBtn = "";
  if ("Notification" in window) {
    const perm = Notification.permission;
    const userEnabled = localStorage.getItem(LS_KEY_NOTIFS) === "1";
    if (perm === "granted" && userEnabled) {
      notifBtn = `
        <button type="button" class="btn-notifs actives" onclick="desactiverNotifs()" title="Désactiver les rappels">
          🔔 Rappels actifs
        </button>`;
    } else if (perm === "denied") {
      notifBtn = `
        <button type="button" class="btn-notifs refusees" disabled title="Vous avez refusé les notifications dans votre navigateur — pour les réactiver, autorisez ce site dans les paramètres du navigateur.">
          🔕 Notifications refusées
        </button>`;
    } else {
      notifBtn = `
        <button type="button" class="btn-notifs" onclick="activerNotifs()">
          🔔 Activer les rappels sonores
        </button>`;
    }
  }

  let bottomZone = "";
  if (allDone) {
    bottomZone = `
      <div class="prises-jour-actions">
        <div class="prises-jour-felicitation">
          <span class="prises-jour-felicitation-emoji">🌿</span>
          Bravo, toutes vos prises sont faites pour aujourd'hui.
        </div>
        ${notifBtn}
      </div>`;
  } else if (notifBtn) {
    bottomZone = `
      <div class="prises-jour-actions">
        <span class="prises-jour-vide" style="text-align: left; padding: 0;">
          Cochez chaque prise au fur et à mesure de votre journée.
        </span>
        ${notifBtn}
      </div>`;
  }

  cont.innerHTML = `
    <div class="prises-jour ${allDone ? "prises-jour-all-done" : ""}">
      <div class="prises-jour-head">
        <div class="prises-jour-titre">
          <span class="eyebrow">💊 Vos prises du jour</span>
          <h2>${allDone ? "Toutes vos prises sont faites ✓" : "Aujourd'hui"}</h2>
        </div>
        <div class="prises-jour-progress">
          <div class="prises-jour-progress-text"><strong>${totalFaites}</strong> / ${totalPrises} prise${totalPrises > 1 ? "s" : ""} · ${pct}%</div>
          <div class="prises-jour-progress-rail">
            <div class="prises-jour-progress-bar" style="width: ${pct}%;"></div>
          </div>
        </div>
      </div>
      <div class="prises-jour-liste">${items}</div>
      ${bottomZone}
    </div>
  `;
}

// ======================== NOTIFICATIONS ========================

async function activerNotifs() {
  if (!("Notification" in window)) {
    alert("Votre navigateur ne supporte pas les notifications.");
    return;
  }
  let perm = Notification.permission;
  if (perm === "default") {
    try { perm = await Notification.requestPermission(); }
    catch (e) { perm = "denied"; }
  }
  if (perm === "granted") {
    localStorage.setItem(LS_KEY_NOTIFS, "1");
    // Test bref pour confirmer
    try {
      const n = new Notification("DoseMoi · rappels activés 🌿", {
        body: "Vous recevrez désormais un rappel sonore à l'heure de chaque prise.",
        icon: "assets/favicon.svg",
        silent: false
      });
      setTimeout(() => { try { n.close(); } catch (e) {} }, 4500);
    } catch (e) {}
    demarrerScheduler();
    rendrePrisesDuJour();
  } else if (perm === "denied") {
    alert("Notifications refusées. Pour les activer, autorisez les notifications pour ce site dans les paramètres de votre navigateur.");
    rendrePrisesDuJour();
  }
}

function desactiverNotifs() {
  localStorage.removeItem(LS_KEY_NOTIFS);
  arreterScheduler();
  rendrePrisesDuJour();
}

// --- son court (Web Audio) — un petit chime à 2 notes ---
let _audioCtx = null;
function jouerSonRappel() {
  try {
    if (!_audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      _audioCtx = new AC();
    }
    if (_audioCtx.state === "suspended") {
      _audioCtx.resume().catch(() => {});
    }
    const ctx = _audioCtx;
    const now = ctx.currentTime;
    [
      { freq: 660, start: 0,    dur: 0.25 },
      { freq: 880, start: 0.18, dur: 0.35 }
    ].forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = n.freq;
      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.22, now + n.start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.05);
    });
  } catch (e) { /* silencieux */ }
}

function getFiredMap() {
  try {
    const raw = localStorage.getItem(LS_KEY_NOTIFS_FIRED);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}
function saveFiredMap(obj) {
  // On ne garde que les clés du jour pour éviter d'accumuler indéfiniment
  const iso = calIsoDay(new Date());
  const clean = {};
  Object.keys(obj).forEach(k => { if (k.startsWith(iso + ":")) clean[k] = true; });
  try { localStorage.setItem(LS_KEY_NOTIFS_FIRED, JSON.stringify(clean)); } catch (e) {}
}

let _schedulerTimer = null;
function demarrerScheduler() {
  if (_schedulerTimer) return;          // déjà actif
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  if (localStorage.getItem(LS_KEY_NOTIFS) !== "1") return;
  // Vérifie une première fois immédiatement, puis toutes les 30s
  verifierRappels();
  _schedulerTimer = setInterval(verifierRappels, 30 * 1000);
}
function arreterScheduler() {
  if (_schedulerTimer) {
    clearInterval(_schedulerTimer);
    _schedulerTimer = null;
  }
}

function verifierRappels() {
  if (!("Notification" in window)) return arreterScheduler();
  if (Notification.permission !== "granted") return arreterScheduler();
  if (localStorage.getItem(LS_KEY_NOTIFS) !== "1") return arreterScheduler();

  const iso = calIsoDay(new Date());
  const nowM = nowMinutes();
  const attendues = calculerPrisesAttendues();
  if (attendues.length === 0) return;

  const fired = getFiredMap();
  let changed = false;

  attendues.forEach(p => {
    if (estCoche(iso, p.cureId, p.heure)) return; // déjà faite, pas de rappel
    const target = heureToMinutes(p.heure);
    // Fenêtre : on tire le rappel si l'heure est passée de 0 à 60 minutes,
    // et seulement si on ne l'a pas encore tiré aujourd'hui.
    const diff = nowM - target;
    if (diff < 0 || diff > 60) return;
    const k = `${iso}:${p.cureId}:${p.heure}`;
    if (fired[k]) return;
    // On notifie
    try {
      const heureFr = p.heure.replace(":", "h");
      const n = new Notification(`💊 C'est l'heure : ${p.nom}`, {
        body: `${p.dose || "Prise prévue"} · ${heureFr}\nOuvrez DoseMoi pour cocher cette prise.`,
        icon: "assets/favicon.svg",
        tag: k,        // un seul rappel par prise
        renotify: false,
        silent: false
      });
      n.onclick = () => {
        try { window.focus(); } catch (e) {}
        try { n.close(); } catch (e) {}
      };
      jouerSonRappel();
      fired[k] = true;
      changed = true;
    } catch (e) { /* navigateur peut refuser */ }
  });

  if (changed) {
    saveFiredMap(fired);
    rendrePrisesDuJour(); // pour mettre à jour la pastille "upcoming" éventuellement
  }
}

// Si on revient sur l'onglet, on rafraîchit le bandeau et on relance le scheduler
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    rendrePrisesDuJour();
    demarrerScheduler();
  }
});

// Auto-démarrage du scheduler au chargement si les notifs sont actives
if (typeof window !== "undefined") {
  window.addEventListener("load", () => {
    if (("Notification" in window) &&
        Notification.permission === "granted" &&
        localStorage.getItem(LS_KEY_NOTIFS) === "1") {
      demarrerScheduler();
    }
  });
}

/* ============================================================
   NAV DROPDOWNS — toggle au clic + fermeture au clic extérieur
   ============================================================ */
function initNavDropdowns() {
  const triggers = document.querySelectorAll(".nav-dropdown-trigger");
  if (!triggers.length) return;

  triggers.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const item = btn.closest(".nav-item");
      if (!item) return;
      const wasOpen = item.classList.contains("open");
      // Ferme tous les autres
      document.querySelectorAll(".nav-item.open").forEach(i => {
        i.classList.remove("open");
        const t = i.querySelector(".nav-dropdown-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Clic en dehors : ferme tout
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      document.querySelectorAll(".nav-item.open").forEach(i => {
        i.classList.remove("open");
        const t = i.querySelector(".nav-dropdown-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });

  // Escape : ferme tout + ramène focus sur le trigger ouvert
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".nav-item.open").forEach(i => {
        i.classList.remove("open");
        const t = i.querySelector(".nav-dropdown-trigger");
        if (t) {
          t.setAttribute("aria-expanded", "false");
          t.focus();
        }
      });
    }
  });
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNavDropdowns);
  } else {
    initNavDropdowns();
  }
}

