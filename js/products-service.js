/**
 * Denim Store Kochi — Shared Supabase Product Service
 * Fetches live wholesale products from public."Table", maps exact schema columns,
 * filters visibility by Status/Satus, resolves image_url / PRODUCT PHOTOS paths,
 * and supports live updates via Supabase Realtime + polling + tab-focus refresh.
 */

(() => {
  const cfg = window.DS_SUPABASE_CONFIG;
  if (!cfg) return;

  const GLOBAL_CLIENT_KEY = "__DS_SUPABASE_CLIENT__";
  const AUTH_STORAGE_KEY = "dsk-public-readonly-auth";

  let supabaseClient = window[GLOBAL_CLIENT_KEY] || null;
  let clientInitPromise = null;
  let cachedProducts = null;
  let inFlightFetchPromise = null;
  let realtimeChannel = null;
  let realtimeInitPromise = null;
  let pollTimer = null;
  const POLL_INTERVAL_MS = 30000;
  const listeners = new Set();

  /* Safe HTML escaping for dynamic text */
  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  /* Read a column by exact name first, then case-insensitive fallback */
  const pick = (row, ...names) => {
    if (!row || typeof row !== "object") return undefined;
    for (const name of names) {
      if (row[name] !== undefined && row[name] !== null && row[name] !== "") {
        return row[name];
      }
    }
    const keys = Object.keys(row);
    for (const name of names) {
      const target = name.toLowerCase();
      const found = keys.find((k) => k.toLowerCase() === target);
      if (found && row[found] !== undefined && row[found] !== null && row[found] !== "") {
        return row[found];
      }
    }
    return undefined;
  };

  /* Parse stock robustly ("12", 12, "12 sets", null -> 0) */
  const parseStock = (raw) => {
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
    if (raw === undefined || raw === null) return 0;
    const match = String(raw).match(/-?\d+(\.\d+)?/);
    return match ? Number(match[0]) : 0;
  };

  /* Parse visibility from Status / Satus column (Admin Dashboard uses Status instead of Stock) */
  const parseIsVisible = (row) => {
    const raw = pick(row, "Status", "Satus", "status", "satus");
    if (raw === undefined || raw === null || raw === "") return true; // default visible
    if (typeof raw === "boolean") return raw;
    const s = String(raw).toLowerCase().trim();
    if (["false", "0", "no", "inactive", "hidden", "off", "out of stock", "disabled"].includes(s)) {
      return false;
    }
    return true;
  };

  /* Parse Rating cleanly (defaults to 5.0 if blank) */
  const parseRating = (raw) => {
    if (raw === undefined || raw === null || raw === "") return "5.0";
    const num = Number(String(raw).match(/\d+(\.\d+)?/)?.[0]);
    if (!Number.isFinite(num) || num <= 0) return "5.0";
    return Math.min(5, num).toFixed(1);
  };

  /* Normalize fit label into URL/filter slug */
  const normalizeFitKey = (fitLabel) => {
    const s = String(fitLabel || "").toLowerCase().replace(/\s+/g, " ").trim();
    if (s.includes("wide")) return "wideleg";
    if (s.includes("baggy")) return "baggy";
    if (s.includes("straight")) return "straight-fit";
    if (s.includes("normal") || s.includes("regular")) return "normal-fit";
    return s.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "straight-fit";
  };

  /* Build public Storage URL from bucket "PRODUCT PHOTOS" + image_path */
  const buildStorageUrl = (imagePath) => {
    if (!imagePath) return "";
    const clean = String(imagePath).trim().replace(/^\/+/, "");
    if (!clean) return "";
    if (/^https?:\/\//i.test(clean)) return clean;
    const encodedBucket = encodeURIComponent(cfg.bucket);
    const encodedPath = clean
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/");
    return `${cfg.url}/storage/v1/object/public/${encodedBucket}/${encodedPath}`;
  };

  /* Resolve display image strictly preferring image_url, then PRODUCT PHOTOS/image_path */
  const resolveImageUrl = (row) => {
    const directUrl = String(pick(row, "image_url", "imageUrl") || "").trim();
    if (directUrl) return directUrl;
    const storagePath = String(pick(row, "image_path", "imagePath") || "").trim();
    if (storagePath) return buildStorageUrl(storagePath);
    return cfg.defaultImage;
  };

  /* Map exact Supabase columns into clean product object */
  const mapRow = (row, idx = 0) => {
    const brand = String(pick(row, "Brand") || "Denim Store Kochi").trim();
    const fit = String(pick(row, "Fit") || "Straight Fit").trim();
    const fabric = String(pick(row, "Fabric") || "Non Lycra").trim();
    const sizeRatio = String(pick(row, "Size Ratio", "size_ratio") || "28-36 (Set of 5)").trim();
    const moq = String(pick(row, "MOQ") || "1 Set = 5 Pcs").trim();
    const id = String(pick(row, "id", "ID") || idx + 1);
    const code = String(pick(row, "Code") || `DSK-${id}`).trim();
    const colorsRaw = pick(row, "Colors");
    const colors = colorsRaw !== undefined ? String(colorsRaw).trim() : "5 colors";
    const rating = parseRating(pick(row, "Rating", "RATING"));
    const isVisible = parseIsVisible(row);
    const stock = parseStock(pick(row, "Stock"));
    const imageUrl = String(pick(row, "image_url") || "").trim();
    const imagePath = String(pick(row, "image_path") || "").trim();
    const image = resolveImageUrl(row);
    const fitKey = normalizeFitKey(fit);

    /* Display title keeps existing clean storefront naming */
    const name = fit;

    return {
      id: `sb-${id}`,
      rawId: id,
      brand,
      name,
      fit,
      fitKey,
      fitLabel: fit,
      fabric,
      sizeRatio,
      ratio: sizeRatio,
      moq,
      code,
      colors,
      rating,
      stock,
      inStock: isVisible,
      isVisible,
      imageUrl,
      imagePath,
      image,
      url: `./product.html?code=${encodeURIComponent(code)}`,
      raw: row,
    };
  };

  /* Load official @supabase/supabase-js v2 client dynamically (used for Realtime) */
  const loadSupabaseSdk = () =>
    new Promise((resolve) => {
      if (window.supabase?.createClient) {
        resolve(window.supabase);
        return;
      }
      const existing = document.querySelector("script[data-supabase-sdk]");
      if (existing) {
        existing.addEventListener("load", () => resolve(window.supabase || null), { once: true });
        existing.addEventListener("error", () => resolve(null), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
      s.dataset.supabaseSdk = "true";
      s.addEventListener("load", () => resolve(window.supabase || null), { once: true });
      s.addEventListener("error", () => resolve(null), { once: true });
      document.head.appendChild(s);
    });

  /* Shared global singleton Supabase client (prevents duplicate GoTrueClient instances) */
  const getClient = () => {
    if (window[GLOBAL_CLIENT_KEY]) {
      supabaseClient = window[GLOBAL_CLIENT_KEY];
      return Promise.resolve(supabaseClient);
    }
    if (supabaseClient) return Promise.resolve(supabaseClient);
    if (clientInitPromise) return clientInitPromise;

    clientInitPromise = loadSupabaseSdk().then((sdk) => {
      if (!sdk?.createClient) {
        clientInitPromise = null;
        return null;
      }
      if (window[GLOBAL_CLIENT_KEY]) {
        supabaseClient = window[GLOBAL_CLIENT_KEY];
        return supabaseClient;
      }
      supabaseClient = sdk.createClient(cfg.url, cfg.publishableKey, {
        auth: {
          storageKey: AUTH_STORAGE_KEY,
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      });
      window[GLOBAL_CLIENT_KEY] = supabaseClient;
      return supabaseClient;
    });

    return clientInitPromise;
  };

  /* Direct PostgREST fetch using apikey header (works cleanly with sb_publishable_* keys) */
  const fetchViaRest = async () => {
    const endpoint = `${cfg.url}/rest/v1/${encodeURIComponent(cfg.table)}?select=*`;
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: cfg.publishableKey,
        Accept: "application/json",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const bodyText = await res.text().catch(() => "");
      let parsed = null;
      try {
        parsed = bodyText ? JSON.parse(bodyText) : null;
      } catch {
        parsed = null;
      }
      const err = new Error(parsed?.message || `HTTP ${res.status}`);
      err.status = res.status;
      err.code = parsed?.code || "";
      err.hint = parsed?.hint || "";
      throw err;
    }

    return res.json();
  };

  /* Fetch all products from public."Table" and filter Stock > 0 (deduplicates concurrent loads) */
  const fetchProducts = async ({ includeOutOfStock = false, force = false } = {}) => {
    if (cachedProducts && !force) {
      return includeOutOfStock
        ? cachedProducts
        : cachedProducts.filter((p) => p.inStock);
    }

    if (inFlightFetchPromise && !force) {
      const all = await inFlightFetchPromise;
      return includeOutOfStock ? all : all.filter((p) => p.inStock);
    }

    inFlightFetchPromise = (async () => {
      try {
        const payload = await fetchViaRest();
        const rows = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.data)
          ? payload.data
          : [];
        const mapped = rows.map((r, i) => mapRow(r, i));
        /* Newest items first when id/created_at exists */
        mapped.sort((a, b) => {
          const ta = a.raw?.created_at ? Date.parse(a.raw.created_at) : 0;
          const tb = b.raw?.created_at ? Date.parse(b.raw.created_at) : 0;
          if (ta && tb) return tb - ta;
          const na = Number(a.rawId);
          const nb = Number(b.rawId);
          if (Number.isFinite(na) && Number.isFinite(nb)) return nb - na;
          return 0;
        });
        cachedProducts = mapped;
        return mapped;
      } catch (err) {
        if (err.code === "42501" || err.status === 401) {
          console.warn(
            '[DSProducts] Supabase public read access denied on public."Table". ' +
              "Run supabase/rls-public-read.sql in Supabase SQL Editor to enable public read-only SELECT."
          );
        } else {
          console.warn("[DSProducts] Could not fetch products from Supabase:", err.message);
        }
        throw err;
      } finally {
        inFlightFetchPromise = null;
      }
    })();

    const all = await inFlightFetchPromise;
    return includeOutOfStock ? all : all.filter((p) => p.inStock);
  };

  /* Find one product by Code or fallback DSK-<id> / raw id */
  const fetchProductByCode = async (code, { force = false } = {}) => {
    const target = String(code || "").trim().toLowerCase();
    if (!target) return null;
    const all = await fetchProducts({ includeOutOfStock: true, force });
    return (
      all.find((p) => p.code.toLowerCase() === target) ||
      all.find((p) => p.rawId.toLowerCase() === target || `dsk-${p.rawId}`.toLowerCase() === target) ||
      null
    );
  };

  /* Subscribe to live changes when Admin adds/updates/deletes products */
  const notifyListeners = async () => {
    try {
      const all = await fetchProducts({ includeOutOfStock: true, force: true });
      const inStock = all.filter((p) => p.inStock);
      listeners.forEach((cb) => {
        try {
          cb({ all, inStock });
        } catch (err) {
          console.warn("[DSProducts] Listener error:", err);
        }
      });
    } catch {
      /* ignore transient background refresh error */
    }
  };

  const ensureRealtime = () => {
    if (realtimeChannel) return Promise.resolve(realtimeChannel);
    if (realtimeInitPromise) return realtimeInitPromise;

    realtimeInitPromise = getClient()
      .then((client) => {
        if (!client || realtimeChannel) return realtimeChannel;
        realtimeChannel = client
          .channel("public-products-sync")
          .on(
            "postgres_changes",
            { event: "*", schema: "public", table: cfg.table },
            () => {
              notifyListeners();
            }
          )
          .subscribe();
        return realtimeChannel;
      })
      .catch(() => {
        /* Realtime optional; focus refresh still keeps data synced */
        realtimeInitPromise = null;
        return null;
      });

    return realtimeInitPromise;
  };

  const startPolling = () => {
    if (pollTimer) return;
    pollTimer = setInterval(() => {
      if (!document.hidden && listeners.size > 0) {
        notifyListeners();
      }
    }, POLL_INTERVAL_MS);
  };

  const subscribe = (callback) => {
    if (typeof callback !== "function") return () => {};
    listeners.add(callback);
    ensureRealtime();
    startPolling();
    return () => listeners.delete(callback);
  };

  /* Refresh on tab focus or window focus so Admin updates reflect immediately even without Realtime */
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && listeners.size > 0) {
      notifyListeners();
    }
  });
  window.addEventListener("focus", () => {
    if (listeners.size > 0) {
      notifyListeners();
    }
  });

  /* Helper: Brand header HTML preserving Cross Country logo */
  const renderBrandHtml = (brand, isPdp = false) => {
    const safeBrand = escapeHtml(brand || "Denim Store Kochi");
    if (String(brand || "").toLowerCase().includes("cross country")) {
      const cls = isPdp ? "brand-logo-pdp" : "brand-logo-sm";
      return `
        <div class="brand-logo-row">
          <img src="./assets/images/cross-country-logo.png" alt="Cross Country — Built for the Journey brand logo" title="Cross Country" class="${cls}" />
          <p class="typo-product-brand">${safeBrand}</p>
        </div>
      `;
    }
    return `<p class="typo-product-brand">${safeBrand}</p>`;
  };

  /* Helper: Build pre-filled WhatsApp wholesale enquiry link */
  const buildWhatsAppUrl = (product, customMessage = "") => {
    if (customMessage) {
      return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
    }
    const text = `Hi Denim Store Kochi, I would like to enquire about ${product.brand} ${product.fit} (Code: ${product.code}, Fabric: ${product.fabric}, Ratio: ${product.sizeRatio}, MOQ: ${product.moq}).`;
    return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  /* Expose shared service API (including singleton client) */
  window.DSProducts = {
    config: cfg,
    getClient,
    escapeHtml,
    normalizeFitKey,
    buildStorageUrl,
    resolveImageUrl,
    fetchProducts,
    fetchProductByCode,
    subscribe,
    renderBrandHtml,
    buildWhatsAppUrl,
  };
})();
