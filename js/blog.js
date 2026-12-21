/**
 * Denim Store Kochi — Blog Filter & Article Reader Logic
 * Filters editorial posts by category and opens a clean full-article reading modal
 * with direct WhatsApp wholesale enquiry.
 */

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "918590853704";

  const articles = [
    {
      id: "featured-denim-trends-2026",
      category: "Store Trends",
      categoryKey: "trends",
      title: "Top 4 Denim Fits Driving Kerala Wholesale Sales in 2026",
      date: "Dec 2026",
      readTime: "5 min read",
      image: "./assets/images/hero-denim.jpg",
      excerpt:
        "Why Wideleg, Baggy, Straight Fit, and Normal Fit are dominating menswear retail shelves — and how to balance your set ratios.",
      body: [
        "Across Kerala's fast-growing menswear boutiques and town-center showrooms, denim buyers are shifting clearly away from ultra-skinny cuts toward relaxed, breathable silhouettes with authentic cotton texture.",
        "<h4>1. Wideleg & Baggy Lead Youth Demand</h4>",
        "College towns and urban retail counters across Kochi, Kozhikode, and Thrissur are seeing strong repeat movement in Wideleg charcoal and mid-indigo Baggy washes. Stocking at least 20–30% of your denim rack in looser cuts keeps younger buyers coming back.",
        "<h4>2. Straight Fit & Normal Fit Anchor Daily Sales</h4>",
        "Classic non-lycra Straight Fit (like our KLC13 series) and everyday Normal Fit dark indigo remain the highest-volume sellers across all age groups — ideal for steady year-round cash flow and repeat sizing.",
        "<h4>3. Balance Your 28–36 Size Ratios</h4>",
        "Wholesale sets of 5 (28, 30, 32, 34, 36) simplify inventory while ensuring your fast-moving middle sizes (30, 32, 34) never run out mid-weekend.",
      ],
    },
    {
      id: "fit-comparison-guide",
      category: "Denim Fits",
      categoryKey: "fits",
      title: "Wideleg vs Baggy vs Straight Fit: A Buyer's Quick Guide",
      date: "Dec 2026",
      readTime: "4 min read",
      image: "./assets/images/jeans-wideleg-grey.jpg",
      excerpt:
        "Clear differences in thigh room, ankle hem opening, and drape so your store staff can recommend the right cut instantly.",
      body: [
        "Many retail customers ask for 'baggy' when they actually prefer a clean 'wideleg', or ask for 'normal' when 'straight fit' gives them a sharper look. Here is a practical breakdown for your counter team.",
        "<h4>Wideleg</h4>",
        "Offers a relaxed seat with a consistently broad, flowing leg from knee to hem. Looks sharp styled with oversized shirts or chunky white sneakers.",
        "<h4>Baggy Fit</h4>",
        "Built with extra room through the thigh and hip, slightly relaxed taper at the bottom creating soft streetwear stacking above the shoe.",
        "<h4>Straight Fit</h4>",
        "Even width from knee to ankle — timeless, versatile, and flattering on almost every body type.",
      ],
    },
    {
      id: "non-lycra-cotton-denim",
      category: "Fabric Care",
      categoryKey: "fabric",
      title: "Understanding Non-Lycra 100% Cotton Denim Quality",
      date: "Nov 2026",
      readTime: "3 min read",
      image: "./assets/images/product-4-detail.jpg",
      excerpt:
        "What to inspect in twill weave, brass rivets, stitching tension, and enzyme wash finishing before stocking bulk lots.",
      body: [
        "Heavyweight non-lycra cotton denim is prized for holding its silhouette wash after wash without sagging at the knees or pockets.",
        "<h4>Check the Twill & Contrast Stitching</h4>",
        "Tight diagonal twill weaves feel firm and structured in hand. Inspect pocket corners for clean bar-tacks, reinforced brass rivets, and even tobacco-tan stitching.",
        "<h4>Care Advice for Customers</h4>",
        "Recommend cold gentle washes inside-out and shade drying to preserve indigo tone and crisp fabric drape for years.",
      ],
    },
    {
      id: "set-ratio-profit",
      category: "Wholesale Guide",
      categoryKey: "wholesale",
      title: "How 28–36 Set Ratios Maximize Retail Profit",
      date: "Nov 2026",
      readTime: "4 min read",
      image: "./assets/images/product-5-folded.jpg",
      excerpt:
        "Why buying organized 5-piece wholesale sets keeps dead stock low and simplifies restocking for growing menswear stores.",
      body: [
        "Instead of over-ordering single sizes, structured 1 Set = 5 Pcs packs (28, 30, 32, 34, 36) allow retailers to test new washes and fits with lower capital risk.",
        "<h4>Faster Display Turnaround</h4>",
        "A complete size run lets you hang one hero shade immediately and test buyer response within 7–10 days before scaling up to 10+ sets for peak festival seasons.",
        "<h4>Consistent Shade Matching</h4>",
        "Every set from our Kochi showroom is checked wash-wise and packed together so color tones remain consistent across every piece.",
      ],
    },
    {
      id: "linen-armani-demand",
      category: "Store Trends",
      categoryKey: "trends",
      title: "Linen & Armani Trousers: Smart Casual Demand in Kochi",
      date: "Oct 2026",
      readTime: "3 min read",
      image: "./assets/images/cat-linen.jpg",
      excerpt:
        "Warm coastal weather makes breathable linen sets and pleated Armani trousers fast add-on sales beside denim.",
      body: [
        "Humid Kerala climates naturally drive strong demand for airy, lightweight bottom wear alongside classic jeans.",
        "<h4>Cross-Sell Beyond Denim</h4>",
        "Pairing olive linen shirts with crisp off-white trousers or displaying black pleated Armani pants beside basic tees raises average bill value effortlessly during wedding and festive seasons.",
      ],
    },
    {
      id: "dark-indigo-straight",
      category: "Denim Fits",
      categoryKey: "fits",
      title: "Styling Dark Indigo Straight Fit Jeans for Everyday Wear",
      date: "Oct 2026",
      readTime: "3 min read",
      image: "./assets/images/jeans-straight-dark.jpg",
      excerpt:
        "Simple mannequin pairing ideas that move dark indigo straight-fit denim from smart office Fridays to weekend outings.",
      body: [
        "Dark indigo straight-fit denim bridges the gap between formal trousers and casual jeans — making it one of the easiest styles to merchandise.",
        "<h4>3 Proven Display Pairings</h4>",
        "Pair with a crisp white cotton tee and minimalist leather sneakers for clean minimal appeal, a pale tucked dress shirt for smart-casual buyers, or an open denim jacket for classic double-denim style.",
      ],
    },
    {
      id: "first-bulk-order-tips",
      category: "Wholesale Guide",
      categoryKey: "wholesale",
      title: "5 Quick Tips Before Placing Your First Bulk Order",
      date: "Sep 2026",
      readTime: "4 min read",
      image: "./assets/images/cat-formal.jpg",
      excerpt:
        "From picking MOQ quantities and comparing wash shades to transport dispatch timelines from our Marine Drive showroom.",
      body: [
        "Ordering wholesale menswear for the first time is straightforward when you shortlist fits, shades, and quantities upfront.",
        "<h4>Quick Checklist</h4>",
        "1. Shortlist your top 3–4 codes using the Favorites page.<br>2. Confirm fabric type (Non Lycra / Cotton Twill / Linen).<br>3. Verify size ratio (28–36 Set of 5) and MOQ.<br>4. Ask for live showroom video or shade photos on WhatsApp.<br>5. Confirm transport hub and GST billing details for smooth 24–48 hr dispatch from Kochi.",
      ],
    },
  ];

  const grid = document.getElementById("blogGrid");
  const filterPills = document.querySelectorAll(".blog-filter-pill");
  const modalOverlay = document.getElementById("blogModalOverlay");
  const modalClose = document.getElementById("blogModalClose");
  const modalImg = document.getElementById("blogModalImg");
  const modalTag = document.getElementById("blogModalTag");
  const modalTitle = document.getElementById("blogModalTitle");
  const modalMeta = document.getElementById("blogModalMeta");
  const modalContent = document.getElementById("blogModalContent");
  const modalWaBtn = document.getElementById("blogModalWaBtn");

  const gridArticles = articles.slice(1);

  const renderCard = (a) => `
    <article class="blog-card">
      <div class="blog-card-img-wrap">
        <img src="${a.image}" alt="${a.title} — Denim Store Kochi Journal" title="${a.title}" loading="lazy" />
      </div>
      <div class="blog-card-body">
        <div class="blog-card-top">
          <span class="blog-tag">${a.category}</span>
          <span class="blog-card-date">${a.date}</span>
        </div>
        <h3 class="blog-card-title">${a.title}</h3>
        <p class="blog-card-excerpt">${a.excerpt}</p>
        <div class="blog-card-footer">
          <button type="button" class="blog-card-link" data-read-id="${a.id}">
            <span>Read Article</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <span class="blog-read-time">${a.readTime}</span>
        </div>
      </div>
    </article>
  `;

  const renderGrid = (filterKey) => {
    if (!grid) return;
    const filtered =
      filterKey === "all"
        ? gridArticles
        : gridArticles.filter((a) => a.categoryKey === filterKey);

    grid.classList.add("is-switching");
    setTimeout(() => {
      grid.innerHTML = filtered.map(renderCard).join("");
      grid.querySelectorAll("[data-read-id]").forEach((btn) => {
        btn.addEventListener("click", () => openArticle(btn.dataset.readId));
      });
      grid.classList.remove("is-switching");
    }, 150);
  };

  const openArticle = (id) => {
    const article = articles.find((a) => a.id === id);
    if (!article || !modalOverlay) return;

    if (modalImg) {
      modalImg.src = article.image;
      modalImg.alt = `${article.title} — Denim Store Kochi Journal`;
      modalImg.title = article.title;
    }
    if (modalTag) modalTag.textContent = article.category;
    if (modalTitle) modalTitle.textContent = article.title;
    if (modalMeta) modalMeta.textContent = `${article.date} • ${article.readTime} • Denim Store Kochi`;
    if (modalContent) {
      modalContent.innerHTML = article.body
        .map((block) => (block.startsWith("<h4") ? block : `<p>${block}</p>`))
        .join("");
    }
    if (modalWaBtn) {
      const msg = encodeURIComponent(
        `Hi Denim Store Kochi, I read your article "${article.title}" and would like wholesale stock details.`
      );
      modalWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    }

    modalOverlay.classList.add("is-open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeArticle = () => {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("is-open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-read-id]").forEach((btn) => {
    btn.addEventListener("click", () => openArticle(btn.dataset.readId));
  });

  modalClose?.addEventListener("click", closeArticle);
  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeArticle();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArticle();
  });

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-pressed", "false");
      });
      pill.classList.add("is-active");
      pill.setAttribute("aria-pressed", "true");
      renderGrid(pill.dataset.filter || "all");
    });
  });

  renderGrid("all");
});
