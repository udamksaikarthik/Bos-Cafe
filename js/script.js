/* ===================================================================
   BOS CAFÉ — PROTOTYPE WEBSITE
   Interactivity by Karthik Digital Services (vanilla JS, no libraries)

   Sections: 1 Mobile nav   2 Smooth-scroll / close menu
             3 Menu accordion + category filter
             4 Print menu   5 Menu-card lightbox
             6 Opening hours (today highlight + open/closed now)
             7 Scrollspy nav   8 Footer year
==================================================================== */
(function () {
  "use strict";

  /* ----- 1. MOBILE NAV -------------------------------------------- */
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");

  function closeNav() {
    if (!primaryNav) return;
    primaryNav.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  function toggleNav() {
    var open = primaryNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", toggleNav);
  }

  /* ----- 2. SMOOTH-SCROLL LINKS / CLOSE MENU ---------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function () {
      // CSS scroll-behavior + scroll-padding-top handles the actual scroll;
      // here we just tidy up the mobile menu.
      closeNav();
    });
  });

  // Close mobile menu when clicking outside it
  document.addEventListener("click", function (e) {
    if (
      primaryNav &&
      primaryNav.classList.contains("is-open") &&
      !primaryNav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });

  /* ----- 3. MENU ACCORDION + CATEGORY FILTER ---------------------- */
  var accordion = document.getElementById("menuAccordion");
  var categories = accordion
    ? Array.prototype.slice.call(accordion.querySelectorAll(".menu-cat"))
    : [];

  // Accordion: toggle a single category panel
  categories.forEach(function (cat) {
    var head = cat.querySelector(".menu-cat-head");
    head.addEventListener("click", function () {
      var expanded = head.getAttribute("aria-expanded") === "true";
      head.setAttribute("aria-expanded", String(!expanded));
    });
  });

  // Filter chips
  var filterBar = document.getElementById("menuFilters");
  if (filterBar) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;

      filterBar.querySelectorAll(".chip").forEach(function (c) {
        c.classList.remove("is-active");
      });
      btn.classList.add("is-active");

      var filter = btn.getAttribute("data-filter");

      categories.forEach(function (cat) {
        var head = cat.querySelector(".menu-cat-head");
        if (filter === "all") {
          cat.classList.remove("is-hidden");
        } else if (cat.getAttribute("data-cat") === filter) {
          cat.classList.remove("is-hidden");
          head.setAttribute("aria-expanded", "true"); // open the chosen one
        } else {
          cat.classList.add("is-hidden");
        }
      });
    });
  }

  /* ----- 4. PRINT MENU -------------------------------------------- */
  var printBtn = document.getElementById("printMenuBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      // Make sure every category is visible & open so the print is complete
      categories.forEach(function (cat) {
        cat.classList.remove("is-hidden");
        cat.querySelector(".menu-cat-head").setAttribute("aria-expanded", "true");
      });
      window.print();
    });
  }

  /* ----- 5. MENU-CARD LIGHTBOX ------------------------------------ */
  var gallery = document.getElementById("cardGallery");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");
  var lastFocused = null;
  var slides = [];
  var current = 0;

  if (gallery && lightbox) {
    slides = Array.prototype.slice
      .call(gallery.querySelectorAll(".gallery-thumb"))
      .map(function (thumb) {
        var img = thumb.querySelector("img");
        return { src: thumb.getAttribute("data-full"), cap: img ? img.alt : "" };
      });

    function showSlide(i) {
      current = (i + slides.length) % slides.length;
      lbImg.src = slides[current].src;
      lbImg.alt = slides[current].cap;
      lbCap.textContent = slides[current].cap;
    }

    function openLightbox(i) {
      lastFocused = document.activeElement;
      showSlide(i);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    }

    gallery.addEventListener("click", function (e) {
      var thumb = e.target.closest(".gallery-thumb");
      if (!thumb) return;
      var idx = Array.prototype.indexOf.call(gallery.children, thumb);
      openLightbox(idx);
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { showSlide(current - 1); });
    lbNext.addEventListener("click", function () { showSlide(current + 1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(current - 1);
      if (e.key === "ArrowRight") showSlide(current + 1);
    });
  }

  /* ----- 6. OPENING HOURS ----------------------------------------- */
  // index = JS getDay() (0 = Sunday). [openMins, closeMins, label]
  var HOURS = {
    0: [9 * 60, 17 * 60, "9:00am – 5:00pm"],          // Sunday
    1: [8 * 60, 17 * 60 + 30, "8:00am – 5:30pm"],
    2: [8 * 60, 17 * 60 + 30, "8:00am – 5:30pm"],
    3: [8 * 60, 17 * 60 + 30, "8:00am – 5:30pm"],
    4: [8 * 60, 17 * 60 + 30, "8:00am – 5:30pm"],
    5: [8 * 60, 17 * 60 + 30, "8:00am – 5:30pm"],
    6: [8 * 60, 17 * 60 + 30, "8:00am – 5:30pm"]      // Saturday
  };

  var hoursTodayEl = document.getElementById("hoursToday");
  var hoursCard = document.getElementById("hoursCard");

  if (hoursTodayEl && hoursCard) {
    var now = new Date();
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var todayHours = HOURS[day];

    // Highlight today's row
    var row = hoursCard.querySelector('tr[data-day="' + day + '"]');
    if (row) row.classList.add("is-today");

    var status;
    if (mins < todayHours[0]) {
      status = "Closed now — opens today at " + formatMins(todayHours[0]);
    } else if (mins >= todayHours[1]) {
      status = "Closed now — open again tomorrow";
    } else if (todayHours[1] - mins <= 30) {
      status = "Open now · closing soon (" + todayHours[2] + ")";
    } else {
      status = "Open now · today " + todayHours[2];
    }
    hoursTodayEl.textContent = "Open today: " + todayHours[2] + "  ·  " + status;
  }

  function formatMins(total) {
    var h = Math.floor(total / 60);
    var m = total % 60;
    var period = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + (m < 10 ? "0" + m : m) : ":00") + period;
  }

  /* ----- 7. SCROLLSPY NAV ----------------------------------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".primary-nav .nav-link")
  );
  var spyTargets = navLinks
    .map(function (a) {
      var id = a.getAttribute("href");
      return id && id.length > 1 ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && spyTargets.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    spyTargets.forEach(function (t) { spy.observe(t); });
  }

  /* ----- 8. FOOTER YEAR ------------------------------------------- */
  var yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
