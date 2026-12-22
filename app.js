(function () {
  const data = window.POE2_BUILD_DATA;
  const STORAGE_KEY = "poe2_twobyul_maa_checklist_v1";
  const LEAGUE_STORAGE_KEY = "poe2_twobyul_maa_league_v1";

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

  // Trade search for the crafting base (magic gloves/amulet with +1 melee skills, ilvl<=35, no life)
  function buildCraftTradeUrl(q) {
    if (!q) return `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(selectedLeague)}`;
    const payload = {
      query: {
        status: { option: "online" },
        stats: [
          { type: "and", filters: [{ id: "explicit.stat_9187492", value: { min: q.meleeLevel || 1 } }] }
        ],
        filters: {
          type_filters: {
            filters: {
              category: { option: q.category },
              rarity: { option: q.rarity },
              ilvl: { max: q.ilvlMax }
            }
          },
          misc_filters: { filters: { fractured_item: { option: "false" } } }
        }
      },
      sort: { price: "asc" }
    };
    if (q.excludeLife) {
      payload.query.stats.push({ type: "not", filters: [{ id: "explicit.stat_3299347043" }] });
    }
    return `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(selectedLeague)}?q=${encodeURIComponent(JSON.stringify(payload))}`;
  }

  function buildCurrencyTradeUrl(typeName) {
    const payload = { query: { status: { option: "online" }, type: typeName }, sort: { price: "asc" } };
    return `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(selectedLeague)}?q=${encodeURIComponent(JSON.stringify(payload))}`;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
    "신념의 망치 거대 대형 망치\\(The Hammer of Faith\\)",
    "신념의 망치\\(The Hammer of Faith\\)",
    "신앙의 망치\\(The Hammer of Faith\\)",
    "체르노보그의 기둥 검은강철 거대 방패\\(Chernobog's Pillar\\)",
    "체르노보그의 기둥\\(Chernobog's Pillar\\)",
    "깊은 심연 골리앗 대헬름\\(Abyssus\\)",
    "깊은 심연\\(Abyssus\\)",
    "심연의 존재\\(Abyssus\\)",
    "목 죄이는 명령 독사 모자\\(Constricting Command\\)",
    "목 죄이는 명령\\(Constricting Command\\)",
    "흐림노르의 찬가 참나무 대망치\\(Hrimnor's Hymn\\)",
    "흐림노르의 찬가\\(Hrimnor's Hymn\\)",
    "묠니르\\(Mjolner\\)",
    "실용주의\\(Pragmatism\\)",
    "운명의 저항\\(Defiance of Destiny\\)",
    "초록엄니\\(Greentusk[^)]*\\)",
    "산맥의 숨결\\(Breath of the Mountains[^)]*\\)"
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

  // ------------------------------------------------------------------------
  // 2. Stages (per-stage guide)
  // ------------------------------------------------------------------------
  const STAGES = window.POE2_STAGES || [];
  const STAGE_KEY = "poe2_twobyul_maa_stage_v2";
  const STAGE_FILTER_KEY = "poe2_twobyul_maa_stage_filter_v1";
  function loadStageIndex() {
    try {
      const n = Number(localStorage.getItem(STAGE_KEY));
      return Number.isInteger(n) && n >= 0 && n < STAGES.length ? n : 0;
    } catch {
      return 0;
    }
  }
  let activeStageIndex = loadStageIndex();
  let stageFilter = "all";
  try {
    stageFilter = localStorage.getItem(STAGE_FILTER_KEY) || "all";
  } catch {
    stageFilter = "all";
  }

  function stageChecks(stage) {
    return stage.checks || [];
  }
  function stageProgress(stage) {
    const list = stageChecks(stage);
    let done = 0;
    list.forEach((_, i) => {
      if (checkedMap[`${stage.id}-${i}`]) done += 1;
    });
    return { done, total: list.length };
  }

  function updateProgress() {
    let total = 0;
    let done = 0;
    STAGES.forEach((stage) => {
      const p = stageProgress(stage);
      total += p.total;
      done += p.done;
    });
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    const fill = document.getElementById("headerProgressFill");
    const label = document.getElementById("headerProgressPct");
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;
    const rail = document.getElementById("stageRail");
    if (rail && rail.children.length) {
      STAGES.forEach((stage, i) => {
        const el = rail.querySelector(`[data-stage-index="${i}"] .stage-chip-count`);
        if (el) {
          const p = stageProgress(stage);
          el.textContent = p.total ? `${p.done}/${p.total}` : "";
          el.classList.toggle("done", p.total > 0 && p.done === p.total);
        }
      });
    }
  }

  function renderStageRail() {
    const rail = document.getElementById("stageRail");
    rail.innerHTML = STAGES.map((stage, i) => {
      return `
        <button type="button" class="stage-chip ${i === activeStageIndex ? "active" : ""}"
          role="tab" aria-selected="${i === activeStageIndex}" data-stage-index="${i}">
          <span class="stage-chip-top"><span class="stage-chip-name">${escapeHtml(stage.tab)}</span>
          <span class="stage-chip-count"></span></span>
          <span class="stage-chip-level">${escapeHtml(stage.level)}</span>
        </button>`;
    }).join("");
    rail.querySelectorAll(".stage-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStageIndex = Number(btn.dataset.stageIndex);
        try { localStorage.setItem(STAGE_KEY, String(activeStageIndex)); } catch {}
        renderStageRail();
        renderStagePanel();
        updateProgress();
        const panel = document.getElementById("stageRail");
        if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    updateProgress();
  }

  function chip(ko, en) {
    if (!ko) return `<span class="st-chip">${escapeHtml(en)}<span class="st-chip-tag">한글명 미확인</span></span>`;
    return `<span class="st-chip">${escapeHtml(ko)}<span class="st-chip-en">${escapeHtml(en)}</span></span>`;
  }

  function renderLink(link) {
    const gems = link.gems || [];
    const gemHtml = gems.map((g, i) => {
      const sep = i === 0 ? "" : `<span class="gem-plus">${link.separate ? "·" : "+"}</span>`;
      return `${sep}${chip(g.ko, g.en)}`;
    }).join("");
    return `
      <div class="st-link">
        <div class="st-link-head">
          <strong class="st-link-title">${escapeHtml(link.title || (gems[0] && gems[0].ko) || "")}</strong>
          ${link.role ? `<span class="st-link-role">${escapeHtml(link.role)}</span>` : ""}
          ${link.level ? `<span class="st-level-pill">${link.role === "장비 부여" ? "부여" : "젬"} Lv.${link.level}</span>` : ""}
        </div>
        <div class="st-chips">${gemHtml}</div>
        ${link.note ? `<p class="st-note">${escapeHtml(link.note)}</p>` : ""}
      </div>`;
  }

  function renderPobLinks(stage) {
    return stage.pobLinks.map((group) => `
      <div class="st-group">
        <h4 class="st-group-title">${escapeHtml(group.group)}</h4>
        <div class="st-link-list">${group.links.map(renderLink).join("")}</div>
      </div>`).join("");
  }

  function renderGemSection(stage) {
    const narrative = stage.links && stage.links.length
      ? `<div class="st-link-list">${stage.links.map(renderLink).join("")}</div>` : "";
    const pob = stage.pobLinks && stage.pobLinks.length ? renderPobLinks(stage) : "";
    return `
      <div class="st-section" data-section="gems">
        <h3 class="st-section-title"><span>스킬 젬 · 보조 젬</span>
          ${stage.pob ? `<a class="text-link" href="https://poe.ninja/poe2/pob/${stage.pob}" target="_blank" rel="noopener noreferrer">POB ${stage.pob} 열기 ↗</a>` : ""}</h3>
        ${narrative}
        ${pob}
      </div>`;
  }

  function renderPassiveList(list) {
    if (!list || !list.length) return "";
    return `<ul class="st-passive-list">${list.map((p) => `
      <li>
        <div class="st-passive-head"><strong>${escapeHtml(p.name)}</strong></div>
        <p class="st-passive-effect">${escapeHtml(p.effect)}</p>
      </li>`).join("")}</ul>`;
  }

  function renderPobPassives(stage) {
    const P = stage.pobPassives;
    if (!P) return "";
    const statList = (stats) => stats && stats.length
      ? `<span class="st-stat-line">${stats.map(escapeHtml).join(" · ")}</span>` : "";
    const keys = (P.keystone || []).map((p) => `
      <div class="st-key-card">
        <div class="st-key-name">${escapeHtml(p.ko)}<span class="en-term">(${escapeHtml(p.en)})</span></div>
        ${statList(p.stats)}
      </div>`).join("");
    const asc = (P.ascendancy || []).map((p) => `
      <li><strong>${escapeHtml(p.ko)}</strong><span class="en-term">(${escapeHtml(p.en)})</span>
      ${statList(p.stats)}</li>`).join("");
    const notables = (P.notable || []).map((p) => `
      <li><strong>${escapeHtml(p.ko || p.en)}</strong>${p.ko ? `<span class="en-term">(${escapeHtml(p.en)})</span>` : ""}
      ${statList(p.stats)}</li>`).join("");
    return `
      <div class="st-passive-pob">
        ${keys ? `<div class="st-key-row">${keys}</div>` : ""}
        ${asc ? `<details class="st-details" open><summary>전직 노드 ${P.ascendancy.length}개</summary><ul class="st-mini-list">${asc}</ul></details>` : ""}
        ${notables ? `<details class="st-details" open><summary>주요 패시브 ${P.notable.length}개</summary><ul class="st-mini-list">${notables}</ul></details>` : ""}
      </div>`;
  }

  function renderPassiveSection(stage) {
    const narrativePassives = stage.passives && stage.passives.length ? `
      <div class="st-sub">
        <h4 class="st-group-title">이 구간에서 찍는 패시브</h4>
        <ul class="st-passive-list">${stage.passives.map((p) => `
          <li><div class="st-passive-head"><strong>${escapeHtml(p.name)}</strong></div>
          <p class="st-passive-effect">${escapeHtml(p.effect)}</p></li>`).join("")}</ul>
      </div>` : "";
    const pob = stage.pobPassives ? `
      <div class="st-sub">
        <h4 class="st-group-title">POB ${stage.pob}에 찍힌 패시브</h4>
        ${renderPobPassives(stage)}
        <p class="st-note">전체 트리 그림과 순서는 아래 <a class="text-link" href="#passive-tree">패시브 트리</a> 구역에 있습니다.</p>
      </div>` : "";
    return `
      <div class="st-section" data-section="passives">
        <h3 class="st-section-title"><span>패시브</span></h3>
        ${narrativePassives}
        ${pob}
      </div>`;
  }

  function renderGearSection(stage) {
    const gear = (stage.gear || []).map((g) => `
      <div class="st-gear-item">
        <strong class="st-gear-slot">${escapeHtml(g.slot)}</strong>
        <p>${escapeHtml(g.text)}</p>
      </div>`).join("");
    const uniques = (stage.pobUniques || []).map((u) => `
      <li class="st-unique">
        <span class="unique-name">${u.ko ? escapeHtml(u.ko) : escapeHtml(u.en)}${u.ko ? `<span class="en-term">(${escapeHtml(u.en)})</span>` : ""}</span>
        <span class="st-unique-base">${u.baseKo ? `${escapeHtml(u.baseKo)}(<span class="en-inline">${escapeHtml(u.baseEn)}</span>)` : escapeHtml(u.baseEn)}${u.ko ? "" : ` <span class="st-chip-tag">한글명 미확인</span>`}</span>
      </li>`).join("");
    return `
      <div class="st-section" data-section="gear">
        <h3 class="st-section-title"><span>장비</span>
          <a class="text-link" href="#gear">부위별 옵션 우선순위 보기 ↓</a></h3>
        ${gear}
        ${uniques ? `
        <div class="st-sub">
          <h4 class="st-group-title">POB ${stage.pob} 착용 고유 장비</h4>
          <ul class="st-unique-list">${uniques}</ul>
          <p class="st-note">POB XML에서 읽은 고유 장비만 표시합니다. 나머지 부위는 희귀 장비입니다.</p>
        </div>` : ""}
      </div>`;
  }

  function renderGameplaySection(stage) {
    const combat = (stage.combat || []).map((line, i) => `
      <div class="rotation-item"><span class="rot-num">${i + 1}</span><div>${escapeHtml(line)}</div></div>`).join("");
    const checks = stageChecks(stage).map((item, idx) => {
      const key = `${stage.id}-${idx}`;
      const done = Boolean(checkedMap[key]);
      return `
        <label class="check-item ${done ? "done" : ""}">
          <input type="checkbox" data-check-key="${key}" ${done ? "checked" : ""} />
          <span class="check-text">${escapeHtml(item)}</span>
        </label>`;
    }).join("");
    return `
      <div class="st-section" data-section="gameplay">
        <h3 class="st-section-title"><span>전투 순서 · 완료 체크</span></h3>
        <div class="st-two-col">
          ${combat ? `<div><h4 class="st-group-title">전투 순서</h4><div class="rotation-steps">${combat}</div></div>` : ""}
          <div>
            <h4 class="st-group-title">이 구간 완료 체크</h4>
            <div class="checklist">${checks}</div>
          </div>
        </div>
        ${stage.tip ? `<div class="tip-box" style="margin-top:14px;"><strong>구간 팁:</strong> ${escapeHtml(stage.tip)}</div>` : ""}
      </div>`;
  }

  function renderStagePanel() {
    const stage = STAGES[activeStageIndex];
    const panel = document.getElementById("stagePanel");
    if (!stage) {
      panel.innerHTML = "<p>구간 데이터를 불러오지 못했습니다.</p>";
      return;
    }
    const filterBtn = (id, label) => `
      <button type="button" class="seg-btn ${stageFilter === id ? "active" : ""}" data-stage-filter="${id}">${label}</button>`;
    panel.innerHTML = `
      <div class="st-banner">
        <div class="st-banner-top">
          <span class="pill pill-lavender">${escapeHtml(stage.tab)}</span>
          <span class="pill pill-sage">${escapeHtml(stage.level)}</span>
          ${stage.pob ? `<a class="pill pill-pob" href="https://poe.ninja/poe2/pob/${stage.pob}" target="_blank" rel="noopener noreferrer">POB ${stage.pob} ↗</a>` : ""}
        </div>
        <h3>${escapeHtml(stage.title)}</h3>
        <p>${escapeHtml(stage.summary)}</p>
        <ul class="st-goals">${(stage.goals || []).map((g) => `<li>${escapeHtml(g)}</li>`).join("")}</ul>
        <p class="st-source">${escapeHtml(stage.source || stage.pobNote || "")}</p>
      </div>
      <div class="seg-tabs st-filter" role="tablist" aria-label="구간 내용 필터">
        ${filterBtn("all", "한눈에")}
        ${filterBtn("gems", "젬")}
        ${filterBtn("passives", "패시브")}
        ${filterBtn("gear", "장비")}
        ${filterBtn("gameplay", "전투·체크")}
      </div>
      <div class="st-sections ${stageFilter === "all" ? "show-all" : ""}">
        ${renderGemSection(stage)}
        ${renderPassiveSection(stage)}
        ${renderGearSection(stage)}
        ${renderGameplaySection(stage)}
      </div>
    `;

    panel.querySelectorAll("[data-stage-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stageFilter = btn.dataset.stageFilter;
        try { localStorage.setItem(STAGE_FILTER_KEY, stageFilter); } catch {}
        renderStagePanel();
      });
    });
    panel.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      checkbox.addEventListener("change", (e) => {
        checkedMap[e.target.dataset.checkKey] = e.target.checked;
        saveChecklist();
        e.target.closest(".check-item").classList.toggle("done", e.target.checked);
        updateProgress();
      });
    });
    applyStageFilter();
  }

  function applyStageFilter() {
    const wrap = document.querySelector(".st-sections");
    if (!wrap) return;
    wrap.querySelectorAll(".st-section").forEach((el) => {
      el.classList.toggle("st-hidden", stageFilter !== "all" && el.dataset.section !== stageFilter);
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

  // 6.5 Render Crafting Section
  function renderCraft() {
    const wrap = document.getElementById("craftContent");
    if (!wrap || !data.craft) return;
    const c = data.craft;
    const tradeLink = (url, label) =>
      `<a class="btn-trade" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;

    const mats = c.materials
      .map(
        (m) => `
        <article class="gear-card">
          <div class="gear-head">
            <h3 class="gear-slot">${escapeHtml(m.ko)}<span class="en-term">(${escapeHtml(m.en)})</span></h3>
          </div>
          <p class="mini-desc">${escapeHtml(m.use)}</p>
          <div class="gear-footer">
            <span class="gear-trade-hint">${escapeHtml(m.price)}</span>
            ${tradeLink(buildCurrencyTradeUrl(m.en), "🛒 거래소 검색")}
          </div>
        </article>`
      )
      .join("");

    const steps = c.steps
      .map(
        (st, i) => `
        <div class="rotation-item">
          <span class="rot-num">${i + 1}</span>
          <div><strong>${escapeHtml(st.title)}</strong><br />${escapeHtml(st.body)}</div>
        </div>`
      )
      .join("");

    wrap.innerHTML = `
      <div class="tip-box"><strong>왜 이 방법이 싼가:</strong> ${escapeHtml(c.why)}</div>

      <div class="card craft-card">
        <h3 class="card-title">필요한 재료</h3>
        <div class="gear-grid craft-grid">${mats}</div>
      </div>

      <div class="card craft-card">
        <h3 class="card-title">장갑 만드는 순서</h3>
        <div class="rotation-steps">${steps}</div>
      </div>

      <div class="craft-two-col">
        <div class="card craft-card">
          <h3 class="card-title">재료 검색 (거래소)</h3>
          <div class="craft-search-row">
            <span>장갑 · 마법 등급 · 아이템 레벨 최대 35 · 모든 근접 스킬 젬 레벨 +1 · 생명력 제외 · 분열 제외</span>
            ${tradeLink(buildCraftTradeUrl(c.trades.gloves), "🛒 장갑 검색")}
          </div>
          <div class="craft-search-row">
            <span>목걸이 · 마법 등급 · 아이템 레벨 최대 35 · 모든 근접 스킬 젬 레벨 +1 · 생명력 제외 · 분열 제외</span>
            ${tradeLink(buildCraftTradeUrl(c.trades.amulet), "🛒 목걸이 검색")}
          </div>
        </div>
        <div class="card craft-card">
          <h3 class="card-title">알아 둘 규칙</h3>
          <ul class="clean-list">${c.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="tip-box">
        <strong>주의:</strong>
        <ul class="clean-list" style="margin:8px 0 0;">${c.cautions.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
      </div>

      <div class="card craft-card">
        <h3 class="card-title">목걸이도 같은 방법</h3>
        <p class="mini-desc">${escapeHtml(c.amuletNote)}</p>
      </div>

      <p class="st-source">출처: <a class="text-link" href="${escapeHtml(c.source.video)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.source.videoTitle)}</a> · ${escapeHtml(c.source.channel)} · ${escapeHtml(c.source.date)} · ${escapeHtml(c.source.note)}</p>
    `;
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
      keystone: "pill-sage",
      craft: "pill-sky"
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
        renderStagePanel();
        renderGear();
        renderCraft();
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
      renderStagePanel();
      updateProgress();
      showToast("구간 체크리스트가 초기화되었습니다.");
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
  renderStageRail();
  renderStagePanel();
  renderPassiveTabs();
  renderPassiveRoute();
  renderAscendancy();
  renderGear();
  renderCraft();
  renderGlossary();
  updateProgress();
  bindEvents();
})();
