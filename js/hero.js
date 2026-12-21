/* PHYCON-27 hero: charged-particle field with interference waves.
   Particles drift and link when close; the cursor acts as a charge that
   attracts them. Pauses off-screen; static frame for reduced motion. */
(function () {
  "use strict";
  var canvas = document.getElementById("hero-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, DPR = 1, parts = [], mouse = { x: -9999, y: -9999, on: false }, t = 0, running = true, raf = null;
  var COLORS = ["255,255,255", "214,226,245", "242,198,109", "255,255,255"];

  function resize() {
    var r = canvas.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = Math.round(Math.min(110, Math.max(38, W * H / 14000)));
    parts = [];
    for (var i = 0; i < n; i++) {
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8, c: COLORS[i % COLORS.length]
      });
    }
  }

  function waves() {
    // two interfering sinusoids near the bottom
    for (var k = 0; k < 3; k++) {
      ctx.beginPath();
      var amp = 18 + k * 8, base = H * (0.78 + k * 0.06);
      for (var x = 0; x <= W; x += 8) {
        var y = base + Math.sin(x * 0.006 + t * 0.6 + k) * amp + Math.sin(x * 0.011 - t * 0.9 + k * 2) * amp * 0.5;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(" + COLORS[k] + "," + (0.10 - k * 0.025) + ")";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    waves();
    var LINK = Math.min(140, W / 8), LINK2 = LINK * LINK;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (mouse.on) {
        var dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy;
        if (d2 < 40000 && d2 > 100) { var f = 0.012 / Math.sqrt(d2) * 60; p.vx += dx * f * 0.01; p.vy += dy * f * 0.01; }
      }
      p.vx *= 0.995; p.vy *= 0.995;
      var sp = Math.hypot(p.vx, p.vy);
      if (sp < 0.08) { p.vx += (Math.random() - 0.5) * 0.05; p.vy += (Math.random() - 0.5) * 0.05; }
      if (sp > 1.6) { p.vx *= 1.6 / sp; p.vy *= 1.6 / sp; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
    }
    ctx.lineWidth = 0.8;
    for (i = 0; i < parts.length; i++) {
      var a = parts[i];
      for (var j = i + 1; j < parts.length; j++) {
        var b = parts[j], ddx = a.x - b.x, ddy = a.y - b.y, dd = ddx * ddx + ddy * ddy;
        if (dd < LINK2) {
          ctx.strokeStyle = "rgba(" + a.c + "," + (0.22 * (1 - dd / LINK2)) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (mouse.on) {
        var mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
        if (md < 32000) {
          ctx.strokeStyle = "rgba(255,255,255," + (0.35 * (1 - md / 32000)) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }
    for (i = 0; i < parts.length; i++) {
      var q = parts[i];
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + q.c + ",0.9)"; ctx.fill();
      ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + q.c + ",0.08)"; ctx.fill();
    }
    t += 0.016;
  }

  function loop() { if (!running) { raf = null; return; } frame(); raf = requestAnimationFrame(loop); }
  function start() { if (reduced) return; running = true; if (!raf) raf = requestAnimationFrame(loop); }
  function stop() { running = false; }

  resize();
  frame();
  window.addEventListener("resize", function () { resize(); if (reduced) frame(); });
  var hero = canvas.parentElement;
  hero.addEventListener("pointermove", function (e) { var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; });
  hero.addEventListener("pointerleave", function () { mouse.on = false; });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }).observe(hero);
  } else start();
})();
