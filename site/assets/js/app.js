/* Vegan Direction India - demo app. Plain ES5 so it runs on older Android and iOS browsers. */
(function () {
  "use strict";
  var VD = window.VD, I18N = window.VD_I18N, LANGS = window.VD_LANGS, IC = window.VD_ICONS.svg;
  var CODES = LANGS.map(function (l) { return l.code; });
  var PAGE = document.body.getAttribute("data-page") || "home";
  var lang = "en", usedFallback = false;

  /* ---------- URL helpers ---------- */
  function getParams() {
    var out = {}, q = location.search.replace(/^\?/, "");
    if (!q) return out;
    q.split("&").forEach(function (p) {
      if (!p) return;
      var i = p.indexOf("="), k = i < 0 ? p : p.slice(0, i), v = i < 0 ? "" : p.slice(i + 1);
      try { out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e) { out[k] = v; }
    });
    return out;
  }
  var params = getParams();
  function qs(obj) {
    var parts = [];
    for (var k in obj) if (obj.hasOwnProperty(k) && obj[k] !== undefined && obj[k] !== null && obj[k] !== "") parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(obj[k]));
    return parts.length ? "?" + parts.join("&") : "";
  }
  function href(page, p) {
    var o = {}; p = p || {};
    for (var k in p) if (p.hasOwnProperty(k)) o[k] = p[k];
    o.lang = lang;
    return (page === "index" ? "index.html" : page + ".html") + qs(o);
  }
  function setUrl(p) {
    var o = {}; for (var k in p) if (p.hasOwnProperty(k)) o[k] = p[k];
    o.lang = lang;
    try { history.replaceState(null, "", location.pathname + qs(o)); } catch (e) {}
  }

  /* ---------- Language ---------- */
  function pickLang() {
    var l = (params.lang || "").toLowerCase();
    if (CODES.indexOf(l) >= 0) return l;
    try { l = localStorage.getItem("vd_lang"); } catch (e) { l = null; }
    if (l && CODES.indexOf(l) >= 0) return l;
    return "en";
  }
  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) for (var k in vars) if (vars.hasOwnProperty(k)) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  function pn(n) { return n === 1 && I18N[lang].product_1 ? t("product_1") : t("products_n", { n: n }); }
  function tx(obj) {
    if (!obj) return "";
    if (obj[lang] !== undefined) return obj[lang];
    if (lang !== "en") usedFallback = true;
    return obj.en;
  }
  var FONT = { en: "", hi: "Noto+Sans+Devanagari", mr: "Noto+Sans+Devanagari", bn: "Noto+Sans+Bengali", ta: "Noto+Sans+Tamil", te: "Noto+Sans+Telugu", kn: "Noto+Sans+Kannada", gu: "Noto+Sans+Gujarati", ml: "Noto+Sans+Malayalam", pa: "Noto+Sans+Gurmukhi" };
  function loadFont() {
    var id = "vd-font", el = document.getElementById(id);
    var fam = "family=Poppins:wght@600;700;800&family=Noto+Sans:wght@400;600;700" + (FONT[lang] ? "&family=" + FONT[lang] + ":wght@400;600;700" : "");
    var url = "https://fonts.googleapis.com/css2?" + fam + "&display=swap";
    if (!el) { el = document.createElement("link"); el.id = id; el.rel = "stylesheet"; document.head.appendChild(el); }
    if (el.getAttribute("href") !== url) el.setAttribute("href", url);
  }

  /* ---------- Small helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function rupee(n) {
    var s = String(Math.round(n)), last3 = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last3 = "," + last3;
    return "₹" + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last3;
  }
  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00");
    try { return d.toLocaleDateString(lang === "en" ? "en-IN" : lang + "-IN", { day: "numeric", month: "short", year: "numeric" }); }
    catch (e) { return iso; }
  }
  function cat(id) { for (var i = 0; i < VD.categories.length; i++) if (VD.categories[i].id === id) return VD.categories[i]; return null; }
  function brand(id) { for (var i = 0; i < VD.brands.length; i++) if (VD.brands[i].id === id) return VD.brands[i]; return null; }
  function product(id) { for (var i = 0; i < VD.products.length; i++) if (VD.products[i].id === id) return VD.products[i]; return null; }
  function guide(id) { for (var i = 0; i < VD.guides.length; i++) if (VD.guides[i].id === id) return VD.guides[i]; return null; }
  function initials(name) { return name.split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toUpperCase(); }
  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

  /* Each product shows 3 demo reviews from its category pool; rating is their average, so the numbers always match. */
  VD.products.forEach(function (p) {
    var pool = VD.reviewPool[p.cat], start = hashStr(p.id) % pool.length, list = [];
    for (var i = 0; i < 3; i++) list.push(pool[(start + i) % pool.length]);
    p.reviews = list;
    p.rating = Math.round(list.reduce(function (a, r) { return a + r.r; }, 0) / list.length * 10) / 10;
  });

  function stars(r, n) {
    var out = '<span class="stars" aria-label="' + esc(t("rating_txt", { r: r.toFixed(1), n: n })) + '">';
    for (var i = 1; i <= 5; i++) out += IC("star", i <= Math.round(r) ? "s" : "e");
    return out + '<em aria-hidden="true">' + r.toFixed(1) + " (" + n + ")</em></span>";
  }
  function badge(b) {
    var map = { vegan: ["b-vegan", "badge_vegan"], cf: ["b-cf", "badge_cf"], india: ["b-india", "badge_india"] };
    var m = map[b]; return m ? '<span class="badge ' + m[0] + '">' + esc(t(m[1])) + "</span>" : "";
  }
  function amazonUrl(p) { return "https://www.amazon.in/s?k=" + encodeURIComponent(p.amazon || p.name); }
  function ext(url, label, cls, icon) {
    return '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + (icon ? IC(icon) : "") + esc(label) + "</a>";
  }

  /* ---------- Photos ---------- */
  function photo(key, w) {
    var ph = VD.photos[key];
    return ph ? "https://images.unsplash.com/" + ph[0] + "?auto=format&fit=crop&w=" + (w || 800) + "&q=70" : "";
  }
  function prodImg(p, w) {
    if (!p.img) return "";
    var src = p.img.indexOf("cdn.shopify.com") >= 0 ? p.img + (p.img.indexOf("?") >= 0 ? "&" : "?") + "width=" + (w || 600) : p.img;
    return '<img class="ph" src="' + esc(src) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="600" height="600" onerror="this.parentNode.className+=\' noimg\';this.parentNode.removeChild(this)">';
  }
  function bgImg(key, w) {
    var u = photo(key, w);
    return '<img class="bg" src="' + u + '" alt="" loading="lazy" decoding="async" onerror="this.parentNode.removeChild(this)">';
  }

  /* ---------- Cards ---------- */
  function productCard(p) {
    var c = cat(p.cat), b = brand(p.brand);
    return '<a class="card pcard" href="' + href("product", { id: p.id }) + '">' +
      '<div class="thumb ' + c.tone + (p.img ? " has-img" : "") + '">' + IC(p.icon) + prodImg(p, 500) + "</div>" +
      '<div class="card-body"><div>' + p.badges.map(badge).join("") + "</div>" +
      "<h3>" + esc(p.name) + "</h3>" +
      '<div class="brandname">' + esc(b.name) + "</div>" +
      stars(p.rating, p.reviews.length) +
      '<p class="summary">' + esc(tx(p.summary)) + "</p>" +
      '<div class="bottom"><span class="price">' + rupee(p.price) + '</span><span class="brandname">' + esc(p.size) + "</span></div>" +
      "</div></a>";
  }
  function brandCard(b) {
    var mine = VD.products.filter(function (p) { return p.brand === b.id; }), count = mine.length, first = mine[0];
    return '<a class="card brand-card" href="' + href("brand", { id: b.id }) + '">' +
      (first && first.img ? '<span class="brand-logo has-img" aria-hidden="true">' + prodImg(first, 160) + "</span>" : '<span class="brand-logo" style="background:' + b.color + '" aria-hidden="true">' + esc(initials(b.name)) + "</span>") +
      "<div><h3>" + esc(b.name) + "</h3><p>" + esc(b.cats.map(function (c) { return tx(cat(c).name); }).join(", ")) + " · " + esc(pn(count)) + "</p>" +
      "<div>" + b.badges.map(badge).join("") + "</div></div></a>";
  }
  function guideCard(g) {
    return '<a class="card guide-card" href="' + href("guide", { id: g.id }) + '">' +
      '<div class="thumb photo ' + g.tone + '">' + IC(g.icon) + bgImg(g.id, 600) + "</div>" +
      '<div class="card-body"><h3>' + esc(tx(g.title)) + '</h3><span class="brandname">' + esc(t("min_read", { n: g.mins })) + "</span></div></a>";
  }
  function crumbs(items) {
    var out = '<nav class="crumbs" aria-label="Breadcrumb"><a href="' + href("index") + '">' + esc(t("nav_home")) + "</a>";
    items.forEach(function (it) { out += "<span>›</span>" + (it.href ? '<a href="' + it.href + '">' + esc(it.label) + "</a>" : '<b aria-current="page">' + esc(it.label) + "</b>"); });
    return out + "</nav>";
  }
  function transNote() { return usedFallback ? '<p class="trans-note" role="note">' + esc(t("trans_soon")) + "</p>" : ""; }

  /* ---------- Header and footer ---------- */
  var NAV = [
    { key: "nav_food", page: "category", p: { cat: "food" }, icon: "food", match: "food" },
    { key: "nav_cosmetics", page: "category", p: { cat: "cosmetics" }, icon: "cosmetics", match: "cosmetics" },
    { key: "nav_fashion", page: "category", p: { cat: "fashion" }, icon: "fashion", match: "fashion" },
    { key: "nav_household", page: "category", p: { cat: "household" }, icon: "household", match: "household" },
    { key: "nav_brands", page: "brands", icon: "tag", match: "brands" },
    { key: "nav_learn", page: "learn", icon: "book", match: "learn" },
    { key: "nav_why", page: "why-vegan", icon: "heart", match: "why" },
    { key: "nav_map", page: "map", icon: "pin", match: "map" }
  ];
  function current() { return PAGE === "category" ? params.cat : PAGE === "guide" ? "learn" : PAGE === "brand" ? "brands" : PAGE; }
  function langSelect(id) {
    return '<div class="lang">' + IC("globe") + '<label class="sr" for="' + id + '">' + esc(t("lang_label")) + "</label>" +
      '<select id="' + id + '" class="lang-select">' + LANGS.map(function (l) { return '<option value="' + l.code + '"' + (l.code === lang ? " selected" : "") + ">" + esc(l.name) + "</option>"; }).join("") + "</select></div>";
  }
  function renderHeader() {
    var cur = current();
    var links = NAV.map(function (n) { return '<a href="' + href(n.page, n.p) + '"' + (cur === n.match ? ' class="on" aria-current="page"' : "") + ">" + esc(t(n.key)) + "</a>"; }).join("");
    var mlinks = NAV.map(function (n) { return '<a href="' + href(n.page, n.p) + '">' + IC(n.icon) + esc(t(n.key)) + "</a>"; }).join("") +
      '<a href="' + href("about") + '">' + IC("users") + esc(t("nav_about")) + "</a>" +
      '<a href="' + href("suggest") + '">' + IC("tag") + esc(t("nav_suggest")) + "</a>";
    $("#hdr").innerHTML =
      '<a class="skip" href="#main">' + esc(t("skip")) + "</a>" +
      '<div class="demo-bar">' + esc(t("demo_bar")) + "</div>" +
      '<header class="hdr"><div class="wrap hdr-in">' +
      '<a class="logo" href="' + href("index") + '"><img src="assets/img/logo.png" alt="" width="46" height="46"><span><b>Vegan Direction</b><small>India</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + links + "</nav>" +
      '<div class="hdr-tools">' +
      '<a class="icon-btn" href="' + href("search") + '" aria-label="' + esc(t("search_label")) + '">' + IC("search") + "</a>" +
      langSelect("lang-top") +
      '<button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="' + esc(t("menu")) + '">' + IC("menu") + "</button>" +
      "</div></div>" +
      '<nav id="mnav" class="mnav" aria-label="Mobile">' + mlinks + "</nav></header>";
    var btn = $(".menu-btn"), mnav = $("#mnav");
    btn.addEventListener("click", function () {
      var open = mnav.className.indexOf("open") < 0;
      mnav.className = open ? "mnav open" : "mnav";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.innerHTML = IC(open ? "close" : "menu");
    });
  }
  function renderFooter() {
    $("#ftr").innerHTML = '<footer class="ftr"><div class="wrap">' +
      '<div class="cols">' +
      '<div style="width:calc(100% - 20px)"><div class="brandrow"><img src="assets/img/logo.png" alt="" width="52" height="52"><b style="color:#fff;font-size:1.1rem">Vegan Direction India</b></div><p>' + esc(t("footer_about")) + "</p></div>" +
      "<div><h3>" + esc(t("quick_links")) + "</h3><ul>" + NAV.slice(0, 6).concat([NAV[7]]).map(function (n) { return '<li><a href="' + href(n.page, n.p) + '">' + esc(t(n.key)) + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h3>" + esc(t("about_title_short")) + '</h3><ul><li><a href="' + href("why-vegan") + '">' + esc(t("nav_why")) + '</a></li><li><a href="' + href("about") + '">' + esc(t("nav_about")) + '</a></li><li><a href="' + href("suggest") + '">' + esc(t("nav_suggest")) + "</a></li></ul></div>" +
      "<div><h3>" + esc(t("follow_us")) + '</h3><div class="social">' +
      '<a href="' + VD.instagram + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram">' + IC("instagram") + "</a>" +
      '<a href="' + VD.facebook + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook">' + IC("facebook") + "</a>" +
      '<a href="' + VD.threads + '" target="_blank" rel="noopener noreferrer" aria-label="Threads">' + IC("threads") + "</a></div></div>" +
      "<div><h3>" + esc(t("languages")) + '</h3><p class="langs-foot">' + LANGS.map(function (l) {
        return '<a href="' + location.pathname.split("/").pop() + qs(mergeLang(l.code)) + '" lang="' + l.code + '">' + esc(l.name) + "</a>";
      }).join(" ") + "</p></div>" +
      "</div>" +
      '<div class="small"><p>' + esc(t("affiliate")) + "</p><p>" + '<a href="' + href("about") + '">' + esc(t("photo_credits")) + "</a></p><p>" + esc(t("rights")) + "</p></div>" +
      "</div></footer>" +
      '<button class="totop" type="button" aria-label="' + esc(t("back_top")) + '">' + IC("up") + "</button>";
    var tb = $(".totop");
    tb.addEventListener("click", function () { window.scrollTo(0, 0); });
  }
  function mergeLang(code) { var o = {}; for (var k in params) if (params.hasOwnProperty(k)) o[k] = params[k]; o.lang = code; return o; }

  /* ---------- Pages ---------- */
  var pages = {};

  pages.home = function () {
    var top = VD.products.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 8);
    var featured = ["goodmylk", "plum", "thaely", "born-good", "hello-tempayy", "minimalist"].map(brand);
    var html =
      '<section class="hero">' + bgImg("hero", 1400) + '<div class="wrap">' +
      "<h1>" + esc(t("hero_title")) + "</h1>" +
      '<p class="sub">' + esc(t("hero_sub")) + "</p>" +
      searchForm("hero-q", "") +
      '<p class="hint">' + esc(t("popular")) + " " + VD.popular.map(function (w) { return '<a href="' + href("search", { q: w }) + '">' + esc(w) + "</a>"; }).join("") + "</p>" +
      "</div></section><div class=\"pattern\" aria-hidden=\"true\"></div>" +

      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + esc(t("cats_title")) + "</h2><p>" + esc(t("cats_sub")) + "</p></div>" +
      '<div class="grid cats">' + VD.categories.map(function (c) {
        var n = VD.products.filter(function (p) { return p.cat === c.id; }).length;
        return '<a class="card cat-card photo-card" href="' + href("category", { cat: c.id }) + '"><span class="cimg ' + c.tone + '">' + IC(c.icon) + bgImg(c.id, 600) + '</span><span class="ctxt"><span class="ic ' + c.tone + '">' + IC(c.icon) + "</span><b>" + esc(tx(c.name)) + "</b><span>" + esc(pn(n)) + "</span></span></a>";
      }).join("") + "</div></div></section>" +

      '<section class="sec sec-alt"><div class="wrap"><div class="sec-head"><h2>' + esc(t("swap_title")) + "</h2><p>" + esc(t("swap_sub")) + "</p></div>" +
      '<div class="swaps">' + VD.swaps.map(function (s) {
        return '<a class="swap" href="' + href("category", { cat: s.cat, sub: s.sub }) + '"><div class="row">' +
          '<div class="from">' + IC(s.fromIcon) + '<span class="lbl">' + esc(tx(s.f)) + "</span></div>" +
          '<span class="arrow" aria-hidden="true">→</span>' +
          '<div class="to">' + IC(s.toIcon) + '<span class="lbl">' + esc(tx(s.t)) + "</span></div></div></a>";
      }).join("") + "</div></div></section>" +

      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + esc(t("top_title")) + '</h2><a class="more" href="' + href("search", { q: "" }) + '">' + esc(t("see_all")) + " →</a></div>" +
      '<div class="grid g4">' + top.map(productCard).join("") + "</div></div></section>" +

      '<section class="sec sec-alt"><div class="wrap"><div class="sec-head"><h2>' + esc(t("new_title")) + "</h2></div>" +
      '<div class="grid g3 steps">' +
      '<div class="step"><h3>' + esc(t("s1t")) + "</h3><p>" + esc(t("s1d")) + "</p></div>" +
      '<div class="step"><h3>' + esc(t("s2t")) + "</h3><p>" + esc(t("s2d")) + "</p></div>" +
      '<div class="step"><h3>' + esc(t("s3t")) + "</h3><p>" + esc(t("s3d")) + "</p></div></div>" +
      '<a class="btn btn-dark" href="' + href("guide", { id: "going-vegan-india" }) + '">' + IC("book") + esc(t("start_guide")) + "</a>" +
      "</div></section>" +

      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>' + esc(t("brands_feat")) + '</h2><a class="more" href="' + href("brands") + '">' + esc(t("see_all")) + " →</a></div>" +
      '<div class="grid g3">' + featured.map(brandCard).join("") + "</div></div></section>" +

      '<section class="sec sec-alt"><div class="wrap"><div class="sec-head"><h2>' + esc(t("guides_title")) + '</h2><a class="more" href="' + href("learn") + '">' + esc(t("see_all")) + " →</a></div>" +
      '<div class="grid g4">' + VD.guides.map(guideCard).join("") + "</div></div></section>" +

      '<section class="sec"><div class="wrap"><a class="map-teaser" href="' + href("map") + '">' + bgImg("map", 1000) + '<span class="mt-in"><span class="mt-ic">' + IC("pin") + "</span><span><b>" + esc(t("map_home_t")) + "</b><span>" + esc(t("map_home_s")) + '</span></span><span class="btn btn-primary">' + IC("map") + esc(t("map_open")) + "</span></span></a></div></section>" +
      '<section class="sec" style="padding-top:0"><div class="wrap">' + instaBlock() + "</div></section>" +
      '<section class="sec" style="padding-top:0"><div class="wrap">' + joinBlock() + "</div></section>";
    return { title: t("site_name") + " | " + t("tagline"), html: html };
  };

  function searchForm(id, val) {
    return '<form class="search" action="search.html" method="get" role="search">' +
      '<label class="sr" for="' + id + '">' + esc(t("search_label")) + "</label>" +
      '<input id="' + id + '" name="q" type="search" value="' + esc(val) + '" placeholder="' + esc(t("search_ph")) + '" autocomplete="off">' +
      '<input type="hidden" name="lang" value="' + lang + '">' +
      '<button class="btn btn-dark" type="submit">' + IC("search") + '<span>' + esc(t("search_btn")) + "</span></button></form>";
  }
  function instaBlock() {
    var tiles = [["insta_t1", "dairy"], ["insta_t2", "rides"], ["insta_t3", "recipes"], ["insta_t4", "finds"]];
    return '<div class="insta"><img src="assets/img/logo.png" alt="" width="84" height="84"><div class="txt"><h2>' + esc(t("insta_title")) + "</h2><p>" + esc(t("insta_sub")) + "</p>" +
      ext(VD.instagram, t("follow"), "btn btn-primary", "instagram") + "</div>" +
      '<div class="insta-tiles">' + tiles.map(function (x) { return '<a href="' + VD.instagram + '" target="_blank" rel="noopener noreferrer">' + bgImg(x[1], 500) + '<span class="cap">' + IC("instagram") + esc(t(x[0])) + "</span></a>"; }).join("") + "</div></div>";
  }
  function joinBlock() {
    return '<div class="join">' + bgImg("join", 1200) + '<div class="join-in"><h2>' + esc(t("join_title")) + "</h2><p>" + esc(t("join_sub")) + '</p><div class="btns">' +
      ext(VD.instagram, t("volunteer"), "btn btn-primary", "heart") +
      '<button class="btn btn-ghost share-site" type="button">' + IC("share") + esc(t("share_site")) + "</button>" +
      '<a class="btn btn-ghost" href="' + href("suggest") + '">' + IC("tag") + esc(t("suggest")) + "</a></div></div></div>";
  }

  pages.category = function () {
    var c = cat(params.cat) || VD.categories[0];
    var st = { sub: params.sub || "", rating: params.rating || "", price: params.price || "", badge: params.badge || "", sort: params.sort || "top" };
    var html = '<div class="wrap">' + crumbs([{ label: tx(c.name) }]) +
      '<div class="phead"><h1>' + esc(tx(c.name)) + "</h1><p>" + esc(tx(c.intro)) + "</p></div>" +
      '<div class="layout"><details class="filters" open><summary>' + IC("filter") + esc(t("filters")) + "</summary>" +
      fgroup("sub", t("type"), [["", t("all")]].concat(c.subs.map(function (s) { return [s, tx(VD.subs[s])]; })), st.sub) +
      fgroup("price", t("price_f"), [["", t("any")], ["low", t("p_low")], ["mid", t("p_mid")], ["high", t("p_high")]], st.price) +
      fgroup("rating", t("rating_f"), [["", t("any")], ["4", t("r4")]], st.rating) +
      fgroup("badge", t("badge_f"), [["", t("any")], ["vegan", t("badge_vegan")], ["cf", t("badge_cf")], ["india", t("badge_india")]], st.badge) +
      "</details>" +
      '<div class="results"><div class="toolbar"><p class="count" aria-live="polite"></p>' +
      '<label><span class="sr">' + esc(t("sort")) + '</span><select id="sort"><option value="top">' + esc(t("sort_top")) + '</option><option value="low">' + esc(t("sort_low")) + '</option><option value="high">' + esc(t("sort_high")) + "</option></select></label></div>" +
      '<div class="grid g3 g3r" id="list"></div></div></div></div>';
    return {
      title: tx(c.name) + " | Vegan Direction India", desc: tx(c.intro), html: html,
      after: function () {
        $("#sort").value = st.sort;
        function apply() {
          var list = VD.products.filter(function (p) {
            if (p.cat !== c.id) return false;
            if (st.sub && p.sub !== st.sub) return false;
            if (st.rating && p.rating < 4) return false;
            if (st.price === "low" && p.price >= 300) return false;
            if (st.price === "mid" && (p.price < 300 || p.price > 800)) return false;
            if (st.price === "high" && p.price <= 800) return false;
            if (st.badge && p.badges.indexOf(st.badge) < 0) return false;
            return true;
          });
          list.sort(function (a, b) { return st.sort === "low" ? a.price - b.price : st.sort === "high" ? b.price - a.price : b.rating - a.rating; });
          $(".count").textContent = t("count", { n: list.length });
          $("#list").innerHTML = list.length ? list.map(productCard).join("") :
            '<div class="empty" style="width:100%"><p>' + esc(t("no_match")) + '</p><a class="btn btn-ghost" href="' + href("category", { cat: c.id }) + '">' + esc(t("clear")) + "</a></div>";
          setUrl({ cat: c.id, sub: st.sub, price: st.price, rating: st.rating, badge: st.badge, sort: st.sort === "top" ? "" : st.sort });
          params = getParams();
        }
        $$(".chip").forEach(function (b) {
          b.addEventListener("click", function () {
            var g = b.getAttribute("data-g"); st[g] = b.getAttribute("data-v");
            $$('.chip[data-g="' + g + '"]').forEach(function (x) { x.className = "chip" + (x === b ? " on" : ""); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
            apply();
          });
        });
        $("#sort").addEventListener("change", function () { st.sort = this.value; apply(); });
        if (window.innerWidth < 1024) $(".filters").removeAttribute("open");
        apply();
      }
    };
  };
  function fgroup(g, label, opts, val) {
    return '<div class="fgroup"><b>' + esc(label) + '</b><div class="chips">' + opts.map(function (o) {
      var on = o[0] === val; return '<button type="button" class="chip' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-g="' + g + '" data-v="' + o[0] + '">' + esc(o[1]) + "</button>";
    }).join("") + "</div></div>";
  }

  pages.product = function () {
    var p = product(params.id);
    if (!p) return pages.notfound();
    var c = cat(p.cat), b = brand(p.brand);
    var similar = VD.products.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).sort(function (a, b2) { return (b2.sub === p.sub) - (a.sub === p.sub) || b2.rating - a.rating; }).slice(0, 4);
    var html = '<div class="wrap">' + crumbs([{ label: tx(c.name), href: href("category", { cat: c.id }) }, { label: tx(VD.subs[p.sub]), href: href("category", { cat: c.id, sub: p.sub }) }, { label: p.name }]) +
      '<div class="pd" style="margin-top:12px"><div class="pd-media ' + c.tone + (p.img ? " has-img" : "") + '">' + IC(p.icon) + prodImg(p, 900) + "</div>" +
      '<div class="pd-info">' + "%TRANS%" +
      "<div>" + p.badges.map(badge).join("") + "</div>" +
      "<h1>" + esc(p.name) + "</h1>" +
      '<div class="pd-brand"><a href="' + href("brand", { id: b.id }) + '">' + esc(b.name) + "</a></div>" +
      stars(p.rating, p.reviews.length).replace(/<em[^>]*>.*?<\/em>/, "") + ' <span class="brandname">' + esc(t("rating_txt", { r: p.rating.toFixed(1), n: p.reviews.length })) + "</span>" +
      '<div class="pd-price">' + rupee(p.price) + ' <small class="brandname" style="font-weight:400;font-size:.85rem">' + esc(t("approx")) + "</small></div>" +
      '<div class="pd-size">' + esc(t("size")) + ": " + esc(p.size) + "</div>" +
      '<p class="summary" style="font-size:1.05rem">' + esc(tx(p.summary)) + "</p>" +

      '<div class="buy"><h2 class="sr">' + esc(t("where")) + "</h2>" +
      ext(amazonUrl(p), t("buy_amazon"), "btn btn-primary btn-block", "cart") +
      ext(p.url || b.url, t("buy_official"), "btn btn-ghost btn-block", "ext") +
      '<p class="note">' + IC("info") + "<span>" + esc(t("amazon_note")) + "</span></p></div>" +

      '<div class="share-row"><a class="btn btn-ghost" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + encodeURIComponent(p.name + " - " + location.href) + '">' + IC("whatsapp") + esc(t("whatsapp")) + "</a>" +
      '<button class="btn btn-ghost copy-link" type="button">' + IC("link") + esc(t("copy_link")) + "</button></div>" +

      '<section class="box vegan-box"><h2>' + IC("leaf") + esc(t("vegan_q")) + "</h2><p>" + esc(tx(p.note)) + '</p><p class="brandname">' + esc(t("checked", { d: fmtDate(VD.CHECKED) })) + "</p></section>" +
      '<section class="box"><p style="margin:0">' + esc(tx(p.desc)) + "</p></section>" +
      '<section class="box"><div class="pc"><div class="pro"><h2>' + esc(t("pros")) + "</h2><ul>" + tx(p.pros).map(function (x) { return "<li>" + IC("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul></div>" +
      '<div class="con"><h2>' + esc(t("cons")) + "</h2><ul>" + tx(p.cons).map(function (x) { return "<li>" + IC("minus") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul></div></div></section>" +
      '<section class="box"><h2>' + esc(t("reviews")) + " (" + p.reviews.length + ")</h2>" + p.reviews.map(function (r) {
        return '<div class="review"><div class="who"><span>' + esc(r.n) + "</span>" + stars(r.r, 1).replace(/<em[^>]*>.*?<\/em>/, "") + '<span class="badge b-demo">' + esc(t("demo_review")) + "</span></div><p>" + esc(r.t) + "</p></div>";
      }).join("") + "</section>" +
      "</div></div>" +
      '<section class="sec"><div class="sec-head"><h2>' + esc(t("similar")) + '</h2></div><div class="grid g4">' + similar.map(productCard).join("") + "</div></section></div>";
    html = html.replace("%TRANS%", transNote());
    return { title: p.name + " | Vegan Direction India", desc: tx(p.summary), html: html };
  };

  pages.brands = function () {
    var sorted = VD.brands.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_brands") }]) +
      '<div class="phead"><h1>' + esc(t("brands_title")) + "</h1><p>" + esc(t("brands_sub")) + "</p></div>" +
      '<form class="search" style="margin-bottom:18px" onsubmit="return false"><label class="sr" for="bq">' + esc(t("brand_search_ph")) + '</label><input id="bq" type="search" placeholder="' + esc(t("brand_search_ph")) + '"></form>' +
      '<div class="chips" id="bcat"><button type="button" class="chip on" data-v="">' + esc(t("all")) + "</button>" + VD.categories.map(function (c) { return '<button type="button" class="chip" data-v="' + c.id + '">' + esc(tx(c.name)) + "</button>"; }).join("") + "</div>" +
      '<div id="blist"></div></div>';
    return {
      title: t("brands_title") + " | Vegan Direction India", desc: t("brands_sub"), html: html,
      after: function () {
        var q = "", fc = "";
        function draw() {
          var list = sorted.filter(function (b) { return (!q || b.name.toLowerCase().indexOf(q) >= 0) && (!fc || b.cats.indexOf(fc) >= 0); });
          var groups = {}, order = [];
          list.forEach(function (b) { var L = b.name.charAt(0).toUpperCase(); if (!groups[L]) { groups[L] = []; order.push(L); } groups[L].push(b); });
          $("#blist").innerHTML = list.length ? '<nav class="az" aria-label="A-Z">' + order.map(function (L) { return '<a href="#L-' + L + '">' + L + "</a>"; }).join("") + "</nav>" +
            order.map(function (L) { return '<h2 class="letter" id="L-' + L + '">' + L + '</h2><div class="grid g3">' + groups[L].map(brandCard).join("") + "</div>"; }).join("") :
            '<div class="empty">' + esc(t("no_results", { q: q })) + "</div>";
        }
        $("#bq").addEventListener("input", function () { q = this.value.trim().toLowerCase(); draw(); });
        $$("#bcat .chip").forEach(function (b) { b.addEventListener("click", function () { fc = b.getAttribute("data-v"); $$("#bcat .chip").forEach(function (x) { x.className = "chip" + (x === b ? " on" : ""); }); draw(); }); });
        draw();
      }
    };
  };

  pages.brand = function () {
    var b = brand(params.id);
    if (!b) return pages.notfound();
    var list = VD.products.filter(function (p) { return p.brand === b.id; });
    var about = tx(b.about);
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_brands"), href: href("brands") }, { label: b.name }]) + transNote() +
      '<div class="phead" style="display:flex;align-items:center;flex-wrap:wrap"><span class="brand-logo" style="background:' + b.color + ';width:72px;height:72px;font-size:1.5rem" aria-hidden="true">' + esc(initials(b.name)) + "</span>" +
      '<div style="flex:1;min-width:220px"><h1>' + esc(b.name) + "</h1><div>" + b.badges.map(badge).join("") + "</div></div></div>" +
      '<section class="box"><p>' + esc(about) + "</p>" + ext(b.url, t("visit_site"), "btn btn-ghost", "ext") + "</section>" +
      '<h2 style="margin-top:24px">' + esc(t("brand_products", { b: b.name })) + '</h2><div class="grid g4">' + list.map(productCard).join("") + "</div></div>";
    return { title: b.name + " | Vegan Direction India", desc: about, html: html };
  };

  pages.learn = function () {
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_learn") }]) + "%TRANS%" +
      '<div class="phead"><h1>' + esc(t("learn_title")) + "</h1><p>" + esc(t("learn_sub")) + '</p></div><div class="grid g4">' + VD.guides.map(guideCard).join("") + "</div></div>";
    return { title: t("learn_title") + " | Vegan Direction India", desc: t("learn_sub"), html: html.replace("%TRANS%", transNote()) };
  };

  pages.guide = function () {
    var g = guide(params.id);
    if (!g) return pages.notfound();
    var body = tx(g.body), others = VD.guides.filter(function (x) { return x.id !== g.id; }).slice(0, 3);
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_learn"), href: href("learn") }, { label: tx(g.title) }]) +
      '<article class="article">' + "%TRANS%" + (VD.photos[g.id] ? '<div class="art-img ' + g.tone + '">' + IC(g.icon) + bgImg(g.id, 1200) + "</div>" : "") + "<h1>" + esc(tx(g.title)) + '</h1><p class="meta">' + esc(t("min_read", { n: g.mins })) + " · Vegan Direction India</p>" +
      '<p class="lead">' + esc(tx(g.intro)) + "</p>" +
      body.map(function (s) { return "<h2>" + esc(s[0]) + "</h2><p>" + esc(s[1]) + "</p>"; }).join("") +
      '<div class="callout"><b>' + esc(t("find_alt")) + ":</b> " + VD.categories.map(function (c) { return '<a href="' + href("category", { cat: c.id }) + '">' + esc(tx(c.name)) + "</a>"; }).join(" · ") + "</div>" +
      '<div class="share-row"><a class="btn btn-ghost" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + encodeURIComponent(tx(g.title) + " - " + location.href) + '">' + IC("whatsapp") + esc(t("whatsapp")) + '</a><button class="btn btn-ghost copy-link" type="button">' + IC("link") + esc(t("copy_link")) + "</button></div>" +
      "</article>" +
      '<section class="sec"><div class="sec-head"><h2>' + esc(t("guides_title")) + '</h2></div><div class="grid g3">' + others.map(guideCard).join("") + "</div></section></div>";
    return { title: tx(g.title) + " | Vegan Direction India", desc: tx(g.intro), html: html.replace("%TRANS%", transNote()) };
  };

  pages.why = function () {
    var w = VD.pages.why;
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_why") }]) + "%TRANS%" +
      '<div class="phead"><h1>' + esc(t("why_title")) + '</h1><p style="font-size:1.15rem">' + esc(tx(w.lead)) + "</p></div>" +
      '<div class="grid g3">' + w.reasons.map(function (r) { return '<div class="reason"><span class="ric">' + IC(r.icon) + "</span><h3>" + esc(tx(r.t)) + "</h3><p>" + esc(tx(r.d)) + "</p></div>"; }).join("") + "</div>" +
      '<h2 style="margin-top:28px">' + esc(t("campaigns")) + '</h2><div class="grid g2">' + VD.campaigns.map(function (c) {
        var cp = VD.campaignPhoto[c.id];
        return '<section class="box camp" style="margin:0 8px 16px">' + (cp ? '<div class="camp-img">' + bgImg(cp, 800) + "</div>" : "") + '<h3 style="display:flex;align-items:center"><span style="width:28px;height:28px;margin-right:8px;color:#B0148F">' + IC(c.icon) + "</span>" + esc(tx(c.title)) + "</h3><p>" + esc(tx(c.text)) + "</p>" +
          (c.cat ? '<a class="btn btn-primary" href="' + href("category", { cat: c.cat }) + '">' + esc(t("find_alt")) + " →</a>" : ext(VD.instagram, t("follow"), "btn btn-primary", "instagram")) + "</section>";
      }).join("") + "</div>" +
      '<div style="margin-top:12px">' + instaBlock() + "</div><div style=\"margin-top:24px\">" + joinBlock() + "</div></div>";
    return { title: t("why_title") + " | Vegan Direction India", desc: tx(w.lead), html: html.replace("%TRANS%", transNote()) };
  };

  /* ---------- Map (Leaflet + OpenStreetMap, no API key) ---------- */
  function loadLeaflet(cb) {
    if (window.L) return cb(true);
    var css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);
    var js = document.createElement("script");
    js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    js.onload = function () { cb(!!window.L); };
    js.onerror = function () { cb(false); };
    document.head.appendChild(js);
  }
  function upTo(el, cls) { while (el && el !== document) { if ((" " + el.className + " ").indexOf(" " + cls + " ") >= 0) return el; el = el.parentNode; } return null; }
  function distKm(a, b, c, d) {
    var R = 6371, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
    var h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function gmaps(pl) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(pl.name + ", " + (pl.addr || pl.area + ", " + tx(VD.cities[pl.city].name))); }
  function placeBadge(pl) {
    if (pl.type === "community") return '<span class="pbadge pb-comm">' + IC("users") + esc(t("community")) + "</span>";
    return pl.level === "vegan" ? '<span class="pbadge pb-vegan">' + IC("leaf") + esc(t("lvl_vegan")) + "</span>" : '<span class="pbadge pb-friendly">' + IC("check") + esc(t("lvl_friendly")) + "</span>";
  }
  function placeHtml(pl, dist) {
    var links = [];
    if (pl.type !== "community" || pl.addr) links.push(ext(gmaps(pl), t("directions"), "btn btn-primary btn-sm", "pin"));
    if (pl.phone) links.push('<a class="btn btn-ghost btn-sm" href="tel:' + esc(pl.phone) + '">' + IC("phone") + esc(t("call")) + "</a>");
    if (pl.wa) links.push(ext(pl.wa, t("join_group"), "btn btn-primary btn-sm", "whatsapp"));
    if (pl.ig) links.push(ext(pl.ig, "Instagram", "btn btn-ghost btn-sm", "instagram"));
    if (pl.web) links.push(ext(pl.web, t("website"), "btn btn-ghost btn-sm", "ext"));
    return '<div class="pl-top">' + placeBadge(pl) + (dist != null ? '<span class="pl-dist">' + esc(t("km_away", { d: dist < 10 ? dist.toFixed(1) : Math.round(dist) })) + "</span>" : "") + "</div>" +
      "<h3>" + esc(pl.name) + "</h3>" +
      '<p class="pl-area">' + IC("pin") + "<span>" + esc(pl.addr || pl.area) + (pl.approx ? ' <em title="' + esc(t("approx_pin")) + '">≈</em>' : "") + "</span></p>" +
      (pl.hours ? '<p class="pl-area">' + IC("clock") + "<span>" + esc(pl.hours) + "</span></p>" : "") +
      "<p>" + esc(tx(pl.d)) + "</p>" +
      (pl.status ? '<p class="pl-warn">' + IC("info") + "<span>" + esc(tx(pl.status)) + "</span></p>" : "") +
      '<div class="pl-btns">' + links.join("") + "</div>";
  }
  pages.map = function () {
    var city = VD.cities[params.city] ? params.city : "pune", type = params.type === "food" || params.type === "community" ? params.type : "";
    var cityTabs = Object.keys(VD.cities).map(function (k) { return '<button type="button" class="chip city-chip' + (k === city ? " on" : "") + '" data-city="' + k + '" aria-pressed="' + (k === city) + '">' + esc(tx(VD.cities[k].name)) + "</button>"; }).join("");
    var typeTabs = [["", t("f_all")], ["food", t("f_food")], ["community", t("f_comm")]].map(function (x) { return '<button type="button" class="chip type-chip' + (x[0] === type ? " on" : "") + '" data-type="' + x[0] + '" aria-pressed="' + (x[0] === type) + '">' + esc(x[1]) + "</button>"; }).join("");
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_map") }]) + "%TRANS%" +
      '<div class="phead"><h1>' + esc(t("map_title")) + "</h1><p>" + esc(t("map_sub")) + "</p></div>" +
      '<div class="map-tools"><form class="search map-search" id="mform" role="search"><label class="sr" for="mq">' + esc(t("map_search_ph")) + '</label><input id="mq" type="search" placeholder="' + esc(t("map_search_ph")) + '" autocomplete="off"><button class="btn btn-dark" type="submit">' + IC("search") + "<span>" + esc(t("map_search_btn")) + "</span></button></form>" +
      '<button type="button" class="btn btn-primary" id="locate">' + IC("locate") + esc(t("use_loc")) + "</button></div>" +
      '<div class="chips-row">' + cityTabs + '<span class="sep"></span>' + typeTabs + "</div>" +
      '<p class="map-msg" id="mmsg" role="status" aria-live="polite"></p>' +
      '<div class="map-wrap"><div id="vmap" class="vmap" role="application" aria-label="' + esc(t("map_title")) + '"><p class="map-loading">' + esc(t("map_loading")) + "</p></div>" +
      '<div class="map-legend"><span><i class="dot d-vegan"></i>' + esc(t("lvl_vegan")) + '</span><span><i class="dot d-friendly"></i>' + esc(t("lvl_friendly")) + '</span><span><i class="dot d-comm"></i>' + esc(t("community")) + "</span></div></div>" +
      '<h2 class="pl-count" id="pcount"></h2><div class="grid g3 pl-list" id="plist"></div>' +
      '<p class="map-foot">' + IC("info") + "<span>" + esc(t("map_note")) + ' <a href="' + href("suggest") + '">' + esc(t("map_add")) + "</a></span></p></div>";
    tx(VD.places[0].d);
    return { title: t("map_title") + " | Vegan Direction India", desc: t("map_sub"), html: html.replace("%TRANS%", transNote()), after: function () { initMap(city, type); } };
  };
  function initMap(city, type) {
    var map = null, layer = null, me = null, meMarker = null, markers = {};
    var msg = $("#mmsg");
    function say(s) { msg.textContent = s || ""; }
    function visible() {
      var list = VD.places.filter(function (p) { return (me ? true : p.city === city) && (!type || p.type === type); });
      list.forEach(function (p) { p._d = me ? distKm(me[0], me[1], p.lat, p.lng) : null; });
      if (me) { list.sort(function (a, b) { return a._d - b._d; }); var near = list.filter(function (p) { return p._d <= 60; }); if (near.length) list = near; }
      else list.sort(function (a, b) { return (a.type === "community") - (b.type === "community") || (b.level === "vegan") - (a.level === "vegan"); });
      return list;
    }
    function pinIcon(p) {
      var cls = p.type === "community" ? "d-comm" : p.level === "vegan" ? "d-vegan" : "d-friendly";
      return L.divIcon({ className: "vpin", html: '<span class="vp ' + cls + '">' + IC(p.type === "community" ? "users" : "leaf") + "</span>", iconSize: [34, 40], iconAnchor: [17, 36], popupAnchor: [0, -34] });
    }
    function draw(fit) {
      var list = visible();
      $("#pcount").textContent = (me ? t("near_you") + " · " : tx(VD.cities[city].name) + " · ") + (list.length === 1 && I18N[lang].place_1 ? t("place_1") : t("places_n", { n: list.length }));
      $("#plist").innerHTML = list.map(function (p) { return '<article class="card place" id="pl-' + p.id + '"><div class="card-body">' + placeHtml(p, p._d) + '<button type="button" class="linkbtn show-on-map" data-id="' + p.id + '">' + IC("map") + esc(t("map_open")) + "</button></div></article>"; }).join("");
      if (!map) { var b = document.querySelectorAll(".show-on-map"); for (var i = 0; i < b.length; i++) b[i].style.display = "none"; return; }
      layer.clearLayers(); markers = {};
      var pts = [];
      list.forEach(function (p) {
        var m = L.marker([p.lat, p.lng], { icon: pinIcon(p), title: p.name, keyboard: true }).bindPopup('<div class="pl-pop">' + placeHtml(p, p._d) + "</div>", { maxWidth: 280, autoPanPaddingTopLeft: [10, 70], autoPanPaddingBottomRight: [10, 20] });
        m.addTo(layer); markers[p.id] = m; pts.push([p.lat, p.lng]);
      });
      if (fit) {
        if (me) { var near = list.slice(0, 5).map(function (p) { return [p.lat, p.lng]; }); near.push(me); map.fitBounds(near, { padding: [30, 30], maxZoom: 14, animate: false }); }
        else if (pts.length) map.fitBounds(pts, { padding: [30, 30], maxZoom: 13, animate: false });
        else map.setView(VD.cities[city].c, VD.cities[city].z);
      }
    }
    function setChips() {
      var c = document.querySelectorAll(".city-chip"), i;
      for (i = 0; i < c.length; i++) { var on = !me && c[i].getAttribute("data-city") === city; c[i].className = "chip city-chip" + (on ? " on" : ""); c[i].setAttribute("aria-pressed", on); }
      c = document.querySelectorAll(".type-chip");
      for (i = 0; i < c.length; i++) { var on2 = c[i].getAttribute("data-type") === type; c[i].className = "chip type-chip" + (on2 ? " on" : ""); c[i].setAttribute("aria-pressed", on2); }
      setUrl({ city: city, type: type });
    }
    function nearestCity(lat, lng) {
      var best = city, bd = 1e9;
      Object.keys(VD.cities).forEach(function (k) { var d = distKm(lat, lng, VD.cities[k].c[0], VD.cities[k].c[1]); if (d < bd) { bd = d; best = k; } });
      return best;
    }
    var mePending = null;
    function putMe() {
      if (!map || !me) return;
      if (meMarker) map.removeLayer(meMarker);
      if (acc) map.removeLayer(acc), acc = null;
      if (mePending && mePending.acc && mePending.acc < 3000) acc = L.circle(me, { radius: mePending.acc, color: "#1A73E8", weight: 1, fillColor: "#1A73E8", fillOpacity: .12, interactive: false }).addTo(map);
      meMarker = L.marker(me, { icon: L.divIcon({ className: "me-pin", html: '<span class="me-pulse"></span><span class="me-dot"></span>', iconSize: [22, 22], iconAnchor: [11, 11] }), zIndexOffset: 1000, keyboard: false })
        .addTo(map).bindTooltip(mePending && mePending.label ? mePending.label : t("you_here"), { direction: "top", offset: [0, -10], permanent: !(mePending && mePending.label) });
    }
    function setMe(lat, lng, label, accuracy, quiet) {
      me = [lat, lng]; city = nearestCity(lat, lng);
      mePending = { label: label, acc: accuracy };
      putMe();
      setChips(); draw(true);
      var el = $("#vmap"); if (!quiet && el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    document.querySelector(".chips-row").addEventListener("click", function (e) {
      var b = upTo(e.target, "chip"); if (!b) return;
      if (b.getAttribute("data-city")) { city = b.getAttribute("data-city"); me = null; if (meMarker && map) { map.removeLayer(meMarker); meMarker = null; } say(""); }
      else type = b.getAttribute("data-type") || "";
      setChips(); draw(true);
    });
    $("#plist").addEventListener("click", function (e) {
      var b = upTo(e.target, "show-on-map"); if (!b || !map) return;
      var m = markers[b.getAttribute("data-id")]; if (!m) return;
      $("#vmap").scrollIntoView({ behavior: "smooth", block: "center" });
      map.setView(m.getLatLng(), 15); m.openPopup();
    });
    var acc = null;
    function locate(quiet) {
      if (!navigator.geolocation) { if (!quiet) say(t("loc_denied")); return; }
      if (!quiet) say(t("map_loading"));
      navigator.geolocation.getCurrentPosition(function (pos) {
        say(""); setMe(pos.coords.latitude, pos.coords.longitude, null, pos.coords.accuracy, quiet);
      }, function () { if (!quiet) say(t("loc_denied")); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    }
    $("#locate").addEventListener("click", function () { locate(false); });
    $("#mform").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = $("#mq").value.replace(/^\s+|\s+$/g, ""); if (!q) return;
      var ql = q.toLowerCase();
      var hit = VD.places.filter(function (p) { return (p.name + " " + p.area + " " + (p.addr || "")).toLowerCase().indexOf(ql) >= 0; })[0];
      if (hit) return setMe(hit.lat, hit.lng, q);
      for (var k in VD.cities) if (VD.cities.hasOwnProperty(k)) { var n = VD.cities[k].name; for (var l in n) if (n.hasOwnProperty(l) && n[l].toLowerCase() === ql) { city = k; me = null; setChips(); draw(true); return; } }
      say(t("map_loading"));
      var x = new XMLHttpRequest();
      x.open("GET", "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&accept-language=" + lang + "&q=" + encodeURIComponent(q));
      x.onload = function () {
        try { var r = JSON.parse(x.responseText); if (r && r[0]) { say(""); return setMe(parseFloat(r[0].lat), parseFloat(r[0].lon), q); } } catch (err) {}
        say(t("area_nf"));
      };
      x.onerror = function () { say(t("area_nf")); };
      x.send();
    });
    draw(false);
    loadLeaflet(function (ok) {
      var el = $("#vmap"); if (!el) return;
      if (!ok) { el.parentNode.style.display = "none"; return; }
      el.innerHTML = "";
      map = L.map(el, { scrollWheelZoom: false, tap: true }).setView(VD.cities[city].c, VD.cities[city].z);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
      layer = L.layerGroup().addTo(map);
      map.on("focus", function () { map.scrollWheelZoom.enable(); });
      var Loc = L.Control.extend({ options: { position: "topright" }, onAdd: function () {
        var b = L.DomUtil.create("button", "map-locate");
        b.type = "button"; b.title = t("use_loc"); b.setAttribute("aria-label", t("use_loc")); b.innerHTML = IC("locate");
        L.DomEvent.disableClickPropagation(b); L.DomEvent.on(b, "click", function () { locate(false); });
        return b; } });
      map.addControl(new Loc());
      draw(true); putMe();
    });
    /* Ask for the visitor's location as soon as the map opens, unless the link names a city. */
    if (!params.city) locate(true);
  }

  pages.search = function () {
    var q = (params.q || "").trim(), ql = q.toLowerCase();
    function hit(fields) { if (!ql) return true; for (var i = 0; i < fields.length; i++) if (fields[i] && String(fields[i]).toLowerCase().indexOf(ql) >= 0) return true; return false; }
    var prods = VD.products.filter(function (p) {
      var b = brand(p.brand), c = cat(p.cat);
      return hit([p.name, b.name, p.keys, p.summary.en, p.summary[lang], c.name.en, c.name[lang], VD.subs[p.sub].en, VD.subs[p.sub][lang]]);
    }).sort(function (a, b) { return b.rating - a.rating; });
    var brs = ql ? VD.brands.filter(function (b) { return hit([b.name, b.about.en, b.about[lang]]); }) : [];
    var gds = ql ? VD.guides.filter(function (g) { return hit([g.title.en, g.title[lang], g.intro.en, g.intro[lang]]); }) : [];
    var total = prods.length + brs.length + gds.length;
    var html = '<div class="wrap">' + crumbs([{ label: t("search_title") }]) + '<div class="phead"><h1>' + esc(q ? t("results_for", { q: q }) : t("top_title")) + "</h1>" + searchForm("sq", q) + "</div>";
    if (!total) html += '<div class="empty"><p><b>' + esc(t("no_results", { q: q })) + "</b></p><p>" + esc(t("try_words")) + '</p><p class="hint">' + VD.popular.map(function (w) { return '<a href="' + href("search", { q: w }) + '" style="background:#F7FFC7">' + esc(w) + "</a>"; }).join("") + "</p></div>";
    if (prods.length) html += "<h2>" + esc(t("products")) + " (" + prods.length + ')</h2><div class="grid g4">' + prods.map(productCard).join("") + "</div>";
    if (brs.length) html += '<h2 style="margin-top:20px">' + esc(t("brands")) + " (" + brs.length + ')</h2><div class="grid g3">' + brs.map(brandCard).join("") + "</div>";
    if (gds.length) html += '<h2 style="margin-top:20px">' + esc(t("guides")) + " (" + gds.length + ')</h2><div class="grid g4">' + gds.map(guideCard).join("") + "</div>";
    html += "</div>";
    return { title: t("search_title") + " | Vegan Direction India", html: html };
  };

  function valuesBlock(v) {
    return '<section class="values" aria-labelledby="values-h"><h2 id="values-h"><img src="assets/img/logo.png" alt="" width="44" height="44">' + esc(tx(v.title)) + "</h2><p>" + esc(tx(v.intro)) + "</p>" +
      '<ul class="vlist">' + v.items.map(function (it) { return '<li><span class="vic">' + IC(it.icon) + "</span><span><b>" + esc(tx(it.t)) + "</b>" + esc(tx(it.d)) + "</span></li>"; }).join("") + "</ul>" +
      '<p class="vclose">' + esc(tx(v.close)) + "</p></section>";
  }
  pages.about = function () {
    var body = tx(VD.pages.about.body);
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_about") }]) + '<article class="article">' + transNote() + "<h1>" + esc(t("about_title")) + "</h1>" +
      body.map(function (p, i) { return "<p" + (i === 0 ? ' class="lead"' : "") + ">" + esc(p) + "</p>"; }).join("") +
      valuesBlock(VD.pages.about.values) +
      '<div class="about-photos">' + ["recipes", "food", "dairy"].map(function (k) { return '<div class="ap t-food">' + bgImg(k, 600) + "</div>"; }).join("") + "</div>" +
      '<h2>' + esc(t("photo_credits")) + '</h2><p class="credits">' + esc(t("photo_note")) + " " + Object.keys(VD.photos).map(function (k) { return VD.photos[k][1]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(", ") + ".</p></article>" +
      '<div style="margin-top:24px">' + instaBlock() + "</div></div>";
    return { title: t("about_title"), html: html };
  };

  pages.suggest = function () {
    var html = '<div class="wrap">' + crumbs([{ label: t("nav_suggest") }]) + '<div class="phead"><h1>' + esc(t("suggest_title")) + "</h1><p>" + esc(t("suggest_sub")) + "</p></div>" +
      '<form class="form box" id="sform" novalidate>' +
      '<label for="f1">' + esc(t("f_name")) + '</label><input id="f1" name="name" autocomplete="name">' +
      '<label for="f2">' + esc(t("f_brand")) + '</label><input id="f2" name="brand" required>' +
      '<label for="f3">' + esc(t("f_link")) + '</label><input id="f3" name="link" type="url" inputmode="url" placeholder="https://">' +
      '<label for="f4">' + esc(t("f_cat")) + '</label><select id="f4" name="cat">' + VD.categories.map(function (c) { return '<option value="' + c.id + '">' + esc(tx(c.name)) + "</option>"; }).join("") + "</select>" +
      '<label for="f5">' + esc(t("f_why")) + '</label><textarea id="f5" name="why"></textarea>' +
      '<button class="btn btn-primary" type="submit" style="margin-top:16px">' + esc(t("f_send")) + '</button><div id="fok" aria-live="polite"></div></form></div>';
    return {
      title: t("suggest_title") + " | Vegan Direction India", html: html,
      after: function () { $("#sform").addEventListener("submit", function (e) { e.preventDefault(); $("#fok").innerHTML = '<p class="ok">' + esc(t("f_thanks")) + "</p>"; }); }
    };
  };

  pages.notfound = function () {
    var links = VD.categories.map(function (c) { return '<a class="chip" href="' + href("category", { cat: c.id }) + '">' + esc(tx(c.name)) + "</a>"; }).join("") +
      '<a class="chip" href="' + href("map") + '">' + esc(t("nav_map")) + "</a>";
    return { title: t("not_found"), html: '<div class="wrap"><div class="box nf" style="margin-top:28px"><span class="nf-ic">' + IC("search") + "</span><h1>" + esc(t("not_found")) + "</h1><p>" + esc(t("try_words")) + "</p>" +
      searchForm("nfq", "") + '<div class="nf-links">' + links + '</div><p style="margin-top:18px"><a class="btn btn-primary" href="' + href("index") + '">' + IC("home") + esc(t("go_home")) + "</a></p></div></div>" };
  };

  /* ---------- Shared behaviour ---------- */
  function toast(msg) {
    var el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); el.textContent = msg;
    document.body.appendChild(el); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2200);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(function () { toast(t("copied")); }); return; }
    var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast(t("copied")); } catch (e) {} document.body.removeChild(ta);
  }
  function wireCommon() {
    $$(".lang-select").forEach(function (s) { s.addEventListener("change", function () { setLang(this.value); }); });
    $$(".copy-link").forEach(function (b) { b.addEventListener("click", function () { copy(location.href); }); });
    $$(".share-site").forEach(function (b) {
      b.addEventListener("click", function () {
        var url = location.origin + location.pathname.replace(/[^\/]*$/, "") + "index.html?lang=" + lang;
        if (navigator.share) navigator.share({ title: "Vegan Direction India", url: url }).catch(function () {});
        else window.open("https://wa.me/?text=" + encodeURIComponent("Vegan Direction India - " + url), "_blank", "noopener");
      });
    });
  }
  function setMeta(page) {
    document.title = page.title || t("site_name");
    var d = $('meta[name="description"]');
    if (d) d.setAttribute("content", page.desc || t("hero_sub"));
    $$('link[rel="alternate"]').forEach(function (l) { l.parentNode.removeChild(l); });
    var base = location.pathname.split("/").pop() || "index.html";
    LANGS.concat([{ code: "x-default" }]).forEach(function (l) {
      var o = mergeLang(l.code === "x-default" ? "en" : l.code), link = document.createElement("link");
      link.rel = "alternate"; link.hreflang = l.code; link.href = base + qs(o); document.head.appendChild(link);
    });
  }

  function render() {
    usedFallback = false;
    document.documentElement.lang = lang;
    var key = PAGE === "index" ? "home" : PAGE === "why-vegan" ? "why" : PAGE;
    var page = (pages[key] || pages.notfound)();
    renderHeader();
    $("#main").innerHTML = page.html;
    renderFooter();
    setMeta(page);
    wireCommon();
    if (page.after) page.after();
  }
  function setLang(code) {
    if (CODES.indexOf(code) < 0) code = "en";
    lang = code;
    try { localStorage.setItem("vd_lang", code); } catch (e) {}
    params = mergeLang(code);
    try { history.replaceState(null, "", location.pathname + qs(params)); } catch (e) {}
    loadFont();
    render();
    var s = $("#lang-top"); if (s) s.focus();
  }

  window.addEventListener("scroll", function () { var b = $(".totop"); if (b) b.className = "totop" + (window.pageYOffset > 600 ? " show" : ""); });

  lang = pickLang();
  if (params.lang !== lang) { params.lang = lang; try { history.replaceState(null, "", location.pathname + qs(params)); } catch (e) {} }
  try { localStorage.setItem("vd_lang", lang); } catch (e) {}
  loadFont();
  render();
})();
