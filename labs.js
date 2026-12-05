/* ==========================================================================
   Vector Calculus Atlas — 6 Interactive HTML5 Canvas Laboratories
   Exposes window.VC_LABS
   ========================================================================== */
(function () {
  "use strict";

  const M = window.VC_MATH;

  /* ------------------------------------------------------------------------
     Theme-Aware Palette & HiDPI Canvas Helpers
     ------------------------------------------------------------------------ */
  function getPalette() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      isDark,
      bg: isDark ? "#121a24" : "#fdfbf6",
      grid: isDark ? "rgba(180, 204, 230, 0.085)" : "rgba(25, 52, 78, 0.075)",
      axis: isDark ? "rgba(205, 224, 245, 0.36)" : "rgba(24, 48, 72, 0.34)",
      text: isDark ? "#dbe7f5" : "#182838",
      muted: isDark ? "#8da3bc" : "#5e7083",
      cerulean: isDark ? "#4bb6ff" : "#1468a6",
      ceruleanSoft: isDark ? "rgba(75, 182, 255, 0.22)" : "rgba(20, 104, 166, 0.16)",
      warm: isDark ? "#fb7c4d" : "#cf491d",
      warmSoft: isDark ? "rgba(251, 124, 77, 0.24)" : "rgba(207, 73, 29, 0.16)",
      teal: isDark ? "#2cd3a8" : "#178168",
      tealSoft: isDark ? "rgba(44, 211, 168, 0.22)" : "rgba(23, 129, 104, 0.16)",
      ochre: isDark ? "#f2b84b" : "#b87411",
      ochreSoft: isDark ? "rgba(242, 184, 75, 0.22)" : "rgba(184, 116, 17, 0.16)",
      arrow: isDark ? "rgba(170, 206, 238, 0.52)" : "rgba(25, 68, 108, 0.42)",
      wire: isDark ? "rgba(180, 210, 240, 0.24)" : "rgba(24, 58, 92, 0.20)"
    };
  }

  function prepCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(10, Math.round(rect.width));
    const h = Math.max(10, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawArrow2D(ctx, x1, y1, x2, y2, color, width, headLen) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1.5) return;
    const hl = Math.min(headLen || 8, len * 0.48);
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 1.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(ang) * hl * 0.55, y2 - Math.sin(ang) * hl * 0.55);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.46), y2 - hl * Math.sin(ang - 0.46));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.46), y2 - hl * Math.sin(ang + 0.46));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGrid2D(ctx, w, h, range, pal) {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const pxPerUnit = Math.min(w, h) / (2 * range);

    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const maxI = Math.ceil(range * 1.6);
    for (let i = -maxI; i <= maxI; i++) {
      const x = cx + i * pxPerUnit;
      const y = cy - i * pxPerUnit;
      if (x >= 0 && x <= w) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      if (y >= 0 && y <= h) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = pal.muted;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText("x", w - 16, cy - 6);
    ctx.fillText("y", cx + 7, 14);
    ctx.restore();

    return {
      toScreen: (x, y) => [cx + x * pxPerUnit, cy - y * pxPerUnit],
      toWorld: (sx, sy) => [(sx - cx) / pxPerUnit, (cy - sy) / pxPerUnit],
      pxPerUnit
    };
  }

  function attachOrbitDrag(canvas, cam, onChange) {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      cam.yaw -= dx * 0.0085;
      cam.pitch = Math.max(-1.35, Math.min(1.35, cam.pitch + dy * 0.0085));
      onChange();
    });

    const end = () => {
      dragging = false;
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
  }

  function drawAxes3D(ctx, cam, w, h, scale, len, pal) {
    const o = M.project3D([0, 0, 0], cam, w, h, scale);
    const axes = [
      { pt: [len, 0, 0], label: "x", color: pal.axis },
      { pt: [0, len, 0], label: "y", color: pal.axis },
      { pt: [0, 0, len], label: "z", color: pal.axis }
    ];
    ctx.save();
    ctx.font = '600 12px "JetBrains Mono", monospace';
    axes.forEach((ax) => {
      const pNeg = M.project3D([-ax.pt[0] * 0.65, -ax.pt[1] * 0.65, -ax.pt[2] * 0.65], cam, w, h, scale);
      const pPos = M.project3D(ax.pt, cam, w, h, scale);
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pNeg.x, pNeg.y);
      ctx.lineTo(o.x, o.y);
      ctx.stroke();

      drawArrow2D(ctx, o.x, o.y, pPos.x, pPos.y, ax.color, 1.4, 7);
      ctx.fillStyle = pal.muted;
      ctx.fillText(ax.label, pPos.x + 6, pPos.y + 4);
    });
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     0. Hero Interactive Live Vector Field Stage
     ------------------------------------------------------------------------ */
  function initHeroStage(registerRedraw) {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;

    const readoutPos = document.getElementById("hero-readout-pos");
    const readoutDiv = document.getElementById("hero-readout-div");
    const readoutRot = document.getElementById("hero-readout-rot");
    const presetBtns = Array.from(document.querySelectorAll("[data-hero-preset]"));

    let preset = "dipole";
    let pole = [1.15, 0.25];
    let probe = [0.0, 0.65];
    let dragging = false;
    const range = 2.6;

    // Animated streamline particles
    const N = 150;
    const particles = [];
    function resetParticle(p) {
      p.x = (Math.random() * 2 - 1) * range * 1.45;
      p.y = (Math.random() * 2 - 1) * range * 1.05;
      p.life = 45 + Math.random() * 90;
      p.age = 0;
    }
    for (let i = 0; i < N; i++) {
      const p = {};
      resetParticle(p);
      p.age = Math.random() * p.life;
      particles.push(p);
    }

    function evalHeroField(x, y) {
      const px = pole[0];
      const py = pole[1];
      if (preset === "dipole") {
        // Positive source at +pole, negative sink at -pole
        const dx1 = x - px, dy1 = y - py;
        const r1 = Math.max(dx1 * dx1 + dy1 * dy1, 0.16);
        const dx2 = x + px, dy2 = y + py;
        const r2 = Math.max(dx2 * dx2 + dy2 * dy2, 0.16);
        return [dx1 / r1 - dx2 / r2, dy1 / r1 - dy2 / r2];
      }
      if (preset === "vortex") {
        const dx1 = x - px, dy1 = y - py;
        const r1 = Math.max(dx1 * dx1 + dy1 * dy1, 0.18);
        const dx2 = x + px, dy2 = y + py;
        const r2 = Math.max(dx2 * dx2 + dy2 * dy2, 0.18);
        return [-dy1 / r1 + dy2 / r2 + 0.35, dx1 / r1 - dx2 / r2];
      }
      if (preset === "saddle") {
        return [0.75 * (x - px * 0.4), -0.75 * (y - py * 0.4)];
      }
      // spiral
      const dx = x - px * 0.45;
      const dy = y - py * 0.45;
      return [0.45 * dx - 0.85 * dy, 0.85 * dx + 0.45 * dy];
    }

    function evalHeroDivRot(x, y) {
      const eps = 1e-3;
      const [Px1] = evalHeroField(x + eps, y);
      const [Px0] = evalHeroField(x - eps, y);
      const [, Qy1] = evalHeroField(x, y + eps);
      const [, Qy0] = evalHeroField(x, y - eps);
      const [Py1] = evalHeroField(x, y + eps);
      const [Py0] = evalHeroField(x, y - eps);
      const [, Qx1] = evalHeroField(x + eps, y);
      const [, Qx0] = evalHeroField(x - eps, y);
      const div = (Px1 - Px0) / (2 * eps) + (Qy1 - Qy0) / (2 * eps);
      const rot = (Qx1 - Qx0) / (2 * eps) - (Py1 - Py0) / (2 * eps);
      return { div, rot };
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        preset = btn.getAttribute("data-hero-preset");
        presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        pole = preset === "dipole" || preset === "vortex" ? [1.15, 0.25] : [0.2, 0.1];
      });
    });

    function pointerToWorld(e) {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const pxPerUnit = Math.min(rect.width, rect.height) / (2 * range);
      return [(sx - rect.width * 0.5) / pxPerUnit, (rect.height * 0.5 - sy) / pxPerUnit];
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      canvas.setPointerCapture(e.pointerId);
      const [wx, wy] = pointerToWorld(e);
      pole = [Math.max(-2.6, Math.min(2.6, wx)), Math.max(-1.9, Math.min(1.9, wy))];
      probe = [wx, wy];
    });
    canvas.addEventListener("pointermove", (e) => {
      const [wx, wy] = pointerToWorld(e);
      probe = [wx, wy];
      if (dragging) {
        pole = [Math.max(-2.6, Math.min(2.6, wx)), Math.max(-1.9, Math.min(1.9, wy))];
      }
    });
    const endDrag = () => {
      dragging = false;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    function drawFrame() {
      const info = prepCanvas(canvas);
      if (!info) return;
      const { ctx, w, h } = info;
      const pal = getPalette();

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const grid = drawGrid2D(ctx, w, h, range, pal);

      // Coarse vector field arrows
      const step = 0.52;
      const xLim = (w * 0.5) / grid.pxPerUnit;
      const yLim = (h * 0.5) / grid.pxPerUnit;
      for (let gx = -Math.floor(xLim / step) * step; gx <= xLim; gx += step) {
        for (let gy = -Math.floor(yLim / step) * step; gy <= yLim; gy += step) {
          const [vx, vy] = evalHeroField(gx, gy);
          const mag = Math.hypot(vx, vy);
          if (mag < 1e-4) continue;
          const clamped = Math.min(0.36, 0.14 + 0.18 * Math.tanh(mag * 0.7));
          const [sx, sy] = grid.toScreen(gx, gy);
          const [ex, ey] = grid.toScreen(gx + (vx / mag) * clamped, gy + (vy / mag) * clamped);
          drawArrow2D(ctx, sx, sy, ex, ey, pal.arrow, 1.15, 5);
        }
      }

      // Update & draw flowing streamline particles
      ctx.lineCap = "round";
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        const [vx, vy] = evalHeroField(p.x, p.y);
        const mag = Math.hypot(vx, vy);
        const speed = Math.min(2.4, mag);
        const dt = 0.022;
        const nx = p.x + (mag > 1e-4 ? (vx / mag) * (0.45 + 0.55 * speed) * dt : 0);
        const ny = p.y + (mag > 1e-4 ? (vy / mag) * (0.45 + 0.55 * speed) * dt : 0);

        const [sx0, sy0] = grid.toScreen(p.x, p.y);
        const [sx1, sy1] = grid.toScreen(nx, ny);
        const fade = Math.sin((p.age / p.life) * Math.PI);
        ctx.strokeStyle =
          preset === "vortex"
            ? pal.teal
            : preset === "dipole"
              ? pal.cerulean
              : preset === "spiral"
                ? pal.warm
                : pal.ochre;
        ctx.globalAlpha = Math.max(0.08, fade * 0.72);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(sx0, sy0);
        ctx.lineTo(sx1, sy1);
        ctx.stroke();

        p.x = nx;
        p.y = ny;
        p.age += 1;
        if (p.age >= p.life || Math.abs(p.x) > xLim + 0.5 || Math.abs(p.y) > yLim + 0.5) {
          resetParticle(p);
        }
      }
      ctx.globalAlpha = 1;

      // Draw interactive poles
      if (preset === "dipole" || preset === "vortex") {
        const [p1x, p1y] = grid.toScreen(pole[0], pole[1]);
        const [p2x, p2y] = grid.toScreen(-pole[0], -pole[1]);

        ctx.fillStyle = preset === "dipole" ? pal.warm : pal.teal;
        ctx.beginPath();
        ctx.arc(p1x, p1y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(preset === "dipole" ? "+" : "↺", p1x, p1y + 0.5);

        ctx.fillStyle = preset === "dipole" ? pal.cerulean : pal.warm;
        ctx.beginPath();
        ctx.arc(p2x, p2y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.fillText(preset === "dipole" ? "−" : "↻", p2x, p2y + 0.5);
        ctx.textAlign = "start";
        ctx.textBaseline = "alphabetic";
      }

      // Live readout at probe
      const dr = evalHeroDivRot(probe[0], probe[1]);
      if (readoutPos) {
        readoutPos.textContent = `(${probe[0].toFixed(2)}, ${probe[1].toFixed(2)})`;
      }
      if (readoutDiv) {
        readoutDiv.textContent = dr.div.toFixed(2);
      }
      if (readoutRot) {
        readoutRot.textContent = dr.rot.toFixed(2);
      }
    }

    let rafId = 0;
    function tick() {
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    }
    tick();
    registerRedraw(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }

  /* ------------------------------------------------------------------------
     1. Lab 1: 2D Vector Field & grad / div / rot Paddlewheel Probe
     ------------------------------------------------------------------------ */
  function initLabField2D(registerRedraw) {
    const canvas = document.getElementById("canvas-field2d");
    if (!canvas) return;

    const presetBtns = Array.from(document.querySelectorAll("[data-field2d-preset]"));
    const bgBtns = Array.from(document.querySelectorAll("[data-f2d-bg]"));
    const qSlider = document.getElementById("f2d-q");
    const wSlider = document.getElementById("f2d-w");
    const qValEl = document.getElementById("f2d-q-val");
    const wValEl = document.getElementById("f2d-w-val");
    const paramBox = document.getElementById("f2d-param-card");

    const posEl = document.getElementById("f2d-pos");
    const vecEl = document.getElementById("f2d-vec");
    const divEl = document.getElementById("f2d-div");
    const curlEl = document.getElementById("f2d-curl");
    const formulaEl = document.getElementById("f2d-formula");
    const noteEl = document.getElementById("f2d-note");

    let fieldKey = "gradient";
    let bgMode = "div";
    let params = { q: 0.7, w: 0.6 };
    let probe = [1.05, 0.75];
    let wheelAngle = 0;
    let dragging = false;
    const range = 3.0;

    function syncUI() {
      const f = M.FIELDS_2D[fieldKey];
      if (formulaEl) formulaEl.textContent = f.formulaText;
      if (noteEl) noteEl.textContent = f.note;
      if (paramBox) {
        const showParams = fieldKey === "source" || fieldKey === "mixed";
        paramBox.style.opacity = showParams ? "1" : "0.52";
      }
      if (qValEl) qValEl.textContent = params.q.toFixed(2);
      if (wValEl) wValEl.textContent = params.w.toFixed(2);
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        fieldKey = btn.getAttribute("data-field2d-preset");
        presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (fieldKey === "source") {
          params.q = 0.8;
          params.w = 0.0;
          if (qSlider) qSlider.value = "0.8";
          if (wSlider) wSlider.value = "0";
        } else if (fieldKey === "mixed") {
          params.q = 0.4;
          params.w = 0.6;
          if (qSlider) qSlider.value = "0.4";
          if (wSlider) wSlider.value = "0.6";
        }
        syncUI();
      });
    });

    bgBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        bgMode = btn.getAttribute("data-f2d-bg");
        bgBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    if (qSlider) {
      qSlider.addEventListener("input", () => {
        params.q = parseFloat(qSlider.value);
        if (fieldKey !== "source" && fieldKey !== "mixed") {
          fieldKey = "source";
          presetBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-field2d-preset") === "source"));
        }
        syncUI();
      });
    }
    if (wSlider) {
      wSlider.addEventListener("input", () => {
        params.w = parseFloat(wSlider.value);
        if (fieldKey !== "source" && fieldKey !== "mixed") {
          fieldKey = "source";
          presetBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-field2d-preset") === "source"));
        }
        syncUI();
      });
    }

    function pointerToWorld(e) {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const pxPerUnit = Math.min(rect.width, rect.height) / (2 * range);
      return [(sx - rect.width * 0.5) / pxPerUnit, (rect.height * 0.5 - sy) / pxPerUnit];
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      canvas.setPointerCapture(e.pointerId);
      const [wx, wy] = pointerToWorld(e);
      probe = [Math.max(-3.4, Math.min(3.4, wx)), Math.max(-2.7, Math.min(2.7, wy))];
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const [wx, wy] = pointerToWorld(e);
      probe = [Math.max(-3.4, Math.min(3.4, wx)), Math.max(-2.7, Math.min(2.7, wy))];
    });
    const end = () => {
      dragging = false;
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    function draw() {
      const panel = canvas.closest(".lab-panel");
      if (panel && panel.hidden) return;
      const info = prepCanvas(canvas);
      if (!info) return;
      const { ctx, w, h } = info;
      const pal = getPalette();
      const field = M.FIELDS_2D[fieldKey];

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const pxPerUnit = Math.min(w, h) / (2 * range);

      // Optional heatmap overlay (div / curl / potential)
      if (bgMode !== "none") {
        const cell = 14;
        for (let sy = 0; sy < h; sy += cell) {
          for (let sx = 0; sx < w; sx += cell) {
            const wx = (sx + cell * 0.5 - cx) / pxPerUnit;
            const wy = (cy - (sy + cell * 0.5)) / pxPerUnit;
            let val = 0;
            if (bgMode === "div") val = field.div(wx, wy, params);
            else if (bgMode === "curl") val = field.curl(wx, wy, params);
            else if (bgMode === "phi") {
              val = field.phi ? field.phi(wx, wy, params) : 0;
            }
            const t = Math.tanh(val * 0.55);
            if (Math.abs(t) > 0.02) {
              if (bgMode === "div") {
                ctx.fillStyle =
                  t > 0
                    ? `rgba(218, 84, 38, ${Math.abs(t) * 0.24})`
                    : `rgba(24, 114, 186, ${Math.abs(t) * 0.24})`;
              } else if (bgMode === "curl") {
                ctx.fillStyle =
                  t > 0
                    ? `rgba(23, 148, 118, ${Math.abs(t) * 0.25})`
                    : `rgba(196, 126, 20, ${Math.abs(t) * 0.25})`;
              } else {
                ctx.fillStyle =
                  t > 0
                    ? `rgba(214, 142, 34, ${Math.abs(t) * 0.24})`
                    : `rgba(28, 108, 174, ${Math.abs(t) * 0.24})`;
              }
              ctx.fillRect(sx, sy, cell + 0.5, cell + 0.5);
            }
          }
        }
      }

      const grid = drawGrid2D(ctx, w, h, range, pal);

      // Singularity marker for punctured vortex
      if (field.hasSingularity) {
        const [ox, oy] = grid.toScreen(0, 0);
        ctx.save();
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.warm;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ox, oy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.warm;
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText("特異点 (0,0)", ox + 10, oy - 8);
        ctx.restore();
      }

      // Vector field arrows
      const step = 0.55;
      const xLim = (w * 0.5) / pxPerUnit;
      const yLim = (h * 0.5) / pxPerUnit;
      for (let gx = -Math.floor(xLim / step) * step; gx <= xLim; gx += step) {
        for (let gy = -Math.floor(yLim / step) * step; gy <= yLim; gy += step) {
          if (field.hasSingularity && Math.hypot(gx, gy) < 0.35) continue;
          const [vx, vy] = field.eval(gx, gy, params);
          const mag = Math.hypot(vx, vy);
          if (mag < 1e-4) continue;
          const len = Math.min(0.42, 0.14 + 0.22 * Math.tanh(mag * 0.55));
          const [sx, sy] = grid.toScreen(gx, gy);
          const [ex, ey] = grid.toScreen(gx + (vx / mag) * len, gy + (vy / mag) * len);
          drawArrow2D(ctx, sx, sy, ex, ey, pal.cerulean, 1.35, 5.5);
        }
      }

      // Probe evaluation
      const [px, py] = probe;
      const [fx, fy] = field.eval(px, py, params);
      const divVal = field.div(px, py, params);
      const curlVal = field.curl(px, py, params);
      wheelAngle += curlVal * 0.028;

      const [psx, psy] = grid.toScreen(px, py);
      const probeR = 30;

      // Probe halo & radial divergence indicators
      ctx.save();
      ctx.fillStyle = pal.isDark ? "rgba(18, 26, 36, 0.82)" : "rgba(255, 253, 248, 0.86)";
      ctx.strokeStyle = Math.abs(curlVal) > 0.05 ? pal.teal : pal.cerulean;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(psx, psy, probeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Radial divergence micro-arrows around the probe ring
      if (Math.abs(divVal) > 0.04) {
        const dMag = Math.min(18, 5 + Math.abs(divVal) * 6.5);
        const col = divVal > 0 ? pal.warm : pal.cerulean;
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          if (divVal > 0) {
            drawArrow2D(
              ctx,
              psx + ca * (probeR + 2),
              psy + sa * (probeR + 2),
              psx + ca * (probeR + 2 + dMag),
              psy + sa * (probeR + 2 + dMag),
              col,
              1.6,
              5
            );
          } else {
            drawArrow2D(
              ctx,
              psx + ca * (probeR + 2 + dMag),
              psy + sa * (probeR + 2 + dMag),
              psx + ca * (probeR + 2),
              psy + sa * (probeR + 2),
              col,
              1.6,
              5
            );
          }
        }
      }

      // Spinning paddlewheel inside probe (angular velocity = curl / 2)
      ctx.strokeStyle = pal.teal;
      ctx.lineWidth = 2.4;
      for (let b = 0; b < 4; b++) {
        const a = wheelAngle + (b * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(psx, psy);
        ctx.lineTo(psx + Math.cos(a) * 19, psy - Math.sin(a) * 19);
        ctx.stroke();
        // tiny paddle tip
        ctx.fillStyle = b === 0 ? pal.warm : pal.teal;
        ctx.beginPath();
        ctx.arc(psx + Math.cos(a) * 19, psy - Math.sin(a) * 19, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = pal.text;
      ctx.beginPath();
      ctx.arc(psx, psy, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Local field vector F(x, y) drawn from probe
      const fNorm = Math.hypot(fx, fy);
      if (fNorm > 1e-4) {
        const scaleF = Math.min(72, 22 + fNorm * 24);
        drawArrow2D(
          ctx,
          psx,
          psy,
          psx + (fx / fNorm) * scaleF,
          psy - (fy / fNorm) * scaleF,
          pal.ochre,
          2.6,
          8.5
        );
      }
      ctx.restore();

      // Readouts
      if (posEl) posEl.textContent = `(${px.toFixed(2)}, ${py.toFixed(2)})`;
      if (vecEl) vecEl.textContent = `(${fx.toFixed(2)}, ${fy.toFixed(2)})`;
      if (divEl) divEl.textContent = `${divVal >= 0 ? "+" : ""}${divVal.toFixed(3)}`;
      if (curlEl) curlEl.textContent = `${curlVal >= 0 ? "+" : ""}${curlVal.toFixed(3)}`;
    }

    syncUI();
    function loop() {
      draw();
      window.requestAnimationFrame(loop);
    }
    loop();
    registerRedraw(draw);
  }

  /* ------------------------------------------------------------------------
     2. Lab 2: Line Integral Path Independence & Green's Theorem Simulator
     ------------------------------------------------------------------------ */
  function initLabLineGreen(registerRedraw) {
    const canvas = document.getElementById("canvas-linegreen");
    if (!canvas) return;

    const modeBtns = Array.from(document.querySelectorAll("[data-lg-mode]"));
    const fieldBtns = Array.from(document.querySelectorAll("[data-lg-field]"));
    const radiusWrap = document.getElementById("lg-radius-wrap");
    const radiusSlider = document.getElementById("lg-radius");
    const radiusVal = document.getElementById("lg-radius-val");
    const readoutPrimary = document.getElementById("lg-readout-1");
    const readoutSecondary = document.getElementById("lg-readout-2");
    const readoutLabel1 = document.getElementById("lg-label-1");
    const readoutLabel2 = document.getElementById("lg-label-2");
    const readout3 = document.getElementById("lg-readout-3");
    const readout4 = document.getElementById("lg-readout-4");
    const readoutLabel3 = document.getElementById("lg-label-3");
    const readoutLabel4 = document.getElementById("lg-label-4");
    const banner = document.getElementById("lg-theorem-banner");

    let mode = "path"; // "path" | "green"
    let fieldKey = "gradient";
    let A = [-1.85, -0.95];
    let B = [1.85, 1.05];
    let ctrl1 = [-0.25, 1.85];
    let ctrl2 = [0.45, -1.75];
    let diskCenter = [0.0, 0.0];
    let diskRadius = 1.35;
    let activeHandle = null;
    const range = 3.0;
    const params = { q: 0.45, w: 0.7 };

    function updateControlsVisibility() {
      if (radiusWrap) radiusWrap.style.display = mode === "green" ? "block" : "none";
      if (radiusVal) radiusVal.textContent = diskRadius.toFixed(2);
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-lg-mode");
        modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        updateControlsVisibility();
        draw();
      });
    });

    fieldBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        fieldKey = btn.getAttribute("data-lg-field");
        fieldBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        draw();
      });
    });

    if (radiusSlider) {
      radiusSlider.addEventListener("input", () => {
        diskRadius = parseFloat(radiusSlider.value);
        updateControlsVisibility();
        draw();
      });
    }

    function pointerToWorld(e) {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const pxPerUnit = Math.min(rect.width, rect.height) / (2 * range);
      return [(sx - rect.width * 0.5) / pxPerUnit, (rect.height * 0.5 - sy) / pxPerUnit];
    }

    canvas.addEventListener("pointerdown", (e) => {
      const [wx, wy] = pointerToWorld(e);
      if (mode === "path") {
        const d1 = Math.hypot(wx - ctrl1[0], wy - ctrl1[1]);
        const d2 = Math.hypot(wx - ctrl2[0], wy - ctrl2[1]);
        activeHandle = d1 <= d2 ? "c1" : "c2";
      } else {
        activeHandle = "disk";
      }
      canvas.setPointerCapture(e.pointerId);
      handleMove(wx, wy);
    });

    function handleMove(wx, wy) {
      const cx = Math.max(-2.7, Math.min(2.7, wx));
      const cy = Math.max(-2.4, Math.min(2.4, wy));
      if (activeHandle === "c1") ctrl1 = [cx, cy];
      else if (activeHandle === "c2") ctrl2 = [cx, cy];
      else if (activeHandle === "disk") diskCenter = [cx, cy];
      draw();
    }

    canvas.addEventListener("pointermove", (e) => {
      if (!activeHandle) return;
      const [wx, wy] = pointerToWorld(e);
      handleMove(wx, wy);
    });
    const end = () => {
      activeHandle = null;
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    function draw() {
      const panel = canvas.closest(".lab-panel");
      if (panel && panel.hidden) return;
      const info = prepCanvas(canvas);
      if (!info) return;
      const { ctx, w, h } = info;
      const pal = getPalette();
      const field = M.FIELDS_2D[fieldKey];

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);
      const grid = drawGrid2D(ctx, w, h, range, pal);

      // Subtle vector field arrows
      const step = 0.6;
      const xLim = (w * 0.5) / grid.pxPerUnit;
      const yLim = (h * 0.5) / grid.pxPerUnit;
      for (let gx = -Math.floor(xLim / step) * step; gx <= xLim; gx += step) {
        for (let gy = -Math.floor(yLim / step) * step; gy <= yLim; gy += step) {
          if (field.hasSingularity && Math.hypot(gx, gy) < 0.35) continue;
          const [vx, vy] = field.eval(gx, gy, params);
          const mag = Math.hypot(vx, vy);
          if (mag < 1e-4) continue;
          const len = Math.min(0.36, 0.12 + 0.18 * Math.tanh(mag * 0.5));
          const [sx, sy] = grid.toScreen(gx, gy);
          const [ex, ey] = grid.toScreen(gx + (vx / mag) * len, gy + (vy / mag) * len);
          drawArrow2D(ctx, sx, sy, ex, ey, pal.arrow, 1.1, 4.8);
        }
      }

      if (field.hasSingularity) {
        const [ox, oy] = grid.toScreen(0, 0);
        ctx.save();
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.warm;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(ox, oy, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.warm;
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText("穴 (0,0)", ox + 10, oy - 7);
        ctx.restore();
      }

      if (mode === "path") {
        const pts1 = M.sampleQuadraticBezier(A, ctrl1, B, 90);
        const pts2 = M.sampleQuadraticBezier(A, ctrl2, B, 90);
        const r1 = M.lineIntegralPolyline(field, pts1, params);
        const r2 = M.lineIntegralPolyline(field, pts2, params);

        const drawCurve = (pts, color, ctrl, label) => {
          ctx.save();
          ctx.strokeStyle = color;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          pts.forEach((p, idx) => {
            const [sx, sy] = grid.toScreen(p[0], p[1]);
            if (idx === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.stroke();

          // Midpoint direction arrow
          const mid = pts[45];
          const nxt = pts[48];
          const [mx, my] = grid.toScreen(mid[0], mid[1]);
          const [nx, ny] = grid.toScreen(nxt[0], nxt[1]);
          drawArrow2D(ctx, mx, my, nx, ny, color, 3.2, 9);

          // Control handle
          const [hx, hy] = grid.toScreen(ctrl[0], ctrl[1]);
          ctx.fillStyle = pal.bg;
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(hx, hy, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = color;
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText(label, hx + 11, hy + 4);
          ctx.restore();
        };

        drawCurve(pts1, pal.cerulean, ctrl1, "経路 C₁ (ドラッグ)");
        drawCurve(pts2, pal.warm, ctrl2, "経路 C₂ (ドラッグ)");

        // Endpoints A and B
        [
          { pt: A, lbl: "A" },
          { pt: B, lbl: "B" }
        ].forEach((ep) => {
          const [sx, sy] = grid.toScreen(ep.pt[0], ep.pt[1]);
          ctx.fillStyle = pal.text;
          ctx.beginPath();
          ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = pal.bg;
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ep.lbl, sx, sy + 0.5);
          ctx.textAlign = "start";
          ctx.textBaseline = "alphabetic";
        });

        const diff = Math.abs(r1.work - r2.work);
        if (readoutLabel1) readoutLabel1.textContent = "経路 C₁ の仕事 ∫ F·dr";
        if (readoutLabel2) readoutLabel2.textContent = "経路 C₂ の仕事 ∫ F·dr";
        if (readoutLabel3) readoutLabel3.textContent = "2経路の差 |W₁ − W₂|";
        if (readoutLabel4) readoutLabel4.textContent = "閉ループ C₁ − C₂ の循環";
        if (readoutPrimary) readoutPrimary.textContent = r1.work.toFixed(4);
        if (readoutSecondary) readoutSecondary.textContent = r2.work.toFixed(4);
        if (readout3) readout3.textContent = diff.toFixed(4);
        if (readout4) readout4.textContent = (r1.work - r2.work).toFixed(4);

        if (banner) {
          if (field.conservative) {
            const exact = field.phi(B[0], B[1]) - field.phi(A[0], A[1]);
            banner.classList.remove("is-warn");
            banner.innerHTML = `<strong>保存場（経路独立）を確認！</strong> 経路をどれほど曲げても $W_1 = W_2 = \\phi(B)-\\phi(A) \\approx ${exact.toFixed(4)}$ で完全一致します。`;
          } else if (field.hasSingularity) {
            const loopVal = Math.abs(r1.work - r2.work);
            banner.classList.toggle("is-warn", loopVal > 0.5);
            banner.innerHTML =
              loopVal > 0.5
                ? `<strong>単連結性の破れ（穴あき渦場の逆説）！</strong> $C_1$ と $C_2$ が原点 $(0,0)$ を挟み込んだため、$\\operatorname{rot}\\mathbf{F}=0$ なのに差が $2\\pi \\approx 6.2832$ だけ跳びました！`
                : `<strong>同じ側を通過中：</strong> $C_1, C_2$ が原点を挟まないため現在は値が一致しています。片方の経路を原点の上下を跨ぐようドラッグしてみてください！`;
          } else {
            banner.classList.add("is-warn");
            banner.innerHTML = `<strong>非保存場（rot F ≠ 0）：</strong> 経路の形を変えると仕事 $W_1, W_2$ が変化し、差 $W_1 - W_2$ は2経路が囲む面積上の回転積分に一致します。`;
          }
          if (window.VC_RENDER_MATH) window.VC_RENDER_MATH(banner);
        }
      } else {
        // Green's Theorem Mode
        const res = M.evaluateGreenDisk(field, diskCenter[0], diskCenter[1], diskRadius, params);
        const [dcx, dcy] = grid.toScreen(diskCenter[0], diskCenter[1]);
        const rPx = diskRadius * grid.pxPerUnit;

        ctx.save();
        ctx.fillStyle = res.singularityBroken ? pal.warmSoft : pal.tealSoft;
        ctx.strokeStyle = res.singularityBroken ? pal.warm : pal.teal;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(dcx, dcy, rPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // CCW tangent arrows on boundary
        for (let k = 0; k < 6; k++) {
          const th = (k * Math.PI) / 3 + 0.25;
          const bx = dcx + Math.cos(th) * rPx;
          const by = dcy - Math.sin(th) * rPx;
          const tx = -Math.sin(th) * 20;
          const ty = -Math.cos(th) * 20;
          drawArrow2D(ctx, bx, by, bx + tx, by + ty, res.singularityBroken ? pal.warm : pal.teal, 2.2, 7.5);
        }

        // Center drag handle
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.text;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(dcx, dcy, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.text;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText("領域 D (ドラッグ)", dcx + 10, dcy + 4);
        ctx.restore();

        if (readoutLabel1) readoutLabel1.textContent = "境界循環 ∮ F·dr";
        if (readoutLabel2) readoutLabel2.textContent = "内部回転 ∬ rot F dA";
        if (readoutLabel3) readoutLabel3.textContent = "境界流束 ∮ F·n ds";
        if (readoutLabel4) readoutLabel4.textContent = "内部発散 ∬ div F dA";
        if (readoutPrimary) readoutPrimary.textContent = res.circulation.toFixed(4);
        if (readoutSecondary) readoutSecondary.textContent = res.areaCurl.toFixed(4);
        if (readout3) readout3.textContent = res.outwardFlux.toFixed(4);
        if (readout4) readout4.textContent = res.areaDiv.toFixed(4);

        if (banner) {
          if (res.singularityBroken) {
            banner.classList.add("is-warn");
            banner.innerHTML = `<strong>特異点が領域 D 内部に存在！</strong> 境界循環は $2\\pi \\approx 6.2832$ なのに、$r>0$ での回転積分は $0$ となり通常のグリーンの定理が破綻します。領域をドラッグして原点を外すと両方 $0$ に一致します！`;
          } else {
            banner.classList.remove("is-warn");
            banner.innerHTML = `<strong>グリーンの定理 成立確認！</strong> 循環形式（左辺 ${res.circulation.toFixed(3)} ＝ 右辺 ${res.areaCurl.toFixed(3)}）も、発散形式（左辺 ${res.outwardFlux.toFixed(3)} ＝ 右辺 ${res.areaDiv.toFixed(3)}）も高精度に一致しています。`;
          }
          if (window.VC_RENDER_MATH) window.VC_RENDER_MATH(banner);
        }
      }
    }

    updateControlsVisibility();
    draw();
    registerRedraw(draw);
  }

  /* ------------------------------------------------------------------------
     3. Lab 3: 3D Space Curves & Frenet–Serret Frame (T, N, B)
     ------------------------------------------------------------------------ */
  function initLabCurve3D(registerRedraw) {
    const canvas = document.getElementById("canvas-curve3d");
    if (!canvas) return;

    const presetBtns = Array.from(document.querySelectorAll("[data-curve-preset]"));
    const tSlider = document.getElementById("c3d-t");
    const aSlider = document.getElementById("c3d-a");
    const bSlider = document.getElementById("c3d-b");
    const playBtn = document.getElementById("c3d-play-btn");
    const oscCheck = document.getElementById("c3d-osculating");

    const tValEl = document.getElementById("c3d-t-val");
    const aValEl = document.getElementById("c3d-a-val");
    const bValEl = document.getElementById("c3d-b-val");
    const posEl = document.getElementById("c3d-pos");
    const kappaEl = document.getElementById("c3d-kappa");
    const tauEl = document.getElementById("c3d-tau");
    const arcEl = document.getElementById("c3d-arc");
    const formulaEl = document.getElementById("c3d-formula");
    const noteEl = document.getElementById("c3d-note");

    let curveKey = "helix";
    let tNorm = 0.35; // 0..1 mapped to [tMin, tMax]
    let params = { a: 1.35, b: 0.28 };
    let playing = true;
    let showOsc = true;
    const cam = { yaw: 0.72, pitch: 0.44 };

    function syncMeta() {
      const c = M.CURVES_3D[curveKey];
      if (formulaEl) formulaEl.textContent = c.formula;
      if (noteEl) noteEl.textContent = c.note;
      if (aValEl) aValEl.textContent = params.a.toFixed(2);
      if (bValEl) bValEl.textContent = params.b.toFixed(2);
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        curveKey = btn.getAttribute("data-curve-preset");
        presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        syncMeta();
        draw();
      });
    });

    if (tSlider) {
      tSlider.addEventListener("input", () => {
        tNorm = parseFloat(tSlider.value);
        playing = false;
        if (playBtn) playBtn.textContent = "▶ 再生";
        draw();
      });
    }
    if (aSlider) {
      aSlider.addEventListener("input", () => {
        params.a = parseFloat(aSlider.value);
        syncMeta();
        draw();
      });
    }
    if (bSlider) {
      bSlider.addEventListener("input", () => {
        params.b = parseFloat(bSlider.value);
        syncMeta();
        draw();
      });
    }
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        playing = !playing;
        playBtn.textContent = playing ? "⏸ 一時停止" : "▶ 再生";
      });
    }
    if (oscCheck) {
      oscCheck.addEventListener("change", () => {
        showOsc = oscCheck.checked;
        draw();
      });
    }

    attachOrbitDrag(canvas, cam, draw);

    function draw() {
      const panel = canvas.closest(".lab-panel");
      if (panel && panel.hidden) return;
      const info = prepCanvas(canvas);
      if (!info) return;
      const { ctx, w, h } = info;
      const pal = getPalette();
      const curve = M.CURVES_3D[curveKey];

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const scale = Math.min(w, h) * 0.21;
      drawAxes3D(ctx, cam, w, h, scale, 2.2, pal);

      // Sample curve segments with depth shading
      const steps = 200;
      const tSpan = curve.tMax - curve.tMin;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = curve.tMin + (tSpan * i) / steps;
        pts.push(M.project3D(curve.eval(t, params), cam, w, h, scale));
      }

      ctx.save();
      ctx.lineWidth = 2.4;
      for (let i = 0; i < steps; i++) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        const depthAlpha = Math.max(0.24, Math.min(0.95, 0.56 + (p0.depth + p1.depth) * 0.14));
        ctx.strokeStyle = pal.cerulean;
        ctx.globalAlpha = depthAlpha;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Current Frenet–Serret frame
      const tCur = curve.tMin + tSpan * tNorm;
      const fr = M.evalFrenetFrame(curve, tCur, params);
      const pScreen = M.project3D(fr.pos, cam, w, h, scale);

      // Osculating circle in T-N plane (radius = 1 / kappa, clamped for visibility)
      if (showOsc && fr.kappa > 0.08 && fr.kappa < 12) {
        const R = Math.min(2.6, 1 / fr.kappa);
        const center = M.v3Add(fr.pos, M.v3Scale(fr.N, R));
        ctx.save();
        ctx.strokeStyle = pal.ochre;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let k = 0; k <= 64; k++) {
          const ang = (2 * Math.PI * k) / 64;
          const pt = M.v3Add(
            center,
            M.v3Add(M.v3Scale(fr.N, -R * Math.cos(ang)), M.v3Scale(fr.T, R * Math.sin(ang)))
          );
          const pr = M.project3D(pt, cam, w, h, scale);
          if (k === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Draw T (Cerulean), N (Teal), B (Warm)
      const vecLen = 0.88;
      const basis = [
        { v: fr.T, lbl: "T", color: pal.cerulean },
        { v: fr.N, lbl: "N", color: pal.teal },
        { v: fr.B, lbl: "B", color: pal.warm }
      ];
      ctx.save();
      ctx.font = '700 13px "JetBrains Mono", monospace';
      basis.forEach((b) => {
        const tip = M.project3D(M.v3Add(fr.pos, M.v3Scale(b.v, vecLen)), cam, w, h, scale);
        drawArrow2D(ctx, pScreen.x, pScreen.y, tip.x, tip.y, b.color, 3.0, 9);
        ctx.fillStyle = b.color;
        ctx.fillText(b.lbl, tip.x + 6, tip.y + 4);
      });

      // Moving point dot
      ctx.fillStyle = pal.text;
      ctx.beginPath();
      ctx.arc(pScreen.x, pScreen.y, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Readouts
      const arc = M.computeCurveArcLength(curve, tCur, params);
      if (tValEl) tValEl.textContent = tCur.toFixed(2);
      if (posEl) {
        posEl.textContent = `(${fr.pos[0].toFixed(2)}, ${fr.pos[1].toFixed(2)}, ${fr.pos[2].toFixed(2)})`;
      }
      if (kappaEl) kappaEl.textContent = fr.kappa.toFixed(4);
      if (tauEl) tauEl.textContent = `${fr.tau >= 0 ? "+" : ""}${fr.tau.toFixed(4)}`;
      if (arcEl) arcEl.textContent = arc.toFixed(3);
    }

    syncMeta();
    function loop() {
      const panel = canvas.closest(".lab-panel");
      if (playing && (!panel || !panel.hidden)) {
        tNorm = (tNorm + 0.0022) % 1;
        if (tSlider) tSlider.value = tNorm.toFixed(3);
        draw();
      }
      window.requestAnimationFrame(loop);
    }
    draw();
    loop();
    registerRedraw(draw);
  }

  /* ------------------------------------------------------------------------
     4. Lab 4: 3D Gauss's Divergence Theorem & Stokes's Theorem Visualizer
     ------------------------------------------------------------------------ */
  function initLabGaussStokes(registerRedraw) {
    const canvas = document.getElementById("canvas-gs3d");
    if (!canvas) return;

    const modeBtns = Array.from(document.querySelectorAll("[data-gs-mode]"));
    const fieldSelect = document.getElementById("gs-field-select");
    const radiusSlider = document.getElementById("gs-radius");
    const domeWrap = document.getElementById("gs-dome-wrap");
    const domeSlider = document.getElementById("gs-dome-h");
    const strengthSlider = document.getElementById("gs-strength");

    const radiusVal = document.getElementById("gs-radius-val");
    const domeVal = document.getElementById("gs-dome-val");
    const strengthVal = document.getElementById("gs-strength-val");
    const formulaEl = document.getElementById("gs-formula");
    const lbl1 = document.getElementById("gs-lbl-1");
    const lbl2 = document.getElementById("gs-lbl-2");
    const val1 = document.getElementById("gs-val-1");
    const val2 = document.getElementById("gs-val-2");
    const extraLbl = document.getElementById("gs-lbl-3");
    const extraVal = document.getElementById("gs-val-3");
    const banner = document.getElementById("gs-banner");

    let mode = "gauss"; // "gauss" | "stokes"
    let R = 1.25;
    let domeH = 1.15;
    let strength = 1.0;
    let fieldKey = "radial";
    const cam = { yaw: 0.68, pitch: 0.42 };

    function populateFieldOptions() {
      if (!fieldSelect) return;
      const dict = mode === "gauss" ? M.GAUSS_FIELDS : M.STOKES_FIELDS;
      fieldSelect.innerHTML = Object.values(dict)
        .map((f) => `<option value="${f.id}">${f.name}</option>`)
        .join("");
      fieldKey = Object.keys(dict)[0];
      fieldSelect.value = fieldKey;
      if (domeWrap) domeWrap.style.display = mode === "stokes" ? "block" : "none";
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-gs-mode");
        modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        populateFieldOptions();
        draw();
      });
    });

    if (fieldSelect) {
      fieldSelect.addEventListener("change", () => {
        fieldKey = fieldSelect.value;
        draw();
      });
    }
    if (radiusSlider) {
      radiusSlider.addEventListener("input", () => {
        R = parseFloat(radiusSlider.value);
        draw();
      });
    }
    if (domeSlider) {
      domeSlider.addEventListener("input", () => {
        domeH = parseFloat(domeSlider.value);
        draw();
      });
    }
    if (strengthSlider) {
      strengthSlider.addEventListener("input", () => {
        strength = parseFloat(strengthSlider.value);
        draw();
      });
    }

    attachOrbitDrag(canvas, cam, draw);

    function draw() {
      const panel = canvas.closest(".lab-panel");
      if (panel && panel.hidden) return;
      const info = prepCanvas(canvas);
      if (!info) return;
      const { ctx, w, h } = info;
      const pal = getPalette();

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const scale = Math.min(w, h) * 0.22;
      drawAxes3D(ctx, cam, w, h, scale, 2.1, pal);

      if (radiusVal) radiusVal.textContent = R.toFixed(2);
      if (domeVal) domeVal.textContent = domeH.toFixed(2);
      if (strengthVal) strengthVal.textContent = strength.toFixed(2);

      if (mode === "gauss") {
        const field = M.GAUSS_FIELDS[fieldKey] || M.GAUSS_FIELDS.radial;
        if (formulaEl) formulaEl.textContent = field.formula;

        // Draw sphere wireframe rings
        ctx.save();
        ctx.strokeStyle = pal.wire;
        ctx.lineWidth = 1.1;
        // Latitude rings
        for (let k = 1; k <= 5; k++) {
          const th = (k * Math.PI) / 6;
          ctx.beginPath();
          for (let j = 0; j <= 48; j++) {
            const ph = (2 * Math.PI * j) / 48;
            const pt = [R * Math.sin(th) * Math.cos(ph), R * Math.sin(th) * Math.sin(ph), R * Math.cos(th)];
            const pr = M.project3D(pt, cam, w, h, scale);
            if (j === 0) ctx.moveTo(pr.x, pr.y);
            else ctx.lineTo(pr.x, pr.y);
          }
          ctx.stroke();
        }
        // Longitude rings
        for (let j = 0; j < 8; j++) {
          const ph = (j * Math.PI) / 4;
          ctx.beginPath();
          for (let k = 0; k <= 36; k++) {
            const th = (k * Math.PI) / 36;
            const pt = [R * Math.sin(th) * Math.cos(ph), R * Math.sin(th) * Math.sin(ph), R * Math.cos(th)];
            const pr = M.project3D(pt, cam, w, h, scale);
            if (k === 0) ctx.moveTo(pr.x, pr.y);
            else ctx.lineTo(pr.x, pr.y);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Sample flux arrows on sphere surface (depth-sorted)
        const arrows = [];
        for (let i = 1; i <= 5; i++) {
          const th = (i * Math.PI) / 6;
          const nPh = i === 1 || i === 5 ? 6 : 10;
          for (let j = 0; j < nPh; j++) {
            const ph = (2 * Math.PI * j) / nPh;
            const nx = Math.sin(th) * Math.cos(ph);
            const ny = Math.sin(th) * Math.sin(ph);
            const nz = Math.cos(th);
            const pos = [R * nx, R * ny, R * nz];
            const F = field.eval(pos[0], pos[1], pos[2], strength);
            const fluxLocal = F[0] * nx + F[1] * ny + F[2] * nz;
            const fNorm = M.v3Norm(F);
            const arrowLen = Math.min(0.62, 0.14 + 0.28 * Math.tanh(fNorm * 0.55));
            const tip3 = fNorm > 1e-4 ? M.v3Add(pos, M.v3Scale(F, arrowLen / fNorm)) : pos;
            const p0 = M.project3D(pos, cam, w, h, scale);
            const p1 = M.project3D(tip3, cam, w, h, scale);
            arrows.push({ p0, p1, depth: p0.depth, fluxLocal });
          }
        }
        arrows.sort((a, b) => a.depth - b.depth);
        arrows.forEach((a) => {
          const col = a.fluxLocal >= 0 ? pal.warm : pal.cerulean;
          ctx.globalAlpha = Math.max(0.32, Math.min(1, 0.62 + a.depth * 0.2));
          drawArrow2D(ctx, a.p0.x, a.p0.y, a.p1.x, a.p1.y, col, 2.0, 6.5);
        });
        ctx.globalAlpha = 1;

        const res = M.evaluateGaussSphere(field, R, strength);
        if (lbl1) lbl1.textContent = "閉曲面流束 ∬ F·dS";
        if (lbl2) lbl2.textContent = "体積発散積分 ∭ div F dV";
        if (extraLbl) extraLbl.textContent = "球の体積 (4/3)πR³";
        if (val1) val1.textContent = res.surfaceFlux.toFixed(3);
        if (val2) val2.textContent = res.volumeDiv.toFixed(3);
        if (extraVal) extraVal.textContent = ((4 / 3) * Math.PI * R * R * R).toFixed(3);

        if (banner) {
          banner.classList.remove("is-warn");
          banner.innerHTML = `<strong>ガウスの発散定理 成立確認！</strong> 球面を貫く外向き総流束（${res.surfaceFlux.toFixed(3)}）と、内部の湧き出し総量（${res.volumeDiv.toFixed(3)}）が一致します。強さ $a$ を負にすると流束矢印が一斉に内向き（寒色）へ反転します。`;
          if (window.VC_RENDER_MATH) window.VC_RENDER_MATH(banner);
        }
      } else {
        // Stokes's Theorem Mode: Deformable paraboloid cap z = domeH * (1 - rho^2 / R^2)
        const field = M.STOKES_FIELDS[fieldKey] || M.STOKES_FIELDS.uniform_curl;
        if (formulaEl) formulaEl.textContent = field.formula;

        // Draw deformable cap mesh
        ctx.save();
        ctx.strokeStyle = pal.wire;
        ctx.lineWidth = 1.15;
        // Concentric rings
        for (let ir = 1; ir <= 4; ir++) {
          const rho = (R * ir) / 4;
          const z = domeH * (1 - (rho * rho) / (R * R));
          ctx.beginPath();
          for (let j = 0; j <= 56; j++) {
            const ph = (2 * Math.PI * j) / 56;
            const pr = M.project3D([rho * Math.cos(ph), rho * Math.sin(ph), z], cam, w, h, scale);
            if (j === 0) ctx.moveTo(pr.x, pr.y);
            else ctx.lineTo(pr.x, pr.y);
          }
          ctx.stroke();
        }
        // Radial ribs
        for (let j = 0; j < 12; j++) {
          const ph = (2 * Math.PI * j) / 12;
          ctx.beginPath();
          for (let ir = 0; ir <= 20; ir++) {
            const rho = (R * ir) / 20;
            const z = domeH * (1 - (rho * rho) / (R * R));
            const pr = M.project3D([rho * Math.cos(ph), rho * Math.sin(ph), z], cam, w, h, scale);
            if (ir === 0) ctx.moveTo(pr.x, pr.y);
            else ctx.lineTo(pr.x, pr.y);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Curl vectors piercing the cap surface
        const curlArrows = [];
        const rings = [0.28 * R, 0.68 * R];
        rings.forEach((rho, idx) => {
          const nP = idx === 0 ? 5 : 10;
          const z = domeH * (1 - (rho * rho) / (R * R));
          for (let j = 0; j < nP; j++) {
            const ph = (2 * Math.PI * j) / nP;
            const x = rho * Math.cos(ph);
            const y = rho * Math.sin(ph);
            const rotF = field.curl(x, y, z, strength);
            const rNorm = M.v3Norm(rotF);
            const len = Math.min(0.65, 0.16 + 0.25 * Math.tanh(rNorm * 0.45));
            const tip = rNorm > 1e-4 ? M.v3Add([x, y, z], M.v3Scale(rotF, len / rNorm)) : [x, y, z];
            const p0 = M.project3D([x, y, z], cam, w, h, scale);
            const p1 = M.project3D(tip, cam, w, h, scale);
            curlArrows.push({ p0, p1, depth: p0.depth });
          }
        });
        curlArrows.sort((a, b) => a.depth - b.depth);
        curlArrows.forEach((a) => {
          drawArrow2D(ctx, a.p0.x, a.p0.y, a.p1.x, a.p1.y, pal.teal, 2.0, 6.5);
        });

        // Highlight fixed boundary circle C (z = 0, radius R)
        ctx.save();
        ctx.strokeStyle = pal.warm;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        for (let j = 0; j <= 80; j++) {
          const ph = (2 * Math.PI * j) / 80;
          const pr = M.project3D([R * Math.cos(ph), R * Math.sin(ph), 0], cam, w, h, scale);
          if (j === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.stroke();

        // CCW direction arrows along boundary C
        for (let j = 0; j < 6; j++) {
          const ph = (2 * Math.PI * j) / 6 + 0.2;
          const p0 = M.project3D([R * Math.cos(ph), R * Math.sin(ph), 0], cam, w, h, scale);
          const p1 = M.project3D([R * Math.cos(ph + 0.24), R * Math.sin(ph + 0.24), 0], cam, w, h, scale);
          drawArrow2D(ctx, p0.x, p0.y, p1.x, p1.y, pal.warm, 3.0, 8.5);
        }
        ctx.restore();

        const res = M.evaluateStokesCap(field, R, domeH, strength);
        if (lbl1) lbl1.textContent = "曲面回転流束 ∬ (rot F)·dS";
        if (lbl2) lbl2.textContent = "境界線積分 ∮ F·dr";
        if (extraLbl) extraLbl.textContent = "変形曲面の表面積 |S|";
        if (val1) val1.textContent = res.curlFlux.toFixed(3);
        if (val2) val2.textContent = res.circulation.toFixed(3);
        if (extraVal) extraVal.textContent = res.surfaceArea.toFixed(3);

        if (banner) {
          banner.classList.remove("is-warn");
          banner.innerHTML = `<strong>ストークスの定理・曲面変形不変性を実証！</strong> 高さ $h = ${domeH.toFixed(2)}$ を動かすと曲面の表面積は <strong>${res.surfaceArea.toFixed(2)}</strong> に変化しますが、回転流束（${res.curlFlux.toFixed(3)}）は境界円周の循環（${res.circulation.toFixed(3)}）と常に一致します！`;
          if (window.VC_RENDER_MATH) window.VC_RENDER_MATH(banner);
        }
      }
    }

    populateFieldOptions();
    draw();
    registerRedraw(draw);
  }

  /* ------------------------------------------------------------------------
     5. Lab 5: Orthogonal Curvilinear Coordinates (Cylindrical & Spherical)
     ------------------------------------------------------------------------ */
  function initLabCurvilinear(registerRedraw) {
    const canvas = document.getElementById("canvas-curv");
    if (!canvas) return;

    const modeBtns = Array.from(document.querySelectorAll("[data-curv-mode]"));
    const s1 = document.getElementById("curv-u1");
    const s2 = document.getElementById("curv-u2");
    const s3 = document.getElementById("curv-u3");
    const lbl1 = document.getElementById("curv-lbl-1");
    const lbl2 = document.getElementById("curv-lbl-2");
    const lbl3 = document.getElementById("curv-lbl-3");
    const val1 = document.getElementById("curv-val-1");
    const val2 = document.getElementById("curv-val-2");
    const val3 = document.getElementById("curv-val-3");

    const xyzEl = document.getElementById("curv-xyz");
    const hEl = document.getElementById("curv-h");
    const jacEl = document.getElementById("curv-jac");
    const dvEl = document.getElementById("curv-dv");

    let mode = "spherical"; // "spherical" | "cylindrical"
    let state = {
      spherical: { u1: 1.55, u2: 1.0, u3: 0.75 }, // r, theta(rad), phi(rad)
      cylindrical: { u1: 1.35, u2: 0.78, u3: 0.85 } // rho, phi(rad), z
    };
    const cam = { yaw: 0.64, pitch: 0.44 };

    function syncSliders() {
      const st = state[mode];
      if (mode === "spherical") {
        if (lbl1) lbl1.textContent = "動径 r";
        if (lbl2) lbl2.textContent = "天頂角 θ (rad)";
        if (lbl3) lbl3.textContent = "方位角 φ (rad)";
        if (s1) { s1.min = "0.4"; s1.max = "2.0"; s1.step = "0.05"; s1.value = String(st.u1); }
        if (s2) { s2.min = "0.08"; s2.max = "3.06"; s2.step = "0.03"; s2.value = String(st.u2); }
        if (s3) { s3.min = "0"; s3.max = "6.28"; s3.step = "0.04"; s3.value = String(st.u3); }
      } else {
        if (lbl1) lbl1.textContent = "動径 ρ";
        if (lbl2) lbl2.textContent = "方位角 φ (rad)";
        if (lbl3) lbl3.textContent = "高さ z";
        if (s1) { s1.min = "0.25"; s1.max = "2.0"; s1.step = "0.05"; s1.value = String(st.u1); }
        if (s2) { s2.min = "0"; s2.max = "6.28"; s2.step = "0.04"; s2.value = String(st.u2); }
        if (s3) { s3.min = "-1.5"; s3.max = "1.5"; s3.step = "0.05"; s3.value = String(st.u3); }
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-curv-mode");
        modeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        syncSliders();
        draw();
      });
    });

    [s1, s2, s3].forEach((sl, idx) => {
      if (!sl) return;
      sl.addEventListener("input", () => {
        const key = idx === 0 ? "u1" : idx === 1 ? "u2" : "u3";
        state[mode][key] = parseFloat(sl.value);
        draw();
      });
    });

    attachOrbitDrag(canvas, cam, draw);

    function draw() {
      const panel = canvas.closest(".lab-panel");
      if (panel && panel.hidden) return;
      const info = prepCanvas(canvas);
      if (!info) return;
      const { ctx, w, h } = info;
      const pal = getPalette();
      const st = state[mode];
      const ev = M.evalCurvilinear(mode, st.u1, st.u2, st.u3);

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const scale = Math.min(w, h) * 0.22;
      drawAxes3D(ctx, cam, w, h, scale, 2.25, pal);

      // Draw coordinate reference guides
      ctx.save();
      ctx.strokeStyle = pal.wire;
      ctx.lineWidth = 1.25;
      if (mode === "spherical") {
        const r = st.u1;
        const th = st.u2;
        const ph = st.u3;
        // Equator circle
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const a = (2 * Math.PI * i) / 64;
          const p = M.project3D([r * Math.cos(a), r * Math.sin(a), 0], cam, w, h, scale);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Latitude circle at theta
        ctx.strokeStyle = pal.teal;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const a = (2 * Math.PI * i) / 64;
          const p = M.project3D(
            [r * Math.sin(th) * Math.cos(a), r * Math.sin(th) * Math.sin(a), r * Math.cos(th)],
            cam,
            w,
            h,
            scale
          );
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Meridian arc at phi
        ctx.strokeStyle = pal.cerulean;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const a = (Math.PI * i) / 40;
          const p = M.project3D(
            [r * Math.sin(a) * Math.cos(ph), r * Math.sin(a) * Math.sin(ph), r * Math.cos(a)],
            cam,
            w,
            h,
            scale
          );
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else {
        const rho = st.u1;
        const z = st.u3;
        // Cylinder circles at z=0 and z=st.u3
        [0, z].forEach((zv) => {
          ctx.beginPath();
          for (let i = 0; i <= 64; i++) {
            const a = (2 * Math.PI * i) / 64;
            const p = M.project3D([rho * Math.cos(a), rho * Math.sin(a), zv], cam, w, h, scale);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        });
        // Vertical drop line from P to xy-plane
        const pDrop = M.project3D([ev.pos[0], ev.pos[1], 0], cam, w, h, scale);
        const pCur = M.project3D(ev.pos, cam, w, h, scale);
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pDrop.x, pDrop.y);
        ctx.lineTo(pCur.x, pCur.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();

      // Draw highlighted infinitesimal volume element box dV around point P
      const du = mode === "spherical" ? [0.22, 0.22, 0.26] : [0.22, 0.26, 0.26];
      const corners = [];
      for (let i = 0; i <= 1; i++) {
        for (let j = 0; j <= 1; j++) {
          for (let k = 0; k <= 1; k++) {
            const c = M.evalCurvilinear(
              mode,
              st.u1 + (i - 0.5) * du[0],
              st.u2 + (j - 0.5) * du[1],
              st.u3 + (k - 0.5) * du[2]
            ).pos;
            corners.push(M.project3D(c, cam, w, h, scale));
          }
        }
      }
      const edges = [
        [0, 1], [2, 3], [4, 5], [6, 7],
        [0, 2], [1, 3], [4, 6], [5, 7],
        [0, 4], [1, 5], [2, 6], [3, 7]
      ];
      ctx.save();
      ctx.fillStyle = pal.ochreSoft;
      // Fill front-ish face
      ctx.beginPath();
      [0, 2, 6, 4].forEach((idx, n) => {
        if (n === 0) ctx.moveTo(corners[idx].x, corners[idx].y);
        else ctx.lineTo(corners[idx].x, corners[idx].y);
      });
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      [1, 3, 7, 5].forEach((idx, n) => {
        if (n === 0) ctx.moveTo(corners[idx].x, corners[idx].y);
        else ctx.lineTo(corners[idx].x, corners[idx].y);
      });
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.ochre;
      ctx.lineWidth = 1.8;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(corners[a].x, corners[a].y);
        ctx.lineTo(corners[b].x, corners[b].y);
        ctx.stroke();
      });
      ctx.restore();

      // Origin -> P position ray
      const o = M.project3D([0, 0, 0], cam, w, h, scale);
      const pScr = M.project3D(ev.pos, cam, w, h, scale);
      ctx.save();
      ctx.strokeStyle = pal.muted;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(pScr.x, pScr.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving local orthonormal basis (e1, e2, e3)
      const bLen = 0.72;
      const bList = [
        { v: ev.e1, lbl: ev.labels[0], color: pal.cerulean },
        { v: ev.e2, lbl: ev.labels[1], color: pal.teal },
        { v: ev.e3, lbl: ev.labels[2], color: pal.warm }
      ];
      ctx.font = '700 12px "JetBrains Mono", monospace';
      bList.forEach((b) => {
        const tip = M.project3D(M.v3Add(ev.pos, M.v3Scale(b.v, bLen)), cam, w, h, scale);
        drawArrow2D(ctx, pScr.x, pScr.y, tip.x, tip.y, b.color, 2.8, 8.5);
        ctx.fillStyle = b.color;
        ctx.fillText(b.lbl, tip.x + 5, tip.y + 4);
      });

      ctx.fillStyle = pal.text;
      ctx.beginPath();
      ctx.arc(pScr.x, pScr.y, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Readouts
      if (val1) val1.textContent = st.u1.toFixed(2);
      if (val2) val2.textContent = st.u2.toFixed(2);
      if (val3) val3.textContent = st.u3.toFixed(2);
      if (xyzEl) {
        xyzEl.textContent = `(${ev.pos[0].toFixed(2)}, ${ev.pos[1].toFixed(2)}, ${ev.pos[2].toFixed(2)})`;
      }
      if (hEl) hEl.textContent = `(${ev.h[0].toFixed(2)}, ${ev.h[1].toFixed(2)}, ${ev.h[2].toFixed(2)})`;
      if (jacEl) jacEl.textContent = ev.jacobian.toFixed(4);
      if (dvEl) {
        dvEl.textContent =
          mode === "spherical"
            ? `r² sin θ = ${ev.jacobian.toFixed(3)}`
            : `ρ = ${ev.jacobian.toFixed(3)}`;
      }
    }

    syncSliders();
    draw();
    registerRedraw(draw);
  }

  window.VC_LABS = {
    initHeroStage,
    initLabField2D,
    initLabLineGreen,
    initLabCurve3D,
    initLabGaussStokes,
    initLabCurvilinear
  };
})();
