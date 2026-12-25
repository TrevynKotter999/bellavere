/* ==========================================================================
   BELLAVERE — NEW YORK • PARIS
   Flagship Storefront: Real Photography, USD/EUR/GBP, Lookbook,
   In-Modal Custom Monogramming, Craftsmanship Stages & Client Advisor
   ========================================================================== */

const COLORWAYS = {
  espresso: { name: "Chestnut Monogram", hex: "#4A2C1D" },
  vachetta: { name: "Natural Vachetta", hex: "#B8844C" },
  burgundy: { name: "Deep Burgundy", hex: "#581423" },
  emerald:  { name: "Forest Emerald", hex: "#103D2E" },
  noir:     { name: "Obsidian Black", hex: "#1A1817" }
};

const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 }
};

const PRODUCTS = [
  {
    id: "vendome-top-handle",
    title: "The Structured Top-Handle Bag",
    category: "handbags",
    categoryLabel: "Handbags",
    badge: "Iconic Silhouette",
    price: 4850,
    dimensions: "10.6 × 8.3 × 4.3 in",
    material: "Full-grain French box calfskin, lambskin lining, 24K gold-plated brass clasp",
    description: "Architectural smooth calfskin top-handle handbag with hand-painted edges, rolled top grip, and detachable shoulder strap.",
    image: "assets/espresso-handbag.jpg",
    swatches: ["espresso", "noir", "burgundy"],
    defaultColor: "espresso"
  },
  {
    id: "emerald-evening-clutch",
    title: "The Emerald Satin Evening Clutch",
    category: "handbags",
    categoryLabel: "Evening Editions",
    badge: "Limited Capsule",
    price: 3600,
    dimensions: "9.4 × 5.1 × 2.0 in",
    material: "Satin-finish calfskin, suede interior, sculpted geometric brass frame",
    description: "Sleek structured evening clutch in deep emerald leather framed by a sculpted 24K gold-plated geometric clasp.",
    image: "assets/emerald-clutch.jpg",
    swatches: ["emerald", "burgundy", "noir"],
    defaultColor: "emerald"
  },
  {
    id: "heritage-steamer-trunk",
    title: "Heritage Steamer Trunk 90",
    category: "trunks",
    categoryLabel: "Heritage Trunks",
    badge: "Numbered Edition",
    price: 18500,
    dimensions: "35.4 × 20.5 × 19.7 in",
    material: "Kiln-dried poplar frame, coated monogram canvas, solid brass corners & locks",
    description: "Full-size collector's steamer trunk with buckled saddle-leather straps, hand-riveted brass hardware, and quilted linen interior.",
    image: "assets/hero-trunk.jpg",
    swatches: ["espresso", "vachetta"],
    defaultColor: "espresso"
  },
  {
    id: "heritage-weekender-duffle",
    title: "The Heritage 50 Weekender",
    category: "travel",
    categoryLabel: "Travel & Luggage",
    badge: "Carry-On Approved",
    price: 3950,
    dimensions: "19.7 × 11.4 × 9.1 in",
    material: "Pebbled calfskin, natural vachetta leather handles, engraved brass padlock",
    description: "Supple cabin-sized weekender duffle crafted from pebbled dark brown leather with tan vachetta trim and removable luggage tag.",
    image: "assets/weekender-duffle.jpg",
    swatches: ["espresso", "vachetta", "noir"],
    defaultColor: "espresso"
  },
  {
    id: "amber-reserve-fragrance",
    title: "Amber Reserve Extrait & Silk Scarf",
    category: "fragrance",
    categoryLabel: "Cologne & Fragrance",
    badge: "Gift Set",
    price: 920,
    dimensions: "3.4 fl oz Extrait + 35 × 35 in Silk",
    material: "Faceted crystal flacon with brushed brass cap; 100% hand-rolled mulberry silk",
    description: "Smoked oud, Damask rose, and warm ambergris extrait paired with a hand-rolled jacquard silk twill scarf.",
    image: "assets/amber-parfum.jpg",
    swatches: ["burgundy", "emerald"],
    defaultColor: "burgundy"
  },
  {
    id: "noir-vetiver-cologne",
    title: "Noir Vetiver Eau de Cologne",
    category: "fragrance",
    categoryLabel: "Cologne & Fragrance",
    badge: "Signature Scent",
    price: 340,
    dimensions: "3.4 fl oz / 100 ml",
    material: "Smoked crystal flacon, weighted brass cap, cold-macerated botanical oils",
    description: "Crisp Haitian vetiver, crushed black pepper, and dry Tuscan leather—a sharp, evening-ready cologne.",
    image: "assets/amber-parfum.jpg",
    imageFilter: "saturate(0.45) contrast(1.12) brightness(0.92)",
    swatches: ["noir", "espresso"],
    defaultColor: "noir"
  },
  {
    id: "cedar-bergamot-cologne",
    title: "Cedar & Bergamot Reserve Cologne",
    category: "fragrance",
    categoryLabel: "Cologne & Fragrance",
    badge: "New Release",
    price: 310,
    dimensions: "3.4 fl oz / 100 ml",
    material: "Faceted glass flacon, natural brass atomizer, small-batch Grasse essences",
    description: "Sunlit Calabrian bergamot layered over Atlas cedarwood and clean white musk for effortless daily wear.",
    image: "assets/amber-parfum.jpg",
    imageFilter: "sepia(0.18) saturate(1.22) brightness(1.04)",
    swatches: ["vachetta", "emerald"],
    defaultColor: "vachetta"
  },
  {
    id: "collectors-vanity-trunk",
    title: "The Collector's Vanity Trunk",
    category: "trunks",
    categoryLabel: "Heritage Trunks",
    badge: "Bespoke",
    price: 9400,
    dimensions: "13.4 × 10.2 × 8.7 in",
    material: "Full-grain chestnut leather, antique brass brackets, microfiber-suede trays",
    description: "Hard-sided travel vanity case featuring removable watch and jewelry compartments, interior mirror, and numbered brass plaque.",
    image: "assets/vanity-trunk.jpg",
    swatches: ["espresso", "burgundy", "emerald"],
    defaultColor: "espresso"
  }
];

const LOOKBOOK_CHAPTERS = [
  {
    chapter: "CHAPTER I — THE GRAND DEPARTURE",
    title: "Heritage Steamer Trunk 90",
    desc: "Built over kiln-dried poplar with hand-riveted antique brass corners and buckled saddle-leather straps. Designed to age with every mile.",
    image: "assets/hero-trunk.jpg",
    productId: "heritage-steamer-trunk"
  },
  {
    chapter: "CHAPTER II — EVENING IN EMERALD",
    title: "The Emerald Satin Evening Clutch",
    desc: "Sculpted 24K gold-plated hardware meets satin-finish calfskin in deep forest emerald, proportioned for black-tie evenings.",
    image: "assets/emerald-clutch.jpg",
    productId: "emerald-evening-clutch"
  },
  {
    chapter: "CHAPTER III — THE ARTISAN'S BENCH",
    title: "The Structured Top-Handle Bag",
    desc: "Cut from full-grain French box calfskin and saddle-stitched by hand with waxed linen thread for generations of daily carry.",
    image: "assets/atelier-craft.jpg",
    productId: "vendome-top-handle"
  }
];

const CRAFT_STAGES = [
  "Only the top 4% of full-grain French calfskin hides are selected, drum-dyed for depth, and rested for six weeks before cutting.",
  "Every hard-sided trunk is built over a kiln-dried poplar and beechwood frame, cured for 18 months to resist warping across climates.",
  "Our master leatherworkers execute 142 hand operations using traditional twin-needle saddle stitching with beeswax-coated linen thread.",
  "Solid brass corners, rivets, and numbered tumbler locks are sand-cast in our private foundry and hand-burnished to a satin sheen."
];

/* Persistent State */
const savedBag = (() => {
  try { return JSON.parse(localStorage.getItem("bellavere_bag") || "[]"); } catch { return []; }
})();
const savedWishlist = (() => {
  try { return JSON.parse(localStorage.getItem("bellavere_wishlist") || "[]"); } catch { return []; }
})();

const state = {
  filter: "all",
  sort: "featured",
  currency: "USD",
  lookbookIdx: 0,
  selectedColors: Object.fromEntries(PRODUCTS.map((p) => [p.id, p.defaultColor])),
  bag: Array.isArray(savedBag) ? savedBag : [],
  wishlist: Array.isArray(savedWishlist) ? savedWishlist : []
};

const saveState = () => {
  try {
    localStorage.setItem("bellavere_bag", JSON.stringify(state.bag));
    localStorage.setItem("bellavere_wishlist", JSON.stringify(state.wishlist));
  } catch {}
};

const formatPrice = (usdAmount) => {
  const cur = CURRENCIES[state.currency] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cur.rate);
  return `${cur.symbol}${converted.toLocaleString("en-US")}`;
};

let toastTimer;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
}

/* Render Product Grid */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  let items = state.filter === "all"
    ? [...PRODUCTS]
    : state.filter === "saved"
      ? PRODUCTS.filter((p) => state.wishlist.includes(p.id))
      : PRODUCTS.filter((p) => p.category === state.filter);

  if (state.sort === "price-asc") items.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") items.sort((a, b) => b.price - a.price);

  if (items.length === 0) {
    grid.innerHTML = `<p class="bag-empty" style="grid-column:1/-1;padding:48px 0;">No saved pieces yet. Tap the heart icon on any piece to save it to your list.</p>`;
    return;
  }

  grid.innerHTML = items.map((product) => {
    const activeColor = state.selectedColors[product.id];
    const isSaved = state.wishlist.includes(product.id);
    const swatchesHtml = product.swatches.map((key) => {
      const c = COLORWAYS[key];
      return `<button class="swatch ${key === activeColor ? "is-active" : ""}" data-product-swatch="${product.id}" data-color="${key}" style="--swatch:${c.hex}" title="${c.name}" type="button" aria-label="Select ${c.name}"></button>`;
    }).join("");

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__media product-card__media--photo">
          <span class="product-card__badge">${product.badge}</span>
          <button class="wishlist-btn ${isSaved ? "is-saved" : ""}" data-wishlist="${product.id}" type="button" aria-label="Save ${product.title}">
            ${isSaved ? "♥" : "♡"}
          </button>
          <img src="${product.image}" alt="${product.title}" loading="lazy" style="${product.imageFilter ? `filter:${product.imageFilter}` : ""}" />
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${product.categoryLabel}</span>
          <h3 class="product-card__title">${product.title}</h3>
          <p class="product-card__desc">${product.description}</p>
          <div class="product-card__swatches">
            ${swatchesHtml}
            <span style="font-size:0.7rem;color:var(--muted);margin-left:4px;">${COLORWAYS[activeColor].name}</span>
          </div>
          <div class="product-card__footer">
            <span class="product-card__price">${formatPrice(product.price)}</span>
            <div class="product-card__actions">
              <button class="mini-btn" data-quick-view="${product.id}" type="button">Details</button>
              <button class="mini-btn mini-btn--primary" data-add-bag="${product.id}" type="button">Add to Bag</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function updateWishlistCounts() {
  const count = state.wishlist.length;
  document.getElementById("wishlistCount").textContent = count;
  document.getElementById("savedTabCount").textContent = count;
}

/* Shopping Bag Logic */
function addToBag(productId, monogram = "") {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const colorKey = state.selectedColors[productId];
  const cleanMono = monogram.trim().toUpperCase();
  const existing = state.bag.find(
    (item) => item.id === productId && item.colorKey === colorKey && (item.monogram || "") === cleanMono
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ id: productId, colorKey, monogram: cleanMono, qty: 1 });
  }
  saveState();
  renderBag();
  openBagDrawer();
  showToast(`Added ${product.title} to your Shopping Bag`);
}

function updateBagQty(index, delta) {
  const item = state.bag[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.bag.splice(index, 1);
  saveState();
  renderBag();
}

function renderBag() {
  const container = document.getElementById("bagItems");
  const countEl = document.getElementById("bagCount");
  const totalEl = document.getElementById("bagTotal");

  const totalQty = state.bag.reduce((sum, i) => sum + i.qty, 0);
  countEl.textContent = totalQty;

  if (state.bag.length === 0) {
    container.innerHTML = `<p class="bag-empty">Your Shopping Bag is currently empty.<br />Explore our Signature Editions to begin.</p>`;
    totalEl.textContent = formatPrice(0);
    document.getElementById("checkoutPanel").hidden = true;
    return;
  }

  let total = 0;
  container.innerHTML = state.bag.map((item, idx) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    if (!product) return "";
    const color = COLORWAYS[item.colorKey] || COLORWAYS.espresso;
    total += product.price * item.qty;
    const monoText = item.monogram ? ` • Monogram: ${item.monogram}` : "";

    return `
      <div class="bag-item">
        <div class="bag-item__thumb"><img src="${product.image}" alt="${product.title}" /></div>
        <div>
          <div class="bag-item__title">${product.title}</div>
          <div class="bag-item__meta">${color.name}${monoText} • ${formatPrice(product.price)}</div>
          <div class="bag-item__controls">
            <div class="qty-box">
              <button type="button" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="mini-btn" data-qty-idx="${idx}" data-qty-delta="${-item.qty}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = formatPrice(total);
}

/* Quick View Modal 2.0 (Colorway + Custom Monogramming) */
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const colorKey = state.selectedColors[productId];
  const color = COLORWAYS[colorKey];

  const modal = document.getElementById("productModal");
  const body = document.getElementById("productModalBody");

  const swatchesHtml = product.swatches.map((key) => {
    const c = COLORWAYS[key];
    return `<button class="swatch ${key === colorKey ? "is-active" : ""}" data-modal-swatch="${key}" style="--swatch:${c.hex}" title="${c.name}" type="button"></button>`;
  }).join("");

  body.innerHTML = `
    <div class="modal-product-grid">
      <div class="product-card__media product-card__media--photo">
        <img src="${product.image}" alt="${product.title}" />
      </div>
      <div>
        <p class="eyebrow">${product.categoryLabel}</p>
        <h3 class="section-title" style="font-size:2.1rem;margin-bottom:10px;">${product.title}</h3>
        <p style="font-size:1.35rem;font-weight:500;margin-bottom:14px;">${formatPrice(product.price)}</p>
        <p style="color:var(--muted);margin-bottom:16px;line-height:1.7;">${product.description}</p>
        <div style="margin-bottom:14px;">
          <span style="font-size:0.64rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--muted);display:block;margin-bottom:8px;">
            Finish: <strong id="modalColorName" style="color:var(--ink);">${color.name}</strong>
          </span>
          <div style="display:flex;gap:8px;">${swatchesHtml}</div>
        </div>
        <div style="margin-bottom:16px;">
          <label for="modalMonogramInput" style="font-size:0.64rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--muted);display:block;margin-bottom:6px;">
            Complimentary Hot-Stamped Initials (Optional)
          </label>
          <input id="modalMonogramInput" type="text" maxlength="4" placeholder="e.g. J.D." style="width:100%;padding:9px 12px;border:1px solid var(--hairline);background:var(--stone);text-transform:uppercase;letter-spacing:0.18em;" />
        </div>
        <div style="border-top:1px solid var(--hairline);padding-top:12px;margin-bottom:20px;font-size:0.78rem;color:var(--muted);display:grid;gap:5px;">
          <div><strong style="color:var(--ink);">Dimensions:</strong> ${product.dimensions}</div>
          <div><strong style="color:var(--ink);">Materials:</strong> ${product.material}</div>
          <div><strong style="color:var(--ink);">Delivery:</strong> Complimentary Insured Express (2–3 Business Days)</div>
        </div>
        <button class="btn btn--gold btn--full" id="modalAcquireBtn" type="button">Add to Shopping Bag</button>
      </div>
    </div>
  `;

  body.querySelectorAll("[data-modal-swatch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextColor = btn.dataset.modalSwatch;
      state.selectedColors[productId] = nextColor;
      body.querySelectorAll("[data-modal-swatch]").forEach((s) => s.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.getElementById("modalColorName").textContent = COLORWAYS[nextColor].name;
      renderProducts();
    });
  });

  document.getElementById("modalAcquireBtn").addEventListener("click", () => {
    const mono = document.getElementById("modalMonogramInput").value;
    addToBag(productId, mono);
    modal.classList.remove("is-open");
  });

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function openBagDrawer() {
  const drawer = document.getElementById("bagDrawer");
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeBagDrawer() {
  const drawer = document.getElementById("bagDrawer");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
}

/* Search Modal */
function renderSearchResults(query = "") {
  const container = document.getElementById("searchResults");
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter((p) =>
    !q ||
    p.title.toLowerCase().includes(q) ||
    p.categoryLabel.toLowerCase().includes(q) ||
    p.material.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    container.innerHTML = `<p style="color:var(--muted);grid-column:1/-1;">No pieces matched "${query}".</p>`;
    return;
  }

  container.innerHTML = matches.map((p) => `
    <button class="search-item" data-search-pick="${p.id}" type="button">
      <img src="${p.image}" alt="${p.title}" />
      <div>
        <div style="font-size:0.65rem;letter-spacing:0.16em;text-transform:uppercase;color:var(--muted);">${p.categoryLabel}</div>
        <div style="font-family:var(--font-display);font-size:1.15rem;">${p.title}</div>
        <div style="font-size:0.84rem;font-weight:500;">${formatPrice(p.price)}</div>
      </div>
    </button>
  `).join("");
}

/* Lookbook Slider */
function renderLookbook() {
  const item = LOOKBOOK_CHAPTERS[state.lookbookIdx];
  document.getElementById("lookbookImg").src = item.image;
  document.getElementById("lookbookImg").alt = item.title;
  document.getElementById("lookbookChapter").textContent = item.chapter;
  document.getElementById("lookbookTitle").textContent = item.title;
  document.getElementById("lookbookDesc").textContent = item.desc;
  document.getElementById("lookbookCounter").textContent = `0${state.lookbookIdx + 1} / 0${LOOKBOOK_CHAPTERS.length}`;
}

/* Client Advisor Responses */
function getAdvisorReply(text) {
  const t = text.toLowerCase();
  if (t.includes("trunk") || t.includes("carry")) {
    return "For cabin travel, The Heritage 50 Weekender ($3,950) is FAA carry-on approved. For home or collector display, the Heritage Steamer Trunk 90 ($18,500) is our flagship.";
  }
  if (t.includes("monogram") || t.includes("lead") || t.includes("stamp")) {
    return "Complimentary hot-stamped initials in 24K Gold, Silver, or Blind Deboss are completed in 24 hours at our New York and Paris ateliers.";
  }
  if (t.includes("care") || t.includes("vachetta") || t.includes("calfskin")) {
    return "Keep natural vachetta dry and away from direct heat; over time it develops a rich honey patina. Store calfskin pieces in their signature flannel dust bag.";
  }
  if (t.includes("cologne") || t.includes("scent") || t.includes("perfume") || t.includes("fragrance")) {
    return "We offer three signature scents: Noir Vetiver ($340) for crisp evening spice, Cedar & Bergamot ($310) for daily wear, and Amber Reserve ($920) with a silk scarf.";
  }
  return "Our Fifth Avenue and Place Vendôme advisors are available for private viewings. You can book directly via Appointments in the top bar.";
}

/* Initialization */
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    document.getElementById("preloader")?.classList.add("is-hidden");
  }, 600);

  renderProducts();
  renderBag();
  updateWishlistCounts();
  renderLookbook();

  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 36);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0 && progress) {
      progress.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }
  }, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

  // Filter & Sort
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filter = btn.dataset.filter;
      renderProducts();
    });
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Currency Switcher
  document.querySelectorAll(".currency-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currency = btn.dataset.currency;
      document.querySelectorAll(".currency-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProducts();
      renderBag();
      showToast(`Currency updated to ${state.currency}`);
    });
  });

  // Lookbook Controls
  const stepLookbook = (delta) => {
    state.lookbookIdx = (state.lookbookIdx + delta + LOOKBOOK_CHAPTERS.length) % LOOKBOOK_CHAPTERS.length;
    renderLookbook();
  };
  document.getElementById("lookbookPrev").addEventListener("click", () => stepLookbook(-1));
  document.getElementById("lookbookNext").addEventListener("click", () => stepLookbook(1));
  document.getElementById("lookbookNextInline").addEventListener("click", () => stepLookbook(1));
  document.getElementById("lookbookShopBtn").addEventListener("click", () => {
    openProductModal(LOOKBOOK_CHAPTERS[state.lookbookIdx].productId);
  });

  // Craftsmanship Stage Tabs
  document.getElementById("craftSteps").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-craft]");
    if (!tab) return;
    document.querySelectorAll(".craft-tab").forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    document.getElementById("craftDetail").textContent = CRAFT_STAGES[Number(tab.dataset.craft)];
  });

  // Saved header shortcut
  document.getElementById("openWishlistBtn").addEventListener("click", () => {
    state.filter = "saved";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.filter === "saved");
    });
    renderProducts();
    document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
  });

  // Departments Jump-to-Filter
  document.querySelectorAll("[data-filter-jump]").forEach((card) => {
    card.addEventListener("click", () => {
      const targetFilter = card.dataset.filterJump;
      state.filter = targetFilter;
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.filter === targetFilter);
      });
      renderProducts();
      document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Product Grid Events
  document.getElementById("productGrid").addEventListener("click", (e) => {
    const wish = e.target.closest("[data-wishlist]");
    if (wish) {
      const id = wish.dataset.wishlist;
      const idx = state.wishlist.indexOf(id);
      if (idx >= 0) {
        state.wishlist.splice(idx, 1);
        showToast("Removed from Saved");
      } else {
        state.wishlist.push(id);
        showToast("Saved to your list");
      }
      saveState();
      updateWishlistCounts();
      renderProducts();
      return;
    }

    const swatch = e.target.closest("[data-product-swatch]");
    if (swatch) {
      const id = swatch.dataset.productSwatch;
      state.selectedColors[id] = swatch.dataset.color;
      renderProducts();
      return;
    }

    const quickView = e.target.closest("[data-quick-view]");
    if (quickView) {
      openProductModal(quickView.dataset.quickView);
      return;
    }

    const addBtn = e.target.closest("[data-add-bag]");
    if (addBtn) {
      addToBag(addBtn.dataset.addBag);
    }
  });

  // Bag Drawer Events
  document.getElementById("openBagBtn").addEventListener("click", openBagDrawer);
  document.getElementById("closeBagBtn").addEventListener("click", closeBagDrawer);
  document.getElementById("closeBagBackdrop").addEventListener("click", closeBagDrawer);

  document.getElementById("bagItems").addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-idx]");
    if (!qtyBtn) return;
    updateBagQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.qtyDelta));
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    const note = document.getElementById("checkoutNote");
    const panel = document.getElementById("checkoutPanel");
    if (state.bag.length === 0) {
      note.textContent = "Your bag is empty. Add a piece to continue.";
      return;
    }
    note.textContent = "";
    panel.hidden = !panel.hidden;
  });

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const orderNum = `BV-${Math.floor(100000 + Math.random() * 900000)}`;
    const wrapped = document.getElementById("waxSealCheck").checked ? "with signature gift box" : "standard packaging";
    document.getElementById("checkoutNote").textContent = `Order ${orderNum} confirmed (${wrapped}). Estimated delivery: 2–3 business days.`;
    document.getElementById("checkoutPanel").hidden = true;
    state.bag = [];
    saveState();
    renderBag();
    e.target.reset();
  });

  // Search Modal
  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("searchInput");
  const openSearch = () => {
    renderSearchResults("");
    searchModal.classList.add("is-open");
    searchModal.setAttribute("aria-hidden", "false");
    setTimeout(() => searchInput.focus(), 100);
  };
  const closeSearch = () => {
    searchModal.classList.remove("is-open");
    searchModal.setAttribute("aria-hidden", "true");
  };

  document.getElementById("openSearchBtn").addEventListener("click", openSearch);
  document.getElementById("mobileSearchBtn").addEventListener("click", () => {
    document.getElementById("mobileNav").classList.remove("is-open");
    openSearch();
  });
  document.querySelectorAll("[data-close-search]").forEach((el) => el.addEventListener("click", closeSearch));
  searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
  document.getElementById("searchResults").addEventListener("click", (e) => {
    const pick = e.target.closest("[data-search-pick]");
    if (!pick) return;
    closeSearch();
    openProductModal(pick.dataset.searchPick);
  });

  // Monogram Studio
  const tagPreview = document.getElementById("leatherTagPreview");
  const initialsInput = document.getElementById("initialsInput");
  const tagOutput = document.getElementById("tagInitialsOutput");

  initialsInput.addEventListener("input", () => {
    tagOutput.textContent = initialsInput.value.trim().toUpperCase() || "B.V.";
  });

  document.getElementById("tagLeatherSwatches").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-leather]");
    if (!btn) return;
    document.querySelectorAll("#tagLeatherSwatches .swatch").forEach((s) => s.classList.remove("is-active"));
    btn.classList.add("is-active");
    tagPreview.dataset.leather = btn.dataset.leather;
  });

  document.getElementById("tagFoilSwatches").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-foil]");
    if (!btn) return;
    document.querySelectorAll("#tagFoilSwatches .foil-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    tagPreview.dataset.foil = btn.dataset.foil;
  });

  document.getElementById("saveTagBtn")?.addEventListener("click", () => {
    const initials = (initialsInput.value.trim().toUpperCase() || "B.V.");
    const shade = tagPreview.dataset.leather || "espresso";
    const foil = tagPreview.dataset.foil || "gold";
    state.selectedColors["heritage-weekender-duffle"] = COLORWAYS[shade] ? shade : "espresso";
    addToBag("heritage-weekender-duffle", `${initials} (${foil})`);
    showToast(`Saved custom ${initials} tag with The Heritage 50 Weekender`);
  });

  // Client Advisor Widget
  const advisorPanel = document.getElementById("advisorPanel");
  const advisorMessages = document.getElementById("advisorMessages");
  const appendAdvisorMsg = (text, who) => {
    const div = document.createElement("div");
    div.className = `advisor-msg advisor-msg--${who}`;
    div.textContent = text;
    advisorMessages.appendChild(div);
    advisorMessages.scrollTop = advisorMessages.scrollHeight;
  };

  document.getElementById("advisorToggleBtn").addEventListener("click", () => {
    advisorPanel.hidden = !advisorPanel.hidden;
  });
  document.getElementById("closeAdvisorBtn").addEventListener("click", () => {
    advisorPanel.hidden = true;
  });
  document.querySelectorAll("[data-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.textContent;
      appendAdvisorMsg(q, "user");
      setTimeout(() => appendAdvisorMsg(getAdvisorReply(q), "bot"), 180);
    });
  });
  document.getElementById("advisorForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("advisorInput");
    const q = input.value.trim();
    if (!q) return;
    appendAdvisorMsg(q, "user");
    input.value = "";
    setTimeout(() => appendAdvisorMsg(getAdvisorReply(q), "bot"), 200);
  });

  // Modals & Escape Key
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const m = document.getElementById("productModal");
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
  });

  const salonModal = document.getElementById("salonModal");
  const openSalon = () => {
    salonModal.classList.add("is-open");
    salonModal.setAttribute("aria-hidden", "false");
  };
  const closeSalon = () => {
    salonModal.classList.remove("is-open");
    salonModal.setAttribute("aria-hidden", "true");
  };

  document.getElementById("openSalonModal").addEventListener("click", openSalon);
  document.getElementById("mobileSalonBtn").addEventListener("click", () => {
    document.getElementById("mobileNav").classList.remove("is-open");
    openSalon();
  });
  document.getElementById("bannerSalonBtn").addEventListener("click", openSalon);
  document.querySelectorAll("[data-close-salon]").forEach((el) => el.addEventListener("click", closeSalon));

  document.getElementById("salonForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("salonConfirm").textContent = "Your private appointment request has been confirmed with our Client Services team.";
    e.target.reset();
  });

  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("newsletterMsg").textContent = "You are now registered on the Bellavere Private Client List.";
    e.target.reset();
  });

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  mobileBtn.addEventListener("click", () => mobileNav.classList.toggle("is-open"));
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileNav.classList.remove("is-open"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.is-open").forEach((m) => {
        m.classList.remove("is-open");
        m.setAttribute("aria-hidden", "true");
      });
      closeBagDrawer();
      advisorPanel.hidden = true;
    }
  });
});
