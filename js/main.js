/* PHYCON-27 — shared behaviour: chrome, theme, rendering from config, interactions */
(function () {
  "use strict";
  var C = window.PHYCON || {};
  var root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function fmtDate(d) {
    if (!d) return null;
    var dt = new Date(d + "T00:00:00");
    return isNaN(dt) ? d : dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }
  function initials(name) {
    return name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICON = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="2" fill="#fff"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>',
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="1.8" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
    lattice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    particle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/><circle cx="12" cy="12" r="3"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-2"/><path d="M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0" opacity=".5"/><path d="M2 7c2.5-3 5-3 7.5 0s5 3 7.5 0" opacity=".5"/></svg>'
  };
  ICON.camera = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
  window.PHYCON_ICON = ICON;

  /* ---------- theme ---------- */
  function currentTheme() {
    return root.getAttribute("data-theme") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  root.setAttribute("data-theme", currentTheme());

  /* ---------- header & footer ---------- */
  var NAV = [
    ["index.html", "Home"], ["speakers.html", "Speakers"], ["committee.html", "Committee"],
    ["abstracts.html", "Call for Abstracts"], ["registration.html", "Registration"],
    ["schedule.html", "Schedule"], ["info.html", "Travel & Venue"], ["phycon26.html", "PHYCON-26"]
  ];

  // ["feedback.html", "Feedback"]


  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page.indexOf(".") === -1) page = "index.html";

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="container nav">' +
      '<a class="brand" href="index.html" aria-label="PHYCON-27 home"><span class="brand-mark">' + ICON.logo + '</span><span>' + esc(C.name) + '<small>IIT Ropar</small></span></a>' +
      '<nav aria-label="Main"><ul class="nav-links" id="nav-links">' +
        NAV.map(function (n) { var a = n[0] === page; return '<li><a href="' + n[0] + '"' + (a ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a></li>"; }).join("") +
      "</ul></nav>" +
      '<div class="nav-actions">' +
        '<button class="icon-btn theme-toggle" type="button" aria-label="Toggle dark mode">' + ICON.sun + ICON.moon + "</button>" +
        '<button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">' + ICON.menu + "</button>" +
      "</div>" +
    '</div><div class="nav-backdrop"></div>';
  document.body.insertBefore(header, document.body.firstChild);

  var skip = document.createElement("a");
  skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "Skip to content";
  document.body.insertBefore(skip, header);

  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="container"><div class="footer-grid">' +
      '<div><div class="footer-brand"><img src="assets/img/iitrpr-logo.jpg" alt="IIT Ropar logo" width="52" height="52"><div><b>' + esc(C.name) + "</b>" + esc(C.fullName) + "</div></div>" +
        "<p>Organised by the Department of Physics, IIT Ropar, in collaboration with the " + esc(C.committee && C.committee.studentClub || "Aayam Physics Research Club") + ".</p></div>" +
      "<div><h4>Explore</h4><ul>" + NAV.slice(1).map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>Contact</h4><ul>" +
        '<li><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></li>" +
        "<li>" + esc(C.venueLong) + "</li>" +
        '<li><a href="' + esc(C.links.contactPage) + '" target="_blank" rel="noopener">Department contact page</a></li>' +
        '<li><a href="' + esc(C.links.department) + '" target="_blank" rel="noopener">Visit Department of Physics</a></li>' +
      "</ul></div>" +
    "</div>" +
    '<div class="footer-bottom"><span>© ' + esc(C.year) + " Department of Physics, IIT Ropar. All rights reserved.</span><span>Rupnagar, Punjab 140001</span></div></div>";
  document.body.appendChild(footer);

  var toTop = document.createElement("button");
  toTop.className = "to-top"; toTop.type = "button"; toTop.setAttribute("aria-label", "Back to top"); toTop.innerHTML = ICON.up;
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });
  document.body.appendChild(toTop);

  // theme toggle
  $(".theme-toggle").addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    store("phycon-theme", next);
  });

  // mobile menu
  var links = $("#nav-links"), menuBtn = $(".menu-toggle"), backdrop = $(".nav-backdrop");
  function setMenu(open) {
    links.classList.toggle("open", open); backdrop.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open); menuBtn.innerHTML = open ? ICON.close : ICON.menu;
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  backdrop.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // scroll state
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- simple bindings ---------- */
  $$("[data-cfg]").forEach(function (el) {
    var v = el.getAttribute("data-cfg").split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C);
    el.textContent = v == null ? "TBA" : (/^\d{4}-\d{2}-\d{2}$/.test(v) ? fmtDate(v) : v);
  });
  $$("[data-link]").forEach(function (el) {
    var url = C.links[el.getAttribute("data-link")];
    if (url) {
      el.href = url;
      if (el.hasAttribute("data-download")) el.setAttribute("download", url.split("/").pop());
      else if (/^https?:/.test(url) || el.classList.contains("poster-img")) { el.target = "_blank"; el.rel = "noopener"; }
    }
    else {
      el.setAttribute("aria-disabled", "true"); el.removeAttribute("href");
      var alt = el.getAttribute("data-closed");
      if (alt) { var lbl = el.querySelector("span"); if (lbl) lbl.textContent = alt; else el.textContent = alt; }
    }
  });
  $$("[data-mailto]").forEach(function (el) { el.href = "mailto:" + C.email; el.textContent = C.email; });

  /* ---------- renderers ---------- */
  var R = {};

  R.deadlines = function (el) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var nextFound = false;
    el.className = "timeline";
    el.innerHTML = C.deadlines.map(function (d, i) {
      var cls = "", status = "To be announced";
      if (d.date) {
        var dt = new Date(d.date + "T23:59:59");
        if (dt < today) { cls = "passed"; status = "Closed"; }
        else if (!nextFound) { cls = "next"; status = "Up next"; nextFound = true; }
        else status = "Upcoming";
      }
      return '<li class="tl-item reveal ' + cls + '" style="--d:' + (i * 0.1) + 's"><span class="tl-dot"></span>' +
        '<div class="tl-date">' + (d.date ? esc(fmtDate(d.date)) : 'TBA') + '</div><div class="tl-label">' + esc(d.label) + '</div><span class="tl-status">' + status + "</span></li>";
    }).join("");
  };

  R.themes = function (el) {
    el.innerHTML = C.themes.map(function (t, i) {
      return '<article class="card hover theme-card reveal" style="--d:' + (i * 0.08) + 's"><span class="num">0' + (i + 1) + '</span>' +
        '<div class="icon-chip">' + (ICON[t.icon] || ICON.atom) + "</div><h3>" + esc(t.title) + '</h3><p class="muted">' + esc(t.text) + "</p></article>";
    }).join("");
  };

  R.themeList = function (el) {
    el.innerHTML = C.themes.map(function (t) { return "<li><strong>" + esc(t.title) + "</strong></li>"; }).join("");
  };

  R.stats = function (el) {
    el.innerHTML = C.stats.map(function (s) {
      return '<div class="stat"><b><span data-count="' + s.value + '">0</span>' + esc(s.suffix || "") + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("");
  };

  R.speakers = function (el) {
    var limit = parseInt(el.getAttribute("data-limit"), 10) || C.speakers.length;
    el.innerHTML = C.speakers.slice(0, limit).map(function (s, i) {
      var tba = /to be announced/i.test(s.name);
      var pic = s.photo ? '<img src="' + esc(s.photo) + '" alt="' + esc(s.name) + '" loading="lazy">' :
        '<span class="ph" aria-hidden="true">' + (tba ? ICON.user : esc(initials(s.name))) + "</span>";
      return '<article class="card hover speaker reveal" style="--d:' + (i % 3 * 0.08) + 's"><div class="avatar">' + pic + "</div>" +
        "<h3>" + esc(s.name) + (tba ? "" : "") + '</h3><p class="aff">' + esc(s.affiliation) + "</p>" +
        (s.talk ? '<p class="talk">“' + esc(s.talk) + "”</p>" : (tba ? '<p class="talk">Announcement coming soon</p>' : "")) + "</article>";
    }).join("");
  };

  R.fees = function (el) {
    el.innerHTML = C.fees.map(function (f, i) {
      return '<article class="card fee reveal' + (f.featured ? " featured" : "") + '" style="--d:' + (i * 0.1) + 's">' +
        (f.featured ? '<span class="ribbon">Early career</span>' : "") +
        '<div class="cat">' + esc(f.category) + '</div><div class="price">' + (f.amount != null ? "₹" + Number(f.amount).toLocaleString("en-IN") + " <small>/ person</small>" : '<span class="grad-text">TBA</span>') + "</div>" +
        '<span class="muted">Registration fee</span><ul class="checklist">' + f.includes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  };

  R.committee = function (el) {
    el.innerHTML = C.committee.faculty.map(function (g, i) {
      return '<div class="card role-block reveal" style="--d:' + (i * 0.06) + 's"><h3>' + esc(g.role) + '</h3><ul class="people">' +
        g.names.map(function (n) {
          var tba = /to be announced/i.test(n);
          return '<li><span class="initials" aria-hidden="true">' + (tba ? "?" : esc(initials(n))) + "</span>" + (tba ? '<span class="muted">' + esc(n) + "</span>" : esc(n)) + "</li>";
        }).join("") + "</ul></div>";
    }).join("");
  };

  R.patron = function (el) {
    var p = C.committee.patron;
    el.innerHTML = (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' : "") +
      '<div><span class="eyebrow">Patron</span><h2 style="margin-bottom:4px">' + esc(p.name) + '</h2><p class="lead" style="margin:0">' + esc(p.role) + "</p></div>";
  };

  R.students = function (el) {
    var s = C.committee.students;
    el.innerHTML = s && s.length ? s.map(function (n) { return '<span class="chip">' + esc(n) + "</span>"; }).join("")
      : '<p class="muted">The student organising team will be announced soon.</p>';
  };

  R.phones = function (el) {
    el.innerHTML = '<div class="contact-line"><span class="icon-chip">' + ICON.mail + '</span><div><small>Email</small><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></div></div>" +
      C.phones.map(function (p) {
        return '<div class="contact-line"><span class="icon-chip">' + ICON.phone + "</span><div><small>" + esc(p.name) + "</small>" +
          (p.phone ? '<a href="tel:' + esc(p.phone.replace(/[^+\d]/g, "")) + '">' + esc(p.phone) + "</a>" : '<span class="muted">Number to be announced</span>') + "</div></div>";
      }).join("");
  };

  R.schedule = function (el) {
    if (!C.schedulePublished) {
      el.className = "empty-state reveal";
      el.innerHTML = '<span class="icon-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span>' +
        "<h3>Schedule to be announced</h3><p class=\"muted\">The detailed programme with speakers and session timings will be published closer to the conference. " +
        esc(C.name) + " takes place on " + esc(C.dateText) + " at the " + esc(C.venue) + ".</p>";
      return;
    }
    var tabs = '<div class="tabs" role="tablist" aria-label="Conference days">' + C.schedule.map(function (d, i) {
      return '<button class="tab" role="tab" id="tab-' + i + '" aria-controls="panel-' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(d.day) + "<small>" + esc(d.date) + "</small></button>";
    }).join("") + "</div>";
    var labels = { plenary: "Plenary", oral: "Oral", poster: "Poster" };
    var panels = C.schedule.map(function (d, i) {
      return '<div class="tab-panel" role="tabpanel" id="panel-' + i + '" aria-labelledby="tab-' + i + '"' + (i ? " hidden" : "") + ">" +
        d.sessions.map(function (s) {
          return '<section class="session"><div class="session-title">' + esc(s.title) + "</div>" + s.slots.map(function (sl) {
            return '<div class="slot kind-' + esc(sl.kind) + '"><time>' + esc(sl.time) + "</time><div><h4>" + (labels[sl.kind] ? '<span class="tag">' + labels[sl.kind] + "</span>" : "") + esc(sl.title) + "</h4>" + (sl.detail ? "<p>" + esc(sl.detail) + "</p>" : "") + "</div></div>";
          }).join("") + "</section>";
        }).join("") + "</div>";
    }).join("");
    el.innerHTML = tabs + panels;
    var tabEls = $$(".tab", el);
    function select(i) {
      tabEls.forEach(function (t, j) { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; $("#panel-" + j).hidden = i !== j; });
      tabEls[i].focus();
    }
    tabEls.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") select((i + 1) % tabEls.length);
        if (e.key === "ArrowLeft") select((i - 1 + tabEls.length) % tabEls.length);
      });
    });
  };

  R.gallery = function (el) {
    var src = C[el.getAttribute("data-source") || "gallery"] || [];
    var items = src.slice(0, parseInt(el.getAttribute("data-limit"), 10) || src.length);
    if (!items.length) {
      el.className = "empty-state";
      el.innerHTML = '<span class="icon-chip">' + ICON.camera + "</span><h3>" + esc(el.getAttribute("data-empty-title") || "Photos coming soon") + '</h3><p class="muted">' + esc(el.getAttribute("data-empty") || "") + "</p>";
      return;
    }
    // Sectioned gallery: [{ title, text, featured, photos: [{ src, full, w, h, caption }] }]
    if (items[0].photos) {
      var flat = [];
      el.className = "gallery-groups";
      el.innerHTML = items.map(function (grp) {
        return '<section class="g-group"><div class="g-head"><h3>' + esc(grp.title) + '</h3><span class="g-count">' + grp.photos.length + (grp.photos.length === 1 ? " photo" : " photos") + "</span></div>" +
          (grp.text ? '<p class="muted">' + esc(grp.text) + "</p>" : "") +
          '<div class="masonry' + (grp.featured ? " featured" : "") + '">' +
          grp.photos.map(function (g) {
            var i = flat.push(g) - 1;
            return '<button type="button" data-index="' + i + '" data-caption="' + esc(g.caption) + '" aria-label="Open photo: ' + esc(g.caption) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '"' +
              (g.w && g.h ? ' width="' + g.w + '" height="' + g.h + '"' : "") + ' loading="lazy" decoding="async"></button>';
          }).join("") + "</div></section>";
      }).join("");
      setupLightbox(el, flat);
      return;
    }
    el.className = "gallery";
    el.innerHTML = items.map(function (g, i) {
      return '<button type="button" data-index="' + i + '" data-caption="' + esc(g.caption) + '" aria-label="Open photo: ' + esc(g.caption) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy"></button>';
    }).join("");
    setupLightbox(el, items);
  };

  $$("[data-render]").forEach(function (el) { var fn = R[el.getAttribute("data-render")]; if (fn) fn(el); });

  /* ---------- lightbox ---------- */
  function setupLightbox(gal, items) {
    var lb = document.createElement("div");
    lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = '<button class="lb-btn lb-close" aria-label="Close">' + ICON.close + '</button><button class="lb-btn lb-prev" aria-label="Previous photo">' + ICON.left +
      '</button><button class="lb-btn lb-next" aria-label="Next photo">' + ICON.right + "</button><figure><img alt=\"\"><figcaption></figcaption></figure>";
    document.body.appendChild(lb);
    var img = $("img", lb), cap = $("figcaption", lb), idx = 0, opener = null;
    function show(i) { idx = (i + items.length) % items.length; img.src = items[idx].full || items[idx].src; img.alt = items[idx].caption; cap.textContent = items[idx].caption + "  ·  " + (idx + 1) + " / " + items.length; }
    function open(i, btn) { opener = btn; show(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); }
    function close() { lb.classList.remove("open"); document.body.style.overflow = ""; if (opener) opener.focus(); }
    gal.addEventListener("click", function (e) { var b = e.target.closest("button[data-index]"); if (b) open(+b.getAttribute("data-index"), b); });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", function () { show(idx - 1); });
    $(".lb-next", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(idx - 1); else if (e.key === "ArrowRight") show(idx + 1);
    });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- countdown ---------- */
  var cd = $("#countdown");
  if (cd) {
    var start = new Date(C.startDate), end = new Date(C.endDate);
    var nums = {}; ["d", "h", "m", "s"].forEach(function (k) { nums[k] = $('[data-cd="' + k + '"]', cd); });
    var note = $("#cd-note");
    if (note) note.textContent = C.dateConfirmed ? "Opening session · " + C.venue : "Tentative date — final dates will be announced soon.";
    var tick = function () {
      var now = new Date(), diff = start - now;
      if (diff <= 0) {
        cd.innerHTML = '<p class="cd-message">' + (now < end ? "PHYCON-27 is happening now! 🎉" : "Thank you for joining PHYCON-27!") + "</p>";
        clearInterval(timer); return;
      }
      var s = Math.floor(diff / 1000);
      nums.d.textContent = Math.floor(s / 86400);
      nums.h.textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, "0");
      nums.m.textContent = String(Math.floor(s % 3600 / 60)).padStart(2, "0");
      nums.s.textContent = String(s % 60).padStart(2, "0");
    };
    var timer = setInterval(tick, 1000); tick();
  }

  /* ---------- reveal & counters ---------- */
  function countUp(el) {
    var target = +el.getAttribute("data-count");
    if (reduced) { el.textContent = target; return; }
    var t0 = null;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        $$("[data-count]", en.target).forEach(countUp);
        if (en.target.hasAttribute("data-count")) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal, .stats").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
    $$("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  /* ---------- tilt on theme cards ---------- */
  if (!reduced && window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".theme-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- hero parallax ---------- */
  var photo = $(".hero .hero-photo");
  if (photo && !reduced) {
    window.addEventListener("scroll", function () { var y = window.scrollY; if (y < innerHeight) photo.style.transform = "scale(1.06) translateY(" + y * 0.25 + "px)"; }, { passive: true });
  }
})();
