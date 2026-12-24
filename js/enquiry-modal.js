/**
 * Denim Store Kochi — Wholesale Product Enquiry Modal
 * Opens a clean validated enquiry form for any clicked product, saves directly
 * to existing Supabase table public.enquiries (public publishable key only),
 * prevents duplicate submissions, and opens WhatsApp with a prefilled message
 * after successful submission.
 */

(() => {
  const getConfig = () =>
    window.DS_SUPABASE_CONFIG || {
      url: "https://gidmrvanfebukwqprzvr.supabase.co",
      publishableKey: "sb_publishable_9itJ9JTC_LnEqIbJc8Wf1A_mpIRZcet",
      whatsappNumber: "918590853704",
    };

  const DEDUP_KEY = "dsk_last_enquiries";
  const DEDUP_WINDOW_MS = 60000; // 60-second duplicate guard

  let modalOverlay = null;
  let activeProduct = null;
  let isSubmitting = false;

  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const readRecent = () => {
    try {
      const raw = sessionStorage.getItem(DEDUP_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  };

  const markSubmitted = (fingerprint) => {
    try {
      const recent = readRecent();
      recent[fingerprint] = Date.now();
      sessionStorage.setItem(DEDUP_KEY, JSON.stringify(recent));
    } catch {
      /* ignore storage errors */
    }
  };

  const isDuplicateRecent = (fingerprint) => {
    const recent = readRecent();
    const ts = recent[fingerprint];
    return Boolean(ts && Date.now() - ts < DEDUP_WINDOW_MS);
  };

  const ensureModal = () => {
    if (modalOverlay) return modalOverlay;

    modalOverlay = document.createElement("div");
    modalOverlay.id = "enqModalOverlay";
    modalOverlay.className = "enq-modal-overlay";
    modalOverlay.setAttribute("role", "dialog");
    modalOverlay.setAttribute("aria-modal", "true");
    modalOverlay.setAttribute("aria-hidden", "true");
    modalOverlay.setAttribute("aria-labelledby", "enqModalTitle");

    modalOverlay.innerHTML = `
      <div class="enq-modal">
        <button id="enqCloseBtn" type="button" class="enq-close-btn" aria-label="Close enquiry form">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <p class="typo-eyebrow">Wholesale Enquiry</p>
        <h2 id="enqModalTitle" class="enq-modal-title">Product Enquiry</h2>
        <p class="enq-modal-sub">Fill in your showroom details to submit and continue on WhatsApp.</p>

        <div class="enq-product-chip">
          <div class="enq-product-meta">
            <span class="enq-chip-label">Selected Product</span>
            <strong id="enqProductName" class="enq-chip-name">—</strong>
          </div>
          <span id="enqProductCode" class="enq-chip-code">—</span>
        </div>

        <form id="enqForm" class="enq-form" novalidate>
          <div class="enq-field">
            <label for="enqCustomerName">Customer Name <span class="enq-req">*</span></label>
            <input id="enqCustomerName" name="customer_name" type="text" placeholder="Enter your full name" autocomplete="name" required />
          </div>

          <div class="enq-field">
            <label for="enqMobile">Mobile Number <span class="enq-req">*</span></label>
            <input id="enqMobile" name="mobile" type="tel" placeholder="10-digit WhatsApp / mobile number" autocomplete="tel" inputmode="tel" required />
          </div>

          <div class="enq-field-row">
            <div class="enq-field">
              <label for="enqShopName">Shop Name <span class="enq-req">*</span></label>
              <input id="enqShopName" name="shop_name" type="text" placeholder="Your store / boutique name" autocomplete="organization" required />
            </div>

            <div class="enq-field">
              <label for="enqLocation">Location <span class="enq-req">*</span></label>
              <input id="enqLocation" name="location" type="text" placeholder="City / District" autocomplete="address-level2" required />
            </div>
          </div>

          <div id="enqFeedback" class="enq-feedback" role="status" aria-live="polite"></div>

          <button id="enqSubmitBtn" type="submit" class="enq-submit-btn">
            <svg class="enq-wa-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.04 2a9.96 9.96 0 0 0-8.52 15.16L2 22l4.98-1.31A9.96 9.96 0 1 0 12.04 2Zm0 18.2a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-2.95.78.79-2.88-.2-.3a8.25 8.25 0 1 1 6.86 3.73Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.75 6.75 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.1-.5.12-.11.25-.29.38-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.76 2.68 4.26 3.76.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
            </svg>
            <span id="enqSubmitText">Submit & Open WhatsApp</span>
          </button>
        </form>
      </div>
    `;

    document.body.appendChild(modalOverlay);

    const closeBtn = modalOverlay.querySelector("#enqCloseBtn");
    const form = modalOverlay.querySelector("#enqForm");

    closeBtn?.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
    form?.addEventListener("submit", handleSubmit);

    return modalOverlay;
  };

  const setFeedback = (type, html) => {
    const fb = modalOverlay?.querySelector("#enqFeedback");
    if (!fb) return;
    fb.className = "enq-feedback";
    if (type) fb.classList.add(`is-${type}`);
    fb.innerHTML = html;
  };

  const setSubmittingState = (loading) => {
    isSubmitting = loading;
    const btn = modalOverlay?.querySelector("#enqSubmitBtn");
    const text = modalOverlay?.querySelector("#enqSubmitText");
    if (btn) btn.disabled = loading;
    if (text) text.textContent = loading ? "Submitting..." : "Submit & Open WhatsApp";
  };

  const openModal = (product) => {
    const overlay = ensureModal();
    activeProduct = {
      code: String(product?.code || "N/A").trim() || "N/A",
      name: String(product?.name || "Wholesale Product").trim() || "Wholesale Product",
      brand: String(product?.brand || "").trim(),
      extra: String(product?.extra || "").trim(),
    };

    const nameEl = overlay.querySelector("#enqProductName");
    const codeEl = overlay.querySelector("#enqProductCode");
    const form = overlay.querySelector("#enqForm");
    const locationInput = overlay.querySelector("#enqLocation");

    if (nameEl) {
      nameEl.textContent = activeProduct.brand
        ? `${activeProduct.brand} — ${activeProduct.name}`
        : activeProduct.name;
    }
    if (codeEl) codeEl.textContent = `Code: ${activeProduct.code}`;

    form?.reset();
    if (product?.prefillLocation && locationInput) {
      locationInput.value = product.prefillLocation;
    }
    setFeedback("", "");
    setSubmittingState(false);

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    setTimeout(() => overlay.querySelector("#enqCustomerName")?.focus(), 80);
  };

  const closeModal = () => {
    if (!modalOverlay || isSubmitting) return;
    modalOverlay.classList.remove("is-open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const buildWhatsAppUrl = (payload) => {
    const cfg = getConfig();
    const lines = [
      `Hi Denim Store Kochi,`,
      `I submitted a wholesale product enquiry:`,
      ``,
      `• Product: ${payload.product_name}`,
      `• Code: ${payload.product_code}`,
      `• Customer Name: ${payload.customer_name}`,
      `• Mobile: ${payload.mobile}`,
      `• Shop Name: ${payload.shop_name}`,
      `• Location: ${payload.location}`,
    ];
    if (activeProduct?.extra) {
      lines.push(`• Details: ${activeProduct.extra}`);
    }
    return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const saveToSupabase = async (payload) => {
    const cfg = getConfig();
    const endpoint = `${cfg.url}/rest/v1/enquiries`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: cfg.publishableKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const bodyText = await res.text().catch(() => "");
      let parsed = null;
      try {
        parsed = bodyText ? JSON.parse(bodyText) : null;
      } catch {
        parsed = null;
      }
      const err = new Error(parsed?.message || `Failed to save enquiry (HTTP ${res.status})`);
      err.code = parsed?.code || "";
      err.status = res.status;
      throw err;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !modalOverlay || !activeProduct) return;

    const customer_name = modalOverlay.querySelector("#enqCustomerName")?.value.trim() || "";
    const mobileRaw = modalOverlay.querySelector("#enqMobile")?.value.trim() || "";
    const mobileDigits = mobileRaw.replace(/\D/g, "");
    const shop_name = modalOverlay.querySelector("#enqShopName")?.value.trim() || "";
    const location = modalOverlay.querySelector("#enqLocation")?.value.trim() || "";

    /* Validation */
    if (customer_name.length < 2) {
      setFeedback("error", "Please enter your full name.");
      modalOverlay.querySelector("#enqCustomerName")?.focus();
      return;
    }
    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      setFeedback("error", "Please enter a valid mobile / WhatsApp number (10–15 digits).");
      modalOverlay.querySelector("#enqMobile")?.focus();
      return;
    }
    if (shop_name.length < 2) {
      setFeedback("error", "Please enter your shop name.");
      modalOverlay.querySelector("#enqShopName")?.focus();
      return;
    }
    if (location.length < 2) {
      setFeedback("error", "Please enter your city or location.");
      modalOverlay.querySelector("#enqLocation")?.focus();
      return;
    }

    const fingerprint = `${customer_name.toLowerCase()}|${mobileDigits}|${activeProduct.code.toLowerCase()}`;
    if (isDuplicateRecent(fingerprint)) {
      setFeedback(
        "error",
        "This enquiry was already submitted just now. Please wait a moment before submitting again."
      );
      return;
    }

    const productDisplayName = activeProduct.brand
      ? `${activeProduct.brand} ${activeProduct.name}`
      : activeProduct.name;

    const payload = {
      customer_name,
      mobile: mobileRaw,
      shop_name,
      location,
      product_code: activeProduct.code,
      product_name: productDisplayName,
      status: "New",
    };

    setSubmittingState(true);
    setFeedback("", "");

    try {
      await saveToSupabase(payload);
      markSubmitted(fingerprint);

      const waUrl = buildWhatsAppUrl(payload);
      setFeedback(
        "success",
        `Enquiry submitted successfully! Opening WhatsApp... <a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" class="enq-wa-fallback">Open WhatsApp</a>`
      );

      /* Open WhatsApp with prefilled message */
      window.open(waUrl, "_blank", "noopener,noreferrer");

      const form = modalOverlay.querySelector("#enqForm");
      form?.reset();
    } catch (err) {
      console.warn("[DSEnquiry] Save failed:", err);
      if (err.code === "42501" || err.status === 401 || err.status === 403) {
        setFeedback(
          "error",
          "Database permission required to save enquiries. Please run supabase/enquiries-rls.sql in Supabase SQL Editor."
        );
      } else {
        setFeedback("error", esc(err.message || "Could not submit enquiry. Please try again."));
      }
    } finally {
      setSubmittingState(false);
    }
  };

  /* Delegated click handler for every Enquiry button */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-enquire-btn]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();

    openModal({
      code: btn.dataset.enquireCode || "N/A",
      name: btn.dataset.enquireName || "Wholesale Product",
      brand: btn.dataset.enquireBrand || "",
      extra: btn.dataset.enquireExtra || "",
      prefillLocation: btn.dataset.enquireLocation || "",
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay?.classList.contains("is-open")) {
      closeModal();
    }
  });

  window.DSEnquiry = { open: openModal, close: closeModal };
})();
