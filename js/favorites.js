/**
 * Denim Store Kochi — Shared Favorites / Wishlist Manager
 * Persists favorited products in localStorage across all pages,
 * updates header heart badge, syncs heart button states, and shows subtle toast feedback.
 */

(() => {
  const STORAGE_KEY = "denimstorekochi_favorites";
  const WHATSAPP_NUMBER = "918590853704";

  const readFavorites = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeFavorites = (items) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore storage quota errors */
    }
  };

  /* ---------- Toast Feedback ---------- */
  let toastEl = null;
  let toastTimer = null;

  const ensureToast = () => {
    if (toastEl) return toastEl;
    toastEl = document.createElement("div");
    toastEl.className = "fav-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
    return toastEl;
  };

  const showToast = (message, showLink = true) => {
    const el = ensureToast();
    const onFavoritesPage = window.location.pathname.toLowerCase().endsWith("favorites.html");
    el.innerHTML =
      showLink && !onFavoritesPage
        ? `<span>${message}</span><a href="./favorites.html" class="fav-toast-link">View Favorites</a>`
        : `<span>${message}</span>`;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2400);
  };

  /* ---------- Core Operations ---------- */
  const hasFavorite = (id) => readFavorites().some((item) => item.id === id);

  const toggleFavorite = (product) => {
    const items = readFavorites();
    const index = items.findIndex((item) => item.id === product.id);
    let added = false;

    if (index >= 0) {
      items.splice(index, 1);
      added = false;
    } else {
      items.unshift(product);
      added = true;
    }

    writeFavorites(items);
    updateBadge();
    syncButtons();
    showToast(added ? "Added to Favorites" : "Removed from Favorites", added);

    window.dispatchEvent(
      new CustomEvent("favorites:change", { detail: { items, added, product } })
    );
    return added;
  };

  const removeFavorite = (id) => {
    const items = readFavorites().filter((item) => item.id !== id);
    writeFavorites(items);
    updateBadge();
    syncButtons();
    showToast("Removed from Favorites", false);
    window.dispatchEvent(new CustomEvent("favorites:change", { detail: { items } }));
  };

  const clearFavorites = () => {
    writeFavorites([]);
    updateBadge();
    syncButtons();
    showToast("Cleared all favorites", false);
    window.dispatchEvent(new CustomEvent("favorites:change", { detail: { items: [] } }));
  };

  const updateBadge = () => {
    const count = readFavorites().length;
    document.querySelectorAll(".fav-nav-badge").forEach((badge) => {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.classList.toggle("has-items", count > 0);
    });
  };

  const extractProductFromBtn = (btn) => ({
    id: btn.dataset.favId || btn.dataset.favCode || "unknown",
    brand: btn.dataset.favBrand || "Cross Country",
    name: btn.dataset.favName || "Straight Fit",
    code: btn.dataset.favCode || "KLC13",
    fit: btn.dataset.favFit || "",
    fabric: btn.dataset.favFabric || "Non Lycra",
    ratio: btn.dataset.favRatio || "28-36 (Set of 5)",
    moq: btn.dataset.favMoq || "1 Set = 5 Pcs",
    colors: btn.dataset.favColors || "5 colors",
    image: btn.dataset.favImage || "./assets/images/cat-jeans.jpg",
    url: btn.dataset.favUrl || `./product.html?code=${encodeURIComponent(btn.dataset.favCode || "KLC13")}`,
  });

  const syncButtons = () => {
    document.querySelectorAll("[data-fav-btn]").forEach((btn) => {
      const id = btn.dataset.favId || btn.dataset.favCode;
      const active = hasFavorite(id);
      btn.classList.toggle("is-favorited", active);
      btn.setAttribute("aria-pressed", String(active));
      const labelEl = btn.querySelector("[data-fav-label]");
      if (labelEl) {
        labelEl.textContent = active ? "Saved to Favorites" : "Save to Favorites";
      }
      if (!labelEl) {
        btn.setAttribute("aria-label", active ? "Remove from Favorites" : "Add to Favorites");
        btn.setAttribute("title", active ? "Remove from Favorites" : "Save to Favorites");
      }
    });
  };

  /* Delegated click handler so dynamically rendered cards work automatically */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fav-btn]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(extractProductFromBtn(btn));
  });

  /* Expose shared helper API */
  window.DSFavorites = {
    getAll: readFavorites,
    has: hasFavorite,
    toggle: toggleFavorite,
    remove: removeFavorite,
    clear: clearFavorites,
    count: () => readFavorites().length,
    syncButtons,
    updateBadge,
    whatsappNumber: WHATSAPP_NUMBER,
  };

  document.addEventListener("DOMContentLoaded", () => {
    updateBadge();
    syncButtons();
  });
})();
