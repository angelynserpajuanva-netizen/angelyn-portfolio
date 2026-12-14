/* Renders the portfolio from data.js (window.PORTFOLIO). Edit content in data.js, not here. */
(function () {
  "use strict";
  var D = window.PORTFOLIO || {};
  var P = D.projects || [];
  var byId = {};
  P.forEach(function (p) { byId[p.id] = p; });
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function has(v) { return Array.isArray(v) ? v.length > 0 : typeof v === "string" ? v.trim() !== "" : v != null; }
  function name(p) { return p.shortTitle || p.title; }
  function brand(p) { return (p.brand || "").replace(/ Car Rental Services$/, ""); }

  /* ---------- Nav: switch to the light bar once the hero is passed ---------- */
  var nav = $("nav");
  var hero = document.querySelector(".story");
  if ("IntersectionObserver" in window && hero) {
    new IntersectionObserver(function (e) {
      nav.classList.toggle("solid", !e[0].isIntersecting);
    }, { rootMargin: "-64px 0px 0px 0px" }).observe(hero);
  }

  /* ---------- Hero reel: three columns of muted previews ---------- */
  var reelIds = D.heroReel || P.slice(0, 12).map(function (p) { return p.id; });
  var reel = $("reel");
  if (reel) {
    var N = 5, cols = [];
    for (var k = 0; k < N; k++) cols.push([]);
    reelIds.forEach(function (id, i) { if (byId[id]) cols[i % N].push(byId[id]); });
    reel.innerHTML = cols.map(function (col, c) {
      var items = col.concat(col).map(function (p, i) {
        var dup = i >= col.length;
        return '<div class="reel-item"><video muted loop playsinline preload="none" poster="' + esc(p.thumbnail) + '" data-src="' + esc(p.preview) + '"></video></div>';
      }).join("");
      return '<div class="reel-col reel-col-' + (c % 3) + '"><div class="reel-track">' + items + "</div></div>";
    }).join("");
    if (!reduce) {
      reel.querySelectorAll("video").forEach(function (v) { v.src = v.dataset.src; v.play().catch(function () {}); });
    } else {
      reel.classList.add("still");
    }
  }

  /* ---------- Size the hero words so "scrolling." fills the width ---------- */
  var knocks = document.querySelectorAll(".knock-type");
  function fit() {
    if (!knocks.length) return;
    var h = knocks[0], line = h.querySelectorAll("span")[1];
    var cs = getComputedStyle(h), avail = h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    knocks.forEach(function (k) { k.style.fontSize = "100px"; });
    var r = document.createRange(); r.selectNodeContents(line);
    var w = r.getBoundingClientRect().width;
    var size = Math.floor(100 * avail / w * 0.995) + "px";
    knocks.forEach(function (k) { k.style.fontSize = size; });
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  var ft; window.addEventListener("resize", function () { clearTimeout(ft); ft = setTimeout(fit, 120); });

  /* ---------- Hook band: the opening lines of the ads, scrolling ---------- */
  var band = $("hookband");
  if (band && D.hookWall) {
    var line = D.hookWall.map(function (h) {
      return '<button type="button" data-id="' + h.id + '">' + esc(h.hook) + "</button>";
    }).join('<span class="star" aria-hidden="true"></span>');
    band.innerHTML = '<div class="hb-run">' + line + '<span class="star" aria-hidden="true"></span></div>' +
      '<div class="hb-run" aria-hidden="true">' + line.replace(/<button /g, '<button tabindex="-1" ') + '<span class="star" aria-hidden="true"></span></div>';
    if (reduce) band.classList.add("still");
  }

  /* ---------- Count-up on the big result ---------- */
  var cnt = document.querySelector(".count");
  if (cnt && !reduce && "IntersectionObserver" in window) {
    var to = parseFloat(cnt.dataset.to), dec = +cnt.dataset.dec || 0, done = false;
    cnt.textContent = (0).toFixed(dec);
    new IntersectionObserver(function (es, ob) {
      if (!es[0].isIntersecting || done) return; done = true; ob.disconnect();
      var t0 = performance.now(), dur = 1400;
      (function tick(t) {
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        cnt.textContent = (to * e).toFixed(dec);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.5 }).observe(cnt);
  }

  /* ---------- Work grid ---------- */
  var grid = $("grid"), more = $("more"), filters = $("filters");
  var FIRST = 12, current = "All", expanded = false;
  var cats = [];
  P.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
  function count(c) { return c === "All" ? P.length : P.filter(function (p) { return p.category === c; }).length; }
  filters.innerHTML = ["All"].concat(cats).map(function (c) {
    return '<button type="button" aria-pressed="' + (c === "All") + '" data-cat="' + esc(c) + '">' + esc(c) + ' <span>' + count(c) + "</span></button>";
  }).join("");
  filters.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    current = b.dataset.cat; expanded = false;
    filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    renderGrid();
  });
  function card(p) {
    var vers = p.variants ? '<span class="tag">' + p.variants.length + " hook versions</span>" : "";
    return '<li><button class="card" type="button" data-id="' + p.id + '">' +
      '<span class="poster"><img src="' + esc(p.thumbnail) + '" alt="" loading="lazy" width="540" height="960">' +
      '<video muted loop playsinline preload="none" data-src="' + esc(p.preview) + '"></video>' + vers +
      '<span class="dur">' + esc(p.duration) + "</span></span>" +
      '<span class="card-brand">' + esc(brand(p) || p.category) + "</span>" +
      '<span class="card-title">' + esc(name(p)) + "</span></button></li>";
  }
  function renderGrid() {
    var list = current === "All" ? P : P.filter(function (p) { return p.category === current; });
    var shown = expanded ? list : list.slice(0, FIRST);
    grid.innerHTML = shown.map(card).join("");
    more.hidden = shown.length >= list.length;
    more.textContent = "Show all " + list.length + " ads";
  }
  more.addEventListener("click", function () {
    var n = grid.children.length; expanded = true; renderGrid();
    var next = grid.children[n] && grid.children[n].querySelector("button"); if (next) next.focus();
  });
  function preview(btn, on) {
    var v = btn.querySelector("video"); if (!v || reduce) return;
    if (on) { if (!v.src) v.src = v.dataset.src; btn.classList.add("playing"); v.play().catch(function () {}); }
    else { v.pause(); btn.classList.remove("playing"); }
  }
  grid.addEventListener("pointerover", function (e) { var b = e.target.closest(".card"); if (b && !b.contains(e.relatedTarget)) preview(b, true); });
  grid.addEventListener("pointerout", function (e) { var b = e.target.closest(".card"); if (b && !b.contains(e.relatedTarget)) preview(b, false); });
  grid.addEventListener("focusin", function (e) { var b = e.target.closest(".card"); if (b) preview(b, true); });
  grid.addEventListener("focusout", function (e) { var b = e.target.closest(".card"); if (b) preview(b, false); });
  renderGrid();

  /* ---------- Player dialog ---------- */
  var dlg = $("player"), pv = $("player-video"), lastFocus = null;
  var LABELS = [["hook", "Hook"], ["concept", "Idea"], ["audience", "Made for"], ["production", "How it was made"],
    ["editing", "Edit"], ["tools", "Tools"], ["deliverables", "Delivered"]];
  function setVersion(p, i) {
    var v = p.variants[i];
    pv.src = v.src; pv.poster = v.thumbnail || ""; pv.play().catch(function () {});
    $("player-versions").querySelectorAll("button").forEach(function (b, j) { b.setAttribute("aria-pressed", j === i); });
    var hk = $("player-details").querySelector("[data-k=hook]"); if (hk) hk.textContent = v.hook;
  }
  function open(id) {
    var p = byId[id]; if (!p) return;
    lastFocus = document.activeElement;
    $("player-brand").textContent = [p.category, p.duration].filter(Boolean).join(", ");
    $("player-title").textContent = p.title;
    $("player-summary").textContent = p.summary || "";
    $("player-details").innerHTML = LABELS.filter(function (l) { return has(p[l[0]]); }).map(function (l) {
      var v = Array.isArray(p[l[0]]) ? p[l[0]].join(", ") : p[l[0]];
      return "<dt>" + l[1] + '</dt><dd data-k="' + l[0] + '">' + esc(v) + "</dd>";
    }).join("");
    var vs = $("player-versions");
    if (p.variants) {
      vs.innerHTML = p.variants.map(function (v, i) { return '<button type="button" data-i="' + i + '">' + esc(v.label) + "</button>"; }).join("");
      vs.hidden = false;
      vs.onclick = function (e) { var b = e.target.closest("button"); if (b) setVersion(p, +b.dataset.i); };
    } else { vs.hidden = true; vs.innerHTML = ""; }
    pv.className = "aspect-" + String(p.aspect || "9:16").replace(":", "x");
    dlg.showModal();
    if (p.variants) setVersion(p, 0);
    else { pv.src = p.video && p.video.src; pv.poster = p.thumbnail || ""; pv.play().catch(function () {}); }
  }
  function close() { dlg.close(); }
  dlg.addEventListener("close", function () { pv.pause(); pv.removeAttribute("src"); pv.load(); if (lastFocus) lastFocus.focus(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  $("player-close").addEventListener("click", close);
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-id]"); if (b && !dlg.contains(b)) open(b.dataset.id);
  });

  /* ---------- Results ---------- */
  var R = D.results || {};
  if ($("results-lead")) $("results-lead").textContent = R.lead || "";
  if ($("results-source")) $("results-source").textContent = R.source ? "Source: " + R.source : "";
  if ($("boards") && R.boards) {
    $("boards").innerHTML = R.boards.map(function (b) {
      var top = Math.max.apply(null, b.rows.map(function (r) { return r.v; }));
      return '<figure class="board"><figcaption>' + esc(b.name) + "</figcaption><ul>" + b.rows.map(function (r) {
        var val = r.v.toFixed(b.decimals) + b.unit;
        var w = Math.max(4, (r.v / (b.max || top)) * 100);
        return "<li" + (r.v === top ? ' class="top"' : "") + '><span class="row-label">' + esc(r.ad) + ", " + esc(r.hook.toLowerCase()) +
          '</span><span class="bar"><span style="width:' + w.toFixed(1) + '%"></span></span><span class="row-val">' + val + "</span></li>";
      }).join("") + "</ul></figure>";
    }).join("");
  }
  var sole = byId["insoles-solebrace"];
  if ($("hooks") && sole && sole.variants) {
    $("hooks").innerHTML = sole.variants.map(function (v, i) {
      var hookSrc = v.src.replace(/\.mp4$/, "-hook.mp4");
      return '<li><video muted loop playsinline preload="none" poster="' + esc(v.thumbnail) + '" data-src="' + esc(hookSrc) + '"></video>' +
        '<p><span class="hook-n">Hook ' + (i + 1) + "</span> " + esc(v.hook) + "</p></li>";
    }).join("");
    if (!reduce && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          e.target.querySelectorAll("video").forEach(function (v) {
            if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(function () {}); } else v.pause();
          });
        });
      }, { threshold: 0.35 }).observe($("hooks"));
    }
  }

  /* ---------- How I work ---------- */
  if ($("steps")) $("steps").innerHTML = (D.clientProcess || []).map(function (s) {
    return "<li><h3>" + esc(s.step) + "</h3><p>" + esc(s.text) + "</p></li>";
  }).join("");
  if ($("make")) $("make").innerHTML = (D.skills || []).map(function (s) {
    var ex = (s.projects || []).filter(function (id) { return byId[id]; })[0];
    var link = ex ? ' <button class="link" type="button" data-id="' + ex + '">Watch an example</button>'
      : s.cta ? ' <a class="link" href="' + esc(s.cta) + '">Try the free storyboard</a>' : "";
    return "<div><dt>" + esc(s.name) + "</dt><dd>" + esc(s.text) + link + "</dd></div>";
  }).join("");
  if ($("tools") && D.tools) $("tools").textContent = "Tools I use: " + D.tools.map(function (t) { return t.name; }).join(", ") + ".";

  /* ---------- About ---------- */
  var me = D.person || {};
  if ($("about-story")) $("about-story").innerHTML = (D.aboutStory || D.about || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  if ($("facts")) {
    var facts = [["Based in", me.location], ["Available", me.availability], ["Ads in", "English, Danish and Taglish"],
      ["Certifications", (D.certifications || []).join(", ")]];
    $("facts").innerHTML = facts.filter(function (f) { return has(f[1]); }).map(function (f) {
      return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }).join("");
  }
  if ($("career")) $("career").innerHTML = (D.career || []).slice().reverse().map(function (c) {
    return '<li><span class="c-dates">' + esc(c.dates) + '</span><span class="c-role"><b>' + esc(c.title) + "</b> " + esc(c.org) + "</span></li>";
  }).join("");

  /* ---------- Contact ---------- */
  var C = D.contact || {};
  var links = [];
  if (C.email) links.push(["Email", "mailto:" + C.email, C.email]);
  (C.messaging || []).forEach(function (m) { links.push([m.label, m.url, (D.settings && D.settings.showPhone && C.phone) ? C.phone : "Message me"]); });
  (C.links || []).forEach(function (l) { links.push([l.label.replace(/ \(.*\)/, ""), l.url, "Google Drive folder"]); });
  if ($("direct")) $("direct").innerHTML = links.map(function (l) {
    var ext = /^https?:/.test(l[1]) ? ' target="_blank" rel="noopener"' : "";
    return '<li><span>' + esc(l[0]) + '</span><a href="' + esc(l[1]) + '"' + ext + ">" + esc(l[2]) + "</a></li>";
  }).join("");
})();
