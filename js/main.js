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

  /* ---------- 4. Hero Slider Dots ---------- */
  const heroSlides = [
    {
      title: "DENIM THAT<br>DEFINES YOUR<br>STYLE.",
      image: "assets/images/hero-denim.jpg",
      position: "right center",
    },
    {
      title: "CRAFTED FOR<br>EVERYDAY<br>COMFORT.",
      image: "assets/images/hero-denim.jpg",
      position: "82% 45%",
    },
    {
      title: "WHOLESALE<br>QUALITY YOU<br>CAN TRUST.",
      image: "assets/images/hero-denim.jpg",
      position: "76% 55%",
    },
  ];

  const heroTitle = document.getElementById("heroTitle");
  const heroImage = document.getElementById("heroImage");
  const heroDots = document.querySelectorAll(".hero-dot");

  let heroTitleTimer = null;

  const setHeroSlide = (index) => {
    const slide = heroSlides[index];
    if (!slide) return;
    if (heroTitle) {
      clearTimeout(heroTitleTimer);
      heroTitle.style.opacity = "0";
      heroTitleTimer = setTimeout(() => {
        heroTitle.innerHTML = slide.title;
        heroTitle.style.opacity = "1";
      }, 180);
    }
    if (heroImage) {
      heroImage.style.objectPosition = slide.position;
    }
    heroDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-pressed", String(i === index));
    });
  };

  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => setHeroSlide(index));
  });

  /* ---------- 5. Wholesale Enquiry Form (WhatsApp) ---------- */
  const WHATSAPP_NUMBER = "918590853704";
  const enquiryForm = document.getElementById("enquiryForm");
  const enquiryName = document.getElementById("enquiryName");
  const enquiryPhone = document.getElementById("enquiryPhone");
  const enquiryCity = document.getElementById("enquiryCity");
  const enquiryCategory = document.getElementById("enquiryCategory");
  const enquiryMessage = document.getElementById("enquiryMessage");
  const enquiryStatus = document.getElementById("enquiryStatus");

  enquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = enquiryName?.value.trim();
    const phone = enquiryPhone?.value.trim();
    const city = enquiryCity?.value.trim();
    const category = enquiryCategory?.value || "All Wholesale Categories";
    const message = enquiryMessage?.value.trim();

    if (!name || !phone || phone.length < 8) {
      if (enquiryStatus) {
        enquiryStatus.textContent = "Please enter your name and a valid WhatsApp / phone number.";
        enquiryStatus.style.color = "#f87171";
      }
      return;
    }

    const lines = [
      `Hi Denim Store Kochi,`,
      `I would like to send a wholesale enquiry:`,
      ``,
      `• Name / Shop: ${name}`,
      `• Phone: ${phone}`,
      `• Category: ${category}`,
    ];
    if (city) lines.push(`• City / State: ${city}`);
    if (message) lines.push(`• Requirement: ${message}`);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");

    if (enquiryStatus) {
      enquiryStatus.textContent = "Opening WhatsApp with your enquiry details...";
      enquiryStatus.style.color = "#4ade80";
    }
    enquiryForm.reset();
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
