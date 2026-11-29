(function () {
  "use strict";

  var cfg = window.__GREENPRO__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  function safe(fn, name) { try { fn(); } catch (e) { if (window.console) console.warn("[" + name + "]", e); } }

  /* ---------- Nav ---------- */
  function initNav() {
    var nav = $("[data-nav]");
    var toggle = $("[data-nav-toggle]");
    var menu = $("#menu");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("is-solid", window.scrollY > 40); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!toggle || !menu) return;
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Anchors (scroll nativo) ---------- */
  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: top, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---------- Reveals (umbral bajo + red de seguridad a 6 s) ---------- */
  function initReveals() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 90 + "ms";
      io.observe(el);
    });
    setTimeout(function () {
      items.forEach(function (el) {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ---------- Hero video ---------- */
  function initHeroVideo() {
    var v = $("[data-hero-video]");
    if (!v) return;
    var p = v.play && v.play();
    if (p && p.catch) p.catch(function () { /* queda el poster */ });
    if (window.gsap && window.ScrollTrigger && !reduced) {
      gsap.to(v, { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }
  }

  /* ---------- Reels: reproducir solo lo visible ---------- */
  function initReels() {
    var vids = $$("[data-reel]");
    if (!vids.length || cfg.reelsAutoplay === false) return;
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (v.preload === "none") v.preload = "metadata";
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { io.observe(v); });
  }

  /* ---------- Showcase fijo + horizontal (escritorio) ---------- */
  function initShowcase() {
    var section = $("[data-showcase]");
    var track = $("[data-showcase-track]");
    var viewport = $("[data-showcase-viewport]");
    if (!section || !track || !viewport || !window.gsap || !window.ScrollTrigger || !gsap.matchMedia) return;
    gsap.registerPlugin(ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add("(min-width: 960px) and (min-height: 600px)", function () {
      section.classList.add("is-pinned");
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth + 48); };
      var tween = gsap.to(track, {
        x: function () { return -dist(); },
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 }
      });
      window.addEventListener("load", function () { ScrollTrigger.refresh(); });
      return function () { section.classList.remove("is-pinned"); tween.kill(); gsap.set(track, { clearProps: "transform" }); };
    });
  }

  /* ---------- Tilt 3D (max 6°) ---------- */
  function initTilt() {
    if (!fineHover) return;
    $$("[data-tilt]").forEach(function (card) {
      var raf = 0;
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          card.style.transform = "rotateY(" + (x * 6).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg) translateY(-4px)";
        });
      });
      card.addEventListener("mouseleave", function () { cancelAnimationFrame(raf); card.style.transform = ""; });
    });
  }

  /* ---------- Flip cards ---------- */
  function initFlip() {
    $$("[data-flip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var on = btn.classList.toggle("is-flipped");
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    var dlg = $("[data-lightbox]");
    if (!dlg || typeof dlg.showModal !== "function") return;
    var img = $("[data-lightbox-img]", dlg);
    var cap = $("[data-lightbox-cap]", dlg);
    $$("[data-shot]").forEach(function (b) {
      b.addEventListener("click", function () {
        var src = b.querySelector("img");
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        cap.textContent = b.getAttribute("data-caption") || "";
        dlg.showModal();
      });
    });
    $("[data-lightbox-close]", dlg).addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- Formulario -> WhatsApp ---------- */
  function initForm() {
    var form = $("[data-form]");
    if (!form) return;
    var status = $("[data-form-status]", form);
    var done = $("[data-form-done]", form);
    var select = $("#f-servicio");
    var number = String(cfg.whatsapp || "").replace(/\D/g, "");

    $$("[data-service]").forEach(function (a) {
      a.addEventListener("click", function () {
        if (select) select.value = a.getAttribute("data-service");
      });
    });

    var direct = $("[data-wa-direct]");
    if (direct) {
      if (number) { direct.href = "https://wa.me/" + number + "?text=" + encodeURIComponent("Hola Green Pro, me gustaría pedir una cotización."); direct.target = "_blank"; direct.rel = "noopener"; }
      else { direct.hidden = true; }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $$(".field", form).forEach(function (f) {
        var input = f.querySelector("input, select, textarea");
        var bad = input && input.required && !String(input.value).trim();
        f.classList.toggle("is-invalid", !!bad);
        if (bad) ok = false;
      });
      if (!ok) { status.textContent = "Revisa los campos marcados."; return; }
      status.textContent = "";
      if (!number) {
        status.textContent = "Modo de prueba: falta configurar el WhatsApp del negocio en lib/manifest.js.";
        return;
      }
      var d = new FormData(form);
      var msg = "Hola Green Pro, soy " + d.get("nombre") + ".\nMe interesa: " + d.get("servicio") + ".\n" +
        (String(d.get("msg") || "").trim() ? d.get("msg") + "\n" : "") + "Mi teléfono: " + d.get("tel");
      window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      form.classList.add("is-done");
      if (done) done.setAttribute("aria-hidden", "false");
    });
  }

  function initYear() { var y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear(); }

  function boot() {
    safe(initYear, "initYear");
    safe(initNav, "initNav");
    safe(initAnchors, "initAnchors");
    safe(initReveals, "initReveals");
    safe(initHeroVideo, "initHeroVideo");
    safe(initReels, "initReels");
    safe(initTilt, "initTilt");
    safe(initFlip, "initFlip");
    safe(initLightbox, "initLightbox");
    safe(initForm, "initForm");
    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
      safe(initShowcase, "initShowcase");
    }
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
