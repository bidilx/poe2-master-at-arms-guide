(function () {
  const data = window.POE2_BUILD_DATA;
  const STORAGE_KEY = "poe2_twobyul_maa_checklist_v1";
  const LEAGUE_STORAGE_KEY = "poe2_twobyul_maa_league_v1";

  let activeStepIndex = 0;
  let activePassiveIndex = 0;
  let activeBranchId = data.ascendancyBranches[0].id;
  let activeGearFilter = "all";
  let activeGlossaryCat = "all";
  let glossaryQuery = "";
  let selectedLeague = loadLeague();
  let checkedMap = loadChecklist();

  function loadLeague() {
    try {
      return localStorage.getItem(LEAGUE_STORAGE_KEY) || "Conquerors of Wraeclast";
    } catch {
      return "Conquerors of Wraeclast";
    }
  }

  function buildTradeUrl(tradeCfg) {
    if (!tradeCfg) return `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(selectedLeague)}`;
    const filters = {};
    if (tradeCfg.category) {
      filters.type_filters = { filters: { category: { option: tradeCfg.category } } };
    }
    if (tradeCfg.maxLvl || tradeCfg.minLvl) {
      filters.req_filters = {
        filters: {
          lvl: {
            ...(tradeCfg.minLvl ? { min: tradeCfg.minLvl } : {}),
            ...(tradeCfg.maxLvl ? { max: tradeCfg.maxLvl } : {})
          }
        }
      };
    }
    const eq = {};
    if (tradeCfg.minPdps) eq.pdps = { min: tradeCfg.minPdps };
    if (tradeCfg.minAr) eq.ar = { min: tradeCfg.minAr };
    if (tradeCfg.minSpirit) eq.spirit = { min: tradeCfg.minSpirit };
    if (Object.keys(eq).length > 0) {
      filters.equipment_filters = { filters: eq };
    }
    const payload = {
      query: {
        status: { option: "online" },
        filters
      },
      sort: { price: "asc" }
    };
    return `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(selectedLeague)}?q=${encodeURIComponent(JSON.stringify(payload))}`;
  }

  function loadChecklist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveChecklist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore storage quota errors
    }
  }

  const UNIQUE_PATTERNS = [
    "신앙의 망치\\(The Hammer of Faith\\)",
    "체르노보그의 기둥\\(Chernobog's Pillar\\)",
    "심연의 존재\\(Abyssus\\)",
    "흐림노르의 찬가 참나무 대망치\\(Hrimnor's Hymn\\)",
    "흐림노르의 찬가\\(Hrimnor's Hymn\\)"
  ];
  const UNIQUE_REGEX = new RegExp(`(${UNIQUE_PATTERNS.join("|")})`, "g");

  function formatTerms(text) {
    let out = text.replace(UNIQUE_REGEX, '<span class="unique-item">$1</span>');
    out = out.replace(/\(([A-Za-z0-9'’\-\s/+]+)\)/g, '<span class="en-term">($1)</span>');
    return out;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  // 1. Render Hero Ratings
  function renderRatings() {
    const list = document.getElementById("ratingList");
    list.innerHTML = data.ratings
      .map(
        (r) => `
        <div class="rating-row">
          <span class="rating-name">${r.name}</span>
          <div class="rating-bar-bg">
            <div class="rating-bar-fill" style="width:${r.pct}%; background:${r.color};"></div>
          </div>
          <span class="rating-score">${r.score}</span>
        </div>
      `
      )
      .join("");
  }

  // 2. Progress Calculation
  function updateProgress() {
    let total = 0;
    let done = 0;
    data.steps.forEach((step) => {
      step.checklist.forEach((_, idx) => {
        total += 1;
        if (checkedMap[`${step.id}-${idx}`]) done += 1;
      });
    });

    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    const fill = document.getElementById("headerProgressFill");
    const label = document.getElementById("headerProgressPct");
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;
  }

  // 3. Render Stepper Tabs
  function renderStepperTabs() {
    const container = document.getElementById("stepperTabs");
    container.innerHTML = data.steps
      .map((step, index) => {
        const total = step.checklist.length;
        const completed = step.checklist.filter((_, i) => checkedMap[`${step.id}-${i}`]).length;
        const isComplete = completed === total && total > 0;

        return `
          <button
            type="button"
            class="step-tab ${index === activeStepIndex ? "active" : ""}"
            role="tab"
            aria-selected="${index === activeStepIndex}"
            data-step-index="${index}"
          >
            <div class="step-tab-top">
              <span class="step-num">${step.shortLabel}</span>
              <span class="step-lv">${step.levelRange.split("·")[0].trim()}</span>
            </div>
            <div class="step-tab-title">${formatTerms(step.title)}</div>
            <div class="step-tab-progress ${isComplete ? "complete" : ""}">
              ${isComplete ? "✓ 단계 완료" : `체크 ${completed}/${total}`}
            </div>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".step-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStepIndex = Number(btn.dataset.stepIndex);
        renderStepperTabs();
        renderStepContent();
      });
    });
  }

  // 4. Render Active Step Detail
  function renderStepContent() {
    const step = data.steps[activeStepIndex];
    const container = document.getElementById("stepContent");

    const gemSetupsHtml = step.gemSetups
      .map(
        (setup) => `
        <div class="gem-setup">
          <div class="gem-setup-head">
            <span class="gem-role">${setup.role}</span>
          </div>
          <div class="gem-chips">
            ${setup.gems
              .map(
                (gem, idx) => `
                ${idx > 0 ? `<span class="gem-plus">${setup.standalone ? "·" : "+"}</span>` : ""}
                <span class="gem-chip ${gem.type} ${gem.main ? "main" : ""}">${formatTerms(gem.name)}</span>
              `
              )
              .join("")}
          </div>
          <p class="gem-note">${formatTerms(setup.note)}</p>
        </div>
      `
      )
      .join("");

    const rotationHtml = step.rotation
      .map(
        (line, idx) => `
        <div class="rotation-item">
          <span class="rot-num">${idx + 1}</span>
          <div>${formatTerms(line)}</div>
        </div>
      `
      )
      .join("");

    const stageGearHtml = (step.stageGear || [])
      .map(
        (sg) => `
        <div class="stage-gear-item">
          <div class="stage-gear-top">
            <span class="stage-gear-slot">${formatTerms(sg.slot)}</span>
            <a class="btn-trade" href="${buildTradeUrl(sg.trade)}" target="_blank" rel="noopener noreferrer">
              🛒 ${sg.tradeLabel} ↗
            </a>
          </div>
          <p class="stage-gear-desc">${formatTerms(sg.desc)}</p>
        </div>
      `
      )
      .join("");

    const passiveHtml = step.passiveFocus
      .map((line) => `<li>${formatTerms(line)}</li>`)
      .join("");

    const checklistHtml = step.checklist
      .map((item, idx) => {
        const key = `${step.id}-${idx}`;
        const isDone = Boolean(checkedMap[key]);
        return `
          <label class="check-item ${isDone ? "done" : ""}">
            <input type="checkbox" data-check-key="${key}" ${isDone ? "checked" : ""} />
            <span class="check-text">${formatTerms(item)}</span>
          </label>
        `;
      })
      .join("");

    const targetsHtml = (step.targets || [])
      .map(
        (t) => `
        <div class="target-chip">
          <span class="target-label">${t.label}</span>
          <span class="target-val">${formatTerms(t.value)}</span>
        </div>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="step-summary-banner">
        <div class="hero-eyebrow" style="margin-bottom:0;">
          <span class="pill pill-lavender">${step.shortLabel}</span>
          <span class="pill pill-sage">${step.levelRange}</span>
        </div>
        <h3>${formatTerms(step.title)}</h3>
        <p>${formatTerms(step.summary)}</p>
        ${targetsHtml ? `<div class="step-targets-grid">${targetsHtml}</div>` : ""}
      </div>

      <div class="step-panel" style="margin-top:18px;">
        <div class="step-col">
          <div class="card">
            <h3 class="card-title">스킬 젬 &amp; 보조 젬 링크</h3>
            <div class="gem-group-list">${gemSetupsHtml}</div>
          </div>

          <div class="card">
            <h3 class="card-title">전투 사이클 &amp; 운용법</h3>
            <div class="rotation-steps">${rotationHtml}</div>
          </div>
        </div>

        <div class="step-col">
          <div class="card">
            <h3 class="card-title">단계 완료 체크리스트</h3>
            <p class="mini-desc" style="margin-top:4px;">항목을 클릭해 현재 진행 상황을 기록하세요.</p>
            <div class="checklist">${checklistHtml}</div>
          </div>

          <div class="card">
            <h3 class="card-title">이 구간 장비 교체 &amp; 거래소 구매</h3>
            <p class="mini-desc" style="margin-top:4px;">버튼을 누르면 현재 선택한 리그(${selectedLeague})의 공식 PoE2 거래소 검색으로 바로 이동합니다.</p>
            <div class="stage-gear-list">${stageGearHtml}</div>
          </div>

          <div class="card">
            <h3 class="card-title">패시브 트리 &amp; 스펙 중점</h3>
            <ul class="clean-list">${passiveHtml}</ul>
          </div>

          <div class="tip-box">
            <strong>💡 구간 핵심 팁:</strong> ${formatTerms(step.tip)}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      checkbox.addEventListener("change", (e) => {
        const key = e.target.dataset.checkKey;
        checkedMap[key] = e.target.checked;
        saveChecklist();
        e.target.closest(".check-item").classList.toggle("done", e.target.checked);
        renderStepperTabs();
        updateProgress();
      });
    });
  }

  // 4.5 Render Passive Tree Route Section & Lightbox
  function openLightbox(src, alt, caption) {
    const overlay = document.getElementById("imageLightbox");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    img.src = src;
    img.alt = alt;
    cap.innerHTML = formatTerms(caption);
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const overlay = document.getElementById("imageLightbox");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderPassiveTabs() {
    const tabs = document.getElementById("passiveStageTabs");
    tabs.innerHTML = data.passiveRoutes
      .map(
        (route, idx) => `
        <button
          type="button"
          class="seg-btn ${idx === activePassiveIndex ? "active" : ""}"
          data-passive-idx="${idx}"
          role="tab"
          aria-selected="${idx === activePassiveIndex}"
        >
          ${route.tabLabel}
        </button>
      `
      )
      .join("");

    tabs.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePassiveIndex = Number(btn.dataset.passiveIdx);
        renderPassiveTabs();
        renderPassiveRoute();
      });
    });
  }

  function renderPassiveRoute() {
    const route = data.passiveRoutes[activePassiveIndex];
    const container = document.getElementById("passiveRouteContent");

    const nodesHtml = route.nodes
      .map(
        (node) => `
        <div class="node-order-item">
          <span class="node-seq ${node.color}">${node.seq}</span>
          <div class="node-order-body">
            <div class="node-order-top">
              <span class="node-order-title">${formatTerms(node.name)}</span>
              <span class="pill pill-${node.color === "lavender" ? "lavender" : node.color === "peach" ? "peach" : node.color === "sage" ? "sage" : node.color === "rose" ? "rose" : "amber"}">${node.setTag}</span>
            </div>
            <p class="node-order-effect">${formatTerms(node.effect)}</p>
            ${node.anoint ? `<p class="node-anoint">🧪 ${node.anoint}</p>` : ""}
          </div>
        </div>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="passive-route-grid">
        <div class="card passive-diagram-card">
          <div class="diagram-frame" id="passiveDiagramTrigger" role="button" tabindex="0" aria-label="패시브 트리 도식 크게 보기">
            <img src="${route.image}?v=13" alt="${route.title} 도식" />
            <span class="zoom-badge">🔍 클릭하여 크게 보기</span>
          </div>
          <div class="diagram-caption">
            <span>${formatTerms(route.caption)}</span>
            <span class="pill pill-lavender">${route.points}</span>
          </div>
        </div>

        <div class="card node-order-card">
          <div>
            <h3 class="card-title">${formatTerms(route.title)}</h3>
            <p class="mini-desc" style="margin-top:4px;">번호 순서대로 우선 할당하세요.</p>
          </div>
          <div class="node-order-list">${nodesHtml}</div>
        </div>
      </div>
    `;

    const trigger = document.getElementById("passiveDiagramTrigger");
    const openFn = () => openLightbox(`${route.image}?v=13`, route.title, `${route.title} — ${route.caption}`);
    trigger.addEventListener("click", openFn);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFn();
      }
    });
  }

  // 5. Render Ascendancy Timeline & Branches
  function renderAscendancy() {
    const timeline = document.getElementById("ascendancyTimeline");
    timeline.innerHTML = data.ascendancyOrder
      .map(
        (node) => `
        <article class="asc-card">
          <div class="asc-order">
            <span>${node.step}</span>
            <span class="asc-trial">${node.trial}</span>
          </div>
          <h3 class="asc-name">${node.name}<span class="en-term">(${node.en})</span></h3>
          <p class="asc-desc">${formatTerms(node.desc)}</p>
        </article>
      `
      )
      .join("");

    const tabs = document.getElementById("ascBranchTabs");
    tabs.innerHTML = data.ascendancyBranches
      .map(
        (b) => `
        <button
          type="button"
          class="seg-btn ${b.id === activeBranchId ? "active" : ""}"
          data-branch-id="${b.id}"
          role="tab"
          aria-selected="${b.id === activeBranchId}"
        >
          ${b.label.split("(")[0]}
        </button>
      `
      )
      .join("");

    tabs.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBranchId = btn.dataset.branchId;
        renderAscendancyBranches();
        tabs.querySelectorAll(".seg-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.branchId === activeBranchId);
          b.setAttribute("aria-selected", String(b.dataset.branchId === activeBranchId));
        });
      });
    });

    renderAscendancyBranches();
    renderWeaponMasteries();
    renderCampaignBonuses();
  }

  function renderWeaponMasteries() {
    const grid = document.getElementById("weaponMasteryGrid");
    if (!grid || !data.weaponMasteries) return;
    grid.innerHTML = data.weaponMasteries
      .map(
        (wm) => `
        <div class="branch-option ${wm.recommended ? "recommended" : ""}">
          <div class="branch-opt-top">
            <h4 class="branch-opt-title">${formatTerms(wm.name)}</h4>
            <span class="pill ${wm.pillClass}">${wm.slotBadge}</span>
          </div>
          <p class="branch-opt-desc">${formatTerms(wm.effects)}</p>
          <p class="gem-note" style="margin-top:4px;"><strong>활용:</strong> ${formatTerms(wm.reason)}</p>
        </div>
      `
      )
      .join("");
  }

  function renderCampaignBonuses() {
    const grid = document.getElementById("campaignBonusesGrid");
    if (!grid || !data.campaignBonuses) return;
    grid.innerHTML = data.campaignBonuses
      .map(
        (act) => `
        <article class="gear-card">
          <div class="gear-head">
            <h3 class="gear-slot">${act.act}</h3>
            <span class="gear-base">${act.summary}</span>
          </div>
          <ul class="affix-list">
            ${act.items
              .map(
                (it) => `
                <li>
                  <span class="tier-tag tier-${it.tier}">${it.tag}</span>
                  <span>${formatTerms(it.text)}</span>
                </li>
              `
              )
              .join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function renderAscendancyBranches() {
    const branch = data.ascendancyBranches.find((b) => b.id === activeBranchId);
    const grid = document.getElementById("ascBranchGrid");
    grid.innerHTML = branch.options
      .map(
        (opt) => `
        <div class="branch-option ${opt.recommended ? "recommended" : ""}">
          <div class="branch-opt-top">
            <h4 class="branch-opt-title">${formatTerms(opt.title)}</h4>
            <span class="pill ${opt.recommended ? "pill-lavender" : "pill-sage"}">${opt.badge}</span>
          </div>
          <p class="branch-opt-desc">${formatTerms(opt.desc)}</p>
        </div>
      `
      )
      .join("");
  }

  // 6. Render Gear Grid
  function renderGear() {
    const grid = document.getElementById("gearGrid");
    const items =
      activeGearFilter === "all"
        ? data.gear
        : data.gear.filter((g) => g.category === activeGearFilter);

    grid.innerHTML = items
      .map(
        (g) => `
        <article class="gear-card">
          <div class="gear-head">
            <h3 class="gear-slot">${g.slot}</h3>
            <span class="gear-base">${g.base}</span>
          </div>
          <ul class="affix-list">
            ${g.affixes
              .map(
                (a) => `
                <li>
                  <span class="tier-tag tier-${a.tier}">T${a.tier}</span>
                  <span>${formatTerms(a.text)}</span>
                </li>
              `
              )
              .join("")}
          </ul>
          <div class="gear-footer">
            <span class="gear-trade-hint">가격 오름차순 · 온라인</span>
            <a class="btn-trade" href="${buildTradeUrl(g.trade)}" target="_blank" rel="noopener noreferrer">
              🛒 거래소 검색 ↗
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 7. Render Glossary
  function renderGlossary() {
    const tbody = document.getElementById("glossaryBody");
    const q = glossaryQuery.trim().toLowerCase();

    const filtered = data.glossary.filter((row) => {
      const catMatch = activeGlossaryCat === "all" || row.cat === activeGlossaryCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        row.ko.toLowerCase().includes(q) ||
        row.en.toLowerCase().includes(q) ||
        row.desc.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="3" style="text-align:center; padding:24px; color:var(--text-muted);">
            검색어와 일치하는 공식 명칭이 없습니다.
          </td>
        </tr>
      `;
      return;
    }

    const pillByCat = {
      ascendancy: "pill-lavender",
      skill: "pill-rose",
      support: "pill-peach",
      spirit: "pill-sky",
      notable: "pill-amber",
      keystone: "pill-sage"
    };

    tbody.innerHTML = filtered
      .map(
        (row) => `
        <tr>
          <td><span class="pill ${pillByCat[row.cat] || "pill-lavender"}">${row.catLabel}</span></td>
          <td><strong>${row.ko}</strong><span class="en-term">(${row.en})</span></td>
          <td>${formatTerms(row.desc)}</td>
        </tr>
      `
      )
      .join("");
  }

  // Event Bindings
  function bindEvents() {
    const leagueSelect = document.getElementById("leagueSelect");
    if (leagueSelect) {
      leagueSelect.value = selectedLeague;
      leagueSelect.addEventListener("change", (e) => {
        selectedLeague = e.target.value;
        try {
          localStorage.setItem(LEAGUE_STORAGE_KEY, selectedLeague);
        } catch {}
        renderStepContent();
        renderGear();
        showToast(`거래소 리그가 "${selectedLeague}"(으)로 변경되었습니다.`);
      });
    }

    document.getElementById("copyPobBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.pobUrl);
        showToast("POB 링크가 클립보드에 복사되었습니다!");
      } catch {
        showToast(`POB: ${data.pobUrl}`);
      }
    });

    document.getElementById("resetChecklistBtn").addEventListener("click", () => {
      checkedMap = {};
      saveChecklist();
      renderStepperTabs();
      renderStepContent();
      updateProgress();
      showToast("단계별 체크리스트가 초기화되었습니다.");
    });

    document.getElementById("gearFilterTabs").querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGearFilter = btn.dataset.gearFilter;
        document.getElementById("gearFilterTabs").querySelectorAll(".seg-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderGear();
      });
    });

    document.getElementById("glossaryCategoryTabs").querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGlossaryCat = btn.dataset.cat;
        document.getElementById("glossaryCategoryTabs").querySelectorAll(".seg-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderGlossary();
      });
    });

    document.getElementById("glossarySearch").addEventListener("input", (e) => {
      glossaryQuery = e.target.value;
      renderGlossary();
    });

    document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
    document.getElementById("imageLightbox").addEventListener("click", (e) => {
      if (e.target.id === "imageLightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // Init
  renderRatings();
  renderStepperTabs();
  renderStepContent();
  renderPassiveTabs();
  renderPassiveRoute();
  renderAscendancy();
  renderGear();
  renderGlossary();
  updateProgress();
  bindEvents();
})();
