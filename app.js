const RECIPES = [
  {
    id: "10dklik",
    title: "10 Dakikalık Tarif",
    category: "Pratik & Tuzlu",
    tag: "Pratik · Hızlı",
    time: "10 dk",
    image: "10dklik.jpeg",
    ingredients: ["Yulaf", "Süt veya su", "Dilediğin meyve/kuruyemiş"],
    steps: ["Malzemeleri karıştırıp kısa sürede hazırla.", "Sıcak veya soğuk servis et."]
  },
  {
    id: "avokadolu-puding",
    title: "Avokadolu Puding",
    category: "Overnight & Tatlı Kavanoz",
    tag: "Kavanoz · Kremsi",
    time: "5 dk",
    image: "avakadolupuding.jpeg",
    ingredients: ["Olgun avokado", "Kakao / yulaf", "Tatlandırıcı"],
    steps: ["Pürüzsüz kıvam alana kadar ez.", "Soğutup kavanozda servis et."]
  },
  {
    id: "brownie",
    title: "Brownie Tadında Yulaf",
    category: "Kendi Tariflerim",
    tag: "Kendi Tarifim · Sıcak",
    time: "5 dk",
    image: "brownie.jpeg",
    ingredients: ["Yulaf", "Kakao", "Süt veya su", "Bitter çikolata"],
    steps: ["Yulaf, kakao ve sıvıyı karıştırıp kıvam alana kadar pişir.", "Çikolata ile tamamla."]
  },
  {
    id: "cevizli-muzlu",
    title: "Cevizli Muzlu Yulaf",
    category: "Kendi Tariflerim",
    tag: "Kendi Tarifim · Sıcak",
    time: "5 dk",
    image: "cevizlimuzlu.jpeg",
    ingredients: ["Yulaf", "Muz", "Ceviz", "Tarçın"],
    steps: ["Yulafı pişir.", "Dilimlenmiş muz ve ceviz ekle."]
  },
  {
    id: "cilekli-magnolia",
    title: "Çilekli Magnolia",
    category: "Overnight & Tatlı Kavanoz",
    tag: "Tatlı · Kavanoz",
    time: "10 dk",
    image: "cileklimagnolia.jpeg",
    ingredients: ["Yulaf / bisküvi tabanı", "Muhallebi/yoğurt katmanı", "Çilek"],
    steps: ["Katmanları kavanoza sırayla yerleştir.", "Soğuttuktan sonra servis et."]
  },
  {
    id: "dtop",
    title: "D-Top Tarif",
    category: "Tatlı & Toplar",
    tag: "Enerji Topu",
    time: "10 dk",
    image: "dtop.JPEG",
    ingredients: ["Yulaf", "Hurma veya bal", "Kuruyemiş"],
    steps: ["Karışımı yoğurup top şekli ver.", "Buzdolabında dinlendir."]
  },
  {
    id: "elma-tarcin",
    title: "Elmalı Tarçınlı Yulaf",
    category: "Kendi Tariflerim",
    tag: "Kendi Tarifim · Sıcak",
    time: "6 dk",
    image: "elmalivetarcin.jpeg",
    ingredients: ["Yulaf", "Rende elma", "Tarçın", "Süt veya su"],
    steps: ["Elma ve tarçını yulafla birlikte pişir.", "Sıcak servis et."]
  },
  {
    id: "fistik-ezmeli-muzlu",
    title: "Fıstık Ezmeli Muzlu Yulaf",
    category: "Kendi Tariflerim",
    tag: "Kendi Tarifim · Kase",
    time: "5 dk",
    image: "fistikezmelimuzlu.jpeg",
    ingredients: ["Yulaf", "Fıstık ezmesi", "Muz"],
    steps: ["Yulafı hazırla.", "Üzerine fıstık ezmesi ve muz ekle."]
  },
  {
    id: "hurmali-brownie",
    title: "Hurmalı Brownie",
    category: "Tatlı & Toplar",
    tag: "Tatlı · Hurmalı",
    time: "10 dk",
    image: "hurmalibrownie.jpeg",
    ingredients: ["Hurma", "Kakao", "Yulaf"],
    steps: ["Malzemeleri karıştırıp şekillendir.", "Dinlendirip dilimle."]
  },
  {
    id: "menemen",
    title: "Menemen & Pratik",
    category: "Pratik & Tuzlu",
    tag: "Tuzlu · Pratik",
    time: "10 dk",
    image: "menemen.jpeg",
    ingredients: ["Domates", "Biber", "Baharat", "İsteğe bağlı ekler"],
    steps: ["Sebzeleri soteliyip kıvam alana kadar pişir.", "Sıcak servis et."]
  },
  {
    id: "muzlu-balli",
    title: "Muzlu Ballı Yulaf",
    category: "Kendi Tariflerim",
    tag: "Kendi Tarifim · Kase",
    time: "5 dk",
    image: "muzluballi.jpeg",
    ingredients: ["Yulaf", "Muz", "Bal"],
    steps: ["Yulafı hazırla.", "Muz ve bal ile tatlandır."]
  },
  {
    id: "muzlu-top",
    title: "Muzlu Top",
    category: "Tatlı & Toplar",
    tag: "Tatlı · Top",
    time: "10 dk",
    image: "muzlutop.JPEG",
    ingredients: ["Muz", "Yulaf", "Kakao veya hindistan cevizi"],
    steps: ["Karışımı birleştirip top haline getir.", "Soğutarak servis et."]
  },
  {
    id: "orman-meyveli",
    title: "Orman Meyveli Kavanoz",
    category: "Overnight & Tatlı Kavanoz",
    tag: "Kavanoz · Meyveli",
    time: "Gece boyu",
    image: "ormanmeyveli.jpeg",
    ingredients: ["Yulaf", "Yoğurt veya süt", "Orman meyveleri"],
    steps: ["Kavanoza katmanla.", "Buzdolabında beklet."]
  },
  {
    id: "orman-meyvesi-muz",
    title: "Orman Meyvesi & Muz",
    category: "Overnight & Tatlı Kavanoz",
    tag: "Kavanoz · Meyveli",
    time: "Gece boyu",
    image: "ormanmeyvesimuz.jpg",
    ingredients: ["Yulaf", "Orman meyveleri", "Muz"],
    steps: ["Malzemeleri kavanozda buluştur.", "Soğuk servis et."]
  },
  {
    id: "tiramisu",
    title: "Tiramisu Yulaf",
    category: "Overnight & Tatlı Kavanoz",
    tag: "Tatlı · Kahveli",
    time: "Gece boyu",
    image: "tiramisu.jpeg",
    ingredients: ["Yulaf", "Kahve/kakao", "Kremamsı katman"],
    steps: ["Katmanları kavanoza al.", "Dinlendirip kakao serpip sun."]
  }
];

const CATEGORIES = [
  "Tümü",
  "Kendi Tariflerim",
  "Overnight & Tatlı Kavanoz",
  "Tatlı & Toplar",
  "Pratik & Tuzlu"
];

const filterBar = document.getElementById("filterBar");
const searchInput = document.getElementById("searchInput");
const recipeGrid = document.getElementById("recipeGrid");
const recipeCount = document.getElementById("recipeCount");

let activeCategory = getCategoryFromHash();
let searchQuery = "";
const openIds = new Set();

function getCategoryFromHash() {
  const raw = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  return CATEGORIES.includes(raw) ? raw : "Tümü";
}

function renderFilters() {
  filterBar.innerHTML = "";
  for (const category of CATEGORIES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = category;
    btn.setAttribute("aria-pressed", String(category === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = category;
      window.location.hash = category === "Tümü" ? "" : encodeURIComponent(category);
      render();
    });
    filterBar.appendChild(btn);
  }
}

function getFilteredRecipes() {
  const q = searchQuery.trim().toLowerCase();
  return RECIPES.filter((recipe) => {
    const matchesCategory = activeCategory === "Tümü" || recipe.category === activeCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      recipe.title,
      recipe.tag,
      ...recipe.ingredients,
      ...recipe.steps
    ].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}

function renderCards(items) {
  recipeGrid.innerHTML = "";
  recipeCount.textContent = `${items.length} tarif`;

  if (items.length === 0) {
    recipeGrid.innerHTML = `<div class="empty-state">Aramana uygun tarif bulunamadı.</div>`;
    return;
  }

  for (const recipe of items) {
    const isOpen = openIds.has(recipe.id);
    const article = document.createElement("article");
    article.className = "card";

    article.innerHTML = `
      <div class="card-media">
        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="meta">
          <span>${recipe.tag}</span>
          <span>${recipe.time}</span>
        </div>
        <h2>${recipe.title}</h2>
        <button class="toggle-btn" type="button" aria-expanded="${isOpen}">
          <span>${isOpen ? "Tarifi kapat" : "Detaylı tarifi aç / kapat"}</span>
          <span aria-hidden="true">${isOpen ? "▴" : "▾"}</span>
        </button>
        ${isOpen ? `
          <div class="details">
            <ul class="checklist">
              ${recipe.ingredients.map((item) => `
                <li><label><input type="checkbox" /> <span>${item}</span></label></li>
              `).join("")}
            </ul>
            <ol class="steps">
              ${recipe.steps.map((step) => `<li>${step}</li>`).join("")}
            </ol>
          </div>
        ` : ""}
      </div>
    `;

    article.querySelector(".toggle-btn").addEventListener("click", () => {
      if (openIds.has(recipe.id)) {
        openIds.delete(recipe.id);
      } else {
        openIds.add(recipe.id);
      }
      renderCards(getFilteredRecipes());
    });

    recipeGrid.appendChild(article);
  }
}

function render() {
  renderFilters();
  renderCards(getFilteredRecipes());
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCards(getFilteredRecipes());
});

window.addEventListener("hashchange", () => {
  activeCategory = getCategoryFromHash();
  render();
});

render();
