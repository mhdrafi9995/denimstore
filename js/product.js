/**
 * Denim Store Kochi — Product Details Interactions
 * Handles the 5-photo gallery (thumbnails, prev/next, keyboard arrows, zoom lightbox),
 * set quantity stepper, and dynamic WhatsApp enquiry builder.
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "918590853704";
  const PIECES_PER_SET = 5;

  const productData = {
    brand: "Cross Country",
    name: "Straight Fit Jeans",
    code: "KLC13",
    fabric: "Non Lycra (100% Cotton)",
    sizeRatio: "28-36 (Set of 5)",
    colors: [
      { name: "Light Wash Blue", hex: "#8fb1cc" },
      { name: "Ice Blue", hex: "#b8cfe0" },
      { name: "Mid Indigo", hex: "#4d6d8c" },
      { name: "Dark Indigo", hex: "#28364a" },
      { name: "Charcoal Black", hex: "#262629" },
    ],
    images: [
      { src: "./assets/images/cat-jeans.jpg", label: "Front View" },
      { src: "./assets/images/product-2-side.jpg", label: "Side Profile" },
      { src: "./assets/images/product-3-back.jpg", label: "Back View" },
      { src: "./assets/images/product-4-detail.jpg", label: "Fabric & Stitch Detail" },
      { src: "./assets/images/product-5-folded.jpg", label: "5-Color Wholesale Stack" },
    ],
  };

  /* ---------- Optional URL Code Display ---------- */
  const params = new URLSearchParams(window.location.search);
  const urlCode = params.get("code");
  if (urlCode) {
    productData.code = urlCode.toUpperCase();
    document.querySelectorAll("[data-product-code]").forEach((el) => {
      el.textContent = productData.code;
    });
  }

  /* ---------- State ---------- */
  let currentIndex = 0;
  let sets = 1;

  /* ---------- Gallery Elements ---------- */
  const mainFrame = document.getElementById("pdpMainFrame");
  const mainImg = document.getElementById("pdpMainImg");
  const counterEl = document.getElementById("pdpCounter");
  const captionEl = document.getElementById("pdpCaption");
  const thumbBtns = document.querySelectorAll(".pdp-thumb");
  const prevBtn = document.getElementById("pdpPrevBtn");
  const nextBtn = document.getElementById("pdpNextBtn");
  const zoomBtn = document.getElementById("pdpZoomBtn");

  /* Lightbox */
  const lightbox = document.getElementById("pdpLightbox");
  const lightboxImg = document.getElementById("pdpLightboxImg");
  const lightboxClose = document.getElementById("pdpLightboxClose");
  const lightboxPrev = document.getElementById("pdpLightboxPrev");
  const lightboxNext = document.getElementById("pdpLightboxNext");

  const updateGallery = (index) => {
    const total = productData.images.length;
    currentIndex = (index + total) % total;
    const item = productData.images[currentIndex];

    if (mainImg && mainFrame) {
      mainFrame.classList.remove("is-loaded");
      mainImg.style.opacity = "0";
      setTimeout(() => {
        mainImg.src = item.src;
        mainImg.alt = `${productData.brand} ${productData.name} (${productData.code}) — ${item.label} | Denim Store Kochi`;
        mainImg.title = `${productData.name} — ${item.label}`;
      }, 120);
    }

    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${total}`;
    if (captionEl) captionEl.textContent = item.label;
    if (lightboxImg && lightbox?.classList.contains("is-open")) {
      lightboxImg.src = item.src;
      lightboxImg.alt = `${productData.brand} ${productData.name} (${productData.code}) — ${item.label} | Denim Store Kochi`;
      lightboxImg.title = `${productData.name} — ${item.label}`;
    }

    thumbBtns.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === currentIndex);
      btn.setAttribute("aria-pressed", String(i === currentIndex));
    });
  };

  if (mainImg && mainFrame) {
    const markLoaded = () => {
      mainFrame.classList.add("is-loaded");
      mainImg.style.opacity = "1";
    };
    if (mainImg.complete && mainImg.naturalWidth > 0) {
      markLoaded();
    }
    mainImg.addEventListener("load", markLoaded);
    mainImg.addEventListener("error", markLoaded);
  }

  thumbBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => updateGallery(idx));
  });

  prevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    updateGallery(currentIndex - 1);
  });

  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    updateGallery(currentIndex + 1);
  });

  /* ---------- Lightbox Controls ---------- */
  const openLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    const item = productData.images[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = `${productData.brand} ${productData.name} (${productData.code}) — ${item.label} | Denim Store Kochi`;
    lightboxImg.title = `${productData.name} — ${item.label}`;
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

  mainFrame?.addEventListener("click", openLightbox);
  zoomBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox();
  });
  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => updateGallery(currentIndex - 1));
  lightboxNext?.addEventListener("click", () => updateGallery(currentIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") updateGallery(currentIndex - 1);
    if (e.key === "ArrowRight") updateGallery(currentIndex + 1);
  });

  /* ---------- Quantity Stepper ---------- */
  const qtyDec = document.getElementById("qtyDec");
  const qtyInc = document.getElementById("qtyInc");
  const qtyDisplay = document.getElementById("qtyDisplay");
  const totalPcsEl = document.getElementById("totalPcs");
  const buyerNoteInput = document.getElementById("buyerNote");
  const whatsappBtn = document.getElementById("pdpWhatsappBtn");
  const copyMsgBtn = document.getElementById("copyEnquiryBtn");
  const copyBtnText = document.getElementById("copyBtnText");

  const buildMessage = () => {
    const totalPcs = sets * PIECES_PER_SET;
    const note = buyerNoteInput?.value.trim();
    const lines = [
      `Hi Denim Store Kochi,`,
      `I would like to enquire about wholesale pricing & availability:`,
      ``,
      `• Product: ${productData.brand} ${productData.name}`,
      `• Code: ${productData.code}`,
      `• Fabric: ${productData.fabric}`,
      `• Available Colors: ${productData.colors.length} Shades`,
      `• Size Ratio: ${productData.sizeRatio}`,
      `• Quantity: ${sets} Set${sets > 1 ? "s" : ""} (${totalPcs} Pcs)`,
    ];
    if (note) {
      lines.push(`• Shop / City: ${note}`);
    }
    return lines.join("\n");
  };

  const updateWhatsAppLink = () => {
    if (qtyDisplay) qtyDisplay.textContent = String(sets);
    if (totalPcsEl) {
      const totalPcs = sets * PIECES_PER_SET;
      totalPcsEl.innerHTML = `= <strong>${totalPcs} Pieces</strong> total (${productData.sizeRatio})`;
    }
    if (whatsappBtn) {
      const encoded = encodeURIComponent(buildMessage());
      whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    }
  };

  qtyDec?.addEventListener("click", () => {
    if (sets > 1) {
      sets -= 1;
      updateWhatsAppLink();
    }
  });

  qtyInc?.addEventListener("click", () => {
    if (sets < 100) {
      sets += 1;
      updateWhatsAppLink();
    }
  });

  buyerNoteInput?.addEventListener("input", updateWhatsAppLink);

  copyMsgBtn?.addEventListener("click", async () => {
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      if (copyBtnText) copyBtnText.textContent = "Copied!";
    } catch {
      const ta = document.createElement("textarea");
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      if (copyBtnText) copyBtnText.textContent = "Copied!";
    }
    setTimeout(() => {
      if (copyBtnText) copyBtnText.textContent = "Copy Message";
    }, 1800);
  });

  updateWhatsAppLink();
});
