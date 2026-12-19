/* ==========================================================================
   AM3 (3639 UNLaM) — Lógica interactiva del Portal de Estudio (SPA sin server)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.AM3_DATA;
  const STORAGE_KEY = "am3_3639_progress_v1";

  const state = loadState();
  let currentRoute = "plan";
  let timerInterval = null;
  let timerRemaining = 0;
  let timerRunning = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        theme: parsed.theme || "light",
        weeks: parsed.weeks || {},
        exercises: parsed.exercises || {},
        vf: parsed.vf || {},
        coloquio: parsed.coloquio || {},
      };
    } catch {
      return { theme: "light", weeks: {}, exercises: {}, vf: {}, coloquio: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore storage restrictions */ }
    updateGlobalProgress();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("btnTheme");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️ Claro" : "🌙 Oscuro";
    if (window.AM3Graphs) window.AM3Graphs.redrawAll();
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          throwOnError: false,
          strict: false,
        });
      } catch (err) {
        console.warn("KaTeX render warning:", err);
      }
    } else {
      const banner = document.getElementById("offline-math-banner");
      if (banner) banner.hidden = false;
    }
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
  }

  /* =========================================================================
     SIDEBAR & GLOBAL PROGRESS
     ========================================================================= */
  function buildSidebar() {
    const nav = document.getElementById("sidebarNav");
    const exCountFor = (p) => {
      const done = p.exercises.filter((e) => state.exercises[e.id]).length;
      return `${done}/${p.exercises.length}`;
    };

    const html = `
      <div class="nav-group-label">00 · Organización</div>
      <a class="nav-item" data-route="plan" href="#plan">
        <span class="nav-pill">00</span><span>Plan y Cronograma</span>
        <span class="nav-badge">${Object.values(state.weeks).filter(Boolean).length}/16</span>
      </a>

      <div class="nav-group-label">01 · Teoría (Unidades 1 a 7)</div>
      ${DATA.units.map((u) => `
        <a class="nav-item" data-route="${u.id}" href="#${u.id}">
          <span class="nav-pill">U${u.num}</span>
          <span>${u.short}</span>
          ${u.num === 4 ? '<span class="nav-badge nav-badge-tp">TP</span>' : ""}
        </a>
      `).join("")}

      <div class="nav-group-label">02 · Banco Teórico</div>
      <a class="nav-item" data-route="teorico" href="#teorico">
        <span class="nav-pill">V/F</span><span>V/F, Demostraciones y Contraejemplos</span>
        <span class="nav-badge">${Object.keys(state.vf).length}/${DATA.meta.totalVF}</span>
      </a>

      <div class="nav-group-label">03 · Prácticas Resueltas</div>
      ${DATA.practices.map((p) => `
        <a class="nav-item" data-route="${p.id}" href="#${p.id}">
          <span class="nav-pill">P${p.num}</span>
          <span>${p.short}</span>
          <span class="nav-badge">${exCountFor(p)}</span>
        </a>
      `).join("")}

      <div class="nav-group-label">04 · Resumen y Evaluaciones</div>
      <a class="nav-item" data-route="formulas" href="#formulas">
        <span class="nav-pill">∑</span><span>Hoja de Fórmulas</span>
      </a>
      <a class="nav-item" data-route="parcial" href="#parcial">
        <span class="nav-pill">S14</span><span>Simulacro Parcial</span>
      </a>
      <a class="nav-item" data-route="coloquio" href="#coloquio">
        <span class="nav-pill">S15</span><span>Coloquio Oral TP</span>
        <span class="nav-badge">${Object.values(state.coloquio).filter(Boolean).length}/${DATA.meta.totalColoquio}</span>
      </a>
      <a class="nav-item" data-route="final" href="#final">
        <span class="nav-pill">FIN</span><span>Simulacro Examen Final</span>
      </a>
    `;
    nav.innerHTML = html;
    highlightNav();
  }

  function highlightNav() {
    document.querySelectorAll(".nav-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.route === currentRoute);
    });
  }

  function updateGlobalProgress() {
    const weeksDone = Object.values(state.weeks).filter(Boolean).length;
    const exDone = Object.values(state.exercises).filter(Boolean).length;
    const vfDone = Object.values(state.vf).filter((v) => v && v.correct).length;
    const colDone = Object.values(state.coloquio).filter(Boolean).length;

    const total = DATA.meta.totalWeeks + DATA.meta.totalExercises + DATA.meta.totalVF + DATA.meta.totalColoquio;
    const done = weeksDone + exDone + vfDone + colDone;
    const pct = Math.round((done / Math.max(1, total)) * 100);

    document.getElementById("globalProgPct").textContent = `${pct}%`;
    document.getElementById("globalProgBar").style.width = `${pct}%`;
    document.getElementById("globalProgDetail").textContent =
      `${exDone}/${DATA.meta.totalExercises} ejerc. · ${weeksDone}/16 sem. · ${vfDone}/${DATA.meta.totalVF} V/F`;
    buildSidebar();
  }

  /* =========================================================================
     VIEW RENDERERS
     ========================================================================= */
  function renderPlan(main) {
    const weeksDone = Object.values(state.weeks).filter(Boolean).length;
    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">${DATA.meta.university} · ${DATA.meta.chair}</span>
        <h1>Portal de Estudio — ${DATA.meta.subject}</h1>
        <p class="hero-sub">Teoría completa de las 7 unidades, 10 laboratorios gráficos 2D/3D, 38 ejercicios resueltos enumerados, 25 Verdadero/Falso interactivos, guía del TP de Función Implícita y simulacros con cronómetro.</p>
      </section>

      <div class="kpi-grid">
        <div class="kpi-card" data-go="u1"><div class="kpi-num">7</div><div class="kpi-label">Unidades con Teoría + Gráficos 2D/3D</div></div>
        <div class="kpi-card" data-go="p1"><div class="kpi-num">38</div><div class="kpi-label">Ejercicios Resueltos (1.1 a 4.12)</div></div>
        <div class="kpi-card" data-go="teorico"><div class="kpi-num">25 + 10</div><div class="kpi-label">V/F Interactivos + Demostraciones</div></div>
        <div class="kpi-card" data-go="coloquio"><div class="kpi-num">12</div><div class="kpi-label">Preguntas Orales de Coloquio TP</div></div>
        <div class="kpi-card" data-go="parcial"><div class="kpi-num">2</div><div class="kpi-label">Simulacros (Parcial S14 + Final)</div></div>
      </div>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <h2 style="margin:0;border:none;padding:0;font-size:19px"><span class="sec-num">00.1</span> Cronograma Interactivo de 16 Semanas</h2>
          <span class="nav-badge" style="font-size:12px;padding:3px 10px">${weeksDone} / 16 semanas completadas</span>
        </div>
        <p style="color:var(--muted);font-size:13.5px;margin-top:0">Tildá cada semana a medida que avanzás en la cursada (se guarda automáticamente en tu navegador).</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:60px;text-align:center">Sem.</th>
                <th style="width:88px;text-align:center">Unidad</th>
                <th>Contenidos oficiales de cursada</th>
                <th>Objetivo práctico recomendado</th>
                <th style="width:74px;text-align:center">Listo</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.plan.schedule.map((row) => {
                const checked = !!state.weeks[row.week];
                return `
                  <tr class="sched-row ${checked ? "done" : ""}">
                    <td style="text-align:center;font-weight:800;font-family:var(--font-mono)">S${row.week}</td>
                    <td style="text-align:center;font-weight:600">${row.unit}</td>
                    <td>${row.topics}</td>
                    <td>${row.goal}</td>
                    <td style="text-align:center">
                      <input type="checkbox" class="sched-check" data-week="${row.week}" ${checked ? "checked" : ""} aria-label="Semana ${row.week} completada" />
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card prose">
        ${DATA.plan.html}
      </section>
    `;

    main.querySelectorAll("[data-go]").forEach((c) => c.addEventListener("click", () => navigate(c.dataset.go)));
    main.querySelectorAll(".sched-check").forEach((chk) => {
      chk.addEventListener("change", () => {
        state.weeks[chk.dataset.week] = chk.checked;
        chk.closest("tr").classList.toggle("done", chk.checked);
        saveState();
      });
    });
  }

  function renderUnit(main, unitId) {
    const idx = DATA.units.findIndex((u) => u.id === unitId);
    const u = DATA.units[idx];
    const prev = idx > 0 ? DATA.units[idx - 1] : null;
    const next = idx < DATA.units.length - 1 ? DATA.units[idx + 1] : null;
    const pracMap = { 1: "p1", 2: "p1", 3: "p1", 4: "p2", 5: "p3", 6: "p4", 7: "p4" };
    const pracId = pracMap[u.num];

    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Teoría · Unidad ${u.num} de 7</span>
        <h1>${u.title}</h1>
        <p class="hero-sub">Apunte teórico riguroso con definiciones, hipótesis exactas de teoremas, alertas de parcial y gráficos interactivos.</p>
      </section>

      <div class="toc-bar">
        ${u.toc.map((t) => `<a class="toc-chip" href="#${t.id}" data-scroll="${t.id}">${t.label}</a>`).join("")}
        <a class="toc-chip" href="#${pracId}" style="border-color:var(--primary);color:var(--primary)">✏️ Ir a ejercicios resueltos →</a>
      </div>

      ${u.graphs.map((gid) => `<div data-graph="${gid}"></div>`).join("")}

      <article class="card prose">
        ${u.html}
      </article>

      <div class="unit-footer-nav">
        <div>${prev ? `<a class="btn btn-outline" href="#${prev.id}">← Unidad ${prev.num}: ${prev.short}</a>` : `<a class="btn btn-outline" href="#plan">← Plan de Estudio</a>`}</div>
        <div><a class="btn btn-primary" href="#${pracId}">Practicar ejercicios de Unidad ${u.num} →</a></div>
        <div>${next ? `<a class="btn btn-outline" href="#${next.id}">Unidad ${next.num}: ${next.short} →</a>` : `<a class="btn btn-outline" href="#teorico">Banco Teórico V/F →</a>`}</div>
      </div>
    `;

    main.querySelectorAll("[data-scroll]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(a.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderTheoryBank(main, initialTab = "vf") {
    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Sección 02 · Entrenamiento Conceptual</span>
        <h1>Banco Teórico: Verdadero/Falso, Demostraciones y Contraejemplos</h1>
        <p class="hero-sub">Todo lo que necesitás para preguntas teóricas de parcial, el Coloquio del TP y el Examen Final.</p>
      </section>

      <div class="subtabs" id="tbTabs">
        <button class="subtab-btn active" data-tab="vf">1. Autoevaluación V/F (${DATA.theoryBank.vfItems.length})</button>
        <button class="subtab-btn" data-tab="proofs">2. Demostraciones Clave (${DATA.theoryBank.proofs.length})</button>
        <button class="subtab-btn" data-tab="counter">3. Contraejemplos Salvavidas (8)</button>
      </div>

      <div id="tbBody"></div>
    `;

    const body = main.querySelector("#tbBody");
    const tabs = main.querySelectorAll(".subtab-btn");

    function showTab(tab) {
      tabs.forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
      if (tab === "vf") {
        const answered = Object.keys(state.vf).length;
        const okCount = Object.values(state.vf).filter((v) => v && v.correct).length;
        body.innerHTML = `
          <div class="toolbar">
            <div><strong>Puntaje actual:</strong> ${okCount} aciertos de ${answered} respondidas (total ${DATA.theoryBank.vfItems.length})</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-outline btn-sm" id="vfRevealAll">Ver todas las respuestas</button>
              <button class="btn btn-ghost btn-sm" id="vfReset">Reiniciar intento</button>
            </div>
          </div>
          ${DATA.theoryBank.vfItems.map((item) => {
            const saved = state.vf[item.id];
            const cls = saved ? (saved.correct ? "correct" : "wrong") : "";
            return `
              <div class="vf-card ${cls}" id="${item.id}">
                <div class="vf-meta">
                  <span class="vf-num">V/F #${item.num}</span>
                  <span>${item.unitLabel}</span>
                </div>
                <div class="vf-stmt">${item.statementHtml}</div>
                <div class="vf-btns">
                  ${item.answerType === "MIX"
                    ? `
                      <button class="btn btn-outline btn-sm" data-vf="${item.id}" data-pick="MIX">Directa V · Recíproca F</button>
                      <button class="btn btn-outline btn-sm" data-vf="${item.id}" data-pick="V">Ambas Verdaderas</button>
                      <button class="btn btn-outline btn-sm" data-vf="${item.id}" data-pick="F">Ambas Falsas</button>
                    `
                    : `
                      <button class="btn btn-outline btn-sm" data-vf="${item.id}" data-pick="V">✓ Verdadero</button>
                      <button class="btn btn-outline btn-sm" data-vf="${item.id}" data-pick="F">✕ Falso</button>
                    `
                  }
                </div>
                <div class="vf-feedback prose" ${saved ? "" : "hidden"}>
                  <div class="vf-verdict ${saved ? (saved.correct ? "ok" : "err") : ""}">
                    ${saved ? (saved.correct ? "✓ ¡Correcto! " : "✕ Revisá tu respuesta — ") : ""}Respuesta oficial: ${item.answerLabel}
                  </div>
                  ${item.justificationHtml}
                </div>
              </div>
            `;
          }).join("")}
        `;

        body.querySelectorAll("[data-vf]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.vf;
            const pick = btn.dataset.pick;
            const item = DATA.theoryBank.vfItems.find((x) => x.id === id);
            const correct = pick === item.answerType;
            state.vf[id] = { pick, correct };
            saveState();
            const card = document.getElementById(id);
            card.classList.remove("correct", "wrong");
            card.classList.add(correct ? "correct" : "wrong");
            const fb = card.querySelector(".vf-feedback");
            fb.hidden = false;
            const v = fb.querySelector(".vf-verdict");
            v.className = `vf-verdict ${correct ? "ok" : "err"}`;
            v.textContent = `${correct ? "✓ ¡Correcto! " : "✕ Revisá tu respuesta — "}Respuesta oficial: ${item.answerLabel}`;
            renderMath(fb);
          });
        });

        body.querySelector("#vfRevealAll").addEventListener("click", () => {
          body.querySelectorAll(".vf-feedback").forEach((fb) => { fb.hidden = false; renderMath(fb); });
        });
        body.querySelector("#vfReset").addEventListener("click", () => {
          state.vf = {};
          saveState();
          showTab("vf");
        });
      } else if (tab === "proofs") {
        body.innerHTML = `
          <div class="toolbar">
            <div><strong>10 Demostraciones fundamentales</strong> para Final y Coloquio</div>
            <div style="display:flex;gap:8px">
              <button class="btn btn-outline btn-sm" id="prOpenAll">Expandir todas</button>
              <button class="btn btn-ghost btn-sm" id="prCloseAll">Colapsar todas</button>
            </div>
          </div>
          ${DATA.theoryBank.proofs.map((pr) => `
            <div class="ex-card" id="${pr.id}">
              <div class="ex-head">
                <div class="ex-title-group">
                  <span class="ex-num-badge">Demostración ${pr.num}</span>
                  <span class="ex-subtitle">${pr.titleHtml}</span>
                </div>
                <button class="btn btn-outline btn-sm" data-toggle-sol="${pr.id}">Ver demostración</button>
              </div>
              <div class="ex-body prose" data-sol-box="${pr.id}" hidden>
                ${pr.bodyHtml}
              </div>
            </div>
          `).join("")}
        `;
        wireSolutionToggles(body, "Ver demostración", "Ocultar demostración");
        body.querySelector("#prOpenAll").addEventListener("click", () => setAllSolutions(body, true, "Ver demostración", "Ocultar demostración"));
        body.querySelector("#prCloseAll").addEventListener("click", () => setAllSolutions(body, false, "Ver demostración", "Ocultar demostración"));
      } else {
        body.innerHTML = `
          <div class="card prose">
            <h2><span class="sec-num">02.3</span> Los 8 Contraejemplos "Salvavidas" (para saber de memoria)</h2>
            <p>Usá estas funciones concretas para refutar afirmaciones falsas en parciales, finales y en el coloquio oral.</p>
            ${DATA.theoryBank.counterexamplesHtml}
          </div>
        `;
      }
      renderMath(body);
    }

    tabs.forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
    showTab(initialTab);
  }

  function renderPractice(main, pracId) {
    const p = DATA.practices.find((x) => x.id === pracId);
    const masteredCount = p.exercises.filter((e) => state.exercises[e.id]).length;
    let lastBlock = "";

    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Sección 03 · Práctica Resuelta ${p.num} de 4</span>
        <h1>${p.title}</h1>
        <p class="hero-sub">Intentá resolver cada ejercicio primero en papel y luego desplegá la resolución verificada paso a paso.</p>
      </section>

      ${p.introHtml ? `<section class="card prose">${p.introHtml}</section>` : ""}

      <div class="toolbar">
        <div><strong>Progreso de esta práctica:</strong> <span id="pracCount">${masteredCount}</span> / ${p.exercises.length} ejercicios dominados</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-outline btn-sm" id="openAllSol">Mostrar todas las resoluciones</button>
          <button class="btn btn-ghost btn-sm" id="closeAllSol">Ocultar todas</button>
        </div>
      </div>

      <div id="exList">
        ${p.exercises.map((ex) => {
          let blockHtml = "";
          if (ex.block && ex.block !== lastBlock) {
            lastBlock = ex.block;
            blockHtml = `<div class="block-divider">${ex.block}</div>`;
          }
          const done = !!state.exercises[ex.id];
          return `
            ${blockHtml}
            <article class="ex-card ${done ? "mastered" : ""}" id="${ex.id}">
              <div class="ex-head">
                <div class="ex-title-group">
                  <span class="ex-num-badge">Ejercicio ${ex.code}</span>
                  <span class="ex-subtitle">${ex.subtitleHtml}</span>
                </div>
                <button class="btn btn-sm ${done ? "btn-success" : "btn-ghost"}" data-master="${ex.id}">
                  ${done ? "✓ Dominado" : "○ Marcar dominado"}
                </button>
              </div>
              <div class="ex-body prose">
                ${ex.statementHtml}
                <div class="ex-actions">
                  <button class="btn btn-primary btn-sm" data-toggle-sol="${ex.id}">Ver resolución paso a paso</button>
                  ${ex.graphId ? `<button class="btn btn-outline btn-sm" data-open-graph="${ex.id}" data-gid="${ex.graphId}">📈 Abrir gráfico interactivo</button>` : ""}
                </div>
                ${ex.graphId ? `<div data-graph-slot="${ex.id}" hidden></div>` : ""}
                <div class="ex-solution" data-sol-box="${ex.id}" hidden>
                  <div class="ex-solution-label">Resolución verificada paso a paso</div>
                  ${ex.solutionHtml}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    wireSolutionToggles(main, "Ver resolución paso a paso", "Ocultar resolución");
    main.querySelector("#openAllSol").addEventListener("click", () => setAllSolutions(main, true, "Ver resolución paso a paso", "Ocultar resolución"));
    main.querySelector("#closeAllSol").addEventListener("click", () => setAllSolutions(main, false, "Ver resolución paso a paso", "Ocultar resolución"));

    // Lazy-mount embedded interactive graphs inside exercises
    main.querySelectorAll("[data-open-graph]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slot = main.querySelector(`[data-graph-slot="${btn.dataset.openGraph}"]`);
        const isHidden = slot.hidden;
        slot.hidden = !isHidden;
        btn.textContent = isHidden ? "📈 Ocultar gráfico" : "📈 Abrir gráfico interactivo";
        if (isHidden && !slot.dataset.mounted) {
          slot.innerHTML = `<div data-graph="${btn.dataset.gid}"></div>`;
          window.AM3Graphs.mountAll(slot);
          renderMath(slot);
          slot.dataset.mounted = "1";
        }
      });
    });

    // Mastered toggle
    main.querySelectorAll("[data-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.master;
        state.exercises[id] = !state.exercises[id];
        const done = state.exercises[id];
        btn.className = `btn btn-sm ${done ? "btn-success" : "btn-ghost"}`;
        btn.textContent = done ? "✓ Dominado" : "○ Marcar dominado";
        document.getElementById(id).classList.toggle("mastered", done);
        const cnt = p.exercises.filter((e) => state.exercises[e.id]).length;
        document.getElementById("pracCount").textContent = String(cnt);
        saveState();
      });
    });
  }

  function renderFormulas(main) {
    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Sección 04 · Referencia Rápida</span>
        <h1>Hoja de Fórmulas y Criterios Rápidos (Unidades 1 a 7)</h1>
        <p class="hero-sub">Todas las definiciones, criterios, hipótesis y fórmulas clave en un solo lugar. Usá <strong>PDF / Imprimir</strong> arriba para llevarla impresa.</p>
      </section>
      <div class="toc-bar">
        ${DATA.formulas.toc.map((t) => `<a class="toc-chip" href="#${t.id}" data-scroll="${t.id}">${t.label}</a>`).join("")}
      </div>
      <article class="card prose">
        ${DATA.formulas.html}
      </article>
    `;
    main.querySelectorAll("[data-scroll]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(a.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function formatTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function mountExamTimer(container, minutes) {
    clearTimer();
    timerRemaining = minutes * 60;
    const clockEl = container.querySelector("#examClock");
    const btnStart = container.querySelector("#timerStart");
    const btnReset = container.querySelector("#timerReset");
    clockEl.textContent = formatTime(timerRemaining);

    btnStart.addEventListener("click", () => {
      if (timerRunning) {
        clearTimer();
        btnStart.textContent = "▶ Reanudar";
      } else {
        timerRunning = true;
        btnStart.textContent = "⏸ Pausar";
        timerInterval = setInterval(() => {
          if (timerRemaining > 0) {
            timerRemaining--;
            clockEl.textContent = formatTime(timerRemaining);
            clockEl.classList.toggle("low", timerRemaining <= 600);
          } else {
            clearTimer();
            btnStart.textContent = "⏰ Tiempo cumplido";
          }
        }, 1000);
      }
    });
    btnReset.addEventListener("click", () => {
      clearTimer();
      timerRemaining = minutes * 60;
      clockEl.textContent = formatTime(timerRemaining);
      clockEl.classList.remove("low");
      btnStart.textContent = "▶ Iniciar cronómetro";
    });
  }

  function renderParcial(main) {
    const ex = DATA.exams.parcial;
    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Sección 05 · 2.ª Evaluación Presencial</span>
        <h1>${ex.title}</h1>
        <p class="hero-sub">${ex.subtitle}</p>
      </section>

      <div class="timer-bar">
        <div>
          <div style="font-size:12px;color:var(--muted);font-weight:700">CRONÓMETRO DE EXAMEN (2 HS 30 MIN)</div>
          <div class="timer-clock" id="examClock">02:30:00</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="timerStart">▶ Iniciar cronómetro</button>
          <button class="btn btn-ghost btn-sm" id="timerReset">↺ Reiniciar</button>
          <button class="btn btn-outline btn-sm" id="openAllSol">Mostrar todas las resoluciones</button>
          <button class="btn btn-ghost btn-sm" id="closeAllSol">Ocultar todas</button>
        </div>
      </div>

      ${ex.items.map((it) => `
        <article class="ex-card" id="${it.id}">
          <div class="ex-head">
            <div class="ex-title-group">
              <span class="ex-num-badge">Parcial · Punto ${it.num}</span>
              <span class="ex-subtitle">${it.titleHtml}</span>
            </div>
          </div>
          <div class="ex-body prose">
            ${it.statementHtml}
            <div class="ex-actions">
              <button class="btn btn-primary btn-sm" data-toggle-sol="${it.id}">Ver resolución oficial</button>
            </div>
            <div class="ex-solution" data-sol-box="${it.id}" hidden>
              <div class="ex-solution-label">Resolución oficial — Punto ${it.num}</div>
              ${it.solutionHtml}
            </div>
          </div>
        </article>
      `).join("")}
    `;
    mountExamTimer(main, ex.durationMinutes);
    wireSolutionToggles(main, "Ver resolución oficial", "Ocultar resolución oficial");
    main.querySelector("#openAllSol").addEventListener("click", () => setAllSolutions(main, true, "Ver resolución oficial", "Ocultar resolución oficial"));
    main.querySelector("#closeAllSol").addEventListener("click", () => setAllSolutions(main, false, "Ver resolución oficial", "Ocultar resolución oficial"));
  }

  function renderColoquio(main) {
    const col = DATA.exams.coloquio;
    const knownCount = col.items.filter((q) => state.coloquio[q.id]).length;
    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Sección 05 · 1.ª Evaluación (Defensa Oral)</span>
        <h1>${col.title}</h1>
        <p class="hero-sub">${col.subtitle}</p>
      </section>

      <div class="toolbar">
        <div><strong>Dominio del coloquio:</strong> <span id="colCount">${knownCount}</span> / ${col.items.length} preguntas listas para defender</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-outline btn-sm" id="colShowAll">Mostrar todas las respuestas</button>
          <button class="btn btn-ghost btn-sm" id="colHideAll">Ocultar todas</button>
          <a class="btn btn-primary btn-sm" href="#p2">Ver Guía del TP (Práctica 2)</a>
        </div>
      </div>

      <div data-graph="graph-u4-implicit"></div>

      ${col.items.map((q) => {
        const known = !!state.coloquio[q.id];
        return `
          <div class="flashcard ${known ? "known" : ""}" id="${q.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
              <span class="ex-num-badge">Pregunta ${q.num} / ${col.items.length}</span>
              <button class="btn btn-sm ${known ? "btn-success" : "btn-ghost"}" data-col-known="${q.id}">
                ${known ? "✓ La sé defender" : "○ Marcar lista"}
              </button>
            </div>
            <div class="flash-q">${q.questionHtml}</div>
            <button class="btn btn-outline btn-sm" data-toggle-sol="${q.id}">Mostrar respuesta modelo</button>
            <div class="flash-a prose" data-sol-box="${q.id}" hidden>
              ${q.answerHtml}
            </div>
          </div>
        `;
      }).join("")}
    `;
    wireSolutionToggles(main, "Mostrar respuesta modelo", "Ocultar respuesta modelo");
    main.querySelector("#colShowAll").addEventListener("click", () => setAllSolutions(main, true, "Mostrar respuesta modelo", "Ocultar respuesta modelo"));
    main.querySelector("#colHideAll").addEventListener("click", () => setAllSolutions(main, false, "Mostrar respuesta modelo", "Ocultar respuesta modelo"));
    main.querySelectorAll("[data-col-known]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.colKnown;
        state.coloquio[id] = !state.coloquio[id];
        const ok = state.coloquio[id];
        btn.className = `btn btn-sm ${ok ? "btn-success" : "btn-ghost"}`;
        btn.textContent = ok ? "✓ La sé defender" : "○ Marcar lista";
        document.getElementById(id).classList.toggle("known", ok);
        document.getElementById("colCount").textContent = String(col.items.filter((x) => state.coloquio[x.id]).length);
        saveState();
      });
    });
  }

  function renderFinal(main) {
    const fin = DATA.exams.finalExam;
    main.innerHTML = `
      <section class="page-hero">
        <span class="hero-kicker">Sección 05 · Evaluación Integradora (U1 a U7)</span>
        <h1>${fin.title}</h1>
        <p class="hero-sub">${fin.subtitle}</p>
      </section>

      <div class="timer-bar">
        <div>
          <div style="font-size:12px;color:var(--muted);font-weight:700">CRONÓMETRO DE EXAMEN FINAL (3 HS)</div>
          <div class="timer-clock" id="examClock">03:00:00</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="timerStart">▶ Iniciar cronómetro</button>
          <button class="btn btn-ghost btn-sm" id="timerReset">↺ Reiniciar</button>
          <button class="btn btn-outline btn-sm" id="openAllSol">Mostrar todas las resoluciones</button>
          <button class="btn btn-ghost btn-sm" id="closeAllSol">Ocultar todas</button>
        </div>
      </div>

      <div class="block-divider">Bloque Teórico (3 puntos)</div>
      <article class="ex-card" id="final-teoria">
        <div class="ex-head">
          <div class="ex-title-group">
            <span class="ex-num-badge">Teoría T1 &amp; T2</span>
            <span class="ex-subtitle">Verdadero/Falso justificado + Demostración formal</span>
          </div>
        </div>
        <div class="ex-body prose">
          ${fin.theoryStatementHtml}
          <div class="ex-actions">
            <button class="btn btn-primary btn-sm" data-toggle-sol="final-teoria">Ver resolución oficial</button>
          </div>
          <div class="ex-solution" data-sol-box="final-teoria" hidden>
            <div class="ex-solution-label">Resolución Bloque Teórico</div>
            ${fin.theorySolutionHtml}
          </div>
        </div>
      </article>

      <div class="block-divider">Bloque Práctico (7 puntos — 5 ejercicios integradores)</div>
      ${fin.items.map((it) => `
        <article class="ex-card" id="${it.id}">
          <div class="ex-head">
            <div class="ex-title-group">
              <span class="ex-num-badge">Final · Problema P${it.num}</span>
              <span class="ex-subtitle">${it.titleHtml}</span>
            </div>
          </div>
          <div class="ex-body prose">
            ${it.statementHtml}
            <div class="ex-actions">
              <button class="btn btn-primary btn-sm" data-toggle-sol="${it.id}">Ver resolución oficial</button>
            </div>
            <div class="ex-solution" data-sol-box="${it.id}" hidden>
              <div class="ex-solution-label">Resolución Problema P${it.num}</div>
              ${it.solutionHtml}
            </div>
          </div>
        </article>
      `).join("")}
    `;
    mountExamTimer(main, fin.durationMinutes);
    wireSolutionToggles(main, "Ver resolución oficial", "Ocultar resolución oficial");
    main.querySelector("#openAllSol").addEventListener("click", () => setAllSolutions(main, true, "Ver resolución oficial", "Ocultar resolución oficial"));
    main.querySelector("#closeAllSol").addEventListener("click", () => setAllSolutions(main, false, "Ver resolución oficial", "Ocultar resolución oficial"));
  }

  function wireSolutionToggles(root, showTxt, hideTxt) {
    root.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = root.querySelector(`[data-sol-box="${btn.dataset.toggleSol}"]`);
        const open = box.hidden;
        box.hidden = !open;
        btn.textContent = open ? hideTxt : showTxt;
        if (open) renderMath(box);
      });
    });
  }

  function setAllSolutions(root, open, showTxt, hideTxt) {
    root.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      const box = root.querySelector(`[data-sol-box="${btn.dataset.toggleSol}"]`);
      if (!box) return;
      box.hidden = !open;
      btn.textContent = open ? hideTxt : showTxt;
      if (open) renderMath(box);
    });
  }

  /* =========================================================================
     GLOBAL SEARCH INDEX
     ========================================================================= */
  function stripHtml(html) {
    return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  const searchIndex = [];
  DATA.units.forEach((u) => {
    searchIndex.push({ route: u.id, tag: `Unidad ${u.num}`, title: u.title, text: stripHtml(u.html) });
  });
  DATA.practices.forEach((p) => {
    p.exercises.forEach((e) => {
      searchIndex.push({
        route: p.id,
        anchor: e.id,
        tag: `Ejercicio ${e.code}`,
        title: stripHtml(e.subtitleHtml) || `Ejercicio ${e.code}`,
        text: stripHtml(e.statementHtml + " " + e.solutionHtml),
      });
    });
  });
  DATA.theoryBank.vfItems.forEach((v) => {
    searchIndex.push({ route: "teorico", anchor: v.id, tag: `V/F #${v.num}`, title: stripHtml(v.statementHtml).slice(0, 90), text: stripHtml(v.justificationHtml) });
  });
  DATA.theoryBank.proofs.forEach((pr) => {
    searchIndex.push({ route: "teorico", anchor: pr.id, tag: `Demostración ${pr.num}`, title: stripHtml(pr.titleHtml), text: stripHtml(pr.bodyHtml) });
  });
  DATA.exams.coloquio.items.forEach((c) => {
    searchIndex.push({ route: "coloquio", anchor: c.id, tag: `Coloquio #${c.num}`, title: stripHtml(c.questionHtml), text: stripHtml(c.answerHtml) });
  });

  function initSearch() {
    const input = document.getElementById("globalSearch");
    const box = document.getElementById("searchResults");

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { box.hidden = true; return; }
      const hits = searchIndex
        .filter((it) => it.title.toLowerCase().includes(q) || it.text.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q))
        .slice(0, 12);

      if (!hits.length) {
        box.innerHTML = `<div class="search-hit"><div class="search-hit-snip">No se encontraron resultados para "${q}".</div></div>`;
      } else {
        box.innerHTML = hits.map((h) => `
          <a class="search-hit" href="#${h.route}" data-hit-route="${h.route}" data-hit-anchor="${h.anchor || ""}">
            <div><span class="search-hit-tag">${h.tag}</span><span class="search-hit-title">${h.title}</span></div>
            <div class="search-hit-snip">${h.text.slice(0, 115)}…</div>
          </a>
        `).join("");
        box.querySelectorAll(".search-hit").forEach((a) => {
          a.addEventListener("click", (e) => {
            e.preventDefault();
            box.hidden = true;
            input.value = "";
            navigate(a.dataset.hitRoute, a.dataset.hitAnchor || null);
          });
        });
      }
      box.hidden = false;
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) box.hidden = true;
    });
  }

  /* =========================================================================
     ROUTER & BOOTSTRAP
     ========================================================================= */
  function navigate(route, anchor = null) {
    const validRoutes = new Set(["plan", "u1", "u2", "u3", "u4", "u5", "u6", "u7", "teorico", "p1", "p2", "p3", "p4", "formulas", "parcial", "coloquio", "final"]);
    if (!validRoutes.has(route)) route = "plan";
    currentRoute = route;
    if (window.location.hash !== `#${route}`) {
      try { history.replaceState(null, "", `#${route}`); }
      catch { window.location.hash = route; }
    }
    clearTimer();
    if (window.AM3Graphs && window.AM3Graphs.clearRedrawers) window.AM3Graphs.clearRedrawers();
    highlightNav();
    closeMobileSidebar();

    const main = document.getElementById("mainContent");
    if (route === "plan") renderPlan(main);
    else if (route.startsWith("u")) renderUnit(main, route);
    else if (route === "teorico") renderTheoryBank(main, anchor && anchor.startsWith("proof-") ? "proofs" : "vf");
    else if (route.startsWith("p") && route.length === 2) renderPractice(main, route);
    else if (route === "formulas") renderFormulas(main);
    else if (route === "parcial") renderParcial(main);
    else if (route === "coloquio") renderColoquio(main);
    else if (route === "final") renderFinal(main);

    if (window.AM3Graphs) window.AM3Graphs.mountAll(main);
    renderMath(main);

    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          if (anchor.startsWith("proof-")) {
            const box = el.querySelector(`[data-sol-box="${anchor}"]`);
            const btn = el.querySelector(`[data-toggle-sol="${anchor}"]`);
            if (box && box.hidden) {
              box.hidden = false;
              if (btn) btn.textContent = "Ocultar demostración";
              renderMath(box);
            }
          }
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  function boot() {
    applyTheme();
    updateGlobalProgress();
    initSearch();

    document.getElementById("btnTheme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });
    document.getElementById("btnPrint").addEventListener("click", () => window.print());
    document.getElementById("openSidebar").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarBackdrop").classList.add("open");
    });
    document.getElementById("closeSidebar").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    window.addEventListener("hashchange", () => {
      const r = window.location.hash.replace(/^#/, "");
      if (r && r !== currentRoute) navigate(r);
    });

    const initial = window.location.hash.replace(/^#/, "") || "plan";
    navigate(initial);
  }

  // Wait until deferred KaTeX scripts are loaded so initial math renders immediately
  window.addEventListener("load", boot);
})();
