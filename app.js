/* =========================================================
   SERENDIB — SRI LANKA TOURISM INTERACTIVE ENGINE
   ========================================================= */

(() => {
  "use strict";

  const DESTINATIONS = {
    sigiriya: {
      title: "Sigiriya Lion Rock",
      location: "Matale District · Cultural Triangle",
      tag: "UNESCO Heritage · 5th Century",
      img: "assets/images/hero-sigiriya.jpg",
      desc: "Rising 200 meters above verdant central plains, Sigiriya combines symmetrical ancient water gardens, delicate 5th-century frescoes, and panoramic summit palace ruins.",
      season: "January — April & July — September",
      stay: "2 Nights (Dambulla / Sigiriya)",
      moment: "Sunrise climb before the morning heat sets in",
      planKey: "Sigiriya"
    },
    ella: {
      title: "Ella & Nine Arch Bridge",
      location: "Badulla Highlands · Uva Province",
      tag: "Cloud Highlands · Scenic Rail",
      img: "assets/images/ella-bridge.jpg",
      desc: "Surrounded by velvet tea ridges and dramatic Ella Gap vistas, this laid-back hill town is famous for the stone Nine Arch Bridge and Little Adam's Peak.",
      season: "January — May",
      stay: "2–3 Nights",
      moment: "Watching the sapphire highland train cross the viaduct at 9:30 AM",
      planKey: "Ella"
    },
    mirissa: {
      title: "Mirissa Golden Crescent",
      location: "Southern Province · Indian Ocean",
      tag: "Coastline · Whale Sanctuary",
      img: "assets/images/mirissa-coast.jpg",
      desc: "A sun-soaked crescent bay framed by Coconut Tree Hill, warm turquoise reefs, boutique beach clubs, and one of the world's finest blue-whale corridors.",
      season: "November — April",
      stay: "2–3 Nights",
      moment: "Golden-hour swim followed by grilled reef fish on the sand",
      planKey: "Mirissa"
    },
    yala: {
      title: "Yala Leopard Sanctuary",
      location: "Southeast Dry Zone · Hambantota",
      tag: "Wildlife · National Park",
      img: "assets/images/yala-leopard.jpg",
      desc: "Bordering the wild Indian Ocean, Yala’s monsoon scrub, freshwater tanks, and granite outcrops harbor the highest density of leopards on Earth.",
      season: "February — July",
      stay: "2 Nights (Tented Safari Camp)",
      moment: "6:00 AM Block I leopard tracking along quiet forest roads",
      planKey: "Yala"
    },
    "nuwara-eliya": {
      title: "Nuwara Eliya Tea Valleys",
      location: "Central Highlands · 1,868m",
      tag: "Highlands · Ceylon Tea Country",
      img: "assets/images/tea-highlands.jpg",
      desc: "Cool misty mornings, manicured emerald tea slopes, and heritage planter bungalows make Sri Lanka’s highest valley an idyllic slow-travel retreat.",
      season: "December — April",
      stay: "2 Nights",
      moment: "Private tea-estate tasting & Horton Plains World's End hike",
      planKey: "Kandy"
    },
    galle: {
      title: "Galle Fort Twilight",
      location: "Southwest Peninsula · UNESCO",
      tag: "Heritage & Coast · 16th Century",
      img: "assets/images/galle-fort.jpg",
      desc: "A living fortified peninsula where Dutch-colonial arches, independent design boutiques, courtyard cafés, and lighthouse sea breezes converge.",
      season: "December — April",
      stay: "2 Nights (Inside the Fort)",
      moment: "Evening rampart walk as lanterns flicker along Pedlar Street",
      planKey: "Galle Fort"
    }
  };

  const ROUTE_STOPS = [
    {
      day: "DAY 01",
      elev: "14m Sea Level",
      drive: "45m from BIA",
      vibe: "Coastal Cosmopolitan",
      title: "Colombo — Architectural Arrival",
      desc: "Begin your island journey amidst Geoffrey Bawa’s tropical modernist villas, oceanfront Galle Face sunsets, and contemporary Ceylon spice dining.",
      img: "assets/images/galle-fort.jpg",
      highlights: [
        "Private architectural walk through Cinnamon Gardens",
        "Sunset cocktail along the Galle Face Green promenade",
        "Modern Sri Lankan tasting menu with crab & hopper pairings"
      ]
    },
    {
      day: "DAYS 02–03",
      elev: "349m Summit",
      drive: "3h 30m Northeast",
      vibe: "Ancient Sky Citadel",
      title: "Sigiriya — Monolith in the Mist",
      desc: "Step into the Cultural Triangle for sunrise atop Lion Rock, hidden forest monasteries at Pidurangala, and lakeside Ayurvedic spa rituals.",
      img: "assets/images/hero-sigiriya.jpg",
      highlights: [
        "Early-access ascent of Sigiriya Rock Fortress",
        "Sunset viewpoint panorama from Pidurangala rock shelf",
        "Wild elephant gathering safari at Minneriya National Park"
      ]
    },
    {
      day: "DAYS 04–05",
      elev: "500m – 1,868m",
      drive: "2h 30m South",
      vibe: "Sacred & Tea Country",
      title: "Kandy & Nuwara Eliya Highlands",
      desc: "Pause at the Temple of the Sacred Tooth Relic before winding uphill into cool, mist-draped Ceylon tea valleys.",
      img: "assets/images/tea-highlands.jpg",
      highlights: [
        "Evening drumming & offering ceremony in Kandy",
        "Single-estate Ceylon silver-tip tea tasting",
        "Fireside dinner at a heritage tea planter’s bungalow"
      ]
    },
    {
      day: "DAYS 06–07",
      elev: "1,041m Ridge",
      drive: "Scenic Blue Train",
      vibe: "Cloud Forest Slow Travel",
      title: "Ella — Bridges Above the Canopy",
      desc: "Board the iconic blue mountain train across tea-covered ridges into Ella for hikes, cascading falls, and open-air mountain cafés.",
      img: "assets/images/ella-bridge.jpg",
      highlights: [
        "First-class scenic rail journey through Nanu Oya to Ella",
        "Morning hike along Little Adam’s Peak ridge",
        "Nine Arch Bridge train crossing & Ceylon spice cooking class"
      ]
    },
    {
      day: "DAYS 08–09",
      elev: "30m Coastal Scrub",
      drive: "2h 15m Southeast",
      vibe: "Untamed Wilderness",
      title: "Yala — Leopard & Lagoon Safari",
      desc: "Descend from cool highlands to warm golden savannas where leopards lounge on weathered boulders and elephants bathe at dusk.",
      img: "assets/images/yala-leopard.jpg",
      highlights: [
        "Private dawn & golden-hour 4x4 safari in Block I",
        "Luxury glamping beside the Indian Ocean dunes",
        "Stargazing fireside supper under dark dry-zone skies"
      ]
    },
    {
      day: "DAY 10",
      elev: "Sea Level",
      drive: "2h 30m Westward",
      vibe: "Turquoise Coast & Fort",
      title: "Mirissa Bays & Galle Fort Finale",
      desc: "Conclude with calm turquoise mornings in Mirissa before stepping inside Galle Fort’s historic walls for boutique shopping and twilight sunsets.",
      img: "assets/images/mirissa-coast.jpg",
      highlights: [
        "Morning blue-whale expedition or reef paddleboarding",
        "Sunset at Coconut Tree Hill overlooking Mirissa Bay",
        "Farewell lantern-lit dinner along Galle Fort ramparts"
      ]
    }
  ];

  const SEASONS_DATA = {
    southwest: {
      region: "GALLE · MIRISSA · ELLA · YALA",
      window: "December — April Peak",
      temp: "29°C · Calm Seas",
      scores: [95, 96, 92, 85, 52, 42, 46, 50, 56, 65, 82, 94],
      highlights: [
        {
          title: "Ocean & Whales",
          text: "Glassy Indian Ocean swells for blue whales off Mirissa & Dondra."
        },
        {
          title: "Highland Trails",
          text: "Crystal-clear sunrise hikes up Adam’s Peak and Horton Plains."
        }
      ]
    },
    east: {
      region: "TRINCOMALEE · PASIKUDAH · ARUGAM BAY",
      window: "May — September Peak",
      temp: "31°C · Endless Sun",
      scores: [45, 52, 65, 76, 88, 94, 96, 95, 90, 68, 48, 42],
      highlights: [
        {
          title: "East Coast Reefs",
          text: "Mirror-flat turquoise lagoons at Pigeon Island & Pasikudah Bay."
        },
        {
          title: "World-Class Surf & Safari",
          text: "Point-break waves in Arugam Bay & elephants gathering in Minneriya."
        }
      ]
    }
  };

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- 1. Preloader & Entrance ---------- */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    const bar = document.getElementById("preloaderBar");
    const percent = document.getElementById("preloaderPercent");

    if (!preloader) {
      document.body.classList.remove("is-loading");
      document.body.classList.add("hero-ready");
      return;
    }

    let progress = 0;
    const step = () => {
      progress += Math.random() * 18 + 10;
      if (progress >= 100) progress = 100;
      if (bar) bar.style.width = `${progress}%`;
      if (percent) percent.textContent = `${Math.round(progress)}%`;

      if (progress < 100) {
        setTimeout(step, 55);
      } else {
        setTimeout(() => {
          preloader.classList.add("is-done");
          document.body.classList.remove("is-loading");
          document.body.classList.add("hero-ready");
        }, 220);
      }
    };
    setTimeout(step, 120);
  }

  /* ---------- 2. Custom Magnetic Cursor ---------- */
  function initCursor() {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    const label = document.querySelector(".cursor-label");
    if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (label) label.textContent = el.getAttribute("data-cursor") || "";
        ring.classList.add("is-expanded");
      });
      el.addEventListener("mouseleave", () => {
        ring.classList.remove("is-expanded");
      });
    });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---------- 3. Scroll Progress, Navbar & Parallax ---------- */
  function initScrollEffects() {
    const navbar = document.getElementById("navbar");
    const progressBar = document.getElementById("scrollProgressBar");
    const heroImg = document.getElementById("heroParallaxImg");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle("is-scrolled", scrollY > 40);

      if (heroImg && scrollY < window.innerHeight * 1.2) {
        const shift = scrollY * 0.18;
        heroImg.style.transform = `scale(1.08) translate3d(0, ${shift}px, 0)`;
      }

      let currentId = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(btn.getAttribute("data-scroll-to"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ---------- 4. Mobile Drawer ---------- */
  function initMobileDrawer() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      toggle.classList.remove("is-open");
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    };

    toggle.addEventListener("click", () => {
      const open = !drawer.classList.contains("is-open");
      toggle.classList.toggle("is-open", open);
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });

    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
  }

  /* ---------- 5. Hero Mist Particles Canvas ---------- */
  function initParticles() {
    const canvas = document.getElementById("heroParticles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: -(Math.random() * 0.0003 + 0.0001),
      alpha: Math.random() * 0.45 + 0.18
    }));

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 207, 147, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ---------- 6. Reveal Observer & Animated Counters ---------- */
  function initRevealAndCounters() {
    const reveals = document.querySelectorAll(".reveal-up, .route-map-panel");
    const counters = document.querySelectorAll(".counter");

    const animateCounter = (el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const duration = 1400;

      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ---------- 7. Destination Filter, 3D Tilt & Modal ---------- */
  function initDestinations() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".dest-card");
    const modal = document.getElementById("destModal");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalClose = document.getElementById("modalClose");
    const modalAddBtn = document.getElementById("modalAddToPlan");
    let currentModalKey = null;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });

        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
          if (match) card.classList.add("is-visible");
        });
      });
    });

    // Subtle 3D tilt on hover
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        if (window.matchMedia("(pointer: coarse)").matches) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });

      card.addEventListener("click", () => {
        const id = card.dataset.id;
        const data = DESTINATIONS[id];
        if (!data || !modal) return;
        currentModalKey = data.planKey;

        document.getElementById("modalImg").src = data.img;
        document.getElementById("modalImg").alt = data.title;
        document.getElementById("modalTag").textContent = data.tag;
        document.getElementById("modalLocation").textContent = data.location;
        document.getElementById("modalTitle").textContent = data.title;
        document.getElementById("modalDesc").textContent = data.desc;
        document.getElementById("modalSeason").textContent = data.season;
        document.getElementById("modalStay").textContent = data.stay;
        document.getElementById("modalMoment").textContent = data.moment;

        modal.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    };

    modalBackdrop?.addEventListener("click", closeModal);
    modalClose?.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeModal();
    });

    modalAddBtn?.addEventListener("click", () => {
      if (currentModalKey) {
        const checkbox = document.querySelector(
          `#regionChecks input[value="${currentModalKey}"]`
        );
        if (checkbox && !checkbox.checked) {
          checkbox.checked = true;
          checkbox.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      closeModal();
      document.getElementById("planner")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- 8. Interactive Route Map ---------- */
  function initRouteMap() {
    const nodes = document.querySelectorAll(".map-node");
    const pills = document.querySelectorAll(".route-step-pill");
    const spotlight = document.getElementById("routeSpotlight");
    const nextBtn = document.getElementById("routeNextBtn");
    let currentIndex = 0;

    const selectStop = (index) => {
      currentIndex = (index + ROUTE_STOPS.length) % ROUTE_STOPS.length;
      const stop = ROUTE_STOPS[currentIndex];

      nodes.forEach((n) => n.classList.toggle("is-active", Number(n.dataset.stop) === currentIndex));
      pills.forEach((p) => p.classList.toggle("is-active", Number(p.dataset.stop) === currentIndex));

      if (!spotlight) return;
      spotlight.classList.add("is-switching");
      setTimeout(() => {
        document.getElementById("routeStopImage").src = stop.img;
        document.getElementById("routeStopImage").alt = stop.title;
        document.getElementById("routeStopDay").textContent = stop.day;
        document.getElementById("routeStopElev").textContent = stop.elev;
        document.getElementById("routeStopDrive").textContent = stop.drive;
        document.getElementById("routeStopVibe").textContent = stop.vibe;
        document.getElementById("routeStopTitle").textContent = stop.title;
        document.getElementById("routeStopDesc").textContent = stop.desc;

        const list = document.getElementById("routeStopHighlights");
        list.innerHTML = stop.highlights.map((h) => `<li>${h}</li>`).join("");
        spotlight.classList.remove("is-switching");
      }, 170);
    };

    nodes.forEach((n) => {
      const idx = Number(n.dataset.stop);
      n.addEventListener("click", () => selectStop(idx));
      n.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectStop(idx);
        }
      });
    });

    pills.forEach((p) => {
      p.addEventListener("click", () => selectStop(Number(p.dataset.stop)));
    });

    nextBtn?.addEventListener("click", () => selectStop(currentIndex + 1));
  }

  /* ---------- 9. Experiences Carousel Controls ---------- */
  function initExperiencesSlider() {
    const track = document.getElementById("experiencesTrack");
    const prev = document.getElementById("expPrev");
    const next = document.getElementById("expNext");
    if (!track) return;

    const scrollByCard = (dir) => {
      const card = track.querySelector(".exp-card");
      const step = card ? card.getBoundingClientRect().width + 24 : 360;
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    prev?.addEventListener("click", () => scrollByCard(-1));
    next?.addEventListener("click", () => scrollByCard(1));
  }

  /* ---------- 10. Seasons Compass ---------- */
  function initSeasons() {
    const buttons = document.querySelectorAll(".coast-btn");
    const barsWrap = document.getElementById("monthBars");
    const regionLabel = document.getElementById("seasonRegionLabel");
    const windowEl = document.getElementById("seasonWindow");
    const tempEl = document.getElementById("seasonTemp");
    const highlightsEl = document.getElementById("seasonHighlights");
    if (!barsWrap) return;

    const renderCoast = (key) => {
      const data = SEASONS_DATA[key];
      if (!data) return;

      regionLabel.textContent = data.region;
      windowEl.textContent = data.window;
      tempEl.textContent = data.temp;

      barsWrap.innerHTML = data.scores
        .map((score, i) => {
          const isPeak = score >= 82;
          return `
            <div class="month-col" title="${MONTHS[i]}: ${score}% Sunshine Index">
              <div class="month-bar ${isPeak ? "is-peak" : ""}" style="height: ${score}%"></div>
              <span>${MONTHS[i]}</span>
            </div>
          `;
        })
        .join("");

      highlightsEl.innerHTML = data.highlights
        .map(
          (h) => `
            <div class="season-highlight">
              <strong>${h.title}</strong>
              <span>${h.text}</span>
            </div>
          `
        )
        .join("");
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCoast(btn.dataset.coast);
      });
    });

    renderCoast("southwest");
  }

  /* ---------- 11. Bespoke Trip Planner ---------- */
  function initPlanner() {
    const styleChips = document.querySelectorAll("#styleChips .chip");
    const daysRange = document.getElementById("daysRange");
    const daysValue = document.getElementById("daysValue");
    const guestsMinus = document.getElementById("guestsMinus");
    const guestsPlus = document.getElementById("guestsPlus");
    const guestsValue = document.getElementById("guestsValue");
    const regionChecks = document.querySelectorAll("#regionChecks input");
    const previewRouteList = document.getElementById("previewRouteList");
    const previewStyleBadge = document.getElementById("previewStyleBadge");
    const previewDuration = document.getElementById("previewDuration");
    const previewEstimate = document.getElementById("previewEstimate");
    const form = document.getElementById("tripPlannerForm");
    const confirmation = document.getElementById("plannerConfirmation");
    const confirmationMsg = document.getElementById("confirmationMsg");

    let selectedStyle = "Luxury Boutique";
    let guests = 2;

    const styleMultipliers = {
      "Luxury Boutique": 245,
      "Wild & Adventure": 195,
      "Culture & Tea": 175,
      "Coastal Wellness": 215
    };

    const updatePreview = () => {
      const days = Number(daysRange?.value || 10);
      const selectedRegions = Array.from(regionChecks)
        .filter((c) => c.checked)
        .map((c) => c.value);

      if (daysValue) daysValue.textContent = `${days} Days`;
      if (guestsValue) guestsValue.textContent = `${guests} ${guests === 1 ? "Guest" : "Guests"}`;
      if (previewStyleBadge) previewStyleBadge.textContent = selectedStyle;
      if (previewDuration) previewDuration.textContent = `${days} Days / ${days - 1} Nights`;

      const stops = selectedRegions.length > 0 ? selectedRegions : ["Colombo (Flexible)"];
      if (previewRouteList) {
        previewRouteList.innerHTML = [
          `<div class="preview-stop"><span class="preview-stop__dot"></span><span>Colombo Airport Welcome</span></div>`,
          ...stops.map(
            (s) =>
              `<div class="preview-stop"><span class="preview-stop__dot"></span><span>${s}</span></div>`
          )
        ].join("");
      }

      const nightlyRate = styleMultipliers[selectedStyle] || 210;
      const totalPerGuest = Math.round(days * nightlyRate + stops.length * 45);
      if (previewEstimate) {
        previewEstimate.textContent = `$${totalPerGuest.toLocaleString()} / guest`;
      }
    };

    styleChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        styleChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        selectedStyle = chip.dataset.style || "Luxury Boutique";
        updatePreview();
      });
    });

    daysRange?.addEventListener("input", updatePreview);
    regionChecks.forEach((c) => c.addEventListener("change", updatePreview));

    guestsMinus?.addEventListener("click", () => {
      if (guests > 1) {
        guests -= 1;
        updatePreview();
      }
    });

    guestsPlus?.addEventListener("click", () => {
      if (guests < 14) {
        guests += 1;
        updatePreview();
      }
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("travelerName")?.value.trim() || "Guest";
      const days = daysRange?.value || "10";
      if (confirmation && confirmationMsg) {
        confirmationMsg.textContent = `Thank you, ${name}! Your ${days}-day ${selectedStyle} Sri Lanka circuit for ${guests} ${
          guests === 1 ? "guest" : "guests"
        } has been drafted.`;
        confirmation.hidden = false;
      }
    });

    updatePreview();
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initCursor();
    initScrollEffects();
    initMobileDrawer();
    initParticles();
    initRevealAndCounters();
    initDestinations();
    initRouteMap();
    initExperiencesSlider();
    initSeasons();
    initPlanner();
  });
})();
