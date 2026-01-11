/**
 * Frontend “vanilla” que consume la API PHP.
 * Para clase: el objetivo es que exista backend+DB pero podamos desplegar el frontend como estático en Vercel.
 */
const API_BASE_URL = ""; // ej: "http://localhost:8000" o "https://tu-backend.railway.app"

const grid = document.getElementById("grid");
const statusEl = document.getElementById("status");
document.getElementById("year").textContent = new Date().getFullYear();

function moneyEUR(value) {
  const n = Number(value);
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setStatus(msg) { statusEl.textContent = msg; }

function cardTemplate(item) {
  const cover = item.cover ? `./assets/img/${item.cover}` : "./assets/img/record1.png";
  return `
    <article class="item">
      <div class="item__media"><img src="${cover}" alt="Portada ${escapeHtml(item.title)}" /></div>
      <div class="item__body">
        <h3 class="item__title">${escapeHtml(item.title)}</h3>
        <p class="item__meta">${escapeHtml(item.artist)}</p>
        <div class="item__price">${moneyEUR(item.price)}</div>
      </div>
    </article>`;
}

async function loadProducts() {
  setStatus("Cargando…");
  grid.innerHTML = "";
  try {
    const res = await fetch(`${API_BASE_URL}/api/products.php`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Formato de respuesta inesperado");
    if (!data.length) { setStatus("No hay productos todavía."); return; }
    setStatus(`Mostrando ${data.length} producto(s).`);
    grid.innerHTML = data.map(cardTemplate).join("");
  } catch (err) {
    console.error(err);
    setStatus("No se pudieron cargar los productos. ¿Está el backend encendido y accesible?");
  }
}

async function addProduct(payload) {
  const res = await fetch(`${API_BASE_URL}/api/add_product.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

document.getElementById("btnReload").addEventListener("click", loadProducts);

document.getElementById("formAdd").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = {
    title: fd.get("title"),
    artist: fd.get("artist"),
    price: fd.get("price"),
    cover: fd.get("cover"),
  };
  try {
    setStatus("Guardando…");
    await addProduct(payload);
    e.target.reset();
    await loadProducts();
  } catch (err) {
    console.error(err);
    setStatus("Error al guardar. Revisa el backend y la base de datos.");
  }
});

loadProducts();
