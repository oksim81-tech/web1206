/* ==========================================================================
   Samsung Electronics Q3 2026 Interactive Financial Briefing Logic
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Dynamic Binder Rail Theme & Reading Progress
  // --------------------------------------------------------------------------
  const railThemes = {
    cover:    { bg: "#EAE5DF", accent: "#90A1B5" },
    agenda:   { bg: "#EAE5DF", accent: "#90A1B5" },
    motion:   { bg: "#DEEBF4", accent: "#90A1B5" },
    sec1:     { bg: "#DEEBF4", accent: "#90A1B5" },
    sec2:     { bg: "#EDF2EB", accent: "#AFBCA0" },
    sec3:     { bg: "#E8DED5", accent: "#CAC4B8" },
    sec4:     { bg: "#E3E1D5", accent: "#D9D9CD" },
    explorer: { bg: "#EAE5DF", accent: "#90A1B5" },
    cards:    { bg: "#EDF2EB", accent: "#AFBCA0" },
    archive:  { bg: "#DEEBF4", accent: "#90A1B5" }
  };

  const progressFill = document.getElementById("readingProgressFill");
  const railBtns = document.querySelectorAll(".rail-btn");
  const sections = document.querySelectorAll("section[id]");

  function updateScrollUI() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (progressFill) progressFill.style.width = pct.toFixed(1) + "%";

    let currentId = "cover";
    const offset = window.scrollY + 180;
    sections.forEach(sec => {
      if (sec.offsetTop <= offset) currentId = sec.id;
    });

    railBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.target === currentId);
    });

    const themeKey = document.getElementById(currentId)?.dataset.railTheme || "cover";
    const t = railThemes[themeKey] || railThemes.cover;
    document.documentElement.style.setProperty("--active-rail-bg", t.bg);
    document.documentElement.style.setProperty("--active-rail-accent", t.accent);
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // --------------------------------------------------------------------------
  // 2. Pattern B: 4-Column Folder AGENDA Cards
  // --------------------------------------------------------------------------
  const agendaData = [
    { num: "01", theme: "theme-sec1", tab: "PROFITABILITY", title: "전사 손익 도약", metric: "영업이익 237.4조", desc: "전년비 22.4배 폭증 · 3분기 단일 영업이익률 58.6%", target: "#sec1" },
    { num: "02", theme: "theme-sec2", tab: "SEGMENTS", title: "DS vs DX 부문 실적", metric: "DS 이익률 69.9%", desc: "반도체 누적 +246.2조 견인 vs DX 별도 -8.8조 적자", target: "#sec2" },
    { num: "03", theme: "theme-sec3", tab: "BALANCE SHEET", title: "재무상태표 · 건전성", metric: "부채비율 25.7%", desc: "자산 535.4조 · 차입금 71.3% 감축 · 순현금 59.0조", target: "#sec3" },
    { num: "04", theme: "theme-sec4", tab: "CASH & RETURN", title: "현금흐름 · 주주환원", metric: "영업CF +156.5조", desc: "설비투자 45.7조 + 배당 8.7조 + 자사주 매입 25.8조", target: "#sec4" }
  ];

  const agendaGrid = document.getElementById("agendaGrid");
  if (agendaGrid) {
    agendaGrid.innerHTML = agendaData.map(item => `
      <a href="${item.target}" class="folder-card agenda-card ${item.theme}">
        <div class="folder-tab">${item.tab}</div>
        <div class="folder-body">
          <div class="agenda-num">${item.num}</div>
          <h3 class="agenda-title">${item.title}</h3>
          <hr class="agenda-rule" />
          <div class="agenda-metric">${item.metric}</div>
          <p class="agenda-desc">${item.desc}</p>
        </div>
      </a>
    `).join("");
  }

  // --------------------------------------------------------------------------
  // 3. Interactive MP4 Video Player & Chapters
  // --------------------------------------------------------------------------
  const video = document.getElementById("samsungVideo");
  const btnPlay = document.getElementById("btnVideoPlay");
  const btnMute = document.getElementById("btnVideoMute");
  const btnTheater = document.getElementById("btnVideoTheater");
  const videoLayout = document.getElementById("videoLayout");
  const timeDisplay = document.getElementById("videoTimeDisplay");
  const speedBtns = document.querySelectorAll(".speed-btn");
  const heroPlayBtn = document.getElementById("heroPlayVideoBtn");

  const chapters = [
    { sec: 0,   time: "00:00", title: "오프닝 · 발표 순서 개괄", desc: "2026년 3분기 별도재무제표 핵심 구조 소개" },
    { sec: 32,  time: "00:32", title: "핵심 지표 한눈에 보기", desc: "누적 매출 433.8조 · 영업이익 237.4조 · 부채비율 25.7%" },
    { sec: 60,  time: "01:00", title: "전사 손익 도약 비교", desc: "3분기 단일 OPM 58.6% · 누적 순이익 178.3조(9배)" },
    { sec: 83,  time: "01:23", title: "DS(반도체) vs DX(모바일·가전)", desc: "DS 이익률 69.9% 초호황과 DX 수익성 과제" },
    { sec: 112, time: "01:52", title: "재무상태표 & 순현금 59조 체제", desc: "총자산 535.4조 · 차입금 71% 감축 · 유동비율 275%" },
    { sec: 142, time: "02:22", title: "현금흐름 · 설비투자 · 주주환원", desc: "영업CF 156.5조 · CAPEX 45.7조 · 환원 34.4조+α" },
    { sec: 168, time: "02:48", title: "일반인·투자자 체크포인트", desc: "별도 기준 유의점 · 매출채권 · 법인세 점검 및 마무리" }
  ];

  const chapterList = document.getElementById("videoChapters");
  if (chapterList) {
    chapterList.innerHTML = chapters.map((ch, idx) => `
      <li class="chapter-item ${idx === 0 ? "active" : ""}" data-sec="${ch.sec}">
        <span class="ch-badge">${ch.time}</span>
        <div>
          <p class="ch-title">${ch.title}</p>
          <p class="ch-desc">${ch.desc}</p>
        </div>
      </li>
    `).join("");

    chapterList.querySelectorAll(".chapter-item").forEach(li => {
      li.addEventListener("click", () => {
        if (!video) return;
        video.currentTime = Number(li.dataset.sec || 0);
        video.play().catch(() => {});
      });
    });
  }

  function fmtTime(s) {
    if (!isFinite(s)) return "00:00";
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  if (video) {
    const syncPlayBtn = () => {
      if (btnPlay) btnPlay.textContent = video.paused ? "▶ 재생" : "❚❚ 일시정지";
    };
    video.addEventListener("play", syncPlayBtn);
    video.addEventListener("pause", syncPlayBtn);
    video.addEventListener("loadedmetadata", () => {
      if (timeDisplay) timeDisplay.textContent = `${fmtTime(video.currentTime)} / ${fmtTime(video.duration)}`;
    });
    video.addEventListener("timeupdate", () => {
      if (timeDisplay) timeDisplay.textContent = `${fmtTime(video.currentTime)} / ${fmtTime(video.duration || 204.7)}`;
      const cur = video.currentTime;
      let activeIdx = 0;
      chapters.forEach((c, i) => { if (cur >= c.sec - 0.5) activeIdx = i; });
      chapterList?.querySelectorAll(".chapter-item").forEach((el, i) => el.classList.toggle("active", i === activeIdx));
    });

    btnPlay?.addEventListener("click", () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    btnMute?.addEventListener("click", () => {
      video.muted = !video.muted;
      btnMute.textContent = video.muted ? "🔇 음소거 해제" : "🔊 음소거";
    });
    btnTheater?.addEventListener("click", () => {
      const isT = videoLayout?.classList.toggle("theater");
      btnTheater.textContent = isT ? "🗗 기본 보기" : "⛶ 크게 보기";
    });
    speedBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        video.playbackRate = Number(btn.dataset.speed || 1);
        speedBtns.forEach(b => b.classList.toggle("active", b === btn));
      });
    });
    heroPlayBtn?.addEventListener("click", () => {
      setTimeout(() => { video.play().catch(() => {}); }, 350);
    });
  }

  // --------------------------------------------------------------------------
  // 4. Section 1: Interactive Income Statement Chart & Margin Gauges
  // --------------------------------------------------------------------------
  const incomeData = {
    cum: {
      tab: "INCOME COMPARISON · 2025 vs 2026 (1~9월 누적, 조 원)",
      maxVal: 460,
      bars: [
        { label: "매출액", v25: 173.1, v26: 433.8, delta: "+150.6%" },
        { label: "매출총이익", v25: 45.4, v26: 288.8, delta: "+536.2%" },
        { label: "영업이익", v25: 10.6, v26: 237.4, delta: "22.4배" },
        { label: "분기순이익", v25: 19.8, v26: 178.3, delta: "9.0배" }
      ],
      margins: [
        { name: "매출총이익률 (GPM)", val: "66.6%", pct: 66.6, sub: "전년 동기 26.2% 대비 +40.3%p 급등" },
        { name: "영업이익률 (OPM)", val: "54.7%", pct: 54.7, sub: "전년 동기 6.1% 대비 +48.6%p 도약" },
        { name: "분기순이익률 (NPM)", val: "41.1%", pct: 41.1, sub: "법인세 54.1조 반영 후에도 40% 상회" },
        { name: "기본주당이익 (EPS)", val: "27,065원", pct: 91, sub: "전년 동기 2,954원 대비 +816.2% (9.2배)" }
      ]
    },
    q3: {
      tab: "INCOME COMPARISON · 2025 3Q vs 2026 3Q (3분기 단일, 조 원)",
      maxVal: 195,
      bars: [
        { label: "3Q 매출액", v25: 62.8, v26: 175.3, delta: "+179.1%" },
        { label: "3Q 매출총이익", v25: 19.4, v26: 120.3, delta: "+518.8%" },
        { label: "3Q 영업이익", v25: 7.9, v26: 102.8, delta: "12.9배" },
        { label: "3Q 순이익", v25: 10.7, v26: 71.3, delta: "6.7배" }
      ],
      margins: [
        { name: "3Q 매출총이익률 (GPM)", val: "68.7%", pct: 68.7, sub: "전년 3분기 31.0% 대비 +37.7%p" },
        { name: "3Q 영업이익률 (OPM)", val: "58.6%", pct: 58.6, sub: "단일 분기 영업이익 102.8조 원 돌파" },
        { name: "3Q 분기순이익률 (NPM)", val: "40.7%", pct: 40.7, sub: "전년 3분기 17.0% 대비 +23.7%p" },
        { name: "3Q 기본주당이익 (EPS)", val: "10,869원", pct: 76, sub: "전년 3분기 1,601원 대비 +578.9%" }
      ]
    }
  };

  function renderIncome(period) {
    const d = incomeData[period];
    const tabEl = document.getElementById("incomeChartTab");
    const box = document.getElementById("incomeChartBox");
    const mList = document.getElementById("marginList");
    if (tabEl) tabEl.textContent = d.tab;

    if (box) {
      const W = 580, H = 318, padL = 42, padB = 40, padT = 50, plotH = H - padT - padB;
      const groupW = (W - padL - 20) / d.bars.length;
      const gridLines = [0, 0.25, 0.5, 0.75, 1].map(r => {
        const y = padT + plotH * (1 - r);
        const v = Math.round(d.maxVal * r);
        return `<line x1="${padL}" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#E2E3DD" stroke-dasharray="3 3"/>
                <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6E6F68">${v}</text>`;
      }).join("");

      const groups = d.bars.map((b, i) => {
        const gx = padL + i * groupW + groupW * 0.14;
        const bw = groupW * 0.30;
        const h25 = Math.max(4, (b.v25 / d.maxVal) * plotH);
        const h26 = Math.max(4, (b.v26 / d.maxVal) * plotH);
        const y25 = padT + plotH - h25;
        const y26 = padT + plotH - h26;
        const cx = gx + bw + 4;
        const badgeW = bw + 18;
        const badgeX = gx + bw * 1.5 + 8 - badgeW / 2;
        const badgeY = Math.max(4, y26 - 42);
        return `
          <rect x="${gx}" y="${y25}" width="${bw}" height="${h25}" rx="5" fill="#DCE2EA"/>
          <text x="${gx + bw / 2}" y="${y25 - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="#6E6F68">${b.v25}</text>
          <rect x="${gx + bw + 8}" y="${y26}" width="${bw}" height="${h26}" rx="5" fill="#7F98B4"/>
          <text x="${gx + bw * 1.5 + 8}" y="${y26 - 7}" text-anchor="middle" font-size="12" font-weight="800" fill="#272823">${b.v26}조</text>
          <rect x="${badgeX}" y="${badgeY}" width="${badgeW}" height="18" rx="9" fill="#CCDEF6"/>
          <text x="${gx + bw * 1.5 + 8}" y="${badgeY + 12.5}" text-anchor="middle" font-size="10" font-weight="800" fill="#272823">${b.delta}</text>
          <text x="${cx}" y="${H - 14}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#272823">${b.label}</text>
        `;
      }).join("");

      box.innerHTML = `
        <div style="display:flex;justify-content:flex-end;gap:14px;font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">
          <span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#DCE2EA;margin-right:5px;"></i>2025 비교기</span>
          <span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#7F98B4;margin-right:5px;"></i>2026 당기</span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">${gridLines}${groups}</svg>
      `;
    }

    if (mList) {
      mList.innerHTML = d.margins.map(m => `
        <div class="margin-item">
          <div class="margin-top">
            <span class="margin-name">${m.name}</span>
            <span class="margin-val">${m.val}</span>
          </div>
          <div class="margin-track"><div class="margin-fill" style="width:${m.pct}%;"></div></div>
          <div class="margin-sub">${m.sub}</div>
        </div>
      `).join("");
    }
  }

  document.querySelectorAll("#incomePeriodToggle .toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#incomePeriodToggle .toggle-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderIncome(btn.dataset.period);
    });
  });
  renderIncome("cum");

  // --------------------------------------------------------------------------
  // 5. Section 2: Segment Comparison (DS vs DX)
  // --------------------------------------------------------------------------
  const segData = {
    cum: {
      ds: { rev: "352.4조", revSub: "+316.1% YoY", op: "+246.2조", opSub: "전년비 41.2배", opm: "69.9%", ebitda: "275.3조", note: "메모리 초호황이 전사 누적 영업이익의 100% 이상을 견인하며 압도적 현금을 창출했습니다." },
      dx: { rev: "107.2조", revSub: "+12.4% YoY", op: "-8.8조", opSub: "별도 적자 전환", opm: "-8.2%", ebitda: "-6.9조", note: "스마트폰·TV·가전 외형 매출은 견조하게 늘었으나 본사 별도 기준 수익성 반등이 주요 과제입니다." },
      bars: [
        { name: "DS 부문 누적 매출", val: "352.4조 원 (+316.1%)", pct: 100, cls: "bar-fill-sec2" },
        { name: "DS 부문 누적 영업이익", val: "+246.2조 원 (OPM 69.9%)", pct: 70, cls: "bar-fill-sec2-light" },
        { name: "DX 부문 누적 매출", val: "107.2조 원 (+12.4%)", pct: 30.4, cls: "bar-fill-sec2-light" },
        { name: "DX 부문 누적 영업손실 (별도)", val: "-8.8조 원 (OPM -8.2%)", pct: 8, cls: "bar-fill-neg" }
      ]
    },
    q3: {
      ds: { rev: "144.9조", revSub: "+339.5% YoY", op: "+105.5조", opSub: "전년비 16.5배", opm: "72.8%", ebitda: "115.3조", note: "3분기 단일 매출 144.9조, 영업이익 105.5조 원으로 분기 영업이익률이 72.8%까지 상승했습니다." },
      dx: { rev: "39.8조", revSub: "+23.2% YoY", op: "-2.7조", opSub: "전년 +1.5조 대비 적자", opm: "-6.9%", ebitda: "-2.1조", note: "3분기 매출은 전년 동기 대비 23.2% 확대되었으며, 상반기 대비 분기 손실 폭이 완화되는 흐름입니다." },
      bars: [
        { name: "DS 부문 3분기 매출", val: "144.9조 원 (+339.5%)", pct: 100, cls: "bar-fill-sec2" },
        { name: "DS 부문 3분기 영업이익", val: "+105.5조 원 (OPM 72.8%)", pct: 72.8, cls: "bar-fill-sec2-light" },
        { name: "DX 부문 3분기 매출", val: "39.8조 원 (+23.2%)", pct: 27.5, cls: "bar-fill-sec2-light" },
        { name: "DX 부문 3분기 영업손실 (별도)", val: "-2.7조 원 (OPM -6.9%)", pct: 6, cls: "bar-fill-neg" }
      ]
    }
  };

  function renderSegment(period) {
    const d = segData[period];
    const dsEl = document.getElementById("dsCardBody");
    const dxEl = document.getElementById("dxCardBody");
    const barEl = document.getElementById("segBarCompare");

    if (dsEl) {
      dsEl.innerHTML = `
        <div class="seg-kpi-row">
          <div class="seg-mini"><div class="seg-mini-lbl">매출액 (${d.ds.revSub})</div><div class="seg-mini-val">${d.ds.rev}</div></div>
          <div class="seg-mini"><div class="seg-mini-lbl">영업이익 (${d.ds.opSub})</div><div class="seg-mini-val pos">${d.ds.op}</div></div>
          <div class="seg-mini"><div class="seg-mini-lbl">영업이익률 (OPM)</div><div class="seg-mini-val pos">${d.ds.opm}</div></div>
          <div class="seg-mini"><div class="seg-mini-lbl">EBITDA (상각비 포함)</div><div class="seg-mini-val">${d.ds.ebitda}</div></div>
        </div>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${d.ds.note}</p>
      `;
    }
    if (dxEl) {
      dxEl.innerHTML = `
        <div class="seg-kpi-row">
          <div class="seg-mini"><div class="seg-mini-lbl">매출액 (${d.dx.revSub})</div><div class="seg-mini-val">${d.dx.rev}</div></div>
          <div class="seg-mini"><div class="seg-mini-lbl">영업손익 (${d.dx.opSub})</div><div class="seg-mini-val neg">${d.dx.op}</div></div>
          <div class="seg-mini"><div class="seg-mini-lbl">영업이익률 (OPM)</div><div class="seg-mini-val neg">${d.dx.opm}</div></div>
          <div class="seg-mini"><div class="seg-mini-lbl">EBITDA (상각비 포함)</div><div class="seg-mini-val neg">${d.dx.ebitda}</div></div>
        </div>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${d.dx.note}</p>
      `;
    }
    if (barEl) {
      barEl.innerHTML = d.bars.map(b => `
        <div>
          <div class="bar-row-lbl"><span>${b.name}</span><span>${b.val}</span></div>
          <div class="bar-track"><div class="${b.cls}" style="width:${b.pct}%;"></div></div>
        </div>
      `).join("");
    }
  }

  document.querySelectorAll("#segPeriodToggle .toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#segPeriodToggle .toggle-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSegment(btn.dataset.period);
    });
  });
  renderSegment("cum");

  // --------------------------------------------------------------------------
  // 6. Section 3: Interactive Balance Sheet Asset Donut Chart
  // --------------------------------------------------------------------------
  const assetSlices = [
    { name: "유형자산 (비유동)", val: "169.0조", pct: 31.6, color: "#7F98B4", note: "생산설비·공장 투자 확대 (+8.8%)" },
    { name: "매출채권 (유동)", val: "146.5조", pct: 27.4, color: "#9DB59B", note: "반도체 매출 급증에 따라 +248.1% 확대" },
    { name: "현금·단기금융상품 (유동)", val: "70.2조", pct: 13.1, color: "#B8AD9E", note: "현금 17.0조 + 단기금융 53.2조 (+181.7%)" },
    { name: "종속·관계기업 투자 (비유동)", val: "60.0조", pct: 11.2, color: "#C8C6B4", note: "글로벌 종속·관계기업 지분 유지" },
    { name: "재고자산 (유동)", val: "41.6조", pct: 7.8, color: "#CCDEF6", note: "생산 확대 대응 재고 (+48.3%)" },
    { name: "기타 자산 (무형·이연법인세 등)", val: "48.1조", pct: 8.9, color: "#E0DDD4", note: "이연법인세 12.7조 · 무형자산 10.0조 등" }
  ];

  const donutSvg = document.getElementById("assetDonutSvg");
  const legendBox = document.getElementById("assetLegend");
  const dLbl = document.getElementById("donutLbl");
  const dVal = document.getElementById("donutVal");
  const dSub = document.getElementById("donutSub");

  if (donutSvg && legendBox) {
    const r = 82, cx = 110, cy = 110, circ = 2 * Math.PI * r;
    let accPct = 0;
    const circles = assetSlices.map((s, idx) => {
      const dash = (s.pct / 100) * circ;
      const offset = -((accPct / 100) * circ);
      accPct += s.pct;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="28"
                stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}"
                stroke-dashoffset="${offset.toFixed(2)}"
                transform="rotate(-90 ${cx} ${cy})"
                data-idx="${idx}" style="cursor:pointer;transition:stroke-width 180ms ease;"/>`;
    }).join("");
    donutSvg.innerHTML = circles;

    legendBox.innerHTML = assetSlices.map((s, idx) => `
      <div class="legend-row" data-idx="${idx}">
        <span class="legend-left"><i class="legend-dot" style="background:${s.color};"></i>${s.name}</span>
        <span class="legend-right">${s.val} (${s.pct}%)</span>
      </div>
    `).join("");

    function highlightSlice(idx) {
      const s = assetSlices[idx];
      if (!s) return;
      dLbl.textContent = s.name.split(" ")[0];
      dVal.textContent = s.val;
      dSub.textContent = `전체의 ${s.pct}%`;
      donutSvg.querySelectorAll("circle").forEach((c, i) => {
        c.setAttribute("stroke-width", i === idx ? "34" : "26");
      });
      legendBox.querySelectorAll(".legend-row").forEach((row, i) => {
        row.classList.toggle("active", i === idx);
      });
    }

    donutSvg.querySelectorAll("circle").forEach(c => {
      c.addEventListener("mouseenter", () => highlightSlice(Number(c.dataset.idx)));
      c.addEventListener("click", () => highlightSlice(Number(c.dataset.idx)));
    });
    legendBox.querySelectorAll(".legend-row").forEach(row => {
      row.addEventListener("mouseenter", () => highlightSlice(Number(row.dataset.idx)));
      row.addEventListener("click", () => highlightSlice(Number(row.dataset.idx)));
    });
  }

  // --------------------------------------------------------------------------
  // 7. Section 4: Cash Flow Waterfall SVG Chart
  // --------------------------------------------------------------------------
  const wfBox = document.getElementById("waterfallBox");
  if (wfBox) {
    const items = [
      { label: "영업현금유입", val: 156.5, txt: "+156.5조", color: "#7F98B4" },
      { label: "설비투자(CAPEX)", val: -45.7, txt: "-45.7조", color: "#AFBCA0" },
      { label: "단기금융 예치", val: -41.0, txt: "-41.0조", color: "#CAC4B8" },
      { label: "차입금 순상환", val: -27.8, txt: "-27.8조", color: "#B5AFA6" },
      { label: "자사주 취득", val: -25.8, txt: "-25.8조", color: "#8FA89B" },
      { label: "배당 지급", val: -8.7, txt: "-8.7조", color: "#B8C7BE" },
      { label: "기말 현금", val: 17.0, txt: "17.0조", color: "#272823" }
    ];
    const W = 980, H = 250, zeroY = 175, scaleUp = 135 / 160, scaleDn = 52 / 50;
    const step = (W - 60) / items.length;
    const barsSvg = items.map((it, i) => {
      const x = 35 + i * step + step * 0.16;
      const bw = step * 0.66;
      if (it.val >= 0) {
        const bh = Math.max(16, it.val * scaleUp);
        const y = zeroY - bh;
        return `
          <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${it.color}"/>
          <text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-size="13" font-weight="800" fill="#272823">${it.txt}</text>
          <text x="${x + bw / 2}" y="${H - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#5A5B55">${it.label}</text>
        `;
      } else {
        const bh = Math.max(12, Math.abs(it.val) * scaleDn);
        return `
          <rect x="${x}" y="${zeroY}" width="${bw}" height="${bh}" rx="6" fill="${it.color}"/>
          <text x="${x + bw / 2}" y="${zeroY + bh + 15}" text-anchor="middle" font-size="12" font-weight="800" fill="#5A5B55">${it.txt}</text>
          <text x="${x + bw / 2}" y="${zeroY - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5A5B55">${it.label}</text>
        `;
      }
    }).join("");

    wfBox.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        <line x1="20" y1="${zeroY}" x2="${W - 20}" y2="${zeroY}" stroke="#272823" stroke-width="1.2"/>
        ${barsSvg}
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 8. Interactive Financial Explorer Table (Search & Category Filter)
  // --------------------------------------------------------------------------
  const metrics = [
    { cat: "수익성", name: "누적 매출액 (1~9월)", cur: "433.8조 원", prev: "173.1조 원", delta: "+150.6%", pos: true, desc: "전년 대비 2.5배 급성장" },
    { cat: "수익성", name: "누적 매출총이익", cur: "288.8조 원", prev: "45.4조 원", delta: "+536.2%", pos: true, desc: "매출총이익률(GPM) 66.6% 기록" },
    { cat: "수익성", name: "누적 영업이익", cur: "237.4조 원", prev: "10.6조 원", delta: "22.4배", pos: true, desc: "영업이익률 54.7% (+48.6%p)" },
    { cat: "수익성", name: "3분기 단일 영업이익", cur: "102.8조 원", prev: "7.9조 원", delta: "12.9배", pos: true, desc: "단일 분기 영업이익률 58.6%" },
    { cat: "수익성", name: "누적 분기순이익", cur: "178.3조 원", prev: "19.8조 원", delta: "9.0배", pos: true, desc: "법인세 54.1조 반영 후 순이익률 41.1%" },
    { cat: "수익성", name: "기본주당이익 (EPS, 누적)", cur: "27,065원", prev: "2,954원", delta: "+816.2%", pos: true, desc: "3분기 단일 EPS 10,869원" },
    { cat: "사업부문", name: "DS(반도체) 누적 매출", cur: "352.4조 원", prev: "84.7조 원", delta: "+316.1%", pos: true, desc: "메모리·파운드리 초호황 주도" },
    { cat: "사업부문", name: "DS(반도체) 누적 영업이익", cur: "246.2조 원", prev: "6.0조 원", delta: "41.2배", pos: true, desc: "누적 영업이익률 69.9% · EBITDA 275.3조" },
    { cat: "사업부문", name: "DX(모바일·가전) 누적 매출", cur: "107.2조 원", prev: "95.3조 원", delta: "+12.4%", pos: true, desc: "모바일·TV·가전 외형 성장 지속" },
    { cat: "사업부문", name: "DX(모바일·가전) 누적 영업손실", cur: "-8.8조 원", prev: "+4.6조 원", delta: "적자 전환", pos: false, desc: "본사 별도 기준 수익성 회복 추이 점검" },
    { cat: "재무건전성", name: "자산총계 (9월 말)", cur: "535.4조 원", prev: "358.9조 원", delta: "+49.2%", pos: true, desc: "유동자산 267.7조(50%) · 비유동 267.7조(50%)" },
    { cat: "재무건전성", name: "자본총계 (이익잉여금 418.9조)", cur: "425.9조 원", prev: "254.3조 원", delta: "+67.4%", pos: true, desc: "자기자본비율 79.5% (+8.7%p)" },
    { cat: "재무건전성", name: "부채비율 (부채 / 자본)", cur: "25.7%", prev: "41.1%", delta: "-15.4%p 개선", pos: true, desc: "초우량 재무안정성 달성" },
    { cat: "재무건전성", name: "유동비율 (유동자산 / 유동부채)", cur: "275.2%", prev: "139.1%", delta: "+136.1%p", pos: true, desc: "단기 지급여력 대폭 강화" },
    { cat: "재무건전성", name: "순현금 (현금성 - 총차입금)", cur: "+59.0조 원", prev: "-14.1조 원", delta: "+73.1조 전환", pos: true, desc: "현금·단기금융 70.2조 vs 총차입금 11.2조" },
    { cat: "현금·환원", name: "영업활동 현금흐름 (OCF)", cur: "+156.5조 원", prev: "+51.5조 원", delta: "+203.7%", pos: true, desc: "전년비 3배 급증 · 자체 투자·환원 충당" },
    { cat: "현금·환원", name: "설비투자 (CAPEX) / FCF", cur: "45.7조 / 108.7조", prev: "29.4조 / 18.9조", delta: "FCF +474.6%", pos: true, desc: "유형자산 투자 55% 확대 후에도 108.7조 잉여" },
    { cat: "현금·환원", name: "총 주주환원 (배당 + 자사주)", cur: "34.4조 원+α", prev: "15.5조 원", delta: "+122.1%", pos: true, desc: "배당 8.7조 + 자사주 25.8조 (+9월말 이후 2.47조)" }
  ];

  let activeCat = "all";
  let searchQ = "";
  const expBody = document.getElementById("explorerBody");
  const expCount = document.getElementById("explorerCount");

  function renderExplorer() {
    const filtered = metrics.filter(m => {
      const okCat = activeCat === "all" || m.cat === activeCat;
      const q = searchQ.trim().toLowerCase();
      const okQ = !q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.cat.includes(q);
      return okCat && okQ;
    });
    if (expCount) expCount.textContent = `표시 중 ${filtered.length} / ${metrics.length}개 지표`;
    if (expBody) {
      expBody.innerHTML = filtered.length ? filtered.map(m => `
        <tr>
          <td><span class="pill" style="padding:3px 10px;font-size:11.5px;">${m.cat}</span></td>
          <td style="font-weight:700;">${m.name}</td>
          <td class="td-num">${m.cur}</td>
          <td class="td-num" style="color:var(--text-muted);font-weight:500;">${m.prev}</td>
          <td style="text-align:center;"><span class="badge-delta ${m.pos ? "badge-pos" : "badge-neg"}">${m.delta}</span></td>
          <td style="color:var(--text-secondary);font-size:13px;">${m.desc}</td>
        </tr>
      `).join("") : `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--text-muted);">검색 조건에 맞는 재무 항목이 없습니다.</td></tr>`;
    }
  }

  document.querySelectorAll("#explorerFilters .filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#explorerFilters .filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderExplorer();
    });
  });
  document.getElementById("explorerSearch")?.addEventListener("input", e => {
    searchQ = e.target.value;
    renderExplorer();
  });
  renderExplorer();

  // --------------------------------------------------------------------------
  // 9. PDF Preview Modal & Card News Lightbox
  // --------------------------------------------------------------------------
  const pdfModal = document.getElementById("pdfModal");
  const pdfIframe = document.getElementById("pdfIframe");
  const pdfTitle = document.getElementById("pdfModalTitle");
  const pdfDl = document.getElementById("pdfModalDownload");

  document.querySelectorAll("[data-open-pdf]").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-open-pdf");
      const title = btn.getAttribute("data-pdf-title") || "PDF 미리보기";
      if (pdfTitle) pdfTitle.textContent = title;
      if (pdfDl) pdfDl.href = src;
      if (pdfIframe) pdfIframe.src = src;
      pdfModal?.classList.add("open");
    });
  });

  function closeModals() {
    pdfModal?.classList.remove("open");
    if (pdfIframe) pdfIframe.src = "";
    imgModal?.classList.remove("open");
  }
  document.getElementById("closePdfModal")?.addEventListener("click", closeModals);
  pdfModal?.addEventListener("click", e => { if (e.target === pdfModal) closeModals(); });

  const imgModal = document.getElementById("imgModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const imgTitle = document.getElementById("imgModalTitle");
  const imgDl = document.getElementById("imgModalDownload");

  document.querySelectorAll("[data-lightbox]").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-lightbox");
      const cap = btn.getAttribute("data-caption") || "카드뉴스 미리보기";
      if (lightboxImg) lightboxImg.src = src;
      if (imgTitle) imgTitle.textContent = cap;
      if (imgDl) imgDl.href = src;
      imgModal?.classList.add("open");
    });
  });
  document.getElementById("closeImgModal")?.addEventListener("click", closeModals);
  imgModal?.addEventListener("click", e => { if (e.target === imgModal) closeModals(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModals(); });
})();
