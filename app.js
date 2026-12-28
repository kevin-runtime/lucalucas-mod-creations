(function () {
  "use strict";

  var products = (window.MOD_PRODUCTS || []).filter(function (item) { return item.tampil !== false; });
  var config = window.STORE_CONFIG || {};
  var grid = document.getElementById("products-grid");
  var searchInput = document.getElementById("search-input");
  var headerSearch = document.getElementById("header-search") || document.createElement("input");
  var sortSelect = document.getElementById("sort-select");
  var emptyState = document.getElementById("empty-state");
  var countLabel = document.getElementById("product-count");
  var dialog = document.getElementById("product-dialog");
  var dialogContent = document.getElementById("dialog-content");
  var toast = document.getElementById("toast");
  var activeFilter = "all";
  var activeType = "all";
  var TIKTOK_DEFAULT = "https://www.tiktok.com/@lucalucas19v";
  var toastTimer;
  var knownGames = ["gta-sa", "naruto-storm-4", "re4-remake"];

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function safeHref(value) {
    var url = String(value || "").trim();
    return /^javascript:/i.test(url) ? "" : url;
  }

  function getPriceNumber(product) {
    return parseInt(String(product.price || "").replace(/\D/g, ""), 10) || 0;
  }

  function getPriceLabel(product) {
    if (product.priceType === "free") return "Download";
    if (product.priceType === "contact" || !product.price) return "Tanya admin";
    return product.price;
  }

  function getGameBadge(product) {
    var badges = { "gta-sa": "GTA SA", "naruto-storm-4": "NS4", "re4-remake": "RE4" };
    return badges[product.gameId] || String(product.game || "MOD").split(/\s+/).map(function (word) { return word.charAt(0); }).join("").slice(0, 4).toUpperCase();
  }

  /* ===== Penghitung download mod gratis =====
     Angka tampil = downloadCount di products.js (angka awal) + klik yang tercatat online.
     Saat dites dari file/localhost, dipakai penghitung terpisah agar angka asli tidak ikut naik. */
  var COUNTER_URL = "https://abacus.jasoncameron.dev";
  var isLocal = window.location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
  var counterSpace = (config.counterName || "lucalucas19-mods") + (isLocal ? "-test" : "");
  var clicks = {};

  /* "150", "1,2K", "-5" menjadi angka */
  function parseCount(value) {
    var text = String(value == null ? "" : value).trim().replace(",", ".");
    var number = parseFloat(text) || 0;
    return Math.round(/k$/i.test(text) ? number * 1000 : number);
  }

  function formatCount(number) {
    if (number < 1000) return String(number);
    return String(Math.floor(number / 100) / 10) + "K";
  }

  function getDownloadCount(product) {
    var count = product.downloadCount != null ? product.downloadCount : product.downloads;
    var empty = count == null || count === "";
    if (product.priceType === "free" && clicks[product.id] != null) {
      return formatCount(Math.max(0, parseCount(count) + clicks[product.id]));
    }
    if (empty) return "—";
    if (typeof count === "number") return formatCount(Math.max(0, count));
    return String(count);
  }

  function showCount(product) {
    var card = grid.querySelector('[data-open-product="' + product.id + '"] .download-count strong');
    if (card) card.textContent = getDownloadCount(product);
  }

  function requestCount(action, product) {
    if (!window.fetch) return;
    window.fetch(COUNTER_URL + "/" + action + "/" + encodeURIComponent(counterSpace) + "/" + encodeURIComponent(product.id), { keepalive: true })
      .then(function (response) {
        if (response.status === 404) return { value: 0 }; /* belum pernah diklik */
        if (!response.ok) throw new Error("counter");
        return response.json();
      })
      .then(function (data) {
        clicks[product.id] = Math.max(clicks[product.id] || 0, Number(data.value) || 0);
        showCount(product);
      })
      .catch(function () { /* layanan tidak bisa dihubungi: tetap tampil angka awal */ });
  }

  /* dihitung sekali per hari untuk tiap mod di satu browser */
  function countDownload(id) {
    var product = products.find(function (item) { return item.id === id; });
    if (!product) return;
    var key = "dl:" + counterSpace + ":" + id;
    var today = new Date().toDateString();
    try {
      if (window.localStorage.getItem(key) === today) return;
      window.localStorage.setItem(key, today);
    } catch (error) { /* tetap dihitung */ }
    requestCount("hit", product);
  }

  /* Urutan acak: disimpan agar tidak berubah saat mencari atau memfilter */
  var randomOrder = {};
  function shuffleProducts() {
    var ids = products.map(function (product) { return product.id; });
    for (var i = ids.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = ids[i]; ids[i] = ids[j]; ids[j] = temp;
    }
    ids.forEach(function (id, index) { randomOrder[id] = index; });
  }

  function getVisibleProducts() {
    var query = searchInput.value.trim().toLowerCase();
    var visible = products.filter(function (product) {
      var gameId = product.gameId || "other";
      var matchesGame = activeFilter === "all" || (activeFilter === "other" ? knownGames.indexOf(gameId) === -1 : gameId === activeFilter);
      var searchable = [product.name, product.game, product.shortDescription, product.description].join(" ").toLowerCase();
      var matchesType = activeType === "all" || (activeType === "free") === (product.priceType === "free");
      return matchesGame && matchesType && searchable.indexOf(query) !== -1;
    });

    switch (sortSelect.value) {
      case "name":
        visible.sort(function (a, b) { return a.name.localeCompare(b.name, "id"); });
        break;
      case "price-low":
        visible.sort(function (a, b) { return getPriceNumber(a) - getPriceNumber(b); });
        break;
      case "price-high":
        visible.sort(function (a, b) { return getPriceNumber(b) - getPriceNumber(a); });
        break;
      default:
        visible.sort(function (a, b) { return randomOrder[a.id] - randomOrder[b.id]; });
    }
    return visible;
  }

  /* Ikon tas + "Terjual" untuk mod berbayar, ikon unduh + "Diunduh" untuk mod gratis */
  function buildStat(product, count) {
    var isFree = product.priceType === "free";
    var path = isFree
      ? '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"></path>'
      : '<path d="M5 8h14l-1 12H6L5 8zM9 10V7a3 3 0 0 1 6 0v3"></path>';
    return '<span class="download-count"><svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>' +
      '<strong>' + escapeHtml(count) + '</strong><span class="stat-label">' + (isFree ? "Diunduh" : "Terjual") + '</span></span>';
  }

  /* Label PC / Android. Tanpa isian "platforms": GTA SA = PC dan Android, game lain = PC. */
  function buildPlatforms(product) {
    var list = Array.isArray(product.platforms) ? product.platforms : (product.gameId === "gta-sa" ? ["PC", "Android"] : ["PC"]);
    if (!list.length) return "";
    return '<div class="platform-list" aria-label="Mendukung">' + list.map(function (name) {
      return '<span class="platform-badge">' + escapeHtml(name) + '</span>';
    }).join("") + '</div>';
  }

  /* HP dengan RAM 4 GB ke bawah: ganti kategori tanpa animasi (hanya Chrome yang memberi tahu RAM) */
  if (navigator.deviceMemory <= 4 && window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches) {
    document.documentElement.classList.add("hp-lemah");
  }

  /* Kartu dibuat sekali lalu disimpan. Ganti kategori hanya memasang/melepas kartunya. */
  var cardCache = {};
  function renderProducts() {
    var visible = getVisibleProducts();
    var cards = visible.map(function (product, index) {
      var downloadCount = getDownloadCount(product);
      return [
        '<article class="product-card reveal is-visible" data-open-product="', escapeHtml(product.id), '" tabindex="0" role="button" aria-label="Lihat detail ', escapeHtml(product.name), '">',
          '<div class="product-image-wrap">',
            buildUpdateBadge(product),
            product.image
              ? '<img class="product-image" ' + smallSrc(product.image) + ' alt="' + escapeHtml(product.name + " — " + product.game) + '" loading="lazy" decoding="async">'
              : '<span class="image-empty">Gambar menyusul</span>',
          '</div>',
          '<div class="product-info">',
            '<div class="product-title-row"><h3>', escapeHtml(product.name), '</h3></div>',
            '<p class="product-game">', escapeHtml(product.game), '</p>',
            buildPlatforms(product),
            '<div class="product-bottom">',
              buildStat(product, downloadCount),
              '<span class="product-price-wrap"><strong class="product-price-badge', getPriceLabel(product) === "Download" ? ' is-free' : '', '">', escapeHtml(getPriceLabel(product)), '</strong></span>',
            '</div>',
          '</div>',
        '</article>'
      ].join("");
    }).map(function (html, index) {
      var id = visible[index].id;
      var saved = cardCache[id];
      /* dibuat ulang hanya kalau isinya berubah, misalnya angka unduhan */
      if (!saved || saved.html !== html) {
        var holder = document.createElement("template");
        holder.innerHTML = html;
        saved = cardCache[id] = { html: html, element: holder.content.firstChild };
      }
      saved.element.style.setProperty("--card-index", index);
      return saved.element;
    });
    grid.replaceChildren.apply(grid, cards);

    /* HP: kartu memudar masuk bersama-sama, satu animasi saja supaya ringan */
    if (grid.animate && !document.documentElement.classList.contains("hp-lemah") && window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches) {
      grid.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    }
    countLabel.textContent = "Menampilkan " + visible.length + " dari " + products.length + " mod";
    emptyState.hidden = visible.length > 0;
  }

  function showToast(message) {
    (dialog.open ? dialog : document.body).appendChild(toast);
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 3200);
  }

  function getYoutubeId(url) {
    try {
      var parsed = new URL(url);
      var host = parsed.hostname.replace(/^(www|m)\./, "");
      var parts = parsed.pathname.split("/");
      var id = "";
      if (host === "youtu.be") id = parts[1];
      else if (host === "youtube.com") {
        id = parsed.searchParams.get("v") || (/^(embed|shorts|live)$/.test(parts[1]) ? parts[2] : "");
      }
      return /^[\w-]{6,}$/.test(id || "") ? id : "";
    } catch (error) { return ""; }
  }

  function playVideo(thumb) {
    var box = document.createElement("div");
    box.className = "video-player";
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + thumb.getAttribute("data-play") + "?autoplay=1&playsinline=1&rel=0";
    frame.title = thumb.getAttribute("data-play-title");
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    box.appendChild(frame);
    thumb.replaceWith(box);
  }

  /* Bagian video/tutorial. Link kosong = bagian tidak ditampilkan. */
  function buildVideo(title, url, productName) {
    var href = safeHref(url);
    if (!href) return "";
    var id = getYoutubeId(href);
    var content;
    if (!id) {
      content = '<a class="button button-glass tutorial-link" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">Buka link ↗</a>';
    } else if (window.location.protocol === "file:" || window.matchMedia("(pointer: coarse), (max-width: 760px)").matches) {
      /* Di HP (pemutar di dalam popup tampil kekecilan) dan saat dibuka dari file: langsung ke YouTube */
      content = '<a class="video-thumb" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer" aria-label="Tonton di YouTube">' +
        '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt=""><span class="play-icon">▷</span></a>';
    } else {
      /* tampilkan thumbnail dulu; pemutar dibuat saat diklik, ketika ukurannya sudah pas */
      content = '<button class="video-thumb" type="button" data-play="' + id + '" data-play-title="' + escapeHtml(title + " " + productName) + '" aria-label="Putar video">' +
        '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt=""><span class="play-icon">▷</span></button>';
    }
    return '<div class="dialog-tutorial"><p class="eyebrow">' + escapeHtml(title) + '</p>' + content + '</div>';
  }

  /* Teks bebas. Kosong = bagian tidak ditampilkan. */
  function buildFeatures(product) {
    var value = product.features;
    var text = String(Array.isArray(value) ? value.join("\n") : value || "").trim();
    if (!text) return "";
    var title = product.featuresTitle == null ? "Fitur Mod" : product.featuresTitle;
    return '<div class="detail-feature-block">' + (title ? '<h3>' + escapeHtml(title) + '</h3>' : '') +
      '<p class="detail-text">' + escapeHtml(text) + '</p></div>';
  }

  /* Catatan update mod, datanya dari updates.js */
  function getUpdate(product) {
    var data = (window.MOD_UPDATES || {})[product.id];
    if (!data || !data.tampil) return null;
    var added = data.fitur_baru || [], fixed = data.perbaikan || [];
    if (!added.length && !fixed.length) return null;
    var kind = added.length && fixed.length ? "Update" : (added.length ? "Fitur Baru" : "Perbaikan");
    return { versi: data.versi, tanggal: data.tanggal, added: added, fixed: fixed, kind: kind };
  }

  function buildUpdates(product) {
    var item = getUpdate(product);
    if (!item) return "";
    function list(label, type, items) {
      if (!items.length) return "";
      return '<p class="update-label is-' + type + '">' + label + '</p><ul>' +
        items.map(function (text) { return '<li>' + escapeHtml(text) + '</li>'; }).join("") + '</ul>';
    }
    return '<section class="mod-updates"><h3>Update Terbaru</h3>' +
      '<details class="update-item" open><summary>' +
      '<span class="update-version">v' + escapeHtml(item.versi) + '</span>' +
      '<span class="update-new">' + item.kind + '</span>' +
      '<span class="update-date">' + escapeHtml(item.tanggal || "") + '</span></summary>' +
      '<div class="update-body">' + list("Fitur Baru", "add", item.added) + list("Perbaikan", "fix", item.fixed) + '</div></details></section>';
  }

  /* Label kecil di gambar kartu */
  function buildUpdateBadge(product) {
    var item = getUpdate(product);
    return item ? '<span class="update-badge">' + item.kind + ' v' + escapeHtml(item.versi) + '</span>' : '';
  }

  function openProduct(productId) {
    var product = products.find(function (item) { return item.id === productId; });
    if (!product) return;

    var safeDownload = safeHref(product.downloadUrl);
    var safePurchase = safeHref(product.purchaseUrl);
    var downloadAction = safeDownload
      ? '<a class="button button-primary" href="' + escapeHtml(safeDownload) + '" download>Download Mod ↓</a>'
      : '';
    var purchaseAction = safePurchase
      ? '<a class="button button-primary" href="' + escapeHtml(safePurchase) + '" target="_blank" rel="noopener noreferrer">Beli Mod ↗</a>'
      : '<button class="button button-primary" type="button" data-buy="' + escapeHtml(product.id) + '">Tanya / Beli Mod ↗</button>';

    var isFree = product.priceType === "free";
    if (isFree) {
      var isWeb = /^https?:/i.test(safeDownload);
      downloadAction = safeDownload
        ? '<a class="button button-primary" data-count="' + escapeHtml(product.id) + '" href="' + escapeHtml(safeDownload) + '"' + (isWeb ? ' target="_blank" rel="noopener noreferrer"' : ' download') + '>Download ↓</a>'
        : '<button class="button button-primary" type="button" data-no-link>Download ↓</button>';
      purchaseAction = "";
    }

    dialogContent.innerHTML = [
      '<div class="dialog-layout">',
        '<div class="dialog-visual">', buildGallery(product), '</div>',
        '<div class="dialog-details">',
          '<p class="product-game">', escapeHtml(product.game), '</p>',
          '<h2 id="dialog-title">', escapeHtml(product.name), '</h2>',
          buildPlatforms(product),
          '<button class="share-button" type="button" data-share="', escapeHtml(product.id), '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"></path></svg>Bagikan link</button>',
          '<p class="dialog-description">', escapeHtml(product.description || product.shortDescription || "Deskripsi belum ditambahkan."), '</p>',
          buildFeatures(product),
          buildUpdates(product),
          isFree ? '' : '<p class="dialog-price">' + escapeHtml(getPriceLabel(product)) + '</p>',
          buildVideo("VIDEO PEMBUATAN DAN REVIEW MOD", product.videoUrl, product.name),
          buildVideo("TUTORIAL PEMASANGAN", product.tutorialUrl, product.name),
          '<div class="dialog-actions">', downloadAction, purchaseAction, '</div>',
          isFree ? '' : '<p class="dialog-note">Tautan download atau pembelian hanya aktif jika sudah diisi di products.js.</p>',
        '</div>',
      '</div>'
    ].join("");
    setupGallery();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    setModHash(product.id);
  }

  /* ===== Link per mod: alamat#mod=id ===== */
  function setHash(hash) {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search + hash);
    } catch (error) { /* link tetap bisa disalin lewat tombol Bagikan */ }
  }

  function categoryHash() {
    return activeFilter === "all" ? "" : "#game=" + encodeURIComponent(activeFilter);
  }

  /* id kosong = popup ditutup, alamat kembali ke kategori yang sedang dipilih */
  function setModHash(id) {
    setHash(id ? "#mod=" + encodeURIComponent(id) : categoryHash());
  }

  function getModLink(id) {
    return window.location.href.split("#")[0] + "#mod=" + encodeURIComponent(id);
  }

  function copyText(text, message) {
    function fallback() {
      var area = document.createElement("textarea");
      area.value = text;
      (dialog.open ? dialog : document.body).appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
      area.remove();
      if (ok) showToast(message);
      else window.prompt("Salin link ini:", text);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(message); }, fallback);
    } else fallback();
  }

  function shareLink(title, link, message) {
    /* menu share bawaan hanya dipakai di HP */
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      navigator.share({ title: title, url: link }).catch(function (error) {
        if (error.name !== "AbortError") copyText(link, message);
      });
    } else copyText(link, message);
  }

  function shareProduct(id) {
    var product = products.find(function (item) { return item.id === id; });
    shareLink(product.name, getModLink(id), "Link mod disalin.");
  }

  function openFromHash() {
    var game = /^#game=(.+)$/.exec(window.location.hash);
    if (game && knownGames.indexOf(game[1]) !== -1) {
      if (dialog.open) dialog.close();
      setFilter(game[1]);
      document.getElementById("katalog").scrollIntoView();
      return;
    }
    var match = /^#mod=(.+)$/.exec(window.location.hash);
    if (!match) return;
    try { openProduct(decodeURIComponent(match[1])); } catch (error) { /* link rusak diabaikan */ }
  }

  /* ===== Popup Tanya / Beli: pilih WhatsApp atau TikTok ===== */
  var buyDialog = document.createElement("dialog");
  buyDialog.className = "buy-dialog";
  buyDialog.setAttribute("aria-labelledby", "buy-title");
  document.body.appendChild(buyDialog);
  var buyMessage = "";

  function getBuyMessage(product) {
    var hasPrice = product.price && product.priceType !== "contact";
    return hasPrice
      ? "Halo, saya mau beli " + product.name + " (" + product.price + ")"
      : "Halo, saya mau tanya soal mod " + product.name;
  }

  /* disalin seketika, sebelum tab TikTok terbuka */
  function copyNow(text) {
    var area = document.createElement("textarea");
    area.value = text;
    buyDialog.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    area.remove();
    return ok;
  }

  function openBuyPopup(id) {
    var title = "Tanya / Beli Mod";
    var product = null;
    if (id) {
      product = products.find(function (item) { return item.id === id; });
      if (!product) return;
    } else title = "Hubungi Admin"; /* tanpa id = dibuka dari Kontak / Hubungi Admin */
    buyMessage = product ? getBuyMessage(product) : "Halo, saya mau tanya soal mod";
    var whatsapp = safeHref(config.whatsappLink);
    var tiktok = safeHref(config.tiktokLink) || TIKTOK_DEFAULT;
    var waLabel = '<img class="buy-logo" src="assets/logo-whatsapp.png" alt=""><span>Tanya di WhatsApp</span>';
    var copyIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15H4V5a1 1 0 0 1 1-1h10v1"></path></svg>';
    var whatsappOption = whatsapp
      ? '<a class="buy-option is-whatsapp" href="' + escapeHtml(whatsapp + (whatsapp.indexOf("?") === -1 ? "?" : "&") + "text=" + encodeURIComponent(buyMessage)) + '" target="_blank" rel="noopener noreferrer">' + waLabel + '</a>'
      : '<button class="buy-option is-whatsapp" type="button" data-no-whatsapp>' + waLabel + '</button>';
    buyDialog.innerHTML =
      '<button class="buy-close" type="button" data-buy-close aria-label="Tutup">×</button>' +
      '<h3 id="buy-title">' + title + '</h3>' +
      '<div class="buy-message"><p>' + escapeHtml(buyMessage) + '</p>' +
        '<button class="buy-copy" type="button" data-copy-message aria-label="Salin pesan" title="Salin pesan">' + copyIcon + '</button></div>' +
      whatsappOption +
      '<a class="buy-option is-tiktok" href="' + escapeHtml(tiktok) + '" target="_blank" rel="noopener noreferrer" data-tiktok><img class="buy-logo" src="assets/logo-tiktok.png" alt=""><span>Tanya di TikTok</span></a>' +
      '<p class="buy-status" role="status">Untuk TikTok, pesan di atas disalin otomatis. Tempel di chat.</p>';
    buyDialog.showModal();
  }

  buyDialog.addEventListener("click", function (event) {
    var status = buyDialog.querySelector(".buy-status");
    if (event.target === buyDialog || event.target.closest("[data-buy-close]")) buyDialog.close();
    else if (event.target.closest("[data-copy-message]")) {
      status.textContent = copyNow(buyMessage) ? "Pesan disalin." : "Pesan belum tersalin. Salin manual teks di atas.";
    }
    else if (event.target.closest("[data-no-whatsapp]")) status.textContent = "WhatsApp belum tersedia. Silakan tanya lewat TikTok.";
    else if (event.target.closest("[data-tiktok]")) {
      status.textContent = copyNow(buyMessage)
        ? "Pesan sudah disalin. Buka chat di TikTok, lalu tempel."
        : "Pesan belum tersalin. Salin manual teks di atas.";
    }
  });

  /* ===== Galeri 16:9 (geser/slide) + popup zoom ===== */
  var slides = [];
  var slideIndex = 0;

  function getSlides(product) {
    var list = [{ src: product.image, caption: product.name }];
    (Array.isArray(product.gallery) ? product.gallery : []).forEach(function (item) {
      var src = typeof item === "string" ? item : item && item.src;
      if (!src || src === product.image) return;
      list.push({ src: src, caption: (item && item.caption) || product.name + " — screenshot " + (list.length + 1) });
    });
    return list.filter(function (slide) { return slide.src; });
  }

  function icon(path) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>'; }

  /* Versi kecil: nama.webp punya pasangan nama-kecil.webp. Kalau belum ada, dipakai gambar aslinya. */
  function smallSrc(src) {
    /* HP memakai gambar 640px, PC 960px */
    var suffix = window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches ? "-mini.webp" : "-kecil.webp";
    var small = String(src).replace(/\.webp$/i, suffix);
    return 'src="' + escapeHtml(small) + '" data-full="' + escapeHtml(src) + '"';
  }
  document.addEventListener("error", function (event) {
    var img = event.target;
    var full = img.getAttribute && img.getAttribute("data-full");
    if (full && img.getAttribute("src") !== full) img.setAttribute("src", full);
  }, true);

  function buildGallery(product) {
    slides = getSlides(product);
    slideIndex = 0;
    var many = slides.length > 1;
    if (!slides.length) return '<div class="gallery-empty"><span class="image-empty">Gambar menyusul</span></div>';
    return '<div class="gallery-stage" id="gallery-stage" tabindex="0" role="group" aria-label="Galeri screenshot, tekan Enter untuk memperbesar">' +
      '<div class="gallery-track" id="gallery-track">' + slides.map(function (slide) {
        return '<div class="gallery-slide"><img src="' + escapeHtml(slide.src) + '" alt="' + escapeHtml(slide.caption) + '" draggable="false"></div>';
      }).join("") + '</div>' +
      (many ? '<span class="gallery-counter" id="gallery-counter"></span>' +
        '<button class="gallery-arrow is-prev" type="button" data-slide-step="-1" aria-label="Gambar sebelumnya">' + icon('<polyline points="15 5 8 12 15 19"></polyline>') + '</button>' +
        '<button class="gallery-arrow is-next" type="button" data-slide-step="1" aria-label="Gambar berikutnya">' + icon('<polyline points="9 5 16 12 9 19"></polyline>') + '</button>' : '') +
      '<button class="gallery-zoom-btn" type="button" data-zoom aria-label="Perbesar gambar">' + icon('<circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.8-3.8M11 8v6M8 11h6"></path>') + '</button>' +
      '</div>' +
      (many ? '<div class="dialog-gallery">' + slides.map(function (slide, i) {
        return '<button class="gallery-thumb" type="button" data-slide="' + i + '" aria-label="Lihat gambar ' + (i + 1) + '"><img ' + smallSrc(slide.src) + ' alt=""></button>';
      }).join("") + '</div>' : '') +
      '<p class="gallery-caption-hint">' + (many ? "Geser untuk ganti gambar · " : "") + 'Klik gambar untuk zoom</p>';
  }

  function goToSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    var track = document.getElementById("gallery-track");
    if (!track) return;
    track.style.transform = "translateX(" + (-100 * slideIndex) + "%)";
    var counter = document.getElementById("gallery-counter");
    if (counter) counter.textContent = (slideIndex + 1) + " / " + slides.length;
    dialogContent.querySelectorAll(".gallery-thumb").forEach(function (thumb, i) {
      thumb.classList.toggle("is-active", i === slideIndex);
    });
  }

  /* Deteksi geser (mouse maupun sentuh) */
  function onSwipe(element, handlers) {
    var startX = 0, startY = 0, dx = 0, id = null, moved = false;
    element.addEventListener("pointerdown", function (e) {
      if (id !== null || e.button > 0 || e.target.closest("button")) return;
      id = e.pointerId; startX = e.clientX; startY = e.clientY; dx = 0; moved = false;
      element.setPointerCapture(id);
    });
    element.addEventListener("pointermove", function (e) {
      if (e.pointerId !== id) return;
      dx = e.clientX - startX;
      if (Math.abs(dx) > 8 || Math.abs(e.clientY - startY) > 8) moved = true;
      if (handlers.move) handlers.move(dx);
    });
    function end(e) {
      if (e.pointerId !== id) return;
      id = null;
      handlers.end(e.type === "pointercancel" ? 0 : dx, moved || e.type === "pointercancel", e);
    }
    element.addEventListener("pointerup", end);
    element.addEventListener("pointercancel", end);
  }

  function setupGallery() {
    var stage = document.getElementById("gallery-stage");
    var track = document.getElementById("gallery-track");
    if (!stage) return;
    onSwipe(stage, {
      move: function (dx) {
        if (slides.length < 2) return;
        track.classList.add("is-dragging");
        track.style.transform = "translateX(calc(" + (-100 * slideIndex) + "% + " + dx + "px))";
      },
      end: function (dx, moved) {
        track.classList.remove("is-dragging");
        if (!moved) openLightbox(slideIndex);
        else goToSlide(slides.length > 1 && Math.abs(dx) > 50 ? slideIndex + (dx < 0 ? 1 : -1) : slideIndex);
      }
    });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") goToSlide(slideIndex - 1);
      else if (e.key === "ArrowRight") goToSlide(slideIndex + 1);
      else if (e.key === "Enter" && e.target === stage) { e.preventDefault(); openLightbox(slideIndex); }
    });
    goToSlide(0);
  }

  dialogContent.addEventListener("click", function (e) {
    if (e.target.closest("[data-no-link]")) { showToast("Link download belum tersedia."); return; }
    var download = e.target.closest("[data-count]");
    if (download) { countDownload(download.getAttribute("data-count")); return; }
    var play = e.target.closest("[data-play]");
    if (play) { playVideo(play); return; }
    var buy = e.target.closest("[data-buy]");
    if (buy) { openBuyPopup(buy.getAttribute("data-buy")); return; }
    var share = e.target.closest("[data-share]");
    if (share) { shareProduct(share.getAttribute("data-share")); return; }
    var step = e.target.closest("[data-slide-step]");
    var thumb = e.target.closest("[data-slide]");
    if (step) goToSlide(slideIndex + Number(step.getAttribute("data-slide-step")));
    else if (thumb) goToSlide(Number(thumb.getAttribute("data-slide")));
    else if (e.target.closest("[data-zoom]")) openLightbox(slideIndex);
  });

  function byId(id) { return document.getElementById(id); }
  var lightbox = byId("lightbox-dialog");
  var lbStage = byId("lightbox-stage");
  var lbImage = byId("lightbox-image");
  var scale = 1, panX = 0, panY = 0, baseX = 0, baseY = 0, autoTimer = null;

  function applyZoom() {
    var maxX = Math.max(0, (lbImage.offsetWidth * scale - lbStage.clientWidth) / 2);
    var maxY = Math.max(0, (lbImage.offsetHeight * scale - lbStage.clientHeight) / 2);
    panX = Math.min(maxX, Math.max(-maxX, panX));
    panY = Math.min(maxY, Math.max(-maxY, panY));
    lbImage.style.setProperty("--lb-scale", scale);
    lbImage.style.setProperty("--lb-x", panX + "px");
    lbImage.style.setProperty("--lb-y", panY + "px");
    lbImage.classList.toggle("is-zoomed", scale > 1);
    byId("lightbox-zoom-badge").hidden = scale === 1;
    byId("lightbox-zoom-badge").textContent = Math.round(scale * 100) + "%";
    byId("lb-zoom-out").disabled = scale <= 1;
    byId("lb-zoom-reset").disabled = scale === 1;
    byId("lb-zoom-in").disabled = scale >= 4;
  }

  /* Zoom ke arah titik (x, y) di layar */
  function zoomTo(next, x, y) {
    next = Math.min(4, Math.max(1, next));
    if (x != null) {
      var rect = lbStage.getBoundingClientRect();
      var px = x - rect.left - rect.width / 2;
      var py = y - rect.top - rect.height / 2;
      panX = px - (px - panX) * (next / scale);
      panY = py - (py - panY) * (next / scale);
    }
    scale = next;
    if (scale === 1) { panX = 0; panY = 0; }
    applyZoom();
  }

  function showLightboxSlide(index) {
    goToSlide(index);
    var slide = slides[slideIndex];
    lbImage.src = slide.src;
    lbImage.alt = slide.caption;
    byId("lightbox-caption").textContent = slide.caption;
    byId("lightbox-counter").textContent = (slideIndex + 1) + " / " + slides.length;
    byId("lb-download").href = slide.src;
    zoomTo(1);
  }

  function openLightbox(index) {
    ["lb-prev", "lb-next", "lb-autoplay"].forEach(function (id) { byId(id).hidden = slides.length < 2; });
    lightbox.showModal();
    showLightboxSlide(index);
  }

  function setAutoplay(on) {
    window.clearInterval(autoTimer);
    autoTimer = on ? window.setInterval(function () { showLightboxSlide(slideIndex + 1); }, 3000) : null;
    byId("lb-autoplay").setAttribute("aria-pressed", String(on));
  }

  byId("lb-prev").addEventListener("click", function () { showLightboxSlide(slideIndex - 1); });
  byId("lb-next").addEventListener("click", function () { showLightboxSlide(slideIndex + 1); });
  byId("lb-zoom-in").addEventListener("click", function () { zoomTo(scale + 0.5); });
  byId("lb-zoom-out").addEventListener("click", function () { zoomTo(scale - 0.5); });
  byId("lb-zoom-reset").addEventListener("click", function () { zoomTo(1); });
  byId("lb-autoplay").addEventListener("click", function () { setAutoplay(!autoTimer); });
  byId("lb-close").addEventListener("click", function () { lightbox.close(); });
  byId("lb-fullscreen").addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (lightbox.requestFullscreen) lightbox.requestFullscreen().catch(function () { showToast("Layar penuh tidak didukung browser ini."); });
  });
  document.addEventListener("fullscreenchange", function () {
    byId("lb-fullscreen").setAttribute("aria-pressed", String(!!document.fullscreenElement));
  });
  lightbox.addEventListener("close", function () {
    setAutoplay(false);
    if (document.fullscreenElement) document.exitFullscreen();
  });

  lbStage.addEventListener("wheel", function (e) {
    e.preventDefault();
    zoomTo(scale * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY);
  }, { passive: false });

  lbStage.addEventListener("pointerdown", function () { baseX = panX; baseY = panY; startPoint = null; });
  var startPoint = null;
  lbStage.addEventListener("pointermove", function (e) {
    if (scale === 1 || !e.buttons) return;
    if (!startPoint) startPoint = { x: e.clientX, y: e.clientY };
    lbImage.classList.add("is-dragging");
    panX = baseX + e.clientX - startPoint.x;
    panY = baseY + e.clientY - startPoint.y;
    applyZoom();
  });
  onSwipe(lbStage, {
    end: function (dx, moved, e) {
      lbImage.classList.remove("is-dragging");
      var rect = lbImage.getBoundingClientRect();
      var onImage = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (!moved) {
        if (onImage) zoomTo(scale === 1 ? 2.2 : 1, e.clientX, e.clientY);
        else if (scale === 1) lightbox.close();
      } else if (scale === 1 && slides.length > 1 && Math.abs(dx) > 50) {
        showLightboxSlide(slideIndex + (dx < 0 ? 1 : -1));
      }
    }
  });

  lightbox.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") showLightboxSlide(slideIndex - 1);
    else if (e.key === "ArrowRight") showLightboxSlide(slideIndex + 1);
    else if (e.key === "+" || e.key === "=") zoomTo(scale + 0.5);
    else if (e.key === "-") zoomTo(scale - 0.5);
    else if (e.key === "0") zoomTo(1);
    else if (e.key === " " && slides.length > 1 && !e.target.closest("button, a")) { e.preventDefault(); setAutoplay(!autoTimer); }
  });

  function contactAdmin(channel) {
    var link = channel === "tiktok" ? config.tiktokLink || TIKTOK_DEFAULT : config.whatsappLink;
    if (!link) {
      showToast("Isi link " + (channel === "tiktok" ? "TikTok" : "WhatsApp") + " di products.js dulu.");
      return;
    }
    window.open(link, "_blank", "noopener,noreferrer");
  }

  function setFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-filter") === filter);
    });
    shareCategory.hidden = filter === "all";
    setHash(categoryHash());
    renderProducts();
  }

  var shareCategory = document.createElement("button");
  shareCategory.type = "button";
  shareCategory.className = "share-button share-category";
  shareCategory.textContent = "Bagikan kategori";
  shareCategory.hidden = true;
  document.querySelector(".catalog-controls").prepend(shareCategory);
  shareCategory.addEventListener("click", function () {
    var chip = document.querySelector('.filter-chip[data-filter="' + activeFilter + '"]');
    shareLink(chip.textContent.trim(), window.location.href.split("#")[0] + categoryHash(), "Link kategori disalin.");
  });

  /* Filter Gratis / Berbayar, bisa digabung dengan filter game */
  var typeFilter = document.createElement("div");
  typeFilter.className = "type-filter";
  typeFilter.setAttribute("role", "group");
  typeFilter.setAttribute("aria-label", "Filter gratis atau berbayar");
  typeFilter.innerHTML = [["free", "Gratis"], ["paid", "Berbayar"]].map(function (item) {
    return '<button type="button" data-type="' + item[0] + '" aria-pressed="false">' + item[1] + '</button>';
  }).join("");
  document.querySelector(".catalog-controls").prepend(typeFilter);

  function setType(type) {
    activeType = type;
    typeFilter.querySelectorAll("[data-type]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-type") === type));
    });
    renderProducts();
  }

  typeFilter.addEventListener("click", function (event) {
    var button = event.target.closest("[data-type]");
    if (!button) return;
    var type = button.getAttribute("data-type");
    setType(type === activeType ? "all" : type); /* klik lagi = filter dimatikan */
  });

  document.getElementById("filter-list").addEventListener("click", function (event) {
    var button = event.target.closest("[data-filter]");
    if (button) setFilter(button.getAttribute("data-filter"));
  });

  function syncSearch(value, source) {
    if (source !== searchInput) searchInput.value = value;
    if (source !== headerSearch) headerSearch.value = value;
    renderProducts();
  }
  searchInput.addEventListener("input", function () { syncSearch(searchInput.value, searchInput); });
  headerSearch.addEventListener("input", function () { syncSearch(headerSearch.value, headerSearch); });
  headerSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });
  /* Browser tidak memberi tahu kalau pilihan yang sama diklik lagi. Jadi saat menu
     dibuka, dipasang opsi tersembunyi supaya "Pilihan" selalu terhitung pilihan baru. */
  var holder = document.createElement("option");
  holder.hidden = true;
  sortSelect.appendChild(holder);
  sortSelect.addEventListener("pointerdown", function () {
    var current = sortSelect.value;
    var label = sortSelect.options[sortSelect.selectedIndex].text;
    holder.value = current;
    holder.text = label;
    holder.selected = true;
  });
  sortSelect.addEventListener("change", function () {
    if (sortSelect.value === "featured") shuffleProducts();
    renderProducts();
  });

  document.querySelector("[data-show-all]").addEventListener("click", function () {
    searchInput.value = "";
    headerSearch.value = "";
    setType("all");
    setFilter("all");
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });

  grid.addEventListener("click", function (event) {
    var button = event.target.closest("[data-open-product]");
    if (button) openProduct(button.getAttribute("data-open-product"));
  });

  grid.addEventListener("keydown", function (event) {
    var card = event.target.closest(".product-card[data-open-product]");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openProduct(card.getAttribute("data-open-product"));
    }
  });

  document.addEventListener("click", function (event) {
    /* Kontak dan Hubungi Admin: tampilkan pilihan WhatsApp / TikTok */
    if (event.target.closest('.admin-float, a[href="#kontak"]')) {
      event.preventDefault();
      openBuyPopup();
      return;
    }
    var button = event.target.closest("[data-contact]");
    if (button) contactAdmin(button.getAttribute("data-contact"));
  });

  /* hentikan video saat popup ditutup */
  dialog.addEventListener("close", function () { dialogContent.innerHTML = ""; setModHash(""); });

  document.getElementById("dialog-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });

  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");
  menuToggle.addEventListener("click", function () {
    var isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (element) { revealObserver.observe(element); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (element) { element.classList.add("is-visible"); });
  }

  var heroArt = document.querySelector(".hero-art");
  var motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (heroArt && !motionPreference.matches && !window.matchMedia("(max-width: 760px), (pointer: coarse) and (max-width: 1024px)").matches) {
    var parallaxQueued = false;
    window.addEventListener("scroll", function () {
      if (parallaxQueued) return;
      parallaxQueued = true;
      window.requestAnimationFrame(function () {
        var offset = Math.min(window.scrollY * 0.035, 18);
        heroArt.style.setProperty("--parallax-y", offset + "px");
        parallaxQueued = false;
      });
    }, { passive: true });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  shuffleProducts();
  renderProducts();
  products.forEach(function (product) {
    if (product.priceType === "free" && safeHref(product.downloadUrl)) requestCount("get", product);
  });
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();