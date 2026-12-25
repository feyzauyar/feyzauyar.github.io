const RECIPES = [
  {
    id: "brownie-yulaf",
    title: "Brownie Tadında Yulaf",
    category: "Kendi Tariflerim",
    tag: "Kendi Tarifim · Sıcak",
    time: "5 dk",
    image: "images/brownie-yulaf.jpg",
    ingredients: ["4 yemek kaşığı yulaf", "1 tatlı kaşığı kakao", "120 ml süt", "Birkaç parça bitter çikolata"],
    steps: ["Yulaf, kakao ve sütü küçük tencerede karıştır.", "Kısık ateşte kıvam alana kadar pişirip çikolata ile tamamla."]
  },
  {
    id: "orman-meyveli-kavanoz",
    title: "Orman Meyveli Katmanlı Kavanoz",
    category: "Overnight & Tatlı Kavanoz",
    tag: "Kendi Tarifim · Kavanoz",
    time: "Gece boyu",
    image: "images/orman-meyveli.jpg",
    ingredients: ["5 yemek kaşığı yulaf", "3 yemek kaşığı yoğurt", "Orman meyveleri", "1 tatlı kaşığı bal"],
    steps: ["Kavanoza sırayla yulaf karışımı, yoğurt ve meyveleri katmanla.", "Buzdolabında en az 4 saat beklet."]
  },
  {
    id: "kaynar-sulu-muzlu-yulaf",
    title: "Kaynar Sulu Muzlu Yulaf",
    category: "Pratik & Tuzlu",
    tag: "Kendi Tarifim · Kaynar Su",
    time: "4 dk",
    image: "images/muzlu-yulaf.jpg",
    ingredients: ["4 yemek kaşığı yulaf", "Üzerini geçecek kadar kaynar su", "Yarım muz", "Bir tutam tarçın"],
    steps: ["Yulafı kaseye al, kaynar su ekleyip kapağını kapat.", "3–4 dakika sonra muz ve tarçınla servis et."]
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
