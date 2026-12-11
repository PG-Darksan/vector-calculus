/* ==========================================================================
   Vector Calculus Atlas — Main Application Controller
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.VC_DATA;
  const LABS = window.VC_LABS;

  const THEME_STORAGE = "vc_atlas_theme_v1";
  const COMPLETED_STORAGE = "vc_atlas_completed_v1";
  const WATCHED_STORAGE = "vc_atlas_watched_v1";
  const PERSONAL_VISIT_STORAGE = "vc_atlas_personal_visits_v1";
  const SESSION_VISIT_FLAG = "vc_atlas_session_counted_v1";
  const VISITOR_DAY_STORAGE = "vc_atlas_visitor_day_v1";
  const VISITOR_LAST_COUNT_STORAGE = "vc_atlas_visitor_last_count_v1";

  const VISITOR_API_BASE = "https://abacus.jasoncameron.dev";
  const VISITOR_NAMESPACE = "pg-darksan.github.io";
  const VISITOR_KEY = "vector-calculus-visits";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const redrawCallbacks = [];
  function registerRedraw(fn) {
    if (typeof fn === "function") redrawCallbacks.push(fn);
  }
  function redrawAllCanvases() {
    redrawCallbacks.forEach((fn) => {
      try {
        fn();
      } catch (_) {}
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
      });
    } catch (_) {}
  }
  window.VC_RENDER_MATH = renderMath;

  /* ------------------------------------------------------------------------
     1. Theme Toggle, Reading Progress, Sticky Nav & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initThemeAndNav() {
    const root = document.documentElement;
    const toggleBtn = $("#theme-toggle-btn");
    const moonIcon = $("#theme-icon-moon");
    const sunIcon = $("#theme-icon-sun");

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      if (moonIcon) moonIcon.style.display = theme === "dark" ? "none" : "block";
      if (sunIcon) sunIcon.style.display = theme === "dark" ? "block" : "none";
      try {
        window.localStorage.setItem(THEME_STORAGE, theme);
      } catch (_) {}
      window.requestAnimationFrame(redrawAllCanvases);
    }

    let initialTheme = "light";
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE);
      if (saved === "dark" || saved === "light") {
        initialTheme = saved;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initialTheme = "dark";
      }
    } catch (_) {}
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }

    // Mobile drawer
    const mobileBtn = $("#mobile-menu-btn");
    const mobileDrawer = $("#mobile-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileDrawer.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
      $$("a", mobileDrawer).forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.classList.remove("is-open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Reading progress & active section tracking
    const progressEl = $("#reading-progress");
    const navLinks = $$(".main-nav .nav-link");
    const sections = navLinks
      .map((a) => {
        const id = a.getAttribute("href");
        return id && id.startsWith("#") ? { link: a, el: $(id) } : null;
      })
      .filter((x) => x && x.el);

    function onScroll() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      if (progressEl) progressEl.style.width = `${pct.toFixed(2)}%`;

      const y = window.scrollY + 130;
      let active = sections[0];
      for (const s of sections) {
        if (s.el.offsetTop <= y) active = s;
      }
      sections.forEach((s) => s.link.classList.toggle("is-active", s === active));
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => window.requestAnimationFrame(redrawAllCanvases));
    onScroll();
  }

  /* ------------------------------------------------------------------------
     2. Lab Tab Switcher (Exposed so Chapters & Search can deep-link into Labs)
     ------------------------------------------------------------------------ */
  let switchLabTab = () => {};

  function initLabTabs() {
    const tabs = $$("[data-lab-tab]");
    const panels = $$(".lab-panel");

    switchLabTab = (labId, shouldScroll) => {
      tabs.forEach((t) => {
        const active = t.getAttribute("data-lab-tab") === labId;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.hidden = p.id !== labId;
      });
      window.requestAnimationFrame(() => {
        redrawAllCanvases();
        if (shouldScroll) {
          const sec = $("#labs");
          if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    };

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        switchLabTab(btn.getAttribute("data-lab-tab"), false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. 12-Chapter Curriculum & Interactive Reader
     ------------------------------------------------------------------------ */
  let selectChapterGlobal = () => {};

  function initCurriculum() {
    const filterBar = $("#stage-filter-bar");
    const grid = $("#chapter-grid");
    const reader = $("#chapter-reader");
    const progressText = $("#curriculum-progress-text");
    const progressFill = $("#curriculum-progress-fill");

    let activeStage = "all";
    let activeChapterId = DATA.CHAPTERS[0].id;
    let completed = new Set();

    try {
      const saved = JSON.parse(window.localStorage.getItem(COMPLETED_STORAGE) || "[]");
      if (Array.isArray(saved)) saved.forEach((id) => completed.add(id));
    } catch (_) {}

    function saveCompleted() {
      try {
        window.localStorage.setItem(COMPLETED_STORAGE, JSON.stringify(Array.from(completed)));
      } catch (_) {}
    }

    function updateProgress() {
      const total = DATA.CHAPTERS.length;
      const done = completed.size;
      if (progressText) progressText.textContent = `${done} / ${total} 章 学習済`;
      if (progressFill) progressFill.style.width = `${Math.round((done / total) * 100)}%`;
    }

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = DATA.STAGES.map(
        (st) => `
          <button type="button" class="preset-btn${String(activeStage) === String(st.id) ? " is-active" : ""}" data-stage-filter="${st.id}">
            ${escapeHtml(st.label)}
          </button>
        `
      ).join("");
      $$("[data-stage-filter]", filterBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-stage-filter");
          activeStage = val === "all" ? "all" : parseInt(val, 10);
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      if (!grid) return;
      const list =
        activeStage === "all"
          ? DATA.CHAPTERS
          : DATA.CHAPTERS.filter((c) => c.stage === activeStage);

      grid.innerHTML = list
        .map((ch) => {
          const isActive = ch.id === activeChapterId;
          const isDone = completed.has(ch.id);
          return `
            <button
              type="button"
              class="chapter-card${isActive ? " is-active" : ""}"
              style="--stage-color: var(--stage-${ch.stage});"
              data-ch-id="${ch.id}"
            >
              <div class="chapter-card-top">
                <span class="chapter-num-badge">CH.${ch.num} · STAGE ${ch.stage}</span>
                ${isDone ? '<span class="chapter-done-mark">✓ 完了</span>' : ""}
              </div>
              <div class="chapter-card-title">${escapeHtml(ch.shortTitle)}</div>
              <div class="chapter-card-sub">${escapeHtml(ch.subtitle)}</div>
            </button>
          `;
        })
        .join("");

      $$("[data-ch-id]", grid).forEach((btn) => {
        btn.addEventListener("click", () => {
          selectChapter(btn.getAttribute("data-ch-id"), false);
        });
      });
    }

    function renderReader() {
      if (!reader) return;
      const idx = DATA.CHAPTERS.findIndex((c) => c.id === activeChapterId);
      const ch = DATA.CHAPTERS[idx >= 0 ? idx : 0];
      const prevCh = idx > 0 ? DATA.CHAPTERS[idx - 1] : null;
      const nextCh = idx < DATA.CHAPTERS.length - 1 ? DATA.CHAPTERS[idx + 1] : null;
      const isDone = completed.has(ch.id);

      const sectionsHtml = ch.sections
        .map(
          (sec) => `
          <div class="concept-block">
            <h3>${escapeHtml(sec.heading)}</h3>
            <p>${sec.body}</p>
            ${(sec.formulas || [])
              .map(
                (f) => `
                <div class="formula-card">
                  <div class="formula-caption">${escapeHtml(f.caption)}</div>
                  <div>${f.tex}</div>
                </div>
              `
              )
              .join("")}
          </div>
        `
        )
        .join("");

      const chapterVideos = (DATA.VIDEOS || []).filter((v) => (v.chapterIds || []).includes(ch.id));
      const chapterVideosHtml = chapterVideos.length
        ? `
          <div class="chapter-videos-block" aria-label="この章の解説動画">
            <div class="chapter-videos-head">
              <h4>🎬 この章の図解アニメーション解説動画（${chapterVideos.length}本）</h4>
              <span class="mono" style="font-size:0.74rem;color:var(--text-muted);">再生ボタンでその場で視聴 · HD 720p</span>
            </div>
            <div class="chapter-video-grid">
              ${chapterVideos
                .map(
                  (v) => `
                  <div class="chapter-video-card" data-inline-vid="${escapeHtml(v.id)}">
                    <div class="video-stage">
                      <video controls playsinline preload="none" poster="${escapeHtml(v.poster)}">
                        <source src="${escapeHtml(v.src)}" type="video/mp4" />
                      </video>
                      <button type="button" class="video-play-cover" aria-label="${escapeHtml(v.title)}を再生">
                        <span class="video-play-circle">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <polygon points="6,4 20,12 6,20"></polygon>
                          </svg>
                        </span>
                      </button>
                      <span class="video-duration-badge">${escapeHtml(v.duration)}</span>
                      <a class="video-outro-pill" href="https://hisator-notebook.com/" target="_blank" rel="sponsored noopener noreferrer" hidden>
                        <img src="./assets/hisator-logo.png" width="20" height="20" alt="" aria-hidden="true" />
                        <span>HisatorNotebook ↗</span>
                      </a>
                      <div class="video-end-ad" hidden>
                        <div class="video-end-ad-inner">
                          <img class="video-end-ad-icon" src="./assets/hisator-logo.png" width="50" height="50" alt="HisatorNotebook" decoding="async" />
                          <span class="video-end-ad-badge">PR · 広告</span>
                          <h4 class="video-end-ad-brand">HisatorNotebook</h4>
                          <p class="video-end-ad-copy">マインドマップ・ノート・PDF・AI を 1 つのアプリに</p>
                          <p class="video-end-ad-sub">Windows / Android 対応</p>
                          <div class="video-end-ad-actions">
                            <a class="btn btn-warm btn-xs" href="https://hisator-notebook.com/" target="_blank" rel="sponsored noopener noreferrer">公式サイト ↗</a>
                            <button type="button" class="btn btn-ghost btn-xs video-end-btn" data-inline-replay>↻ もう一度</button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="chapter-video-card-body">
                      <div class="chapter-video-card-title">#${escapeHtml(v.num)} ${escapeHtml(v.shortTitle)}</div>
                      <p class="chapter-video-card-desc">${escapeHtml(v.desc)}</p>
                      <div class="chapter-video-card-foot">
                        <span class="mono" style="font-size:0.7rem;color:var(--accent-primary);">${escapeHtml(v.stageLabel)}</span>
                        <button type="button" class="btn btn-ghost btn-xs" data-open-theater="${escapeHtml(v.id)}">大画面で見る ↗</button>
                      </div>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `
        : "";

      reader.innerHTML = `
        <div class="reader-header">
          <div>
            <div class="reader-meta-row">
              <span class="stage-pill" style="color:var(--stage-${ch.stage});">CHAPTER ${ch.num} · STAGE ${ch.stage}</span>
              <span class="level-tag">${escapeHtml(ch.level)}</span>
            </div>
            <h3 class="reader-title">${escapeHtml(ch.title)}</h3>
            <p class="reader-summary">${ch.summary}</p>
          </div>
          <div class="reader-actions">
            <button type="button" class="btn btn-sm ${isDone ? "btn-primary" : "btn-secondary"}" id="toggle-complete-btn">
              ${isDone ? "✓ 学習済（解除する）" : "この章を学習済にする"}
            </button>
            <button type="button" class="btn btn-sm btn-ghost" id="jump-to-lab-btn">
              ${escapeHtml(ch.labLabel)} →
            </button>
          </div>
        </div>

        <div class="reader-body-grid">
          <div class="reader-main">
            ${chapterVideosHtml}
            ${sectionsHtml}
            <div class="example-box">
              <div class="example-eyebrow">Worked Example · 演習例題</div>
              <h4>${escapeHtml(ch.example.title)}</h4>
              <p style="font-size:0.92rem;color:var(--text-primary);margin-bottom:8px;"><strong>問題：</strong>${ch.example.problem}</p>
              <ol class="example-steps">
                ${ch.example.steps.map((s) => `<li>${s}</li>`).join("")}
              </ol>
            </div>
          </div>

          <div class="reader-side">
            <div class="concept-block">
              <h3>この章の到達目標</h3>
              <ul class="objectives-list">
                ${ch.objectives.map((o) => `<li>${o}</li>`).join("")}
              </ul>
            </div>

            <div class="intuition-card">
              <h4>幾何・物理の直感イメージ</h4>
              <p>${ch.intuition}</p>
            </div>

            <div class="concept-block">
              <h3>核心のまとめ</h3>
              <p>${ch.takeaway}</p>
            </div>
          </div>
        </div>

        <div class="reader-nav-footer">
          <div>
            ${
              prevCh
                ? `<button type="button" class="btn btn-ghost btn-sm" id="reader-prev-btn">← 第${prevCh.num}章：${escapeHtml(prevCh.shortTitle)}</button>`
                : `<span></span>`
            }
          </div>
          <div>
            ${
              nextCh
                ? `<button type="button" class="btn btn-primary btn-sm" id="reader-next-btn">第${nextCh.num}章：${escapeHtml(nextCh.shortTitle)} →</button>`
                : `<a class="btn btn-warm btn-sm" href="#quiz-glossary">実戦演習クイズ 20問に挑戦する →</a>`
            }
          </div>
        </div>
      `;

      renderMath(reader);
      if (typeof bindInlineVideoCards === "function") {
        bindInlineVideoCards(reader);
      }

      const doneBtn = $("#toggle-complete-btn", reader);
      if (doneBtn) {
        doneBtn.addEventListener("click", () => {
          if (completed.has(ch.id)) completed.delete(ch.id);
          else completed.add(ch.id);
          saveCompleted();
          updateProgress();
          renderGrid();
          renderReader();
        });
      }

      const labBtn = $("#jump-to-lab-btn", reader);
      if (labBtn) {
        labBtn.addEventListener("click", () => switchLabTab(ch.labId, true));
      }

      const prevBtn = $("#reader-prev-btn", reader);
      if (prevBtn && prevCh) {
        prevBtn.addEventListener("click", () => selectChapter(prevCh.id, true));
      }

      const nextBtn = $("#reader-next-btn", reader);
      if (nextBtn && nextCh) {
        nextBtn.addEventListener("click", () => selectChapter(nextCh.id, true));
      }
    }

    function selectChapter(id, shouldScroll) {
      activeChapterId = id;
      const target = DATA.CHAPTERS.find((c) => c.id === id);
      if (target && activeStage !== "all" && activeStage !== target.stage) {
        activeStage = "all";
        renderFilters();
      }
      renderGrid();
      renderReader();
      if (shouldScroll && reader) {
        reader.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    selectChapterGlobal = selectChapter;
    updateProgress();
    renderFilters();
    renderGrid();
    renderReader();
  }

  /* ------------------------------------------------------------------------
     4. Reference Section (Unified Theorems, Coordinates, Identities, Physics, Pitfalls)
     ------------------------------------------------------------------------ */
  function initReferenceSection() {
    // 4a. Unified Theorems Table
    const thBody = $("#unified-theorems-tbody");
    if (thBody) {
      thBody.innerHTML = DATA.UNIFIED_THEOREMS.map(
        (t) => `
          <tr>
            <td><span class="mono" style="font-size:0.78rem;font-weight:700;color:var(--accent-primary);">${escapeHtml(t.dim)}</span></td>
            <td>
              <div style="font-weight:700;">${escapeHtml(t.name)}</div>
              <div class="mono" style="font-size:0.72rem;color:var(--text-muted);">${escapeHtml(t.en)}</div>
            </td>
            <td>${t.formula}</td>
            <td>${t.operator}</td>
            <td>${t.domain}</td>
          </tr>
        `
      ).join("");
      renderMath(thBody);
    }

    // 4b. Coordinate System Formulas Switcher
    const coordTabs = $$("[data-coord-tab]");
    const coordGrid = $("#coord-formula-grid");

    function renderCoord(key) {
      const c = DATA.COORDINATES[key] || DATA.COORDINATES.cartesian;
      coordTabs.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-coord-tab") === key));
      if (!coordGrid) return;
      coordGrid.innerHTML = c.items
        .map(
          (item) => `
            <div class="coord-formula-card">
              <div class="coord-formula-label">${escapeHtml(item.title)}</div>
              <div>${item.tex}</div>
            </div>
          `
        )
        .join("");
      renderMath(coordGrid);
    }
    coordTabs.forEach((b) => {
      b.addEventListener("click", () => renderCoord(b.getAttribute("data-coord-tab")));
    });
    renderCoord("spherical");

    // 4c. Vector Identities
    const idGrid = $("#identities-grid");
    if (idGrid) {
      idGrid.innerHTML = DATA.IDENTITIES.map(
        (group) => `
          <article class="identity-card">
            <h4>${escapeHtml(group.title)}</h4>
            <div class="identity-list">
              ${group.items
                .map(
                  (it) => `
                  <div class="identity-item">
                    <div>${it.tex}</div>
                    <div class="identity-item-note">${it.note}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </article>
        `
      ).join("");
      renderMath(idGrid);
    }

    // 4d. Physics Bridge (with direct explainer video triggers)
    const phyGrid = $("#physics-bridge-grid");
    if (phyGrid) {
      const physicsVideoTargets = ["physics-1", "physics-2", "physics-3", "physics-4"];
      phyGrid.innerHTML = DATA.PHYSICS_BRIDGE.map((p, idx) => {
        const targetKey = physicsVideoTargets[idx];
        const vids = (DATA.VIDEOS || []).filter((v) => (v.refTargets || []).includes(targetKey));
        const videoBtnHtml = vids
          .slice(0, 2)
          .map(
            (v) => `
              <button type="button" class="ref-video-trigger" data-modal-vid="${escapeHtml(v.id)}">
                <img src="${escapeHtml(v.poster)}" alt="" loading="lazy" decoding="async" />
                <span class="ref-video-trigger-text">
                  <span class="ref-video-trigger-kicker">▶ 解説動画 #${escapeHtml(v.num)} (${escapeHtml(v.duration)})</span>
                  <span class="ref-video-trigger-title">${escapeHtml(v.shortTitle)}</span>
                </span>
              </button>
            `
          )
          .join("");
        return `
          <article class="physics-card">
            <span class="physics-tag">${escapeHtml(p.tag)}</span>
            <h4>${escapeHtml(p.title)}</h4>
            <div class="physics-pair">
              <div class="physics-form">
                <div class="physics-form-label">微分形（局所法則）</div>
                <div>${p.diff}</div>
              </div>
              <div class="physics-form">
                <div class="physics-form-label">積分形 / 保存則</div>
                <div>${p.integ}</div>
              </div>
            </div>
            <p style="font-size:0.86rem;color:var(--text-secondary);">${p.desc}</p>
            ${videoBtnHtml}
          </article>
        `;
      }).join("");
      renderMath(phyGrid);
      $$("[data-modal-vid]", phyGrid).forEach((btn) => {
        btn.addEventListener("click", () => openVideoModalGlobal(btn.getAttribute("data-modal-vid")));
      });
    }

    // 4e. Classic Pitfalls (with direct counterexample explainer video triggers)
    const pitGrid = $("#pitfalls-grid");
    if (pitGrid) {
      pitGrid.innerHTML = DATA.PITFALLS.map((p, idx) => {
        const key = `pitfall-${idx + 1}`;
        const v = (DATA.VIDEOS || []).find((item) => (item.refTargets || []).includes(key));
        const videoBtnHtml = v
          ? `
            <button type="button" class="ref-video-trigger" data-modal-vid="${escapeHtml(v.id)}">
              <img src="${escapeHtml(v.poster)}" alt="" loading="lazy" decoding="async" />
              <span class="ref-video-trigger-text">
                <span class="ref-video-trigger-kicker">▶ 反例を動画で確認 #${escapeHtml(v.num)} (${escapeHtml(v.duration)})</span>
                <span class="ref-video-trigger-title">${escapeHtml(v.shortTitle)}</span>
              </span>
            </button>
          `
          : "";
        return `
          <article class="pitfall-card">
            <span class="pitfall-myth">${escapeHtml(p.myth)}</span>
            <h4>${escapeHtml(p.title)}</h4>
            <p>${p.desc}</p>
            <div class="pitfall-counter">${p.counter}</div>
            ${videoBtnHtml}
          </article>
        `;
      }).join("");
      renderMath(pitGrid);
      $$("[data-modal-vid]", pitGrid).forEach((btn) => {
        btn.addEventListener("click", () => openVideoModalGlobal(btn.getAttribute("data-modal-vid")));
      });
    }

    // 4f. Unified Theorems Video Strip
    const unifiedStrip = $("#unified-videos-strip");
    if (unifiedStrip) {
      const unifiedVids = (DATA.VIDEOS || []).filter((v) => (v.refTargets || []).includes("unified"));
      if (unifiedVids.length) {
        unifiedStrip.innerHTML = renderMiniVideoStripHtml("🎬 積分定理の統一・使い分け 解説動画", unifiedVids);
        $$("[data-modal-vid]", unifiedStrip).forEach((btn) => {
          btn.addEventListener("click", () => openVideoModalGlobal(btn.getAttribute("data-modal-vid")));
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Practice Quiz (20 Questions) & Searchable Glossary (48 Terms)
     ------------------------------------------------------------------------ */
  function initQuizAndGlossary() {
    const qgTabs = $$("[data-qg-tab]");
    const quizPane = $("#pane-quiz");
    const glossaryPane = $("#pane-glossary");

    function switchQG(tab) {
      qgTabs.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-qg-tab") === tab));
      if (quizPane) quizPane.hidden = tab !== "quiz";
      if (glossaryPane) glossaryPane.hidden = tab !== "glossary";
    }
    qgTabs.forEach((b) => b.addEventListener("click", () => switchQG(b.getAttribute("data-qg-tab"))));

    // --- Quiz ---
    const allQ = DATA.QUIZ_QUESTIONS;
    const catBar = $("#quiz-cat-bar");
    const stage = $("#quiz-stage");
    const cats = ["すべて", ...Array.from(new Set(allQ.map((q) => q.cat)))];

    let activeCat = "すべて";
    let pool = [...allQ];
    let idx = 0;
    let score = 0;
    let wrongIds = [];
    let answered = false;

    if (catBar) {
      catBar.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="preset-btn${c === "すべて" ? " is-active" : ""}" data-qcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        )
        .join("");
      $$("[data-qcat]", catBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-qcat");
          $$("[data-qcat]", catBar).forEach((b) => b.classList.toggle("is-active", b === btn));
          startQuiz();
        });
      });
    }

    function startQuiz(customPool) {
      pool = customPool || (activeCat === "すべて" ? [...allQ] : allQ.filter((q) => q.cat === activeCat));
      idx = 0;
      score = 0;
      wrongIds = [];
      answered = false;
      renderQuestion();
    }

    function renderQuestion() {
      if (!stage) return;
      const fill = $("#quiz-progress-fill");
      const counter = $("#quiz-counter-label");

      if (idx >= pool.length) {
        if (fill) fill.style.width = "100%";
        if (counter) counter.textContent = `完了 (${pool.length} / ${pool.length})`;
        const pct = Math.round((score / Math.max(1, pool.length)) * 100);
        const rank =
          pct >= 90
            ? "大学院入試・数理物理マスター級"
            : pct >= 70
              ? "大学単位・優秀合格水準"
              : pct >= 50
                ? "基礎定着中。定理の条件を再確認"
                : "実験室で直感を掴みながら復習";

        stage.innerHTML = `
          <div style="text-align:center; padding: 16px 0;">
            <p class="section-eyebrow" style="margin-bottom:6px;">QUIZ RESULT</p>
            <h3 style="font-size:1.6rem; margin-bottom:8px;">
              ${score} / ${pool.length} 問正解（正答率 ${pct}%）
            </h3>
            <p style="color:var(--text-secondary); margin-bottom:20px;">到達判定：<strong>${rank}</strong></p>
            <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
              <button type="button" class="btn btn-primary btn-sm" id="quiz-retry-btn">再挑戦</button>
              ${
                wrongIds.length > 0
                  ? `<button type="button" class="btn btn-secondary btn-sm" id="quiz-review-wrong-btn">間違えた ${wrongIds.length} 問だけ復習</button>`
                  : ""
              }
            </div>
          </div>
        `;
        $("#quiz-retry-btn", stage)?.addEventListener("click", () => startQuiz());
        $("#quiz-review-wrong-btn", stage)?.addEventListener("click", () => {
          const subset = allQ.filter((q) => wrongIds.includes(q.id));
          startQuiz(subset);
        });
        return;
      }

      const q = pool[idx];
      answered = false;
      if (fill) fill.style.width = `${(idx / pool.length) * 100}%`;
      if (counter) counter.textContent = `第 ${idx + 1} 問 / 全 ${pool.length} 問（現在 ${score} 正解）`;

      const keys = ["A", "B", "C", "D"];
      stage.innerHTML = `
        <div class="quiz-q-cat">${escapeHtml(q.cat)}</div>
        <div class="quiz-q-text">${q.question}</div>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, i) => `
              <button type="button" class="quiz-option" data-opt-idx="${i}">
                <span class="quiz-option-key">${keys[i]}</span>
                <span>${opt}</span>
              </button>
            `
            )
            .join("")}
        </div>
        <div class="quiz-explanation" id="quiz-exp" hidden></div>
        <div style="display:flex; justify-content:flex-end;">
          <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn" hidden>
            ${idx + 1 < pool.length ? "次の問題へ →" : "結果を見る →"}
          </button>
        </div>
      `;
      renderMath(stage);

      const optBtns = $$(".quiz-option", stage);
      const expEl = $("#quiz-exp", stage);
      const nextBtn = $("#quiz-next-btn", stage);

      optBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = parseInt(btn.getAttribute("data-opt-idx"), 10);
          const isOk = chosen === q.answer;
          if (isOk) score += 1;
          else wrongIds.push(q.id);

          optBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === q.answer) b.classList.add("is-correct");
            else if (i === chosen && !isOk) b.classList.add("is-wrong");
          });

          if (expEl) {
            expEl.hidden = false;
            expEl.innerHTML = `<strong>${isOk ? "✓ 正解" : "✕ 不正解 — "}</strong> ${q.explanation}`;
            renderMath(expEl);
          }
          if (nextBtn) nextBtn.hidden = false;
          if (counter) counter.textContent = `第 ${idx + 1} 問 / 全 ${pool.length} 問（現在 ${score} 正解）`;
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          idx += 1;
          renderQuestion();
        });
      }
    }

    startQuiz();

    // --- Glossary ---
    const gSearch = $("#glossary-search-input");
    const gCatBar = $("#glossary-cat-bar");
    const gGrid = $("#glossary-grid");
    const gCount = $("#glossary-count-note");
    const gCats = ["すべて", ...Array.from(new Set(DATA.GLOSSARY.map((g) => g.cat)))];
    let gActiveCat = "すべて";
    let gQuery = "";

    function renderGlossary() {
      if (!gGrid) return;
      const q = gQuery.trim().toLowerCase();
      const filtered = DATA.GLOSSARY.filter((item) => {
        const catOk = gActiveCat === "すべて" || item.cat === gActiveCat;
        if (!catOk) return false;
        if (!q) return true;
        return (
          item.term.toLowerCase().includes(q) ||
          item.en.toLowerCase().includes(q) ||
          item.def.toLowerCase().includes(q) ||
          item.cat.toLowerCase().includes(q)
        );
      });

      if (gCount) gCount.textContent = `${filtered.length} / ${DATA.GLOSSARY.length} 語を表示`;

      if (filtered.length === 0) {
        gGrid.innerHTML = `<p style="color:var(--text-muted);padding:16px 0;">該当する用語が見つかりませんでした。</p>`;
        return;
      }

      gGrid.innerHTML = filtered
        .map(
          (item) => `
            <article class="glossary-card">
              <span class="glossary-cat">${escapeHtml(item.cat)}</span>
              <div class="glossary-term">${escapeHtml(item.term)}</div>
              <div class="glossary-en">${escapeHtml(item.en)}</div>
              <p class="glossary-def">${item.def}</p>
              <div class="glossary-formula">${item.formula}</div>
            </article>
          `
        )
        .join("");
      renderMath(gGrid);
    }

    if (gCatBar) {
      gCatBar.innerHTML = gCats
        .map(
          (c) =>
            `<button type="button" class="preset-btn${c === "すべて" ? " is-active" : ""}" data-gcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        )
        .join("");
      $$("[data-gcat]", gCatBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          gActiveCat = btn.getAttribute("data-gcat");
          $$("[data-gcat]", gCatBar).forEach((b) => b.classList.toggle("is-active", b === btn));
          renderGlossary();
        });
      });
    }

    if (gSearch) {
      gSearch.addEventListener("input", () => {
        gQuery = gSearch.value;
        renderGlossary();
      });
    }

    renderGlossary();

    return {
      openGlossaryWithQuery: (term) => {
        switchQG("glossary");
        gActiveCat = "すべて";
        gQuery = term || "";
        if (gSearch) gSearch.value = gQuery;
        if (gCatBar) {
          $$("[data-gcat]", gCatBar).forEach((b) =>
            b.classList.toggle("is-active", b.getAttribute("data-gcat") === "すべて")
          );
        }
        renderGlossary();
        const sec = $("#quiz-glossary");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     6. Global Quick Search Modal ('/' or Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function initSearchModal(qgApi) {
    const openBtn = $("#open-search-btn");
    const closeBtn = $("#close-search-btn");
    const backdrop = $("#search-modal-backdrop");
    const input = $("#search-modal-input");
    const results = $("#search-modal-results");
    if (!backdrop || !input || !results) return;

    const index = [];

    (DATA.VIDEOS || []).forEach((v) => {
      index.push({
        kind: `動画 #${v.num}`,
        title: v.title,
        sub: v.desc,
        search: `${v.title} ${v.shortTitle} ${v.desc} ${v.stageLabel} ${v.formulaPlain}`.toLowerCase(),
        action: () => playInTheaterGlobal(v.id, true)
      });
    });

    DATA.CHAPTERS.forEach((ch) => {
      index.push({
        kind: `第${ch.num}章`,
        title: ch.title,
        sub: ch.subtitle,
        search: `${ch.title} ${ch.subtitle} ${ch.summary}`.toLowerCase(),
        action: () => selectChapterGlobal(ch.id, true)
      });
    });

    const labMeta = [
      { id: "lab-field2d", title: "ラボ1：2Dベクトル場 & grad / div / rot プローブ", sub: "水車回転・湧き出し・剪断流・穴あき渦場" },
      { id: "lab-line-green", title: "ラボ2：線積分・経路独立性 & グリーンの定理", sub: "2経路比較・保存場・閉曲線循環と面積積分" },
      { id: "lab-curve3d", title: "ラボ3：3D空間曲線 & フルネ＝セレ動標構", sub: "T, N, B・接触円・曲率 κ・捩率 τ・常螺旋" },
      { id: "lab-gauss-stokes", title: "ラボ4：ガウスの発散定理 & ストークスの定理 3D", sub: "閉曲面流束・変形ドームの不変性検証" },
      { id: "lab-curvilinear", title: "ラボ5：直交曲線座標（円柱・球座標）& 体積要素 dV", sub: "スケール因子 h_i・ヤコビアン r² sin θ" }
    ];
    labMeta.forEach((l) => {
      index.push({
        kind: "実験室",
        title: l.title,
        sub: l.sub,
        search: `${l.title} ${l.sub}`.toLowerCase(),
        action: () => switchLabTab(l.id, true)
      });
    });

    DATA.GLOSSARY.forEach((g) => {
      index.push({
        kind: "用語辞典",
        title: `${g.term} (${g.en})`,
        sub: g.def,
        search: `${g.term} ${g.en} ${g.def} ${g.cat}`.toLowerCase(),
        action: () => qgApi.openGlossaryWithQuery(g.term)
      });
    });

    function renderResults(query) {
      const q = (query || "").trim().toLowerCase();
      const hits = q ? index.filter((item) => item.search.includes(q)).slice(0, 14) : index.slice(0, 10);
      results.innerHTML = "";
      if (hits.length === 0) {
        results.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.88rem;">一致する項目がありません</div>`;
        return;
      }
      hits.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-result-btn";
        btn.innerHTML = `
          <div>
            <div class="search-result-title">${escapeHtml(item.title)}</div>
            <div class="search-result-sub">${escapeHtml(item.sub)}</div>
          </div>
          <span class="search-result-kind">${escapeHtml(item.kind)}</span>
        `;
        btn.addEventListener("click", () => {
          closeModal();
          item.action();
        });
        results.appendChild(btn);
      });
    }

    function openModal() {
      backdrop.hidden = false;
      input.value = "";
      renderResults("");
      window.setTimeout(() => input.focus(), 20);
    }

    function closeModal() {
      backdrop.hidden = true;
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    input.addEventListener("input", () => renderResults(input.value));

    document.addEventListener("keydown", (e) => {
      const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(
        (document.activeElement && document.activeElement.tagName) || ""
      );
      if (((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !inField)) && backdrop.hidden) {
        e.preventDefault();
        openModal();
      } else if (e.key === "Escape" && !backdrop.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6b. HD Video Lecture Theater, Inline Players, Lab Strips & Lightbox Modal
     ------------------------------------------------------------------------ */
  let playInTheaterGlobal = () => {};
  let openVideoModalGlobal = () => {};
  let bindInlineVideoCards = () => {};

  function renderMiniVideoStripHtml(heading, videos) {
    return `
      <div class="inline-video-strip-head">
        <span class="inline-video-strip-title">${escapeHtml(heading)}（${videos.length}本）</span>
        <a class="btn btn-ghost btn-xs" href="#videos">全36本シアターへ →</a>
      </div>
      <div class="inline-video-cards">
        ${videos
          .map(
            (v) => `
            <button type="button" class="mini-video-btn" data-modal-vid="${escapeHtml(v.id)}">
              <span class="mini-video-thumb">
                <img src="${escapeHtml(v.poster)}" alt="" loading="lazy" decoding="async" />
                <span class="mini-video-play"><span>▶</span></span>
                <span class="playlist-thumb-dur">${escapeHtml(v.duration)}</span>
              </span>
              <span class="mini-video-body">
                <span class="mini-video-num">#${escapeHtml(v.num)} · ${escapeHtml(v.stageLabel)}</span>
                <span class="mini-video-title">${escapeHtml(v.shortTitle)}</span>
              </span>
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }

  function pauseAllOtherVideos(activeEl) {
    $$("video").forEach((vid) => {
      if (vid !== activeEl && !vid.paused) {
        try {
          vid.pause();
        } catch (_) {}
      }
    });
  }

  function initVideoSystem() {
    const videos = DATA.VIDEOS || [];
    if (videos.length === 0) return;

    const byId = new Map(videos.map((v) => [v.id, v]));
    const watched = new Set();
    try {
      const saved = JSON.parse(window.localStorage.getItem(WATCHED_STORAGE) || "[]");
      if (Array.isArray(saved)) saved.forEach((id) => watched.add(id));
    } catch (_) {}

    function markWatched(id) {
      if (!id || watched.has(id)) return;
      watched.add(id);
      try {
        window.localStorage.setItem(WATCHED_STORAGE, JSON.stringify(Array.from(watched)));
      } catch (_) {}
      updateWatchedUI();
      renderPlaylist();
      const chip = $("#theater-watched-chip");
      if (chip && activeVideo && activeVideo.id === id) chip.hidden = false;
    }

    function updateWatchedUI() {
      const txt = $("#video-watched-text");
      const fill = $("#video-watched-fill");
      const done = watched.size;
      if (txt) txt.textContent = `${done} / ${videos.length} 本 視聴済`;
      if (fill) fill.style.width = `${Math.round((done / videos.length) * 100)}%`;
    }

    // --- Main Theater ---
    const catBar = $("#theater-cat-bar");
    const searchInput = $("#theater-search-input");
    const autoNextCb = $("#theater-autonext");
    const playlistEl = $("#theater-playlist");
    const listCountEl = $("#theater-list-count");
    const videoEl = $("#theater-video");
    const playCover = $("#theater-play-cover");
    const durBadge = $("#theater-duration");
    const outroPill = $("#theater-outro-pill");
    const endAd = $("#theater-end-ad");
    const replayBtn = $("#theater-replay-btn");
    const endNextBtn = $("#theater-end-next-btn");
    const prevBtn = $("#theater-prev-btn");
    const nextBtn = $("#theater-next-btn");

    let activeCat = "all";
    let searchQuery = "";
    let activeVideo = videos[0];
    let autoNextTimer = 0;

    function clearAutoNext() {
      if (autoNextTimer) {
        window.clearTimeout(autoNextTimer);
        autoNextTimer = 0;
      }
    }

    function getFilteredVideos() {
      const q = searchQuery.trim().toLowerCase();
      return videos.filter((v) => {
        const catOk = activeCat === "all" || String(v.stage) === String(activeCat);
        if (!catOk) return false;
        if (!q) return true;
        return (
          v.title.toLowerCase().includes(q) ||
          v.shortTitle.toLowerCase().includes(q) ||
          v.desc.toLowerCase().includes(q) ||
          v.stageLabel.toLowerCase().includes(q) ||
          v.formulaPlain.toLowerCase().includes(q)
        );
      });
    }

    function renderCatBar() {
      if (!catBar) return;
      catBar.innerHTML = (DATA.VIDEO_CATEGORIES || [])
        .map(
          (c) => `
            <button type="button" class="preset-btn${String(activeCat) === String(c.id) ? " is-active" : ""}" data-vcat="${escapeHtml(c.id)}">
              ${escapeHtml(c.label)}
            </button>
          `
        )
        .join("");
      $$("[data-vcat]", catBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-vcat");
          renderCatBar();
          renderPlaylist();
        });
      });
    }

    function renderPlaylist() {
      if (!playlistEl) return;
      const list = getFilteredVideos();
      if (listCountEl) listCountEl.textContent = `${list.length} / ${videos.length} 本を表示`;
      if (list.length === 0) {
        playlistEl.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.84rem;">該当する動画がありません</div>`;
        return;
      }
      playlistEl.innerHTML = list
        .map((v) => {
          const isAct = activeVideo && v.id === activeVideo.id;
          const isW = watched.has(v.id);
          return `
            <button type="button" class="playlist-item${isAct ? " is-active" : ""}" data-vid="${escapeHtml(v.id)}" role="listitem">
              <span class="playlist-thumb-wrap">
                <img src="${escapeHtml(v.poster)}" alt="" loading="lazy" decoding="async" />
                <span class="playlist-thumb-dur">${escapeHtml(v.duration)}</span>
              </span>
              <span class="playlist-item-meta">
                <span class="playlist-item-top">
                  <span>#${escapeHtml(v.num)}</span>
                  <span>·</span>
                  <span>${escapeHtml(v.stageLabel)}</span>
                  ${isW ? '<span class="playlist-watched-dot">✓</span>' : ""}
                </span>
                <span class="playlist-item-title">${escapeHtml(v.shortTitle)}</span>
              </span>
            </button>
          `;
        })
        .join("");

      $$("[data-vid]", playlistEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          loadTheaterVideo(btn.getAttribute("data-vid"), true);
        });
      });
    }

    function renderTheaterMeta(v) {
      const numEl = $("#theater-num-pill");
      const stageEl = $("#theater-stage-pill");
      const watchedEl = $("#theater-watched-chip");
      const titleEl = $("#theater-title");
      const formulaEl = $("#theater-formula");
      const descEl = $("#theater-desc");
      const beatsEl = $("#theater-beats");
      const deepEl = $("#theater-deep-links");

      if (numEl) numEl.textContent = `#${v.num} / ${videos.length}`;
      if (stageEl) stageEl.textContent = v.stageLabel;
      if (watchedEl) watchedEl.hidden = !watched.has(v.id);
      if (titleEl) titleEl.textContent = v.title;
      if (formulaEl) {
        formulaEl.innerHTML = v.formula;
        renderMath(formulaEl);
      }
      if (descEl) descEl.textContent = v.desc;
      if (beatsEl) {
        beatsEl.innerHTML = (v.beats || [])
          .map((b) => `<span class="theater-beat-chip">${escapeHtml(b)}</span>`)
          .join("");
      }
      if (deepEl) {
        const links = [];
        (v.chapterIds || []).forEach((cid) => {
          const ch = DATA.CHAPTERS.find((c) => c.id === cid);
          if (ch) {
            links.push(
              `<button type="button" class="btn btn-secondary btn-xs" data-jump-ch="${escapeHtml(ch.id)}">📖 第${ch.num}章：${escapeHtml(ch.shortTitle)} を読む</button>`
            );
          }
        });
        (v.labIds || []).forEach((lid) => {
          links.push(
            `<button type="button" class="btn btn-ghost btn-xs" data-jump-lab="${escapeHtml(lid)}">🔬 対応する動く実験室へ →</button>`
          );
        });
        deepEl.innerHTML = links.join("");
        $$("[data-jump-ch]", deepEl).forEach((b) =>
          b.addEventListener("click", () => selectChapterGlobal(b.getAttribute("data-jump-ch"), true))
        );
        $$("[data-jump-lab]", deepEl).forEach((b) =>
          b.addEventListener("click", () => switchLabTab(b.getAttribute("data-jump-lab"), true))
        );
      }
    }

    function loadTheaterVideo(id, autoPlay) {
      const v = byId.get(id) || videos[0];
      if (!v || !videoEl) return;
      clearAutoNext();
      activeVideo = v;

      if (outroPill) outroPill.hidden = true;
      if (endAd) endAd.hidden = true;
      if (durBadge) durBadge.textContent = v.duration;

      videoEl.pause();
      videoEl.poster = v.poster;
      const srcEl = $("source", videoEl);
      if (srcEl) {
        srcEl.src = v.src;
      } else {
        videoEl.src = v.src;
      }
      videoEl.load();

      renderTheaterMeta(v);
      renderPlaylist();

      if (autoPlay) {
        if (playCover) playCover.hidden = true;
        pauseAllOtherVideos(videoEl);
        const p = videoEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            if (playCover) playCover.hidden = false;
          });
        }
      } else if (playCover) {
        playCover.hidden = false;
      }
    }

    function stepVideo(delta) {
      const list = getFilteredVideos();
      const pool = list.length ? list : videos;
      const curIdx = pool.findIndex((v) => v.id === activeVideo.id);
      const nextIdx = (curIdx + delta + pool.length) % pool.length;
      loadTheaterVideo(pool[nextIdx].id, true);
    }

    if (playCover && videoEl) {
      playCover.addEventListener("click", () => {
        clearAutoNext();
        playCover.hidden = true;
        if (endAd) endAd.hidden = true;
        pauseAllOtherVideos(videoEl);
        videoEl.play().catch(() => {
          playCover.hidden = false;
        });
      });
    }

    if (videoEl) {
      videoEl.addEventListener("play", () => {
        clearAutoNext();
        if (playCover) playCover.hidden = true;
        if (endAd) endAd.hidden = true;
        pauseAllOtherVideos(videoEl);
      });
      const syncTheaterOutro = () => {
        if (!activeVideo) return;
        const outroAt = activeVideo.outroStartSec || 14;
        if (outroPill) {
          outroPill.hidden = !(videoEl.currentTime >= outroAt && !videoEl.ended);
        }
        if (videoEl.currentTime >= outroAt - 1) {
          markWatched(activeVideo.id);
        }
      };
      videoEl.addEventListener("timeupdate", syncTheaterOutro);
      videoEl.addEventListener("seeked", syncTheaterOutro);
      videoEl.addEventListener("ended", () => {
        markWatched(activeVideo.id);
        if (outroPill) outroPill.hidden = true;
        if (endAd) endAd.hidden = false;
        if (autoNextCb && autoNextCb.checked) {
          clearAutoNext();
          autoNextTimer = window.setTimeout(() => {
            if (endAd && !endAd.hidden) stepVideo(1);
          }, 3400);
        }
      });
    }

    if (replayBtn && videoEl) {
      replayBtn.addEventListener("click", () => {
        clearAutoNext();
        if (endAd) endAd.hidden = true;
        videoEl.currentTime = 0;
        pauseAllOtherVideos(videoEl);
        videoEl.play().catch(() => {});
      });
    }
    if (endNextBtn) endNextBtn.addEventListener("click", () => stepVideo(1));
    if (prevBtn) prevBtn.addEventListener("click", () => stepVideo(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepVideo(1));
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderPlaylist();
      });
    }

    playInTheaterGlobal = (id, shouldScroll) => {
      const v = byId.get(id);
      if (!v) return;
      if (activeCat !== "all" && String(v.stage) !== String(activeCat)) {
        activeCat = "all";
        renderCatBar();
      }
      if (searchQuery) {
        searchQuery = "";
        if (searchInput) searchInput.value = "";
      }
      loadTheaterVideo(v.id, true);
      if (shouldScroll) {
        const sec = $("#videos");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // --- Global HD Video Lightbox Modal ---
    const modalBackdrop = $("#video-modal-backdrop");
    const modalVideo = $("#modal-video");
    const modalCloseBtn = $("#close-video-modal-btn");
    const modalOutroPill = $("#modal-outro-pill");
    const modalEndAd = $("#modal-end-ad");
    const modalReplayBtn = $("#modal-replay-btn");
    const modalNextBtn = $("#modal-next-btn");
    let modalCurrentVideo = null;

    function closeVideoModal() {
      if (!modalBackdrop) return;
      modalBackdrop.hidden = true;
      if (modalVideo) {
        try {
          modalVideo.pause();
        } catch (_) {}
      }
    }

    openVideoModalGlobal = (id) => {
      const v = byId.get(id);
      if (!v || !modalBackdrop || !modalVideo) return;
      modalCurrentVideo = v;
      pauseAllOtherVideos(modalVideo);
      if (modalOutroPill) modalOutroPill.hidden = true;
      if (modalEndAd) modalEndAd.hidden = true;

      const numEl = $("#video-modal-num");
      const stageEl = $("#video-modal-stage");
      const titleEl = $("#video-modal-title");
      const formulaEl = $("#video-modal-formula");
      const descEl = $("#video-modal-desc");

      if (numEl) numEl.textContent = `#${v.num}`;
      if (stageEl) stageEl.textContent = v.stageLabel;
      if (titleEl) titleEl.textContent = v.title;
      if (formulaEl) {
        formulaEl.innerHTML = v.formula;
        renderMath(formulaEl);
      }
      if (descEl) descEl.textContent = v.desc;

      modalVideo.poster = v.poster;
      modalVideo.src = v.src;
      modalVideo.load();
      modalBackdrop.hidden = false;
      modalVideo.play().catch(() => {});
    };

    if (modalVideo) {
      modalVideo.addEventListener("play", () => {
        if (modalEndAd) modalEndAd.hidden = true;
        pauseAllOtherVideos(modalVideo);
      });
      const syncModalOutro = () => {
        if (!modalCurrentVideo) return;
        const outroAt = modalCurrentVideo.outroStartSec || 14;
        if (modalOutroPill) {
          modalOutroPill.hidden = !(modalVideo.currentTime >= outroAt && !modalVideo.ended);
        }
        if (modalVideo.currentTime >= outroAt - 1) markWatched(modalCurrentVideo.id);
      };
      modalVideo.addEventListener("timeupdate", syncModalOutro);
      modalVideo.addEventListener("seeked", syncModalOutro);
      modalVideo.addEventListener("ended", () => {
        if (modalCurrentVideo) markWatched(modalCurrentVideo.id);
        if (modalOutroPill) modalOutroPill.hidden = true;
        if (modalEndAd) modalEndAd.hidden = false;
      });
    }
    if (modalReplayBtn && modalVideo) {
      modalReplayBtn.addEventListener("click", () => {
        if (modalEndAd) modalEndAd.hidden = true;
        modalVideo.currentTime = 0;
        modalVideo.play().catch(() => {});
      });
    }
    if (modalNextBtn) {
      modalNextBtn.addEventListener("click", () => {
        if (!modalCurrentVideo) return;
        const idx = videos.findIndex((x) => x.id === modalCurrentVideo.id);
        openVideoModalGlobal(videos[(idx + 1) % videos.length].id);
      });
    }
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeVideoModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeVideoModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
        closeVideoModal();
      }
    });

    // --- Inline Chapter Video Cards Binder ---
    bindInlineVideoCards = (rootEl) => {
      $$("[data-inline-vid]", rootEl).forEach((card) => {
        const vidId = card.getAttribute("data-inline-vid");
        const vData = byId.get(vidId);
        const vEl = $("video", card);
        const cover = $(".video-play-cover", card);
        const pill = $(".video-outro-pill", card);
        const end = $(".video-end-ad", card);
        const rep = $("[data-inline-replay]", card);
        const openTh = $("[data-open-theater]", card);

        if (cover && vEl) {
          cover.addEventListener("click", () => {
            cover.hidden = true;
            if (end) end.hidden = true;
            pauseAllOtherVideos(vEl);
            vEl.play().catch(() => {
              cover.hidden = false;
            });
          });
        }
        if (vEl) {
          vEl.addEventListener("play", () => {
            if (cover) cover.hidden = true;
            if (end) end.hidden = true;
            pauseAllOtherVideos(vEl);
          });
          const syncInlineOutro = () => {
            const outroAt = (vData && vData.outroStartSec) || 14;
            if (pill) pill.hidden = !(vEl.currentTime >= outroAt && !vEl.ended);
            if (vEl.currentTime >= outroAt - 1) markWatched(vidId);
          };
          vEl.addEventListener("timeupdate", syncInlineOutro);
          vEl.addEventListener("seeked", syncInlineOutro);
          vEl.addEventListener("ended", () => {
            markWatched(vidId);
            if (pill) pill.hidden = true;
            if (end) end.hidden = false;
          });
        }
        if (rep && vEl) {
          rep.addEventListener("click", () => {
            if (end) end.hidden = true;
            vEl.currentTime = 0;
            pauseAllOtherVideos(vEl);
            vEl.play().catch(() => {});
          });
        }
        if (openTh) {
          openTh.addEventListener("click", () => {
            if (vEl && !vEl.paused) vEl.pause();
            playInTheaterGlobal(vidId, true);
          });
        }
      });
    };

    // --- Inject Related Video Strips inside All 5 Interactive Labs ---
    const labIds = ["lab-field2d", "lab-line-green", "lab-curve3d", "lab-gauss-stokes", "lab-curvilinear"];
    labIds.forEach((lid) => {
      const panel = $(`#${lid}`);
      if (!panel) return;
      const labVids = videos.filter((v) => (v.labIds || []).includes(lid));
      if (!labVids.length) return;
      const strip = document.createElement("div");
      strip.className = "inline-video-strip";
      strip.innerHTML = renderMiniVideoStripHtml("🎬 この実験室に対応する図解アニメーション解説動画", labVids);
      panel.appendChild(strip);
      $$("[data-modal-vid]", strip).forEach((btn) => {
        btn.addEventListener("click", () => openVideoModalGlobal(btn.getAttribute("data-modal-vid")));
      });
    });

    updateWatchedUI();
    renderCatBar();
    loadTheaterVideo(videos[0].id, false);
  }

  /* ------------------------------------------------------------------------
     7. Live Global Visitor Counter (Abacus API + Daily Dedup + Personal History)
     ------------------------------------------------------------------------ */
  function initVisitorCounter() {
    const headerCountEl = $("#header-visitor-count");
    const footerCountEl = $("#footer-visitor-count");
    const personalEl = $("#personal-visit-count");
    const statusDot = $("#vc-status-dot");
    const statusNote = $("#vc-status-note");

    // 1) Personal browser visit count (increment once per browser session)
    let personalVisits = 1;
    try {
      const prev = parseInt(window.localStorage.getItem(PERSONAL_VISIT_STORAGE) || "0", 10);
      const validPrev = Number.isFinite(prev) && prev >= 0 ? prev : 0;
      const alreadyInSession = window.sessionStorage.getItem(SESSION_VISIT_FLAG) === "1";
      personalVisits = alreadyInSession ? Math.max(1, validPrev) : validPrev + 1;
      if (!alreadyInSession) {
        window.localStorage.setItem(PERSONAL_VISIT_STORAGE, String(personalVisits));
        window.sessionStorage.setItem(SESSION_VISIT_FLAG, "1");
      }
    } catch (_) {
      personalVisits = 1;
    }
    if (personalEl) personalEl.textContent = personalVisits.toLocaleString("ja-JP");

    function renderGlobalCount(num, isLive, noteText) {
      const formatted = Math.max(1, Math.floor(num)).toLocaleString("ja-JP");
      if (headerCountEl) headerCountEl.textContent = formatted;
      if (footerCountEl) footerCountEl.textContent = formatted;
      if (statusDot) statusDot.classList.toggle("is-fallback", !isLive);
      if (statusNote) statusNote.textContent = noteText;
    }

    // 2) Global counter via Abacus API (once per browser per day on public domain)
    const now = new Date();
    const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    let lastDay = null;
    let cachedCount = null;
    try {
      lastDay = window.localStorage.getItem(VISITOR_DAY_STORAGE);
      const rawCache = parseInt(window.localStorage.getItem(VISITOR_LAST_COUNT_STORAGE) || "", 10);
      if (Number.isFinite(rawCache) && rawCache > 0) cachedCount = rawCache;
    } catch (_) {
      lastDay = null;
    }

    const isLocalHost =
      !/^https?:$/.test(window.location.protocol) ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    const alreadyCountedToday = lastDay === today;

    function applyFallback() {
      const fallbackVal = cachedCount ? Math.max(cachedCount, personalVisits) : personalVisits;
      renderGlobalCount(
        fallbackVal,
        false,
        isLocalHost ? "ローカル環境（公開後に全体集計）" : "オフライン記録（ローカル表示）"
      );
    }

    if (typeof window.fetch !== "function" || !/^https?:$/.test(window.location.protocol)) {
      applyFallback();
      return;
    }

    function callAbacus(mode) {
      const url = `${VISITOR_API_BASE}/${mode}/${VISITOR_NAMESPACE}/${VISITOR_KEY}`;
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? window.setTimeout(() => controller.abort(), 7000) : 0;

      return window
        .fetch(url, {
          cache: "no-store",
          credentials: "omit",
          signal: controller ? controller.signal : undefined
        })
        .then((res) => {
          if (res.status === 404 && mode === "get" && !isLocalHost) {
            return callAbacus("hit");
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          if (!payload || typeof payload !== "object") return;
          const n = Number(payload.value);
          if (!Number.isFinite(n) || n < 0) {
            applyFallback();
            return;
          }
          const displayNum = Math.max(1, Math.floor(n));
          renderGlobalCount(
            displayNum,
            true,
            isLocalHost ? "全体集計（ローカル閲覧は非加算）" : "全訪問者リアルタイム集計"
          );
          try {
            window.localStorage.setItem(VISITOR_LAST_COUNT_STORAGE, String(displayNum));
            if (mode === "hit" && !alreadyCountedToday) {
              window.localStorage.setItem(VISITOR_DAY_STORAGE, today);
            }
          } catch (_) {}
        })
        .catch(() => {
          applyFallback();
        })
        .finally(() => {
          if (timer) window.clearTimeout(timer);
        });
    }

    const initialMode = isLocalHost || alreadyCountedToday ? "get" : "hit";
    callAbacus(initialMode);
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function boot() {
    initThemeAndNav();
    initLabTabs();
    initVideoSystem();
    initCurriculum();
    initReferenceSection();
    const qgApi = initQuizAndGlossary();
    initSearchModal(qgApi);
    initVisitorCounter();

    LABS.initHeroStage(registerRedraw);
    LABS.initLabField2D(registerRedraw);
    LABS.initLabLineGreen(registerRedraw);
    LABS.initLabCurve3D(registerRedraw);
    LABS.initLabGaussStokes(registerRedraw);
    LABS.initLabCurvilinear(registerRedraw);

    renderMath(document.body);
    window.addEventListener("load", () => {
      renderMath(document.body);
      redrawAllCanvases();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
