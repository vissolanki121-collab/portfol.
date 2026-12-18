/* ==========================================================================
   Vishwa Solanki Portfolio — Interactive Behaviours & 3D Metallic Visual
   Pure Vanilla JS (ES6+), Zero External Runtime Dependencies
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------- 1. Cinematic Preloader -------------------- */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    const bar = document.getElementById("preloader-bar");
    if (!preloader) return;

    if (prefersReducedMotion) {
      preloader.classList.add("is-done");
      return;
    }

    requestAnimationFrame(() => {
      if (bar) bar.style.width = "100%";
    });

    const dismiss = () => preloader.classList.add("is-done");
    window.setTimeout(dismiss, 520);
  }

  /* -------------------- 2. Hero Identity Cycler -------------------- */
  function initIdentityCycler() {
    const el = document.getElementById("hero-identity");
    if (!el || prefersReducedMotion) return;

    const raw = el.getAttribute("data-words") || "AI Explorer,Developer,Builder";
    const words = raw.split(",").map((w) => w.trim()).filter(Boolean);
    if (words.length < 2) return;

    let index = 0;
    window.setInterval(() => {
      el.classList.add("is-changing");
      window.setTimeout(() => {
        index = (index + 1) % words.length;
        el.textContent = words[index];
        el.classList.remove("is-changing");
      }, 240);
    }, 2600);
  }

  /* -------------------- 3. Lightweight 3D Metallic Sculpture -------------------- */
  function initMetallicSculpture() {
    const canvas = document.getElementById("metallic-3d-canvas");
    const frame = document.getElementById("sculpture-frame");
    if (!canvas || !frame) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      frame.classList.add("canvas-disabled");
      return;
    }

    // Build icosahedron geometry
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const verts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];

    const lightDir = normalize([-0.55, -0.65, 0.72]);
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let angleY = 0.45;
    let angleX = 0.35;
    let isVisible = true;
    let rafId = null;

    function normalize(v) {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    }

    function rotatePoint([x, y, z], rx, ry) {
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;

      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      return [x1, y2, z2];
    }

    function resizeCanvas() {
      const rect = frame.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(240, Math.round(rect.width));
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawGyroRing(cx, cy, radius, tiltX, tiltY, rotZ, alpha) {
      const steps = 64;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const px = Math.cos(t) * radius;
        const py = Math.sin(t) * radius * Math.cos(rotZ);
        const pz = Math.sin(t) * radius * Math.sin(rotZ);
        const [rx, ry, rz] = rotatePoint([px, py, pz], tiltX, tiltY);
        const perspective = 420 / (420 - rz * 0.45);
        const sx = cx + rx * perspective;
        const sy = cy + ry * perspective;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = `rgba(218, 223, 232, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function renderFrame() {
      const rect = frame.getBoundingClientRect();
      const size = rect.width || 420;
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.24;

      ctx.clearRect(0, 0, size, size);

      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;

      const rx = angleX + pointerY * 0.45;
      const ry = angleY + pointerX * 0.45;

      // Subtle concentric metallic orbital rings
      drawGyroRing(cx, cy, size * 0.37, rx * 0.7 + 0.4, ry * 0.8, 0.35, 0.16);
      drawGyroRing(cx, cy, size * 0.33, -rx * 0.5 + 1.05, ry * 0.6 + 0.5, -0.45, 0.24);
      drawGyroRing(cx, cy, size * 0.41, rx * 0.35 - 0.6, -ry * 0.45, 0.8, 0.10);

      // Transform vertices
      const transformed = verts.map((v) => rotatePoint(v, rx, ry));

      // Collect and depth-sort visible faces
      const projectedFaces = [];
      for (const [ia, ib, ic] of faces) {
        const a = transformed[ia];
        const b = transformed[ib];
        const c = transformed[ic];

        const ux = b[0] - a[0];
        const uy = b[1] - a[1];
        const uz = b[2] - a[2];
        const vx = c[0] - a[0];
        const vy = c[1] - a[1];
        const vz = c[2] - a[2];

        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;

        // Back-face culling
        if (nz <= 0) continue;

        const norm = normalize([nx, ny, nz]);
        const diffuse = Math.max(0, norm[0] * lightDir[0] + norm[1] * lightDir[1] + norm[2] * lightDir[2]);
        const specular = Math.pow(diffuse, 6);
        const depth = (a[2] + b[2] + c[2]) / 3;

        projectedFaces.push({ a, b, c, diffuse, specular, depth });
      }

      projectedFaces.sort((f1, f2) => f1.depth - f2.depth);

      const project = ([x, y, z]) => {
        const p = 3.4 / (3.4 - z);
        return [cx + x * radius * p, cy + y * radius * p];
      };

      for (const f of projectedFaces) {
        const [ax, ay] = project(f.a);
        const [bx, by] = project(f.b);
        const [cx2, cy2] = project(f.c);

        const baseShade = Math.round(18 + f.diffuse * 52 + f.specular * 95);
        const edgeAlpha = (0.18 + f.diffuse * 0.42).toFixed(2);

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.lineTo(cx2, cy2);
        ctx.closePath();

        ctx.fillStyle = `rgb(${baseShade}, ${baseShade + 2}, ${baseShade + 6})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(228, 232, 240, ${edgeAlpha})`;
        ctx.lineWidth = 0.95;
        ctx.stroke();
      }

      // Highlight key vertices with subtle silver nodes
      for (const v of transformed) {
        if (v[2] > 0.15) {
          const [vx, vy] = project(v);
          ctx.beginPath();
          ctx.arc(vx, vy, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(244, 246, 250, ${(0.25 + v[2] * 0.55).toFixed(2)})`;
          ctx.fill();
        }
      }
    }

    function tick() {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        rafId = null;
        return;
      }
      angleY += 0.0042;
      angleX += 0.0018;
      renderFrame();
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (!prefersReducedMotion && !rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    resizeCanvas();
    renderFrame();
    startLoop();

    window.addEventListener("resize", () => {
      resizeCanvas();
      renderFrame();
    }, { passive: true });

    frame.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion) return;
      const rect = frame.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }, { passive: true });

    frame.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startLoop();
      }, { threshold: 0.05 });
      obs.observe(frame);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startLoop();
    });
  }

  /* -------------------- 4. Portrait Fallback Handling -------------------- */
  function initImageFallbacks() {
    const portrait = document.querySelector(".portrait-img");
    if (!portrait) return;

    const frame = portrait.closest(".portrait-frame");
    const markFallback = () => {
      if (frame) frame.classList.add("is-fallback");
    };

    portrait.addEventListener("error", markFallback);
    if (portrait.complete && portrait.naturalWidth === 0) {
      markFallback();
    }
  }

  /* -------------------- 5. Navigation, Scroll Progress & Mobile Menu -------------------- */
  function initNavigation() {
    const nav = document.querySelector(".floating-nav");
    const progressBar = document.getElementById("scroll-progress");
    const toggleBtn = document.getElementById("nav-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));

    // Map every visible section to one of the 6 primary navbar items
    const sectionMap = {
      home: "home",
      about: "about",
      skills: "skills",
      projects: "projects",
      building: "projects",
      exploring: "projects",
      journey: "journey",
      beyond: "journey",
      github: "contact",
      resume: "contact",
      contact: "contact",
    };

    function setActiveLink(sectionId) {
      const navTarget = sectionMap[sectionId] || "home";
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === navTarget);
      });
      mobileLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === navTarget);
      });
    }

    function updateScrollUI() {
      const scrollTop = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
      if (nav) nav.classList.toggle("is-scrolled", scrollTop > 28);
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if ("IntersectionObserver" in window) {
      const sections = Array.from(document.querySelectorAll("main section[id]:not([hidden])"));
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveLink(visible[0].target.id);
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    function closeMobileMenu() {
      if (!toggleBtn || !mobileMenu) return;
      toggleBtn.setAttribute("aria-expanded", "false");
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
    }

    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!isOpen));
        mobileMenu.classList.toggle("is-open", !isOpen);
        mobileMenu.setAttribute("aria-hidden", String(isOpen));
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMobileMenu();
      });

      document.addEventListener("click", (e) => {
        if (!mobileMenu.classList.contains("is-open")) return;
        const header = document.querySelector(".site-header");
        if (header && !header.contains(e.target)) {
          closeMobileMenu();
        }
      });
    }
  }

  /* -------------------- 6. Scroll-Triggered Reveals -------------------- */
  function initScrollReveals() {
    const reveals = Array.from(document.querySelectorAll(".reveal"));
    if (reveals.length === 0) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* -------------------- 7. Interactive Card Mouse Sheen -------------------- */
  function initInteractiveCards() {
    if (prefersReducedMotion) return;
    const cards = document.querySelectorAll(".interactive-card");
    cards.forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mouse-x", `${x.toFixed(1)}%`);
          card.style.setProperty("--mouse-y", `${y.toFixed(1)}%`);
        },
        { passive: true }
      );
    });
  }

  /* -------------------- 8. Desktop Custom Cursor -------------------- */
  function initCustomCursor() {
    if (prefersReducedMotion) return;
    const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsFinePointer) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    document.body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let active = false;

    document.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
        if (!active) {
          active = true;
          ringX = mouseX;
          ringY = mouseY;
          dot.classList.add("is-visible");
          ring.classList.add("is-visible");
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      active = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    });

    const interactiveSelectors = "a, button, input, textarea, .interactive-card, .skill-tag";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelectors)) {
        ring.classList.add("is-hover");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelectors)) {
        ring.classList.remove("is-hover");
      }
    });

    function animateRing() {
      if (active) {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.left = `${ringX.toFixed(1)}px`;
        ring.style.top = `${ringY.toFixed(1)}px`;
      }
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);
  }

  /* -------------------- 9. Contact Form (Formspree or Honest Mailto Fallback) -------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const helperEl = document.getElementById("form-helper");
    const submitBtn = document.getElementById("contact-submit");
    if (!form || !statusEl || !submitBtn) return;

    const formspreeEndpoint = (form.dataset.formspreeEndpoint || "").trim();
    if (formspreeEndpoint && helperEl) {
      helperEl.textContent = "Messages are delivered directly via Formspree.";
    }

    function showStatus(message, isError = false) {
      statusEl.textContent = message;
      statusEl.classList.toggle("is-error", isError);
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        showStatus("Please complete all fields before sending.", true);
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showStatus("Please enter a valid email address.", true);
        return;
      }

      // If Formspree endpoint is configured, submit via HTTPS POST
      if (formspreeEndpoint) {
        submitBtn.disabled = true;
        showStatus("Sending your message...");
        try {
          const response = await fetch(formspreeEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ name, email, subject, message }),
          });
          if (!response.ok) {
            throw new Error("Submission failed");
          }
          form.reset();
          showStatus("Thank you — your message has been sent.");
        } catch (_err) {
          showStatus(
            "Unable to submit through Formspree right now. Please email vissolanki121@gmail.com directly.",
            true
          );
        } finally {
          submitBtn.disabled = false;
        }
        return;
      }

      // Honest Mailto Fallback (no backend configured yet)
      const bodyText = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:vissolanki121@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

      const tempLink = document.createElement("a");
      tempLink.href = mailtoUrl;
      tempLink.style.display = "none";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);

      showStatus("Opening your email client to send directly to vissolanki121@gmail.com.");
    });
  }

  /* -------------------- 10. Footer Utilities -------------------- */
  function initFooterUtilities() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const topBtn = document.getElementById("back-to-top");
    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  }

  /* -------------------- Initialize All Modules -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initIdentityCycler();
    initMetallicSculpture();
    initImageFallbacks();
    initNavigation();
    initScrollReveals();
    initInteractiveCards();
    initCustomCursor();
    initContactForm();
    initFooterUtilities();
  });
})();
