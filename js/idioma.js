// El español está en el HTML; el inglés, en data-en. Se recuerda la elección en el navegador.
function idioma(lang) {
  document.documentElement.lang = lang;
  for (const e of document.querySelectorAll("[data-en]")) {
    e.dataset.es ??= e.innerHTML;
    e.innerHTML = lang === "en" ? e.dataset.en : e.dataset.es;
  }
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === lang);
  try { localStorage.setItem("idioma", lang); } catch {}
}
for (const b of document.querySelectorAll("[data-lang]")) b.onclick = () => idioma(b.dataset.lang);
let guardado; try { guardado = localStorage.getItem("idioma"); } catch {}
idioma(guardado === "en" ? "en" : "es");
