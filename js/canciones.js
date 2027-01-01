// ===== RELLENAR AQUÍ: pegar los enlaces tal cual se copian =====
const CANCIONES = [
  { titulo: "Burst", url: "https://www.youtube.com/watch?v=0E5ko1GeNj4" },
  { titulo: "Late at Night", url: "https://www.youtube.com/watch?v=j4jiRy5QDkY" },
  { titulo: "13", url: "https://open.spotify.com/track/1x7bwCdpQBB3O6J1C7ADep" },
  { titulo: "Uptown", url: "https://open.spotify.com/track/0BS1qOUgroE4XkaqiAtMtf" },
];
const PERFILES = {
  YouTube: "https://www.youtube.com/@uskyos",
  Spotify: "https://open.spotify.com/artist/6ROVkVp4Xr7jfXkmnXVn5h",
}; // perfil de cada uno
// ==============================================================

// Convierte un enlace normal en el reproductor incrustado; null si no se reconoce.
function reproductor(url) {
  let m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/))([\w-]{11})/);
  if (m) return { src: "https://www.youtube-nocookie.com/embed/" + m[1], alto: 220 };
  m = url.match(/open\.spotify\.com\/(?:intl-\w+\/)?(track|album)\/(\w+)/);
  if (m) return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, alto: 152 };
  return null;
}

const LOGOS = {
  YouTube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="5" width="22" height="14" rx="4" fill="#fff"/><path d="m10 9 5 3-5 3z" fill="#f00"/></svg>',
  Spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#000"/><path d="M6 9c4-1.5 9-1 12 1M7 12.5c3.500-1 7-.5 9.500 1M8 16c2.500-.7 5-.4 7 .8" fill="none" stroke="#1db954" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

if (typeof document !== "undefined") {
  for (const { titulo, url } of CANCIONES) {
    const caja = document.createElement("div");
    caja.className = "caja";
    const h = document.createElement("h3");
    h.textContent = titulo;
    const r = reproductor(url);
    const media = document.createElement(r ? "iframe" : "a");
    if (r) {
      media.src = r.src;
      media.title = titulo;
      media.loading = "lazy";
      media.allow = "encrypted-media; fullscreen; picture-in-picture";
      if (url.includes("spotify")) media.height = r.alto;
      else media.className = "video";
    } else {
      media.href = url;
      media.textContent = "▶ " + titulo;
    }
    caja.append(h, media);
    document.getElementById("lista").append(caja);
  }
  for (const [nombre, url] of Object.entries(PERFILES)) {
    if (!url) continue;
    const a = document.createElement("a");
    a.className = "perfil " + nombre.toLowerCase();
    a.href = url;
    a.innerHTML = LOGOS[nombre] + nombre;
    document.getElementById("perfiles").append(a);
  }
} else module.exports = reproductor;
