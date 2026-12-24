/**
 * Denim Store Kochi — Jeans Sub-Categories Interactive Logic
 * Switches between Wideleg, Straight Fit, Baggy, and Normal Fit,
 * renders matching pants studio photos with wholesale specs & WhatsApp enquiry,
 * syncs URL query param (?fit=...), and provides click-to-zoom lightbox.
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "918590853704";

  const fitMeta = {
    all: {
      title: "All Jeans Fits",
      subtitle: "Browse Wideleg, Straight Fit, Baggy & Normal Fit wholesale styles.",
    },
    wideleg: {
      title: "Wideleg Jeans",
      subtitle: "Relaxed broad-leg silhouettes built for modern streetwear retail.",
    },
    "straight-fit": {
      title: "Straight Fit Jeans",
      subtitle: "Timeless even leg cut with durable non-lycra cotton denim.",
    },
    baggy: {
      title: "Baggy Fit Jeans",
      subtitle: "Roomy, slouchy drape with stacked ankle cuffs in trend washes.",
    },
    "normal-fit": {
      title: "Normal Fit Jeans",
      subtitle: "Everyday regular-cut denim crafted for comfort and repeat demand.",
    },
  };

  /* Pants catalog grouped by fit (hydrated live from Supabase public."Table") */
  let pantsCatalog = [
    /* WIDELEG */
    {
      fit: "wideleg",
      fitLabel: "Wideleg",
      brand: "Cross Country",
      name: "Wideleg Charcoal Wash",
      code: "WL101",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/jeans-wideleg-grey.jpg",
    },
    {
      fit: "wideleg",
      fitLabel: "Wideleg",
      brand: "Cross Country",
      name: "Wideleg Light Wash",
      code: "WL102",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "4 colors",
      image: "./assets/images/cat-jeans.jpg",
    },
    {
      fit: "wideleg",
      fitLabel: "Wideleg",
      brand: "Cross Country",
      name: "Wideleg 5-Shade Stack",
      code: "WL103",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/product-5-folded.jpg",
    },
    {
      fit: "wideleg",
      fitLabel: "Wideleg",
      brand: "Cross Country",
      name: "Wideleg Stitch Detail",
      code: "WL104",
      fabric: "100% Cotton",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/product-4-detail.jpg",
    },

    /* STRAIGHT FIT */
    {
      fit: "straight-fit",
      fitLabel: "Straight Fit",
      brand: "Cross Country",
      name: "Straight Fit Light Wash",
      code: "KLC13",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/cat-jeans.jpg",
    },
    {
      fit: "straight-fit",
      fitLabel: "Straight Fit",
      brand: "Cross Country",
      name: "Straight Fit Dark Indigo",
      code: "SF112",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/jeans-straight-dark.jpg",
    },
    {
      fit: "straight-fit",
      fitLabel: "Straight Fit",
      brand: "Cross Country",
      name: "Straight Fit Side Drape",
      code: "SF114",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/product-2-side.jpg",
    },
    {
      fit: "straight-fit",
      fitLabel: "Straight Fit",
      brand: "Cross Country",
      name: "Straight Fit Back Pocket",
      code: "SF115",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/product-3-back.jpg",
    },

    /* BAGGY */
    {
      fit: "baggy",
      fitLabel: "Baggy",
      brand: "Cross Country",
      name: "Baggy Mid Indigo",
      code: "BG201",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/jeans-baggy-blue.jpg",
    },
    {
      fit: "baggy",
      fitLabel: "Baggy",
      brand: "Cross Country",
      name: "Baggy Faded Black",
      code: "BG202",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "4 colors",
      image: "./assets/images/jeans-baggy-black.jpg",
    },
    {
      fit: "baggy",
      fitLabel: "Baggy",
      brand: "Cross Country",
      name: "Baggy Charcoal Wide",
      code: "BG203",
      fabric: "100% Cotton",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/jeans-wideleg-grey.jpg",
    },
    {
      fit: "baggy",
      fitLabel: "Baggy",
      brand: "Cross Country",
      name: "Baggy Wash Bundle",
      code: "BG204",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/product-5-folded.jpg",
    },

    /* NORMAL FIT */
    {
      fit: "normal-fit",
      fitLabel: "Normal Fit",
      brand: "Cross Country",
      name: "Normal Fit Medium Blue",
      code: "NF301",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/jeans-normal-blue.jpg",
    },
    {
      fit: "normal-fit",
      fitLabel: "Normal Fit",
      brand: "Cross Country",
      name: "Normal Fit Dark Indigo",
      code: "NF302",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/jeans-normal-dark.jpg",
    },
    {
      fit: "normal-fit",
      fitLabel: "Normal Fit",
      brand: "Cross Country",
      name: "Normal Fit Classic Side",
      code: "NF303",
      fabric: "Cotton Twill",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "4 colors",
      image: "./assets/images/product-2-side.jpg",
    },
    {
      fit: "normal-fit",
      fitLabel: "Normal Fit",
      brand: "Cross Country",
      name: "Normal Fit Back View",
      code: "NF304",
      fabric: "Non Lycra",
      ratio: "28-36 (Set of 5)",
      moq: "1 Set = 5 Pcs",
      colors: "5 colors",
      image: "./assets/images/product-3-back.jpg",
    },
  ];

  const fitCards = document.querySelectorAll(".fit-card");
  const fitPills = document.querySelectorAll(".fit-pill");
  const pantsGrid = document.getElementById("jeansPantsGrid");
  const showcaseTitle = document.getElementById("showcaseTitle");
  const showcaseCount = document.getElementById("showcaseCount");
  const showcaseSection = document.getElementById("pantsShowcase");

  /* Lightbox */
  const lightbox = document.getElementById("jeansLightbox");
  const lightboxImg = document.getElementById("jeansLightboxImg");
  const lightboxClose = document.getElementById("jeansLightboxClose");

  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = `${alt} — Denim Store Kochi`;
    lightboxImg.title = alt;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* Mark fit cards shimmer loaded */
  fitCards.forEach((card) => {
    const img = card.querySelector("img");
    if (!img) return;
    const mark = () => card.classList.add("is-loaded");
    if (img.complete && img.naturalWidth > 0) mark();
    else {
      img.addEventListener("load", mark, { once: true });
      img.addEventListener("error", mark, { once: true });
    }
  });

  const renderCardHTML = (item) => {
    const waText = encodeURIComponent(
      `Hi Denim Store Kochi, I would like to enquire about ${item.name} (${item.fitLabel}, Code: ${item.code}).`
    );
    return `
      <article class="product-card">
        <div class="product-image-wrap is-loaded">
          <span class="pant-fit-chip">${item.fitLabel}</span>
          <button
            type="button"
            class="pant-zoom-btn"
            data-zoom-src="${item.image}"
            data-zoom-alt="${item.name} - ${item.fitLabel}"
            aria-label="Zoom ${item.name}"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
            </svg>
          </button>
          <button
            type="button"
            class="fav-toggle-btn fav-below-zoom"
            data-fav-btn
            data-fav-id="jeans-${item.code.toLowerCase()}"
            data-fav-brand="${item.brand}"
            data-fav-name="${item.name}"
            data-fav-code="${item.code}"
            data-fav-fit="${item.fitLabel}"
            data-fav-fabric="${item.fabric}"
            data-fav-ratio="${item.ratio}"
            data-fav-moq="${item.moq}"
            data-fav-colors="${item.colors}"
            data-fav-image="${item.image}"
            data-fav-url="./product.html?code=${encodeURIComponent(item.code)}"
            aria-label="Add ${item.name} to Favorites"
            aria-pressed="false"
          >
            <svg viewBox="0 0 24 24"><path d="M19.5 12.572 12 20l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572Z" /></svg>
          </button>
          <a href="./product.html?code=${encodeURIComponent(item.code)}" aria-label="View ${item.name} details" style="display:block;width:100%;height:100%;">
            <img src="${item.image}" alt="${item.brand} ${item.name} (${item.fitLabel}, Code ${item.code}) — Wholesale at Denim Store Kochi" title="${item.name} — ${item.fitLabel} (${item.code})" loading="lazy" />
          </a>
        </div>
        <div class="product-body">
          <div class="brand-logo-row">
            <img src="./assets/images/cross-country-logo.png" alt="Cross Country — Built for the Journey brand logo" title="Cross Country" class="brand-logo-sm" />
            <p class="typo-product-brand">${item.brand}</p>
          </div>
          <h3 class="typo-product-title product-title-gap">
            <a href="./product.html?code=${encodeURIComponent(item.code)}" class="hover:underline">${item.name}</a>
          </h3>
          <div class="product-specs">
            <div class="product-spec-row">
              <span class="typo-spec-label">Fabric</span>
              <span class="typo-spec-value">${item.fabric}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Size Ratio</span>
              <span class="typo-spec-value">${item.ratio}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">MOQ</span>
              <span class="typo-spec-value">${item.moq}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Code</span>
              <span class="typo-spec-value">${item.code}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Colors</span>
              <span class="typo-spec-value">${item.colors}</span>
            </div>
            ${
              item.stock !== undefined
                ? `<div class="product-spec-row"><span class="typo-spec-label">Stock</span><span class="typo-spec-value" style="color: var(--color-whatsapp);">${item.stock} in stock</span></div>`
                : ""
            }
          </div>
          <div class="product-footer">
            <div class="pant-card-links">
              <p class="typo-product-price-note">Wholesale Price on Enquiry</p>
              <a href="./product.html?code=${encodeURIComponent(item.code)}" class="pant-details-link">Details</a>
            </div>
            <a
              href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}"
              target="_blank"
              rel="noopener noreferrer"
              class="whatsapp-cta-btn"
            >
              <span class="whatsapp-cta-label typo-whatsapp-cta">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2a9.96 9.96 0 0 0-8.52 15.16L2 22l4.98-1.31A9.96 9.96 0 1 0 12.04 2Zm0 18.2a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-2.95.78.79-2.88-.2-.3a8.25 8.25 0 1 1 6.86 3.73Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.75 6.75 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.1-.5.12-.11.25-.29.38-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.76 2.68 4.26 3.76.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
                </svg>
                <span>Enquire on WhatsApp</span>
              </span>
              <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  };

  const setActiveFit = (fitKey, shouldScroll = false) => {
    const validFit = fitMeta[fitKey] ? fitKey : "all";
    const meta = fitMeta[validFit];
    const filtered =
      validFit === "all"
        ? pantsCatalog
        : pantsCatalog.filter((item) => item.fit === validFit);

    fitCards.forEach((card) => {
      const active = card.dataset.fit === validFit;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    fitPills.forEach((pill) => {
      const active = pill.dataset.fit === validFit;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });

    if (showcaseTitle) showcaseTitle.textContent = meta.title;
    if (showcaseCount) {
      showcaseCount.textContent = `${filtered.length} Wholesale Style${filtered.length !== 1 ? "s" : ""} • ${meta.subtitle}`;
    }

    if (pantsGrid) {
      pantsGrid.classList.add("is-switching");
      setTimeout(() => {
        pantsGrid.innerHTML = filtered.map(renderCardHTML).join("");
        pantsGrid.querySelectorAll(".pant-zoom-btn").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openLightbox(btn.dataset.zoomSrc, btn.dataset.zoomAlt);
          });
        });
        window.DSFavorites?.syncButtons();
        pantsGrid.classList.remove("is-switching");
      }, 160);
    }

    /* Keep URL clean and shareable */
    const url = new URL(window.location.href);
    if (validFit === "all") url.searchParams.delete("fit");
    else url.searchParams.set("fit", validFit);
    window.history.replaceState({}, "", url);

    if (shouldScroll && showcaseSection) {
      showcaseSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  fitCards.forEach((card) => {
    card.addEventListener("click", () => {
      setActiveFit(card.dataset.fit, true);
    });
  });

  fitPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setActiveFit(pill.dataset.fit, false);
    });
  });

  /* Update fit card style count badges when live Supabase rows arrive */
  const updateFitCounts = () => {
    fitCards.forEach((card) => {
      const key = card.dataset.fit;
      const count = pantsCatalog.filter((item) => item.fit === key).length;
      const countSpan = card.querySelector(".fit-card-meta span");
      if (countSpan) {
        countSpan.textContent = `${count} Style${count !== 1 ? "s" : ""}`;
      }
    });
  };

  const applySupabaseRows = (rows) => {
    const api = window.DSProducts;
    if (!api || !Array.isArray(rows)) return;
    pantsCatalog = rows.map((p) => ({
      fit: p.fitKey,
      fitLabel: p.fit,
      brand: p.brand,
      name: p.fit,
      code: p.code,
      fabric: p.fabric,
      ratio: p.sizeRatio,
      moq: p.moq,
      colors: p.colors,
      stock: p.stock,
      image: p.image,
    }));
    updateFitCounts();
    const current = new URLSearchParams(window.location.search).get("fit") || "all";
    setActiveFit(current, false);
  };

  const renderSkeletons = (count = 4) => {
    if (!pantsGrid) return;
    const card = `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-box skeleton-img"></div>
        <div class="skeleton-body">
          <div class="skeleton-box skeleton-brand"></div>
          <div class="skeleton-box skeleton-title"></div>
          <div class="skeleton-row"><div class="skeleton-box skeleton-key"></div><div class="skeleton-box skeleton-val"></div></div>
          <div class="skeleton-row"><div class="skeleton-box skeleton-key"></div><div class="skeleton-box skeleton-val"></div></div>
          <div class="skeleton-row"><div class="skeleton-box skeleton-key"></div><div class="skeleton-box skeleton-val"></div></div>
          <div class="skeleton-row"><div class="skeleton-box skeleton-key"></div><div class="skeleton-box skeleton-val"></div></div>
          <div class="skeleton-box skeleton-price"></div>
          <div class="skeleton-box skeleton-btn"></div>
        </div>
      </div>
    `;
    pantsGrid.setAttribute("aria-busy", "true");
    pantsGrid.innerHTML = card.repeat(count);
  };

  /* Initial load from query param — show shimmer while waiting for live Supabase data */
  const params = new URLSearchParams(window.location.search);
  const initialFit = params.get("fit") || "all";

  if (window.DSProducts) {
    renderSkeletons(4);
    if (showcaseCount) showcaseCount.textContent = "Loading live wholesale stock...";

    window.DSProducts.fetchProducts({ includeOutOfStock: false })
      .then((inStock) => {
        pantsGrid?.setAttribute("aria-busy", "false");
        applySupabaseRows(inStock);
      })
      .catch(() => {
        pantsGrid?.setAttribute("aria-busy", "false");
        setActiveFit(initialFit, false);
      });

    window.DSProducts.subscribe(({ inStock }) => {
      pantsGrid?.setAttribute("aria-busy", "false");
      applySupabaseRows(inStock);
    });
  } else {
    setActiveFit(initialFit, false);
  }
});
