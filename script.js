
// ========================================
// PROYECLAB XL
// SISTEMA PRINCIPAL
// ========================================

// CONFIGURACIÓN DE WHATSAPP
// Cambia el número por el contacto real.
// Perú: 51 + número telefónico.

const WHATSAPP_NUMBER = "51999999999";

// ========================================
// BASE DE DATOS
// ========================================

const businesses = [
  {
    name: "Pollería Yayita",
    category: "Comida",
    icon: "🍗",
    description: "Emprendimiento gastronómico de Sausal.",
    location: "Sausal, La Libertad",
    map: "https://www.google.com/maps/search/?api=1&query=Polleria+Yayita+Sausal+La+Libertad"
  }

  // AGREGA AQUÍ MÁS EMPRENDIMIENTOS VERIFICADOS.
  //
  // {
  //   name: "Nombre del negocio",
  //   category: "Servicios",
  //   icon: "🛠️",
  //   description: "Descripción del negocio.",
  //   location: "Dirección verificada",
  //   map: "ENLACE_DE_GOOGLE_MAPS"
  // }
];

// ========================================
// ELEMENTOS HTML
// ========================================

const businessGrid =
  document.getElementById("businessGrid");

const emptyMessage =
  document.getElementById("emptyMessage");

const searchInput =
  document.getElementById("searchInput");

const menuToggle =
  document.getElementById("menuToggle");

const nav =
  document.getElementById("nav");

const whatsappButton =
  document.getElementById("whatsappButton");

// ========================================
// ESTADO DE FILTROS
// ========================================

let selectedCategory = "Todos";

// ========================================
// MOSTRAR EMPRENDIMIENTOS
// ========================================

function renderBusinesses() {

  const search = searchInput.value
    .toLowerCase()
    .trim();

  const filtered = businesses.filter(business => {

    const matchesCategory =
      selectedCategory === "Todos" ||
      business.category === selectedCategory;

    const searchableText = [
      business.name,
      business.category,
      business.description,
      business.location
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(search);

    return matchesCategory && matchesSearch;
  });

  businessGrid.innerHTML = "";

  emptyMessage.hidden = filtered.length !== 0;

  filtered.forEach(business => {

    const card = document.createElement("article");
    card.className = "business-card";

    const icon = document.createElement("div");
    icon.className = "card-icon";
    icon.textContent = business.icon;

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = business.category;

    const title = document.createElement("h3");
    title.textContent = business.name;

    const description = document.createElement("p");
    description.textContent = business.description;

    const location = document.createElement("div");
    location.className = "card-location";
    location.textContent = "📍 " + business.location;

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = business.map;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Ver ubicación ↗";

    card.append(
      icon,
      category,
      title,
      description,
      location,
      link
    );

    businessGrid.appendChild(card);
  });
}

// ========================================
// FILTROS
// ========================================

document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelector(".filter.active")
      ?.classList.remove("active");

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    renderBusinesses();
  });

});

// ========================================
// BUSCADOR
// ========================================

searchInput.addEventListener("input", renderBusinesses);

// ========================================
// MENÚ PARA CELULARES
// ========================================

menuToggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

nav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

  });

});

// ========================================
// WHATSAPP
// ========================================

whatsappButton.href =
  "https://wa.me/" + WHATSAPP_NUMBER +
  "?text=" +
  encodeURIComponent(
    "Hola, deseo recomendar un emprendimiento o lugar de Sausal para ProyecLab XL."
  );

// ========================================
// SERVICE WORKER
// ========================================

if ("serviceWorker" in navigator) {

  window.addEventListener("load", () => {

    navigator.serviceWorker.register("./sw.js")
      .catch(error => {

        console.error(
          "Error al registrar el Service Worker:",
          error
        );

      });

  });

}

// ========================================
// INICIAR PÁGINA
// ========================================

renderBusinesses();
