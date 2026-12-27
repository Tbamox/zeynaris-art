/* =========================================================
   main.js : comportement du site (menu, galerie, visionneuse, formulaire).
   Pour ajouter ou modifier une œuvre, voir data.js : rien à changer ici.
   ========================================================= */

/* =========================================================
   1. OUTILS ET IMAGES
   ========================================================= */
const $ = id => document.getElementById(id);
const reduit = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const src = o => o.image;                 /* grande image (visionneuse) */
const mini = o => o.mini || o.image;      /* miniature (grille) */
const taille = (img, o) => { if (o.l && o.h) { img.width = o.l; img.height = o.h; } };   /* réserve la place : pas de saut de mise en page */

/* Placeholder propre quand un fichier image est absent : il indique le chemin attendu */
const placeholder = (chemin, w = 800, h = 1000) => {
  const i = chemin.lastIndexOf("/") + 1, fs = Math.max(12, Math.round(w * .032));
  const ligne = (y, taille, texte, couleur) => `<text x="${w / 2}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${taille}" fill="${couleur}">${texte.replace(/[<>&"]/g, "")}</text>`;
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#1b0b0f"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="#c9a46a" stroke-opacity=".5"/>${ligne(h / 2 - fs, fs * 1.2, "Image à ajouter", "#c9a46a")}${ligne(h / 2 + fs * .6, fs, chemin.slice(0, i), "#cfc0b2")}${ligne(h / 2 + fs * 1.9, fs, chemin.slice(i), "#f3e8d8")}</svg>`);
};
const repli = img => img.addEventListener("error", () => { img.src = placeholder(img.getAttribute("src"), +img.getAttribute("width") || 800, +img.getAttribute("height") || 1000); }, { once:true });
document.querySelectorAll("img").forEach(repli);
$("annee").textContent = new Date().getFullYear();

/* =========================================================
   2. ACCUEIL : pétales (5 sur mobile, 14 sur ordinateur, aucun si « mouvement réduit »)
   ========================================================= */
const pet = $("petales"), nbPetales = reduit ? 0 : innerWidth < 720 ? 5 : 14;
for (let i = 0; i < nbPetales; i++) {
  const p = document.createElement("span"); p.className = "petale";
  p.style.cssText = `left:${Math.random()*100}%;--t:${8+Math.random()*9}px;--d:${14+Math.random()*12}s;--r:-${Math.random()*20}s`;
  pet.append(p);
}
if (nbPetales && "IntersectionObserver" in window)   /* pause hors de l'écran : économise la batterie */
  new IntersectionObserver(([e]) => pet.classList.toggle("pause", !e.isIntersecting)).observe($("accueil"));

/* =========================================================
   3. NAVIGATION : menu mobile + section active
   ========================================================= */
const burger = document.querySelector(".burger"), nav = $("nav"), liens = [...nav.querySelectorAll("a")];
const menu = ouvert => { nav.classList.toggle("ouvert", ouvert); burger.setAttribute("aria-expanded", ouvert); };
burger.onclick = () => menu(!nav.classList.contains("ouvert"));
nav.onclick = e => { if (e.target.tagName === "A") menu(false); };

const cibles = liens.map(a => document.querySelector(a.getAttribute("href"))); let attente = false;
function majNav(){
  attente = false;
  let cur = -1;
  cibles.forEach((c, i) => { if (c.getBoundingClientRect().top <= innerHeight * .35) cur = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = liens.length - 1;   /* bas de page = Contact */
  liens.forEach((a, i) => i === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}
addEventListener("scroll", () => { if (!attente) { attente = true; requestAnimationFrame(majNav); } }, { passive:true });
majNav();

/* =========================================================
   4. GALERIE : un onglet par style (voir STYLES dans data.js) + filtre par thème
   ========================================================= */
const STYLE = Object.fromEntries(STYLES.map(s => [s.type, s]));
const legendeHTML = o => `<span class="legende"><span class="cat">${o.categorie || (STYLE[o.type] || {}).singulier || o.type}</span>${o.format ? " · " + o.format : ""}<br>${[o.technique, o.annee].filter(Boolean).join(", ")}${(o.statut || o.mention) ? `<br><span class="mention">${[o.statut, o.mention].filter(Boolean).join(" · ")}</span>` : ""}</span>`;

const grille = $("grille"), onglets = $("onglets"), filtres = $("filtres"), etat = { type: STYLES[0].type, theme: "Tout" };
const compte = document.createElement("p"); compte.className = "compte"; compte.setAttribute("role", "status"); filtres.after(compte);
OEUVRES.forEach((o, i) => {
  const b = document.createElement("button"), img = new Image();
  b.className = "oeuvre" + (o.l && o.l / o.h < .65 ? " etroit" : ""); b.dataset.type = o.type; b.dataset.theme = o.theme; b.setAttribute("aria-label", `Voir l’œuvre : ${o.titre}`);
  img.src = mini(o); img.alt = o.alt || o.titre; img.loading = "lazy"; img.decoding = "async"; taille(img, o); repli(img);
  b.append(img);
  b.insertAdjacentHTML("beforeend", `<h3>${o.titre}</h3>${legendeHTML(o)}`);
  b.onclick = () => ouvrir(i);
  grille.append(b);
});

/* Onglets : un par style, navigation aux flèches (←  →, Début, Fin) */
STYLES.forEach((s, i) => {
  const b = document.createElement("button"), n = OEUVRES.filter(o => o.type === s.type).length;
  b.id = "onglet-" + i; b.className = "onglet"; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "grille");
  b.innerHTML = `${s.onglet} <span class="nb" aria-hidden="true">${n}</span>`;
  b.onclick = () => choisir(i);
  onglets.append(b);
});
onglets.onkeydown = e => {
  const t = [...onglets.children], k = t.indexOf(document.activeElement);
  const cible = { ArrowRight: (k + 1) % t.length, ArrowLeft: (k - 1 + t.length) % t.length, Home: 0, End: t.length - 1 }[e.key];
  if (cible === undefined) return;
  e.preventDefault(); choisir(cible); t[cible].focus();
};
function choisir(i){
  etat.type = STYLES[i].type; etat.theme = "Tout";
  [...onglets.children].forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
  grille.setAttribute("aria-labelledby", "onglet-" + i);
  filtresTheme(); appliquer();
}
/* Filtre par thème : propose seulement les thèmes de l'onglet affiché (rien s'il n'y en a qu'un) */
function filtresTheme(){
  const themes = [...new Set(OEUVRES.filter(o => o.type === etat.type).map(o => o.theme))];
  filtres.innerHTML = "";
  if (themes.length < 2) return;
  filtres.innerHTML = '<span class="filtre-titre">Thème</span>';
  ["Tout", ...themes].forEach(v => {
    const b = document.createElement("button"); b.textContent = v; b.setAttribute("aria-pressed", v === "Tout");
    b.onclick = () => { etat.theme = v; filtres.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); appliquer(); };
    filtres.append(b);
  });
}
function appliquer(){
  let n = 0;
  grille.querySelectorAll(".oeuvre").forEach(el => {
    const ok = el.dataset.type === etat.type && (etat.theme === "Tout" || el.dataset.theme === etat.theme);
    el.hidden = !ok; if (ok) n++;
  });
  compte.textContent = n ? `${n} création${n > 1 ? "s" : ""} affichée${n > 1 ? "s" : ""}` : "Les créations de ce style arrivent bientôt.";
}
choisir(0);

/* =========================================================
   5. LIGHTBOX : flèches, Échap, balayage, focus piégé, demande de renseignements
   ========================================================= */
const lb = $("lightbox"), lbImg = $("lb-img"), lbLeg = $("lb-legende"), lbNum = $("lb-compteur");
const fond = [document.querySelector(".entete"), document.querySelector("main"), document.querySelector("footer")];   /* rendus inertes quand la visionneuse est ouverte */
let courant = 0, declencheur = null;
const visibles = () => OEUVRES.map((_, i) => i).filter(i => !grille.children[i].hidden);
function afficher(i){
  const o = OEUVRES[i], v = visibles(), k = v.indexOf(i); courant = i;
  lbImg.src = src(o); lbImg.alt = o.alt || o.titre; taille(lbImg, o);
  lbLeg.innerHTML = `<strong>${o.titre}</strong>${o.description ? `<span class="histoire">${o.description}</span>` : ""}${legendeHTML(o)}<span class="legende">Thème : ${o.theme}</span>`;
  lbNum.textContent = `${k + 1} / ${v.length}`;
  [1, -1].forEach(d => { new Image().src = src(OEUVRES[v[(k + d + v.length) % v.length]]); });   /* précharge les voisines */
}
function ouvrir(i){
  declencheur = document.activeElement; afficher(i);
  lb.classList.add("ouverte"); lb.setAttribute("aria-hidden", "false");
  fond.forEach(f => f.setAttribute("inert", "")); document.body.style.overflow = "hidden";
  lb.querySelector(".lb-fermer").focus();
}
function fermer(rendreFocus = true){
  lb.classList.remove("ouverte"); lb.setAttribute("aria-hidden", "true");
  fond.forEach(f => f.removeAttribute("inert")); document.body.style.overflow = "";
  if (rendreFocus && declencheur) declencheur.focus();
}
const pas = d => { const v = visibles(), k = v.indexOf(courant); afficher(v[(k + d + v.length) % v.length]); };

/* Demande de renseignements : ferme la visionneuse, descend au formulaire et le pré-remplit avec le titre */
function demander(o){
  fermer(false);
  const f = $("formulaire").elements;
  f.sujet.value = `Renseignements : ${o.titre}`;
  if (!f.message.value.trim()) f.message.value = `Bonjour, je souhaiterais avoir des renseignements sur l’œuvre « ${o.titre} ».\n`;
  $("contact").scrollIntoView({ behavior: reduit ? "auto" : "smooth" });
  f.message.focus({ preventScroll:true }); f.message.setSelectionRange(f.message.value.length, f.message.value.length);
}
const ACTIONS = { fermer: () => fermer(), prec: () => pas(-1), suiv: () => pas(1), info: () => demander(OEUVRES[courant]) };
lb.addEventListener("click", e => { const a = e.target.closest("[data-act]"); if (a) ACTIONS[a.dataset.act](); else if (e.target === lb) fermer(); });

document.addEventListener("keydown", e => {   /* un seul écouteur clavier pour tout le site */
  if (!lb.classList.contains("ouverte")) { if (e.key === "Escape" && nav.classList.contains("ouvert")) { menu(false); burger.focus(); } return; }
  if (e.key === "Escape") fermer();
  else if (e.key === "ArrowLeft") pas(-1);
  else if (e.key === "ArrowRight") pas(1);
  else if (e.key === "Tab") {   /* garde le focus dans la visionneuse */
    const b = [...lb.querySelectorAll("button")], i = b.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); b[b.length - 1].focus(); }
    else if (!e.shiftKey && i === b.length - 1) { e.preventDefault(); b[0].focus(); }
  }
});
let touche = null;   /* balayage au doigt : gauche / droite (les gestes verticaux sont ignorés) */
lb.addEventListener("touchstart", e => { touche = { x:e.touches[0].clientX, y:e.touches[0].clientY }; }, { passive:true });
lb.addEventListener("touchend", e => {
  if (!touche) return;
  const dx = e.changedTouches[0].clientX - touche.x, dy = e.changedTouches[0].clientY - touche.y; touche = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) pas(dx > 0 ? -1 : 1);
});

/* =========================================================
   6. FORMULAIRE : validation, anti-spam, envoi (Formspree / Netlify) ou secours par email
   ========================================================= */
const form = $("formulaire"), retour = $("retour"), envoi = form.querySelector("[type=submit]"), champs = form.elements;
const MERCI = "Merci, votre message est bien parti : je vous réponds très vite.";
const dire = (msg, etat = "") => { retour.className = ("retour " + etat).trim(); retour.textContent = msg; };   /* etat : "ok" ou "erreur" */
function invalide(champ, msg){ champ.setAttribute("aria-invalid", "true"); dire(msg, "erreur"); champ.focus(); }
form.addEventListener("submit", async e => {
  e.preventDefault(); dire("");
  form.querySelectorAll("[aria-invalid]").forEach(c => c.removeAttribute("aria-invalid"));
  const d = new FormData(form), v = k => String(d.get(k)).trim();
  if (d.get("piege")) { form.reset(); return dire(MERCI, "ok"); }   /* champ caché rempli = robot : on fait semblant */
  if (v("nom").length < 2) return invalide(champs.nom, "Merci d’indiquer votre nom.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) return invalide(champs.email, "Cette adresse email semble incomplète.");
  if (v("message").length < 10) return invalide(champs.message, "Votre message est un peu court : quelques mots de plus ?");
  const sujet = v("sujet") || "Message de " + v("nom"), mail = $("email").textContent.trim(), netlify = location.hostname.includes("netlify");
  if (form.action.includes("VOTRE_ID") && !netlify) {   /* aucun service branché : on ouvre la messagerie du visiteur */
    location.href = `mailto:${mail}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(v("message") + "\n\n" + v("nom") + " (" + v("email") + ")")}`;
    return dire("Votre messagerie s’ouvre : il ne reste qu’à envoyer. Si rien ne se passe, copiez mon adresse avec le bouton « Copier l’adresse ».", "ok");
  }
  d.set("_subject", sujet); envoi.disabled = true; dire("Envoi en cours…");
  try {
    const r = await fetch(netlify ? "/" : form.action, netlify ? { method:"POST", body:new URLSearchParams(d) } : { method:"POST", body:d, headers:{ Accept:"application/json" } });
    if (!r.ok) throw 0;
    form.reset(); dire(MERCI, "ok");
  } catch { dire("L’envoi a échoué. Écrivez-moi directement à " + mail + ".", "erreur"); }
  envoi.disabled = false;
});

/* =========================================================
   7. COPIER L'ADRESSE ET PARTAGER LE SITE (sans service externe)
   ========================================================= */
async function copier(texte){
  try { await navigator.clipboard.writeText(texte); return true; }
  catch {
    const t = document.createElement("textarea"); t.value = texte; t.style.cssText = "position:fixed;opacity:0";
    document.body.append(t); t.select(); let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    t.remove(); return ok;
  }
}
$("copier").onclick = async () => { const m = $("email").textContent.trim(); $("copie-retour").textContent = await copier(m) ? "Adresse copiée." : "Copie impossible : " + m; };
$("partager").onclick = async () => {
  const d = { title:document.title, text:"Les créations de Zeynaris, artiste indépendante", url:location.href };
  if (navigator.share) { try { await navigator.share(d); return; } catch (e) { if (e.name === "AbortError") return; } }
  $("partage-retour").textContent = await copier(location.href) ? "Lien copié." : "Copiez l’adresse depuis la barre du navigateur.";
};
