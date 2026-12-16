(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const langButtons = document.querySelectorAll("[data-lang-option]");
  const yearEl = document.getElementById("year");
  const metaDesc = document.querySelector('meta[name="description"]');
  const credentialsGrid = document.getElementById("credentials-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  /* ------------------------------------------------------------------------
     Translations (EN / VI)
     ------------------------------------------------------------------------ */
  const translations = {
    en: {
      metaTitle: "Lê Quốc Tiến — Mechatronics Engineering Portfolio",
      metaDesc:
        "Personal portfolio of Lê Quốc Tiến, a 21-year-old final-year Mechatronics Engineering student at Thuy Loi University based in Hanoi, Vietnam.",
      skip: "Skip to content",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      common: {
        viewCert: "View certificate",
        close: "Close",
        verify: "Verify",
      },
      nav: {
        about: "About",
        projects: "Projects",
        skills: "Skills",
        achievements: "Awards",
        credentials: "Certificates",
        contact: "Contact",
      },
      hero: {
        status: "Final-Year Mechatronics Engineering Student",
        subtitle:
          "Final-year <strong>Mechatronics Engineering</strong> student at <strong>Thuy Loi University</strong>, focused on bridging mechanical design, electronics, and embedded control into practical engineering systems.",
        location: "Hanoi, Vietnam",
        university: "Thuy Loi University",
        age: "21 Years Old",
        ctaProjects: "Explore Projects",
        ctaContact: "Contact Me",
      },
      about: {
        eyebrow: "01 / About",
        title: "A bit about me",
        p1: "Hi, I’m <strong>Lê Quốc Tiến</strong>, a 21-year-old final-year student pursuing a degree in <strong>Mechatronics Engineering</strong> at <strong>Thuy Loi University</strong> in Hanoi, Vietnam.",
        p2: "My studies sit at the intersection of mechanics, electronics, and software. I enjoy understanding how physical hardware interacts with control logic—from designing mechanical structures and wiring circuits to writing code that brings systems to life.",
        p3: "As I approach graduation, I’m building out my engineering portfolio, refining my hands-on skills, and looking forward to contributing to real-world automation, robotics, and embedded engineering projects.",
        profileKicker: "Profile",
        facts: {
          nameLabel: "Name",
          ageLabel: "Age",
          locationLabel: "Location",
          locationValue: "Hanoi, Vietnam",
          universityLabel: "University",
          universityValue: "Thuy Loi University",
          majorLabel: "Major",
          majorValue: "Mechatronics Engineering",
          statusLabel: "Status",
          statusValue: "Final-Year Student",
        },
      },
      projects: {
        eyebrow: "02 / Projects",
        title: "Selected Work",
        lead: "",
        badge: "Example",
        p1: {
          title: "Example 1",
          desc: "",
        },
        p2: {
          title: "Example 2",
          desc: "",
        },
        p3: {
          title: "Example 3",
          desc: "",
        },
      },
      skills: {
        eyebrow: "03 / Skills",
        title: "Technical Toolkit",
        lead: "",
        s1: {
          title: "AutoCAD (2D Drafting)",
          note: "Creating and editing 2D technical drawings.",
        },
        s2: {
          title: "SolidWorks (3D Modeling)",
          note: "3D part modeling, assemblies, and mechanical design.",
        },
        s3: {
          title: "Proteus (Circuit Design)",
          note: "Circuit design and simulation.",
        },
        s4: {
          title: "AI Tools",
          note: "Using AI tools effectively for research, coding, and productivity.",
        },
        s5: {
          title: "Computer & Office Skills",
          note: "Strong computer proficiency and office software (Word, Excel, PowerPoint).",
        },
      },
      achievements: {
        eyebrow: "04 / Achievements & Awards",
        title: "Achievements & Awards",
        lead: "",
        badgeAward: "Award",
        badgeScholarship: "Scholarship",
        badgeHonor: "Competition",
        a1: {
          title: "Third Prize (Faculty Level) — 39th Student Scientific Research Conference",
          org: "Thuy Loi University — Faculty of Mechanical Engineering",
          desc: "Awarded Third Prize at the Faculty of Mechanical Engineering level during the 39th Student Scientific Research Conference (2025–2026).",
        },
        a2: {
          title: "36th National Olympiad in Mechanics — Theory of Mechanisms & Machines",
          org: "Vietnam Association for Mechanics",
          desc: "Represented Thuy Loi University at the 36th National Olympiad in Mechanics in the subject of Theory of Mechanisms and Machines.",
        },
      },
      credentials: {
        eyebrow: "05 / Certificates & Activities",
        title: "Certificates & Extracurriculars",
        lead: "",
        badgeCert: "Certificate",
        badgeActivity: "Activity",
        filters: {
          all: "All",
          certificates: "Course Certificates",
          activities: "Extracurricular Activities",
        },
        c1: {
          title: "AI Career Readiness Training (ASEAN Ahead)",
          org: "ASEAN Foundation · Supported by LinkedIn",
          desc: "Certificate of Completion for the AI Career Readiness Training program on ada.aseanfoundation.org.",
        },
        c2: {
          title: "CS50x: Introduction to Computer Science",
          org: "Harvard University (CS50)",
          desc: "Completed Harvard’s CS50x curriculum including ten problem sets and one final project.",
        },
        c3: {
          title: "Machine Learning Onramp",
          org: "MathWorks Training Services",
          desc: "Completed 100% of the self-paced Machine Learning Onramp training course.",
        },
        c4: {
          title: "Claude 101",
          org: "Anthropic",
          desc: "Certificate of Completion issued by Anthropic (Certificate No: guntuuejqgdm).",
        },
        c5: {
          title: "MATLAB Onramp",
          org: "MathWorks Training Services",
          desc: "Completed 100% of the self-paced MATLAB Onramp training course.",
        },
        c6: {
          title: "CS50’s Introduction to Cybersecurity",
          org: "Harvard University (CS50)",
          desc: "Completed Harvard’s CS50 Introduction to Cybersecurity including five assignments and one final project.",
        },
        a1: {
          title: "Example 1",
          org: "",
          desc: "",
        },
        a2: {
          title: "Example 2",
          org: "",
          desc: "",
        },
      },
      contact: {
        eyebrow: "06 / Contact",
        title: "Get in touch",
        lead: "",
        emailLabel: "Email",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
        locationLabel: "Location",
        locationValue: "Hanoi, Vietnam",
        locationHint: "Thuy Loi University · GMT+7",
      },
      footer: {
        tagline: "Built with a minimalist engineering focus.",
        backToTop: "Back to top ↑",
      },
    },

    vi: {
      metaTitle: "Lê Quốc Tiến — Portfolio Kỹ thuật Cơ điện tử",
      metaDesc:
        "Trang portfolio cá nhân của Lê Quốc Tiến, sinh viên năm cuối 21 tuổi ngành Kỹ thuật Cơ điện tử tại Trường Đại học Thủy Lợi, Hà Nội, Việt Nam.",
      skip: "Chuyển đến nội dung chính",
      themeToDark: "Chuyển sang chế độ tối",
      themeToLight: "Chuyển sang chế độ sáng",
      common: {
        viewCert: "Xem chứng nhận",
        close: "Đóng",
        verify: "Xác thực",
      },
      nav: {
        about: "Giới thiệu",
        projects: "Dự án",
        skills: "Kỹ năng",
        achievements: "Thành tựu",
        credentials: "Chứng nhận",
        contact: "Liên hệ",
      },
      hero: {
        status: "Sinh viên năm cuối ngành Kỹ thuật Cơ điện tử",
        subtitle:
          "Sinh viên năm cuối ngành <strong>Kỹ thuật Cơ điện tử</strong> tại <strong>Trường Đại học Thủy Lợi</strong>, tập trung kết nối thiết kế cơ khí, điện tử và điều khiển nhúng thành các hệ thống kỹ thuật thực tiễn.",
        location: "Hà Nội, Việt Nam",
        university: "Đại học Thủy Lợi",
        age: "21 tuổi",
        ctaProjects: "Xem dự án",
        ctaContact: "Liên hệ",
      },
      about: {
        eyebrow: "01 / Giới thiệu",
        title: "Đôi nét về bản thân",
        p1: "Xin chào, mình là <strong>Lê Quốc Tiến</strong>, 21 tuổi, hiện là sinh viên năm cuối chuyên ngành <strong>Kỹ thuật Cơ điện tử</strong> tại <strong>Trường Đại học Thủy Lợi</strong>, Hà Nội.",
        p2: "Lĩnh vực mình theo học nằm ở giao điểm giữa cơ khí, điện tử và phần mềm. Mình thích tìm hiểu cách phần cứng vật lý phối hợp với thuật toán điều khiển — từ thiết kế kết cấu cơ khí, đấu nối mạch điện cho đến lập trình giúp hệ thống vận hành chính xác.",
        p3: "Trong giai đoạn chuẩn bị tốt nghiệp, mình đang hoàn thiện portfolio kỹ thuật, trau dồi kỹ năng thực hành và mong muốn đóng góp vào các dự án thực tế về tự động hóa, robot và hệ thống nhúng.",
        profileKicker: "Thông tin nhanh",
        facts: {
          nameLabel: "Họ và tên",
          ageLabel: "Tuổi",
          locationLabel: "Địa điểm",
          locationValue: "Hà Nội, Việt Nam",
          universityLabel: "Trường",
          universityValue: "Đại học Thủy Lợi",
          majorLabel: "Chuyên ngành",
          majorValue: "Kỹ thuật Cơ điện tử",
          statusLabel: "Hiện tại",
          statusValue: "Sinh viên năm cuối",
        },
      },
      projects: {
        eyebrow: "02 / Dự án",
        title: "Dự án tiêu biểu",
        lead: "",
        badge: "Example",
        p1: {
          title: "Example 1",
          desc: "",
        },
        p2: {
          title: "Example 2",
          desc: "",
        },
        p3: {
          title: "Example 3",
          desc: "",
        },
      },
      skills: {
        eyebrow: "03 / Kỹ năng",
        title: "Bộ công cụ Kỹ thuật",
        lead: "",
        s1: {
          title: "AutoCAD (Vẽ 2D)",
          note: "Lập và chỉnh sửa bản vẽ kỹ thuật 2D.",
        },
        s2: {
          title: "SolidWorks (Thiết kế 3D)",
          note: "Mô hình hóa chi tiết 3D, lắp ráp và thiết kế cơ khí.",
        },
        s3: {
          title: "Proteus (Thiết kế mạch)",
          note: "Thiết kế và mô phỏng mạch điện tử.",
        },
        s4: {
          title: "Công cụ AI",
          note: "Sử dụng thành thạo các công cụ AI cho nghiên cứu, lập trình và công việc.",
        },
        s5: {
          title: "Tin học & Văn phòng",
          note: "Sử dụng máy tính tốt và thành thạo phần mềm văn phòng (Word, Excel, PowerPoint).",
        },
      },
      achievements: {
        eyebrow: "04 / Thành tựu & Giải thưởng",
        title: "Thành tựu & Giải thưởng",
        lead: "",
        badgeAward: "Giải thưởng",
        badgeScholarship: "Học bổng",
        badgeHonor: "Cuộc thi",
        a1: {
          title: "Giải Ba cấp Khoa — Hội nghị Khoa học Sinh viên lần thứ 39",
          org: "Trường Đại học Thủy Lợi — Khoa Cơ khí",
          desc: "Khen tặng đạt giải Ba cấp Khoa Cơ khí tại Hội nghị Khoa học Sinh viên lần thứ 39, năm học 2025–2026.",
        },
        a2: {
          title: "Olympic Cơ học Toàn quốc lần thứ 36 — Môn Nguyên lý máy",
          org: "Hội Cơ học Việt Nam — BTC Olympic Cơ học Toàn quốc",
          desc: "Chứng nhận đại diện Trường Đại học Thủy Lợi tham dự kỳ thi Olympic Cơ học Toàn quốc lần thứ 36, môn Nguyên lý máy.",
        },
      },
      credentials: {
        eyebrow: "05 / Chứng nhận & Hoạt động",
        title: "Chứng nhận & Hoạt động ngoại khóa",
        lead: "",
        badgeCert: "Chứng nhận",
        badgeActivity: "Ngoại khóa",
        filters: {
          all: "Tất cả",
          certificates: "Chứng nhận khóa học",
          activities: "Hoạt động ngoại khóa",
        },
        c1: {
          title: "AI Career Readiness Training (ASEAN Ahead)",
          org: "ASEAN Foundation · Hỗ trợ bởi LinkedIn",
          desc: "Chứng nhận hoàn thành chương trình đào tạo AI Career Readiness Training trên nền tảng ada.aseanfoundation.org.",
        },
        c2: {
          title: "CS50x: Nhập môn Khoa học Máy tính",
          org: "Đại học Harvard (CS50)",
          desc: "Hoàn thành khóa học CS50x của Đại học Harvard gồm 10 bài tập lập trình và 1 đồ án cuối khóa.",
        },
        c3: {
          title: "Machine Learning Onramp",
          org: "MathWorks Training Services",
          desc: "Hoàn thành 100% khóa học tự học Machine Learning Onramp của MathWorks.",
        },
        c4: {
          title: "Claude 101",
          org: "Anthropic",
          desc: "Chứng nhận hoàn thành khóa học Claude 101 do Anthropic cấp (Mã chứng nhận: guntuuejqgdm).",
        },
        c5: {
          title: "MATLAB Onramp",
          org: "MathWorks Training Services",
          desc: "Hoàn thành 100% khóa học tự học MATLAB Onramp của MathWorks.",
        },
        c6: {
          title: "CS50: Nhập môn An ninh mạng (Cybersecurity)",
          org: "Đại học Harvard (CS50)",
          desc: "Hoàn thành khóa học nhập môn An ninh mạng của Đại học Harvard gồm 5 bài tập và 1 đồ án cuối khóa.",
        },
        a1: {
          title: "Example 1",
          org: "",
          desc: "",
        },
        a2: {
          title: "Example 2",
          org: "",
          desc: "",
        },
      },
      contact: {
        eyebrow: "06 / Liên hệ",
        title: "Kết nối với mình",
        lead: "",
        emailLabel: "Email",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
        locationLabel: "Địa điểm",
        locationValue: "Hà Nội, Việt Nam",
        locationHint: "Đại học Thủy Lợi · GMT+7",
      },
      footer: {
        tagline: "Thiết kế theo phong cách kỹ thuật tối giản.",
        backToTop: "Lên đầu trang ↑",
      },
    },
  };

  function lookup(dict, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), dict);
  }

  let currentLang = "en";

  try {
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "vi" || savedLang === "en") {
      currentLang = savedLang;
    }
  } catch (_) {}

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  function getCurrentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButtonLabel() {
    if (!themeToggle) return;
    const isDark = getCurrentTheme() === "dark";
    const dict = translations[currentLang];
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? dict.themeToLight : dict.themeToDark
    );
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    updateThemeButtonLabel();
    if (persist) {
      try {
        localStorage.setItem("theme", theme);
      } catch (_) {}
    }
  }

  /* ------------------------------------------------------------------------
     Certificates & Extracurricular Activities Filter
     ------------------------------------------------------------------------ */
  function applyFilter(filter) {
    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (!credentialsGrid) return;
    let visibleIdx = 0;
    credentialsGrid.querySelectorAll(".credential-card").forEach((card) => {
      const cat = card.getAttribute("data-category");
      const show =
        !card.hasAttribute("data-placeholder") &&
        (filter === "all" || cat === filter);
      card.hidden = !show;
      card.classList.remove("is-filtering-in");
      if (show) {
        void card.offsetWidth;
        card.style.animationDelay = `${visibleIdx * 55}ms`;
        card.classList.add("is-filtering-in");
        visibleIdx += 1;
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      applyFilter(filter);
    });
  });

  /* ------------------------------------------------------------------------
     Certificate Viewer (view-only modal, no download links)
     Note: a static site cannot fully prevent saving an image; these are deterrents.
     ------------------------------------------------------------------------ */
  const certModal = document.getElementById("cert-modal");
  const certContent = document.getElementById("cert-modal-content");
  const certTitle = document.getElementById("cert-modal-title");
  let certOpener = null;

  function closeCert() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    certContent.textContent = "";
    document.body.style.overflow = "";
    if (certOpener) certOpener.focus();
  }

  function openCert(src, title, opener) {
    if (!certModal) return;
    certOpener = opener;
    const img = document.createElement("img");
    img.src = src;
    img.alt = title;
    img.draggable = false;
    certContent.textContent = "";
    certContent.appendChild(img);
    certTitle.textContent = title;
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("cert-modal-close").focus();
  }

  document.querySelectorAll("[data-cert-src]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const card = el.closest("article");
      const heading = card && card.querySelector("h3");
      openCert(
        el.getAttribute("data-cert-src"),
        heading ? heading.textContent.trim() : "Certificate",
        el
      );
    });
  });

  if (certModal) {
    certModal.addEventListener("click", (event) => {
      if (event.target === certModal) closeCert();
    });
    document.getElementById("cert-modal-close").addEventListener("click", closeCert);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeCert();
    });
  }

  // Block right-click save and dragging on certificate images
  document
    .querySelectorAll(".achievement-preview, .credential-preview, #cert-modal")
    .forEach((el) => {
      el.addEventListener("contextmenu", (event) => event.preventDefault());
      el.addEventListener("dragstart", (event) => event.preventDefault());
    });

  /* ------------------------------------------------------------------------
     Language Switcher (VI / EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, persist) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    root.setAttribute("lang", lang);
    document.title = dict.metaTitle;
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDesc);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = lookup(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const value = lookup(dict, el.getAttribute("data-i18n-html"));
      if (typeof value === "string") {
        el.innerHTML = value;
      }
    });

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-option") === lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    updateThemeButtonLabel();

    if (persist) {
      try {
        localStorage.setItem("lang", lang);
      } catch (_) {}
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang-option");
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  // Initialize language & theme button state
  applyLanguage(currentLang, false);
  applyTheme(getCurrentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // Follow system theme changes only if user has not set a manual preference
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", (event) => {
    try {
      if (!localStorage.getItem("theme")) {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    } catch (_) {}
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu & Global Escape Key
     ------------------------------------------------------------------------ */
  function setMenuOpen(open) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Smooth Inertia Wheel Scrolling, Anchor Easing & Scroll Progress
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let cachedMaxScroll = 0;

  function recalcMaxScroll() {
    cachedMaxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
  }

  function updateScrollProgress(y) {
    const scrollY = typeof y === "number" ? y : window.scrollY;
    const progress =
      cachedMaxScroll > 0 ? Math.min(1, Math.max(0, scrollY / cachedMaxScroll)) : 0;
    root.style.setProperty("--scroll-progress", progress.toFixed(4));
  }

  recalcMaxScroll();
  updateScrollProgress();

  window.addEventListener(
    "resize",
    () => {
      recalcMaxScroll();
      updateScrollProgress();
    },
    { passive: true }
  );
  window.addEventListener("load", () => {
    recalcMaxScroll();
    updateScrollProgress();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      requestAnimationFrame(() => {
        recalcMaxScroll();
        updateScrollProgress();
      });
    });
  });

  if (!prefersReducedMotion) {
    root.classList.add("has-smooth-scroll");

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let lastTime = 0;
    let anchorAnim = null;

    function clampScroll(y) {
      return Math.min(cachedMaxScroll, Math.max(0, y));
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
      anchorAnim = null;
    }

    function tick(now) {
      if (anchorAnim) {
        const elapsed = now - anchorAnim.startTime;
        const t = Math.min(1, elapsed / anchorAnim.duration);
        const eased = easeInOutCubic(t);
        currentY = anchorAnim.startY + (anchorAnim.endY - anchorAnim.startY) * eased;
        targetY = currentY;
        window.scrollTo(0, currentY);
        updateScrollProgress(currentY);

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          window.scrollTo(0, anchorAnim.endY);
          currentY = anchorAnim.endY;
          targetY = anchorAnim.endY;
          updateScrollProgress(currentY);
          stopLoop();
        }
        return;
      }

      const dt = lastTime ? Math.min(32, now - lastTime) : 16.67;
      lastTime = now;

      // Crisp, zero-lag frame-rate independent exponential smoothing
      const factor = 1 - Math.exp(-0.0125 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.35) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        updateScrollProgress(currentY);
        stopLoop();
        return;
      }

      currentY += diff * factor;
      window.scrollTo(0, currentY);
      updateScrollProgress(currentY);
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    // Smooth mouse-wheel inertia (only for stepped mouse wheels; precision trackpads stay native GPU-smooth)
    window.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || event.metaKey) return;
        if (certModal && !certModal.hidden) return;

        const isPrecisionTrackpad =
          event.deltaMode === 0 &&
          Math.abs(event.deltaY) < 40 &&
          Math.abs(event.deltaY) > 0;

        if (isPrecisionTrackpad && rafId === null) {
          return;
        }

        event.preventDefault();
        recalcMaxScroll();

        if (anchorAnim) {
          anchorAnim = null;
          currentY = window.scrollY;
          targetY = currentY;
        }

        let deltaY = event.deltaY;
        if (event.deltaMode === 1) deltaY *= 32;
        else if (event.deltaMode === 2) deltaY *= window.innerHeight * 0.85;

        if (rafId === null) {
          currentY = window.scrollY;
          targetY = currentY;
        }

        targetY = clampScroll(targetY + deltaY * 0.92);
        startLoop();
      },
      { passive: false }
    );

    // Keep synced when user drags scrollbar, uses trackpad, keyboard, or touch
    window.addEventListener(
      "scroll",
      () => {
        if (rafId === null) {
          currentY = window.scrollY;
          targetY = currentY;
          updateScrollProgress(currentY);
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerdown", () => {
      if (rafId !== null) {
        stopLoop();
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    });

    window.addEventListener("keydown", (event) => {
      const navKeys = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ];
      if (navKeys.includes(event.key)) {
        stopLoop();
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    });

    // Smooth eased glide for internal section links
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        event.preventDefault();
        recalcMaxScroll();

        const headerHeight =
          parseFloat(
            getComputedStyle(root).getPropertyValue("--header-height")
          ) || 68;
        const destinationY =
          href === "#top"
            ? 0
            : clampScroll(
                targetEl.getBoundingClientRect().top +
                  window.scrollY -
                  headerHeight -
                  16
              );

        const distance = Math.abs(destinationY - window.scrollY);
        const duration = Math.min(820, Math.max(420, 380 + distance * 0.24));

        stopLoop();
        anchorAnim = {
          startY: window.scrollY,
          endY: destinationY,
          startTime: performance.now(),
          duration,
        };
        rafId = requestAnimationFrame(tick);

        if (history.pushState) {
          history.pushState(null, "", href);
        }
      });
    });
  } else {
    window.addEventListener("scroll", () => updateScrollProgress(), {
      passive: true,
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Link & Bidirectional Smooth Scroll Reveal (Up & Down)
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", isMatch);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".section-header, .about-body, .card"
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
          } else {
            // Reset offset direction based on where the element exited so scrolling
            // back down or back up glides smoothly from the natural direction
            const rect = entry.boundingClientRect;
            if (rect.top >= window.innerHeight) {
              el.style.setProperty("--reveal-offset", "18px");
              el.classList.remove("is-visible");
            } else if (rect.bottom <= 0) {
              el.style.setProperty("--reveal-offset", "-18px");
              el.classList.remove("is-visible");
            }
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    // Apply subtle stagger delay for cards inside each grid
    document
      .querySelectorAll(
        ".projects-grid, .skills-grid, .achievements-grid, .credentials-grid, .contact-grid"
      )
      .forEach((grid) => {
        grid.querySelectorAll(".card").forEach((card, index) => {
          card.style.setProperty(
            "--reveal-delay",
            `${Math.min((index % 3) * 65, 195)}ms`
          );
        });
      });

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }
})();
