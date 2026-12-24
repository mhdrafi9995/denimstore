/**
 * Denim Store Kochi — Main UI Interactions
 * Lightweight vanilla JavaScript for navbar scroll state, mobile drawer,
 * hero slider pagination, search overlay, scroll reveal, and wholesale enquiry form.
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Sticky Header Scroll Shadow ---------- */
  const header = document.getElementById("siteHeader");
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");
  const mobileBackdrop = document.getElementById("mobileBackdrop");

  const toggleMobileMenu = (open) => {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileBackdrop.classList.toggle("hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  mobileMenuBtn?.addEventListener("click", () => toggleMobileMenu(true));
  mobileDrawerClose?.addEventListener("click", () => toggleMobileMenu(false));
  mobileBackdrop?.addEventListener("click", () => toggleMobileMenu(false));

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  /* ---------- 3. Search Overlay Modal ---------- */
  const searchOpenBtn = document.getElementById("searchOpenBtn");
  const searchCloseBtn = document.getElementById("searchCloseBtn");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");

  const toggleSearch = (open) => {
    if (!searchOverlay) return;
    searchOverlay.classList.toggle("is-open", open);
    searchOverlay.setAttribute("aria-hidden", String(!open));
    if (open) {
      setTimeout(() => searchInput?.focus(), 100);
    }
  };

  searchOpenBtn?.addEventListener("click", () => toggleSearch(true));
  searchCloseBtn?.addEventListener("click", () => toggleSearch(false));
  searchOverlay?.addEventListener("click", (e) => {
    if (e.target === searchOverlay) toggleSearch(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleSearch(false);
      toggleMobileMenu(false);
    }
  });

  /* ---------- 4. Hero Slider (Dots + Mobile Swipe + Auto-Slide) ---------- */
  const heroSlides = [
    {
      title: "DENIM THAT<br>DEFINES YOUR<br>STYLE.",
      image: "./assets/images/hero-denim.jpg",
      position: "right center",
      scale: "scale(1)",
      alt: "Men's light-wash oversized denim jacket and straight-fit jeans — Denim Store Kochi wholesale lookbook",
      imgTitle: "Denim That Defines Your Style — Denim Store Kochi",
    },
    {
      title: "CRAFTED FOR<br>EVERYDAY<br>COMFORT.",
      image: "./assets/images/hero-denim.jpg",
      position: "86% 42%",
      scale: "scale(1.06)",
      alt: "Classic everyday comfort denim styling — Denim Store Kochi wholesale menswear",
      imgTitle: "Crafted for Everyday Comfort — Denim Store Kochi",
    },
    {
      title: "WHOLESALE<br>QUALITY YOU<br>CAN TRUST.",
      image: "./assets/images/hero-denim.jpg",
      position: "74% 62%",
      scale: "scale(1.09)",
      alt: "Factory-direct wholesale denim quality from Marine Drive, Kochi — Denim Store Kochi",
      imgTitle: "Wholesale Quality You Can Trust — Denim Store Kochi",
    },
  ];

  const heroSection = document.getElementById("home");
  const heroTitle = document.getElementById("heroTitle");
  const heroImage = document.getElementById("heroImage");
  const heroDots = document.querySelectorAll(".hero-dot");

  let activeSlide = 0;
  let heroTitleTimer = null;
  let autoSlideTimer = null;

  const setHeroSlide = (index, direction = 1) => {
    const total = heroSlides.length;
    activeSlide = (index + total) % total;
    const slide = heroSlides[activeSlide];

    if (heroTitle) {
      clearTimeout(heroTitleTimer);
      heroTitle.style.opacity = "0";
      heroTitle.style.transform = `translateX(${direction * -14}px)`;
      heroTitleTimer = setTimeout(() => {
        heroTitle.innerHTML = slide.title;
        heroTitle.style.transform = `translateX(${direction * 14}px)`;
        requestAnimationFrame(() => {
          heroTitle.style.opacity = "1";
          heroTitle.style.transform = "translateX(0)";
        });
      }, 180);
    }

    if (heroImage) {
      heroImage.style.objectPosition = slide.position;
      heroImage.style.transform = slide.scale;
      heroImage.alt = slide.alt;
      heroImage.title = slide.imgTitle;
    }

    heroDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeSlide);
      dot.setAttribute("aria-pressed", String(i === activeSlide));
    });
  };

  const stopAutoSlide = () => {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  };

  const startAutoSlide = () => {
    if (!heroSection || heroDots.length === 0) return;
    stopAutoSlide();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    autoSlideTimer = setInterval(() => {
      setHeroSlide(activeSlide + 1, 1);
    }, 4500);
  };

  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      const dir = index >= activeSlide ? 1 : -1;
      setHeroSlide(index, dir);
      startAutoSlide();
    });
  });

  /* Touch swipe support for mobile */
  if (heroSection) {
    let touchStartX = 0;
    let touchStartY = 0;

    heroSection.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
        stopAutoSlide();
      },
      { passive: true }
    );

    heroSection.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) setHeroSlide(activeSlide + 1, 1);
          else setHeroSlide(activeSlide - 1, -1);
        }
        startAutoSlide();
      },
      { passive: true }
    );

    heroSection.addEventListener("mouseenter", stopAutoSlide);
    heroSection.addEventListener("mouseleave", startAutoSlide);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAutoSlide();
      else startAutoSlide();
    });

    startAutoSlide();
  }

  /* ---------- 5. Wholesale Enquiry Form (Supabase public.enquiries) ---------- */
  const enquiryForm = document.getElementById("enquiryForm");
  const enquiryName = document.getElementById("enquiryName");
  const enquiryPhone = document.getElementById("enquiryPhone");
  const enquiryCity = document.getElementById("enquiryCity");
  const enquiryCategory = document.getElementById("enquiryCategory");
  const enquiryMessage = document.getElementById("enquiryMessage");
  const enquiryStatus = document.getElementById("enquiryStatus");
  const enquirySubmitBtn = document.getElementById("enquirySubmitBtn");
  const enquirySubmitText = document.getElementById("enquirySubmitText");

  const ENQUIRY_DEDUP_KEY = "dsk_last_home_enquiries";
  const ENQUIRY_DEDUP_WINDOW_MS = 60000; // 60-second duplicate guard
  let isEnquirySubmitting = false;

  const setEnquiryStatus = (text, color) => {
    if (!enquiryStatus) return;
    enquiryStatus.textContent = text;
    enquiryStatus.style.color = color || "";
  };

  const setEnquirySubmitting = (loading) => {
    isEnquirySubmitting = loading;
    if (enquirySubmitBtn) {
      enquirySubmitBtn.disabled = loading;
      enquirySubmitBtn.style.opacity = loading ? "0.7" : "";
      enquirySubmitBtn.style.cursor = loading ? "not-allowed" : "";
    }
    if (enquirySubmitText) {
      enquirySubmitText.textContent = loading ? "Submitting..." : "Submit Enquiry";
    }
  };

  const readRecentEnquiries = () => {
    try {
      const raw = sessionStorage.getItem(ENQUIRY_DEDUP_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  };

  const isDuplicateEnquiry = (fingerprint) => {
    const recent = readRecentEnquiries();
    const ts = recent[fingerprint];
    return Boolean(ts && Date.now() - ts < ENQUIRY_DEDUP_WINDOW_MS);
  };

  const markEnquirySubmitted = (fingerprint) => {
    try {
      const recent = readRecentEnquiries();
      recent[fingerprint] = Date.now();
      sessionStorage.setItem(ENQUIRY_DEDUP_KEY, JSON.stringify(recent));
    } catch {
      /* ignore storage errors */
    }
  };

  enquiryForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isEnquirySubmitting) return;

    const shop_name = enquiryName?.value.trim() || "";
    const mobile = enquiryPhone?.value.trim() || "";
    const mobileDigits = mobile.replace(/\D/g, "");
    const location = enquiryCity?.value.trim() || "";
    const category = enquiryCategory?.value.trim() || "";
    const requirement = enquiryMessage?.value.trim() || "";

    if (shop_name.length < 2) {
      setEnquiryStatus("Please enter your shop name.", "#f87171");
      enquiryName?.focus();
      return;
    }
    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      setEnquiryStatus("Please enter a valid mobile number (10–15 digits).", "#f87171");
      enquiryPhone?.focus();
      return;
    }
    if (location.length < 2) {
      setEnquiryStatus("Please enter your city / state.", "#f87171");
      enquiryCity?.focus();
      return;
    }
    if (!category) {
      setEnquiryStatus("Please select a wholesale category.", "#f87171");
      enquiryCategory?.focus();
      return;
    }

    const fingerprint = `${shop_name.toLowerCase()}|${mobileDigits}|${location.toLowerCase()}|${category.toLowerCase()}`;
    if (isDuplicateEnquiry(fingerprint)) {
      setEnquiryStatus(
        "This enquiry was already submitted just now. Please wait a moment before submitting again.",
        "#f87171"
      );
      return;
    }

    const cfg = window.DS_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.publishableKey) {
      setEnquiryStatus("Enquiry service is temporarily unavailable. Please try again later.", "#f87171");
      return;
    }

    /* Map exact columns; status = 'New'; created_at uses database default */
    const payload = {
      shop_name,
      mobile,
      location,
      category,
      requirement: requirement || null,
      status: "New",
    };

    setEnquirySubmitting(true);
    setEnquiryStatus("Submitting your enquiry...", "#9a9a9e");

    try {
      const res = await fetch(`${cfg.url}/rest/v1/enquiries`, {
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
        const err = new Error(parsed?.message || `Failed to submit enquiry (HTTP ${res.status})`);
        err.code = parsed?.code || "";
        err.status = res.status;
        throw err;
      }

      markEnquirySubmitted(fingerprint);
      setEnquiryStatus(
        "Enquiry submitted successfully! Our Kochi wholesale desk will contact you shortly.",
        "#4ade80"
      );
      enquiryForm.reset();
    } catch (err) {
      console.warn("[EnquiryForm] Submit failed:", err);
      if (err.code === "42501" || err.status === 401 || err.status === 403) {
        setEnquiryStatus(
          "Database permission required to submit enquiries. Please run supabase/enquiries-rls.sql in Supabase SQL Editor.",
          "#f87171"
        );
      } else {
        setEnquiryStatus(
          err.message || "Could not submit your enquiry. Please try again.",
          "#f87171"
        );
      }
    } finally {
      setEnquirySubmitting(false);
    }
  });

  /* ---------- 6. Subtle Scroll Reveal Animation ---------- */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 7. Copy Showroom Address ---------- */
  const copyAddressBtn = document.getElementById("copyAddressBtn");
  const copyAddressText = document.getElementById("copyAddressText");
  const SHOP_ADDRESS =
    "Denim Store Kochi - Wholesale Showroom, Colombo Junction, Market Rd, near Masjid Noor, Marine Drive, Kochi, Ernakulam, Keralam 682011";

  copyAddressBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SHOP_ADDRESS);
      if (copyAddressText) copyAddressText.textContent = "Copied!";
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SHOP_ADDRESS;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      if (copyAddressText) copyAddressText.textContent = "Copied!";
    }
    setTimeout(() => {
      if (copyAddressText) copyAddressText.textContent = "Copy Address";
    }, 1800);
  });

  /* ---------- 8. Image Shimmer Loading State ---------- */
  document.documentElement.classList.add("js-shimmer");
  const shimmerWrappers = document.querySelectorAll(".category-card, .product-image-wrap");
  shimmerWrappers.forEach((wrap) => {
    const img = wrap.querySelector("img");
    if (!img) {
      wrap.classList.add("is-loaded");
      return;
    }
    const markLoaded = () => wrap.classList.add("is-loaded");
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener("load", markLoaded, { once: true });
      img.addEventListener("error", markLoaded, { once: true });
    }
  });
});
