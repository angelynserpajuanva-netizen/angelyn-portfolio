/* The billboard story at the top, and the cartoon guide that introduces each section.
   Text for both lives in STORY_LINES and GUIDE_LINES below. */
(function () {
  "use strict";
  var D = window.PORTFOLIO || {};
  var byId = {};
  (D.projects || []).forEach(function (p) { byId[p.id] = p; });
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var STORY_LINES = [
    "Hi, I'm Angelyn! I make AI video ads for e-commerce brands.",
    "This billboard is running three of my ads right now.",
    "My best one made a brand $10.97 for every $1 it spent.",
    "Come closer. I'll show you around."
  ];
  var GUIDE_LINES = {
    work: { pose: "point", text: "These are my ads. Hover to preview, click to watch with sound." },
    results: { pose: "cheer", text: "And here's what they did on Meta. Real numbers." },
    how: { pose: "board", text: "This is how we'd work together, from brief to final cut." },
    about: { pose: "wave", text: "A little about me." },
    contact: { pose: "invite", text: "Tell me about your product. I'll storyboard it for free!" }
  };

  /* ---------- Sky and city ---------- */
  var stars = $("stars");
  if (stars) {
    var h = "";
    for (var i = 0; i < 70; i++) {
      h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 55).toFixed(1) +
        "%;animation-delay:" + (Math.random() * 4).toFixed(1) + "s;opacity:" + (0.3 + Math.random() * 0.7).toFixed(2) + '"></i>';
    }
    stars.innerHTML = h;
  }
  function city(svg, seed, minH, maxH, winColor, bodyColor) {
    if (!svg) return;
    var W = 1600, H = 400, x = 0, out = "", r = seed;
    function rnd() { r = (r * 9301 + 49297) % 233280; return r / 233280; }
    while (x < W) {
      var w = 50 + rnd() * 110, bh = minH + rnd() * (maxH - minH), y = H - bh;
      out += '<rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + (w + 1).toFixed(0) + '" height="' + bh.toFixed(0) + '" fill="' + bodyColor + '"/>';
      for (var wy = y + 14; wy < H - 14; wy += 22) {
        for (var wx = x + 10; wx < x + w - 14; wx += 18) {
          if (rnd() < 0.28) out += '<rect x="' + wx.toFixed(0) + '" y="' + wy.toFixed(0) + '" width="8" height="11" fill="' + winColor + '"/>';
        }
      }
      x += w + 2 + rnd() * 6;
    }
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = out;
  }
  city($("city-back"), 7, 90, 300, "rgba(255,224,58,.35)", "#14157a");
  city($("city-front"), 31, 40, 170, "rgba(255,224,58,.8)", "#07082e");

  /* ---------- Billboard screens: three ads that rotate ---------- */
  var reel = (D.heroReel || []).filter(function (id) { return byId[id]; });
  var screens = $("bb-screens");
  var slots = [], next = 3;
  if (screens && reel.length) {
    for (var s = 0; s < 3; s++) {
      var p = byId[reel[s]];
      var el = document.createElement("button");
      el.type = "button"; el.className = "bb-screen"; el.dataset.id = p.id;
      el.setAttribute("aria-label", "Watch " + (p.shortTitle || p.title));
      el.innerHTML = '<video muted loop playsinline preload="none" poster="' + p.thumbnail + '"></video>';
      screens.appendChild(el);
      slots.push(el);
      var v = el.querySelector("video");
      if (!reduce) { v.src = p.preview; v.play().catch(function () {}); }
    }
    if (!reduce && reel.length > 3) {
      var turn = 0;
      setInterval(function () {
        if (document.hidden) return;
        var el = slots[turn % 3], p = byId[reel[next % reel.length]];
        next++; turn++;
        el.classList.add("flip");
        setTimeout(function () {
          var v = el.querySelector("video");
          el.dataset.id = p.id; el.setAttribute("aria-label", "Watch " + (p.shortTitle || p.title));
          v.poster = p.thumbnail; v.src = p.preview; v.play().catch(function () {});
          el.classList.remove("flip");
        }, 350);
      }, 3200);
    }
  }

  /* ---------- Speech bubbles ---------- */
  function say(bubble, text) {
    if (!bubble) return;
    var p = bubble.querySelector("p");
    if (p.textContent === text) return;
    bubble.classList.remove("pop");
    void bubble.offsetWidth;
    p.textContent = text;
    bubble.classList.add("pop");
  }
  var bb = $("bb-bubble");
  say(bb, STORY_LINES[0]);

  /* ---------- Scroll story: lines change, then the camera flies into the billboard ---------- */
  var gsap = window.gsap, ST = window.ScrollTrigger;
  var storyEl = $("story");
  if (gsap && ST && !reduce && storyEl) {
    gsap.registerPlugin(ST);
    var world = $("world"), stage = $("stage");
    var mid = function () { return slots[1] || screens; };
    function focus() {
      var wr = world.getBoundingClientRect(), r = mid().getBoundingClientRect();
      var cx = r.left - wr.left + r.width / 2, cy = r.top - wr.top + r.height / 2;
      return { cx: cx, cy: cy, dx: stage.clientWidth / 2 - (wr.left + cx), dy: stage.clientHeight / 2 - (wr.top + cy),
        k: Math.max(stage.clientHeight / r.height, stage.clientWidth / r.width) * 1.04 };
    }
    var f = focus();
    var tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: storyEl, start: "top top", end: "+=300%", pin: stage, scrub: 0.6,
        invalidateOnRefresh: true,
        onRefreshInit: function () { gsap.set(world, { clearProps: "transform" }); f = focus(); },
        onUpdate: function (self) {
          var q = self.progress;
          say(bb, STORY_LINES[q < 0.16 ? 0 : q < 0.36 ? 1 : q < 0.56 ? 2 : 3]);
          bb.classList.toggle("gone", q > 0.64);
          document.body.classList.toggle("story-done", q > 0.98);
        }
      }
    });
    tl.to("#scroll-cue", { opacity: 0, duration: 0.05 }, 0)
      .to("#story-copy", { opacity: 0, y: -30, duration: 0.12 }, 0.12)
      .to(".city-front", { yPercent: 18, duration: 0.6 }, 0)
      .to(".city-back", { yPercent: 8, duration: 0.6 }, 0)
      .to("#bb-avatar", { y: -8, rotation: -2, duration: 0.2, yoyo: true, repeat: 1 }, 0.2)
      .to(world, {
        scale: function () { return f.k; },
        x: function () { return f.dx; }, y: function () { return f.dy; },
        transformOrigin: function () { return f.cx + "px " + f.cy + "px"; },
        ease: "power2.in", duration: 0.32
      }, 0.66)
      .to(".city-front, .city-back, .sky", { opacity: 0, duration: 0.2 }, 0.78);
    window.addEventListener("load", function () { ST.refresh(); });
  }

  /* ---------- Guide: introduces each section ---------- */
  var guide = $("guide"), gimg = $("guide-img"), gb = $("guide-bubble");
  var hidden = false;
  try { hidden = sessionStorage.getItem("guide-hidden") === "1"; } catch (e) {}
  if (guide && !hidden && "IntersectionObserver" in window) {
    /* Poses that exist as images. Add a name here after adding avatar-<name>.webp to the site. */
    var HAVE = ["wave"];
    var poses = {};
    HAVE.forEach(function (k) { var im = new Image(); im.src = "avatar-" + k + ".webp"; poses[k] = im.src; });
    var current = "";
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var g = GUIDE_LINES[e.target.id]; if (!g || current === e.target.id) return;
        current = e.target.id;
        guide.hidden = false;
        requestAnimationFrame(function () { guide.classList.add("on"); });
        var file = poses[g.pose] || poses.wave;
        if (gimg.src !== file) gimg.src = file;
        gimg.className = "guide-img"; void gimg.offsetWidth; gimg.className = "guide-img move-" + g.pose;
        say(gb, g.text);
        gb.classList.remove("quiet");
        clearTimeout(window.__gq);
        window.__gq = setTimeout(function () { gb.classList.add("quiet"); }, 5000);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    Object.keys(GUIDE_LINES).forEach(function (id) { if ($(id)) io.observe($(id)); });
    var storyIo = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && es[0].intersectionRatio > 0.2) { guide.classList.remove("on"); current = ""; }
    }, { threshold: [0, 0.2] });
    if ($("story")) storyIo.observe($("story"));
    gimg.addEventListener("click", function () { gb.classList.toggle("quiet"); });
    $("guide-hide").addEventListener("click", function () {
      guide.classList.remove("on"); io.disconnect();
      setTimeout(function () { guide.hidden = true; }, 300);
      try { sessionStorage.setItem("guide-hidden", "1"); } catch (e) {}
    });
  }
})();
