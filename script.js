"use strict";

/* ============================================================
   LUMIÈRE IMAGE GALLERY — script.js
   Features: filter, lightbox, keyboard nav, lazy loading,
             skeleton loader, slide animations, thumbnails
   ============================================================ */

/* ---- IMAGE DATA ---- */
// Images grouped by category: Nature → City → Animals → Architecture → Travel
const IMAGES = [
  /* ---- NATURE ---- */
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&q=70&auto=format&fit=crop",
    title: "Forest River at Golden Hour",
    category: "nature",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&q=70&auto=format&fit=crop",
    title: "Mountain Sunrise",
    category: "nature",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=300&q=70&auto=format&fit=crop",
    title: "Tropical Waterfall",
    category: "nature",
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&q=70&auto=format&fit=crop",
    title: "Misty Rainforest",
    category: "nature",
  },
  /* ---- CITY ---- */
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&q=70&auto=format&fit=crop",
    title: "City Lights at Night",
    category: "city",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=300&q=70&auto=format&fit=crop",
    title: "Aerial Downtown",
    category: "city",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&q=70&auto=format&fit=crop",
    title: "Tokyo at Dusk",
    category: "city",
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&q=70&auto=format&fit=crop",
    title: "New York Skyline",
    category: "city",
  },
  /* ---- ANIMALS ---- */
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=300&q=70&auto=format&fit=crop",
    title: "Fox in the Wild",
    category: "animals",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=300&q=70&auto=format&fit=crop",
    title: "Sea Turtle",
    category: "animals",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&q=70&auto=format&fit=crop",
    title: "Playful Cat",
    category: "animals",
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&q=70&auto=format&fit=crop",
    title: "Golden Retriever",
    category: "animals",
  },
  /* ---- ARCHITECTURE ---- */
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=300&q=70&auto=format&fit=crop",
    title: "Modern Architecture",
    category: "architecture",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=300&q=70&auto=format&fit=crop",
    title: "Colosseum, Rome",
    category: "architecture",
  },
  /* ---- TRAVEL ---- */
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=300&q=70&auto=format&fit=crop",
    title: "Santorini Sunset",
    category: "travel",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80&auto=format&fit=crop",
    thumb: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&q=70&auto=format&fit=crop",
    title: "Bali Rice Terraces",
    category: "travel",
  },
];

/* ---- CATEGORIES ---- */
const CATEGORIES = ["all", "nature", "city", "animals", "architecture", "travel"];

/* ---- STATE ---- */
let activeFilter = "all";
let filteredImages = [...IMAGES];
let lightboxIndex = 0;
let lightboxOpen = false;

/* ---- DOM REFS ---- */
const filterBar    = document.getElementById("filter-bar");
const galleryGrid  = document.getElementById("gallery-grid");
const emptyState   = document.getElementById("empty-state");
const galleryCount = document.getElementById("gallery-count");

const lightbox     = document.getElementById("lightbox");
const lbBackdrop   = document.getElementById("lightbox-backdrop");
const lbImg        = document.getElementById("lightbox-img");
const lbSpinner    = document.getElementById("lightbox-spinner");
const lbTitle      = document.getElementById("lightbox-title");
const lbCategory   = document.getElementById("lightbox-category");
const lbCounter    = document.getElementById("lightbox-counter");
const lbThumbsBar  = document.getElementById("lightbox-thumbs");
const lbClose      = document.getElementById("lightbox-close");
const lbPrev       = document.getElementById("lightbox-prev");
const lbNext       = document.getElementById("lightbox-next");

/* ============================================================
   FILTER BUTTONS
============================================================ */
function buildFilterButtons() {
  filterBar.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn${cat === activeFilter ? " active" : ""}`;
    btn.dataset.filter = cat;
    btn.setAttribute("aria-pressed", cat === activeFilter ? "true" : "false");
    btn.setAttribute("id", `filter-${cat}`);
    btn.innerHTML = `<span>${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>`;
    btn.addEventListener("click", onFilterClick);
    filterBar.appendChild(btn);
  });
}

function onFilterClick(e) {
  const btn = e.currentTarget;
  const filter = btn.dataset.filter;
  if (filter === activeFilter) return;

  activeFilter = filter;
  // Update button states
  filterBar.querySelectorAll(".filter-btn").forEach((b) => {
    const isActive = b.dataset.filter === activeFilter;
    b.classList.toggle("active", isActive);
    b.setAttribute("aria-pressed", String(isActive));
  });

  renderGallery();
}

/* ============================================================
   GALLERY RENDERING
============================================================ */
function renderGallery() {
  // Filter images
  filteredImages = activeFilter === "all"
    ? [...IMAGES]
    : IMAGES.filter((img) => img.category === activeFilter);

  // Update count
  galleryCount.textContent = `${filteredImages.length} photo${filteredImages.length !== 1 ? "s" : ""}`;

  // Show/hide empty state
  emptyState.hidden = filteredImages.length > 0;
  galleryGrid.hidden = filteredImages.length === 0;

  // Clear grid
  galleryGrid.innerHTML = "";

  // Build cards with staggered animation delay
  filteredImages.forEach((image, i) => {
    const card = buildCard(image, i);
    galleryGrid.appendChild(card);
  });

  // Setup lazy loading observer
  setupLazyLoading();
}

function buildCard(image, index) {
  /* Card wrapper */
  const card = document.createElement("article");
  card.className = "gallery-card is-loading";
  card.setAttribute("role", "listitem");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `${image.title} — ${image.category}`);
  card.dataset.id = image.id;
  card.style.animationDelay = `${index * 60}ms`;

  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        class="card-img"
        data-src="${image.src}"
        src=""
        alt="${image.title}"
        loading="lazy"
        width="600"
      />
      <div class="card-overlay">
        <span class="card-title">${image.title}</span>
        <span class="card-category-badge">${image.category}</span>
      </div>
      <div class="card-zoom-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/>
          <path d="M21 21l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M8 11h6M11 8v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
  `;

  /* Click & keyboard open lightbox */
  card.addEventListener("click", () => openLightbox(index));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(index);
    }
  });

  return card;
}

/* ============================================================
   LAZY LOADING (IntersectionObserver)
============================================================ */
function setupLazyLoading() {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        const src = img.dataset.src;
        if (!src) return;

        img.src = src;
        img.addEventListener("load", () => {
          img.closest(".gallery-card")?.classList.remove("is-loading");
        }, { once: true });

        obs.unobserve(img);
      });
    },
    { rootMargin: "200px" }
  );

  galleryGrid.querySelectorAll(".card-img[data-src]").forEach((img) => {
    observer.observe(img);
  });
}

/* ============================================================
   LIGHTBOX
============================================================ */
function openLightbox(index) {
  lightboxIndex = index;
  lightboxOpen = true;

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  renderLightboxThumbs();
  loadLightboxImage(null);

  // Focus trap: focus close button
  setTimeout(() => lbClose.focus(), 100);
}

function closeLightbox() {
  lightboxOpen = false;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lbImg.classList.remove("is-loaded", "slide-left", "slide-right");
}

function loadLightboxImage(direction) {
  const image = filteredImages[lightboxIndex];
  if (!image) return;

  // Show spinner, hide image
  lbSpinner.classList.remove("is-hidden");
  lbImg.classList.remove("is-loaded", "slide-left", "slide-right");
  lbImg.src = "";

  // Update caption & counter
  lbTitle.textContent    = image.title;
  lbCategory.textContent = image.category;
  lbCounter.textContent  = `${lightboxIndex + 1} / ${filteredImages.length}`;

  // Highlight active thumbnail
  lbThumbsBar.querySelectorAll(".lightbox__thumb").forEach((th, i) => {
    th.classList.toggle("is-active", i === lightboxIndex);
  });

  // Scroll active thumb into view
  const activeThumb = lbThumbsBar.querySelector(".lightbox__thumb.is-active");
  activeThumb?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

  // Load image
  const tempImg = new Image();
  tempImg.onload = () => {
    lbImg.src = image.src;
    lbImg.alt = image.title;
    lbSpinner.classList.add("is-hidden");
    lbImg.classList.add("is-loaded");

    if (direction === "next") lbImg.classList.add("slide-left");
    else if (direction === "prev") lbImg.classList.add("slide-right");
  };
  tempImg.onerror = () => {
    lbSpinner.classList.add("is-hidden");
    lbImg.alt = "Image failed to load";
  };
  tempImg.src = image.src;
}

function renderLightboxThumbs() {
  lbThumbsBar.innerHTML = "";
  filteredImages.forEach((image, i) => {
    const thumb = document.createElement("img");
    thumb.className = `lightbox__thumb${i === lightboxIndex ? " is-active" : ""}`;
    thumb.src   = image.thumb;
    thumb.alt   = image.title;
    thumb.setAttribute("role", "listitem");
    thumb.setAttribute("tabindex", "0");
    thumb.addEventListener("click", () => navigateLightbox(i, null));
    thumb.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigateLightbox(i, null);
      }
    });
    lbThumbsBar.appendChild(thumb);
  });
}

function navigateLightbox(newIndex, direction) {
  if (newIndex < 0) newIndex = filteredImages.length - 1;
  if (newIndex >= filteredImages.length) newIndex = 0;

  const dir = direction ?? (newIndex > lightboxIndex ? "next" : "prev");
  lightboxIndex = newIndex;
  loadLightboxImage(dir);
}

/* ============================================================
   EVENT LISTENERS
============================================================ */

/* Lightbox close */
lbClose.addEventListener("click", closeLightbox);
lbBackdrop.addEventListener("click", closeLightbox);

/* Navigation */
lbPrev.addEventListener("click", () => navigateLightbox(lightboxIndex - 1, "prev"));
lbNext.addEventListener("click", () => navigateLightbox(lightboxIndex + 1, "next"));

/* Keyboard navigation */
document.addEventListener("keydown", (e) => {
  if (!lightboxOpen) return;
  switch (e.key) {
    case "Escape":    closeLightbox(); break;
    case "ArrowLeft": navigateLightbox(lightboxIndex - 1, "prev"); break;
    case "ArrowRight":navigateLightbox(lightboxIndex + 1, "next"); break;
  }
});

/* Touch / swipe support */
let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  if (!lightboxOpen) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) < 50) return; // ignore small swipes
  if (dx < 0) navigateLightbox(lightboxIndex + 1, "next");
  else         navigateLightbox(lightboxIndex - 1, "prev");
});

/* ============================================================
   INITIALISE
============================================================ */
function init() {
  buildFilterButtons();
  renderGallery();
}

// Run when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
