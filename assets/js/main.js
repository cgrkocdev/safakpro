(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.querySelector(".menu-toggle");
    var mobileNav = document.querySelector(".nav-mobile");
    var overlay = document.querySelector(".nav-overlay");

    if (!toggle || !mobileNav) return;

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "nav-overlay";
      overlay.setAttribute("aria-hidden", "true");
      document.body.appendChild(overlay);
    }

    function setMenuOpen(open) {
      toggle.classList.toggle("open", open);
      mobileNav.classList.toggle("open", open);
      overlay.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      overlay.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.classList.toggle("nav-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    function closeMenu() {
      setMenuOpen(false);
    }

    toggle.setAttribute("type", "button");

    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      setMenuOpen(!mobileNav.classList.contains("open"));
    });

    overlay.addEventListener("click", closeMenu);

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  function initFaq() {
    document.querySelectorAll(".faq-question").forEach(function (btn) {
      btn.setAttribute("type", "button");
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach(function (el) {
          el.classList.remove("open");
        });
        if (!wasOpen) item.classList.add("open");
      });
    });
  }

  function initContactForm() {
    var contactForm = document.getElementById("contact-form");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("form-message");
      if (msg) {
        msg.hidden = false;
        msg.textContent = "Mesajınız alındı. En kısa sürede size dönüş yapacağız.";
        msg.className = "form-success";
      }
      contactForm.reset();
    });
  }

  function initHeroSlider() {
    var carousel = document.querySelector(".hero-carousel");
    if (!carousel) return;

    var track = carousel.querySelector(".hero-carousel-track");
    var slides = carousel.querySelectorAll(".hero-slide");
    var dotsWrap = carousel.querySelector(".hero-carousel-dots");
    var prevBtn = carousel.querySelector(".hero-carousel-prev");
    var nextBtn = carousel.querySelector(".hero-carousel-next");
    var progressBar = carousel.querySelector(".hero-carousel-progress-bar");
    var viewport = carousel.querySelector(".hero-carousel-viewport");

    var total = slides.length;
    var current = 0;
    var autoplayMs = parseInt(carousel.getAttribute("data-autoplay"), 10) || 5500;
    var timer = null;
    var progressTimer = null;
    var touchStartX = 0;
    var touchDeltaX = 0;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero-carousel-dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Slayt " + (i + 1));
      dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
      dot.addEventListener("click", function () {
        goTo(i);
        restartAutoplay();
      });
      dotsWrap.appendChild(dot);
    });

    var dots = dotsWrap.querySelectorAll(".hero-carousel-dot");

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === current);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === current);
        dot.setAttribute("aria-selected", i === current ? "true" : "false");
      });
      resetProgress();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function resetProgress() {
      if (!progressBar) return;
      progressBar.style.width = "0%";
      clearInterval(progressTimer);
      var start = Date.now();
      progressTimer = setInterval(function () {
        var pct = Math.min(((Date.now() - start) / autoplayMs) * 100, 100);
        progressBar.style.width = pct + "%";
        if (pct >= 100) clearInterval(progressTimer);
      }, 50);
    }

    function startAutoplay() {
      clearInterval(timer);
      timer = setInterval(next, autoplayMs);
      resetProgress();
    }

    function stopAutoplay() {
      clearInterval(timer);
      clearInterval(progressTimer);
      if (progressBar) progressBar.style.width = "0%";
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restartAutoplay(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); restartAutoplay(); });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", startAutoplay);

    if (viewport) {
      viewport.addEventListener("touchstart", function (e) {
        touchStartX = e.changedTouches[0].screenX;
        touchDeltaX = 0;
        stopAutoplay();
      }, { passive: true });

      viewport.addEventListener("touchmove", function (e) {
        touchDeltaX = e.changedTouches[0].screenX - touchStartX;
      }, { passive: true });

      viewport.addEventListener("touchend", function () {
        if (Math.abs(touchDeltaX) > 50) {
          if (touchDeltaX < 0) next();
          else prev();
        }
        restartAutoplay();
      }, { passive: true });
    }

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); restartAutoplay(); }
      if (e.key === "ArrowRight") { e.preventDefault(); next(); restartAutoplay(); }
    });

    carousel.setAttribute("tabindex", "0");

    goTo(0);
    startAutoplay();
  }

  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    window.addEventListener("scroll", function () {
      header.style.boxShadow = window.scrollY > 10 ? "0 2px 20px rgba(26,39,68,0.08)" : "none";
    }, { passive: true });
  }

  function init() {
    initMobileNav();
    initHeroSlider();
    initFaq();
    initContactForm();
    initHeaderScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
