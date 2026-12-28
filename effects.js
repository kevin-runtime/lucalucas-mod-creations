/* Animasi tambahan. Hapus baris effects.css dan effects.js di index.html untuk mematikan. */
(function () {
  "use strict";

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var smooth = "cubic-bezier(.32,.72,0,1)";
  var canAnimate = function () { return !calm.matches && !!Element.prototype.animate; };

  /* 1. Header jadi "pulau" saat digulir */
  var header = document.querySelector(".site-header");
  /* di HP bentuk header tetap, supaya scroll ringan */
  var fixedHeader = window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)");
  function updateHeader() { header.classList.toggle("is-island", !fixedHeader.matches && window.scrollY > 60); }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* 2. Penanda kategori yang meluncur */
  var filters = document.getElementById("filter-list");
  var pill = document.createElement("span");
  pill.className = "filter-pill";
  pill.setAttribute("aria-hidden", "true");
  filters.appendChild(pill);
  filters.classList.add("has-pill");
  function movePill() {
    var active = filters.querySelector(".filter-chip.is-active");
    if (!active) return;
    pill.style.width = active.offsetWidth + "px";
    pill.style.height = active.offsetHeight + "px";
    pill.style.transform = "translate(" + active.offsetLeft + "px," + active.offsetTop + "px)";
  }
  new MutationObserver(movePill).observe(filters, { subtree: true, attributes: true, attributeFilter: ["class"] });
  if ("ResizeObserver" in window) new ResizeObserver(movePill).observe(filters);
  movePill();

  /* 3. Kartu berpindah dengan mulus saat diacak, diurutkan, atau difilter */
  var grid = document.getElementById("products-grid");
  var places = {};
  function remember(animate) {
    if (fixedHeader.matches) return; /* di HP kartu tidak dianimasikan berpindah */
    var next = {};
    Array.prototype.forEach.call(grid.children, function (card) {
      var id = card.getAttribute("data-open-product");
      var now = { x: card.offsetLeft, y: card.offsetTop };
      var old = places[id];
      next[id] = now;
      if (!animate || !old || !canAnimate()) return;
      card.style.animation = "none";
      card.animate(
        [{ transform: "translate(" + (old.x - now.x) + "px," + (old.y - now.y) + "px)" }, { transform: "none" }],
        { duration: 600, easing: smooth }
      );
    });
    places = next;
  }
  new MutationObserver(function () { remember(true); }).observe(grid, { childList: true });
  if ("ResizeObserver" in window) new ResizeObserver(function () { remember(false); }).observe(grid);
  remember(false);

  /* 4. Kilau kaca mengikuti kursor */
  grid.addEventListener("pointermove", function (event) {
    if (event.pointerType !== "mouse") return;
    var card = event.target.closest(".product-card");
    if (!card) return;
    var rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", event.clientX - rect.left + "px");
    card.style.setProperty("--my", event.clientY - rect.top + "px");
  });

  /* 5. Semua popup muncul dan hilang dengan pudar lembut yang sama */
  function fadeDialog(dialog, closeSelector) {
    var closing = false;

    new MutationObserver(function () {
      if (!dialog.open || !canAnimate()) return;
      dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    }).observe(dialog, { attributes: true, attributeFilter: ["open"] });

    function closeSmoothly() {
      if (closing) return;
      if (!canAnimate()) { dialog.close(); return; }
      closing = true;
      dialog.classList.add("is-closing");
      var animation = dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: "ease-in", fill: "forwards" });
      function finish() {
        if (!closing) return;
        window.clearTimeout(backup);
        dialog.close();
        animation.cancel();
        dialog.classList.remove("is-closing");
        closing = false;
      }
      /* cadangan kalau browser terlambat menandai animasi selesai */
      var backup = window.setTimeout(finish, 240);
      animation.onfinish = finish;
    }

    document.addEventListener("click", function (event) {
      if (event.target === dialog || event.target.closest(closeSelector)) {
        event.stopPropagation();
        closeSmoothly();
      }
    }, true);
    dialog.addEventListener("cancel", function (event) { event.preventDefault(); closeSmoothly(); });
  }

  fadeDialog(document.getElementById("product-dialog"), "#dialog-close");
  var buyDialog = document.querySelector(".buy-dialog");
  if (buyDialog) fadeDialog(buyDialog, "[data-buy-close]");

  /* 6. Gambar di popup zoom muncul halus saat diganti */
  var lightboxImage = document.getElementById("lightbox-image");
  lightboxImage.addEventListener("load", function () {
    if (canAnimate()) lightboxImage.animate([{ opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 350, easing: smooth });
  });

  /* 7. Notifikasi ditaruh di lapisan teratas agar selalu muncul di atas popup */
  var toast = document.getElementById("toast");
  if (toast.showPopover) {
    toast.setAttribute("popover", "manual");
    new MutationObserver(function () {
      if (toast.classList.contains("is-visible") && !toast.matches(":popover-open")) {
        toast.classList.remove("is-visible");
        toast.showPopover();
        void toast.offsetWidth;
        toast.classList.add("is-visible");
      } else if (!toast.classList.contains("is-visible")) {
        window.setTimeout(function () {
          if (!toast.classList.contains("is-visible") && toast.matches(":popover-open")) toast.hidePopover();
        }, 500);
      }
    }).observe(toast, { attributes: true, attributeFilter: ["class"] });
  }
  /* 8. Gambar hero bergeser tipis mengikuti kursor */
  var hero = document.querySelector(".hero-art-wrap");
  var heroImage = document.querySelector(".hero-art");
  if (hero && heroImage) {
    hero.addEventListener("pointermove", function (event) {
      if (calm.matches || event.pointerType !== "mouse") return;
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      heroImage.style.translate = (x * 14) + "px " + (y * 10) + "px";
    });
    hero.addEventListener("pointerleave", function () { heroImage.style.translate = ""; });
  }
})();

/* Bintang samping katalog: diam di layar, bergoyang halus mengikuti scroll */
(function () {
  var stage = document.querySelector(".catalog-stage");
  var layer = document.querySelector(".side-stars");
  var cols = document.querySelectorAll(".side-col");
  if (!stage || !layer || !cols.length) return;
  /* bintang disembunyikan di layar sempit, jadi tidak perlu dihitung */
  if (window.matchMedia("(max-width: 1419px)").matches) return;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var target = 0, current = 0, running = false;
  function frame() {
    current += (target - current) * 0.06; /* makin kecil, makin lembut */
    cols[0].style.translate = "0 " + current + "px";
    cols[1].style.translate = "0 " + (-current) + "px";
    running = Math.abs(target - current) > 0.1;
    if (running) window.requestAnimationFrame(frame);
  }
  function update() {
    var rect = stage.getBoundingClientRect();
    layer.classList.toggle("is-shown", rect.top < window.innerHeight * 0.55);
    target = calm ? 0 : Math.sin(window.scrollY / 450) * 45;
    if (!running) { running = true; window.requestAnimationFrame(frame); }
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  if (window.ResizeObserver) new ResizeObserver(update).observe(stage);
  update();
})();

/* Jeda animasi hero saat tidak terlihat, supaya scroll ringan */
(function () {
  var hero = document.querySelector(".hero");
  if (!hero || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(function (entries) {
    hero.classList.toggle("is-offscreen", !entries[0].isIntersecting);
  }).observe(hero);
})();

/* Penanda Gratis / Berbayar meluncur, sama seperti penanda kategori */
(function () {
  var group = document.querySelector(".type-filter");
  if (!group) return;
  var pill = document.createElement("span");
  pill.className = "filter-pill type-pill";
  pill.setAttribute("aria-hidden", "true");
  group.appendChild(pill);
  group.classList.add("has-pill");
  var shown = false;
  function place(button) {
    pill.style.width = button.offsetWidth + "px";
    pill.style.height = button.offsetHeight + "px";
    pill.style.transform = "translate(" + button.offsetLeft + "px," + button.offsetTop + "px)";
  }
  function move() {
    var active = group.querySelector('button[aria-pressed="true"]');
    if (active) {
      /* saat baru muncul, langsung di tempatnya (tidak terbang dari pojok) */
      if (!shown) { pill.style.transition = "none"; place(active); void pill.offsetWidth; pill.style.transition = ""; }
      else place(active);
    }
    shown = !!active;
    pill.classList.toggle("is-on", shown);
  }
  new MutationObserver(move).observe(group, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
  if ("ResizeObserver" in window) new ResizeObserver(move).observe(group);
  move();
})();

/* HP: hero diam, sesekali kedip + getar. Selagi memilih kategori, hero disembunyikan dulu. */
(function () {
  var hero = document.querySelector(".hero");
  if (!hero || !window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches) return;
  var art = hero.querySelector(".hero-art");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timer = 0, lastScroll = 0;
  function glitch() {
    if (calm || !art || !art.animate) return;
    art.animate([
      { translate: "0 0", opacity: 1 },
      { translate: "-14px 0", opacity: .3 },
      { translate: "12px 0", opacity: 1 },
      { translate: "-8px 0", opacity: 0 },
      { translate: "10px 0", opacity: 1 },
      { translate: "-4px 0", opacity: .4 },
      { translate: "0 0", opacity: 1 }
    ].map(function (frame) { frame.easing = "steps(1, end)"; return frame; }), 550);
  }
  /* glitch, memudar hilang, lalu muncul lagi sambil glitch (total 3,2 detik) */
  function vanish() {
    if (calm || !art || !art.animate) return;
    function frame(offset, x, opacity, smooth) {
      return { offset: offset, translate: x + "px 0", opacity: opacity, easing: smooth ? "ease" : "steps(1, end)" };
    }
    var frames = [
      frame(0, 0, 1), frame(.03, -14, .3), frame(.06, 12, 1), frame(.09, -8, .4), frame(.12, 10, 1),
      frame(.15, 0, 1, true),   /* mulai memudar */
      frame(.33, 0, 0),         /* hilang */
      frame(.80, -14, 1), frame(.84, 12, .2), frame(.88, -8, 1), frame(.92, 6, .5), frame(.96, 0, 1), frame(1, 0, 1)
    ];
    art.animate(frames, 3200);
    var caption = hero.querySelector(".hero-art-caption");
    if (caption) caption.animate(frames.map(function (f) { return { offset: f.offset, opacity: f.opacity, easing: f.easing }; }), 3200);
  }
  /* tiap 10 detik, hanya kalau hero terlihat dan layar sedang tidak di-scroll */
  window.addEventListener("scroll", function () { lastScroll = Date.now(); }, { passive: true });
  window.setInterval(function () {
    if (document.hidden || document.querySelector("dialog[open]") || Date.now() - lastScroll < 600) return;
    if (hero.classList.contains("is-offscreen") || hero.classList.contains("is-picking") || hero.classList.contains("is-away")) return;
    vanish();
  }, 10000);
  document.addEventListener("click", function (event) {
    if (document.documentElement.classList.contains("hp-lemah")) return;
    if (!event.target.closest(".filter-chip, .type-filter button")) return;
    hero.classList.add("is-picking");
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      hero.classList.remove("is-picking");
      glitch();
    }, 1500); /* lama tunggu setelah pilihan terakhir */
  }, true);
})();

/* HP: hero memudar lalu tidak digambar saat sudah di-scroll ke bawah */
(function () {
  var hero = document.querySelector(".hero");
  var wrap = document.querySelector(".hero-art-wrap");
  if (!hero || !wrap || !("IntersectionObserver" in window)) return;
  if (!window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches) return;
  new IntersectionObserver(function (entries) {
    var entry = entries[entries.length - 1];
    /* hilang kalau bagian atasnya sudah lewat dan yang tersisa kurang dari 60% */
    hero.classList.toggle("is-away", entry.boundingClientRect.top < 0 && entry.intersectionRatio < 0.6);
  }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }).observe(wrap);
})();
