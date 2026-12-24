/**
 * Denim Store Kochi — Homepage Dynamic New Arrivals (Supabase)
 * Shows smooth shimmer skeleton cards while waiting for public."Table",
 * then renders live products where Stock > 0 using the exact existing
 * storefront card design, Cross Country logo, favorites, and WhatsApp CTA.
 */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("newArrivalsGrid");
  const api = window.DSProducts;
  if (!grid || !api) return;

  const esc = api.escapeHtml;

  const starSvg =
    '<svg viewBox="0 0 20 20"><path d="M10 1.5l2.47 5 5.53.8-4 3.9.94 5.5L10 14.1l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z"/></svg>';

  const waSvg =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.96 9.96 0 0 0-8.52 15.16L2 22l4.98-1.31A9.96 9.96 0 1 0 12.04 2Zm0 18.2a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-2.95.78.79-2.88-.2-.3a8.25 8.25 0 1 1 6.86 3.73Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.75 6.75 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.1-.5.12-.11.25-.29.38-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.76 2.68 4.26 3.76.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>';

  const renderSkeletons = (count = 4) => {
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
          <div class="skeleton-row"><div class="skeleton-box skeleton-key"></div><div class="skeleton-box skeleton-val"></div></div>
          <div class="skeleton-box skeleton-price"></div>
          <div class="skeleton-box skeleton-btn"></div>
        </div>
      </div>
    `;
    grid.setAttribute("aria-busy", "true");
    grid.innerHTML = card.repeat(count);
  };

  const renderCard = (p) => {
    const imgAlt = `${p.brand} ${p.fit} (Code ${p.code}) — Wholesale at Denim Store Kochi`;
    const imgTitle = `${p.brand} ${p.fit} — ${p.code}`;
    const stockLabel = p.stock > 0 ? `${p.stock} in stock` : "Available";
    const ratingText = p.rating || "5.0";
    const extraDetails = `Fabric: ${p.fabric}, Ratio: ${p.sizeRatio}, MOQ: ${p.moq}`;

    return `
      <article class="product-card" data-sb-code="${esc(p.code)}">
        <div class="product-image-wrap">
          <button
            type="button"
            class="fav-toggle-btn"
            data-fav-btn
            data-fav-id="${esc(p.id)}"
            data-fav-brand="${esc(p.brand)}"
            data-fav-name="${esc(p.fit)}"
            data-fav-code="${esc(p.code)}"
            data-fav-fit="${esc(p.fit)}"
            data-fav-fabric="${esc(p.fabric)}"
            data-fav-ratio="${esc(p.sizeRatio)}"
            data-fav-moq="${esc(p.moq)}"
            data-fav-colors="${esc(p.colors)}"
            data-fav-image="${esc(p.image)}"
            data-fav-url="${esc(p.url)}"
            aria-label="Add ${esc(p.fit)} to Favorites"
            aria-pressed="false"
          >
            <svg viewBox="0 0 24 24"><path d="M19.5 12.572 12 20l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572Z" /></svg>
          </button>
          <a href="${esc(p.url)}" aria-label="View ${esc(p.fit)} details" style="display:block;width:100%;height:100%;">
            <img
              src="${esc(p.image)}"
              alt="${esc(imgAlt)}"
              title="${esc(imgTitle)}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${esc(api.config.defaultImage)}';"
            />
          </a>
        </div>
        <div class="product-body">
          ${api.renderBrandHtml(p.brand, false)}
          <h3 class="typo-product-title product-title-gap">
            <a href="${esc(p.url)}" class="hover:underline">${esc(p.fit)}</a>
          </h3>

          <div class="product-specs">
            <div class="product-spec-row">
              <span class="typo-spec-label">Fabric</span>
              <span class="typo-spec-value">${esc(p.fabric)}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Size Ratio</span>
              <span class="typo-spec-value">${esc(p.sizeRatio)}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">MOQ</span>
              <span class="typo-spec-value">${esc(p.moq)}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Code</span>
              <span class="typo-spec-value">${esc(p.code)}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Colors</span>
              <span class="typo-spec-value">${esc(p.colors)}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Stock</span>
              <span class="typo-spec-value" style="color: var(--color-whatsapp);">${esc(stockLabel)}</span>
            </div>
            <div class="product-spec-row">
              <span class="typo-spec-label">Rating</span>
              <div class="rating-wrap">
                <span class="star-rating" aria-label="${esc(ratingText)} out of 5 stars">${starSvg.repeat(5)}</span>
                <span class="rating-score">${esc(ratingText)}</span>
              </div>
            </div>
          </div>

          <div class="product-footer">
            <p class="typo-product-price-note product-price-gap">Wholesale Price on Enquiry</p>
            <button
              type="button"
              class="whatsapp-cta-btn"
              data-enquire-btn
              data-enquire-code="${esc(p.code)}"
              data-enquire-name="${esc(p.fit)}"
              data-enquire-brand="${esc(p.brand)}"
              data-enquire-extra="${esc(extraDetails)}"
            >
              <span class="whatsapp-cta-label typo-whatsapp-cta">
                ${waSvg}
                <span>Enquire Now</span>
              </span>
              <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  };

  const wireShimmerLoaded = () => {
    grid.querySelectorAll(".product-image-wrap").forEach((wrap) => {
      const img = wrap.querySelector("img");
      if (!img) {
        wrap.classList.add("is-loaded");
        return;
      }
      const mark = () => wrap.classList.add("is-loaded");
      if (img.complete && img.naturalWidth > 0) mark();
      else {
        img.addEventListener("load", mark, { once: true });
        img.addEventListener("error", mark, { once: true });
      }
    });
  };

  const renderProducts = (products) => {
    grid.setAttribute("aria-busy", "false");
    if (!Array.isArray(products) || products.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; border: 1px solid #eceae4; border-radius: 14px; background: #faf9f7;">
          <p class="typo-product-title" style="margin-bottom: 0.4rem;">No Products Currently in Stock</p>
          <p style="font-size: 13px; color: var(--color-text-muted); margin-bottom: 1.25rem;">
            New wholesale lots are updated daily from our Kochi showroom.
          </p>
          <a href="https://wa.me/${api.config.whatsappNumber}?text=${encodeURIComponent("Hi Denim Store Kochi, please share your latest in-stock wholesale catalogue.")}" target="_blank" rel="noopener noreferrer" class="location-btn-primary">
            Enquire on WhatsApp
          </a>
        </div>
      `;
      return;
    }

    grid.innerHTML = products.map(renderCard).join("");
    wireShimmerLoaded();
    window.DSFavorites?.syncButtons();
  };

  const renderErrorState = () => {
    grid.setAttribute("aria-busy", "false");
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; border: 1px solid #eceae4; border-radius: 14px; background: #faf9f7;">
        <p class="typo-product-title" style="margin-bottom: 0.4rem;">Unable to load live stock</p>
        <p style="font-size: 13px; color: var(--color-text-muted); margin-bottom: 1.25rem;">
          Please check your connection and try again.
        </p>
        <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
          <button type="button" id="homeRetryLoadBtn" class="location-btn-primary">Retry</button>
          <a href="https://wa.me/${api.config.whatsappNumber}?text=${encodeURIComponent("Hi Denim Store Kochi, please share your latest in-stock wholesale catalogue.")}" target="_blank" rel="noopener noreferrer" class="location-btn-secondary">Enquire on WhatsApp</a>
        </div>
      </div>
    `;
    document.getElementById("homeRetryLoadBtn")?.addEventListener("click", loadLiveProducts);
  };

  const loadLiveProducts = () => {
    renderSkeletons(4);
    api
      .fetchProducts({ includeOutOfStock: false, force: true })
      .then((inStock) => renderProducts(inStock))
      .catch(() => renderErrorState());
  };

  loadLiveProducts();

  /* Reflect Admin additions, edits, and stock updates live */
  api.subscribe(({ inStock }) => {
    renderProducts(inStock);
  });
});
