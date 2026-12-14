/* =========================================================
   Enes Özdemir — Portfolio Data & Interactive Lightbox
   ========================================================= */

const VIDEOS = [
  {
    src: "assets/videos/reel-01.mp4",
    poster: "assets/posters/reel-01.jpg",
    title: "Patlıcan Kebabı — Sunum & Kurgu",
    brand: "Grand Kebap",
    group: "grand",
    role: "Çekim · Kurgu · Renk Düzenleme",
    duration: "0:33"
  },
  {
    src: "assets/videos/reel-02.mp4",
    poster: "assets/posters/reel-02.jpg",
    title: "İki Kişilik Karışık Kebap — Mutfaktan Masaya",
    brand: "Grand Kebap",
    group: "grand",
    role: "Planlama · Çekim · Kurgu",
    duration: "0:38"
  },
  {
    src: "assets/videos/reel-03.mp4",
    poster: "assets/posters/reel-03.jpg",
    title: "Tiramisu — Açılış & Sunum Reels",
    brand: "Bonita Cafe",
    group: "bonita",
    role: "Çekim · Kurgu · Tempo",
    duration: "0:23"
  },
  {
    src: "assets/videos/reel-04.mp4",
    poster: "assets/posters/reel-04.jpg",
    title: "Royale Chocolate — Tatlı Tanıtım Reels",
    brand: "Bonita Cafe",
    group: "bonita",
    role: "Çekim · Kurgu · Tipografi",
    duration: "0:19"
  },
  {
    src: "assets/videos/reel-05.mp4",
    poster: "assets/posters/reel-05.jpg",
    title: "San Sebastian Cheesecake — Kısa Dikey Video",
    brand: "Bonita Cafe",
    group: "bonita",
    role: "Çekim · Kurgu",
    duration: "0:13"
  },
  {
    src: "assets/videos/reel-06.mp4",
    poster: "assets/posters/reel-06.jpg",
    title: "Aladağ Kahvaltı — Yöresel Sofra Reels",
    brand: "Bonita Cafe",
    group: "bonita",
    role: "Planlama · Çekim · Kurgu",
    duration: "0:42"
  },
  {
    src: "assets/videos/reel-07.mp4",
    poster: "assets/posters/reel-07.jpg",
    title: "Kafe & Mekân Atmosfer Tanıtım Filmi",
    brand: "Mekân Tanıtım",
    group: "diger",
    role: "Çekim · Kurgu · Atmosfer",
    duration: "0:50"
  },
  {
    src: "assets/videos/reel-08.mp4",
    poster: "assets/posters/reel-08.jpg",
    title: "Chocolate Passion — Lansman Reels",
    brand: "Laurence Coffee & Bakery",
    group: "diger",
    role: "Çekim · Kurgu · Sosyal Medya",
    duration: "0:32"
  },
  {
    src: "assets/videos/reel-09.mp4",
    poster: "assets/posters/reel-09.jpg",
    title: "Grand Karışık — Hızlı Mutfak Kurgusu",
    brand: "Grand Kebap",
    group: "grand",
    role: "Çekim · Kurgu",
    duration: "0:12"
  }
];

const PHOTOS = [
  {
    src: "assets/images/jewelry-02.jpg",
    title: "Stüdyo Işıkta Altın Kolye Seti",
    brand: "İlhami Kuyumculuk",
    category: "mucevher",
    meta: "Ürün & Stüdyo Fotoğrafçılığı"
  },
  {
    src: "assets/images/jewelry-03.jpg",
    title: "Altın Yüzük Yakın Plan",
    brand: "İlhami Kuyumculuk",
    category: "mucevher",
    meta: "Ürün Fotoğrafçılığı"
  },
  {
    src: "assets/images/jewelry-04.jpg",
    title: "Altın Küpe Detay Çekimi",
    brand: "İlhami Kuyumculuk",
    category: "mucevher",
    meta: "Makro & Detay Çekimi"
  },
  {
    src: "assets/images/jewelry-05.jpg",
    title: "Koyu Fon Kolye Ucu Makro",
    brand: "İlhami Kuyumculuk",
    category: "mucevher",
    meta: "Stüdyo Makro · Koyu Işık"
  },
  {
    src: "assets/images/jewelry-06.jpg",
    title: "Koyu Fon Altın Küpe Makro",
    brand: "İlhami Kuyumculuk",
    category: "mucevher",
    meta: "Stüdyo Makro · Koyu Işık"
  },
  {
    src: "assets/images/jewelry-07.jpg",
    title: "Sıcak Işıkta Altın Yüzük",
    brand: "İlhami Kuyumculuk",
    category: "mucevher",
    meta: "Ürün Fotoğrafçılığı"
  },
  {
    src: "assets/images/food-01.jpg",
    title: "Patlıcan Kebabı — Mangal Çekimi",
    brand: "Grand Kebap",
    category: "gastronomi",
    meta: "Gastronomi Fotoğrafçılığı"
  },
  {
    src: "assets/images/food-02.webp",
    title: "Latte & Cheesecake Sunumu",
    brand: "Bonita Cafe",
    category: "gastronomi",
    meta: "Gastronomi & Mekân Fotoğrafı"
  },
  {
    src: "assets/images/food-03.jpg",
    title: "Karpatka — Sosyal Medya Post Tasarımı",
    brand: "Bonita Cafe",
    category: "gastronomi",
    meta: "Fotoğraf · Tipografik Post Tasarımı"
  },
  {
    src: "assets/images/food-04.jpg",
    title: "Organik Aladağ Kahvaltısı",
    brand: "Bonita Cafe",
    category: "gastronomi",
    meta: "Gastronomi Fotoğrafçılığı"
  },
  {
    src: "assets/images/food-05.jpg",
    title: "Yöresel Aladağ Kahvaltısı — İnfografik Post",
    brand: "Bonita Cafe",
    category: "gastronomi",
    meta: "Üstten Çekim · İnfografik Tasarım"
  },
  {
    src: "assets/images/food-06.jpg",
    title: "Şefin Izgara Somon Tabağı — Post Tasarımı",
    brand: "Bonita Cafe",
    category: "gastronomi",
    meta: "Fotoğraf · Kampanya Post Tasarımı"
  },
  {
    src: "assets/images/story-01.webp",
    title: "Kafe & Menü — 3’lü Story Kurgusu",
    brand: "Sosyal Medya Hikâye",
    category: "story",
    meta: "9:16 Hikâye Kolaj Tasarımı"
  },
  {
    src: "assets/images/story-02.jpg",
    title: "Kahve & İçecek — 3’lü Story Kurgusu",
    brand: "Sosyal Medya Hikâye",
    category: "story",
    meta: "9:16 Hikâye Kolaj Tasarımı"
  },
  {
    src: "assets/images/story-03.jpg",
    title: "Çift Portre — Dış Çekim Hikâye Kurgusu",
    brand: "Dış Çekim & Portre",
    category: "story",
    meta: "Doğal Işık Portre · Story Kurgusu"
  }
];

const LOGO_ANIMATIONS = [
  {
    src: "assets/videos/logo-bonita.mp4",
    poster: "assets/posters/logo-bonita.jpg",
    title: "Bonita Cafe & Restaurant — Logo Animasyonu",
    brand: "Bonita Cafe",
    role: "Motion Graphics · Logo Reveal",
    duration: "0:06",
    format: "16:9 · 1080p",
    bg: "#08080A"
  },
  {
    src: "assets/videos/logo-code.mp4",
    poster: "assets/posters/logo-code.jpg",
    title: "CODE Creative Studio — Logo Animasyonu",
    brand: "CODE Creative Studio",
    role: "Motion Graphics · Logo Reveal",
    duration: "0:06",
    format: "1:1 · 1080p",
    bg: "#D9D1BE"
  }
];

const FEEDS = [
  {
    src: "assets/images/feed-mobile-grid.jpg",
    title: "3 Sütunlu Mobil Instagram Profil Grid Görünümü",
    brand: "Laurence Coffee & Bakery",
    meta: "4 satırlık kesintisiz mobil profil akışı (2 panoramik 3’lü post + içecek & kahvaltı serileri)"
  },
  {
    src: "assets/images/feed-row-1.jpg",
    title: "3 Sütunlu Panoramik Post #1 — Enfes Chocolate Passion",
    brand: "Laurence Coffee & Bakery",
    meta: "Mobil 3 sütun hizalamasına özel panoramik lansman postu ve tipografi"
  },
  {
    src: "assets/images/feed-row-2.jpg",
    title: "3 Sütunlu Panoramik Post #2 — Coffee Art",
    brand: "Laurence Coffee & Bakery",
    meta: "Mekân atmosferi ve tipografi bütünlüğüyle 3’lü panoramik satır"
  }
];

/* ---------- Render Videos ---------- */
const videoGrid = document.getElementById("videoGrid");
let activeVideoFilter = "all";

function renderVideos() {
  const list = activeVideoFilter === "all"
    ? VIDEOS
    : VIDEOS.filter((v) => v.group === activeVideoFilter);

  videoGrid.innerHTML = list.map((item) => {
    const globalIdx = VIDEOS.indexOf(item);
    return `
      <button class="video-card" type="button" data-video-idx="${globalIdx}" aria-label="${item.title} videosunu oynat">
        <div class="video-thumb">
          <img src="${item.poster}" alt="${item.title}" loading="lazy">
          <span class="video-badge">9:16 REELS</span>
          <span class="video-dur">${item.duration}</span>
          <span class="play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </div>
        <div class="video-body">
          <span class="video-brand">${item.brand}</span>
          <h3>${item.title}</h3>
        </div>
      </button>
    `;
  }).join("");
}

/* ---------- Render Logo Animations ---------- */
const logoGrid = document.getElementById("logoGrid");

function renderLogoAnimations() {
  if (!logoGrid) return;
  logoGrid.innerHTML = LOGO_ANIMATIONS.map((item, idx) => `
    <button class="logo-card" type="button" data-logo-idx="${idx}" aria-label="${item.title} animasyonunu tam ekran izle">
      <div class="logo-stage" style="background: ${item.bg};">
        <video autoplay loop muted playsinline poster="${item.poster}">
          <source src="${item.src}" type="video/mp4">
        </video>
        <span class="video-dur">${item.duration}</span>
      </div>
      <div class="video-body">
        <div class="logo-meta-left">
          <span class="video-brand">${item.brand}</span>
          <h3>${item.title}</h3>
        </div>
        <span class="logo-format">${item.format}</span>
      </div>
    </button>
  `).join("");
}

/* ---------- Render Photos ---------- */
const photoGrid = document.getElementById("photoGrid");
let activePhotoFilter = "all";

function renderPhotos() {
  const list = activePhotoFilter === "all"
    ? PHOTOS
    : PHOTOS.filter((p) => p.category === activePhotoFilter);

  photoGrid.innerHTML = list.map((item) => {
    const globalIdx = PHOTOS.indexOf(item);
    return `
      <button class="photo-card" type="button" data-photo-idx="${globalIdx}" aria-label="${item.title} çalışmasını büyüt">
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <span class="photo-overlay">
          <small>${item.brand}</small>
          <strong>${item.title}</strong>
        </span>
      </button>
    `;
  }).join("");
}

/* ---------- Filter Handlers ---------- */
document.getElementById("videoFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeVideoFilter = btn.dataset.filter;
  document.querySelectorAll("#videoFilters .filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
  renderVideos();
});

document.getElementById("photoFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activePhotoFilter = btn.dataset.filter;
  document.querySelectorAll("#photoFilters .filter-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
  renderPhotos();
});

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lbStage = document.getElementById("lbStage");
const lbBrand = document.getElementById("lbBrand");
const lbTitle = document.getElementById("lbTitle");
const lbMeta = document.getElementById("lbMeta");
const lbCounter = document.getElementById("lbCounter");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

let lbMode = null; // "video" | "photo" | "feed"
let lbItems = [];
let lbIndex = 0;

function openLightbox(mode, items, index) {
  lbMode = mode;
  lbItems = items;
  lbIndex = index;
  renderLightboxItem();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeLightbox() {
  const activeVideo = lbStage.querySelector("video");
  if (activeVideo) {
    activeVideo.pause();
    activeVideo.src = "";
  }
  lbStage.innerHTML = "";
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderLightboxItem() {
  const item = lbItems[lbIndex];
  if (!item) return;

  if (lbMode === "video") {
    lbStage.innerHTML = `
      <video controls autoplay playsinline poster="${item.poster}">
        <source src="${item.src}" type="video/mp4">
        Tarayıcınız video oynatmayı desteklemiyor.
      </video>
    `;
    lbBrand.textContent = `${item.brand} · ${item.duration}`;
    lbTitle.textContent = item.title;
    lbMeta.textContent = item.role;
  } else {
    lbStage.innerHTML = `<img src="${item.src}" alt="${item.title}">`;
    lbBrand.textContent = item.brand;
    lbTitle.textContent = item.title;
    lbMeta.textContent = item.meta;
  }

  lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  const showNav = lbItems.length > 1;
  lbPrev.style.display = showNav ? "grid" : "none";
  lbNext.style.display = showNav ? "grid" : "none";
}

function stepLightbox(delta) {
  if (!lbItems.length) return;
  lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
  renderLightboxItem();
}

lbPrev.addEventListener("click", () => stepLightbox(-1));
lbNext.addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close-lb")) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* Delegate clicks for grids & showcase */
videoGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-video-idx]");
  if (!card) return;
  openLightbox("video", VIDEOS, Number(card.dataset.videoIdx));
});

if (logoGrid) {
  logoGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-logo-idx]");
    if (!card) return;
    openLightbox("video", LOGO_ANIMATIONS, Number(card.dataset.logoIdx));
  });
}

photoGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-photo-idx]");
  if (!card) return;
  openLightbox("photo", PHOTOS, Number(card.dataset.photoIdx));
});

document.addEventListener("click", (e) => {
  const vBtn = e.target.closest("[data-open-video]");
  if (vBtn) {
    openLightbox("video", VIDEOS, Number(vBtn.dataset.openVideo));
    return;
  }
  const pBtn = e.target.closest("[data-open-photo]");
  if (pBtn) {
    openLightbox("photo", PHOTOS, Number(pBtn.dataset.openPhoto));
    return;
  }
  const fBtn = e.target.closest("[data-open-feed]");
  if (fBtn) {
    openLightbox("feed", FEEDS, Number(fBtn.dataset.openFeed));
  }
});

/* ---------- Mobile Nav ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* Initial Render */
renderVideos();
renderLogoAnimations();
renderPhotos();
