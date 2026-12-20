/**
 * Denim Store Kochi — Live Instant Search
 * Powers the search overlay modal across every page (index, jeans, product, favorites).
 * Searches categories, jeans fits, product names, codes, fabrics, and brands in real time.
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "918590853704";
  const searchInput = document.getElementById("searchInput");
  const searchModal = document.querySelector(".search-modal");
  const searchOverlay = document.getElementById("searchOverlay");

  if (!searchInput || !searchModal) return;

  /* Complete searchable store index */
  const searchIndex = [
    /* Categories & Fits */
    {
      type: "Category",
      title: "Jeans Collection",
      meta: "Wideleg • Straight Fit • Baggy • Normal Fit",
      keywords: "jeans denim pants wholesale wideleg straight baggy normal",
      image: "./assets/images/cat-jeans.jpg",
      url: "./jeans.html",
    },
    {
      type: "Fit",
      title: "Wideleg Jeans",
      meta: "4 Styles • Relaxed broad-leg silhouette",
      keywords: "wideleg wide leg jeans denim loose relaxed",
      image: "./assets/images/jeans-wideleg-grey.jpg",
      url: "./jeans.html?fit=wideleg",
    },
    {
      type: "Fit",
      title: "Straight Fit Jeans",
      meta: "4 Styles • Classic even-cut denim",
      keywords: "straight fit jeans denim classic klc13",
      image: "./assets/images/cat-jeans.jpg",
      url: "./jeans.html?fit=straight-fit",
    },
    {
      type: "Fit",
      title: "Baggy Jeans",
      meta: "4 Styles • Loose streetwear drape",
      keywords: "baggy fit jeans denim streetwear loose oversized",
      image: "./assets/images/jeans-baggy-blue.jpg",
      url: "./jeans.html?fit=baggy",
    },
    {
      type: "Fit",
      title: "Normal Fit Jeans",
      meta: "4 Styles • Everyday regular comfort",
      keywords: "normal regular fit jeans denim classic",
      image: "./assets/images/jeans-normal-blue.jpg",
      url: "./jeans.html?fit=normal-fit",
    },
    {
      type: "Category",
      title: "Linen Collection",
      meta: "216 Items • Breathable summer menswear",
      keywords: "linen shirt pant trousers summer olive white",
      image: "./assets/images/cat-linen.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Shorts",
      meta: "89 Items • Chino & casual shorts",
      keywords: "shorts chino cream beige summer casual",
      image: "./assets/images/cat-shorts.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Cotton Pant",
      meta: "62 Items • Smart casual cotton chinos",
      keywords: "cotton pant chino trouser grey stone khaki",
      image: "./assets/images/cat-cotton.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Armani Trouser",
      meta: "145 Items • Pleated luxury trousers",
      keywords: "armani trouser pleated black formal luxury",
      image: "./assets/images/cat-armani.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Formal Wear",
      meta: "94 Items • Tailored office trousers",
      keywords: "formal trouser pant brown office tailored",
      image: "./assets/images/cat-formal.jpg",
      url: "./index.html#categories",
    },

    /* Individual Jeans Styles */
    {
      type: "Product",
      title: "Straight Fit Light Wash",
      meta: "KLC13 • Non Lycra • 28-36 (Set of 5)",
      keywords: "klc13 straight fit light wash blue non lycra cross country jeans",
      image: "./assets/images/cat-jeans.jpg",
      url: "./product.html?code=KLC13",
    },
    {
      type: "Product",
      title: "Straight Fit Dark Indigo",
      meta: "SF112 • Non Lycra • 28-36 (Set of 5)",
      keywords: "sf112 straight fit dark indigo blue non lycra cross country jeans",
      image: "./assets/images/jeans-straight-dark.jpg",
      url: "./product.html?code=SF112",
    },
    {
      type: "Product",
      title: "Wideleg Charcoal Wash",
      meta: "WL101 • Non Lycra • 28-36 (Set of 5)",
      keywords: "wl101 wideleg wide leg charcoal grey black non lycra cross country jeans",
      image: "./assets/images/jeans-wideleg-grey.jpg",
      url: "./product.html?code=WL101",
    },
    {
      type: "Product",
      title: "Wideleg Light Wash",
      meta: "WL102 • Non Lycra • 28-36 (Set of 5)",
      keywords: "wl102 wideleg wide leg light wash blue non lycra jeans",
      image: "./assets/images/cat-jeans.jpg",
      url: "./product.html?code=WL102",
    },
    {
      type: "Product",
      title: "Wideleg 5-Shade Stack",
      meta: "WL103 • Non Lycra • 5 Colors Bundle",
      keywords: "wl103 wideleg stack bundle wholesale colors jeans",
      image: "./assets/images/product-5-folded.jpg",
      url: "./product.html?code=WL103",
    },
    {
      type: "Product",
      title: "Wideleg Stitch Detail",
      meta: "WL104 • 100% Cotton • Non Lycra",
      keywords: "wl104 wideleg stitch detail cotton denim jeans",
      image: "./assets/images/product-4-detail.jpg",
      url: "./product.html?code=WL104",
    },
    {
      type: "Product",
      title: "Baggy Mid Indigo",
      meta: "BG201 • Non Lycra • 28-36 (Set of 5)",
      keywords: "bg201 baggy mid indigo blue loose streetwear jeans",
      image: "./assets/images/jeans-baggy-blue.jpg",
      url: "./product.html?code=BG201",
    },
    {
      type: "Product",
      title: "Baggy Faded Black",
      meta: "BG202 • Non Lycra • 28-36 (Set of 5)",
      keywords: "bg202 baggy faded black graphite charcoal loose jeans",
      image: "./assets/images/jeans-baggy-black.jpg",
      url: "./product.html?code=BG202",
    },
    {
      type: "Product",
      title: "Baggy Charcoal Wide",
      meta: "BG203 • 100% Cotton • 28-36 (Set of 5)",
      keywords: "bg203 baggy charcoal grey wide cotton jeans",
      image: "./assets/images/jeans-wideleg-grey.jpg",
      url: "./product.html?code=BG203",
    },
    {
      type: "Product",
      title: "Baggy Wash Bundle",
      meta: "BG204 • Non Lycra • 5 Colors Bundle",
      keywords: "bg204 baggy wash bundle wholesale colors stack jeans",
      image: "./assets/images/product-5-folded.jpg",
      url: "./product.html?code=BG204",
    },
    {
      type: "Product",
      title: "Normal Fit Medium Blue",
      meta: "NF301 • Non Lycra • 28-36 (Set of 5)",
      keywords: "nf301 normal regular fit medium blue classic jeans",
      image: "./assets/images/jeans-normal-blue.jpg",
      url: "./product.html?code=NF301",
    },
    {
      type: "Product",
      title: "Normal Fit Dark Indigo",
      meta: "NF302 • Non Lycra • 28-36 (Set of 5)",
      keywords: "nf302 normal regular fit dark indigo raw wash jeans",
      image: "./assets/images/jeans-normal-dark.jpg",
      url: "./product.html?code=NF302",
    },
    {
      type: "Product",
      title: "Straight Fit Side Drape",
      meta: "SF114 • Non Lycra • 28-36 (Set of 5)",
      keywords: "sf114 straight fit side drape blue jeans",
      image: "./assets/images/product-2-side.jpg",
      url: "./product.html?code=SF114",
    },
    {
      type: "Product",
      title: "Straight Fit Back Pocket",
      meta: "SF115 • Non Lycra • 28-36 (Set of 5)",
      keywords: "sf115 straight fit back pocket view blue jeans",
      image: "./assets/images/product-3-back.jpg",
      url: "./product.html?code=SF115",
    },
    {
      type: "Product",
      title: "Normal Fit Classic Side",
      meta: "NF303 • Cotton Twill • 28-36 (Set of 5)",
      keywords: "nf303 normal regular fit side cotton twill jeans",
      image: "./assets/images/product-2-side.jpg",
      url: "./product.html?code=NF303",
    },
    {
      type: "Product",
      title: "Normal Fit Back View",
      meta: "NF304 • Non Lycra • 28-36 (Set of 5)",
      keywords: "nf304 normal regular fit back view blue jeans",
      image: "./assets/images/product-3-back.jpg",
      url: "./product.html?code=NF304",
    },
  ];

  /* Create results container inside .search-modal */
  let resultsWrap = searchModal.querySelector(".search-results");
  if (!resultsWrap) {
    resultsWrap = document.createElement("div");
    resultsWrap.className = "search-results";
    resultsWrap.setAttribute("aria-live", "polite");
    searchModal.appendChild(resultsWrap);
  }

  let currentMatches = [];

  const renderResults = (rawQuery) => {
    const query = rawQuery.trim().toLowerCase();

    if (!query) {
      resultsWrap.innerHTML = "";
      resultsWrap.classList.remove("has-results");
      currentMatches = [];
      return;
    }

    const terms = query.split(/\s+/).filter(Boolean);
    const matches = searchIndex.filter((item) => {
      const haystack = `${item.title} ${item.meta} ${item.type} ${item.keywords}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });

    currentMatches = matches;
    resultsWrap.classList.add("has-results");

    if (matches.length === 0) {
      const waText = encodeURIComponent(
        `Hi Denim Store Kochi, I am looking for "${rawQuery.trim()}" in wholesale.`
      );
      resultsWrap.innerHTML = `
        <div class="search-empty">
          <p>No matches found for "<strong>${escapeHtml(rawQuery.trim())}</strong>"</p>
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener noreferrer" class="search-empty-wa">
            Ask on WhatsApp →
          </a>
        </div>
      `;
      return;
    }

    const shown = matches.slice(0, 7);
    const countText =
      matches.length > 7
        ? `Showing 7 of ${matches.length} results`
        : `${matches.length} result${matches.length !== 1 ? "s" : ""}`;

    resultsWrap.innerHTML = `
      <p class="search-results-count">${countText}</p>
      <div class="search-results-list">
        ${shown
          .map(
            (item) => `
          <a href="${item.url}" class="search-result-item">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" class="search-result-thumb" />
            <div class="search-result-info">
              <div class="search-result-title-row">
                <span class="search-result-title">${escapeHtml(item.title)}</span>
                <span class="search-result-type">${item.type}</span>
              </div>
              <p class="search-result-meta">${escapeHtml(item.meta)}</p>
            </div>
            <svg class="search-result-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        `
          )
          .join("")}
      </div>
    `;
  };

  const escapeHtml = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  searchInput.addEventListener("input", () => {
    renderResults(searchInput.value);
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && currentMatches.length > 0) {
      e.preventDefault();
      window.location.href = currentMatches[0].url;
    }
  });

  /* Make quick tags inside search modal fill the search box & show live results */
  searchModal.querySelectorAll(".search-tag").forEach((tag) => {
    tag.addEventListener("click", (e) => {
      e.preventDefault();
      const label = tag.textContent.trim();
      searchInput.value = label;
      renderResults(label);
      searchInput.focus();
    });
  });

  /* Close search overlay resets stale input only when reopened cleanly */
  searchOverlay?.addEventListener("click", (e) => {
    if (e.target.closest(".search-result-item")) {
      searchOverlay.classList.remove("is-open");
      searchOverlay.setAttribute("aria-hidden", "true");
    }
  });
});
