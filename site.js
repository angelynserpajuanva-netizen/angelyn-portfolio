/* Angelyn Serpa Juan — portfolio (v2)
   All content comes from data.js. Motion uses transform/opacity only, runs only
   when it's on screen, and turns off for visitors who choose "reduce motion".
   Each section has its own scroll effect:
     Hero ............ rolling headline word, mouse-parallax cards, cinematic scroll exit
     Services ........ two ribbons that speed up with your scroll
     Hook wall ....... pinned film strip with a 3-second countdown (swipe on phones)
     Work ............ filter pill, 3D tilt + glare, hover/center previews
     Skills .......... expanding panels with real covers
     Process ......... sticky step counter + progress line
     About ........... words light up as you read, portrait parallax
     Experience ...... timeline rail that fills as you scroll
     Contact/footer .. magnetic buttons, giant name with videos inside the letters */
(function () {
  "use strict";
  var D = window.PORTFOLIO || {};
  var mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  var reduce = mm("(prefers-reduced-motion: reduce)");
  var fine = mm("(hover: hover) and (pointer: fine)");
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var has = function (v) { return Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim()); };
  var projects = D.projects || [];
  var byId = function (id) { return projects.filter(function (p) { return p.id === id; })[0]; };
  var isWide = function (p) { var a = (p.aspect || "9:16").split(":"); return +a[0] > +a[1]; };
  document.documentElement.classList.add("js");
  if (reduce) document.documentElement.classList.add("reduce");
  if (fine) document.documentElement.classList.add("fine");

  /* One scroll loop for every scroll effect */
  var scrollFns = [];
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; scrollFns.forEach(function (f) { f(); }); }); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  var vh = function () { return window.innerHeight || 800; };

  /* ================= NAV ================= */
  var progress = $("#progress");
  scrollFns.push(function () {
    var h = document.documentElement.scrollHeight - vh();
    progress.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0).toFixed(4) + ")";
    $(".nav").classList.toggle("scrolled", window.scrollY > 20);
  });
  var toggle = $("#nav-toggle"), links = $("#nav-links");
  function setMenu(open) {
    links.classList.toggle("open", open); toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); toggle.focus(); } });
  // highlight the section you're reading
  var navLinks = $$('a[href^="#"]', links), navTargets = navLinks.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  scrollFns.push(function () {
    var look = window.scrollY + vh() * 0.4, act = -1;
    navTargets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top + window.scrollY <= look) act = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle("active", i === act); });
  });

  /* ================= HERO ================= */
  var H = D.hero || {}, P = D.person || {};
  $("#ht-lead").textContent = H.lead || "";
  $("#ht-rolllead").textContent = H.rollLead || "";
  if (H.kicker) $("#hero-kicker").textContent = H.kicker;
  $("#hero-intro").textContent = H.intro || P.intro || "";
  $("#proof").innerHTML = ['<li><b>' + projects.reduce(function (n, p) { return n + Math.max(1, (p.variants || []).length); }, 0) + '</b> ads made</li>'].concat((H.proof || []).map(function (t) { return "<li>" + (t && t.b ? "<b>" + esc(t.b) + "</b> " + esc(t.t) : esc(t)) + "</li>"; })).join("");
  var words = H.words && H.words.length ? H.words : ["stop."];
  var wordEl = $("#ht-word"), roll = wordEl.parentNode, wi = 0;
  wordEl.textContent = words[0];
  roll.setAttribute("aria-label", words.join(" "));
  function sizeRoll() {
    // reserve the widest word so the headline never jumps
    var probe = document.createElement("span"); probe.className = "ht-word"; probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
    roll.appendChild(probe);
    var w = 0; words.forEach(function (t) { probe.textContent = t; w = Math.max(w, probe.getBoundingClientRect().width); });
    roll.removeChild(probe);
    roll.style.width = Math.ceil(w + 4) + "px";
  }
  sizeRoll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeRoll);
  window.addEventListener("resize", sizeRoll);
  if (!reduce && words.length > 1) {
    setInterval(function () {
      if (document.hidden) return;
      wordEl.classList.add("out");
      setTimeout(function () {
        wi = (wi + 1) % words.length;
        wordEl.textContent = words[wi];
        wordEl.classList.remove("out"); wordEl.classList.add("in");
        void wordEl.offsetWidth; wordEl.classList.remove("in");
      }, 380);
    }, 2400);
  }

  // video wall: a tilted grid of real hooks playing behind the headline
  var wall = $("#hw2-tilt"), hero = $("#hero"), heroCopy = $("#hero-copy");
  var wallList = projects.filter(function (p) { return p.preview && !isWide(p); });
  var insoles = wallList.filter(function (p) { return /^insoles/.test(p.id); }), others = wallList.filter(function (p) { return !/^insoles/.test(p.id); });
  var mixed = []; while (insoles.length || others.length) { if (others.length) mixed.push(others.shift()); if (insoles.length) mixed.push(insoles.shift()); if (others.length) mixed.push(others.shift()); }
  var wallCols = [];
  function buildWall() {
    var w = window.innerWidth, cols = w <= 600 ? 4 : w <= 1000 ? 5 : 7, rows = 4;
    if (wall._cols === cols) return; wall._cols = cols;
    wall.style.setProperty("--cols", cols);
    var html = "", k = 0;
    for (var c = 0; c < cols; c++) {
      html += '<div class="hw2-col">';
      for (var r = 0; r < rows; r++) {
        var p = mixed[k++ % mixed.length];
        html += '<button type="button" class="hw2-tile" data-open-project="' + esc(p.id) + '" data-src="' + esc(p.preview) + '" style="background-image:url(\'' + esc(p.thumbnail) + '\')" aria-label="Watch ' + esc(p.shortTitle || p.title) + '" tabindex="-1"><b>' + esc(p.shortTitle || p.title) + "</b></button>";
      }
      html += "</div>";
    }
    wall.innerHTML = html;
    wallCols = $$(".hw2-col", wall);
    var tiles = $$(".hw2-tile", wall);
    tiles.forEach(function (t, i) { setTimeout(function () { t.classList.add("on"); }, reduce ? 0 : 80 + i * 45); });
    if (reduce || saveData) return;
    // play every tile that is actually on screen, muted and looping
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var t = e.target, v = t._v;
        if (e.isIntersecting) {
          if (!v) { v = t._v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("muted", ""); v.preload = "auto"; v.src = t.getAttribute("data-src"); v.setAttribute("aria-hidden", "true"); t.insertBefore(v, t.firstChild); }
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else if (v) v.pause();
      });
    }, { threshold: 0.15 }) : null;
    if (io) tiles.forEach(function (t, i) { setTimeout(function () { io.observe(t); }, 300 + i * 60); });
  }
  buildWall();
  window.addEventListener("resize", function () { clearTimeout(buildWall._t); buildWall._t = setTimeout(buildWall, 200); });


  // showreel in the phone frame (muted loop; "Sound on" restarts it with sound)
  var SR = D.showreel || {}, srBox = $("#showreel");
  if (srBox && SR.src) {
    srBox.innerHTML =
      '<video muted loop playsinline preload="none" controlslist="nodownload" disablepictureinpicture disableremoteplayback' + (SR.poster ? ' poster="' + esc(SR.poster) + '"' : "") + ' src="' + esc(SR.src) + '" aria-hidden="true"></video>' +
      '<span class="phone-notch" aria-hidden="true"></span>' +
      '<p class="sr-label"><span class="rec" aria-hidden="true"></span>' + esc(SR.label || "Showreel") + '<span class="sr-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></p>' +
      '<div class="sr-controls"><button type="button" class="sr-sound" id="sr-sound" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M17 9l5 6M22 9l-5 6"/></svg><span>Sound on</span></button>' +
      '<button type="button" class="sr-toggle" id="sr-toggle" aria-label="Pause showreel"><span aria-hidden="true"></span></button></div>';
    var srv = $("video", srBox), srBtn = $("#sr-toggle"), srSound = $("#sr-sound"), userPaused = reduce, pageReady = document.readyState === "complete", srVisible = false;
    var srState = function () { var playing = !srv.paused; srBox.classList.toggle("is-paused", !playing); srBtn.setAttribute("aria-label", playing ? "Pause showreel" : "Play showreel"); };
    var srPlay = function () { var pr = srv.play(); if (pr && pr.catch) pr.catch(srState); };
    srv.addEventListener("play", srState); srv.addEventListener("pause", srState);
    srSound.addEventListener("click", function () {
      var on = srv.muted; srv.muted = !on;
      if (on) { srv.currentTime = 0; userPaused = false; srPlay(); }
      srSound.setAttribute("aria-pressed", String(on)); srBox.classList.toggle("has-sound", on);
      $("span", srSound).textContent = on ? "Sound off" : "Sound on";
    });
    srBtn.addEventListener("click", function () { if (srv.paused) { userPaused = false; srPlay(); } else { userPaused = true; srv.pause(); } });
    var srMaybe = function () { if (pageReady && srVisible && !userPaused) srPlay(); };
    if (!pageReady) window.addEventListener("load", function () { pageReady = true; srMaybe(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { srVisible = en[0].isIntersecting; if (srVisible) srMaybe(); else srv.pause(); }, { threshold: 0.25 }).observe(srBox);
    srState();
    var tcEl = $("#stage-tc");
    setInterval(function () {
      if (srv.paused) return;
      var t = srv.currentTime || 0, sec = Math.floor(t);
      tcEl.textContent = "00:00:" + pad(sec % 60) + ":" + pad(Math.floor((t - sec) * 24));
    }, 84);
  }

  // columns drift at different speeds as you scroll; the headline lifts away
  function heroFx() {
    if (reduce) return;
    var y = Math.min(window.scrollY, vh() * 1.2), k = y / vh();
    if (window.scrollY > vh() * 1.4) return;
    wallCols.forEach(function (c, i) { c.style.transform = "translate3d(0," + (-y * (i % 2 ? 0.32 : 0.14)).toFixed(1) + "px,0)"; });
  }
  scrollFns.push(heroFx);

  /* ================= SERVICES RIBBONS (speed follows your scroll) ================= */
  var services = D.services || [];
  var ribbonHTML = function (list) { var one = list.map(function (s) { return '<span class="rib-item">' + esc(s) + '</span><i class="rib-star" aria-hidden="true">✦</i>'; }).join(""); return '<div class="rib-group">' + one + '</div><div class="rib-group" aria-hidden="true">' + one + "</div>"; };
  var rib1 = $("#rib1"), rib2 = $("#rib2");
  rib1.innerHTML = ribbonHTML(services);
  rib2.innerHTML = ribbonHTML(services.slice().reverse());
  if (!reduce) {
    var off1 = 0, off2 = 0, lastY = window.scrollY, boost = 0, lastT = performance.now(), ribOn = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { ribOn = en[0].isIntersecting; if (ribOn) requestAnimationFrame(ribLoop); }, {}).observe($(".ribbons"));
    var ribLoop = function (t) {
      if (!ribOn) return;
      var dt = Math.min(64, t - lastT); lastT = t;
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      boost += (Math.abs(dy) * 0.6 - boost) * 0.08;
      var sp = (0.045 + Math.min(boost, 40) * 0.012) * dt;
      var w1 = rib1.firstChild.offsetWidth || 1, w2 = rib2.firstChild.offsetWidth || 1;
      off1 = (off1 + sp) % w1; off2 = (off2 + sp * 0.8) % w2;
      rib1.style.transform = "translate3d(" + (-off1).toFixed(1) + "px,0,0)";
      rib2.style.transform = "translate3d(" + (off2 - w2).toFixed(1) + "px,0,0)";
      requestAnimationFrame(ribLoop);
    };
    requestAnimationFrame(ribLoop);
  }

  /* ================= HOOK LAB: four hooks, one ad ================= */
  (function () {
    var sets = D.hookLab || [], box = $("#hl-phones"); if (!box || !sets.length) return;
    var setBox = $("#hl-sets"), note = $("#hl-note"), cur = 0, inView = false, live = -1, vids = [], bars = [];
    var snd = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M17 9l5 6M22 9l-5 6"/></svg>';
    setBox.innerHTML = sets.map(function (s, i) { return '<button type="button" class="hl-set" aria-pressed="' + (i === 0) + '" data-i="' + i + '">' + esc(s.name) + "</button>"; }).join("");
    function playAll() { if (!inView) return; vids.forEach(function (v) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }); }
    function restart() { vids.forEach(function (v) { try { v.currentTime = 0; } catch (e) {} }); playAll(); }
    function render() {
      var s = sets[cur], p = byId(s.project) || {}, vs = p.variants || [];
      note.textContent = s.note || "";
      live = -1;
      box.innerHTML = vs.slice(0, 4).map(function (v, i) {
        return '<button type="button" class="hl-phone" data-i="' + i + '" aria-label="Hook ' + "ABCD"[i] + ": " + esc(v.hook) + ', play with sound">' +
          '<span class="hl-screen"><video muted playsinline preload="metadata" poster="' + esc(v.thumbnail) + '" src="' + esc(v.src.replace(/\.mp4$/, "-hook.mp4")) + '"></video>' +
          '<span class="hl-bar"><i></i></span><span class="hl-tag">Hook ' + "ABCD"[i] + '</span><span class="hl-snd">' + snd + "</span></span>" +
          '<span class="hl-line">' + esc(v.hook) + "</span></button>";
      }).join("");
      vids = $$("video", box); bars = $$(".hl-bar i", box);
      if (vids[0]) vids[0].addEventListener("ended", restart);
      restart();
    }
    setBox.addEventListener("click", function (e) {
      var b = e.target.closest(".hl-set"); if (!b) return;
      cur = +b.getAttribute("data-i");
      $$(".hl-set", setBox).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      render();
    });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".hl-phone"); if (!b) return;
      var i = +b.getAttribute("data-i");
      live = live === i ? -1 : i;
      $$(".hl-phone", box).forEach(function (x, j) { x.classList.toggle("live", j === live); vids[j].muted = j !== live; });
      if (live >= 0) restart();
    });
    $("#hl-watch").addEventListener("click", function (e) { openProject(sets[cur].project, e.currentTarget); });
    (function tick() { if (inView && vids[0] && vids[0].duration) { var k = vids[0].currentTime / vids[0].duration; bars.forEach(function (b) { b.style.transform = "scaleX(" + k.toFixed(3) + ")"; }); } requestAnimationFrame(tick); })();
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
      inView = en[0].isIntersecting;
      if (inView) playAll(); else { vids.forEach(function (v) { v.pause(); v.muted = true; }); live = -1; $$(".hl-phone", box).forEach(function (x) { x.classList.remove("live"); }); }
    }, { threshold: 0.2 }).observe(box);
    else inView = true;
    render();
  })();

  /* ================= MEDIA HELPERS ================= */
  function cover(p, eager) {
    return '<img src="' + esc(p.thumbnail) + '" alt="" decoding="async" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ">";
  }
  function previewVideo(host, src) {
    var v = host._pv;
    if (!v) {
      v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true;
      v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("controlslist", "nodownload");
      v.className = "pv"; v.src = src; host.appendChild(v); host._pv = v;
      v.addEventListener("playing", function () { v.classList.add("on"); });
    }
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    return v;
  }
  function stopPreview(host) { if (host && host._pv) { host._pv.pause(); host._pv.classList.remove("on"); } }

  /* ================= HOOK WALL ================= */
  (function () {
    var hw = $("#hooks"), track = $("#hw-track"), vp = $("#hw-viewport");
    var list = (D.hookWall || []).map(function (h) { var p = byId(h.id); return p ? { h: h, p: p } : null; }).filter(Boolean);
    if (!hw || !list.length) return;
    hw.hidden = false;
    $("#hw-total").textContent = pad(list.length);
    track.innerHTML = list.map(function (o, i) {
      var p = o.p, h = o.h;
      return '<li class="hw-item' + (i === 0 ? " is-active" : "") + '"><button type="button" class="hw-card" data-open-project="' + esc(p.id) + '" aria-label="Watch ' + esc(p.shortTitle || p.title) + '">' +
        '<span class="hw-cover">' + cover(p, i < 2) + "</span>" +
        '<span class="hw-copy"><span class="hw-no">' + pad(i + 1) + "<i>Hook</i></span>" +
        '<span class="hw-hook">“' + esc(h.hook) + "”</span>" + (h.sub ? '<span class="hw-sub">' + esc(h.sub) + "</span>" : "") +
        '<span class="hw-meta">' + esc(p.shortTitle || p.title) + " · " + esc(p.duration || "") + "</span>" +
        '<span class="hw-watch">Watch the ad <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span></button></li>';
    }).join("");
    var items = $$(".hw-item", track), n = $("#hw-n"), bar = $("#hw-bar"), tc = $("#hw-tc"), bg = $(".hw-bg", hw);
    var pin = false, dist = 0, len = 0, start = 0, active = -1, inView = false, rt;
    var coarse = mm("(pointer: coarse)") || mm("(hover: none)");
    var swipe = function () { return reduce || coarse || !fine || window.innerWidth <= 900 || window.innerHeight < 600; };
    var dots = $("#hw-dots");
    dots.innerHTML = list.map(function () { return "<i></i>"; }).join("");
    var dotEls = $$("i", dots);
    function setActive(i) {
      if (i === active) return;
      if (active > -1) stopPreview($(".hw-cover", items[active]));
      items.forEach(function (it, k) { it.classList.toggle("is-active", k === i); });
      var first = active === -1;
      active = i; n.textContent = pad(i + 1);
      if (!first) document.dispatchEvent(new CustomEvent("hookchange", { detail: i }));
      dotEls.forEach(function (d, k) { d.classList.toggle("on", k === i); });
      $("#hw-prev").disabled = i === 0; $("#hw-next").disabled = i === items.length - 1;
      if (fine && !reduce && inView && list[i].p.preview) previewVideo($(".hw-cover", items[i]), list[i].p.preview);
    }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) {
      inView = en[0].isIntersecting;
      var host = active > -1 && $(".hw-cover", items[active]);
      if (inView && fine && !reduce && host && list[active].p.preview) previewVideo(host, list[active].p.preview); else if (host) stopPreview(host);
    }, { threshold: 0.25 }).observe(hw);
    function stickTop() { return $(".nav").offsetHeight; }
    function progressTo(p) {
      bar.style.transform = "scaleX(" + Math.max(0.02, p).toFixed(3) + ")";
      var f = Math.round((1 - p) * 72);
      tc.textContent = "00:00:" + pad(Math.floor(f / 24)) + ":" + pad(f % 24);
      hw.classList.toggle("is-zero", f === 0);
    }
    function layout() {
      pin = !swipe();
      hw.classList.toggle("is-pin", pin); hw.classList.toggle("is-swipe", !pin);
      track.style.transform = ""; if (bg) bg.style.transform = "";
      if (!pin) { hw.style.height = ""; hw.style.removeProperty("--hw-cover"); onSwipe(); return; }
      var top = stickTop();
      hw.style.setProperty("--hw-top", top + "px");
      // size the card to the room the strip actually has, so it is never cut off
      hw.style.setProperty("--hw-cover", Math.max(200, Math.min(620, vp.clientHeight - 24)) + "px");
      dist = Math.max(0, track.scrollWidth - vp.clientWidth);
      len = dist * 0.62;
      hw.style.height = (vh() - top + len) + "px";
      start = hw.getBoundingClientRect().top + window.scrollY - top;
      fx();
    }
    function fx() {
      if (!pin) return;
      var p = len ? Math.min(1, Math.max(0, (window.scrollY - start) / len)) : 0, x = -p * dist;
      track.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
      if (bg) bg.style.transform = "translate3d(" + (x * 0.35).toFixed(1) + "px,0,0)";
      progressTo(p);
      var mid = window.innerWidth * 0.42, best = 0, bd = 1e9;
      items.forEach(function (it, k) { var r = it.getBoundingClientRect(), c = r.left + Math.min(r.width, 420) / 2, d = Math.abs(c - mid); if (d < bd) { bd = d; best = k; } });
      setActive(best);
    }
    function onSwipe() {
      var max = vp.scrollWidth - vp.clientWidth, p = max > 0 ? vp.scrollLeft / max : 0;
      progressTo(p);
      // the card whose left edge is closest to where cards snap
      var edge = vp.getBoundingClientRect().left + parseFloat(getComputedStyle(track).paddingLeft || 0), best = 0, bd = 1e9;
      items.forEach(function (it, k) { var d = Math.abs(it.getBoundingClientRect().left - edge); if (d < bd) { bd = d; best = k; } });
      if (p > 0.995) best = items.length - 1;
      setActive(best);
    }
    function goTo(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      if (!pin) {
        var edge = parseFloat(getComputedStyle(track).paddingLeft || 0);
        vp.scrollTo({ left: items[i].offsetLeft - edge, behavior: reduce ? "auto" : "smooth" });
      } else {
        var target = Math.min(dist, Math.max(0, items[i].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || 0)));
        window.scrollTo({ top: start + (dist ? target / dist : 0) * len + 2, behavior: reduce ? "auto" : "smooth" });
      }
    }
    $("#hw-prev").addEventListener("click", function () { goTo(active - 1); });
    $("#hw-next").addEventListener("click", function () { goTo(active + 1); });
    // drag with a mouse when the strip is in swipe mode (touch screens swipe natively)
    var drag = null, moved = false;
    vp.addEventListener("pointerdown", function (e) {
      if (pin || e.pointerType !== "mouse") return;
      drag = { x: e.clientX, left: vp.scrollLeft }; moved = false; vp.classList.add("dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x; if (Math.abs(dx) > 4) moved = true;
      vp.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", function () { if (drag) { drag = null; vp.classList.remove("dragging"); } });
    vp.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    scrollFns.push(fx);
    vp.addEventListener("scroll", function () { if (!pin) requestAnimationFrame(onSwipe); }, { passive: true });
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 150); });
    window.addEventListener("load", layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    $$("img", track).forEach(function (im) { if (!im.complete) im.addEventListener("load", function () { clearTimeout(rt); rt = setTimeout(layout, 80); }); });
    layout();
  })();


  /* ================= RESULTS DASHBOARD ================= */
  (function () {
    var R = D.results, box = $("#dash"), sec = $("#results");
    if (!R || !box || !has(R.kpis)) { if (sec) sec.hidden = true; return; }
    $("#res-lead").textContent = R.lead || "";
    $("#res-source").textContent = R.source || "";
    var fmt = function (v, d) { return (+v).toFixed(d || 0); };
    /* Winning ads: shown above the dashboard */
    var W = R.winners, wb = $("#winners");
    if (W && wb && has(W.ads)) {
      var usd = function (v) { return "$" + (+v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
      wb.innerHTML = '<header class="w-head"><h3 class="w-title">' + esc(W.title) + '</h3><p class="sec-sub">' + esc(W.lead) + "</p></header>" +
        '<dl class="w-totals">' + (W.totals || []).map(function (t) { return "<div><dd>" + esc(t.b) + "</dd><dt>" + esc(t.t) + "</dt></div>"; }).join("") + "</dl>" +
        '<div class="w-ads">' + W.ads.map(function (x) {
          var sp = (x.spend / x.sales * 100).toFixed(1);
          return '<article class="w-ad' + (x.video ? " has-video" : "") + '">' +
            (x.video ? '<video class="w-video" controls playsinline preload="none" controlslist="nodownload" poster="' + esc(x.poster) + '" src="' + esc(x.video) + '" aria-label="' + esc(x.name) + '"></video>' : "") +
            '<div class="w-copy"><p class="w-tag">' + esc(x.tag) + '</p><p class="w-roas"><b>' + esc(x.roas) + "</b><span>ROAS</span></p>" +
            '<h4 class="w-hook">“' + esc(x.hook) + '”</h4><p class="w-name">' + esc(x.name) + "</p>" +
            '<div class="w-bars"><p><span>Ad spend</span><i style="--w:' + sp + '%"></i><b>' + usd(x.spend) + '</b></p><p class="ret"><span>Sales</span><i style="--w:100%"></i><b>' + usd(x.sales) + "</b></p></div>" +
            '<ul class="w-stats">' + x.stats.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
            '<p class="w-why">' + esc(x.why) + "</p></div></article>";
        }).join("") + "</div>" +
        (W.also ? '<p class="w-also"><b>' + esc(W.also.b) + "</b> " + esc(W.also.t) + "</p>" : "") +
        '<p class="res-source">' + esc(W.source) + "</p>" +
        '<h3 class="w-title w-next">Black Friday test for an 8-figure brand</h3>';
    }
    var num = function (v, d, u) { return '<span class="dv" data-v="' + v + '" data-d="' + (d || 0) + '">' + fmt(v, d) + '</span><span class="du">' + esc(u || "") + "</span>"; };

    var kpis = R.kpis.map(function (k, i) {
      var spark = "";
      if (has(k.spark)) {
        var mx = Math.max.apply(null, k.spark) || 1;
        spark = '<div class="d-spark" role="img" aria-label="' + esc(k.sparkNote || "") + '"><span class="d-bars">' + k.spark.map(function (v, j) {
          return '<i class="' + (v === mx ? "win" : "") + '" style="--h:' + Math.max(4, v / mx * 100).toFixed(1) + '%;--j:' + j + '"><b>H' + (j + 1) + "</b></i>";
        }).join("") + '</span><span class="d-cap">' + esc(k.sparkNote || "") + "</span></div>";
      }
      var v = +k.value, mini = "";
      if (k.viz === "dots") { var n = Math.round(100 / v), ds = ""; for (var q = 0; q < n; q++) ds += "<i" + (q === n - 1 ? ' class="hit"' : "") + ' style="--q:' + q + '"></i>'; mini = '<div class="d-mini d-dots15" aria-hidden="true">' + ds + "</div>"; }
      if (k.viz === "meter") mini = '<div class="d-mini d-meter" aria-hidden="true"><span><i style="--w:' + v + '%"></i></span><small><b>0</b><b>50%</b><b>100</b></small></div>';
      if (k.viz === "pair") mini = '<div class="d-mini d-pair" aria-hidden="true"><span><i style="--w:' + (100 / v).toFixed(1) + '%"></i><b>$1</b></span><span class="r"><i style="--w:100%"></i><b>$' + fmt(v, 2) + "</b></span></div>";
      return '<article class="d-kpi' + (k.big ? " big" : "") + '" style="--d:' + (i * 110) + 'ms">' +
        '<header><span class="d-lbl">' + esc(k.label) + "</span>" + (k.big ? '<span class="d-badge">▲ Top performer</span>' : "") + "</header>" +
        '<p class="d-num">' + num(k.value, k.decimals, k.unit) + "</p>" +
        '<p class="d-note">' + esc(k.note) + "</p>" + spark + mini +
        '<p class="d-ad">' + esc(k.ad) + "</p></article>";
    }).join("");

    var B = R.boards || [];
    var tabs = '<div class="d-tabs" role="tablist" aria-label="Rank hooks by">' + B.map(function (b, i) {
      return '<button type="button" role="tab" class="d-tab" aria-selected="' + (i === 0) + '" data-b="' + i + '">' + esc(b.name) + "</button>";
    }).join("") + '<span class="d-tab-ink" aria-hidden="true"></span></div>';

    var ticker = (R.ticker || []).map(function (t) { return "<span>" + esc(t) + '</span><i aria-hidden="true">✦</i>'; }).join("");

    box.innerHTML =
      '<div class="d-win">' +
        '<div class="d-bar"><span class="d-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="d-title">' + esc(R.window || "") + '</span><span class="d-live"><span class="rec" aria-hidden="true"></span>Real data</span></div>' +
        '<span class="d-scan" aria-hidden="true"></span>' +
        '<div class="d-body">' +
          '<div class="d-kpis">' + kpis + "</div>" +
          '<section class="d-panel d-board" style="--d:450ms" aria-label="Top hooks"><header><span class="d-lbl">Top hooks, ranked by</span>' + tabs + '</header><ol class="d-rows" id="d-rows" role="tabpanel"></ol></section>' +
          '<section class="d-panel d-money" style="--d:560ms" aria-label="Return on ad spend"><header><span class="d-lbl">Where $1 went</span></header>' +
            '<div class="d-coins" role="img" aria-label="$1 spent, $10.97 back">' +
              '<div class="d-col spend"><span class="d-stack" style="--h:9.1%"></span><b>$1</b><small>Spent</small></div>' +
              '<div class="d-col ret"><span class="d-stack" style="--h:100%"></span><b>$10.97</b><small>Back</small></div>' +
            "</div>" +
            '<p class="d-note">Best hook, Black Friday urgency ad.</p></section>' +
        "</div>" +
        '<div class="d-ticker" aria-hidden="true"><div class="d-track"><div>' + ticker + "</div><div>" + ticker + "</div></div></div>" +
      "</div>";

    var rows = $("#d-rows", box), cur = 0, armed = false;
    function renderBoard(i, animate) {
      var b = B[i]; if (!b) return; cur = i;
      rows.innerHTML = b.rows.map(function (r, k) {
        return '<li style="--k:' + k + '"><span class="d-rank">' + pad(k + 1) + '</span><span class="d-who"><b>' + esc(r.ad) + "</b><small>" + esc(r.hook) + '</small></span><span class="d-track2"><i style="--w:' + Math.min(100, r.v / b.max * 100).toFixed(1) + '%"></i></span><span class="d-val">' + fmt(r.v, b.decimals) + esc(b.unit) + "</span></li>";
      }).join("");
      rows.classList.remove("go");
      if (armed || reduce) { if (animate && !reduce) void rows.offsetWidth; rows.classList.add("go"); }
      $$(".d-tab", box).forEach(function (t, j) { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
      var act = $$(".d-tab", box)[i], ink = $(".d-tab-ink", box);
      if (act && ink) { ink.style.width = act.offsetWidth + "px"; ink.style.transform = "translateX(" + act.offsetLeft + "px)"; }
    }
    var auto = null; function stopAuto() { if (auto) { clearInterval(auto); auto = null; } }
    var tabBox = $(".d-tabs", box);
    tabBox.addEventListener("click", function (e) { var t = e.target.closest(".d-tab"); if (t) { stopAuto(); renderBoard(+t.getAttribute("data-b"), true); } });
    tabBox.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var n = (cur + (e.key === "ArrowRight" ? 1 : B.length - 1)) % B.length; stopAuto(); renderBoard(n, true); $$(".d-tab", box)[n].focus(); e.preventDefault();
    });
    window.addEventListener("resize", function () { clearTimeout(renderBoard._t); renderBoard._t = setTimeout(function () { renderBoard(cur, false); }, 150); });

    var nums = $$(".dv", box);
    function countUp() {
      var t0 = null, dur = 1700;
      (function step(t) {
        if (t0 === null) t0 = t; var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        nums.forEach(function (n) { n.textContent = fmt(+n.getAttribute("data-v") * e, +n.getAttribute("data-d")); });
        if (k < 1) requestAnimationFrame(step); else box.classList.add("done");
      })(performance.now());
    }
    if (reduce || !("IntersectionObserver" in window)) { armed = true; renderBoard(0, false); box.classList.add("in", "done"); return; }
    renderBoard(0, false);
    box.classList.add("pre");
    nums.forEach(function (n) { n.textContent = fmt(0, +n.getAttribute("data-d")); });
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect();
      var w = $(".d-win", box); if (w) w.style.setProperty("--scan", (w.offsetHeight + 40) + "px");
      box.classList.add("in"); setTimeout(countUp, 300);
      setTimeout(function () { armed = true; renderBoard(cur, true); }, 650);
      auto = setInterval(function () { renderBoard((cur + 1) % B.length, true); }, 5200);
    }, { threshold: 0.2 });
    io.observe(box);
    $(".d-board", box).addEventListener("pointerenter", stopAuto);
    if (mm("(hover: hover) and (pointer: fine)")) box.addEventListener("pointermove", function (e) {
      var c = e.target.closest && e.target.closest(".d-kpi, .d-panel"); if (!c) return;
      var r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  })();


  /* ================= FEATURED FILMS (one plays at a time) ================= */
  (function () {
    var box = $("#films-list"), F = (D.films || []).map(function (f) { var p = byId(f.id); return p ? { p: p, why: f.why } : null; }).filter(Boolean);
    if (!box || !F.length) { var fs = $("#films"); if (fs) fs.hidden = true; return; }
    var snd = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M17 9l5 6M22 9l-5 6"/></svg>';
    box.innerHTML = F.map(function (f, i) {
      var p = f.p;
      return '<article class="film is-paused' + (i % 2 ? " flip" : "") + '" data-i="' + i + '">' +
        '<div class="film-glow" aria-hidden="true" style="background-image:url(\'' + esc(p.thumbnail) + '\')"></div>' +
        '<div class="wrap film-inner">' +
          '<div class="film-stage"><video class="film-video" muted playsinline loop preload="none" poster="' + esc(p.thumbnail) + '" src="' + esc(p.video && p.video.src) + '" aria-label="' + esc(p.title) + '" controlslist="nodownload" disablepictureinpicture></video>' +
            '<span class="film-bar" aria-hidden="true"><i></i></span><span class="film-play" aria-hidden="true"><span></span></span>' +
            '<button type="button" class="film-sound" aria-pressed="false">' + snd + "<span>Sound on</span></button></div>" +
          '<div class="film-copy"><p class="film-idx" aria-hidden="true">' + pad(i + 1) + '</p><p class="film-n"><b>Film ' + pad(i + 1) + " / " + pad(F.length) + "</b> · " + esc(p.category) + " · " + esc(p.duration || "") + "</p>" +
            '<h3 class="film-title">' + esc(p.shortTitle || p.title) + "</h3>" +
            '<p class="film-hook">“' + esc(p.cardHook || p.hook || "") + "”</p>" +
            '<p class="film-why">' + esc(f.why) + "</p>" +
            (has(p.results) ? '<ul class="res-chips" aria-label="Meta Ads results">' + p.results.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" : "") +
            '<div class="film-hud" aria-hidden="true"><span class="film-eq"><i></i><i></i><i></i><i></i></span><span class="film-state">Paused</span><span class="film-tc">0:00</span><span class="film-track"><i></i></span><span class="film-len">' + esc(p.duration || "") + "</span></div>" +
            '<button type="button" class="btn btn-line" data-open-project="' + esc(p.id) + '"><span>How it was made</span></button></div>' +
        "</div></article>";
    }).join("");
    var films = $$(".film", box), vids = films.map(function (f) { return $("video", f); }), userStopped = films.map(function () { return reduce; });
    function state(i) { films[i].classList.toggle("is-paused", vids[i].paused); films[i].classList.toggle("has-sound", !vids[i].muted); var b = $(".film-sound", films[i]); b.setAttribute("aria-pressed", String(!vids[i].muted)); $("span", b).textContent = vids[i].muted ? "Sound on" : "Sound off"; $(".film-state", films[i]).textContent = vids[i].paused ? "Paused" : "Now playing"; }
    function clock(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + pad(s % 60); }
    function pauseAll(except) { vids.forEach(function (v, k) { if (k !== except && !v.paused) v.pause(); }); }
    function play(i) { pauseAll(i); var pr = vids[i].play(); if (pr && pr.catch) pr.catch(function () { state(i); }); }
    function quietOthers() { $$("audio").forEach(function (a) { if (!a.paused) a.pause(); }); var mb = $("#music-btn"); if (mb && mb.classList.contains("on")) mb.click(); }
    vids.forEach(function (v, i) {
      v.addEventListener("play", function () { state(i); }); v.addEventListener("pause", function () { state(i); });
      v.addEventListener("volumechange", function () { state(i); });
      v.addEventListener("timeupdate", function () {
        if (!v.duration) return;
        var s = "scaleX(" + (v.currentTime / v.duration).toFixed(3) + ")";
        $(".film-bar i", films[i]).style.transform = s; $(".film-track i", films[i]).style.transform = s;
        $(".film-tc", films[i]).textContent = clock(v.currentTime);
      });
      v.addEventListener("loadedmetadata", function () { if (v.duration) $(".film-len", films[i]).textContent = clock(v.duration); });
    });
    box.addEventListener("click", function (e) {
      var f = e.target.closest(".film"); if (!f) return;
      if (e.target.closest("[data-open-project]")) { pauseAll(-1); return; }
      var i = +f.getAttribute("data-i"), v = vids[i];
      if (e.target.closest(".film-sound")) {
        if (v.muted) { v.muted = false; v.currentTime = 0; quietOthers(); userStopped[i] = false; play(i); } else v.muted = true;
        return;
      }
      if (e.target.closest(".film-stage")) {
        if (v.paused) { userStopped[i] = false; if (v.muted) { v.muted = false; v.currentTime = 0; quietOthers(); } play(i); }
        else { userStopped[i] = true; v.pause(); }
      }
    });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          var i = films.indexOf(e.target.closest(".film"));
          if (e.intersectionRatio >= 0.55) { if (!userStopped[i]) play(i); }
          else if (!vids[i].paused) vids[i].pause();
        });
      }, { threshold: [0, 0.55] });
      films.forEach(function (f) { io.observe($(".film-stage", f)); });
    }
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".frame[data-id], [data-open-project]")) pauseAll(-1); }, true);
  })();

  /* ================= INSIDE ONE AD (beat-by-beat breakdown) ================= */
  (function () {
    var A = D.anatomy, list = $("#an-beats");
    if (!A || !list) return;
    var proj = byId(A.project), beats = A.beats || [];
    var toSec = function (t) { var m = String(t).split(":"); return (+m[0]) * 60 + (+m[1] || 0); };
    var total = proj && proj.duration ? toSec(proj.duration) : 60;
    $("#an-sub").textContent = "Here's how my " + (proj ? proj.duration + " " : "") + "ad for " + (A.brand || "a client") + " moves a viewer " + (A.promise || "from “wait, what?” to “book now”") + ", one beat at a time.";
    $("#an-len").textContent = proj ? proj.duration : "";
    $("#an-frames").innerHTML = beats.map(function (b, i) { return '<img src="' + esc(b.img) + '" alt="" loading="lazy" decoding="async" class="' + (i === 0 ? "on" : "") + '">'; }).join("");
    list.innerHTML = beats.map(function (b, i) {
      return '<li class="beat' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' +
        '<span class="beat-thumb" aria-hidden="true"><img src="' + esc(b.img) + '" alt="" loading="lazy" decoding="async"></span>' +
        '<div class="beat-copy"><p class="beat-t"><span>' + esc(b.t) + '</span><em>' + esc(b.why) + '</em></p><h3>' + esc(b.name) + "</h3><p>" + esc(b.text) + "</p></div></li>";
    }).join("");
    var frames = $$("#an-frames img"), items = $$(".beat", list), cur = -1;
    function show(i) {
      if (i === cur) return; cur = i;
      frames.forEach(function (f, k) { f.classList.toggle("on", k === i); });
      items.forEach(function (it, k) { it.classList.toggle("on", k === i); it.classList.toggle("past", k < i); });
      $("#an-tc").textContent = beats[i].t;
      $("#an-why").textContent = beats[i].why;
      $("#an-bar").style.transform = "scaleX(" + Math.max(0.02, toSec(beats[i].t) / total).toFixed(3) + ")";
    }
    show(0);
    scrollFns.push(function () {
      var line = vh() * 0.5, act = 0;
      items.forEach(function (it, k) { if (it.getBoundingClientRect().top < line) act = k; });
      show(act);
    });
    list.addEventListener("click", function (e) {
      var it = e.target.closest(".beat"); if (!it) return;
      it.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    });
    $("#an-watch").addEventListener("click", function (e) { if (proj) openProject(proj.id, e.currentTarget); });
  })();

  /* ================= WORK ================= */
  var cats = [];
  projects.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
  var activeCat = "All", showAll = false;
  var grid = $("#grid"), filters = $("#filters"), pill = $(".filter-pill");
  function renderFilters() {
    filters.innerHTML = ["All"].concat(cats).map(function (c) {
      var n = c === "All" ? projects.length : projects.filter(function (p) { return p.category === c; }).length;
      return '<button type="button" class="chip" aria-pressed="' + (c === activeCat) + '" data-cat="' + esc(c) + '">' + esc(c) + "<span>" + n + "</span></button>";
    }).join("");
    placePill();
  }
  function placePill() {
    var on = $('.chip[aria-pressed="true"]', filters);
    if (!on || window.innerWidth <= 600) { pill.classList.remove("on"); return; }
    pill.style.width = on.offsetWidth + "px"; pill.style.height = on.offsetHeight + "px";
    pill.style.transform = "translate(" + on.offsetLeft + "px," + on.offsetTop + "px)";
    pill.classList.add("on");
  }
  function limit() {
    var cols = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 2;
    var n = cols * (cols <= 2 ? 4 : 2);
    return n % 2 ? n + 1 : n;
  }
  function cardHTML(p, n, total) {
    var wide = isWide(p);
    return '<article class="card' + (wide ? " wide" : "") + '">' +
      '<button type="button" class="frame" data-id="' + esc(p.id) + '"' + (p.preview ? ' data-preview="' + esc(p.preview) + '"' : "") + ' style="--ar:' + (p.aspect || "9:16").replace(":", "/") + '" aria-label="Watch ' + esc(p.title) + '">' +
        '<span class="frame-media">' + (wide ? '<img class="wbg" src="' + esc(p.thumbnail) + '" alt="" loading="lazy" decoding="async">' : "") + cover(p, n < 4) + '<span class="glare" aria-hidden="true"></span><span class="play" aria-hidden="true"></span></span></button>' +
      '<div class="card-body"><p class="card-meta"><span class="card-no">' + pad(n + 1) + "<i>/" + pad(total) + "</i></span><span>" + esc(p.category) + "</span></p>" +
        "<h3>" + esc(p.shortTitle || p.title) + "</h3>" + (p.cardHook ? '<p class="card-hook">“' + esc(p.cardHook) + "”</p>" : "") + "</div></article>";
  }
  function renderGrid() {
    var list = projects.filter(function (p) { return activeCat === "All" || p.category === activeCat; });
    var lim = showAll ? list.length : limit();
    if (list.length - lim <= 1) lim = list.length;
    grid.innerHTML = list.slice(0, lim).map(function (p, i) { return cardHTML(p, i, list.length); }).join("");
    var more = $("#grid-more"), btn = $("#grid-more-btn");
    more.hidden = limit() >= list.length - 1;
    btn.innerHTML = showAll ? "<span>Show less</span>" : "<span>Show all " + list.length + " videos</span>";
    btn.classList.toggle("is-less", showAll);
    bindPreviews(grid);
    var cnt = $("#work-count");
    if (cnt) cnt.textContent = "Panel 06 / 12 · The proof · " + list.length + (list.length === 1 ? " ad" : " ads") + (activeCat === "All" ? "" : " · " + activeCat);
  }
  filters.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    activeCat = b.getAttribute("data-cat"); showAll = false;
    renderFilters(); renderGrid();
    var nb = $('.chip[data-cat="' + CSS.escape(activeCat) + '"]'); if (nb) nb.focus();
  });
  $("#grid-more-btn").addEventListener("click", function () {
    var before = grid.children.length; showAll = !showAll; renderGrid();
    if (showAll) { var f = grid.children[before] && $(".frame", grid.children[before]); if (f) f.focus({ preventScroll: true }); }
    else $("#grid-more-btn").scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  });
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(placePill, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePill);

  // previews: hover on desktop, the card in the middle of the screen on phones
  var centreIO = false && (!reduce && !fine && !saveData && "IntersectionObserver" in window) ? new IntersectionObserver(function (en) {
    en.forEach(function (e) { var host = $(".frame-media", e.target); if (e.isIntersecting) previewVideo(host, e.target.getAttribute("data-preview")); else stopPreview(host); });
  }, { rootMargin: "-42% 0px -42% 0px" }) : null;
  function bindPreviews(root) {
    if (reduce) return;
    $$(".frame[data-preview]", root).forEach(function (f) {
      var host = $(".frame-media", f);
      if (fine) {
        f.addEventListener("mouseenter", function () { previewVideo(host, f.getAttribute("data-preview")); });
        f.addEventListener("mouseleave", function () { stopPreview(host); });
      } else if (centreIO) centreIO.observe(f);
    });
  }
  renderFilters(); renderGrid();

  // 3D tilt + glare (mouse)
  if (fine && !reduce) {
    var tf = null, traf = 0, tev = null;
    document.addEventListener("pointermove", function (e) {
      var f = e.target.closest && e.target.closest(".grid .frame, .skill-thumb");
      if (f !== tf) { if (tf) { tf.classList.remove("tilting"); tf.style.removeProperty("--rx"); tf.style.removeProperty("--ry"); } tf = f; if (f) f.classList.add("tilting"); }
      if (!tf) return; tev = e;
      if (!traf) traf = requestAnimationFrame(function () {
        traf = 0; if (!tf || !tev) return;
        var r = tf.getBoundingClientRect(), x = (tev.clientX - r.left) / r.width, y = (tev.clientY - r.top) / r.height;
        tf.style.setProperty("--ry", ((x - .5) * 12).toFixed(2) + "deg"); tf.style.setProperty("--rx", ((.5 - y) * 9).toFixed(2) + "deg");
        tf.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); tf.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      });
    }, { passive: true });
  }

  /* ================= PROJECT DIALOG ================= */
  var modal = $("#modal"), lastFocus = null;
  var labels = { results: "Results (Meta Ads, best variation)", audience: "Audience", objective: "Objective", concept: "Creative concept", hook: "Hook", production: "Production", tools: "AI tools used", editing: "Editing, captions & sound", deliverables: "Deliverables" };
  function openProject(id, trigger) {
    var p = byId(id); if (!p) return;
    lastFocus = trigger || document.activeElement;
    $("#modal-cat").textContent = p.category || "";
    $("#modal-title").textContent = p.title;
    $("#modal-summary").textContent = p.summary || "";
    var media = $("#modal-media");
    media.className = "modal-media" + (isWide(p) ? " wide" : "");
    media.innerHTML = '<div class="player" style="--ar:' + (p.aspect || "9:16").replace(":", "/") + '"><video controls autoplay playsinline preload="auto" poster="' + esc(p.thumbnail) + '" controlslist="nodownload noplaybackrate noremoteplayback" disablepictureinpicture disableremoteplayback src="' + esc(p.video && p.video.src) + '"></video></div>';
    var vs = p.variants || [];
    if (vs.length > 1) {
      media.insertAdjacentHTML("beforeend", '<div class="variants" role="group" aria-label="Hook variations"><p class="label">' + vs.length + " hook variations</p>" +
        vs.map(function (v, i) { return '<button type="button" class="var-btn" aria-pressed="' + (i === 0) + '" data-v="' + i + '"><img src="' + esc(v.thumbnail) + '" alt="" loading="lazy"><span>' + esc(v.label) + "</span></button>"; }).join("") + "</div>");
      $(".variants", media).addEventListener("click", function (e) {
        var b = e.target.closest(".var-btn"); if (!b) return;
        var v = vs[+b.getAttribute("data-v")], vid = $("video", media);
        $$(".var-btn", media).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        vid.poster = v.thumbnail; vid.src = v.src; vid.play && vid.play().catch(function () {});
        var hk = $('#modal-details [data-k="hook"]'); if (hk && v.hook) hk.textContent = v.hook;
      });
    }
    $("#modal-details").innerHTML = Object.keys(labels).map(function (k) {
      var v = p[k]; if (k === "hook" && vs.length && vs[0].hook) v = vs[0].hook; if (!has(v)) return "";
      return "<div><dt>" + labels[k] + '</dt><dd data-k="' + k + '">' + (Array.isArray(v) ? '<span class="tags">' + v.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</span>" : esc(v)) + "</dd></div>";
    }).join("");
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    document.documentElement.classList.add("modal-open");
    $("#modal-close").focus();
  }
  function closeProject() { $("#modal-media").innerHTML = ""; if (modal.open) { if (modal.close) modal.close(); else modal.removeAttribute("open"); } }
  modal.addEventListener("close", function () { $("#modal-media").innerHTML = ""; document.documentElement.classList.remove("modal-open"); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); });
  $("#modal-close").addEventListener("click", closeProject);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeProject(); });
  document.addEventListener("click", function (e) {
    var f = e.target.closest && e.target.closest(".frame[data-id], [data-open-project]");
    if (f) { e.preventDefault(); openProject(f.getAttribute("data-id") || f.getAttribute("data-open-project"), f); }
  });
  // no right-click / long-press "Save video"
  document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest("video, .frame, .phone, .player, .hw-cover, .skill-thumb")) e.preventDefault(); });

  /* ================= SKILLS ================= */
  var deck = $("#skill-deck"), skills = D.skills || [];
  deck.innerHTML = skills.map(function (s, i) {
    var ps = (s.projects || []).map(byId).filter(Boolean), bgP = ps[0];
    return '<article class="skill' + (i === 0 ? " open" : "") + '" style="--i:' + i + '">' +
      '<button type="button" class="skill-head" aria-expanded="' + (i === 0) + '" aria-controls="skill-' + i + '">' +
        '<span class="skill-n">' + pad(i + 1) + '</span><span class="skill-name">' + esc(s.name) + '</span><span class="skill-tag">' + esc(s.tag || "") + '</span><span class="skill-plus" aria-hidden="true"></span></button>' +
      '<div class="skill-body" id="skill-' + i + '">' +
        (bgP ? '<span class="skill-bg" aria-hidden="true">' + cover(bgP) + "</span>" : '<span class="skill-bg glyph" aria-hidden="true">' + esc((s.name || "").split(" ")[0]) + "</span>") +
        '<div class="skill-inner"><p class="skill-text">' + esc(s.text) + "</p>" +
          (ps.length ? '<div class="skill-thumbs">' + ps.map(function (p) { return '<button type="button" class="skill-thumb" data-open-project="' + esc(p.id) + '" aria-label="Watch ' + esc(p.shortTitle || p.title) + '">' + cover(p) + "<span>" + esc(p.shortTitle || p.title) + "</span></button>"; }).join("") + "</div>" : "") +
          (s.cta ? '<a class="btn btn-line" href="' + esc(s.cta) + '"><span>Try the storyboard builder</span></a>' : "") +
        "</div></div></article>";
  }).join("");
  function openSkill(el) {
    $$(".skill", deck).forEach(function (s) { var on = s === el; s.classList.toggle("open", on); $(".skill-head", s).setAttribute("aria-expanded", String(on)); });
  }
  deck.addEventListener("click", function (e) {
    var h = e.target.closest(".skill-head"); if (!h) return;
    var el = h.parentNode;
    // tapping or clicking an open panel closes it (desktop and mobile)
    if (el.classList.contains("open")) { openSkill(null); return; }
    openSkill(el);
  });


  /* ================= TOOLKIT PIPELINE (interactive) ================= */
  (function () {
    var stages = D.pipeline || [], tk = $("#tk"); if (!tk || !stages.length) return;
    var toolsBy = {}; (D.tools || []).forEach(function (t) { toolsBy[t.name] = t; });
    var mono = function (n) { var w = n.split(" "); return (w.length > 1 ? w[0][0] + w[1][0] : n.slice(0, 2)).replace(/^(.)(.)$/, function (m, a, b) { return a.toUpperCase() + b.toLowerCase(); }); };
    var list = $("#tk-stages"), body = $("#tk-body"), cur = -1, timer = null, auto = !reduce, inView = false, DUR = 5200;
    list.innerHTML = stages.map(function (st, i) {
      return '<li role="presentation"><button type="button" role="tab" class="tk-stage" id="tk-tab-' + i + '" aria-selected="false" data-i="' + i + '">' +
        '<span class="tk-n">' + pad(i + 1) + '</span><span class="tk-name">' + esc(st.stage) + '</span><span class="tk-mini">' + st.tools.map(esc).join(" + ") + '</span><span class="tk-prog" aria-hidden="true"><i></i></span></button></li>';
    }).join("");
    $("#tk-all").innerHTML = (D.tools || []).map(function (t) { return '<li data-tool="' + esc(t.name) + '"><span class="tk-glyph">' + esc(mono(t.name)) + "</span><b>" + esc(t.name) + "</b><span>" + esc(t.use || "") + "</span></li>"; }).join("");
    function show(i, fromUser) {
      if (i === cur) return; cur = i;
      var st = stages[i];
      $$(".tk-stage", list).forEach(function (b, k) { b.classList.toggle("on", k === i); b.classList.toggle("done", k < i); b.setAttribute("aria-selected", String(k === i)); });
      $$("#tk-all li").forEach(function (li) { li.classList.toggle("on", st.tools.indexOf(li.getAttribute("data-tool")) > -1); });
      $("#tk-file").textContent = "pipeline / " + pad(i + 1) + " · " + st.stage.toLowerCase();
      body.innerHTML =
        '<div class="tk-flow">' +
          '<div class="tk-col tk-in"><p class="tk-lbl">In</p><p class="tk-chip">' + esc(st.input) + "</p></div>" +
          '<div class="tk-wire" aria-hidden="true"><i></i></div>' +
          '<div class="tk-col tk-tools"><p class="tk-lbl">Tools</p>' + st.tools.map(function (n, k) {
            var t = toolsBy[n] || { name: n };
            return '<div class="tk-tool" style="--k:' + k + '"><span class="tk-glyph">' + esc(mono(n)) + "</span><span><b>" + esc(n) + "</b><em>" + esc(t.use || "") + "</em></span></div>";
          }).join("") + "</div>" +
          '<div class="tk-wire" aria-hidden="true"><i></i></div>' +
          '<div class="tk-col tk-out"><p class="tk-lbl">Out</p>' + st.output.map(function (o, k) { return '<p class="tk-chip out" style="--k:' + k + '"><svg class="ico" viewBox="0 0 256 256" aria-hidden="true"><path d="M40 144l56 56L224 72"/></svg>' + esc(o) + "</p>"; }).join("") + "</div>" +
        "</div>" +
        '<p class="tk-does">' + esc(st.does) + "</p>";
      tk.classList.remove("tk-run"); void tk.offsetWidth; tk.classList.add("tk-run");
      var status = $("#tk-status"); status.textContent = "rendering…"; clearTimeout(show._s);
      show._s = setTimeout(function () { status.innerHTML = 'done <svg class="ico" viewBox="0 0 256 256" aria-hidden="true"><path d="M40 144l56 56L224 72"/></svg>'; }, reduce ? 0 : 1500);
      if (fromUser) { auto = false; tk.classList.add("manual"); }
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      if (!auto || !inView) { tk.classList.remove("auto"); return; }
      tk.classList.add("auto");
      timer = setTimeout(function () { show((cur + 1) % stages.length); }, DUR);
    }
    list.addEventListener("click", function (e) { var b = e.target.closest(".tk-stage"); if (b) show(+b.getAttribute("data-i"), true); });
    list.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault(); var n = (cur + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : stages.length - 1)) % stages.length;
      show(n, true); $("#tk-tab-" + n).focus();
    });
    tk.addEventListener("mouseenter", function () { if (auto) { clearTimeout(timer); tk.classList.add("hold"); } });
    tk.addEventListener("mouseleave", function () { tk.classList.remove("hold"); schedule(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { inView = en[0].isIntersecting; schedule(); }, { threshold: 0.35 }).observe(tk);
    show(0);
  })();

  /* ================= PROCESS ================= */
  var steps = $("#process-steps");
  steps.innerHTML = (D.clientProcess || D.workflow || []).map(function (w, i) { return '<li class="step" data-n="' + pad(i + 1) + '"><span class="step-n">' + pad(i + 1) + "</span><h3>" + esc(w.step) + "</h3><p>" + esc(w.text) + "</p></li>"; }).join("");
  var stepEls = $$(".step", steps), pNum = $("#process-num"), pLine = $("#process-line");
  scrollFns.push(function () {
    var r = steps.getBoundingClientRect(), mid = vh() * 0.55, cur = 0;
    stepEls.forEach(function (s, i) { var b = s.getBoundingClientRect(); var on = b.top < mid; s.classList.toggle("lit", on); if (on) cur = i; });
    pNum.textContent = pad(cur + 1);
    var p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
    pLine.style.transform = "scaleY(" + p.toFixed(3) + ")";
  });

  /* ================= ABOUT ================= */
  if (D.photo && D.photo.src) { var ai = $("#about-img"); ai.src = D.photo.src; ai.alt = D.photo.alt || ""; }
  $("#fact-loc").textContent = P.location || ""; $("#fact-avail").textContent = P.availability || "";
  var story = $("#about-story");
  story.innerHTML = (D.aboutStory || D.about || []).map(function (t) {
    return "<p>" + esc(t).split(" ").map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ") + "</p>";
  }).join("");
  var wordsEls = $$(".w", story), lit = -1;
  function aboutFx() {
    if (reduce) return;
    var r = story.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (vh() * 0.85 - r.top) / (r.height + vh() * 0.35)));
    var upto = Math.min(wordsEls.length - 1, Math.floor(p * wordsEls.length * 1.08) - 1);
    if (upto === lit) return;
    for (var i = Math.min(upto, lit) + 1; i <= Math.max(upto, lit); i++) if (wordsEls[i]) wordsEls[i].classList.toggle("lit", i <= upto);
    lit = upto;
  }
  if (reduce) wordsEls.forEach(function (w) { w.classList.add("lit"); });
  scrollFns.push(aboutFx);

  /* ================= EXPERIENCE ================= */
  var career = (D.career || []).slice();
  $("#timeline").innerHTML = career.map(function (r) {
    var creative = r.kind === "Creative";
    var body = (has(r.points) ? "<ul>" + r.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
      (has(r.skills) ? '<p class="tl-skills">' + r.skills.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</p>" : "");
    var head = '<span class="tl-date">' + esc(r.dates) + '</span><span class="tl-title">' + esc(r.title) + '</span><span class="tl-org">' + esc(r.org) + (r.kind === "Education" ? " · Education" : "") + "</span>";
    return '<li class="tl-item' + (creative ? " creative" : "") + '"><span class="tl-dot" aria-hidden="true"></span>' +
      (body ? "<details" + (creative ? " open" : "") + "><summary>" + head + '<span class="tl-more" aria-hidden="true"></span></summary><div class="tl-body">' + body + "</div></details>" : '<div class="tl-static">' + head + "</div>") + "</li>";
  }).join("");
  $("#certs").innerHTML = (D.certifications || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
  var tl = $("#tl"), tlFill = $("#tl-fill"), tlItems = $$(".tl-item", tl);
  scrollFns.push(function () {
    var r = tl.getBoundingClientRect(), line = vh() * 0.6;
    var p = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)));
    tlFill.style.transform = "scaleY(" + (reduce ? 1 : p).toFixed(3) + ")";
    tlItems.forEach(function (li) { li.classList.toggle("lit", reduce || $(".tl-dot", li).getBoundingClientRect().top < line); });
  });
  if (window.ResizeObserver) new ResizeObserver(onScroll).observe(tl);

  /* ================= CONTACT ================= */
  var C = D.contact || {};
  $("#email-btn").href = "mailto:" + C.email;
  $("#email-text").textContent = C.email || "";
  $("#phone-text").textContent = C.phone || "";
  (C.messaging || []).forEach(function (m) { if (/whatsapp/i.test(m.label)) $("#wa-btn").href = m.url; if (/telegram/i.test(m.label)) $("#tg-btn").href = m.url; });
  if (C.links && C.links[0]) $("#drive-link").href = C.links[0].url;
  $$(".copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var what = b.getAttribute("data-copy"), text = what === "email" ? C.email : C.phone, st = $("#copy-status");
      var done = function () { b.textContent = "Copied"; st.textContent = (what === "email" ? "Email" : "Number") + " copied."; setTimeout(function () { b.textContent = "Copy"; }, 1600); };
      try { navigator.clipboard.writeText(text).then(done, function () { st.textContent = text; }); } catch (e) { st.textContent = text; }
    });
  });

  /* ================= GIANT NAME (videos inside the letters) ================= */
  var mega = $("#mega"), megaText = mega && $(".mega-text", mega);
  if (mega) {
    var layer = document.createElement("span"); layer.className = "mega-img"; mega.insertBefore(layer, megaText);
    var fit = function () {
      megaText.style.fontSize = "";
      var w = mega.clientWidth, cur = parseFloat(getComputedStyle(megaText).fontSize), tw = 0;
      var rg = document.createRange(); rg.selectNodeContents(megaText);
      var lines = {};   // add up the pieces of text that sit on the same line
      Array.prototype.forEach.call(rg.getClientRects(), function (r) { var k = Math.round(r.top / 8); lines[k] = (lines[k] || 0) + r.width; });
      Object.keys(lines).forEach(function (k) { tw = Math.max(tw, lines[k]); });
      if (!tw) tw = megaText.scrollWidth;
      if (w && tw) megaText.style.fontSize = Math.floor(cur * (w / tw) * 0.96) + "px";
      mega.style.setProperty("--tile", Math.round(4242 * (mega.clientHeight / 360)) + "px");
    };
    fit(); window.addEventListener("load", fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener("resize", function () { clearTimeout(fit._t); fit._t = setTimeout(fit, 150); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) mega.classList.add("loaded", "running"); else mega.classList.remove("running"); }); }, { rootMargin: "300px 0px" }).observe(mega);
    else mega.classList.add("loaded", "running");
  }

  /* ================= REVEALS + DECODING LABELS ================= */
  if (!reduce && "IntersectionObserver" in window) {
    var rio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".display, .contact-title, .sec-sub, .skill, .tk-all li, .portrait, .contact-row .btn").forEach(function (el) { el.classList.add("rv"); rio.observe(el); });
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>";
    var scramble = function (el) {
      var fin = el.textContent, len = fin.length, t0 = performance.now(), dur = Math.min(900, 280 + len * 18);
      (function fr(now) {
        var k = Math.min(1, (now - t0) / dur), done = Math.floor(k * len), out = "";
        for (var i = 0; i < len; i++) { var ch = fin[i]; out += i < done || ch === " " || ch === "·" ? ch : glyphs[(Math.random() * glyphs.length) | 0]; }
        el.textContent = k < 1 ? out : fin; if (k < 1) requestAnimationFrame(fr);
      })(t0);
    };
    var sio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { sio.unobserve(e.target); scramble(e.target); } }); });
    $$("[data-scramble]").forEach(function (el) { if (el.id !== "work-count") sio.observe(el); });
  }

  /* ================= CURSOR + MAGNETIC BUTTONS (mouse) ================= */
  if (fine && !reduce) {
    var cur = document.createElement("div"); cur.className = "cursor"; cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<span class="cursor-ring"></span><span class="cursor-label">Play</span>';
    document.body.appendChild(cur);
    var tx = -99, ty = -99, cx = -99, cy = -99, run = false;
    var loop = function () { cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; cur.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)"; if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5) requestAnimationFrame(loop); else run = false; };
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY; cur.classList.add("on");
      var t = e.target, play = t.closest && t.closest(".frame[data-id], [data-open-project]"), link = !play && t.closest && t.closest("a, button, input, select, textarea, label, summary");
      cur.classList.toggle("is-play", !!play); cur.classList.toggle("is-link", !!link);
      if (!run) { run = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener("pointerleave", function () { cur.classList.remove("on"); });
    document.documentElement.classList.add("has-cursor");
    $$(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + (((e.clientX - r.left) / r.width - .5) * 14).toFixed(1) + "px," + (((e.clientY - r.top) / r.height - .5) * 10).toFixed(1) + "px)"; });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ================= SOUND (one opt-in switch: music + voice lines + reel ticks) =================
     Nothing ever plays until the visitor presses "Sound on". */
  (function () {
    var S = D.sound || {}, M = D.music || {}, btn = $("#music-btn");
    if (!btn) return;
    var lines = (S.voiceLines || []).filter(function (l) { return l.src && document.querySelector(l.at); });
    if (!M.src && !lines.length && !S.tick) return;
    btn.hidden = false;
    var on = false, ducked = false, speaking = false, fadeT = null, target = typeof M.volume === "number" ? M.volume : 0.35;
    var music = null;
    if (M.src) { music = new Audio(); music.preload = "none"; music.loop = true; music.src = M.src; music.addEventListener("error", function () { music = null; }); }
    function fadeTo(to, done) {
      if (!music) { if (done) done(); return; }
      clearInterval(fadeT);
      fadeT = setInterval(function () {
        var v = music.volume, step = to > v ? 0.03 : -0.04, nv = v + step;
        if ((step > 0 && nv >= to) || (step < 0 && nv <= to)) { music.volume = Math.max(0, Math.min(1, to)); clearInterval(fadeT); if (done) done(); }
        else music.volume = Math.max(0, Math.min(1, nv));
      }, 40);
    }
    function level() { return ducked ? 0 : speaking ? target * 0.3 : target; }
    function musicUpdate() {
      if (!music) return;
      if (on && !ducked) { if (music.paused) { music.volume = 0; var pr = music.play(); if (pr && pr.catch) pr.catch(function () {}); } fadeTo(level()); }
      else fadeTo(0, function () { music.pause(); });
    }
    // reel tick when a hook clicks into place
    var tick = S.tick ? new Audio(S.tick) : null; if (tick) { tick.preload = "auto"; tick.volume = 0.5; }
    document.addEventListener("hookchange", function () { if (on && !ducked && tick) { try { var t = tick.cloneNode(); t.volume = 0.45; t.play().catch(function () {}); } catch (e) {} } });
    // witty voice lines, once each, when a chapter comes into view
    var played = {}, voice = null;
    function say(l) {
      if (!on || ducked || played[l.at]) return;
      played[l.at] = true;
      if (voice) { voice.pause(); }
      voice = new Audio(l.src); voice.volume = 1;
      speaking = true; musicUpdate();
      voice.addEventListener("ended", function () { speaking = false; musicUpdate(); });
      voice.addEventListener("error", function () { speaking = false; musicUpdate(); });
      var pr = voice.play(); if (pr && pr.catch) pr.catch(function () { speaking = false; musicUpdate(); });
    }
    if (lines.length && "IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { var l = lines.filter(function (x) { return document.querySelector(x.at) === e.target; })[0]; if (l) say(l); } });
      }, { rootMargin: "-35% 0px -45% 0px" });   // fires when the chapter reaches the middle of the screen
      lines.forEach(function (l) { vio.observe(document.querySelector(l.at)); });
    }
    function set(v) {
      on = v; btn.classList.toggle("on", v); btn.setAttribute("aria-pressed", String(v));
      btn.setAttribute("aria-label", v ? "Turn sound off" : "Turn sound on");
      $(".music-title", btn).textContent = v ? "Sound off" : (S.label || "Sound on");
      if (!v && voice) { voice.pause(); speaking = false; }
      musicUpdate();
    }
    $(".music-title", btn).textContent = S.label || "Sound on";
    btn.addEventListener("click", function () { set(!on); });
    // step aside whenever a video with sound plays, then come back
    function duck(v) { ducked = v; if (v && voice) { voice.pause(); speaking = false; } musicUpdate(); }
    document.addEventListener("play", function (e) { if (e.target.tagName === "VIDEO" && !e.target.muted) duck(true); }, true);
    document.addEventListener("pause", function (e) { if (e.target.tagName === "VIDEO" && !e.target.muted) duck(false); }, true);
    document.addEventListener("volumechange", function (e) { if (e.target.tagName === "VIDEO") duck(!e.target.muted && !e.target.paused); }, true);
    modal.addEventListener("close", function () { if (ducked) duck(false); });
    document.addEventListener("visibilitychange", function () { if (!music || !on) return; if (document.hidden) music.pause(); else musicUpdate(); });
  })();

  onScroll();
})();
