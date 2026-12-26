document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header"), nav = header.querySelector("nav");
  // Menu pour téléphone
  const menu = document.createElement("button");
  menu.className = "menu"; menu.textContent = "Menu";
  menu.setAttribute("aria-expanded", "false");
  header.insertBefore(menu, nav);
  const basculer = o => { nav.classList.toggle("ouvert", o); menu.setAttribute("aria-expanded", o); };
  menu.onclick = () => basculer(!nav.classList.contains("ouvert"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => basculer(false)));
  // Barre de progression et bouton retour en haut
  const barre = document.createElement("div"); barre.className = "barre";
  const haut = document.createElement("button"); haut.className = "btn haut"; haut.textContent = "↑";
  haut.setAttribute("aria-label", "Revenir en haut");
  haut.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.body.append(barre, haut);
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barre.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    haut.classList.toggle("visible", scrollY > 500);
  }, { passive: true });
  // Carte de service entièrement cliquable
  document.querySelectorAll(".services article").forEach(c =>
    c.addEventListener("click", () => location.href = c.querySelector("a").href));
  // Étapes : cliquer pour marquer l'étape choisie
  const etapes = document.querySelectorAll(".etapes li");
  etapes.forEach(li => {
    li.tabIndex = 0;
    const choisir = () => etapes.forEach(x => x.classList.toggle("actif", x === li));
    li.onclick = li.onfocus = choisir;
  });
});

// Galerie : agrandir une photo au clic
document.addEventListener("DOMContentLoaded", () => {
  const boite = document.createElement("dialog"), grande = new Image();
  boite.append(grande); document.body.append(boite);
  boite.onclick = () => boite.close();
  document.querySelectorAll(".galerie img").forEach(i => i.onclick = () => {
    grande.src = i.src; grande.alt = i.alt; boite.showModal();
  });
});
