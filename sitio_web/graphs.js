/* ==========================================================================
   AM3 (3639 UNLaM) — Motor de Gráficos Interactivos 2D y 3D (Canvas HiDPI)
   10 laboratorios visuales integrados para Unidades 1 a 7.
   Funciona 100% offline (file://) sin dependencias externas.
   ========================================================================== */

window.AM3Graphs = (function () {
  "use strict";

  const activeRedrawers = new Set();

  function getTheme() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return dark
      ? {
          bg: "#0f172a",
          bgAlt: "#1e293b",
          grid: "rgba(148, 163, 184, 0.14)",
          axis: "#94a3b8",
          text: "#e2e8f0",
          muted: "#94a3b8",
          primary: "#2dd4bf",
          primarySoft: "rgba(45, 212, 191, 0.22)",
          secondary: "#60a5fa",
          secondarySoft: "rgba(96, 165, 250, 0.22)",
          accent: "#fbbf24",
          danger: "#f87171",
          success: "#4ade80",
          purple: "#c084fc",
          surfaceStroke: "rgba(15, 23, 42, 0.38)",
        }
      : {
          bg: "#ffffff",
          bgAlt: "#f8fafc",
          grid: "rgba(15, 23, 42, 0.08)",
          axis: "#475569",
          text: "#0f172a",
          muted: "#64748b",
          primary: "#0f766e",
          primarySoft: "rgba(15, 118, 110, 0.18)",
          secondary: "#2563eb",
          secondarySoft: "rgba(37, 99, 235, 0.16)",
          accent: "#d97706",
          danger: "#dc2626",
          success: "#16a34a",
          purple: "#7c3aed",
          surfaceStroke: "rgba(15, 23, 42, 0.22)",
        };
  }

  function setupCanvas(canvas, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = "100%";
    canvas.style.maxWidth = cssW + "px";
    canvas.style.aspectRatio = `${cssW} / ${cssH}`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: cssW, h: cssH };
  }

  function makeCoord2D(w, h, xMin, xMax, yMin, yMax, pad = 34) {
    const pw = w - 2 * pad;
    const ph = h - 2 * pad;
    return {
      pad,
      xMin,
      xMax,
      yMin,
      yMax,
      tx: (x) => pad + ((x - xMin) / (xMax - xMin)) * pw,
      ty: (y) => pad + ((yMax - y) / (yMax - yMin)) * ph,
      ix: (px) => xMin + ((px - pad) / pw) * (xMax - xMin),
      iy: (py) => yMax - ((py - pad) / ph) * (yMax - yMin),
      sx: pw / (xMax - xMin),
      sy: ph / (yMax - yMin),
    };
  }

  function drawGrid2D(ctx, c, w, h, step = 1, xLabel = "x", yLabel = "y") {
    const T = getTheme();
    ctx.fillStyle = T.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = T.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(c.xMin / step) * step; x <= c.xMax + 1e-9; x += step) {
      const px = c.tx(x);
      ctx.moveTo(px, c.pad);
      ctx.lineTo(px, h - c.pad);
    }
    for (let y = Math.ceil(c.yMin / step) * step; y <= c.yMax + 1e-9; y += step) {
      const py = c.ty(y);
      ctx.moveTo(c.pad, py);
      ctx.lineTo(w - c.pad, py);
    }
    ctx.stroke();

    // Axes
    ctx.strokeStyle = T.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (c.yMin <= 0 && c.yMax >= 0) {
      const y0 = c.ty(0);
      ctx.moveTo(c.pad - 6, y0);
      ctx.lineTo(w - c.pad + 10, y0);
    }
    if (c.xMin <= 0 && c.xMax >= 0) {
      const x0 = c.tx(0);
      ctx.moveTo(x0, h - c.pad + 6);
      ctx.lineTo(x0, c.pad - 10);
    }
    ctx.stroke();

    // Ticks and labels
    ctx.fillStyle = T.muted;
    ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    const yAxisPos = c.yMin <= 0 && c.yMax >= 0 ? c.ty(0) + 13 : h - c.pad + 14;
    for (let x = Math.ceil(c.xMin / step) * step; x <= c.xMax + 1e-9; x += step) {
      if (Math.abs(x) < 1e-9 && c.xMin < 0 && c.xMax > 0) continue;
      const lbl = Number.isInteger(x) ? String(x) : x.toFixed(1);
      ctx.fillText(lbl, c.tx(x), yAxisPos);
    }
    ctx.textAlign = "right";
    const xAxisPos = c.xMin <= 0 && c.xMax >= 0 ? c.tx(0) - 6 : c.pad - 6;
    for (let y = Math.ceil(c.yMin / step) * step; y <= c.yMax + 1e-9; y += step) {
      if (Math.abs(y) < 1e-9 && c.yMin < 0 && c.yMax > 0) continue;
      const lbl = Number.isInteger(y) ? String(y) : y.toFixed(1);
      ctx.fillText(lbl, xAxisPos, c.ty(y) + 4);
    }

    ctx.fillStyle = T.text;
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "left";
    if (c.yMin <= 0 && c.yMax >= 0) ctx.fillText(xLabel, w - c.pad + 12, c.ty(0) + 4);
    else ctx.fillText(xLabel, w - c.pad + 8, h - c.pad + 4);
    ctx.textAlign = "center";
    if (c.xMin <= 0 && c.xMax >= 0) ctx.fillText(yLabel, c.tx(0), c.pad - 14);
    else ctx.fillText(yLabel, c.pad, c.pad - 14);
  }

  function drawArrow2D(ctx, x1, y1, x2, y2, color, width = 2.2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
    const head = Math.min(10, Math.max(6, len * 0.25));
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function heightColor(t, alpha = 0.88) {
    // Cool teal-blue -> emerald -> amber-coral gradient for 3D surfaces
    t = Math.max(0, Math.min(1, t));
    let r, g, b;
    if (t < 0.5) {
      const u = t * 2;
      r = Math.round(30 + u * (20 - 30));
      g = Math.round(90 + u * (184 - 90));
      b = Math.round(190 + u * (166 - 190));
    } else {
      const u = (t - 0.5) * 2;
      r = Math.round(20 + u * (245 - 20));
      g = Math.round(184 + u * (140 - 184));
      b = Math.round(166 + u * (45 - 166));
    }
    return `rgba(${r},${g},${b},${alpha})`;
  }

  /* Simple, fast, smooth 3D orthographic/weak-perspective projector with drag rotation */
  function createProjector3D(w, h, yaw, pitch, scale, zScale = 1, center = [0, 0, 0]) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    return function proj(x, y, z) {
      const X = x - center[0];
      const Y = y - center[1];
      const Z = (z - center[2]) * zScale;
      // Rotate around Z by yaw, then tilt by pitch
      const rx = X * cy - Y * sy;
      const ry = X * sy + Y * cy;
      const rz = Z;
      const sx = rx;
      const sy2 = ry * sp + rz * cp;
      const depth = -ry * cp + rz * sp;
      return { px: w * 0.5 + sx * scale, py: h * 0.54 - sy2 * scale, depth };
    };
  }

  function attachDrag3D(canvas, state, redraw) {
    let dragging = false;
    let lx = 0, ly = 0;
    canvas.style.cursor = "grab";
    const start = (x, y) => { dragging = true; lx = x; ly = y; canvas.style.cursor = "grabbing"; };
    const move = (x, y) => {
      if (!dragging) return;
      state.yaw += (x - lx) * 0.012;
      state.pitch = Math.max(-1.25, Math.min(1.25, state.pitch + (y - ly) * 0.01));
      lx = x; ly = y;
      redraw();
    };
    const end = () => { dragging = false; canvas.style.cursor = "grab"; };
    canvas.addEventListener("mousedown", (e) => start(e.clientX, e.clientY));
    window.addEventListener("mousemove", (e) => move(e.clientX, e.clientY));
    window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        e.preventDefault();
        start(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
    canvas.addEventListener("touchmove", (e) => {
      if (dragging && e.touches.length === 1) {
        e.preventDefault();
        move(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });
    canvas.addEventListener("touchend", end);
  }

  function drawAxes3D(ctx, proj, len = 2.4) {
    const T = getTheme();
    const o = proj(0, 0, 0);
    const axes = [
      { to: proj(len, 0, 0), label: "x", color: "#ef4444" },
      { to: proj(0, len, 0), label: "y", color: "#22c55e" },
      { to: proj(0, 0, len), label: "z", color: "#3b82f6" },
    ];
    axes.forEach((a) => {
      drawArrow2D(ctx, o.px, o.py, a.to.px, a.to.py, a.color, 1.8);
      ctx.fillStyle = a.color;
      ctx.font = "bold 12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(a.label, a.to.px + (a.to.px - o.px) * 0.08, a.to.py + (a.to.py - o.py) * 0.08 + 4);
    });
    // Negative dashed axes
    ctx.save();
    ctx.strokeStyle = T.muted;
    ctx.globalAlpha = 0.32;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    [[-len * 0.7, 0, 0], [0, -len * 0.7, 0], [0, 0, -len * 0.5]].forEach(([x, y, z]) => {
      const p = proj(x, y, z);
      ctx.beginPath();
      ctx.moveTo(o.px, o.py);
      ctx.lineTo(p.px, p.py);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawSurfaceMesh(ctx, proj, fn, uMin, uMax, vMin, vMax, nu, nv, zMin, zMax, alpha = 0.85, customColor = null) {
    const T = getTheme();
    const quads = [];
    const pts = [];
    for (let i = 0; i <= nu; i++) {
      pts[i] = [];
      const u = uMin + (i / nu) * (uMax - uMin);
      for (let j = 0; j <= nv; j++) {
        const v = vMin + (j / nv) * (vMax - vMin);
        const res = fn(u, v);
        if (!res || !Number.isFinite(res[0]) || !Number.isFinite(res[1]) || !Number.isFinite(res[2])) {
          pts[i][j] = null;
        } else {
          const p = proj(res[0], res[1], res[2]);
          pts[i][j] = { ...p, x: res[0], y: res[1], z: res[2] };
        }
      }
    }
    for (let i = 0; i < nu; i++) {
      for (let j = 0; j < nv; j++) {
        const a = pts[i][j], b = pts[i + 1][j], c = pts[i + 1][j + 1], d = pts[i][j + 1];
        if (!a || !b || !c || !d) continue;
        const depth = (a.depth + b.depth + c.depth + d.depth) * 0.25;
        const zAvg = (a.z + b.z + c.z + d.z) * 0.25;
        const t = (zAvg - zMin) / Math.max(1e-6, zMax - zMin);
        quads.push({ a, b, c, d, depth, color: customColor ? customColor(t) : heightColor(t, alpha) });
      }
    }
    quads.sort((p, q) => p.depth - q.depth);
    ctx.lineWidth = 0.55;
    ctx.strokeStyle = T.surfaceStroke;
    for (const q of quads) {
      ctx.fillStyle = q.color;
      ctx.beginPath();
      ctx.moveTo(q.a.px, q.a.py);
      ctx.lineTo(q.b.px, q.b.py);
      ctx.lineTo(q.c.px, q.c.py);
      ctx.lineTo(q.d.px, q.d.py);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  /* Contour plotter (Marching Squares) for any implicit equation F(x,y) = 0 */
  function drawImplicitContour(ctx, coord, fn, level, color, lineWidth = 2.2, dashed = false, nx = 90, ny = 90) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    if (dashed) ctx.setLineDash([6, 5]);
    const dx = (coord.xMax - coord.xMin) / nx;
    const dy = (coord.yMax - coord.yMin) / ny;
    const vals = [];
    for (let i = 0; i <= nx; i++) {
      vals[i] = [];
      const x = coord.xMin + i * dx;
      for (let j = 0; j <= ny; j++) {
        const y = coord.yMin + j * dy;
        vals[i][j] = fn(x, y) - level;
      }
    }
    ctx.beginPath();
    for (let i = 0; i < nx; i++) {
      const x0 = coord.xMin + i * dx;
      const x1 = x0 + dx;
      for (let j = 0; j < ny; j++) {
        const y0 = coord.yMin + j * dy;
        const y1 = y0 + dy;
        const v00 = vals[i][j], v10 = vals[i + 1][j], v11 = vals[i + 1][j + 1], v01 = vals[i][j + 1];
        if (!Number.isFinite(v00) || !Number.isFinite(v10) || !Number.isFinite(v11) || !Number.isFinite(v01)) continue;
        const pts = [];
        if (v00 * v10 < 0) pts.push([x0 + (dx * Math.abs(v00)) / (Math.abs(v00) + Math.abs(v10)), y0]);
        if (v10 * v11 < 0) pts.push([x1, y0 + (dy * Math.abs(v10)) / (Math.abs(v10) + Math.abs(v11))]);
        if (v11 * v01 < 0) pts.push([x0 + (dx * Math.abs(v01)) / (Math.abs(v01) + Math.abs(v11)), y1]);
        if (v01 * v00 < 0) pts.push([x0, y0 + (dy * Math.abs(v00)) / (Math.abs(v00) + Math.abs(v01))]);
        if (pts.length >= 2) {
          ctx.moveTo(coord.tx(pts[0][0]), coord.ty(pts[0][1]));
          ctx.lineTo(coord.tx(pts[1][0]), coord.ty(pts[1][1]));
        }
        if (pts.length === 4) {
          ctx.moveTo(coord.tx(pts[2][0]), coord.ty(pts[2][1]));
          ctx.lineTo(coord.tx(pts[3][0]), coord.ty(pts[3][1]));
        }
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  /* =========================================================================
     LAB 1: Unidad 1 — Explorador de Dominio y Topología (Bola abierta interactiva)
     ========================================================================= */
  function mountU1Domain(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 1.1</span>
          <h4>Explorador de Dominio y Topología en $\\mathbb{R}^2$</h4>
        </div>
        <div class="graph-controls-inline">
          <select class="g-select" data-role="fn">
            <option value="ej1">Ej. 1.1: ln(4 - x² - y²) / √(y - x²)  [Abierto]</option>
            <option value="parcial">Parcial Ej. 1: √(9 - x² - y²) + ln(x + y)  [Ni abierto ni cerrado]</option>
          </select>
        </div>
      </div>
      <div class="graph-body graph-split">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv"></canvas>
          <div class="graph-hint">Mové el cursor sobre el plano para probar puntos interiores, frontera y exteriores con la bola abierta $B(P_0, r)$.</div>
        </div>
        <div class="graph-side">
          <label class="g-slider-label">
            Radio de bola abierta $r$: <strong data-role="rval">0.35</strong>
            <input type="range" min="0.12" max="0.85" step="0.01" value="0.35" data-role="r" />
          </label>
          <div class="graph-readout" data-role="info"></div>
          <div class="graph-legend">
            <div><span class="dot" style="background:#0f766e"></span> Región del dominio $D_f$</div>
            <div><span class="line-solid"></span> Frontera incluida ($\\le, \\ge$)</div>
            <div><span class="line-dashed"></span> Frontera excluida ($&lt;, &gt;$)</div>
          </div>
        </div>
      </div>
    `;
    const cv = el.querySelector('[data-role="cv"]');
    const sel = el.querySelector('[data-role="fn"]');
    const rInput = el.querySelector('[data-role="r"]');
    const rVal = el.querySelector('[data-role="rval"]');
    const info = el.querySelector('[data-role="info"]');
    let probe = { x: 0.0, y: 1.0 };

    const specs = {
      ej1: {
        range: [-3.2, 3.2, -2.5, 3.2],
        inside: (x, y) => x * x + y * y < 4 && y > x * x,
        strictInside: (x, y) => x * x + y * y < 4 - 1e-4 && y > x * x + 1e-4,
        onBoundary: (x, y) =>
          (Math.abs(x * x + y * y - 4) < 0.14 && y >= x * x - 0.1) ||
          (Math.abs(y - x * x) < 0.1 && x * x + y * y <= 4 + 0.15),
        evalFn: (x, y) => Math.log(4 - x * x - y * y) / Math.sqrt(y - x * x),
        topo: "Abierto, Acotado, No cerrado",
        draw: (ctx, c, T) => {
          // Shade domain
          ctx.save();
          ctx.fillStyle = T.primarySoft;
          const xInt = Math.sqrt((-1 + Math.sqrt(17)) / 2);
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const x = -xInt + (2 * xInt * i) / 80;
            const y = x * x;
            if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
            else ctx.lineTo(c.tx(x), c.ty(y));
          }
          for (let i = 80; i >= 0; i--) {
            const x = -xInt + (2 * xInt * i) / 80;
            const y = Math.sqrt(Math.max(0, 4 - x * x));
            ctx.lineTo(c.tx(x), c.ty(y));
          }
          ctx.closePath();
          ctx.fill();

          // Dashed circle x^2+y^2=4
          ctx.strokeStyle = T.primary;
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.ellipse(c.tx(0), c.ty(0), 2 * c.sx, 2 * c.sy, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Dashed parabola y=x^2
          ctx.strokeStyle = T.secondary;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const x = -1.8 + (3.6 * i) / 100;
            const y = x * x;
            if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
            else ctx.lineTo(c.tx(x), c.ty(y));
          }
          ctx.stroke();
          ctx.setLineDash([]);

          // Intersection dots (open circles)
          const yInt = xInt * xInt;
          [[-xInt, yInt], [xInt, yInt]].forEach(([ix, iy]) => {
            ctx.fillStyle = T.bg;
            ctx.strokeStyle = T.danger;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(c.tx(ix), c.ty(iy), 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
          ctx.restore();
        },
      },
      parcial: {
        range: [-3.8, 3.8, -3.8, 3.8],
        inside: (x, y) => x * x + y * y <= 9 + 1e-6 && x + y > 0,
        strictInside: (x, y) => x * x + y * y < 9 - 1e-4 && x + y > 1e-4,
        onBoundary: (x, y) =>
          (Math.abs(x * x + y * y - 9) < 0.25 && x + y >= -0.1) ||
          (Math.abs(x + y) < 0.14 && x * x + y * y <= 9.2),
        evalFn: (x, y) => Math.sqrt(Math.max(0, 9 - x * x - y * y)) + Math.log(x + y),
        topo: "Acotado, Ni abierto ni cerrado",
        draw: (ctx, c, T) => {
          ctx.save();
          ctx.fillStyle = T.primarySoft;
          ctx.beginPath();
          // Semicircle x+y > 0 inside r=3: angle from -pi/4 to 3pi/4
          for (let i = 0; i <= 90; i++) {
            const a = -Math.PI / 4 + (Math.PI * i) / 90;
            const x = 3 * Math.cos(a), y = 3 * Math.sin(a);
            if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
            else ctx.lineTo(c.tx(x), c.ty(y));
          }
          ctx.closePath();
          ctx.fill();

          // Solid arc on circle
          ctx.strokeStyle = T.primary;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let i = 0; i <= 90; i++) {
            const a = -Math.PI / 4 + (Math.PI * i) / 90;
            const x = 3 * Math.cos(a), y = 3 * Math.sin(a);
            if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
            else ctx.lineTo(c.tx(x), c.ty(y));
          }
          ctx.stroke();

          // Dashed diameter y = -x
          ctx.strokeStyle = T.danger;
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 5]);
          const d = 3 / Math.SQRT2;
          ctx.beginPath();
          ctx.moveTo(c.tx(-3.5), c.ty(3.5));
          ctx.lineTo(c.tx(3.5), c.ty(-3.5));
          ctx.stroke();
          ctx.setLineDash([]);
          [[-d, d], [d, -d]].forEach(([ix, iy]) => {
            ctx.fillStyle = T.bg;
            ctx.strokeStyle = T.danger;
            ctx.beginPath();
            ctx.arc(c.tx(ix), c.ty(iy), 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
          ctx.restore();
        },
      },
    };

    function redraw() {
      const sp = specs[sel.value];
      const T = getTheme();
      const { ctx, w, h } = setupCanvas(cv, 460, 340);
      const c = makeCoord2D(w, h, sp.range[0], sp.range[1], sp.range[2], sp.range[3], 32);
      drawGrid2D(ctx, c, w, h, 1);
      sp.draw(ctx, c, T);

      const r = parseFloat(rInput.value);
      rVal.textContent = r.toFixed(2);

      // Test whether entire open ball B(probe, r) is inside domain
      let hasIn = false, hasOut = false;
      for (let i = 0; i < 48; i++) {
        const a = (2 * Math.PI * i) / 48;
        for (const frac of [0.25, 0.6, 0.96]) {
          const px = probe.x + r * frac * Math.cos(a);
          const py = probe.y + r * frac * Math.sin(a);
          if (sp.inside(px, py)) hasIn = true;
          else hasOut = true;
        }
      }
      const inD = sp.inside(probe.x, probe.y);
      const cls = sp.onBoundary(probe.x, probe.y)
        ? { label: "Punto FRONTERA (∂D)", color: T.accent, desc: "Toda bola abierta contiene puntos de D y de Dᶜ." }
        : inD
        ? { label: "Punto INTERIOR (int D)", color: T.success, desc: hasOut ? "Achicá el radio r para que la bola quede 100% contenida en D." : "¡La bola B(P₀, r) está totalmente contenida en D!" }
        : { label: "Punto EXTERIOR", color: T.danger, desc: "No pertenece al dominio de la función." };

      // Draw open ball
      ctx.save();
      ctx.strokeStyle = cls.color;
      ctx.fillStyle = cls.color;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.ellipse(c.tx(probe.x), c.ty(probe.y), r * c.sx, r * c.sy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.95;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(c.tx(probe.x), c.ty(probe.y), 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const fVal = inD ? sp.evalFn(probe.x, probe.y).toFixed(3) : "No definida";
      info.innerHTML = `
        <div><strong>Clasificación del dominio:</strong> ${sp.topo}</div>
        <div><strong>Punto probado P₀:</strong> (${probe.x.toFixed(2)}, ${probe.y.toFixed(2)})</div>
        <div><strong>Estado:</strong> <span style="color:${cls.color};font-weight:700">${cls.label}</span></div>
        <div><strong>Valor f(P₀):</strong> ${fVal}</div>
        <div class="graph-note">${cls.desc}</div>
      `;
    }

    cv.addEventListener("mousemove", (e) => {
      const rect = cv.getBoundingClientRect();
      const sp = specs[sel.value];
      const c = makeCoord2D(460, 340, sp.range[0], sp.range[1], sp.range[2], sp.range[3], 32);
      const px = ((e.clientX - rect.left) / rect.width) * 460;
      const py = ((e.clientY - rect.top) / rect.height) * 340;
      probe.x = Math.max(sp.range[0], Math.min(sp.range[1], c.ix(px)));
      probe.y = Math.max(sp.range[2], Math.min(sp.range[3], c.iy(py)));
      redraw();
    });
    sel.addEventListener("change", () => {
      probe = sel.value === "ej1" ? { x: 0, y: 1 } : { x: 1, y: 1 };
      redraw();
    });
    rInput.addEventListener("input", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 2: Unidad 1 — Visor 3D Rotable de Cuádricas + Curvas de Nivel
     ========================================================================= */
  function mountU1Quadrics(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico 3D Interactivo 1.2</span>
          <h4>Atlas 3D de Superficies Cuádricas y Curvas de Nivel</h4>
        </div>
        <div class="graph-controls-inline">
          <select class="g-select" data-role="surf">
            <option value="parab">Paraboloide elíptico: z = x² + y²</option>
            <option value="saddle">Paraboloide hiperbólico (silla): z = x² - y²</option>
            <option value="semiellip">Semielipsoide (Ej. 1.2a): z = √(9 - x² - 9y²)</option>
            <option value="cone">Semicono superior: z = √(x² + y²)</option>
            <option value="hyper1">Hiperboloide 1 hoja (Ej. 1.2b): x²/4 - y² + z²/4 = 1</option>
          </select>
        </div>
      </div>
      <div class="graph-body graph-dual">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv3d"></canvas>
          <div class="graph-hint">Arrastrá con el mouse sobre la figura 3D para rotarla.</div>
        </div>
        <div class="graph-canvas-wrap">
          <canvas data-role="cv2d"></canvas>
          <label class="g-slider-label" style="margin-top:8px">
            Nivel de corte <span data-role="klabel">z = k</span>: <strong data-role="kval">1.00</strong>
            <input type="range" min="-2" max="3" step="0.1" value="1" data-role="k" />
          </label>
          <div class="graph-readout" data-role="desc"></div>
        </div>
      </div>
    `;
    const cv3d = el.querySelector('[data-role="cv3d"]');
    const cv2d = el.querySelector('[data-role="cv2d"]');
    const sel = el.querySelector('[data-role="surf"]');
    const kInput = el.querySelector('[data-role="k"]');
    const kVal = el.querySelector('[data-role="kval"]');
    const kLabel = el.querySelector('[data-role="klabel"]');
    const desc = el.querySelector('[data-role="desc"]');
    const state = { yaw: 0.65, pitch: 0.48 };

    const catalog = {
      parab: {
        kRange: [0, 3.6, 1.2],
        kLbl: "z = k",
        info: "Curvas de nivel: circunferencias x² + y² = k (para k ≥ 0). Trazas verticales: parábolas.",
        mesh: (ctx, proj) => drawSurfaceMesh(ctx, proj, (x, y) => [x, y, x * x + y * y], -1.6, 1.6, -1.6, 1.6, 20, 20, 0, 4.5, 0.85),
        zScale: 0.55, scale: 68, center: [0, 0, 1.4],
        contour2D: (x, y) => x * x + y * y,
        levels: [0.25, 0.75, 1.5, 2.5, 3.5],
        box2d: [-2.4, 2.4, -2.4, 2.4],
        x2d: "x", y2d: "y",
        slice3D: (k) => {
          if (k <= 0) return [];
          const r = Math.sqrt(k);
          return Array.from({ length: 65 }, (_, i) => {
            const a = (2 * Math.PI * i) / 64;
            return [r * Math.cos(a), r * Math.sin(a), k];
          });
        },
      },
      saddle: {
        kRange: [-2.2, 2.2, 0.8],
        kLbl: "z = k",
        info: "Curvas de nivel: hipérbolas x² - y² = k (y dos rectas y = ±x en k = 0). Silla de montar en (0,0).",
        mesh: (ctx, proj) => drawSurfaceMesh(ctx, proj, (x, y) => [x, y, x * x - y * y], -1.6, 1.6, -1.6, 1.6, 20, 20, -2.6, 2.6, 0.85),
        zScale: 0.65, scale: 68, center: [0, 0, 0],
        contour2D: (x, y) => x * x - y * y,
        levels: [-2, -1, 0, 1, 2],
        box2d: [-2.2, 2.2, -2.2, 2.2],
        x2d: "x", y2d: "y",
        slice3D: () => [],
      },
      semiellip: {
        kRange: [0.2, 2.9, 1.8],
        kLbl: "z = k",
        info: "Dominio elíptico x²/9 + y² ≤ 1. Curvas de nivel: elipses concéntricas x² + 9y² = 9 - k².",
        mesh: (ctx, proj) =>
          drawSurfaceMesh(ctx, proj, (r, a) => {
            const x = 3 * r * Math.cos(a);
            const y = 1 * r * Math.sin(a);
            const z = 3 * Math.sqrt(Math.max(0, 1 - r * r));
            return [x, y, z];
          }, 0.02, 1, 0, Math.PI * 2, 14, 28, 0, 3, 0.88),
        zScale: 0.65, scale: 48, center: [0, 0, 1.2],
        contour2D: (x, y) => {
          const v = 9 - x * x - 9 * y * y;
          return v >= 0 ? Math.sqrt(v) : -1;
        },
        levels: [0.3, 1.0, 1.8, 2.4, 2.8],
        box2d: [-3.4, 3.4, -1.8, 1.8],
        x2d: "x", y2d: "y",
        slice3D: (k) => {
          if (k < 0 || k > 3) return [];
          const rad = Math.sqrt(Math.max(0, 1 - (k * k) / 9));
          return Array.from({ length: 65 }, (_, i) => {
            const a = (2 * Math.PI * i) / 64;
            return [3 * rad * Math.cos(a), rad * Math.sin(a), k];
          });
        },
      },
      cone: {
        kRange: [0.2, 2.2, 1.2],
        kLbl: "z = k",
        info: "Semicono superior z = √(x² + y²). No diferenciable en el vértice (0,0). Nivel: circunferencias de radio k.",
        mesh: (ctx, proj) =>
          drawSurfaceMesh(ctx, proj, (r, a) => [r * Math.cos(a), r * Math.sin(a), r], 0.02, 2.1, 0, Math.PI * 2, 14, 28, 0, 2.2, 0.86),
        zScale: 0.85, scale: 62, center: [0, 0, 0.9],
        contour2D: (x, y) => Math.hypot(x, y),
        levels: [0.4, 0.8, 1.2, 1.6, 2.0],
        box2d: [-2.4, 2.4, -2.4, 2.4],
        x2d: "x", y2d: "y",
        slice3D: (k) => {
          if (k <= 0) return [];
          return Array.from({ length: 65 }, (_, i) => {
            const a = (2 * Math.PI * i) / 64;
            return [k * Math.cos(a), k * Math.sin(a), k];
          });
        },
      },
      hyper1: {
        kRange: [-1.5, 1.5, 0.0],
        kLbl: "corte y = k (plano xz)",
        info: "Hiperboloide de 1 hoja de eje y. Cortes y = k: circunferencias x² + z² = 4(1 + k²) (radio mínimo 2 en y = 0).",
        mesh: (ctx, proj) =>
          drawSurfaceMesh(ctx, proj, (y, a) => {
            const R = 2 * Math.sqrt(1 + y * y);
            return [R * Math.cos(a), y, R * Math.sin(a)];
          }, -1.3, 1.3, 0, Math.PI * 2, 16, 28, -3.3, 3.3, 0.82),
        zScale: 0.72, scale: 36, center: [0, 0, 0],
        contour2D: (x, z) => Math.sqrt(Math.max(0, (x * x + z * z) / 4 - 1)),
        levels: [0.05, 0.5, 1.0, 1.4],
        box2d: [-4.2, 4.2, -4.2, 4.2],
        x2d: "x", y2d: "z",
        slice3D: (k) => {
          const R = 2 * Math.sqrt(1 + k * k);
          return Array.from({ length: 65 }, (_, i) => {
            const a = (2 * Math.PI * i) / 64;
            return [R * Math.cos(a), k, R * Math.sin(a)];
          });
        },
      },
    };

    function syncRange() {
      const sp = catalog[sel.value];
      kInput.min = sp.kRange[0];
      kInput.max = sp.kRange[1];
      kInput.value = sp.kRange[2];
      kLabel.textContent = sp.kLbl;
    }

    function redraw() {
      const sp = catalog[sel.value];
      const T = getTheme();
      const k = parseFloat(kInput.value);
      kVal.textContent = k.toFixed(2);
      desc.textContent = sp.info;

      // 3D panel
      const { ctx, w, h } = setupCanvas(cv3d, 380, 320);
      ctx.fillStyle = T.bg;
      ctx.fillRect(0, 0, w, h);
      const proj = createProjector3D(w, h, state.yaw, state.pitch, sp.scale, sp.zScale, sp.center);
      drawAxes3D(ctx, proj, 2.5);
      sp.mesh(ctx, proj);

      // Draw active 3D slice curve
      const slice = sp.slice3D(k);
      if (slice.length > 1) {
        ctx.save();
        ctx.strokeStyle = T.danger;
        ctx.lineWidth = 3;
        ctx.beginPath();
        slice.forEach((pt, idx) => {
          const p = proj(pt[0], pt[1], pt[2]);
          if (idx === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        });
        ctx.stroke();
        ctx.restore();
      }

      // 2D Contour panel
      const { ctx: ctx2, w: w2, h: h2 } = setupCanvas(cv2d, 320, 230);
      const b = sp.box2d;
      const c2 = makeCoord2D(w2, h2, b[0], b[1], b[2], b[3], 28);
      drawGrid2D(ctx2, c2, w2, h2, 1, sp.x2d, sp.y2d);
      if (sel.value === "hyper1") {
        // Explicit circles for y=k slices
        [0, 0.5, 1.0, 1.4].forEach((lv) => {
          const R = 2 * Math.sqrt(1 + lv * lv);
          ctx2.strokeStyle = T.secondary;
          ctx2.lineWidth = 1.2;
          ctx2.beginPath();
          ctx2.ellipse(c2.tx(0), c2.ty(0), R * c2.sx, R * c2.sy, 0, 0, Math.PI * 2);
          ctx2.stroke();
        });
        const Rk = 2 * Math.sqrt(1 + k * k);
        ctx2.strokeStyle = T.danger;
        ctx2.lineWidth = 2.6;
        ctx2.beginPath();
        ctx2.ellipse(c2.tx(0), c2.ty(0), Rk * c2.sx, Rk * c2.sy, 0, 0, Math.PI * 2);
        ctx2.stroke();
      } else {
        sp.levels.forEach((lv) => drawImplicitContour(ctx2, c2, sp.contour2D, lv, T.secondary, 1.2));
        drawImplicitContour(ctx2, c2, sp.contour2D, k, T.danger, 2.7);
      }
    }

    syncRange();
    attachDrag3D(cv3d, state, redraw);
    sel.addEventListener("change", () => { syncRange(); redraw(); });
    kInput.addEventListener("input", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 3: Unidad 2 — Límites Dobles y Trayectorias (Radiales vs. Parábolas)
     ========================================================================= */
  function mountU2Limits(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 2.1</span>
          <h4>Límites Dobles: Rectas Radiales vs. Trayectorias Curvas</h4>
        </div>
        <div class="graph-controls-inline">
          <select class="g-select" data-role="fn">
            <option value="parabTrap">f(x,y) = x²y / (x⁴ + y²) — ¡Radiales = 0, Parábolas ≠ 0!</option>
            <option value="radialTrap">f(x,y) = xy / (x² + y²) — Iterados = 0, Radiales ≠ 0</option>
            <option value="exists">f(x,y) = (x²y - y³)/(x² + y²) — SÍ existe límite = 0</option>
          </select>
        </div>
      </div>
      <div class="graph-body graph-dual">
        <div class="graph-canvas-wrap">
          <canvas data-role="cvMap"></canvas>
          <div class="graph-hint">Mapa de calor de $f(x,y)$ cerca de $(0,0)$ con recta radial $y=mx$ (azul) y parábola $y=kx^2$ (rojo).</div>
        </div>
        <div class="graph-canvas-wrap">
          <canvas data-role="cvProf"></canvas>
          <div class="graph-sliders-row">
            <label class="g-slider-label">Pendiente radial $m$: <strong data-role="mval">1.0</strong>
              <input type="range" min="-2.5" max="2.5" step="0.1" value="1" data-role="m" />
            </label>
            <label class="g-slider-label">Parábola $y = k x^2$, $k$: <strong data-role="kval">1.0</strong>
              <input type="range" min="-2.5" max="2.5" step="0.1" value="1" data-role="k" />
            </label>
          </div>
          <div class="graph-readout" data-role="info"></div>
        </div>
      </div>
    `;
    const cvMap = el.querySelector('[data-role="cvMap"]');
    const cvProf = el.querySelector('[data-role="cvProf"]');
    const sel = el.querySelector('[data-role="fn"]');
    const mIn = el.querySelector('[data-role="m"]');
    const kIn = el.querySelector('[data-role="k"]');
    const mVal = el.querySelector('[data-role="mval"]');
    const kVal = el.querySelector('[data-role="kval"]');
    const info = el.querySelector('[data-role="info"]');

    const fns = {
      parabTrap: {
        f: (x, y) => (x * x * y) / (x ** 4 + y * y + 1e-12),
        limRadial: () => 0,
        limParab: (k) => k / (1 + k * k),
        verdict: "NO existe límite doble: aunque todas las rectas dan 0, por y = kx² da k/(1+k²).",
      },
      radialTrap: {
        f: (x, y) => (x * y) / (x * x + y * y + 1e-12),
        limRadial: (m) => m / (1 + m * m),
        limParab: () => 0,
        verdict: "NO existe límite doble: los iterados dan 0, pero las rectas y = mx dan m/(1+m²).",
      },
      exists: {
        f: (x, y) => (x * x * y - y ** 3) / (x * x + y * y + 1e-12),
        limRadial: () => 0,
        limParab: () => 0,
        verdict: "SÍ existe límite doble = 0: demostrado por acotación |f(x,y)| ≤ |y| → 0.",
      },
    };

    function redraw() {
      const spec = fns[sel.value];
      const T = getTheme();
      const m = parseFloat(mIn.value);
      const k = parseFloat(kIn.value);
      mVal.textContent = m.toFixed(1);
      kVal.textContent = k.toFixed(1);

      // Left: Heatmap + paths
      const { ctx, w, h } = setupCanvas(cvMap, 340, 290);
      const c = makeCoord2D(w, h, -1.2, 1.2, -1.2, 1.2, 30);
      drawGrid2D(ctx, c, w, h, 0.5);

      const N = 46;
      const cellW = (w - 2 * c.pad) / N;
      const cellH = (h - 2 * c.pad) / N;
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const x = c.xMin + ((i + 0.5) / N) * (c.xMax - c.xMin);
          const y = c.yMax - ((j + 0.5) / N) * (c.yMax - c.yMin);
          const v = Math.max(-0.6, Math.min(0.6, spec.f(x, y)));
          const t = (v + 0.6) / 1.2;
          ctx.fillStyle = heightColor(t, 0.55);
          ctx.fillRect(c.pad + i * cellW, c.pad + j * cellH, cellW + 0.6, cellH + 0.6);
        }
      }

      // Draw line y = mx
      ctx.save();
      ctx.beginPath();
      ctx.rect(c.pad, c.pad, w - 2 * c.pad, h - 2 * c.pad);
      ctx.clip();
      ctx.strokeStyle = T.secondary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(c.tx(-1.2), c.ty(-1.2 * m));
      ctx.lineTo(c.tx(1.2), c.ty(1.2 * m));
      ctx.stroke();

      // Draw parabola y = k x^2
      ctx.strokeStyle = T.danger;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const x = -1.2 + (2.4 * i) / 100;
        const y = k * x * x;
        if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
        else ctx.lineTo(c.tx(x), c.ty(y));
      }
      ctx.stroke();
      ctx.restore();

      // Origin marker
      ctx.fillStyle = T.bg;
      ctx.strokeStyle = T.text;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(c.tx(0), c.ty(0), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Right: 1D profile as x -> 0
      const { ctx: cp, w: wp, h: hp } = setupCanvas(cvProf, 340, 210);
      const c2 = makeCoord2D(wp, hp, -1.0, 1.0, -0.75, 0.75, 30);
      drawGrid2D(cp, c2, wp, hp, 0.5, "x", "f");

      const plot1D = (fn1, color) => {
        cp.strokeStyle = color;
        cp.lineWidth = 2.4;
        cp.beginPath();
        let started = false;
        for (let i = 0; i <= 160; i++) {
          const x = -1.0 + (2.0 * i) / 160;
          if (Math.abs(x) < 0.015) { started = false; continue; }
          const y = Math.max(-0.74, Math.min(0.74, fn1(x)));
          if (!started) { cp.moveTo(c2.tx(x), c2.ty(y)); started = true; }
          else cp.lineTo(c2.tx(x), c2.ty(y));
        }
        cp.stroke();
      };
      plot1D((x) => spec.f(x, m * x), T.secondary);
      plot1D((x) => spec.f(x, k * x * x), T.danger);

      const lr = spec.limRadial(m);
      const lp = spec.limParab(k);
      // Hollow limit dots at x=0
      [[lr, T.secondary], [lp, T.danger]].forEach(([lv, col]) => {
        cp.fillStyle = T.bg;
        cp.strokeStyle = col;
        cp.lineWidth = 2.4;
        cp.beginPath();
        cp.arc(c2.tx(0), c2.ty(lv), 5, 0, Math.PI * 2);
        cp.fill();
        cp.stroke();
      });

      info.innerHTML = `
        <div><span style="color:${T.secondary};font-weight:700">● Recta y = ${m.toFixed(1)}x:</span> límite = <strong>${lr.toFixed(3)}</strong></div>
        <div><span style="color:${T.danger};font-weight:700">● Parábola y = ${k.toFixed(1)}x²:</span> límite = <strong>${lp.toFixed(3)}</strong></div>
        <div class="graph-note">${spec.verdict}</div>
      `;
    }

    sel.addEventListener("change", redraw);
    mIn.addEventListener("input", redraw);
    kIn.addEventListener("input", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 4: Unidad 3 — Gradiente, Derivada Direccional y Plano Tangente 3D
     ========================================================================= */
  function mountU3Gradient(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 3.1</span>
          <h4>Gradiente $\\nabla f(P_0)$, Derivada Direccional y Plano Tangente (Ej. 1.9)</h4>
        </div>
      </div>
      <div class="graph-body graph-dual">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv2d"></canvas>
          <label class="g-slider-label" style="margin-top:8px">
            Ángulo del versor $\\hat{u}(\\theta)$: <strong data-role="aval">30°</strong>
            <input type="range" min="0" max="360" step="2" value="30" data-role="ang" />
          </label>
          <div class="graph-readout" data-role="info"></div>
        </div>
        <div class="graph-canvas-wrap">
          <canvas data-role="cv3d"></canvas>
          <div class="graph-hint">Vista 3D rotable de $z = \\sqrt{20 - x^2 - 7y^2}$ con su <strong>plano tangente</strong> $2x + 7y + 3z = 20$ en $Q_0(2,1,3)$.</div>
        </div>
      </div>
    `;
    const cv2d = el.querySelector('[data-role="cv2d"]');
    const cv3d = el.querySelector('[data-role="cv3d"]');
    const angIn = el.querySelector('[data-role="ang"]');
    const aVal = el.querySelector('[data-role="aval"]');
    const info = el.querySelector('[data-role="info"]');
    const state = { yaw: 0.72, pitch: 0.44 };

    // f(x,y) = sqrt(20 - x^2 - 7y^2) at P0 = (2, 1): f=3, grad=(-2/3, -7/3)
    const gx = -2 / 3, gy = -7 / 3;
    const gNorm = Math.hypot(gx, gy);

    function redraw() {
      const T = getTheme();
      const deg = parseFloat(angIn.value);
      const rad = (deg * Math.PI) / 180;
      const ux = Math.cos(rad), uy = Math.sin(rad);
      const du = gx * ux + gy * uy;
      aVal.textContent = `${deg}°`;

      // 2D Contour + Gradient + u
      const { ctx, w, h } = setupCanvas(cv2d, 350, 270);
      const c = makeCoord2D(w, h, -0.5, 4.6, -1.2, 2.2, 30);
      drawGrid2D(ctx, c, w, h, 1);

      const f2 = (x, y) => {
        const v = 20 - x * x - 7 * y * y;
        return v >= 0 ? Math.sqrt(v) : -1;
      };
      [1, 2, 3, 3.8, 4.3].forEach((lv) =>
        drawImplicitContour(ctx, c, f2, lv, lv === 3 ? T.primary : T.secondary, lv === 3 ? 2.4 : 1.1)
      );

      // Tangent to level curve at (2,1): perpendicular to (-2/3, -7/3) => dir (7, -2)
      const p0x = c.tx(2), p0y = c.ty(1);
      ctx.save();
      ctx.strokeStyle = T.muted;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(c.tx(2 - 1.4), c.ty(1 + 0.4));
      ctx.lineTo(c.tx(2 + 1.4), c.ty(1 - 0.4));
      ctx.stroke();
      ctx.restore();

      // Gradient arrow (scaled cleanly for visibility)
      const sc = 0.6;
      drawArrow2D(ctx, p0x, p0y, c.tx(2 + gx * sc), c.ty(1 + gy * sc), T.danger, 2.8);
      // Unit vector u arrow
      drawArrow2D(ctx, p0x, p0y, c.tx(2 + ux * 1.1), c.ty(1 + uy * 1.1), T.accent, 2.6);

      ctx.fillStyle = T.text;
      ctx.beginPath();
      ctx.arc(p0x, p0y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "bold 11px system-ui, sans-serif";
      ctx.fillStyle = T.danger;
      ctx.fillText("∇f(2,1)", c.tx(2 + gx * sc) - 24, c.ty(1 + gy * sc) + 14);
      ctx.fillStyle = T.accent;
      ctx.fillText("û", c.tx(2 + ux * 1.25), c.ty(1 + uy * 1.25));

      let tag = "Crecimiento intermedio";
      if (du > gNorm - 0.08) tag = "★ MÁXIMO CRECIMIENTO (paralelo a ∇f)";
      else if (du < -gNorm + 0.08) tag = "★ MÁXIMO DECRECIMIENTO (opuesto a ∇f)";
      else if (Math.abs(du) < 0.12) tag = "★ DERIVADA NULA (û ⊥ ∇f, tangente a la curva de nivel)";

      info.innerHTML = `
        <div><strong>∇f(2,1)</strong> = (-2/3, -7/3) &nbsp;|&nbsp; <strong>‖∇f‖</strong> = ${gNorm.toFixed(3)}</div>
        <div><strong>û</strong> = (${ux.toFixed(2)}, ${uy.toFixed(2)}) &nbsp;|&nbsp; <strong>D_û f(2,1)</strong> = <span style="color:${du >= 0 ? T.success : T.danger};font-weight:700">${du.toFixed(3)}</span></div>
        <div class="graph-note">${tag}</div>
      `;

      // 3D Surface + Tangent plane
      const { ctx: c3, w: w3, h: h3 } = setupCanvas(cv3d, 360, 310);
      c3.fillStyle = T.bg;
      c3.fillRect(0, 0, w3, h3);
      const proj = createProjector3D(w3, h3, state.yaw, state.pitch, 42, 0.72, [0.8, 0.2, 2.0]);
      drawAxes3D(c3, proj, 3.8);

      // Surface z = sqrt(20 - x^2 - 7y^2)
      drawSurfaceMesh(c3, proj, (r, a) => {
        const x = Math.sqrt(20) * r * Math.cos(a);
        const y = Math.sqrt(20 / 7) * r * Math.sin(a);
        const z = Math.sqrt(Math.max(0, 20 * (1 - r * r)));
        return [x, y, z];
      }, 0.04, 0.96, -Math.PI * 0.2, Math.PI * 0.85, 13, 20, 0, 4.5, 0.72);

      // Tangent plane patch around (2,1,3)
      drawSurfaceMesh(c3, proj, (du2, dv2) => {
        const x = 2 + du2, y = 1 + dv2;
        const z = 3 - (2 / 3) * du2 - (7 / 3) * dv2;
        return [x, y, z];
      }, -1.2, 1.2, -0.7, 0.7, 5, 5, 0, 5, 0.52, () => "rgba(245, 158, 11, 0.42)");

      // Point Q0(2,1,3) and Normal vector (2/3, 7/3, 1)
      const q0 = proj(2, 1, 3);
      const qN = proj(2 + 0.67, 1 + 2.33 * 0.55, 3 + 1.0);
      drawArrow2D(c3, q0.px, q0.py, qN.px, qN.py, T.danger, 2.6);
      c3.fillStyle = T.text;
      c3.beginPath();
      c3.arc(q0.px, q0.py, 5, 0, Math.PI * 2);
      c3.fill();
      c3.font = "bold 11px system-ui, sans-serif";
      c3.fillText("Q₀(2,1,3)", q0.px + 8, q0.py - 6);
    }

    attachDrag3D(cv3d, state, redraw);
    angIn.addEventListener("input", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 5: Unidad 3 — Contraejemplo 3D: Continua con direccionales, NO diferenciable
     ========================================================================= */
  function mountU3Counterexample(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico 3D 3.2</span>
          <h4>¿Por qué $f(x,y) = \\frac{x^3 - y^3}{x^2 + y^2}$ NO es diferenciable en $(0,0)$? (Ej. 1.8)</h4>
        </div>
        <label class="g-check"><input type="checkbox" checked data-role="plane" /> Mostrar plano candidato $z = x - y$</label>
      </div>
      <div class="graph-body">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv3d"></canvas>
          <div class="graph-hint">Arrastrá para rotar. Aunque $f$ es continua y existen todas sus derivadas direccionales, la superficie se "arruga" en el origen y ningún plano puede aproximarla linealmente.</div>
        </div>
      </div>
    `;
    const cv = el.querySelector('[data-role="cv3d"]');
    const chk = el.querySelector('[data-role="plane"]');
    const state = { yaw: 0.78, pitch: 0.42 };

    function redraw() {
      const T = getTheme();
      const { ctx, w, h } = setupCanvas(cv, 520, 300);
      ctx.fillStyle = T.bg;
      ctx.fillRect(0, 0, w, h);
      const proj = createProjector3D(w, h, state.yaw, state.pitch, 68, 0.85, [0, 0, 0]);
      drawAxes3D(ctx, proj, 2.0);
      drawSurfaceMesh(ctx, proj, (r, a) => {
        const x = r * Math.cos(a), y = r * Math.sin(a);
        const z = r * (Math.cos(a) ** 3 - Math.sin(a) ** 3);
        return [x, y, z];
      }, 0.02, 1.6, 0, Math.PI * 2, 14, 34, -1.6, 1.6, 0.86);

      if (chk.checked) {
        drawSurfaceMesh(ctx, proj, (x, y) => [x, y, x - y], -1.3, 1.3, -1.3, 1.3, 6, 6, -2, 2, 0.3, () => "rgba(239, 68, 68, 0.25)");
      }
      const o = proj(0, 0, 0);
      ctx.fillStyle = T.danger;
      ctx.beginPath();
      ctx.arc(o.px, o.py, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    attachDrag3D(cv, state, redraw);
    chk.addEventListener("change", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 6: Unidad 4 — Teorema de la Función Implícita (2D Caja local + 3D Curva)
     ========================================================================= */
  function mountU4Implicit(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 4.1 (TP y Coloquio)</span>
          <h4>Teorema de la Función Implícita: Existencia Local, Fallo $F_y=0$ y Curva en $\\mathbb{R}^3$</h4>
        </div>
        <div class="graph-tabs" data-role="tabs">
          <button class="g-tab active" data-tab="circle">1) Circunferencia $x^2+y^2=4$</button>
          <button class="g-tab" data-tab="cubic">2) Ej. 2.1: $x^3+y^3-3xy=3$</button>
          <button class="g-tab" data-tab="curve3d">3) Ej. 2.4: Curva implícita 3D</button>
        </div>
      </div>
      <div class="graph-body graph-split">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv"></canvas>
          <div class="graph-hint" data-role="hint">Mové el punto $P_0$ sobre la curva para ver la caja local $I \\times J$ y qué pasa cuando $F_y(P_0) = 0$.</div>
        </div>
        <div class="graph-side">
          <div data-role="ctrlWrap">
            <label class="g-slider-label">
              Posición de $P_0$ (ángulo): <strong data-role="tval">90°</strong>
              <input type="range" min="0" max="360" step="5" value="90" data-role="ang" />
            </label>
          </div>
          <div class="graph-readout" data-role="info"></div>
        </div>
      </div>
    `;
    const cv = el.querySelector('[data-role="cv"]');
    const tabs = el.querySelectorAll(".g-tab");
    const angIn = el.querySelector('[data-role="ang"]');
    const tVal = el.querySelector('[data-role="tval"]');
    const ctrlWrap = el.querySelector('[data-role="ctrlWrap"]');
    const info = el.querySelector('[data-role="info"]');
    const hint = el.querySelector('[data-role="hint"]');
    let mode = "circle";
    const state3d = { yaw: 0.75, pitch: 0.42 };

    function redraw() {
      const T = getTheme();
      const { ctx, w, h } = setupCanvas(cv, 440, 330);

      if (mode === "circle") {
        ctrlWrap.style.display = "block";
        hint.textContent = "Probá llevar el ángulo a 0° o 180° (puntos (±2, 0)) para ver fallar la hipótesis Fy ≠ 0.";
        const c = makeCoord2D(w, h, -3.2, 3.2, -2.8, 2.8, 32);
        drawGrid2D(ctx, c, w, h, 1);

        // Circle x^2+y^2=4
        ctx.strokeStyle = T.primary;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(c.tx(0), c.ty(0), 2 * c.sx, 2 * c.sy, 0, 0, Math.PI * 2);
        ctx.stroke();

        const deg = parseFloat(angIn.value);
        tVal.textContent = `${deg}°`;
        const rad = (deg * Math.PI) / 180;
        const x0 = 2 * Math.cos(rad), y0 = 2 * Math.sin(rad);
        const Fx = 2 * x0, Fy = 2 * y0;
        const ok = Math.abs(Fy) > 0.22;

        // Local box I x J
        const bx = 0.55, by = 0.55;
        ctx.save();
        ctx.fillStyle = ok ? "rgba(22, 163, 74, 0.14)" : "rgba(220, 38, 38, 0.16)";
        ctx.strokeStyle = ok ? T.success : T.danger;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.fillRect(c.tx(x0 - bx), c.ty(y0 + by), 2 * bx * c.sx, 2 * by * c.sy);
        ctx.strokeRect(c.tx(x0 - bx), c.ty(y0 + by), 2 * bx * c.sx, 2 * by * c.sy);
        ctx.restore();

        // Tangent line
        ctx.save();
        ctx.strokeStyle = T.accent;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        if (Math.abs(Fy) > 0.05) {
          const slope = -Fx / Fy;
          ctx.moveTo(c.tx(x0 - 1.1), c.ty(y0 - 1.1 * slope));
          ctx.lineTo(c.tx(x0 + 1.1), c.ty(y0 + 1.1 * slope));
        } else {
          ctx.moveTo(c.tx(x0), c.ty(y0 - 1.3));
          ctx.lineTo(c.tx(x0), c.ty(y0 + 1.3));
        }
        ctx.stroke();
        ctx.restore();

        // Point P0
        ctx.fillStyle = ok ? T.success : T.danger;
        ctx.beginPath();
        ctx.arc(c.tx(x0), c.ty(y0), 5.5, 0, Math.PI * 2);
        ctx.fill();

        info.innerHTML = `
          <div><strong>Ecuación:</strong> F(x,y) = x² + y² - 4 = 0</div>
          <div><strong>P₀:</strong> (${x0.toFixed(2)}, ${y0.toFixed(2)})</div>
          <div><strong>F_x(P₀):</strong> ${Fx.toFixed(2)} &nbsp;|&nbsp; <strong>F_y(P₀):</strong> <span style="color:${ok ? T.success : T.danger};font-weight:700">${Fy.toFixed(2)}</span></div>
          <div><strong>φ'(x₀) = -F_x/F_y:</strong> ${Math.abs(Fy) > 0.05 ? (-Fx / Fy).toFixed(3) : "∞ (tangente vertical)"}</div>
          <div class="graph-note">${
            ok
              ? "✓ El TFI garantiza que dentro de la caja verde existe una ÚNICA función y = φ(x) de clase C¹."
              : "✗ F_y ≈ 0: el TFI NO garantiza y = φ(x). En la caja roja hay dos ramas hacia adentro y ninguna hacia afuera."
          }</div>
        `;
      } else if (mode === "cubic") {
        ctrlWrap.style.display = "none";
        hint.textContent = "Curva implícita x³ + y³ - 3xy = 3, recta tangente (naranja) y parábola de orden 2 con φ''(1) = -16/27 (violeta).";
        const c = makeCoord2D(w, h, -2.5, 3.2, -2.0, 3.2, 32);
        drawGrid2D(ctx, c, w, h, 1);
        drawImplicitContour(ctx, c, (x, y) => x ** 3 + y ** 3 - 3 * x * y - 3, 0, T.primary, 2.6, false, 110, 110);

        // Tangent line y = 2 + (1/3)(x - 1)
        ctx.strokeStyle = T.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.tx(-1.5), c.ty(2 + (-2.5) / 3));
        ctx.lineTo(c.tx(3.0), c.ty(2 + 2 / 3));
        ctx.stroke();

        // Taylor order 2 parabola: 2 + (1/3)(x-1) - (8/27)(x-1)^2
        ctx.save();
        ctx.strokeStyle = T.purple;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const x = -0.6 + (3.2 * i) / 80;
          const h1 = x - 1;
          const y = 2 + h1 / 3 - (8 / 27) * h1 * h1;
          if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
          else ctx.lineTo(c.tx(x), c.ty(y));
        }
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = T.danger;
        ctx.beginPath();
        ctx.arc(c.tx(1), c.ty(2), 5.5, 0, Math.PI * 2);
        ctx.fill();

        info.innerHTML = `
          <div><strong>Ej. 2.1:</strong> x³ + y³ - 3xy - 3 = 0 en P₀(1, 2)</div>
          <div><strong>F_y(1,2)</strong> = 9 ≠ 0 ⇒ ∃! y = φ(x) ∈ C¹</div>
          <div><strong>φ'(1)</strong> = 1/3 &nbsp;|&nbsp; <strong>φ''(1)</strong> = -16/27 ≈ -0.593</div>
          <div><strong>Recta tangente:</strong> y = ⅓x + ⁵⁄₃</div>
          <div class="graph-note">La curva violeta punteada usa φ''(1) < 0 y reproduce la concavidad hacia abajo alrededor de (1,2).</div>
        `;
      } else {
        ctrlWrap.style.display = "none";
        hint.textContent = "Arrastrá para rotar en 3D. Curva intersección de x²+y²+z²=6 y x+y-z=2 con ∇F, ∇G y vector tangente ∇F × ∇G.";
        ctx.fillStyle = T.bg;
        ctx.fillRect(0, 0, w, h);
        const proj = createProjector3D(w, h, state3d.yaw, state3d.pitch, 52, 0.9, [0, 0, 0]);
        drawAxes3D(ctx, proj, 3.0);

        // Wireframe-like translucent sphere r = sqrt(6)
        const R = Math.sqrt(6);
        drawSurfaceMesh(ctx, proj, (th, ph) => [
          R * Math.sin(ph) * Math.cos(th),
          R * Math.sin(ph) * Math.sin(th),
          R * Math.cos(ph),
        ], 0, Math.PI * 2, 0.15, Math.PI - 0.15, 22, 12, -R, R, 0.28, () => "rgba(37, 99, 235, 0.22)");

        // Plane z = x + y - 2
        drawSurfaceMesh(ctx, proj, (x, y) => [x, y, x + y - 2], -1.2, 2.6, -1.2, 2.6, 6, 6, -3, 3, 0.25, () => "rgba(245, 158, 11, 0.22)");

        // Exact intersection circle: center C = (2/3, 2/3, -2/3), radius = sqrt(6 - 4/3) = sqrt(14/3)
        // Orthonormal basis in plane x+y-z=0: e1 = (1,-1,0)/sqrt2, e2 = (1,1,2)/sqrt6
        const rc = Math.sqrt(14 / 3);
        ctx.strokeStyle = T.primary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const a = (2 * Math.PI * i) / 80;
          const x = 2 / 3 + rc * (Math.cos(a) / Math.SQRT2 + Math.sin(a) / Math.sqrt(6));
          const y = 2 / 3 + rc * (-Math.cos(a) / Math.SQRT2 + Math.sin(a) / Math.sqrt(6));
          const z = -2 / 3 + rc * ((2 * Math.sin(a)) / Math.sqrt(6));
          const p = proj(x, y, z);
          if (i === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.stroke();

        // Point P0(1,2,1), gradF=(2,4,2), gradG=(1,1,-1), vT=(3,-2,1)
        const p0 = proj(1, 2, 1);
        const pf = proj(1 + 0.6, 2 + 1.2, 1 + 0.6);
        const pg = proj(1 + 0.9, 2 + 0.9, 1 - 0.9);
        const vt1 = proj(1 - 0.55 * 3, 2 - 0.55 * -2, 1 - 0.55 * 1);
        const vt2 = proj(1 + 0.55 * 3, 2 + 0.55 * -2, 1 + 0.55 * 1);
        ctx.strokeStyle = T.danger;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(vt1.px, vt1.py);
        ctx.lineTo(vt2.px, vt2.py);
        ctx.stroke();

        drawArrow2D(ctx, p0.px, p0.py, pf.px, pf.py, T.secondary, 2.2);
        drawArrow2D(ctx, p0.px, p0.py, pg.px, pg.py, T.accent, 2.2);
        ctx.fillStyle = T.text;
        ctx.beginPath();
        ctx.arc(p0.px, p0.py, 5, 0, Math.PI * 2);
        ctx.fill();

        info.innerHTML = `
          <div><strong>Ej. 2.4:</strong> Esfera ∩ Plano en P₀(1, 2, 1)</div>
          <div><span style="color:${T.secondary};font-weight:700">→ ∇F(P₀)</span> = (2, 4, 2)</div>
          <div><span style="color:${T.accent};font-weight:700">→ ∇G(P₀)</span> = (1, 1, -1)</div>
          <div><span style="color:${T.danger};font-weight:700">— Recta tangente:</span> dir. (3, -2, 1) ∥ ∇F × ∇G</div>
          <div><strong>Jacobiano ∂(F,G)/∂(y,z)</strong> = -6 ≠ 0</div>
          <div class="graph-note">La curva es ortogonal tanto a ∇F como a ∇G simultáneamente.</div>
        `;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mode = btn.dataset.tab;
        redraw();
      });
    });
    angIn.addEventListener("input", redraw);
    attachDrag3D(cv, state3d, () => { if (mode === "curve3d") redraw(); });
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 7: Unidad 5 — Extremos Libres 3D, Punto Silla y Caso Dudoso H = 0
     ========================================================================= */
  function mountU5Extrema(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico 3D Interactivo 5.1</span>
          <h4>Superficies Críticas: Mínimos, Ensilladura y Caso Dudoso $H = 0$</h4>
        </div>
        <div class="graph-controls-inline">
          <select class="g-select" data-role="fn">
            <option value="ej3">Ej. 3.3: f(x,y) = x³ + y³ - 3xy  [Silla (0,0), Mín (1,1)]</option>
            <option value="ej4">Ej. 3.4: f(x,y) = x⁴ + y⁴ - 2(x-y)²  [H=0 en (0,0), 2 Mínimos]</option>
          </select>
        </div>
      </div>
      <div class="graph-body graph-split">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv3d"></canvas>
          <div class="graph-hint">Arrastrá para rotar en 3D. Puntos verdes = mínimos locales; punto rojo = punto de ensilladura.</div>
        </div>
        <div class="graph-side">
          <div class="graph-readout" data-role="info"></div>
        </div>
      </div>
    `;
    const cv = el.querySelector('[data-role="cv3d"]');
    const sel = el.querySelector('[data-role="fn"]');
    const info = el.querySelector('[data-role="info"]');
    const state = { yaw: 0.62, pitch: 0.45 };

    function redraw() {
      const T = getTheme();
      const { ctx, w, h } = setupCanvas(cv, 440, 320);
      ctx.fillStyle = T.bg;
      ctx.fillRect(0, 0, w, h);

      if (sel.value === "ej3") {
        const proj = createProjector3D(w, h, state.yaw, state.pitch, 72, 0.55, [0.4, 0.4, 0]);
        drawAxes3D(ctx, proj, 2.0);
        drawSurfaceMesh(ctx, proj, (x, y) => [x, y, x ** 3 + y ** 3 - 3 * x * y], -0.9, 1.8, -0.9, 1.8, 22, 22, -1.5, 3.5, 0.86);
        const pSilla = proj(0, 0, 0);
        const pMin = proj(1, 1, -1);
        ctx.fillStyle = T.danger;
        ctx.beginPath(); ctx.arc(pSilla.px, pSilla.py, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = T.success;
        ctx.beginPath(); ctx.arc(pMin.px, pMin.py, 6, 0, Math.PI * 2); ctx.fill();
        ctx.font = "bold 11px system-ui, sans-serif";
        ctx.fillStyle = T.danger; ctx.fillText("Silla (0,0,0)", pSilla.px + 8, pSilla.py - 6);
        ctx.fillStyle = T.success; ctx.fillText("Mín (1,1,-1)", pMin.px + 8, pMin.py + 14);
        info.innerHTML = `
          <div><strong>f(x,y) = x³ + y³ - 3xy</strong></div>
          <div><span style="color:${T.danger};font-weight:700">● P₁(0, 0):</span> H = -9 < 0 ⇒ <strong>Ensilladura</strong></div>
          <div><span style="color:${T.success};font-weight:700">● P₂(1, 1):</span> H = 27 > 0, f_xx = 6 > 0 ⇒ <strong>Mínimo local</strong> (f = -1)</div>
          <div class="graph-note">Observá cómo en (1,1) la superficie forma un pozo cerrado hacia arriba, mientras en (0,0) sube en una diagonal y baja en la otra.</div>
        `;
      } else {
        const proj = createProjector3D(w, h, state.yaw, state.pitch, 62, 0.14, [0, 0, -2]);
        drawAxes3D(ctx, proj, 2.2);
        const fn = (x, y) => x ** 4 + y ** 4 - 2 * (x - y) ** 2;
        drawSurfaceMesh(ctx, proj, (x, y) => [x, y, Math.min(12, fn(x, y))], -2.0, 2.0, -2.0, 2.0, 24, 24, -8.5, 10, 0.84);

        // Highlight curves y=x (rises) and y=-x (falls near 0)
        const drawCurve = (gen, col) => {
          ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath();
          for (let i = 0; i <= 60; i++) {
            const t = -1.7 + (3.4 * i) / 60;
            const [x, y] = gen(t);
            const p = proj(x, y, Math.min(12, fn(x, y)));
            if (i === 0) ctx.moveTo(p.px, p.py); else ctx.lineTo(p.px, p.py);
          }
          ctx.stroke();
        };
        drawCurve((t) => [t, t], T.accent);
        drawCurve((t) => [t, -t], T.purple);

        const s2 = Math.SQRT2;
        const p0 = proj(0, 0, 0), p1 = proj(s2, -s2, -8), p2 = proj(-s2, s2, -8);
        ctx.fillStyle = T.danger; ctx.beginPath(); ctx.arc(p0.px, p0.py, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = T.success;
        ctx.beginPath(); ctx.arc(p1.px, p1.py, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(p2.px, p2.py, 6, 0, Math.PI * 2); ctx.fill();

        info.innerHTML = `
          <div><strong>f(x,y) = x⁴ + y⁴ - 2(x - y)²</strong></div>
          <div><span style="color:${T.danger};font-weight:700">● (0, 0):</span> H = 0 (criterio no decide)</div>
          <div><span style="color:${T.accent};font-weight:700">— Recta y = x:</span> Δf = 2x⁴ > 0 (sube)</div>
          <div><span style="color:${T.purple};font-weight:700">— Recta y = -x:</span> Δf = 2x²(x²-4) < 0 (baja)</div>
          <div>⇒ <strong>Ensilladura en (0, 0)</strong></div>
          <div><span style="color:${T.success};font-weight:700">● (±√2, ∓√2):</span> Mínimos locales estrictos (f = -8)</div>
        `;
      }
    }

    attachDrag3D(cv, state, redraw);
    sel.addEventListener("change", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 8: Unidad 5 — Multiplicadores de Lagrange (Tangencia de Curvas de Nivel)
     ========================================================================= */
  function mountU5Lagrange(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 5.2</span>
          <h4>Geometría de Multiplicadores de Lagrange: $\\nabla f = \\lambda \\nabla g$</h4>
        </div>
        <div class="graph-tabs" data-role="tabs">
          <button class="g-tab active" data-tab="compact">1) Ej. 3.5: Elipses sobre círculo $x^2+y^2=4$</button>
          <button class="g-tab" data-tab="dist">2) Ej. 3.7: Distancia mínima a $y^2=4x$</button>
        </div>
      </div>
      <div class="graph-body graph-split">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv"></canvas>
          <div class="graph-hint" data-role="hint">Mové el slider de nivel $k$ para ver la tangencia exacta de la curva de nivel de $f$ con la restricción $g=0$.</div>
        </div>
        <div class="graph-side">
          <label class="g-slider-label">
            <span data-role="slbl">Nivel k de f(x,y) = k:</span> <strong data-role="sval">9.0</strong>
            <input type="range" min="-0.5" max="11" step="0.1" value="9" data-role="k" />
          </label>
          <div class="graph-quick-btns" data-role="presets"></div>
          <div class="graph-readout" data-role="info"></div>
        </div>
      </div>
    `;
    const cv = el.querySelector('[data-role="cv"]');
    const tabs = el.querySelectorAll(".g-tab");
    const kIn = el.querySelector('[data-role="k"]');
    const sLbl = el.querySelector('[data-role="slbl"]');
    const sVal = el.querySelector('[data-role="sval"]');
    const presets = el.querySelector('[data-role="presets"]');
    const info = el.querySelector('[data-role="info"]');
    let mode = "compact";

    function setupMode() {
      if (mode === "compact") {
        sLbl.textContent = "Curva de nivel f(x,y) = k:";
        kIn.min = -0.5; kIn.max = 11; kIn.step = 0.1; kIn.value = 9.0;
        presets.innerHTML = `
          <button class="g-mini-btn" data-v="0">Mín abs (k = 0)</button>
          <button class="g-mini-btn" data-v="8">Mín local (k = 8)</button>
          <button class="g-mini-btn" data-v="9">Máx abs (k = 9)</button>
        `;
      } else {
        sLbl.textContent = "Radio r (distancia desde A(3,0)):";
        kIn.min = 1.0; kIn.max = 4.2; kIn.step = 0.05; kIn.value = 2.83;
        presets.innerHTML = `
          <button class="g-mini-btn" data-v="2.828">Mín abs (r = 2√2 ≈ 2.83)</button>
          <button class="g-mini-btn" data-v="3.0">Vértice (r = 3.00)</button>
        `;
      }
      presets.querySelectorAll("button").forEach((b) =>
        b.addEventListener("click", () => { kIn.value = b.dataset.v; redraw(); })
      );
    }

    function redraw() {
      const T = getTheme();
      const { ctx, w, h } = setupCanvas(cv, 440, 330);
      const val = parseFloat(kIn.value);
      sVal.textContent = val.toFixed(2);

      if (mode === "compact") {
        const c = makeCoord2D(w, h, -3.4, 3.8, -3.0, 3.0, 32);
        drawGrid2D(ctx, c, w, h, 1);

        // Background level curves of f(x,y) = x^2 + 2y^2 - 2x
        const f = (x, y) => x * x + 2 * y * y - 2 * x;
        [0, 2, 5, 8, 9].forEach((lv) => drawImplicitContour(ctx, c, f, lv, T.secondary, 1.0));
        // Active level curve
        drawImplicitContour(ctx, c, f, val, T.accent, 2.8);

        // Constraint circle x^2+y^2=4
        ctx.strokeStyle = T.primary;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(c.tx(0), c.ty(0), 2 * c.sx, 2 * c.sy, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Critical points + parallel gradients
        const pts = [
          { x: 2, y: 0, col: T.success, lbl: "Mín(2,0)" },
          { x: -2, y: 0, col: T.purple, lbl: "Mín loc(-2,0)" },
          { x: -1, y: Math.sqrt(3), col: T.danger, lbl: "Máx(-1,√3)" },
          { x: -1, y: -Math.sqrt(3), col: T.danger, lbl: "Máx(-1,-√3)" },
        ];
        pts.forEach((p) => {
          const px = c.tx(p.x), py = c.ty(p.y);
          // grad g = (2x, 2y), grad f = (2x-2, 4y)
          drawArrow2D(ctx, px, py, c.tx(p.x + p.x * 0.28), c.ty(p.y + p.y * 0.28), T.primary, 1.8);
          drawArrow2D(ctx, px, py, c.tx(p.x + (2 * p.x - 2) * 0.12), c.ty(p.y + 4 * p.y * 0.12), T.danger, 1.8);
          ctx.fillStyle = p.col;
          ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
        });

        info.innerHTML = `
          <div><strong>Objetivo:</strong> f(x,y) = x² + 2y² - 2x</div>
          <div><strong>Restricción:</strong> x² + y² = 4 (verde)</div>
          <div><strong>Máximo absoluto = 9</strong> en (-1, ±√3)</div>
          <div><strong>Mínimo absoluto = 0</strong> en (2, 0)</div>
          <div><strong>Mínimo local = 8</strong> en (-2, 0)</div>
          <div class="graph-note">En los 4 puntos críticos las elipses de nivel son tangentes a la circunferencia y ∇f ∥ ∇g.</div>
        `;
      } else {
        const c = makeCoord2D(w, h, -1.2, 5.8, -3.6, 3.6, 32);
        drawGrid2D(ctx, c, w, h, 1);

        // Parabola x = y^2/4
        ctx.strokeStyle = T.primary;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const y = -3.6 + (7.2 * i) / 100;
          const x = (y * y) / 4;
          if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
          else ctx.lineTo(c.tx(x), c.ty(y));
        }
        ctx.stroke();

        // Active circle centered at A(3,0) of radius val
        ctx.strokeStyle = T.accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(c.tx(3), c.ty(0), val * c.sx, val * c.sy, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Point A(3,0) and critical points (1, ±2) and (0,0)
        const drawPt = (x, y, col, lbl) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(c.tx(x), c.ty(y), 5, 0, Math.PI * 2); ctx.fill();
          ctx.font = "bold 11px system-ui, sans-serif";
          ctx.fillText(lbl, c.tx(x) + 7, c.ty(y) - 6);
        };
        // Segments from A to (1, ±2)
        ctx.save();
        ctx.strokeStyle = T.success; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.tx(3), c.ty(0)); ctx.lineTo(c.tx(1), c.ty(2));
        ctx.moveTo(c.tx(3), c.ty(0)); ctx.lineTo(c.tx(1), c.ty(-2));
        ctx.stroke();
        ctx.restore();

        drawPt(3, 0, T.danger, "A(3,0)");
        drawPt(1, 2, T.success, "(1, 2) d=2√2");
        drawPt(1, -2, T.success, "(1, -2)");
        drawPt(0, 0, T.purple, "(0,0) d=3");

        info.innerHTML = `
          <div><strong>Curva:</strong> y² = 4x &nbsp;|&nbsp; <strong>Punto:</strong> A(3, 0)</div>
          <div><strong>Distancia mínima:</strong> d = 2√2 ≈ 2.828 en (1, ±2)</div>
          <div><strong>Vértice (0, 0):</strong> d = 3 (es un <em>máximo local</em> de distancia sobre la parábola)</div>
          <div class="graph-note">Probá el botón r = 2√2 vs r = 3: a radio 2.83 la circunferencia toca primero en (1, ±2), antes de llegar al origen.</div>
        `;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mode = btn.dataset.tab;
        setupMode();
        redraw();
      });
    });
    kIn.addEventListener("input", redraw);
    setupMode();
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 9: Unidad 6 — Campo de Direcciones, Intervalos y Trayectorias Ortogonales
     ========================================================================= */
  function mountU6EDO(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 6.1</span>
          <h4>Campo de Direcciones, Soluciones por Intervalos y Trayectorias Ortogonales</h4>
        </div>
        <div class="graph-tabs" data-role="tabs">
          <button class="g-tab active" data-tab="linear">1) Ej. 4.3: $xy'+2y=4x^2$</button>
          <button class="g-tab" data-tab="piecewise">2) Ej. 4.4: Solución por tramos</button>
          <button class="g-tab" data-tab="ortho">3) Ej. 4.2: Trayectorias ortogonales</button>
        </div>
      </div>
      <div class="graph-body graph-split">
        <div class="graph-canvas-wrap">
          <canvas data-role="cv"></canvas>
          <div class="graph-hint" data-role="hint">Campo de pendientes + solución del PVI definida solo en el intervalo maximal (0, +∞).</div>
        </div>
        <div class="graph-side">
          <div data-role="ctrlWrap">
            <label class="g-slider-label">
              Condición inicial $y(1) = y_0$: <strong data-role="y0val">2.0</strong>
              <input type="range" min="-1" max="5" step="0.2" value="2" data-role="y0" />
            </label>
          </div>
          <div class="graph-readout" data-role="info"></div>
        </div>
      </div>
    `;
    const cv = el.querySelector('[data-role="cv"]');
    const tabs = el.querySelectorAll(".g-tab");
    const y0In = el.querySelector('[data-role="y0"]');
    const y0Val = el.querySelector('[data-role="y0val"]');
    const ctrlWrap = el.querySelector('[data-role="ctrlWrap"]');
    const info = el.querySelector('[data-role="info"]');
    const hint = el.querySelector('[data-role="hint"]');
    let mode = "linear";

    function redraw() {
      const T = getTheme();
      const { ctx, w, h } = setupCanvas(cv, 440, 320);

      if (mode === "linear") {
        ctrlWrap.style.display = "block";
        hint.textContent = "La recta x = 0 separa el plano en dos intervalos: el PVI en x₀ = 1 vive únicamente en I = (0, +∞).";
        const c = makeCoord2D(w, h, -2.5, 3.2, -1.5, 7.0, 32);
        drawGrid2D(ctx, c, w, h, 1);

        // Slope field for y' = 4x - 2y/x
        ctx.strokeStyle = T.muted;
        ctx.globalAlpha = 0.5;
        ctx.lineWidth = 1.2;
        for (let x = -2.2; x <= 3.0; x += 0.35) {
          if (Math.abs(x) < 0.18) continue;
          for (let y = -1.0; y <= 6.6; y += 0.65) {
            const sl = 4 * x - (2 * y) / x;
            const ang = Math.atan(sl * (c.sy / c.sx));
            const px = c.tx(x), py = c.ty(y);
            ctx.beginPath();
            ctx.moveTo(px - 7 * Math.cos(ang), py + 7 * Math.sin(ang));
            ctx.lineTo(px + 7 * Math.cos(ang), py - 7 * Math.sin(ang));
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;

        // Discontinuity wall x = 0
        ctx.save();
        ctx.strokeStyle = T.danger;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(c.tx(0), c.pad);
        ctx.lineTo(c.tx(0), h - c.pad);
        ctx.stroke();
        ctx.restore();

        // Exact solution y(x) = x^2 + C / x^2 for x > 0
        const y0 = parseFloat(y0In.value);
        y0Val.textContent = y0.toFixed(1);
        const C = y0 - 1;

        ctx.save();
        ctx.beginPath();
        ctx.rect(c.pad, c.pad, w - 2 * c.pad, h - 2 * c.pad);
        ctx.clip();
        ctx.strokeStyle = T.primary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        let started = false;
        for (let i = 1; i <= 200; i++) {
          const x = 0.06 + (3.14 * i) / 200;
          const y = x * x + C / (x * x);
          if (y < -2 || y > 8) { started = false; continue; }
          if (!started) { ctx.moveTo(c.tx(x), c.ty(y)); started = true; }
          else ctx.lineTo(c.tx(x), c.ty(y));
        }
        ctx.stroke();
        ctx.restore();

        // PVI point (1, y0)
        ctx.fillStyle = T.accent;
        ctx.beginPath(); ctx.arc(c.tx(1), c.ty(y0), 5.5, 0, Math.PI * 2); ctx.fill();

        info.innerHTML = `
          <div><strong>EDO:</strong> y' + (2/x)y = 4x</div>
          <div><strong>Condición inicial:</strong> y(1) = ${y0.toFixed(1)} ⇒ C = ${C.toFixed(1)}</div>
          <div><strong>Solución:</strong> y(x) = x² + (${C.toFixed(1)})/x²</div>
          <div><strong>Intervalo maximal:</strong> <span style="color:${T.primary};font-weight:700">I = (0, +∞)</span></div>
          <div class="graph-note">${Math.abs(C) < 0.05 ? "Para C = 0 la fórmula y = x² se extiende a todo ℝ, pero en general C ≠ 0 explota en x → 0⁺." : "Notá cómo la curva se va a ±∞ al acercarse a x = 0⁺: nunca cruza al semieje negativo."}</div>
        `;
      } else if (mode === "piecewise") {
        ctrlWrap.style.display = "none";
        hint.textContent = "Solución continua de y' + y = f(x) con y(0) = 0 donde f(x) salta de 1 a 0 en x = 1.";
        const c = makeCoord2D(w, h, -0.2, 4.5, -0.1, 1.25, 34);
        drawGrid2D(ctx, c, w, h, 0.5);

        // Input f(x) dashed
        ctx.save();
        ctx.strokeStyle = T.accent; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(c.tx(0), c.ty(1)); ctx.lineTo(c.tx(1), c.ty(1));
        ctx.moveTo(c.tx(1), c.ty(0)); ctx.lineTo(c.tx(4.5), c.ty(0));
        ctx.stroke();
        ctx.restore();

        // Solution curve
        ctx.strokeStyle = T.primary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const x = (4.5 * i) / 180;
          const y = x <= 1 ? 1 - Math.exp(-x) : (Math.E - 1) * Math.exp(-x);
          if (i === 0) ctx.moveTo(c.tx(x), c.ty(y));
          else ctx.lineTo(c.tx(x), c.ty(y));
        }
        ctx.stroke();

        // Stitch point at x=1
        const y1 = 1 - Math.exp(-1);
        ctx.fillStyle = T.danger;
        ctx.beginPath(); ctx.arc(c.tx(1), c.ty(y1), 5.5, 0, Math.PI * 2); ctx.fill();

        info.innerHTML = `
          <div><strong>Tramo [0, 1]:</strong> y(x) = 1 - e⁻ˣ</div>
          <div><strong>Empalme en x = 1:</strong> y(1⁻) = y(1⁺) = 1 - e⁻¹ ≈ 0.632</div>
          <div><strong>Tramo (1, +∞):</strong> y(x) = (e - 1)e⁻ˣ</div>
          <div class="graph-note">La curva verde es continua en x = 1, pero presenta un "pico" (quiebre en y') debido al salto de la entrada f(x) (naranja).</div>
        `;
      } else {
        ctrlWrap.style.display = "none";
        hint.textContent = "Las parábolas y = Cx² (azul) y las elipses x²/2 + y² = K (verde) se cortan siempre a 90° exactos.";
        const c = makeCoord2D(w, h, -3.5, 3.5, -2.8, 2.8, 32);
        drawGrid2D(ctx, c, w, h, 1);

        ctx.save();
        ctx.beginPath(); ctx.rect(c.pad, c.pad, w - 2 * c.pad, h - 2 * c.pad); ctx.clip();
        // Parabolas y = C x^2
        [-1.2, -0.5, -0.25, 0.25, 0.5, 1.2].forEach((C) => {
          ctx.strokeStyle = T.secondary; ctx.lineWidth = 1.5; ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const x = -3.4 + (6.8 * i) / 100;
            const y = C * x * x;
            if (i === 0) ctx.moveTo(c.tx(x), c.ty(y)); else ctx.lineTo(c.tx(x), c.ty(y));
          }
          ctx.stroke();
        });
        // Orthogonal ellipses x^2/2 + y^2 = K
        [0.8, 1.8, 3.0, 4.8].forEach((K) => {
          const isMain = K === 3.0;
          ctx.strokeStyle = isMain ? T.danger : T.primary;
          ctx.lineWidth = isMain ? 2.8 : 1.5;
          ctx.beginPath();
          ctx.ellipse(c.tx(0), c.ty(0), Math.sqrt(2 * K) * c.sx, Math.sqrt(K) * c.sy, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();

        // Point (2, 1)
        ctx.fillStyle = T.danger;
        ctx.beginPath(); ctx.arc(c.tx(2), c.ty(1), 5.5, 0, Math.PI * 2); ctx.fill();

        info.innerHTML = `
          <div><span style="color:${T.secondary};font-weight:700">— Familia original:</span> y = C x² (EDO: y' = 2y/x)</div>
          <div><span style="color:${T.primary};font-weight:700">— Ortogonales:</span> x²/2 + y² = K (EDO: y' = -x/(2y))</div>
          <div><span style="color:${T.danger};font-weight:700">— Curva por (2, 1):</span> x²/6 + y²/3 = 1</div>
          <div class="graph-note">En (2,1), la parábola y = ¼x² tiene pendiente +1 y la elipse tiene pendiente -1: producto = -1 (90°).</div>
        `;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mode = btn.dataset.tab;
        redraw();
      });
    });
    y0In.addEventListener("input", redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  /* =========================================================================
     LAB 10: Unidad 7 — Cambio de Orden de Integración (Tipo I vs II) + Volumen 3D
     ========================================================================= */
  function mountU7Integrals(el) {
    el.innerHTML = `
      <div class="graph-header">
        <div>
          <span class="graph-badge">Gráfico Interactivo 7.1</span>
          <h4>Cambio de Orden de Integración (Tipo I ↔ Tipo II) y Volúmenes 3D</h4>
        </div>
        <div class="graph-controls-inline">
          <select class="g-select" data-role="reg">
            <option value="ej9">Ej. 4.9: ∫₀² ∫_{x/2}¹ e^{y²} dy dx  (Triángulo)</option>
            <option value="ej8">Ej. 4.8: Región entre y = x² e y = 2x</option>
            <option value="ej10">Ej. 4.10: Triángulo (0,0)-(2,0)-(1,1) [2 integrales → 1]</option>
          </select>
        </div>
      </div>
      <div class="graph-body graph-dual">
        <div class="graph-canvas-wrap">
          <div class="graph-tabs" style="margin-bottom:8px" data-role="ordTabs">
            <button class="g-tab active" data-ord="type1">Tipo I: dy dx (flechas ↑)</button>
            <button class="g-tab" data-ord="type2">Tipo II: dx dy (flechas →)</button>
          </div>
          <canvas data-role="cv2d"></canvas>
          <label class="g-slider-label" style="margin-top:6px">
            Barrido elemental: <strong data-role="sval">50%</strong>
            <input type="range" min="0.06" max="0.94" step="0.02" value="0.5" data-role="sweep" />
          </label>
          <div class="graph-readout" data-role="info"></div>
        </div>
        <div class="graph-canvas-wrap">
          <div class="graph-tabs" style="margin-bottom:8px" data-role="volTabs">
            <button class="g-tab active" data-vol="tetra">Ej. 4.11: Tetraedro (V = 6)</button>
            <button class="g-tab" data-vol="parab">Ej. 4.12: Sólido parabólico (V = 68/15)</button>
          </div>
          <canvas data-role="cv3d"></canvas>
          <div class="graph-hint">Arrastrá para rotar el sólido 3D. Se muestra el techo $z = f(x,y)$ sobre su proyección $D$ en el plano $xy$.</div>
        </div>
      </div>
    `;
    const cv2d = el.querySelector('[data-role="cv2d"]');
    const cv3d = el.querySelector('[data-role="cv3d"]');
    const regSel = el.querySelector('[data-role="reg"]');
    const ordTabs = el.querySelectorAll('[data-role="ordTabs"] .g-tab');
    const volTabs = el.querySelectorAll('[data-role="volTabs"] .g-tab');
    const sweepIn = el.querySelector('[data-role="sweep"]');
    const sVal = el.querySelector('[data-role="sval"]');
    const info = el.querySelector('[data-role="info"]');
    let ord = "type1";
    let volMode = "tetra";
    const state3d = { yaw: 0.72, pitch: 0.42 };

    const regions = {
      ej9: {
        box: [-0.3, 2.4, -0.2, 1.3], step: 0.5,
        poly: [[0, 0], [0, 1], [2, 1]],
        t1: { a: 0, b: 2, lo: (x) => x / 2, hi: () => 1, txt: "∫₀² ∫_{x/2}¹ e^{y²} dy dx  (¡no integrable en y!)" },
        t2: { c: 0, d: 1, lo: () => 0, hi: (y) => 2 * y, txt: "∫₀¹ ∫₀^{2y} e^{y²} dx dy = e - 1  (✓ directa)" },
      },
      ej8: {
        box: [-0.3, 2.4, -0.3, 4.4], step: 1,
        drawShade: (ctx, c) => {
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const x = (2 * i) / 60; const y = x * x; if (i === 0) ctx.moveTo(c.tx(x), c.ty(y)); else ctx.lineTo(c.tx(x), c.ty(y)); }
          ctx.lineTo(c.tx(0), c.ty(0));
          ctx.closePath();
        },
        t1: { a: 0, b: 2, lo: (x) => x * x, hi: (x) => 2 * x, txt: "∫₀² ∫_{x²}^{2x} (x + 2y) dy dx = 28/5" },
        t2: { c: 0, d: 4, lo: (y) => y / 2, hi: (y) => Math.sqrt(y), txt: "∫₀⁴ ∫_{y/2}^{√y} (x + 2y) dx dy = 28/5" },
      },
      ej10: {
        box: [-0.3, 2.3, -0.2, 1.3], step: 0.5,
        poly: [[0, 0], [2, 0], [1, 1]],
        t1: { a: 0, b: 2, lo: () => 0, hi: (x) => (x <= 1 ? x : 2 - x), txt: "∫₀¹ ∫₀ˣ + ∫₁² ∫₀^{2-x}  (requiere 2 integrales)" },
        t2: { c: 0, d: 1, lo: (y) => y, hi: (y) => 2 - y, txt: "∫₀¹ ∫_y^{2-y} (x + y) dx dy = 4/3  (¡1 sola integral!)" },
      },
    };

    function redraw() {
      const T = getTheme();
      const rg = regions[regSel.value];
      const frac = parseFloat(sweepIn.value);
      sVal.textContent = `${Math.round(frac * 100)}%`;

      // 2D region + sweep arrows
      const { ctx, w, h } = setupCanvas(cv2d, 350, 235);
      const c = makeCoord2D(w, h, rg.box[0], rg.box[1], rg.box[2], rg.box[3], 30);
      drawGrid2D(ctx, c, w, h, rg.step);

      ctx.save();
      ctx.fillStyle = T.primarySoft;
      ctx.strokeStyle = T.primary;
      ctx.lineWidth = 2.2;
      if (rg.drawShade) {
        rg.drawShade(ctx, c);
      } else {
        ctx.beginPath();
        rg.poly.forEach((p, i) => (i === 0 ? ctx.moveTo(c.tx(p[0]), c.ty(p[1])) : ctx.lineTo(c.tx(p[0]), c.ty(p[1]))));
        ctx.closePath();
      }
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Background sweep arrows + highlighted active arrow
      if (ord === "type1") {
        const s = rg.t1;
        for (let i = 1; i <= 7; i++) {
          const x = s.a + ((s.b - s.a) * i) / 8;
          drawArrow2D(ctx, c.tx(x), c.ty(s.lo(x)), c.tx(x), c.ty(s.hi(x)), T.secondary, 1.3);
        }
        const xa = s.a + (s.b - s.a) * frac;
        drawArrow2D(ctx, c.tx(xa), c.ty(s.lo(xa)), c.tx(xa), c.ty(s.hi(xa)), T.danger, 3.0);
        info.innerHTML = `
          <div><strong>Barrido vertical (Tipo I):</strong> x = ${xa.toFixed(2)}, entra en y = ${s.lo(xa).toFixed(2)}, sale en y = ${s.hi(xa).toFixed(2)}</div>
          <div><strong>Integral:</strong> ${s.txt}</div>
        `;
      } else {
        const s = rg.t2;
        for (let i = 1; i <= 7; i++) {
          const y = s.c + ((s.d - s.c) * i) / 8;
          drawArrow2D(ctx, c.tx(s.lo(y)), c.ty(y), c.tx(s.hi(y)), c.ty(y), T.secondary, 1.3);
        }
        const ya = s.c + (s.d - s.c) * frac;
        drawArrow2D(ctx, c.tx(s.lo(ya)), c.ty(ya), c.tx(s.hi(ya)), c.ty(ya), T.danger, 3.0);
        info.innerHTML = `
          <div><strong>Barrido horizontal (Tipo II):</strong> y = ${ya.toFixed(2)}, entra en x = ${s.lo(ya).toFixed(2)}, sale en x = ${s.hi(ya).toFixed(2)}</div>
          <div><strong>Integral:</strong> ${s.txt}</div>
        `;
      }

      // 3D Volume panel
      const { ctx: c3, w: w3, h: h3 } = setupCanvas(cv3d, 350, 290);
      c3.fillStyle = T.bg;
      c3.fillRect(0, 0, w3, h3);

      if (volMode === "tetra") {
        const proj = createProjector3D(w3, h3, state3d.yaw, state3d.pitch, 40, 0.58, [0.9, 0.6, 1.8]);
        drawAxes3D(c3, proj, 3.8);
        // Base triangle on z=0
        const o = proj(0, 0, 0), ax = proj(3, 0, 0), ay = proj(0, 2, 0), az = proj(0, 0, 6);
        c3.fillStyle = T.primarySoft;
        c3.beginPath(); c3.moveTo(o.px, o.py); c3.lineTo(ax.px, ax.py); c3.lineTo(ay.px, ay.py); c3.closePath(); c3.fill();
        // Slanted roof mesh 2x+3y+z=6 over triangle
        drawSurfaceMesh(c3, proj, (u, v) => {
          const x = 3 * u;
          const y = 2 * (1 - u) * v;
          const z = 6 - 2 * x - 3 * y;
          return [x, y, z];
        }, 0, 1, 0, 1, 12, 12, 0, 6, 0.8);
        // Edges
        c3.strokeStyle = T.text; c3.lineWidth = 1.6;
        [[o, ax], [o, ay], [o, az], [ax, ay], [ax, az], [ay, az]].forEach(([p, q]) => {
          c3.beginPath(); c3.moveTo(p.px, p.py); c3.lineTo(q.px, q.py); c3.stroke();
        });
      } else {
        const proj = createProjector3D(w3, h3, state3d.yaw, state3d.pitch, 68, 0.45, [0, 0.5, 1.8]);
        drawAxes3D(c3, proj, 2.2);
        // Base projection on z=0: -1<=x<=1, x^2<=y<=1
        c3.fillStyle = T.primarySoft;
        c3.beginPath();
        for (let i = 0; i <= 40; i++) {
          const x = -1 + (2 * i) / 40;
          const p = proj(x, x * x, 0);
          if (i === 0) c3.moveTo(p.px, p.py); else c3.lineTo(p.px, p.py);
        }
        c3.closePath(); c3.fill();
        // Vertical walls (sample ribs)
        c3.strokeStyle = T.muted; c3.lineWidth = 1;
        for (let i = 0; i <= 8; i++) {
          const x = -1 + (2 * i) / 8;
          const y1 = x * x;
          const b1 = proj(x, y1, 0), t1 = proj(x, y1, 4 - x - y1);
          c3.beginPath(); c3.moveTo(b1.px, b1.py); c3.lineTo(t1.px, t1.py); c3.stroke();
        }
        // Roof z = 4 - x - y over -1<=x<=1, x^2<=y<=1
        drawSurfaceMesh(c3, proj, (u, v) => {
          const x = -1 + 2 * u;
          const y = x * x + (1 - x * x) * v;
          const z = 4 - x - y;
          return [x, y, z];
        }, 0, 1, 0, 1, 14, 12, 2, 5, 0.85);
      }
    }

    regSel.addEventListener("change", redraw);
    sweepIn.addEventListener("input", redraw);
    ordTabs.forEach((b) => b.addEventListener("click", () => {
      ordTabs.forEach((x) => x.classList.remove("active"));
      b.classList.add("active"); ord = b.dataset.ord; redraw();
    }));
    volTabs.forEach((b) => b.addEventListener("click", () => {
      volTabs.forEach((x) => x.classList.remove("active"));
      b.classList.add("active"); volMode = b.dataset.vol; redraw();
    }));
    attachDrag3D(cv3d, state3d, redraw);
    redraw();
    activeRedrawers.add(redraw);
  }

  const registry = {
    "graph-u1-domain": mountU1Domain,
    "graph-u1-quadrics": mountU1Quadrics,
    "graph-u2-limits": mountU2Limits,
    "graph-u3-gradient": mountU3Gradient,
    "graph-u3-counterexample": mountU3Counterexample,
    "graph-u4-implicit": mountU4Implicit,
    "graph-u5-extrema": mountU5Extrema,
    "graph-u5-lagrange": mountU5Lagrange,
    "graph-u6-edo": mountU6EDO,
    "graph-u7-integrals": mountU7Integrals,
  };

  function clearRedrawers() {
    activeRedrawers.clear();
  }

  function mountAll(container) {
    const nodes = container.querySelectorAll("[data-graph]");
    nodes.forEach((node) => {
      const id = node.getAttribute("data-graph");
      if (registry[id]) {
        node.classList.add("graph-card");
        registry[id](node);
      }
    });
  }

  function redrawAll() {
    activeRedrawers.forEach((fn) => fn());
  }

  return { clearRedrawers, mountAll, redrawAll };
})();
