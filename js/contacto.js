// ===== RELLENAR AQUÍ =====
const TELEFONO = "34644552971"; // con 34 delante y sin espacios, p. ej. "34600000000"
const CORREO = "oscarfawdensantos@gmail.com";
// =========================
const icono = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const sobre = icono('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>');
const fono = icono('<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>');
document.getElementById("contacto").innerHTML = `
  <div class="ancho">
    <h2 data-en="Contact">Contacto</h2>
    <p data-en="Tell me your level and what you want to achieve.">Cuéntame tu nivel y qué quieres conseguir.</p>
    <div class="tarjetas">
      <div class="tarjeta">
        ${sobre}<b data-en="Email">Correo</b><p>${CORREO}</p>
        <a class="enviar" href="mailto:${CORREO}">${sobre}<span data-en="Send an email">Escribir un correo</span></a>
      </div>
      <div class="tarjeta">
        ${fono}<b data-en="Phone">Teléfono</b>
        ${TELEFONO
          ? `<p>+${TELEFONO}</p><a class="enviar" href="https://wa.me/${TELEFONO}">WhatsApp</a> <a class="enviar" href="tel:+${TELEFONO}">${fono}<span data-en="Call">Llamar</span></a>`
          : `<p data-en="Coming soon">Pendiente</p>`}
      </div>
    </div>
    <p class="cv"><a class="enviar cv-es" href="cv/CV-Oscar-Fawden-es.pdf" download>Descargar CV</a><a class="enviar cv-en" href="cv/CV-Oscar-Fawden-en.pdf" download>Download CV</a></p>
  </div>`;
