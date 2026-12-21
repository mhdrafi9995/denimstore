/**
 * Denim Store Kochi — Offline / No-Internet Animation Overlay
 * Pure zero-dependency offline detector with animated SVG Wi-Fi waves,
 * retry button, and automatic dismissal when connectivity returns.
 */

(() => {
  let overlay = null;
  let hideTimer = null;

  const buildOverlay = () => {
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.id = "offlineOverlay";
    overlay.className = "offline-overlay";
    overlay.setAttribute("role", "alertdialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-live", "assertive");
    overlay.setAttribute("aria-labelledby", "offlineTitle");

    overlay.innerHTML = `
      <div class="offline-card">
        <div class="offline-icon-wrap" aria-hidden="true">
          <svg class="offline-wifi-svg" viewBox="0 0 64 64" fill="none">
            <path class="offline-arc offline-arc-3" d="M8 25C21.5 12 42.5 12 56 25" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
            <path class="offline-arc offline-arc-2" d="M16 34C25 25.5 39 25.5 48 34" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
            <path class="offline-arc offline-arc-1" d="M24 43C28.5 38.8 35.5 38.8 40 43" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
            <circle class="offline-dot" cx="32" cy="50" r="3.4" fill="currentColor"/>
            <line class="offline-slash" x1="14" y1="14" x2="50" y2="50" stroke="#c8521a" stroke-width="3.4" stroke-linecap="round"/>
          </svg>
        </div>

        <p class="offline-status-row">
          <span class="offline-pulse-dot" aria-hidden="true"></span>
          <span id="offlineStatusText">Waiting for connection</span>
        </p>

        <h2 id="offlineTitle" class="offline-title">No Internet Connection</h2>
        <p class="offline-desc">
          Please check your Wi-Fi or mobile data. This page will reconnect automatically when you're back online.
        </p>

        <button id="offlineRetryBtn" type="button" class="offline-retry-btn">
          <svg class="offline-retry-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          <span id="offlineRetryLabel">Try Again</span>
        </button>
      </div>
    `;

    document.body.appendChild(overlay);

    const retryBtn = overlay.querySelector("#offlineRetryBtn");
    const retryIcon = overlay.querySelector(".offline-retry-icon");
    const retryLabel = overlay.querySelector("#offlineRetryLabel");
    const statusText = overlay.querySelector("#offlineStatusText");

    retryBtn?.addEventListener("click", () => {
      retryIcon?.classList.add("is-spinning");
      if (retryLabel) retryLabel.textContent = "Checking...";
      setTimeout(() => {
        retryIcon?.classList.remove("is-spinning");
        if (navigator.onLine) {
          handleOnline();
        } else {
          if (retryLabel) retryLabel.textContent = "Try Again";
          if (statusText) statusText.textContent = "Still offline — please try again";
        }
      }, 650);
    });

    return overlay;
  };

  const handleOffline = () => {
    clearTimeout(hideTimer);
    const el = buildOverlay();
    el.classList.remove("is-online");
    const statusText = el.querySelector("#offlineStatusText");
    const titleEl = el.querySelector("#offlineTitle");
    const retryLabel = el.querySelector("#offlineRetryLabel");
    if (statusText) statusText.textContent = "Waiting for connection";
    if (titleEl) titleEl.textContent = "No Internet Connection";
    if (retryLabel) retryLabel.textContent = "Try Again";
    requestAnimationFrame(() => {
      el.classList.add("is-open");
    });
    document.body.classList.add("offline-locked");
  };

  const handleOnline = () => {
    if (!overlay || !overlay.classList.contains("is-open")) return;
    overlay.classList.add("is-online");
    const statusText = overlay.querySelector("#offlineStatusText");
    const titleEl = overlay.querySelector("#offlineTitle");
    if (statusText) statusText.textContent = "Connected";
    if (titleEl) titleEl.textContent = "Back Online";

    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      overlay.classList.remove("is-open", "is-online");
      document.body.classList.remove("offline-locked");
    }, 950);
  };

  window.addEventListener("offline", handleOffline);
  window.addEventListener("online", handleOnline);

  document.addEventListener("DOMContentLoaded", () => {
    if (!navigator.onLine) {
      handleOffline();
    }
  });
})();
