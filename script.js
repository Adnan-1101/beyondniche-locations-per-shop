/* ============================================================
   BEYOND NICHE — LOCATIONS CONFIG
   ------------------------------------------------------------
   This is the ONLY part you need to touch to add, remove, or
   edit a shop location. Each object below is one location.

   name        -> shown on the button + inside the map popup
   gate        -> small label next to the mall name in the popup
   photo       -> path to the shop photo (shown in the carousel)
   floormap    -> path to the floor map image (shown in the popup)
   directions  -> a Google Maps link people can tap for turn-by-turn
                  directions to the mall itself
   ============================================================ */

const LOCATIONS = [
  {
    name: "Mall of Al Ain",
    photo: "assets/al_ain_mall_kiosk.jpg",
    floormap: "assets/Al Ain Map.jpg",
    directions: "https://www.google.com/maps/search/?api=1&query=Mall+of+Al+Ain"
  },
  {
    name: "Bawadi Mall",
    photo: "assets/bawadi_mall_img.jpg",
    floormap: "assets/Bawadi_mall_floormap.jpg",
    directions: "https://www.google.com/maps/search/?api=1&query=Bawadi+Mall+Al+Ain"
  },
  {
    name: "Yas Mall",
    photo: "assets/Yas Mall.jpg",
    floormap: "assets/Yas_mall_floormap.jpg",
    directions: "https://www.google.com/maps/search/?api=1&query=Yas+Mall+Abu+Dhabi"
  }
];

/* ============================================================
   Everything below this line runs the carousel + popup.
   No need to edit unless you're changing how it behaves.
   ============================================================ */

let current = 0;

const photoEl = document.getElementById("locationPhoto");
const locationBtn = document.getElementById("locationBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsEl = document.getElementById("dots");

const modal = document.getElementById("mapModal");
const closeModalBtn = document.getElementById("closeModal");
const modalMallName = document.getElementById("modalMallName");
const modalMapImg = document.getElementById("modalMapImg");
const modalDirections = document.getElementById("modalDirections");

function buildDots() {
  dotsEl.innerHTML = "";
  LOCATIONS.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i === current ? " active" : "");
    dotsEl.appendChild(dot);
  });
}

function render() {
  const loc = LOCATIONS[current];
  photoEl.src = loc.photo;
  photoEl.alt = loc.name + " — Beyond Niche shop front";
  locationBtn.textContent = loc.name;
  buildDots();
}

function goTo(index) {
  current = (index + LOCATIONS.length) % LOCATIONS.length; // wraps around
  render();
}

prevBtn.addEventListener("click", () => goTo(current - 1));
nextBtn.addEventListener("click", () => goTo(current + 1));

const DEFAULT_MAP_WIDTH = 750;
const MIN_MAP_WIDTH = 400;
const MAX_MAP_WIDTH = 1500;
const STEP_MAP_WIDTH = 150;

let currentMapWidth = DEFAULT_MAP_WIDTH;

function openModal() {
  const loc = LOCATIONS[current];
  modalMallName.textContent = loc.name;
  modalMapImg.src = loc.floormap;
  modalMapImg.alt = loc.name + " floor map";
  modalDirections.href = loc.directions;

  // Reset zoom width to default
  currentMapWidth = DEFAULT_MAP_WIDTH;
  modalMapImg.style.minWidth = currentMapWidth + "px";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Center scroll horizontally inside the frame on load
  setTimeout(() => {
    const frame = document.querySelector(".modal-map-frame");
    if (frame) {
      frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    }
  }, 50);
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

photoEl.addEventListener("click", openModal);
locationBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomResetBtn = document.getElementById("zoomResetBtn");

zoomInBtn.addEventListener("click", () => {
  if (currentMapWidth < MAX_MAP_WIDTH) {
    currentMapWidth += STEP_MAP_WIDTH;
    modalMapImg.style.minWidth = currentMapWidth + "px";
  }
});

zoomOutBtn.addEventListener("click", () => {
  if (currentMapWidth > MIN_MAP_WIDTH) {
    currentMapWidth -= STEP_MAP_WIDTH;
    modalMapImg.style.minWidth = currentMapWidth + "px";
  }
});

zoomResetBtn.addEventListener("click", () => {
  currentMapWidth = DEFAULT_MAP_WIDTH;
  modalMapImg.style.minWidth = currentMapWidth + "px";
  const frame = document.querySelector(".modal-map-frame");
  if (frame) {
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
  }
});

// Double click/tap on map image toggles zoom
modalMapImg.addEventListener("dblclick", () => {
  if (currentMapWidth === DEFAULT_MAP_WIDTH) {
    currentMapWidth = 1100;
  } else {
    currentMapWidth = DEFAULT_MAP_WIDTH;
  }
  modalMapImg.style.minWidth = currentMapWidth + "px";
});

// Close popup when tapping the dark backdrop (not the card itself)
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Close popup with the Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Basic swipe support so mobile visitors can swipe the photo too
let touchStartX = 0;
const frame = document.querySelector(".carousel-frame");
frame.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
frame.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 40) {
    dx > 0 ? goTo(current - 1) : goTo(current + 1);
  }
}, { passive: true });

render();
