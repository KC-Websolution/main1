// MODIFICA QUI i tuoi contatti
const CONFIG = {
  email: "info@example.com",
  instagram: "kc_web_solution",
  whatsapp: "390000000000" // prefisso 39 + numero, senza + né spazi
};

const setLink = (sel, href, text) => document.querySelectorAll(sel).forEach(el => {
  el.href = href;
  if (text) el.textContent = text;
});
setLink("[data-email]", `mailto:${CONFIG.email}`, CONFIG.email);
setLink("[data-instagram]", `https://instagram.com/${CONFIG.instagram}`, `@${CONFIG.instagram}`);
setLink("[data-whatsapp]", `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Ciao! Vorrei informazioni per un sito web.")}`);

const status = document.getElementById("status");
document.getElementById("copy")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.email);
    status.textContent = "Email copiata.";
  } catch {
    status.textContent = `Copia manualmente: ${CONFIG.email}`;
  }
});

document.getElementById("form")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`Richiesta sito web da ${d.get("nome")}`);
  const body = encodeURIComponent(`${d.get("messaggio")}\n\n${d.get("nome")}\n${d.get("email")}`);
  location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
});
