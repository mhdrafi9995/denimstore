/**
 * Denim Store Kochi — Favorites Page Renderer
 * Displays all saved products from localStorage, supports single-item removal,
 * clear all, and bulk WhatsApp enquiry for every saved item in one message.
 */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("favGrid");
  const emptyEl = document.getElementById("favEmpty");
  const countEl = document.getElementById("favCountText");
  const clearBtn = document.getElementById("favClearBtn");
  const bulkBar = document.getElementById("favBulkBar");
  const bulkWaBtn = document.getElementById("favBulkWaBtn");

  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const renderFavorites = () => {
    const api = window.DSFavorites;
    if (!api || !grid) return;

    const items = api.getAll();
    const count = items.length;

    if (countEl) {
      countEl.textContent = `${count} saved style${count !== 1 ? "s" : ""}`;
    }

    if (clearBtn) {
      clearBtn.style.display = count > 0 ? "inline-flex" : "none";
    }

    if (count === 0) {
      grid.innerHTML = "";
      grid.style.display = "none";
      if (emptyEl) emptyEl.style.display = "block";
      if (bulkBar) bulkBar.style.display = "none";
      return;
    }

    grid.style.display = "grid";
    if (emptyEl) emptyEl.style.display = "none";
    if (bulkBar) bulkBar.style.display = "flex";

    /* Build bulk WhatsApp message */
    if (bulkWaBtn) {
      const lines = [
        "Hi Denim Store Kochi,",
        "I would like to enquire about my saved favorite styles:",
        "",
      ];
      items.forEach((item, i) => {
        const fitText = item.fit ? ` (${item.fit})` : "";
        lines.push(`${i + 1}. ${item.name}${fitText} — Code: ${item.code} | MOQ: ${item.moq}`);
      });
      bulkWaBtn.href = `https://wa.me/${api.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    }

    grid.innerHTML = items
      .map((item) => {
        const extraDetails = `Fabric: ${item.fabric}, Ratio: ${item.ratio}, MOQ: ${item.moq}`;
        const fitBadge = item.fit
          ? `<span class="pant-fit-chip">${item.fit}</span>`
          : "";
        return `
          <article class="product-card">
            <div class="product-image-wrap is-loaded">
              ${fitBadge}
              <button
                type="button"
                class="fav-toggle-btn is-favorited"
                data-fav-remove="${item.id}"
                aria-label="Remove ${item.name} from favorites"
                title="Remove from favorites"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M19.5 12.572 12 20l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572Z" />
                </svg>
              </button>
              <a href="${item.url}" aria-label="View ${item.name} details" style="display:block;width:100%;height:100%;">
                <img src="${item.image}" alt="${item.brand} ${item.name} (Code ${item.code}) — Saved Favorite at Denim Store Kochi" title="${item.name} — ${item.code}" loading="lazy" />
              </a>
            </div>
            <div class="product-body">
              ${
                (item.brand || "").toLowerCase().includes("cross country")
                  ? `<div class="brand-logo-row"><img src="./assets/images/cross-country-logo.png" alt="Cross Country — Built for the Journey brand logo" title="Cross Country" class="brand-logo-sm" /><p class="typo-product-brand">${item.brand}</p></div>`
                  : `<p class="typo-product-brand">${item.brand}</p>`
              }
              <h3 class="typo-product-title product-title-gap">
                <a href="${item.url}" class="hover:underline">${item.name}</a>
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
              </div>
              <div class="product-footer">
                <div class="pant-card-links">
                  <a href="${item.url}" class="pant-details-link">View Details</a>
                  <button type="button" class="fav-remove-btn" data-fav-remove="${item.id}">Remove</button>
                </div>
                <button
                  type="button"
                  class="whatsapp-cta-btn"
                  data-enquire-btn
                  data-enquire-code="${esc(item.code)}"
                  data-enquire-name="${esc(item.name)}"
                  data-enquire-brand="${esc(item.brand)}"
                  data-enquire-extra="${esc(extraDetails)}"
                >
                  <span class="whatsapp-cta-label typo-whatsapp-cta">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2a9.96 9.96 0 0 0-8.52 15.16L2 22l4.98-1.31A9.96 9.96 0 1 0 12.04 2Zm0 18.2a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-2.95.78.79-2.88-.2-.3a8.25 8.25 0 1 1 6.86 3.73Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.75 6.75 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.1-.5.12-.11.25-.29.38-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.76 2.68 4.26 3.76.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
                    </svg>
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
      })
      .join("");

    grid.querySelectorAll("[data-fav-remove]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        api.remove(btn.dataset.favRemove);
      });
    });
  };

  clearBtn?.addEventListener("click", () => {
    window.DSFavorites?.clear();
  });

  window.addEventListener("favorites:change", renderFavorites);
  renderFavorites();
});
