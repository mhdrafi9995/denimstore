/**
 * Denim Store Kochi â€” Live Instant Search
 * Powers the search overlay modal across every page (index, jeans, product, favorites).
 * Searches categories, jeans fits, product names, codes, fabrics, and brands in real time.
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "918590853704";
  const SEARCH_DELAY_MS = 650; // Brief window so the search Lottie animation plays cleanly
  let activeLottieInstance = null;

  /* Dynamically load official lottie-web player & local JSON data wrapper once */
  const loadScript = (src, attr) =>
    new Promise((resolve) => {
      const existing = document.querySelector(`script[${attr}]`);
      if (existing) {
        if (existing.dataset.loaded === "1") resolve();
        else existing.addEventListener("load", resolve, { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.setAttribute(attr, "true");
      s.addEventListener("load", () => {
        s.dataset.loaded = "1";
        resolve();
      });
      s.addEventListener("error", resolve);
      document.head.appendChild(s);
    });

  const lottieReady = Promise.all([
    window.lottie
      ? Promise.resolve()
      : loadScript("https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js", "data-lottie-web"),
    window.SEARCH_LOTTIE_DATA
      ? Promise.resolve()
      : loadScript("./js/search-animation-data.js", "data-search-lottie-data"),
  ]);

  const searchInput = document.getElementById("searchInput");
  const searchModal = document.querySelector(".search-modal");
  const searchOverlay = document.getElementById("searchOverlay");

  if (!searchInput || !searchModal) return;

  const lottieMarkup = (sizePx = 190) =>
    `<div class="search-lottie-box" data-lottie-mount style="width:${sizePx}px;height:${Math.round(sizePx * 0.78)}px;"></div>`;

  const mountSearchLottie = (container) => {
    if (activeLottieInstance) {
      try {
        activeLottieInstance.destroy();
      } catch {
        /* ignore */
      }
      activeLottieInstance = null;
    }
    const target = container.querySelector("[data-lottie-mount]");
    if (!target) return;

    lottieReady.then(() => {
      if (!target.isConnected || !window.lottie) return;
      const config = {
        container: target,
        renderer: "svg",
        loop: true,
        autoplay: true,
      };
      if (window.SEARCH_LOTTIE_DATA) {
        config.animationData = window.SEARCH_LOTTIE_DATA;
      } else {
        config.path = "./assets/animations/search-animation.json";
      }
      activeLottieInstance = window.lottie.loadAnimation(config);
    });
  };

  /* Complete searchable store index (Product entries hydrate live from Supabase) */
  let searchIndex = [
    /* Categories & Fits */
    {
      type: "Category",
      title: "Jeans Collection",
      meta: "Wideleg â€¢ Straight Fit â€¢ Baggy â€¢ Normal Fit",
      keywords: "jeans denim pants wholesale wideleg straight baggy normal",
      image: "./assets/images/cat-jeans.jpg",
      url: "./jeans.html",
    },
    {
      type: "Fit",
      title: "Wideleg Jeans",
      meta: "4 Styles â€¢ Relaxed broad-leg silhouette",
      keywords: "wideleg wide leg jeans denim loose relaxed",
      image: "./assets/images/jeans-wideleg-grey.jpg",
      url: "./jeans.html?fit=wideleg",
    },
    {
      type: "Fit",
      title: "Straight Fit Jeans",
      meta: "4 Styles â€¢ Classic even-cut denim",
      keywords: "straight fit jeans denim classic klc13",
      image: "./assets/images/cat-jeans.jpg",
      url: "./jeans.html?fit=straight-fit",
    },
    {
      type: "Fit",
      title: "Baggy Jeans",
      meta: "4 Styles â€¢ Loose streetwear drape",
      keywords: "baggy fit jeans denim streetwear loose oversized",
      image: "./assets/images/jeans-baggy-blue.jpg",
      url: "./jeans.html?fit=baggy",
    },
    {
      type: "Fit",
      title: "Normal Fit Jeans",
      meta: "4 Styles â€¢ Everyday regular comfort",
      keywords: "normal regular fit jeans denim classic",
      image: "./assets/images/jeans-normal-blue.jpg",
      url: "./jeans.html?fit=normal-fit",
    },
    {
      type: "Category",
      title: "Linen Collection",
      meta: "216 Items â€¢ Breathable summer menswear",
      keywords: "linen shirt pant trousers summer olive white",
      image: "./assets/images/cat-linen.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Shorts",
      meta: "89 Items â€¢ Chino & casual shorts",
      keywords: "shorts chino cream beige summer casual",
      image: "./assets/images/cat-shorts.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Cotton Pant",
      meta: "62 Items â€¢ Smart casual cotton chinos",
      keywords: "cotton pant chino trouser grey stone khaki",
      image: "./assets/images/cat-cotton.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Armani Trouser",
      meta: "145 Items â€¢ Pleated luxury trousers",
      keywords: "armani trouser pleated black formal luxury",
      image: "./assets/images/cat-armani.jpg",
      url: "./index.html#categories",
    },
    {
      type: "Category",
      title: "Formal Wear",
      meta: "94 Items â€¢ Tailored office trousers",
      keywords: "formal trouser pant brown office tailored",
      image: "./assets/images/cat-formal.jpg",
      url: "./index.html#categories",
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
  let searchTimer = null;

  const renderResults = (rawQuery) => {
    const query = rawQuery.trim().toLowerCase();

    if (!query) {
      if (activeLottieInstance) {
        try { activeLottieInstance.destroy(); } catch { /* ignore */ }
        activeLottieInstance = null;
      }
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
          ${lottieMarkup(200)}
          <p>No matches found for "<strong>${escapeHtml(rawQuery.trim())}</strong>"</p>
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener noreferrer" class="search-empty-wa">
            Ask on WhatsApp â†’
          </a>
        </div>
      `;
      mountSearchLottie(resultsWrap);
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
            <img src="${item.image}" alt="${escapeHtml(item.title)} â€” ${escapeHtml(item.type)} | Denim Store Kochi" title="${escapeHtml(item.title)}" class="search-result-thumb" />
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

  const triggerSearch = (rawQuery) => {
    clearTimeout(searchTimer);
    const query = rawQuery.trim();

    if (!query) {
      if (activeLottieInstance) {
        try { activeLottieInstance.destroy(); } catch { /* ignore */ }
        activeLottieInstance = null;
      }
      resultsWrap.innerHTML = "";
      resultsWrap.classList.remove("has-results");
      currentMatches = [];
      return;
    }

    resultsWrap.classList.add("has-results");
    resultsWrap.innerHTML = `
      <div class="search-loading">
        ${lottieMarkup(210)}
        <p>Searching for "<strong>${escapeHtml(query)}</strong>"...</p>
      </div>
    `;
    mountSearchLottie(resultsWrap);

    searchTimer = setTimeout(() => {
      renderResults(rawQuery);
    }, SEARCH_DELAY_MS);
  };

  searchInput.addEventListener("input", () => {
    triggerSearch(searchInput.value);
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      clearTimeout(searchTimer);
      renderResults(searchInput.value);
      if (currentMatches.length > 0) {
        e.preventDefault();
        window.location.href = currentMatches[0].url;
      }
    }
  });

  /* Make quick tags inside search modal fill the search box & show animated search */
  searchModal.querySelectorAll(".search-tag").forEach((tag) => {
    tag.addEventListener("click", (e) => {
      e.preventDefault();
      const label = tag.textContent.trim();
      searchInput.value = label;
      triggerSearch(label);
      searchInput.focus();
    });
  });

  /* Hydrate live Supabase in-stock products into instant search */
  const mergeLiveSearchProducts = (inStock) => {
    if (!Array.isArray(inStock)) return;
    const baseEntries = searchIndex.filter((item) => item.type !== "Product");
    const liveEntries = inStock.map((p) => ({
      type: "Product",
      title: `${p.brand} ${p.fit}`,
      meta: `${p.code} â€¢ ${p.fabric} â€¢ ${p.sizeRatio}${p.stock > 0 ? ` â€¢ ${p.stock} in stock` : ""}`,
      keywords: `${p.brand} ${p.fit} ${p.code} ${p.fabric} ${p.sizeRatio} ${p.moq} ${p.colors} jeans wholesale`,
      image: p.image,
      url: p.url,
    }));
    searchIndex = [...baseEntries, ...liveEntries];
  };

  if (window.DSProducts) {
    window.DSProducts.fetchProducts({ includeOutOfStock: false })
      .then(mergeLiveSearchProducts)
      .catch(() => {
        /* Keep existing search index until public read RLS is applied */
      });

    window.DSProducts.subscribe(({ inStock }) => {
      mergeLiveSearchProducts(inStock);
    });
  }

  /* Close search overlay resets stale input only when reopened cleanly */
  searchOverlay?.addEventListener("click", (e) => {
    if (e.target.closest(".search-result-item")) {
      searchOverlay.classList.remove("is-open");
      searchOverlay.setAttribute("aria-hidden", "true");
    }
  });
});
