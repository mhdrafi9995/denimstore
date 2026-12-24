/**
 * Denim Store Kochi — Product Details Interactions
 * Handles the 5-photo gallery (thumbnails, prev/next, keyboard arrows, zoom lightbox),
 * set quantity stepper, and dynamic WhatsApp enquiry builder.
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "918590853704";
  let piecesPerSet = 5;

  const productData = {
    brand: "Cross Country",
    name: "Straight Fit Jeans",
    code: "KLC13",
    fabric: "Non Lycra (100% Cotton)",
    sizeRatio: "28-36 (Set of 5)",
    moq: "1 Set = 5 Pcs",
    colorsLabel: "5 Shades",
    images: [
      { src: "./assets/images/cat-jeans.jpg", label: "Front View" },
      { src: "./assets/images/product-2-side.jpg", label: "Side Profile" },
      { src: "./assets/images/product-3-back.jpg", label: "Back View" },
      { src: "./assets/images/product-4-detail.jpg", label: "Fabric & Stitch Detail" },
      { src: "./assets/images/product-5-folded.jpg", label: "5-Color Wholesale Stack" },
    ],
  };

  /* Color name → dot hex mapping for display-only chips */
  const resolveColorHex = (name) => {
    const n = String(name || "").toLowerCase().trim();
    if (n.includes("dark blue") || n.includes("navy")) return "#1e3a5f";
    if (n.includes("ice blue") || n.includes("sky")) return "#b8cfe0";
    if (n.includes("light wash") || n.includes("light blue")) return "#8fb1cc";
    if (n.includes("dark indigo")) return "#28364a";
    if (n.includes("mid indigo") || n.includes("indigo")) return "#4d6d8c";
    if (n.includes("blue")) return "#3b6ea5";
    if (n.includes("charcoal")) return "#2f3136";
    if (n.includes("black")) return "#1c1c1e";
    if (n.includes("grey") || n.includes("gray")) return "#7a7d84";
    if (n.includes("beige") || n.includes("khaki") || n.includes("sand") || n.includes("cream")) return "#c8b69e";
    if (n.includes("brown") || n.includes("coffee")) return "#6e4c36";
    if (n.includes("olive") || n.includes("green")) return "#5a6b47";
    if (n.includes("white") || n.includes("ivory")) return "#f2f2f0";
    return "#9ca3af";
  };

  /* Parse pieces per set from MOQ text (e.g. "8 Pcs" -> 8, "1 Set = 5 Pcs" -> 5) */
  const parsePiecesPerSet = (moqText) => {
    const s = String(moqText || "");
    const pcsMatch = s.match(/(\d+)\s*(?:pcs|pc|pieces|piece)/i);
    if (pcsMatch) return Math.max(1, Number(pcsMatch[1]));
    return 5;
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
    const totalPcs = sets * piecesPerSet;
    const note = buyerNoteInput?.value.trim();
    const lines = [
      `Hi Denim Store Kochi,`,
      `I would like to enquire about wholesale pricing & availability:`,
      ``,
      `• Product: ${productData.brand} ${productData.name}`,
      `• Code: ${productData.code}`,
      `• Fabric: ${productData.fabric}`,
      `• Available Colors: ${productData.colorsLabel}`,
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
      const totalPcs = sets * piecesPerSet;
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

  whatsappBtn?.addEventListener("click", (e) => {
    if (!window.DSEnquiry) return;
    e.preventDefault();
    const totalPcs = sets * piecesPerSet;
    window.DSEnquiry.open({
      code: productData.code,
      name: productData.name,
      brand: productData.brand,
      extra: `Fabric: ${productData.fabric}, Ratio: ${productData.sizeRatio}, Qty: ${sets} Set${sets > 1 ? "s" : ""} (${totalPcs} Pcs)`,
      prefillLocation: buyerNoteInput?.value.trim() || "",
    });
  });

  /* ---------- Hydrate Live Product Details from Supabase public."Table" ---------- */
  const applyLiveProduct = (p) => {
    if (!p) return;
    productData.brand = p.brand;
    productData.name = p.fit;
    productData.code = p.code;
    productData.fabric = p.fabric;
    productData.sizeRatio = p.sizeRatio;
    productData.moq = p.moq;
    productData.stock = p.stock;
    productData.colorsLabel = p.colors || "5 Shades";
    piecesPerSet = parsePiecesPerSet(p.moq);

    /* Put live Supabase image_url as primary gallery slide with safe fallback */
    productData.images[0] = { src: p.image, label: "Product Photo" };
    if (mainImg) {
      mainImg.onerror = () => {
        mainImg.onerror = null;
        mainImg.src = "./assets/images/cat-jeans.jpg";
        mainFrame?.classList.add("is-loaded");
        mainImg.style.opacity = "1";
      };
      mainImg.src = p.image;
      mainImg.alt = `${p.brand} ${p.fit} (Code ${p.code}) — Wholesale at Denim Store Kochi`;
      mainImg.title = `${p.brand} ${p.fit} — ${p.code}`;
    }
    const firstThumbImg = document.querySelector(".pdp-thumb img");
    if (firstThumbImg) {
      firstThumbImg.onerror = () => {
        firstThumbImg.onerror = null;
        firstThumbImg.src = "./assets/images/cat-jeans.jpg";
      };
      firstThumbImg.src = p.image;
      firstThumbImg.alt = `${p.brand} ${p.fit} thumbnail`;
      firstThumbImg.title = `${p.fit} — Product Photo`;
    }

    /* Render dynamic display-only color chips from Supabase Colors column */
    const colorSummaryEl = document.getElementById("pdpColorsSummary");
    const colorListEl = document.getElementById("pdpColorList");
    const rawColors = String(p.colors || "").trim();
    if (rawColors && colorListEl && window.DSProducts) {
      const esc = window.DSProducts.escapeHtml;
      if (rawColors.includes(",")) {
        const parts = rawColors
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean);
        if (colorSummaryEl) {
          colorSummaryEl.textContent = `${parts.length} Shade${parts.length !== 1 ? "s" : ""}`;
        }
        colorListEl.innerHTML = parts
          .map(
            (colorName) =>
              `<span class="pdp-color-chip"><span class="pdp-color-dot" style="background-color: ${resolveColorHex(colorName)};"></span>${esc(colorName)}</span>`
          )
          .join("");
      } else {
        if (colorSummaryEl) colorSummaryEl.textContent = rawColors;
        colorListEl.innerHTML = `<span class="pdp-color-chip">${esc(rawColors)}</span>`;
      }
    }

    const brandWrap = document.getElementById("pdpBrandWrap");
    if (brandWrap && window.DSProducts) {
      brandWrap.innerHTML = window.DSProducts.renderBrandHtml(p.brand, true);
    }

    const titleEl = document.getElementById("pdpTitle");
    if (titleEl) titleEl.textContent = p.fit;

    document.querySelectorAll("[data-product-code]").forEach((el) => {
      el.textContent = p.code;
    });

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    setText("pdpSpecFabric", p.fabric);
    setText("pdpSpecFit", p.fit);
    setText("pdpSpecRatio", p.sizeRatio);
    setText("pdpSpecMoq", p.moq);
    setText("pdpSpecColors", p.colors);
    setText("pdpSpecStock", p.isVisible ? (p.stock > 0 ? `${p.stock} Available` : "Available") : "Out of Stock");

    const stockPill = document.getElementById("pdpStockPill");
    const stockText = document.getElementById("pdpStockText");
    if (p.isVisible) {
      if (stockText) stockText.textContent = p.stock > 0 ? `In Stock (${p.stock}) • Wholesale` : "In Stock • Wholesale";
      if (stockPill) {
        stockPill.style.backgroundColor = "";
        stockPill.style.borderColor = "";
        stockPill.style.color = "";
      }
    } else {
      if (stockText) stockText.textContent = "Currently Unavailable";
      if (stockPill) {
        stockPill.style.backgroundColor = "#fef2f2";
        stockPill.style.borderColor = "#fecaca";
        stockPill.style.color = "#dc2626";
      }
    }

    /* Update Favorite button attributes to match live product */
    const favBtn = document.querySelector(".pdp-fav-btn");
    if (favBtn) {
      favBtn.dataset.favId = p.id;
      favBtn.dataset.favBrand = p.brand;
      favBtn.dataset.favName = p.fit;
      favBtn.dataset.favCode = p.code;
      favBtn.dataset.favFit = p.fit;
      favBtn.dataset.favFabric = p.fabric;
      favBtn.dataset.favRatio = p.sizeRatio;
      favBtn.dataset.favMoq = p.moq;
      favBtn.dataset.favColors = p.colors;
      favBtn.dataset.favImage = p.image;
      favBtn.dataset.favUrl = p.url;
      window.DSFavorites?.syncButtons();
    }

    /* Update page title cleanly */
    document.title = `${p.fit} (${p.code}) — Denim Store Kochi`;

    /* Update WhatsApp message button label cleanly */
    const waLabel = whatsappBtn?.querySelector("span");
    if (waLabel) {
      waLabel.textContent = p.isVisible ? "Enquire on WhatsApp" : "Ask Restock on WhatsApp";
    }

    updateWhatsAppLink();
  };

  const pdpSection = document.getElementById("pdpSection");
  const clearPdpLoading = () => {
    pdpSection?.classList.remove("pdp-loading");
  };

  if (window.DSProducts) {
    if (urlCode) {
      window.DSProducts.fetchProductByCode(urlCode)
        .then((found) => {
          if (found) applyLiveProduct(found);
        })
        .catch(() => {
          /* Keeps default view intact on network error */
        })
        .finally(clearPdpLoading);
    } else {
      window.DSProducts.fetchProducts({ includeOutOfStock: false })
        .then((items) => {
          if (items && items.length > 0) applyLiveProduct(items[0]);
        })
        .catch(() => {
          /* Keeps default view intact on network error */
        })
        .finally(clearPdpLoading);
    }

    window.DSProducts.subscribe(({ all, inStock }) => {
      if (urlCode) {
        const updated = all.find((item) => item.code.toLowerCase() === urlCode.toLowerCase());
        if (updated) applyLiveProduct(updated);
      } else if (inStock.length > 0) {
        applyLiveProduct(inStock[0]);
      }
      clearPdpLoading();
    });
  } else {
    clearPdpLoading();
  }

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
