(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     Data: Hero Banners, Residences, Masterplan Zones
     ======================================================================== */
  const BANNERS = [
    {
      eyebrow: "ARSITEKTUR DALAM RITME ANDA",
      line1: "Menciptakan hunian,",
      line2: "tempat Anda selalu ingin pulang",
      subtitle:
        "Kami merancang hunian modern dan ruang lanskap terpadu yang menyatukan estetika arsitektur, fungsi ruang, dan ketenangan setiap hari."
    },
    {
      eyebrow: "HARMONI ALAM & RUANG",
      line1: "Garis arsitektur tenang,",
      line2: "terbuka menuju cahaya alami",
      subtitle:
        "Perpaduan material beton ekspos, panel kayu hangat, dan bukaan panorama luas untuk ritme tinggal yang lapang di Remington Resident."
    },
    {
      eyebrow: "REMINGTON RESIDENT",
      line1: "Ruang yang mendefinisikan",
      line2: "ketenangan hidup modern",
      subtitle:
        "Tiga tipe rumah pilihan terhubung langsung dengan lagoon, clubhouse, taman botani, dan koridor hijau bebas bising."
    }
  ];

  const PROPERTIES = {
    arcline: {
      id: "arcline",
      name: "Arcline Estate",
      tag: "Paviliun Modern · 1 Lantai · ARC-260",
      image: "banner&pic/ARCLINE ESTATE.jpg",
      alt: "Arcline Estate — paviliun kaca modern satu lantai dengan kolam refleksi",
      price: 4850000000,
      priceDisplay: "Rp 4,85 M",
      desc: "Dinding kaca penuh dari lantai ke langit-langit yang membuka ruang keluarga langsung menuju kolam refleksi dan taman batu alami.",
      specs: [
        { label: "Luas Bangunan", value: "260 m²" },
        { label: "Luas Tanah", value: "320 m²" },
        { label: "Kamar Tidur", value: "4 + 1" },
        { label: "Kamar Mandi", value: "4" },
        { label: "Carport", value: "2 Mobil" },
        { label: "Listrik*", value: "5.500 VA" }
      ],
      features: [
        "Fasad kaca geser lebar terhubung langsung ke kolam refleksi",
        "Pencahayaan alami silang di ruang tamu dan ruang makan",
        "Kamar utama menghadap taman privat dengan kamar mandi en-suite",
        "Area servis terpisah untuk privasi penghuni"
      ]
    },
    forma: {
      id: "forma",
      name: "Forma House",
      tag: "Kontemporer · Dek Kayu · FRM-215",
      image: "banner&pic/FORMAHOUSE.jpg",
      alt: "Forma House — hunian kontemporer beratap miring dengan fasad kayu hangat dan dek taman",
      price: 3600000000,
      priceDisplay: "Rp 3,60 M",
      desc: "Siluet atap geometris berpadu panel kayu hangat dan dek teras terbuka yang menyatu dengan lanskap hijau.",
      specs: [
        { label: "Luas Bangunan", value: "215 m²" },
        { label: "Luas Tanah", value: "250 m²" },
        { label: "Kamar Tidur", value: "3 + 1" },
        { label: "Kamar Mandi", value: "3" },
        { label: "Carport", value: "2 Mobil" },
        { label: "Listrik*", value: "4.400 VA" }
      ],
      features: [
        "Atap miring berkarakter untuk sirkulasi udara panas yang efisien",
        "Dek kayu luar ruang menyambung langsung dengan ruang keluarga",
        "Kombinasi kaca sudut dan panel kayu tahan cuaca",
        "Tata ruang terbuka yang fleksibel untuk ruang kerja rumah"
      ]
    },
    terra: {
      id: "terra",
      name: "Terra Cottage",
      tag: "Minimalis · Elevasi · TRC-173",
      image: "banner&pic/Terra Cottage.jpg",
      alt: "Terra Cottage — hunian minimalis elevasi dengan balkon kaca panoramik",
      price: 2750000000,
      priceDisplay: "Rp 2,75 M",
      desc: "Hunian ringkas 173 m² berstruktur elevasi dengan balkon panoramik dan perlindungan atap lebar untuk kenyamanan tropis.",
      specs: [
        { label: "Luas Bangunan", value: "173 m²" },
        { label: "Luas Tanah", value: "200 m²" },
        { label: "Kamar Tidur", value: "3" },
        { label: "Kamar Mandi", value: "2" },
        { label: "Carport", value: "2 Mobil" },
        { label: "Listrik*", value: "3.500 VA" }
      ],
      features: [
        "Struktur elevasi modern adaptif terhadap kontur lanskap",
        "Balkon kaca panoramik menghadap ruang hijau kawasan",
        "Overhang atap lebar melindungi ruang dari terik matahari",
        "Layout kompak yang efisien dan mudah dirawat"
      ]
    }
  };

  const MAP_ZONES = [
    {
      id: "lagoon",
      num: "01",
      name: "Lagoon & Water Pavilion",
      category: "water",
      categoryLabel: "Air & Rekreasi",
      x: 58,
      y: 25,
      desc: "Kolam lanskap utama berbentuk organik dengan pulau taman di tengah dan paviliun melengkung untuk bersantai di tepi air.",
      highlights: [
        "Jalur pejalan kaki melintasi pulau taman tengah",
        "Dek kayu tepi air dan area duduk tenang",
        "Titik pusat orientasi lanskap Remington Resident"
      ]
    },
    {
      id: "clubhouse",
      num: "02",
      name: "Clubhouse & Garden Dining",
      category: "community",
      categoryLabel: "Komunal",
      x: 19,
      y: 35,
      desc: "Plaza melingkar teduh untuk pertemuan warga, acara keluarga, dan ruang bersantap terbuka di bawah tajuk pohon.",
      highlights: [
        "Area duduk melingkar dengan naungan pepohonan",
        "Akses langsung dari jalur pedestrian barat",
        "Terhubung ke teras kafe terbuka di sisi selatan"
      ]
    },
    {
      id: "botanical",
      num: "03",
      name: "Botanical Sunken Garden",
      category: "community",
      categoryLabel: "Komunal",
      x: 27,
      y: 50,
      desc: "Taman botani melingkar dengan koleksi tanaman tropis berlapis dan jalur melengkung untuk bersantai.",
      highlights: [
        "Planter melingkar bertingkat dengan tanaman aromatik",
        "Area duduk berkanopi kain di sisi timur",
        "Zona tenang bebas kendaraan bermotor"
      ]
    },
    {
      id: "waterdeck",
      num: "04",
      name: "Water Deck & Lounge Canopy",
      category: "water",
      categoryLabel: "Air & Rekreasi",
      x: 20,
      y: 78,
      desc: "Sudut relaksasi barat daya dengan naungan kanopi berderet, kolam dangkal tenang, dan dek kayu bundar.",
      highlights: [
        "Kanopi peneduh arsitektural sepanjang tepian",
        "Dek kayu bundar di atas permukaan air dangkal",
        "Suasana privat jauh dari area olahraga aktif"
      ]
    },
    {
      id: "playground",
      num: "05",
      name: "Children's Adventure Playground",
      category: "community",
      categoryLabel: "Komunal",
      x: 75,
      y: 60,
      desc: "Area bermain anak berdesain alami dengan permukaan aman dan permainan motorik di bawah pohon peneduh.",
      highlights: [
        "Wahana panjat dan seluncuran ramah anak",
        "Jarak pandang terbuka untuk pengawasan orang tua",
        "Dikelilingi vegetasi teduh di sisi timur"
      ]
    },
    {
      id: "sportcourt",
      num: "06",
      name: "Multi-Sport Court",
      category: "sport",
      categoryLabel: "Olahraga",
      x: 75,
      y: 76,
      desc: "Lapangan olahraga melingkar multifungsi untuk basket santai dan aktivitas kebugaran luar ruang.",
      highlights: [
        "Permukaan lapangan rata dengan marka standar",
        "Dikelilingi jalur pedestrian dan taman hijau",
        "Dekat dengan zona splash pool di sisi selatan"
      ]
    },
    {
      id: "splashpool",
      num: "07",
      name: "Splash Pool & Leisure Zone",
      category: "water",
      categoryLabel: "Air & Rekreasi",
      x: 78,
      y: 87,
      desc: "Kolam rekreasi keluarga berbentuk lingkaran dengan zona air dangkal anak dan area duduk di bagian selatan kawasan.",
      highlights: [
        "Dua cekungan kolam terpisah untuk anak & keluarga",
        "Lantai batu anti-selip di sekeliling kolam",
        "Akses mudah dari gerbang selatan"
      ]
    },
    {
      id: "jogging",
      num: "08",
      name: "Scenic Jogging & Cycling Track",
      category: "sport",
      categoryLabel: "Olahraga",
      x: 89,
      y: 41,
      desc: "Lintasan lari dan sepeda berkelok di sepanjang koridor hijau timur yang menghubungkan area utara hingga selatan.",
      highlights: [
        "Permukaan lintasan terpisah dari jalur pejalan santai",
        "Dinaungi sabuk hijau rindang sepanjang koridor timur",
        "Menghubungkan seluruh zona fasilitas utama"
      ]
    }
  ];

  function formatRupiah(amount) {
    return "Rp " + Math.round(amount).toLocaleString("id-ID");
  }

  /* ========================================================================
     1. Header Scroll Glass Effect & Mobile Drawer
     ======================================================================== */
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function syncHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 28);
  }
  window.addEventListener("scroll", syncHeaderState, { passive: true });
  syncHeaderState();

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  /* ========================================================================
     2. Hero Full-Bleed Banner Switcher
     ======================================================================== */
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const switcherBtns = Array.from(document.querySelectorAll(".switcher-btn"));
  const heroEyebrow = document.getElementById("hero-eyebrow");
  const heroTitle1 = document.getElementById("hero-title-1");
  const heroTitle2 = document.getElementById("hero-title-2");
  const heroSubtitle = document.getElementById("hero-subtitle");
  const heroSection = document.getElementById("beranda");

  let activeSlide = 0;
  let slideTimer = null;

  function setHeroSlide(index) {
    activeSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeSlide);
    });

    switcherBtns.forEach((btn, i) => {
      const active = i === activeSlide;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const data = BANNERS[activeSlide];
    if (data) {
      if (heroEyebrow) heroEyebrow.textContent = data.eyebrow;
      if (heroTitle1) heroTitle1.textContent = data.line1;
      if (heroTitle2) heroTitle2.textContent = data.line2;
      if (heroSubtitle) heroSubtitle.textContent = data.subtitle;
    }
  }

  function startAutoSlide() {
    if (prefersReducedMotion) return;
    stopAutoSlide();
    slideTimer = window.setInterval(() => setHeroSlide(activeSlide + 1), 6500);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (heroSlides.length > 0) {
    switcherBtns.forEach((btn) => {
      btn.addEventListener("click", () => setHeroSlide(Number(btn.dataset.slide)));
    });

    if (heroSection) {
      heroSection.addEventListener("mouseenter", stopAutoSlide);
      heroSection.addEventListener("mouseleave", startAutoSlide);
      heroSection.addEventListener("focusin", stopAutoSlide);
      heroSection.addEventListener("focusout", startAutoSlide);
    }

    startAutoSlide();
  }

  /* ========================================================================
     3. Residence Filter & Glass Detail Modal
     ======================================================================== */
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const residenceCards = Array.from(document.querySelectorAll(".residence-card"));

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      residenceCards.forEach((card) => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  const modal = document.getElementById("property-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const modalFeatures = document.getElementById("modal-features");
  const modalPrice = document.getElementById("modal-price");
  const modalToKpr = document.getElementById("modal-to-kpr");
  const modalToVisit = document.getElementById("modal-to-visit");

  let lastTriggerEl = null;
  let activeModalId = null;

  function openModal(propId, trigger) {
    const prop = PROPERTIES[propId];
    if (!prop || !modal) return;

    activeModalId = propId;
    lastTriggerEl = trigger || null;

    modalImg.src = prop.image;
    modalImg.alt = prop.alt;
    modalTag.textContent = prop.tag;
    modalTitle.textContent = prop.name;
    modalDesc.textContent = prop.desc;
    modalPrice.textContent = prop.priceDisplay;

    modalSpecs.innerHTML = prop.specs
      .map((s) => `<div class="spec-item"><span>${s.label}</span><strong>${s.value}</strong></div>`)
      .join("");

    modalFeatures.innerHTML = prop.features.map((f) => `<li>${f}</li>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal, btn));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  function goToKpr(propId) {
    const prop = PROPERTIES[propId];
    const unitSelect = document.getElementById("kpr-unit");
    if (prop && unitSelect) {
      unitSelect.value = String(prop.price);
      calculateKpr();
    }
    const target = document.getElementById("simulasi");
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function goToVisit(propId) {
    const prop = PROPERTIES[propId];
    const visitSelect = document.getElementById("visitor-unit");
    if (prop && visitSelect) visitSelect.value = prop.name;
    const target = document.getElementById("kontak");
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  document.querySelectorAll("[data-sim-unit]").forEach((btn) => {
    btn.addEventListener("click", () => goToKpr(btn.dataset.simUnit));
  });

  if (modalToKpr) {
    modalToKpr.addEventListener("click", () => {
      closeModal();
      if (activeModalId) goToKpr(activeModalId);
    });
  }
  if (modalToVisit) {
    modalToVisit.addEventListener("click", () => {
      closeModal();
      if (activeModalId) goToVisit(activeModalId);
    });
  }

  /* ========================================================================
     4. Interactive Masterplan Map (Pins, Category Filter, Zoom & Pan)
     ======================================================================== */
  const mapPinsLayer = document.getElementById("map-pins-layer");
  const zoneListEl = document.getElementById("zone-list");
  const mapFilterPills = Array.from(document.querySelectorAll(".map-filter-pill"));

  const detailCode = document.getElementById("zone-detail-code");
  const detailCat = document.getElementById("zone-detail-cat");
  const detailTitle = document.getElementById("zone-detail-title");
  const detailDesc = document.getElementById("zone-detail-desc");
  const detailHighlights = document.getElementById("zone-detail-highlights");

  const mapViewport = document.getElementById("map-viewport");
  const mapCanvas = document.getElementById("map-canvas");
  const zoomInBtn = document.getElementById("map-zoom-in");
  const zoomOutBtn = document.getElementById("map-zoom-out");
  const zoomResetBtn = document.getElementById("map-zoom-reset");
  const zoomLevelEl = document.getElementById("map-zoom-level");

  let activeZoneId = MAP_ZONES[0].id;
  let mapScale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;

  function applyMapTransform() {
    if (!mapCanvas) return;
    if (mapScale <= 1) {
      panX = 0;
      panY = 0;
    } else {
      const maxPan = (mapScale - 1) * 260;
      panX = Math.max(-maxPan, Math.min(maxPan, panX));
      panY = Math.max(-maxPan, Math.min(maxPan, panY));
    }
    mapCanvas.style.transform = `translate(${panX}px, ${panY}px) scale(${mapScale})`;
    if (zoomLevelEl) zoomLevelEl.textContent = `${Math.round(mapScale * 100)}%`;
  }

  function selectZone(zoneId) {
    const zone = MAP_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;
    activeZoneId = zone.id;

    if (detailCode) detailCode.textContent = zone.num;
    if (detailCat) detailCat.textContent = zone.categoryLabel;
    if (detailTitle) detailTitle.textContent = zone.name;
    if (detailDesc) detailDesc.textContent = zone.desc;
    if (detailHighlights) {
      detailHighlights.innerHTML = zone.highlights.map((h) => `<li>${h}</li>`).join("");
    }

    document.querySelectorAll(".map-pin").forEach((pin) => {
      const active = pin.dataset.zoneId === zone.id;
      pin.classList.toggle("is-active", active);
      pin.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".zone-list-item").forEach((item) => {
      const active = item.dataset.zoneId === zone.id;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
  }

  function renderMasterplan() {
    if (!mapPinsLayer || !zoneListEl) return;

    mapPinsLayer.innerHTML = "";
    zoneListEl.innerHTML = "";

    MAP_ZONES.forEach((zone) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "map-pin";
      pin.dataset.zoneId = zone.id;
      pin.dataset.category = zone.category;
      pin.style.left = `${zone.x}%`;
      pin.style.top = `${zone.y}%`;
      pin.textContent = zone.num;
      pin.setAttribute("aria-label", `Zona ${zone.num}: ${zone.name}`);
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        selectZone(zone.id);
      });
      mapPinsLayer.appendChild(pin);

      const item = document.createElement("button");
      item.type = "button";
      item.className = "zone-list-item";
      item.role = "option";
      item.dataset.zoneId = zone.id;
      item.dataset.category = zone.category;
      item.innerHTML = `
        <span class="zone-item-num">${zone.num}</span>
        <span class="zone-item-text">
          <span class="zone-item-name">${zone.name}</span>
          <span class="zone-item-cat">${zone.categoryLabel}</span>
        </span>
      `;
      item.addEventListener("click", () => selectZone(zone.id));
      zoneListEl.appendChild(item);
    });

    selectZone(activeZoneId);
  }

  mapFilterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.mapFilter;
      mapFilterPills.forEach((p) => p.classList.toggle("is-active", p === pill));

      let firstVisibleId = null;

      document.querySelectorAll(".map-pin").forEach((pin) => {
        const match = filter === "all" || pin.dataset.category === filter;
        pin.classList.toggle("is-dimmed", !match);
        if (match && !firstVisibleId) firstVisibleId = pin.dataset.zoneId;
      });

      document.querySelectorAll(".zone-list-item").forEach((item) => {
        item.hidden = !(filter === "all" || item.dataset.category === filter);
      });

      const currentZone = MAP_ZONES.find((z) => z.id === activeZoneId);
      if (currentZone && filter !== "all" && currentZone.category !== filter && firstVisibleId) {
        selectZone(firstVisibleId);
      }
    });
  });

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", () => {
      mapScale = Math.min(2.25, +(mapScale + 0.25).toFixed(2));
      applyMapTransform();
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", () => {
      mapScale = Math.max(1, +(mapScale - 0.25).toFixed(2));
      applyMapTransform();
    });
  }
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener("click", () => {
      mapScale = 1;
      panX = 0;
      panY = 0;
      applyMapTransform();
    });
  }

  if (mapViewport) {
    mapViewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".map-pin") || mapScale <= 1) return;
      isDragging = true;
      dragStartX = e.clientX - panX;
      dragStartY = e.clientY - panY;
      mapViewport.classList.add("is-dragging");
      mapViewport.setPointerCapture(e.pointerId);
    });

    mapViewport.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      panX = e.clientX - dragStartX;
      panY = e.clientY - dragStartY;
      applyMapTransform();
    });

    const stopDrag = () => {
      isDragging = false;
      mapViewport.classList.remove("is-dragging");
    };
    mapViewport.addEventListener("pointerup", stopDrag);
    mapViewport.addEventListener("pointercancel", stopDrag);
  }

  renderMasterplan();

  /* ========================================================================
     5. KPR Calculator
     ======================================================================== */
  const kprUnit = document.getElementById("kpr-unit");
  const kprDp = document.getElementById("kpr-dp");
  const kprTenor = document.getElementById("kpr-tenor");
  const kprRate = document.getElementById("kpr-rate");

  const kprDpLabel = document.getElementById("kpr-dp-label");
  const kprTenorLabel = document.getElementById("kpr-tenor-label");
  const kprMonthlyOut = document.getElementById("kpr-monthly");
  const kprSelectedName = document.getElementById("kpr-selected-name");
  const kprPriceOut = document.getElementById("kpr-price-out");
  const kprDpOut = document.getElementById("kpr-dp-out");
  const kprLoanOut = document.getElementById("kpr-loan-out");
  const kprRateOut = document.getElementById("kpr-rate-out");

  function calculateKpr() {
    if (!kprUnit || !kprDp || !kprTenor || !kprRate) return;

    const price = Number(kprUnit.value) || 0;
    const dpPct = Number(kprDp.value) || 20;
    const tenorYears = Number(kprTenor.value) || 15;
    const annualRate = Math.max(0.5, Math.min(25, Number(kprRate.value) || 6.5));

    const dpAmount = price * (dpPct / 100);
    const principal = Math.max(0, price - dpAmount);
    const monthlyRate = annualRate / 100 / 12;
    const months = tenorYears * 12;

    let monthly = 0;
    if (principal > 0 && months > 0) {
      const factor = Math.pow(1 + monthlyRate, months);
      monthly = (principal * monthlyRate * factor) / (factor - 1);
    }

    const unitName = kprUnit.options[kprUnit.selectedIndex]?.text.split("—")[0].trim() || "Unit";

    kprDpLabel.textContent = `${dpPct}%`;
    kprTenorLabel.textContent = `${tenorYears} Tahun`;
    kprMonthlyOut.textContent = formatRupiah(monthly);
    kprSelectedName.textContent = `${unitName} · Tenor ${tenorYears} Tahun`;
    kprPriceOut.textContent = formatRupiah(price);
    kprDpOut.textContent = `${formatRupiah(dpAmount)} (${dpPct}%)`;
    kprLoanOut.textContent = formatRupiah(principal);
    kprRateOut.textContent = `${annualRate.toFixed(2).replace(".", ",")}% / thn`;
  }

  [kprUnit, kprDp, kprTenor, kprRate].forEach((el) => {
    if (el) {
      el.addEventListener("input", calculateKpr);
      el.addEventListener("change", calculateKpr);
    }
  });
  calculateKpr();

  /* ========================================================================
     6. Visit Form Validation (Email: example.com ready)
     ======================================================================== */
  const visitForm = document.getElementById("visit-form");
  const nameInput = document.getElementById("visitor-name");
  const emailInput = document.getElementById("visitor-email");
  const dateInput = document.getElementById("visitor-date");
  const unitInput = document.getElementById("visitor-unit");
  const formStatus = document.getElementById("visit-form-status");

  if (dateInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  function setError(input, errId, msg) {
    const errEl = document.getElementById(errId);
    if (msg) {
      input.classList.add("input-invalid");
      input.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = msg;
    } else {
      input.classList.remove("input-invalid");
      input.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
  }

  if (visitForm) {
    visitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const dateVal = dateInput.value;

      if (nameVal.length < 2) {
        setError(nameInput, "err-name", "Masukkan nama lengkap Anda.");
        valid = false;
      } else {
        setError(nameInput, "err-name", "");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setError(emailInput, "err-email", "Masukkan alamat email yang valid (contoh: nama@example.com).");
        valid = false;
      } else {
        setError(emailInput, "err-email", "");
      }

      if (!dateVal) {
        setError(dateInput, "err-date", "Pilih tanggal kunjungan.");
        valid = false;
      } else {
        setError(dateInput, "err-date", "");
      }

      if (!valid) {
        formStatus.hidden = true;
        return;
      }

      formStatus.textContent = `Terima kasih, ${nameVal}. Jadwal kunjungan Remington Resident untuk ${unitInput.value} (${dateVal}) telah dicatat untuk ${emailVal}.`;
      formStatus.hidden = false;
      visitForm.reset();
    });
  }

  /* ========================================================================
     7. Footer Year
     ======================================================================== */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
