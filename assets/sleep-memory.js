(function () {
  'use strict';
  const X = window.SIX;
  X.chrome('sleep-memory');
  const $ = id => document.getElementById(id);
  const esc = X.esc;

  const MEM = (X.SI.memory || []).slice();
  const SLP = (X.SI.sleep || []).slice();

  const fmtAge = t => !(t > 0) ? 'Today (2026)' : X.fmtTime(t);
  const fmtDur = sec => {
    if (!(sec > 0)) return 'None';
    if (sec >= 3.1536e13) return X.sci(sec / 3.1536e7) + ' yr';
    if (sec >= 3.1536e7) return (sec / 3.1536e7).toFixed(1).replace(/\.0$/, '') + ' yr';
    if (sec >= 86400) return Math.round(sec / 86400) + ' d';
    if (sec >= 3600) return (sec / 3600).toFixed(1).replace(/\.0$/, '') + ' h';
    if (sec >= 60) return Math.round(sec / 60) + ' min';
    if (sec >= 1) return sec + ' s';
    return Math.round(sec * 1000) + ' ms';
  };

  /* ---------- KPI summary cards ---------- */
  const KPIS = [
    {
      c: 'var(--c-ram)', num: '4 s → 70+ yr', lbl: 'STM-to-LTM span split',
      txt: 'From a 4-second bacterial chemotaxis buffer to ~4-chunk human working memory and 70-year cortical archives.'
    },
    {
      c: 'var(--c-cpu)', num: '600 Ma', lbl: 'Oldest sleeping nerve net',
      txt: 'Brainless Cassiopea jellyfish and Hydra already sleep with rebound debt—proving sleep predates brains.'
    },
    {
      c: 'var(--c-prog)', num: '18% · 60%', lbl: 'Nightly prune & wash',
      txt: 'Mammalian slow-wave sleep downscales average synapses ~18% (SHY) while widening glymphatic fluid channels ~60%.'
    },
    {
      c: 'var(--c-store)', num: '7 h · ~22% REM', lbl: 'Human sleep outlier',
      txt: 'Humans sleep ~2.5 h less than chimpanzees yet pack a primate-record ~22% REM for social & creative sorting.'
    }
  ];
  $('smKpis').innerHTML = KPIS.map(k =>
    '<article class="org-kpi" style="--kc:' + k.c + '">' +
    '<span class="k-lbl">' + esc(k.lbl) + '</span>' +
    '<div class="k-num">' + esc(k.num) + '</div>' +
    '<p>' + esc(k.txt) + '</p></article>'
  ).join('');

  /* ---------- Accessible Tabs (modern-web-guidance: tabs) ---------- */
  function wireTabs(tablistId, panelsId) {
    const list = $(tablistId);
    const wrap = $(panelsId);
    if (!list || !wrap) return;
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const panels = [...wrap.querySelectorAll('[role="tabpanel"]')];

    function activate(tab, focusTab) {
      const targetId = tab.dataset.panel;
      for (const t of tabs) {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.toggleAttribute('focusgroupstart', on);
        t.tabIndex = on ? 0 : -1;
      }
      for (const p of panels) {
        const on = p.id === targetId;
        if (on) {
          p.removeAttribute('hidden');
          p.tabIndex = 0;
        } else {
          p.hidden = 'until-found';
          p.removeAttribute('tabindex');
        }
      }
      if (tab.scrollIntoView) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
      if (focusTab) tab.focus();
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', ev => {
        let next = -1;
        if (ev.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') next = 0;
        else if (ev.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          ev.preventDefault();
          activate(tabs[next], true);
        }
      });
    });

    panels.forEach(p => {
      p.addEventListener('beforematch', () => {
        const tab = tabs.find(t => t.dataset.panel === p.id);
        if (tab) activate(tab, false);
      });
    });
  }
  wireTabs('memTabs', 'memPanels');
  wireTabs('ledTabs', 'ledPanels');

  /* ---------- SVG marker helper (colour + shape together) ---------- */
  function sym(shp, x, y, r, col) {
    const cx = x.toFixed(1), cy = y.toFixed(1);
    if (shp === 'square') return '<rect x="' + (x - r).toFixed(1) + '" y="' + (y - r).toFixed(1) + '" width="' + (2 * r).toFixed(1) + '" height="' + (2 * r).toFixed(1) + '" rx="1.4" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
    if (shp === 'diamond') return '<polygon points="' + cx + ',' + (y - r * 1.25).toFixed(1) + ' ' + (x + r * 1.25).toFixed(1) + ',' + cy + ' ' + cx + ',' + (y + r * 1.25).toFixed(1) + ' ' + (x - r * 1.25).toFixed(1) + ',' + cy + '" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
    if (shp === 'triangle') return '<polygon points="' + cx + ',' + (y - r * 1.2).toFixed(1) + ' ' + (x + r * 1.15).toFixed(1) + ',' + (y + r * 0.95).toFixed(1) + ' ' + (x - r * 1.15).toFixed(1) + ',' + (y + r * 0.95).toFixed(1) + '" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r.toFixed(1) + '" fill="' + col + '" stroke="var(--surface)" stroke-width="1.5"/>';
  }

  function makePlacer(maxX) {
    const boxes = [];
    const hit = (x0, y0, x1, y1) => boxes.some(b => x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1]);
    const fn = (x, y, w, h, altX) => {
      const tries = [];
      [0, -13, 14, -26, 26].forEach(dy => {
        tries.push([x, y + dy]);
        if (altX != null) tries.push([altX - w, y + dy]);
      });
      for (const [tx, ty] of tries) {
        if (tx < 86 || tx + w > maxX || ty - h < 20 || ty > 372) continue;
        if (!hit(tx, ty - h, tx + w, ty)) {
          boxes.push([tx - 2, ty - h - 2, tx + w + 2, ty + 2]);
          return { x: tx, y: ty };
        }
      }
      return null;
    };
    fn.reserve = (x0, y0, x1, y1) => boxes.push([x0, y0, x1, y1]);
    return fn;
  }

  /* ---------- 01. Memory STM vs LTM Scatter + 4 Bridges + Timeline ---------- */
  const MEM_STAGES = ['All'].concat([...new Set(MEM.map(r => r.stage))]);
  const MEM_STYLE = {
    '1.': ['var(--s-chem)', 'circle'],
    '2.': ['var(--c-ram)', 'square'],
    '3.': ['var(--c-cpu)', 'diamond'],
    '4.': ['var(--c-prog)', 'triangle'],
    '5.': ['var(--s-silicon)', 'square']
  };
  let curMemStage = 'All';

  function renderMemFilters() {
    $('memStageFilters').innerHTML = MEM_STAGES.map(st =>
      '<button type="button" class="part-chip" data-ms="' + esc(st) + '" aria-pressed="' + (st === curMemStage) + '">' + esc(st.replace(/^\d+\.\s*/, '')) + '</button>'
    ).join('');
    $('memStageFilters').querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => {
      curMemStage = b.dataset.ms;
      renderMemFilters();
      drawMemScatter();
    }));
  }

  const MEM_SHORT = {
    'dna': 'DNA archive (3.8 Ga)',
    'four-second-memory': 'E. coli 4-s buffer',
    'crispr-immunity': 'CRISPR viral spacers',
    'chromatin': 'Chromatin bookmarks',
    'neural-activity': 'Nerve-net habituation',
    'synaptic-weights': 'Aplysia PKA→CREB',
    'distributed-arms': 'Octopus vertical lobe',
    'reinforcing': 'Synaptic Tagging (STC)',
    'calcium-memory': 'Plant Ca²⁺ & vernalisation',
    'mushroom-bodies': 'Insect 4-phase MB',
    'three-layer-pallium': 'Amniote medial pallium',
    'dense-pallium': 'Scrub-jay episodic cache',
    'giant-cetacean-brains': 'Dolphin 20-yr whistles',
    'prefrontal-ram': 'Primate 4-chunk dlPFC',
    'speaking': 'Human episodic (H.M.)',
    'cuneiform': 'Writing & libraries',
    'dram': 'RAM / Disk hierarchy',
    'kv-context': 'LLM KV-cache vs weights',
    'reasoning': 'AI generative replay',
    'simulating': 'Awake SWR tagging'
  };
  const memLabel = r => {
    if (r.name.includes('starvation')) return 'Starved-fly LTM cutoff';
    if (r.name.includes('Songbird')) return 'Songbird vocal template';
    if (r.name.includes('thermodynamics')) return 'Synaptic caching (99% ATP)';
    if (r.name.includes('Meta-analytic')) return 'Human sleep meta-analysis';
    if (r.name.includes('Optogenetic')) return 'Optogenetic engrams';
    if (r.name.includes('Complementary')) return 'Mammal Hippocampus+Cortex';
    return MEM_SHORT[r.inv] || r.pt.slice(0, 26);
  };

  const SLP_SHORT = {
    'day-clock': 'Cyanobacterial clock',
    'neurons': 'Cassiopea jellyfish',
    'neural-activity': 'C. elegans lethargus',
    'distributed-arms': 'Octopus quiet+active',
    'reinforcing': 'Zebrafish SBS+PWS',
    'myelin': 'Shark metabolic sleep',
    'compound-eyes': 'Jumping spider REM-like',
    'mushroom-bodies': 'Drosophila SHY+DAN',
    'three-layer-pallium': 'Bearded dragon (80s)',
    'simulating': 'Mammal SWR replay',
    'eusocial': 'Honeybee waggle sleep',
    'dense-pallium': 'Zebra finch song replay',
    'flight-controller': 'Duck & frigatebird',
    'family-care': 'Wild elephant (2.0 h)',
    'giant-cetacean-brains': 'Bottlenose dolphin USWS',
    'prefrontal-ram': 'Primate memory triage',
    'speaking': 'Human (7.0 h, 22% REM)',
    'gpus': 'Wake-Sleep & DQN replay',
    'reasoning': 'Spiking NN sleep replay'
  };
  const slpLabel = r => {
    if (r.name.includes('Monotreme')) return 'Platypus (8h REM)';
    if (r.name.includes('glymphatic')) return 'Glymphatic + SHY';
    if (r.name.includes('ostrich')) return 'Ostrich transitional REM';
    if (r.name.includes('Pinniped')) return 'Fur/elephant seal switching';
    if (r.name.includes('Awake sharp-wave')) return 'Awake SWR sleep tagging';
    return SLP_SHORT[r.inv] || r.sys.split(' (')[0];
  };

  function drawMemScatter() {
    const svg = $('memScatterSvg');
    const W = 1000, H = 430, L = 92, R = 30, T = 32, B = 54, XNONE = 132, XS0 = 192, YNONE = H - B - 14, YS0 = H - B - 44;
    const LX0 = -1.6, LX1 = 4.2, LY0 = 4.2, LY1 = 16.9;
    const xOf = stm => stm > 0 ? XS0 + (Math.log10(stm) - LX0) / (LX1 - LX0) * (W - R - XS0) : XNONE;
    const yOf = ltm => ltm > 0 ? T + (LY1 - Math.log10(ltm)) / (LY1 - LY0) * (YS0 - T) : YNONE;

    let s = '';
    [[4.937, '1 day'], [6.414, '1 month'], [7.499, '1 year'], [9.499, '100 yr'], [11.499, '10 kyr'], [14.499, '10 Myr'], [16.5, '1 Gyr']].forEach(([lv, lab]) => {
      const y = T + (LY1 - lv) / (LY1 - LY0) * (YS0 - T);
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>' +
        '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="var(--ink-3)" font-size="11.5" class="tnum">' + lab + '</text>';
    });
    s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + ((YS0 + YNONE) / 2).toFixed(1) + '" y2="' + ((YS0 + YNONE) / 2).toFixed(1) + '" stroke="var(--line-2)" stroke-dasharray="3 4"/>' +
      '<text x="' + (L - 8) + '" y="' + (YNONE + 4).toFixed(1) + '" text-anchor="end" fill="var(--ink-3)" font-size="11.5">No LTM</text>';

    [[-1, '0.1 s'], [0, '1 s'], [1, '10 s'], [1.778, '1 min'], [2.778, '10 min'], [3.556, '1 hr']].forEach(([lv, lab]) => {
      const x = XS0 + (lv - LX0) / (LX1 - LX0) * (W - R - XS0);
      s += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-dasharray="2 3"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (H - B + 18) + '" text-anchor="middle" fill="var(--ink-3)" font-size="11.5" class="tnum">' + lab + '</text>';
    });
    s += '<line x1="' + ((XNONE + XS0) / 2).toFixed(1) + '" x2="' + ((XNONE + XS0) / 2).toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line-2)" stroke-dasharray="3 4"/>' +
      '<text x="' + XNONE + '" y="' + (H - B + 18) + '" text-anchor="middle" fill="var(--ink-3)" font-size="11.5">No STM</text>' +
      '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="var(--ink-3)" stroke-width="1.2"/>' +
      '<text x="' + XS0 + '" y="' + (H - 10) + '" fill="var(--ink-2)" font-size="12" font-weight="600">Short-term / active buffer span before decay or refresh (log₁₀ seconds)</text>' +
      '<text x="' + (L + 4) + '" y="' + (T - 10) + '" fill="var(--ink-2)" font-size="12" font-weight="600">Long-term consolidated or hereditary persistence (log₁₀ seconds)</text>';

    const place = makePlacer(W - 14);
    MEM.forEach(r => { const x = xOf(r.stm), y = yOf(r.ltm); place.reserve(x - 8, y - 8, x + 8, y + 8); });

    let pts = '', labs = '';
    MEM.forEach((r, i) => {
      const x = xOf(r.stm), y = yOf(r.ltm);
      const on = curMemStage === 'All' || r.stage === curMemStage;
      const [col, shp] = MEM_STYLE[r.stage.slice(0, 2)] || ['var(--c-ram)', 'circle'];
      const short = memLabel(r);
      pts += '<g class="sm-pt" data-idx="' + i + '" tabindex="' + (on ? 0 : -1) + '" role="button" aria-label="' + esc(r.pt + ', STM ' + fmtDur(r.stm) + ', LTM ' + fmtDur(r.ltm)) + '" style="cursor:pointer;opacity:' + (on ? 1 : 0.16) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="transparent"/>' + sym(shp, x, y, 6.2, col) + '</g>';
      if (on) {
        const p = place(x + 10, y + 4, short.length * 6.0 + 4, 12, r.stm > 0 ? x - 10 : null);
        if (p) labs += '<text x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" fill="var(--ink)" stroke="var(--surface-2)" stroke-width="3" paint-order="stroke" font-size="11.5" font-weight="600">' + esc(short) + '</text>';
      }
    });
    svg.innerHTML = s + labs + pts;

    const show = i => {
      const r = MEM[i];
      if (!r) return;
      $('memReadout').innerHTML =
        '<div><b>' + esc(r.pt) + '</b> <span style="color:var(--ink-3)">(' + esc(r.sys) + ' · ' + esc(fmtAge(r.t)) + ')</span><br>' +
        '<b>Short-term (' + esc(fmtDur(r.stm)) + '):</b> ' + esc(r.stmm) + '<br>' +
        '<b>Long-term (' + esc(fmtDur(r.ltm)) + '):</b> ' + esc(r.ltmm) + '<br>' +
        '<span style="font-size:12.5px;color:var(--ink-3)">Source: ' + esc(r.src) + '</span></div>' +
        '<button type="button" class="btn sm ghost" data-open-mem="' + i + '">Full details →</button>';
      const btn = $('memReadout').querySelector('[data-open-mem]');
      if (btn) btn.addEventListener('click', () => openDetailModal('memory', r));
    };
    svg.querySelectorAll('.sm-pt').forEach(g => {
      const idx = Number(g.dataset.idx);
      g.addEventListener('mouseenter', () => show(idx));
      g.addEventListener('focus', () => show(idx));
      g.addEventListener('click', () => { show(idx); openDetailModal('memory', MEM[idx]); });
      g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openDetailModal('memory', MEM[idx]); } });
    });
  }

  const BRIDGES = [
    {
      c: 'var(--c-ram)', num: 'Bridge 1 · ~530 Ma (Synapse → Nucleus)',
      title: 'The Molecular Switch (cAMP/PKA → CREB)',
      stm: 'Minutes: modifies pre-existing channels & vesicles locally (no new proteins).',
      ltm: 'Days–weeks: repeated cues send PKA/MAPK to the nucleus to flip CREB on and build new synaptic terminals.',
      cite: 'Kandel (2001) Science · Aplysia & Drosophila'
    },
    {
      c: 'var(--c-prog)', num: 'Bridge 2 · ~455 Ma (Local Tag + Salience Gate)',
      title: 'Synaptic Tagging & Capture (STC)',
      stm: '1–2 hours: any weak event plants a local actin tag at the exact active synapse.',
      ltm: 'Years: if dopamine or a strong surprise triggers cell-wide plasticity proteins, ONLY tagged synapses capture them.',
      cite: 'Frey & Morris (1997) Nature · Vertebrate LTP'
    },
    {
      c: 'var(--c-cpu)', num: 'Bridge 3 · ~205 Ma (Two-Stage Brain Loop)',
      title: 'Complementary Learning Systems & Replay',
      stm: 'Instant: hippocampus writes a fast episodic index + silent prefrontal draft without scrambling old schemas.',
      ltm: 'Lifetime: awake sharp-wave ripples tag winners; sleep SWS replays them at 10× speed so cortical engrams mature.',
      cite: 'McClelland et al. (1995) · Kitamura et al. (2017) · Yang & Buzsáki (2024)'
    },
    {
      c: 'var(--s-silicon)', num: 'Bridge 4 · 3200 BCE → 2026 (External & Silicon)',
      title: 'Working Workspace, Writing & AI Caches',
      stm: 'Seconds–hours: ~4-chunk primate prefrontal working memory, 64-ms DRAM refresh, or LLM prompt KV-cache.',
      ltm: 'Centuries: baked clay, printed books, NAND flash, and gradient-trained neural weights (still awaiting effortless sleep updates).',
      cite: 'Cowan (2001) · Scoville & Milner (1957) · Vaswani et al. (2017)'
    }
  ];
  $('memBridges').innerHTML = BRIDGES.map(b =>
    '<article class="sm-stage-card" style="--sc:' + b.c + '">' +
    '<span class="dim-num">' + esc(b.num) + '</span>' +
    '<h3>' + esc(b.title) + '</h3>' +
    '<p><b>Short-term:</b> ' + esc(b.stm) + '</p>' +
    '<p><b>Long-term lock:</b> ' + esc(b.ltm) + '</p>' +
    '<span style="font-size:12px;color:var(--ink-3)">' + esc(b.cite) + '</span></article>'
  ).join('');

  $('memTimelineCards').innerHTML = MEM.map((r, i) =>
    '<article class="sm-stage-card" style="--sc:' + ((MEM_STYLE[r.stage.slice(0, 2)] || ['var(--c-ram)'])[0]) + '">' +
    '<span class="dim-num">' + esc(fmtAge(r.t)) + ' · ' + esc(r.tier) + '</span>' +
    '<h3>' + esc(r.pt) + '</h3>' +
    '<p>' + esc(r.px) + '</p>' +
    '<div class="sm-chip-row"><span class="sm-pill">STM: ' + esc(fmtDur(r.stm)) + '</span><span class="sm-pill">LTM: ' + esc(fmtDur(r.ltm)) + '</span></div>' +
    '<button type="button" class="btn sm ghost" data-tl-mem="' + i + '" style="justify-self:start;margin-top:4px">Inspect mechanism &amp; source</button></article>'
  ).join('');
  $('memTimelineCards').addEventListener('click', ev => {
    const b = ev.target.closest('[data-tl-mem]');
    if (b) openDetailModal('memory', MEM[Number(b.dataset.tlMem)]);
  });

  /* ---------- 02. Sleep Evolution Scatter + 5 Sorting Layers ---------- */
  const SLP_STAGES = ['All'].concat([...new Set(SLP.map(r => r.stage))]);
  const SLP_STYLE = {
    '1.': ['var(--s-chem)', 'circle'],
    '2.': ['var(--c-wire)', 'square'],
    '3.': ['var(--c-cpu)', 'diamond'],
    '4.': ['var(--c-prog)', 'triangle'],
    '5.': ['var(--s-silicon)', 'square']
  };
  let curSlpStage = 'All';

  function renderSlpFilters() {
    $('slpStageFilters').innerHTML = SLP_STAGES.map(st =>
      '<button type="button" class="part-chip" data-ss="' + esc(st) + '" aria-pressed="' + (st === curSlpStage) + '">' + esc(st.replace(/^\d+\.\s*/, '')) + '</button>'
    ).join('');
    $('slpStageFilters').querySelectorAll('[data-ss]').forEach(b => b.addEventListener('click', () => {
      curSlpStage = b.dataset.ss;
      renderSlpFilters();
      drawSlpScatter();
    }));
  }

  function drawSlpScatter() {
    const svg = $('slpScatterSvg');
    const W = 1000, H = 430, L = 82, R = 30, T = 32, B = 54;
    const X0 = -0.5, X1 = 15.2, Y0 = -3.0, Y1 = 62.0;
    const xOf = hrs => L + (hrs - X0) / (X1 - X0) * (W - R - L);
    const yOf = rem => T + (Y1 - rem) / (Y1 - Y0) * (H - T - B);

    let s = '';
    [0, 10, 20, 30, 40, 50, 60].forEach(v => {
      const y = yOf(v);
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>' +
        '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="var(--ink-3)" font-size="11.5" class="tnum">' + v + '%</text>';
    });
    [0, 2, 4, 6, 8, 10, 12, 14].forEach(v => {
      const x = xOf(v);
      s += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-dasharray="2 3"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (H - B + 18) + '" text-anchor="middle" fill="var(--ink-3)" font-size="11.5" class="tnum">' + v + ' h</text>';
    });
    s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="var(--ink-3)" stroke-width="1.2"/>' +
      '<text x="' + L + '" y="' + (H - 10) + '" fill="var(--ink-2)" font-size="12" font-weight="600">Typical daily sleep or offline replay duration (hours per 24 h)</text>' +
      '<text x="' + (L + 4) + '" y="' + (T - 10) + '" fill="var(--ink-2)" font-size="12" font-weight="600">Share of sleep spent in REM / active / propagating-wave state (%)</text>';

    const place = makePlacer(W - 14);
    SLP.forEach(r => { const x = xOf(r.hrs), y = yOf(r.rem); place.reserve(x - 8, y - 8, x + 8, y + 8); });

    let pts = '', labs = '';
    SLP.forEach((r, i) => {
      const x = xOf(r.hrs), y = yOf(r.rem);
      const on = curSlpStage === 'All' || r.stage === curSlpStage;
      const [col, shp] = SLP_STYLE[r.stage.slice(0, 2)] || ['var(--c-cpu)', 'circle'];
      const short = slpLabel(r);
      pts += '<g class="sl-pt" data-idx="' + i + '" tabindex="' + (on ? 0 : -1) + '" role="button" aria-label="' + esc(r.pt + ', ' + r.hrs + ' h/day, ' + r.rem + '% REM/active') + '" style="cursor:pointer;opacity:' + (on ? 1 : 0.16) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="transparent"/>' + sym(shp, x, y, 6.2, col) + '</g>';
      if (on) {
        const p = place(x + 10, y + 4, short.length * 6.0 + 4, 12, x - 10);
        if (p) labs += '<text x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" fill="var(--ink)" stroke="var(--surface-2)" stroke-width="3" paint-order="stroke" font-size="11.5" font-weight="600">' + esc(short) + '</text>';
      }
    });
    svg.innerHTML = s + labs + pts;

    const show = i => {
      const r = SLP[i];
      if (!r) return;
      $('slpReadout').innerHTML =
        '<div><b>' + esc(r.pt) + '</b> <span style="color:var(--ink-3)">(' + esc(r.sys) + ' · ' + esc(fmtAge(r.t)) + ')</span><br>' +
        '<b>Architecture:</b> ' + esc(r.arch) + ' · ~' + esc(r.hrs) + ' h/24h · ~' + esc(r.rem) + '% REM/active<br>' +
        '<b>Sorting job:</b> ' + esc(r.sort) + '<br>' +
        '<span style="font-size:12.5px;color:var(--ink-3)">Source: ' + esc(r.src) + '</span></div>' +
        '<button type="button" class="btn sm ghost" data-open-slp="' + i + '">Full details →</button>';
      const btn = $('slpReadout').querySelector('[data-open-slp]');
      if (btn) btn.addEventListener('click', () => openDetailModal('sleep', r));
    };
    svg.querySelectorAll('.sl-pt').forEach(g => {
      const idx = Number(g.dataset.idx);
      g.addEventListener('mouseenter', () => show(idx));
      g.addEventListener('focus', () => show(idx));
      g.addEventListener('click', () => { show(idx); openDetailModal('sleep', SLP[idx]); });
      g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openDetailModal('sleep', SLP[idx]); } });
    });
  }

  const SLEEP_LAYERS = [
    { c: 'var(--s-chem)', num: 'Layer 1 · 600–455 Ma', span: 'DNA & metabolic repair', title: 'Quiescence & Chromosome Repair', txt: 'Jellyfish (Cassiopea), worms (C. elegans) and zebrafish use quiet sleep to dial down metabolic load and boost chromosome motion to repair waking neuronal DNA breaks.' },
    { c: 'var(--c-wire)', num: 'Layer 2 · ~330 Ma', span: 'Block erasure + SHY', title: 'Forgetting Blockade & Synaptic Downscaling', txt: 'In Drosophila, sleep silences active dopamine-driven forgetting signals and renormalizes swollen synapses so signal stands out above waking noise.' },
    { c: 'var(--c-cpu)', num: 'Layer 3 · 470–160 Ma', span: '10× compressed replay', title: 'Two-State Sleep & Hippocampal-Cortical Replay', txt: 'Octopuses, lizards, birds and mammals pair slow-wave oscillations with active/REM bursts; nested ripples copy tagged daytime sequences into permanent cortex.' },
    { c: 'var(--c-prog)', num: 'Layer 4 · 65–0.3 Ma', span: 'Split-brain & 22% REM', title: 'Memory Triage, Unihemispheric Splits & Human REM', txt: 'Dolphins and frigatebirds sleep half a brain at a time rather than giving up slow waves; humans compress NREM to pack ~22% REM into ~7 hours for insight and social memory.' },
    { c: 'var(--s-silicon)', num: 'Layer 5 · 1995–2026', span: 'No catastrophic forgetting', title: 'Synthetic Offline Replay in AI', txt: 'Deep RL replay buffers and autonomous slow-wave-like replay in spiking neural nets independently rediscovered sleep to stop new tasks from erasing old weights.' }
  ];
  $('sleepLayers').innerHTML = SLEEP_LAYERS.map(l =>
    '<div class="dim-card" style="--dc:' + l.c + ';cursor:default">' +
    '<div class="dim-card-top"><span class="dim-num">' + esc(l.num) + '</span><span class="dim-span">' + esc(l.span) + '</span></div>' +
    '<h3>' + esc(l.title) + '</h3><p>' + esc(l.txt) + '</p></div>'
  ).join('');

  /* ---------- 03. Night-Shift Memory-Sorting Simulator ---------- */
  const ARCH_CONFIG = {
    human: { label: 'Normal Human Night (SWS + 22% REM)', hrs: 7.5, sws: 0.78, rem: 0.22, glymph: 1.0, note: 'Nested slow waves + spindles + hippocampal ripples copy tagged traces into neocortex while SHY prunes weak noise (~18%) and REM integrates distant schemas.' },
    deprived: { label: 'All-Nighter (0 h Sleep Deprived)', hrs: 0.0, sws: 0.0, rem: 0.0, glymph: 0.05, note: 'Without sleep, waking synapses remain saturated, active forgetting erodes untagged traces, metabolic waste accumulates, and morning encoding capacity drops sharply.' },
    dolphin: { label: 'Dolphin Unihemispheric SWS (~8 h · ~0.5% REM)', hrs: 8.0, sws: 0.99, rem: 0.01, glymph: 0.88, note: 'Hemispheres take turns running slow-wave renormalization and consolidation so the dolphin never stops surfacing to breathe—sacrificing classical bilateral REM.' },
    fly: { label: 'Fruit-Fly SHY + Dopamine Block (11 h Quiet Sleep)', hrs: 11.0, sws: 0.95, rem: 0.0, glymph: 0.65, note: 'Fan-shaped body sleep shuts down active dopaminergic forgetting neurons and downscales swollen mushroom-body synapses so spaced memories lock into CREB LTM.' },
    ai: { label: 'AI Offline Continual Replay (Data-Free Sleep Phase)', hrs: 4.0, sws: 0.72, rem: 0.28, glymph: 0.0, note: 'Interleaving new task gradients with spontaneous generative/spiking replay pulls network weights onto a joint manifold—preventing catastrophic forgetting of old tasks.' }
  };
  let curArch = 'human';

  const loadEl = $('simLoad'), tagEl = $('simTag'), hrsEl = $('simHours');
  function syncSlider(el, outId, unit) {
    el.style.setProperty('--attr-min', el.min || 0);
    el.style.setProperty('--attr-max', el.max || 100);
    el.style.setProperty('--control-value', el.value);
    const txt = el.value + unit;
    $(outId).textContent = txt;
    el.setAttribute('aria-valuetext', txt);
  }

  function updateSimulator() {
    syncSlider(loadEl, 'simLoadOut', '%');
    syncSlider(tagEl, 'simTagOut', '%');
    syncSlider(hrsEl, 'simHoursOut', ' h');

    const load = Number(loadEl.value) / 100;
    const tagShare = Number(tagEl.value) / 100;
    const hrs = Number(hrsEl.value);
    const cfg = ARCH_CONFIG[curArch];

    const sleepEff = Math.min(1, hrs / 8.0);
    const swsFactor = sleepEff * (cfg.sws > 0 ? cfg.sws / 0.78 : (hrs > 0 ? 0.8 : 0));
    const remFactor = sleepEff * Math.min(1.25, (cfg.rem > 0 ? cfg.rem / 0.22 : (hrs > 0 ? 0.15 : 0)));

    // 18 illustrative synaptic traces: 6 Prior LTM (old), remaining 12 split into Tagged Salient vs Weak Noise
    const nTagged = Math.max(1, Math.min(10, Math.round(12 * tagShare)));
    const nNoise = 12 - nTagged;
    const traces = [];
    for (let i = 0; i < 6; i++) {
      const pre = 0.68 + 0.04 * (i % 3);
      // Without replay, high waking load causes catastrophic interference on old weights
      const interference = load * 0.34 * (1 - 0.82 * Math.min(1, swsFactor));
      const post = Math.max(0.18, Math.min(0.95, pre - interference + 0.08 * Math.min(1, swsFactor)));
      traces.push({ kind: 'old', lbl: 'Old ' + (i + 1), pre, post });
    }
    for (let i = 0; i < nTagged; i++) {
      const pre = 0.42 + 0.28 * load + 0.04 * (i % 3);
      const boost = 0.32 * Math.min(1, swsFactor) + 0.14 * Math.min(1, remFactor);
      const decay = 0.24 * (1 - sleepEff);
      const post = Math.max(0.16, Math.min(0.98, pre + boost - decay));
      traces.push({ kind: 'tag', lbl: 'Tag ' + (i + 1), pre, post });
    }
    for (let i = 0; i < nNoise; i++) {
      const pre = 0.28 + 0.34 * load + 0.05 * (i % 3);
      // SHY downscaling trims untagged background noise by ~18-48% relative to saturation
      const prune = pre * (0.14 + 0.44 * Math.min(1, swsFactor));
      const post = Math.max(0.06, Math.min(0.92, pre - prune));
      traces.push({ kind: 'noise', lbl: 'Noise ' + (i + 1), pre, post });
    }

    const svg = $('simSvg');
    const W = 1000, H = 330, L = 64, R = 24, T = 42, B = 52;
    const colW = (W - L - R) / traces.length;
    const yOf = v => T + (1 - v) * (H - T - B);

    let s = '';
    // Saturation warning zone
    s += '<rect x="' + L + '" y="' + T + '" width="' + (W - L - R) + '" height="' + ((yOf(0.82) - T).toFixed(1)) + '" fill="var(--crisis)" opacity="0.08"/>' +
      '<text x="' + (W - R - 6) + '" y="' + (T + 14) + '" text-anchor="end" fill="var(--crisis-ink)" font-size="11" font-weight="700">Synaptic saturation zone (high ATP cost)</text>';
    [0, 0.25, 0.5, 0.75, 1].forEach(v => {
      const y = yOf(v);
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)"/>' +
        '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="var(--ink-3)" font-size="11" class="tnum">' + Math.round(v * 100) + '%</text>';
    });
    const COLORS = { old: 'var(--c-store)', tag: 'var(--c-ram)', noise: 'var(--ink-3)' };
    traces.forEach((tr, i) => {
      const x = L + i * colW + colW * 0.14;
      const bw = colW * 0.34;
      const yPre = yOf(tr.pre), yPost = yOf(tr.post), base = yOf(0);
      const col = COLORS[tr.kind];
      s += '<rect x="' + x.toFixed(1) + '" y="' + yPre.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (base - yPre).toFixed(1) + '" rx="2" fill="' + col + '" opacity="0.28" stroke="' + col + '" stroke-width="1"/>' +
        '<rect x="' + (x + bw + 2).toFixed(1) + '" y="' + yPost.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (base - yPost).toFixed(1) + '" rx="2" fill="' + col + '"/>' +
        '<text x="' + (x + bw).toFixed(1) + '" y="' + (H - B + 16) + '" text-anchor="middle" fill="var(--ink-3)" font-size="10.5" class="tnum">' + esc(tr.lbl) + '</text>';
    });
    // Legend at top left
    s += '<g font-size="12" font-weight="600" fill="var(--ink)">' +
      '<rect x="' + L + '" y="12" width="12" height="10" rx="2" fill="var(--c-store)"/><text x="' + (L + 17) + '" y="21">Prior LTM</text>' +
      '<rect x="' + (L + 95) + '" y="12" width="12" height="10" rx="2" fill="var(--c-ram)"/><text x="' + (L + 112) + '" y="21">Tagged salient (SWR + dopamine)</text>' +
      '<rect x="' + (L + 332) + '" y="12" width="12" height="10" rx="2" fill="var(--ink-3)"/><text x="' + (L + 349) + '" y="21">Untagged noise</text>' +
      '<text x="' + (W - R) + '" y="21" text-anchor="end" fill="var(--ink-3)" font-size="11.5">Left pale bar = bedtime · Right solid bar = morning after sleep</text></g>' +
      '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="var(--ink-3)" stroke-width="1.2"/>' +
      '<text x="' + L + '" y="' + (H - 10) + '" fill="var(--ink-2)" font-size="11.5">18 sample synaptic ensembles across prior knowledge, salient daytime tags, and incidental waking noise</text>';
    svg.innerHTML = s;

    const avg = arr => arr.reduce((a, b) => a + b, 0) / Math.max(1, arr.length);
    const tagPost = avg(traces.filter(t => t.kind === 'tag').map(t => t.post));
    const noisePre = avg(traces.filter(t => t.kind === 'noise').map(t => t.pre));
    const noisePost = avg(traces.filter(t => t.kind === 'noise').map(t => t.post));
    const oldPost = avg(traces.filter(t => t.kind === 'old').map(t => t.post));
    const oldPre = avg(traces.filter(t => t.kind === 'old').map(t => t.pre));
    const snrPre = avg(traces.filter(t => t.kind === 'tag').map(t => t.pre)) / Math.max(0.05, noisePre);
    const snrPost = tagPost / Math.max(0.05, noisePost);
    const snrGain = snrPost / Math.max(0.05, snrPre);
    const prunePct = Math.round((1 - noisePost / Math.max(0.05, noisePre)) * 100);
    const consPct = Math.round(tagPost * 100);
    const oldKeepPct = Math.round((oldPost / Math.max(0.05, oldPre)) * 100);
    const glymphPct = curArch === 'ai' ? 'N/A (silicon)' : Math.round(cfg.glymph * sleepEff * 100) + '%';

    $('simMetrics').innerHTML = [
      ['Signal-to-noise gain', snrGain.toFixed(2) + '×', 'Tagged vs. noise ratio after sleep'],
      ['Tagged LTM consolidated', consPct + '%', 'Engram transfer & maturation'],
      ['Weak noise pruned (SHY)', prunePct + '%', 'Downscaled to save metabolic ATP'],
      ['Prior LTM preserved', oldKeepPct + '%', 'Catastrophic-forgetting defense'],
      ['Glymphatic clearance', glymphPct, 'Interstitial metabolite washout']
    ].map(m => '<div class="sm-metric"><span>' + esc(m[0]) + '</span><b>' + esc(m[1]) + '</b><small>' + esc(m[2]) + '</small></div>').join('');

    $('simExplain').innerHTML = '<b>' + esc(cfg.label) + ':</b> ' + esc(cfg.note);
  }

  $('simPresets').querySelectorAll('[data-arch]').forEach(btn => btn.addEventListener('click', () => {
    curArch = btn.dataset.arch;
    const cfg = ARCH_CONFIG[curArch];
    hrsEl.value = String(cfg.hrs);
    $('simPresets').querySelectorAll('[data-arch]').forEach(b => {
      const on = b === btn;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('ghost', !on);
    });
    updateSimulator();
  }));
  [loadEl, tagEl, hrsEl].forEach(el => el.addEventListener('input', updateSimulator));

  /* ---------- 04. Six Paradoxes ---------- */
  const PARADOXES = [
    {
      c: 'var(--s-chem)', title: '1. Brainless jellyfish still get sleepy',
      stat: 'Cassiopea · 0 brains · 32% pulse drop · 600 Ma',
      txt: 'Upside-down jellyfish and Hydra have only diffuse nerve nets yet show elevated arousal thresholds and homeostatic sleep rebound—proving sleep began for cellular maintenance before centralized brains even existed (Nath et al. 2017; Kanaya et al. 2020).'
    },
    {
      c: 'var(--c-ram)', title: '2. Patient H.M. kept short-term memory while losing long-term writes',
      stat: 'Intact ~30 s working memory · 0 new declarative LTM',
      txt: 'After bilateral hippocampal removal in 1953, Henry Molaison could still repeat digits held in short-term working memory—and even learn mirror-drawing motor skills—yet forgot conversations minutes later, proving STM and LTM consolidation run on distinct circuits (Scoville & Milner 1957).'
    },
    {
      c: 'var(--c-wire)', title: '3. Octopuses reinvented REM-like active sleep 500 Myr away',
      stat: '~40–60 s camouflage bursts every 30–60 min',
      txt: 'Separated from vertebrates since the Ediacaran, octopuses alternate pale quiet sleep (with vertical-lobe spindle-like bursts) and wake-like active sleep where skin camouflage flashes dynamically (Medeiros et al. 2021; Pophale et al. 2023).'
    },
    {
      c: 'var(--c-cpu)', title: '4. Platypuses lead REM (8 h/day) while dolphins drop it (~0%)',
      stat: 'Platypus 57% REM vs. Bottlenose dolphin ~0.5% REM',
      txt: 'Egg-laying platypuses log a mammal-record 8 hours of brainstem-heavy REM daily, whereas dolphins sleep one hemisphere at a time (~8 h USWS) to keep breathing and swimming—showing SWS is non-negotiable while bilateral REM yields to ocean physics (Siegel et al. 1999; Mukhametov et al. 1977).'
    },
    {
      c: 'var(--c-prog)', title: '5. Frigatebirds soar 10 days on 42 minutes of daily sleep',
      stat: '0.7 h/day aloft → 12.8 h/day recovery ashore',
      txt: 'EEG loggers on wild great frigatebirds over 3,000-km ocean loops proved they take unihemispheric slow-wave micro-naps while circling thermals, then pay back deep recovery sleep the moment they touch land (Rattenborg et al. 2016).'
    },
    {
      c: 'var(--s-silicon)', title: '6. Frontier AI has giant short-term context—but still misses biological sleep',
      stat: 'Million-token KV-cache vs. frozen offline weights',
      txt: '2026 LLMs hold massive exact short-term context caches yet cannot effortlessly consolidate one afternoon’s lessons into permanent neural weights without risking catastrophic forgetting—unless given sleep-like interleaved replay (Golden et al. 2022).'
    }
  ];
  $('smParadoxes').innerHTML = PARADOXES.map(p =>
    '<article class="paradox-card" style="--pc:' + p.c + '">' +
    '<h3>' + esc(p.title) + '</h3>' +
    '<div class="paradox-stat">' + esc(p.stat) + '</div>' +
    '<p>' + esc(p.txt) + '</p></article>'
  ).join('');

  /* ---------- 05. Sortable Sourced Tables (modern-web-guidance: sortable-table) ---------- */
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
  function reorderRows(container, orderedNodes) {
    const move = container.moveBefore
      ? node => container.moveBefore(node, null)
      : node => container.appendChild(node);
    for (const node of orderedNodes) move(node);
  }

  function initSortableTable(cfg) {
    const table = $(cfg.tableId);
    const tbody = $(cfg.tbodyId);
    const status = $(cfg.statusId);
    const search = $(cfg.searchId);
    const sel = $(cfg.selectId);
    const rowsData = cfg.data;

    [...new Set(rowsData.map(r => r.stage))].forEach(st => {
      const opt = document.createElement('option');
      opt.value = st;
      opt.textContent = st;
      sel.appendChild(opt);
    });

    tbody.innerHTML = rowsData.map((r, i) => cfg.rowHtml(r, i)).join('');

    function sortBy(button) {
      const th = button.closest('th');
      if (!th) return;
      const direction = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      for (const header of table.tHead.rows[0].cells) header.removeAttribute('aria-sort');
      th.setAttribute('aria-sort', direction);

      const colIdx = th.cellIndex;
      const type = th.dataset.type || 'text';
      const factor = direction === 'ascending' ? 1 : -1;
      const rows = [...tbody.rows];
      const keyed = rows.map(row => {
        const cell = row.cells[colIdx];
        const raw = cell.dataset.value != null ? cell.dataset.value : cell.textContent.trim();
        return { row, val: type === 'number' ? Number(raw) : raw };
      });
      keyed.sort((a, b) => factor * (type === 'number' ? (a.val - b.val) : collator.compare(a.val, b.val)));
      const ordered = keyed.map(k => k.row);

      const update = () => reorderRows(tbody, ordered);
      if (table.startViewTransition) table.startViewTransition(update);
      else if (document.startViewTransition) document.startViewTransition(update);
      else update();

      const visibleCount = ordered.filter(r => !r.hidden).length;
      status.textContent = 'Sorted by ' + button.textContent.trim() + ', ' + direction + ', ' + visibleCount + ' milestones shown';
    }

    table.addEventListener('command', ev => {
      if (ev.command === '--sort') sortBy(ev.source);
    });
    if (!('commandForElement' in HTMLButtonElement.prototype)) {
      for (const button of table.tHead.querySelectorAll('button[command="--sort"]')) {
        button.addEventListener('click', () => sortBy(button));
      }
    }

    function applyFilter() {
      const q = (search.value || '').trim().toLowerCase();
      const stg = sel.value;
      let shown = 0;
      for (const tr of tbody.rows) {
        const idx = Number(tr.dataset.idx);
        const r = rowsData[idx];
        const okStage = stg === 'all' || r.stage === stg;
        const okSearch = !q || cfg.haystack(r).toLowerCase().includes(q);
        tr.hidden = !(okStage && okSearch);
        if (okStage && okSearch) shown++;
      }
      status.textContent = shown + ' of ' + tbody.rows.length + ' milestones shown';
    }
    search.addEventListener('input', applyFilter);
    sel.addEventListener('change', applyFilter);
    tbody.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-open-row]');
      if (btn) openDetailModal(cfg.kind, rowsData[Number(btn.dataset.openRow)]);
    });
  }

  initSortableTable({
    kind: 'memory',
    tableId: 'memSortTable', tbodyId: 'memTbody', statusId: 'memSortStatus',
    searchId: 'memSearch', selectId: 'memGroupSel', data: MEM,
    haystack: r => [r.pt, r.name, r.sys, r.tier, r.stmm, r.ltmm, r.src, r.px].join(' '),
    rowHtml: (r, i) => '<tr data-idx="' + i + '">' +
      '<th scope="row"><button type="button" class="link-btn" data-open-row="' + i + '" style="text-align:left;font-weight:700;background:none;border:0;padding:0;color:var(--ink);cursor:pointer;text-decoration:underline;text-decoration-color:var(--line-2)">' + esc(r.pt) + '</button><div style="font-weight:400;font-size:12px;color:var(--ink-3);margin-top:2px">' + esc(r.sys) + '</div></th>' +
      '<td class="num" data-value="' + r.t + '">' + esc(fmtAge(r.t)) + '</td>' +
      '<td>' + esc(r.tier) + '</td>' +
      '<td class="num" data-value="' + r.stm + '">' + esc(fmtDur(r.stm)) + '</td>' +
      '<td class="num" data-value="' + r.ltm + '">' + esc(fmtDur(r.ltm)) + '</td>' +
      '<td>' + esc(r.stmm) + '</td>' +
      '<td>' + esc(r.ltmm) + '</td></tr>'
  });

  initSortableTable({
    kind: 'sleep',
    tableId: 'slpSortTable', tbodyId: 'slpTbody', statusId: 'slpSortStatus',
    searchId: 'slpSearch', selectId: 'slpGroupSel', data: SLP,
    haystack: r => [r.pt, r.name, r.sys, r.arch, r.sort, r.sig, r.src, r.px].join(' '),
    rowHtml: (r, i) => '<tr data-idx="' + i + '">' +
      '<th scope="row"><button type="button" class="link-btn" data-open-row="' + i + '" style="text-align:left;font-weight:700;background:none;border:0;padding:0;color:var(--ink);cursor:pointer;text-decoration:underline;text-decoration-color:var(--line-2)">' + esc(r.pt) + '</button><div style="font-weight:400;font-size:12px;color:var(--ink-3);margin-top:2px">' + esc(r.sys) + '</div></th>' +
      '<td class="num" data-value="' + r.t + '">' + esc(fmtAge(r.t)) + '</td>' +
      '<td>' + esc(r.arch) + '</td>' +
      '<td class="num" data-value="' + r.hrs + '">' + (r.hrs > 0 ? esc(r.hrs) + ' h' : '0 h') + '</td>' +
      '<td class="num" data-value="' + r.rem + '">' + esc(r.rem) + '%</td>' +
      '<td>' + esc(r.sort) + '</td>' +
      '<td>' + esc(r.sig) + '</td></tr>'
  });

  /* ---------- Detail Modal (<dialog closedby="any">) ---------- */
  const modal = $('smModal');
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    modal.addEventListener('pointerdown', e => { pressedOutside = outside(e, modal); });
    modal.addEventListener('pointerup', e => { if (pressedOutside && outside(e, modal)) modal.close(); });
  }
  modal.addEventListener('close', () => { modal.returnValue = ''; });

  function openDetailModal(kind, r) {
    if (!r) return;
    const inv = X.INVK[r.inv];
    const specs = kind === 'memory'
      ? [
          ['Memory tier', r.tier],
          ['Short-term span', fmtDur(r.stm)],
          ['Long-term persistence', fmtDur(r.ltm)],
          ['Short-term mechanism', r.stmm],
          ['Long-term conversion', r.ltmm],
          ['Evidence type', r.ev]
        ]
      : [
          ['Sleep architecture', r.arch],
          ['Daily duration', r.hrs + ' h / 24 h'],
          ['REM / active share', r.rem + '%'],
          ['Memory-sorting function', r.sort],
          ['Neural signature', r.sig],
          ['Evidence type', r.ev]
        ];
    modal.innerHTML =
      '<div class="org-modal-inner">' +
      '<div style="display:flex;justify-content:space-between;align-items:start;gap:12px">' +
      '<div><span class="eyebrow">' + esc(r.stage) + ' · ' + esc(fmtAge(r.t)) + '</span>' +
      '<h1 id="smModalTitle" style="font-size:1.42rem;margin:4px 0 0">' + esc(r.pt) + '</h1>' +
      '<p style="margin:4px 0 0;font-size:14px;color:var(--ink-3)"><b>' + esc(r.sys) + '</b> · ' + esc(r.name) + '</p></div>' +
      '<form method="dialog"><button value="close" class="btn sm ghost" autofocus aria-label="Close milestone details">Close ✕</button></form></div>' +
      '<p style="font-size:15.5px;line-height:1.5;margin:0">' + esc(r.px) + '</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px">' +
      specs.map(sp => '<div style="padding:9px 11px;border-radius:var(--r-md);background:var(--surface-2);font-size:13px">' +
        '<div style="font-weight:700;color:var(--ink-3);font-size:11px;text-transform:uppercase">' + esc(sp[0]) + '</div>' +
        '<div style="font-weight:600;color:var(--ink);margin-top:3px">' + esc(sp[1]) + '</div></div>').join('') +
      '</div>' +
      '<p style="font-size:13px;color:var(--ink-2);margin:0"><b>Sources:</b> ' + esc(r.src) + (r.dn ? '<br><b>Note:</b> ' + esc(r.dn) : '') + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<a class="btn sm" href="journey.html#' + esc(r.ep) + '">Visit stop on the Journey →</a>' +
      (inv ? '<a class="btn sm ghost" href="tree.html#' + esc(r.inv) + '">' + esc(inv.label) + ' in the Tree →</a>' : '') +
      '<a class="btn sm ghost" href="data.html#' + kind + '">Open in Data Lab →</a></div></div>';
    if (modal.showModal) modal.showModal();
    else modal.setAttribute('open', '');
  }

  /* ---------- Init ---------- */
  renderMemFilters();
  drawMemScatter();
  renderSlpFilters();
  drawSlpScatter();
  updateSimulator();
  if (X.timeKeys) X.timeKeys();
})();
