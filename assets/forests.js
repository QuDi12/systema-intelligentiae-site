/* Interactive 10-Dimension Tree & Forest Computing Explorer (forests.html) */
(function () {
  'use strict';
  const X = window.SIX;
  X.chrome('forests');
  const $ = id => document.getElementById(id);
  const esc = X.esc;

  // Hydrate full 44-column ledger rows from window.SI_LEDGERS.trees10d
  const LED = (window.SI_LEDGERS && window.SI_LEDGERS.trees10d) || { columns: [], rows: [] };
  const COLS = LED.columns;
  const ROWS = LED.rows.map(arr => {
    const obj = {};
    COLS.forEach((c, i) => { obj[c] = arr[i]; });
    obj._t = Number(obj.time_mya || 0);
    obj._h = Number(obj.max_height_m || 0);
    obj._mw = Number(obj.metabolic_power_w || 0);
    obj._sw = Number(obj.solar_hydraulic_lift_w || 0);
    obj._stom = obj.stomata_per_unit === '' ? null : Number(obj.stomata_per_unit);
    obj._roots = obj.root_apices_per_unit === '' ? null : Number(obj.root_apices_per_unit);
    obj._spd = Number(obj.signal_speed_m_s || 0);
    obj._cells = Number(obj.living_signalling_cells || 0);
    obj._ops = Number(obj.bioelectric_events_sec || 0);
    obj._stm = Number(obj.stm_window_s || 0);
    obj._bp = obj.genome_bp === '' ? null : Number(obj.genome_bp);
    obj._genes = obj.protein_genes === '' ? null : Number(obj.protein_genes);
    obj._ltm = Number(obj.epigenetic_or_hormone_ltm_s || 0);
    obj._life = Number(obj.max_lifespan_yr || 0);
    obj._ring = Number(obj.wood_ring_archive_yr || 0);
    obj._stems = Number(obj.connected_stems_or_hosts || 1);
    obj._span = Number(obj.network_span_m || 0);
    obj._dorm = Number(obj.seed_or_propagule_dormancy_yr || 0);
    obj._comp = Number(obj.composite_10d_index || 0);
    obj._scores = [
      Number(obj.d1_power_lift_score || 0),
      Number(obj.d2_sensory_gates_score || 0),
      Number(obj.d3_wiring_speed_score || 0),
      Number(obj.d4_bioelectric_compute_score || 0),
      Number(obj.d5_working_ram_score || 0),
      Number(obj.d6_control_program_score || 0),
      Number(obj.d7_genomic_epigenetic_score || 0),
      Number(obj.d8_ring_archive_score || 0),
      Number(obj.d9_network_scale_score || 0),
      Number(obj.d10_constructor_dormancy_score || 0)
    ];
    return obj;
  });
  const BY_SLUG = {};
  ROWS.forEach(r => { BY_SLUG[r.slug] = r; });

  // Hydrate 68-moment planetary woody biosphere rows
  const BIO_LED = (window.SI_LEDGERS && window.SI_LEDGERS.treesbiosphere) || { columns: [], rows: [] };
  const BIO_ROWS = BIO_LED.rows.map(arr => {
    const o = {};
    BIO_LED.columns.forEach((c, i) => { o[c] = arr[i]; });
    o._t = Number(o.time_mya || 0);
    o._bio = Number(o.total_biomass_gt_c || 0);
    o._wood = Number(o.phytomass_structural_gt_c || 0);
    o._share = Number(o.woody_share_of_biosphere_pct || 0);
    o._cbel = Number(o.c_bioelectric_ops_sec || 0);
    o._co2 = Number(o.atm_co2_ppm || 0);
    o._o2 = Number(o.atm_o2_pct || 0);
    return o;
  });

  const GROUP_COLORS = {
    '1. Photosynthetic & Hydraulic Precursors': '#169674',
    '2. Origin of Wood, Cambium & Deep-Time Forests': '#d97706',
    '3. Gymnosperm Longevity, Conifer Genomes & Epigenetic Memory': '#2563eb',
    '4. Angiosperm High-Flux Canopy, Electrical Waves & Symbioses': '#0d9488',
    '5. Millennial Archives, Clonal Super-Colonies & Planetary Forest Census': '#7c3aed'
  };

  function fmtAge(mya) {
    if (!(mya > 0)) return 'Today (2026)';
    if (Math.abs(mya - 0.001252) < 1e-5) return '774 CE (1,252 yr ago)';
    if (Math.abs(mya - 0.0143) < 1e-4) return '14,300 yr ago (12,350 BCE)';
    return X.fmtShort(mya) + (mya >= 0.01 ? ' ago' : '');
  }
  function fmtSpan(s) {
    if (!(s > 0)) return '0 s';
    if (s >= 3.1536e7) return X.plain(s / 3.1536e7) + ' yr';
    if (s >= 86400) return X.plain(s / 86400) + ' days';
    if (s >= 3600) return X.plain(s / 3600) + ' hr';
    if (s >= 60) return X.plain(s / 60) + ' min';
    return X.plain(s) + ' s';
  }
  function fmtDist(m) {
    if (m >= 1e6) return X.plain(m / 1000) + ' km';
    if (m >= 1000) return X.plain(m / 1000) + ' km';
    if (m >= 1) return X.plain(m) + ' m';
    if (m >= 0.01) return X.plain(m * 100) + ' cm';
    return Math.round(m * 1e6) + ' µm';
  }
  function fmtBp(bp) {
    if (bp == null) return 'Fossil (unmeasured)';
    if (bp >= 1e9) return (bp / 1e9).toFixed(2).replace(/\.?0+$/, '') + ' Gbp';
    if (bp >= 1e6) return Math.round(bp / 1e6) + ' Mbp';
    return X.sci(bp) + ' bp';
  }

  const DIMS = [
    {
      key: 'd1', idx: 0, short: 'Power & solar lift', color: 'var(--c-power)', span: '2×10⁻¹⁷ W → 450 W ATP + 3 kW solar → 300 TW',
      title: 'Metabolic ATP budget vs. free solar transpiration lift',
      desc: 'Dead lignified wood costs 0 W to maintain while solar leaf evaporation lifts tons of water up 100-m trunks (~7× larger than living dark respiration).',
      val: r => Math.max(1e-17, r._mw + r._sw), lo: 1e-17, hi: 5e14,
      fmt: r => X.watts(r._mw) + ' living + ' + X.watts(r._sw) + ' free solar lift'
    },
    {
      key: 'd2', idx: 1, short: 'Stomata & root tips', color: 'var(--c-io)', span: '20 pores → 2×10¹⁰ sequoia → 3×10²¹ global',
      title: 'Distributed stomatal guard-cell & root-apex sensor arrays',
      desc: 'Instead of two eyes, a mature tree distributes billions of K⁺-pumping stomatal mouths and millions of gravity-sensing root tips across its crown and soil.',
      val: r => Math.max(1, (r._stom || 0) + (r._roots || 0)), lo: 1, hi: 5e21,
      fmt: r => (r._stom != null ? X.sci(r._stom) + ' stomata' : 'Pre-stomatal') + (r._roots != null ? ' · ' + X.sci(r._roots) + ' root tips' : '')
    },
    {
      key: 'd3', idx: 2, short: 'Phloem & VOC speed', color: 'var(--c-wire)', span: '0.1 mm/s turgor → 4–8 mm/s AP → 0.5 m/s VOC',
      title: 'Vascular electrical/calcium wave & airborne volatile velocity',
      desc: 'Glutamate-gated Ca²⁺ and phloem action potentials travel 1–8 mm/s internally, while green-leaf volatiles jump across unlinked branches at ~0.5 m/s.',
      val: r => Math.max(5e-5, Math.min(2.0, r._spd || 5e-5)), lo: 5e-5, hi: 2.0,
      fmt: r => (r._spd >= 1e4 ? X.sci(r._spd) + ' m/s (optical telemetry)' : (r._spd > 0 ? X.plain(r._spd) + ' m/s' : 'Intracellular toggle'))
    },
    {
      key: 'd4', idx: 3, short: 'Bioelectric events/s', color: 'var(--c-cpu)', span: '10⁻²/s → 2×10⁸/s sequoia → 10²¹/s Earth',
      title: 'Slow non-neural bioelectric & turgor signalling throughput',
      desc: 'Substrate-separated slow ion/turgor/Ca²⁺ state transitions across living tree cells—reaching 3×10²⁰ to 3×10²¹ events/s across Earth’s 3.04 trillion trees.',
      val: r => Math.max(0.005, r._ops), lo: 0.005, hi: 3e21,
      fmt: r => X.sci(r._ops) + ' slow plant events/s (' + X.sci(r._cells) + ' cells)'
    },
    {
      key: 'd5', idx: 4, short: 'Turgor & Ca²⁺ RAM', color: 'var(--c-ram)', span: '10 s Chara → 210 s poplar → 6 hr masting',
      title: 'Short-term cytosolic calcium, turgor & circadian buffers',
      desc: 'Guard-cell K⁺/ABA feedback loops (~30 min), poplar phloem depolarization recovery (3–4 min), and circadian starch-division registers.',
      val: r => Math.max(0.1, r._stm), lo: 0.1, hi: 3e4,
      fmt: r => fmtSpan(r._stm) + ' active ionic/turgor window'
    },
    {
      key: 'd6', idx: 5, short: 'Control programs', color: 'var(--c-prog)', span: 'Shade toggle → reaction wood, masting & ant hire',
      title: 'Morphogenetic, hydraulic & ecological control repertoire',
      desc: 'Proprioceptive reaction-wood posture correction, 2-year ΔT mast-seeding oscillators, epicormic wildfire reboot, and -60 °C cytoplasmic vitrification.',
      val: r => Math.pow(10, r._scores[5]), lo: 1, hi: 1e10, scorePlot: true,
      fmt: r => r._scores[5].toFixed(1) + '/10 · ' + r.control_program_motif.slice(0, 52)
    },
    {
      key: 'd7', idx: 6, short: 'Genome & epigenetics', color: 'var(--c-store)', span: '3.6 Mbp → 22 Gbp pine & 14-yr spruce methylation',
      title: 'Nuclear genome scale, somatic shielding & epigenetic memory',
      desc: 'Conifers pack 22 billion DNA letters and retain 14-year embryonic temperature methylation imprints, while 234-year oaks shield stem cells from mutation.',
      val: r => Math.pow(10, r._scores[6]), lo: 1, hi: 1e10, scorePlot: true,
      fmt: r => fmtBp(r._bp) + ' · ' + fmtSpan(r._ltm) + ' epigenetic/hormone span'
    },
    {
      key: 'd8', idx: 7, short: 'Tree-ring archive', color: 'var(--c-backup)', span: '0 yr → 150 yr Devonian → 14,300 yr solar-storm rings',
      title: 'Unpowered dendrochronological wood-ring physical archive',
      desc: 'Dead lignified cellulose and resin rings record annual drought, frost, volcanoes, 774 CE and 14,300-yr-BP cosmic-ray storms at 0 W.',
      val: r => Math.max(0.05, r._ring > 0 ? r._ring : r._life * 0.1), lo: 0.05, hi: 16000,
      fmt: r => (r._ring > 0 ? r._ring.toLocaleString('en-US') + ' yr ring archive' : 'No secondary rings') + ' (lifespan ' + X.plain(r._life) + ' yr)'
    },
    {
      key: 'd9', idx: 8, short: 'Root & fungal net', color: 'var(--c-net)', span: '1 cell → 47,000 Pando trunks → 3.04×10¹² trees',
      title: 'Clonal root-graft, mycorrhizal & holobiont network scale',
      desc: 'From 407-Ma arbuscular mineral markets and 3,600-pillar banyans to 50,000-ant acacias, 47,000-stem Pando, and continental transpiration coupling.',
      val: r => Math.max(1, r._stems), lo: 1, hi: 5e12,
      fmt: r => X.sci(r._stems) + ' stems/partners across ' + fmtDist(r._span)
    },
    {
      key: 'd10', idx: 9, short: 'Seed dormancy', color: 'var(--c-make)', span: '18 days → 20-yr fire cones → 2,000-yr Judean palm',
      title: 'Propagule dormancy & zero-watt embryonic reboot horizon',
      desc: 'Armored seeds run opposing ABA/GA hydrothermal integrators—reaching 2,000 years of verified dry survival in Masada Judean date palms.',
      val: r => Math.max(0.02, r._dorm), lo: 0.02, hi: 2500,
      fmt: r => X.plain(r._dorm) + ' yr max seed/propagule dormancy'
    }
  ];
  const DIM_BY_KEY = {};
  DIMS.forEach(d => { DIM_BY_KEY[d.key] = d; });

  /* ---------- KPI Strip ---------- */
  $('forestKpis').innerHTML = [
    ['380 Gt C @ 0 W', 'Zero-watt dead wood', '69.1% of all carbon in life on Earth is dead woody xylem holding up canopies at zero ATP cost.', 'var(--c-power)'],
    ['3.04×10¹² trees', 'Global forest census', '~73,300 tree species today—down ~46% since human farming cleared 203 Gt C of Holocene wood.', 'var(--s-chem)'],
    ['3×10²⁰–3×10²¹/s', 'Slow tree bioelectrics', 'Global non-neural stomatal, root-tip & phloem events/s—kept strictly separate from animal spikes.', 'var(--c-wire)'],
    ['450 W vs. 3 kW', 'Sequoia power trick', 'A 1,200-tonne giant sequoia burns ~450 W in living cells while free solar evaporation lifts water at ~3,000 W.', 'var(--c-io)'],
    ['22 Gbp · 14+ yr', 'Conifer DNA & methylation', 'Pines carry 7× human genome length; Norway spruce remembers seed-formation warmth 14 years later.', 'var(--c-store)'],
    ['4,856 → 14,300 yr', 'Unpowered ring archives', 'Bristlecone pines live nearly 5 millennia while subfossil Alpine pine rings hold 14,300-yr solar storms at 0 W.', 'var(--c-backup)']
  ].map(k =>
    '<article class="org-kpi" style="--kc:' + k[3] + '">' +
    '<div class="k-lbl">' + esc(k[1]) + '</div>' +
    '<div class="k-num">' + esc(k[0]) + '</div>' +
    '<p>' + esc(k[2]) + '</p></article>'
  ).join('');

  /* ---------- 01. 10-Dimension Cards + Deep-Time Chart ---------- */
  let activeDim = 'all';

  function renderDimCards() {
    $('forestDimCards').innerHTML = DIMS.map((d, idx) =>
      '<button type="button" class="dim-card" data-pick-dim="' + d.key + '" aria-pressed="' + (activeDim === d.key) + '" style="--dc:' + d.color + '">' +
      '<div class="dim-card-top"><span class="dim-num">Dimension ' + (idx + 1) + '</span><span class="dim-span">' + esc(d.span) + '</span></div>' +
      '<h3>' + esc(d.title) + '</h3>' +
      '<p>' + esc(d.desc) + '</p></button>'
    ).join('');
  }

  function selectDim(key, focusTab) {
    activeDim = key;
    const tabs = [...$('forestTabs').querySelectorAll('[role="tab"]')];
    tabs.forEach(btn => {
      const on = btn.dataset.dim === key;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      if (on) {
        $('forestTabPanel').setAttribute('aria-labelledby', btn.id);
        try { btn.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' }); } catch (e) { /* fallback */ }
        if (focusTab) btn.focus();
      }
    });
    renderDimCards();
    drawDeepTimeChart();
  }

  $('forestTabs').addEventListener('click', ev => {
    const b = ev.target.closest('[role="tab"]');
    if (b) selectDim(b.dataset.dim, false);
  });
  $('forestTabs').addEventListener('keydown', ev => {
    const tabs = [...$('forestTabs').querySelectorAll('[role="tab"]')];
    const cur = tabs.indexOf(document.activeElement);
    if (cur < 0) return;
    let nx = -1;
    if (ev.key === 'ArrowRight') nx = (cur + 1) % tabs.length;
    else if (ev.key === 'ArrowLeft') nx = (cur - 1 + tabs.length) % tabs.length;
    else if (ev.key === 'Home') nx = 0;
    else if (ev.key === 'End') nx = tabs.length - 1;
    if (nx >= 0) { ev.preventDefault(); selectDim(tabs[nx].dataset.dim, true); }
  });
  $('forestDimCards').addEventListener('click', ev => {
    const c = ev.target.closest('[data-pick-dim]');
    if (c) {
      selectDim(c.dataset.pickDim, false);
      $('forestTabs').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  function xOfMya(mya) {
    const Lm = 76, Rm = 28, W = 1000;
    const hi = Math.log10(3000 + 0.00002), lo = Math.log10(0.00002);
    const v = Math.log10(Math.max(0, mya) + 0.00002);
    return Lm + (hi - v) / (hi - lo) * (W - Lm - Rm);
  }

  function drawDeepTimeChart() {
    const svg = $('forestTimeSvg');
    const W = 1000, H = 390, T = 26, B = 52, Lm = 76, Rm = 28;
    const xTicks = [
      [2900, '2.9 Ga'], [407, '407 Ma'], [320, '320 Ma'], [125, '125 Ma'],
      [50, '50 Ma'], [0.014, '14 ka'], [0.002, '2 ka'], [0, 'Today']
    ];
    let out = '';

    xTicks.forEach(([t, lbl]) => {
      const x = xOfMya(t);
      out += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-dasharray="3 3"/>';
      out += '<text x="' + x.toFixed(1) + '" y="' + (H - 28) + '" text-anchor="middle" font-size="11" fill="var(--ink-3)">' + esc(lbl) + '</text>';
    });

    const calloutSlugs = new Set([
      'cyanobacteria-phytochrome-switch', 'cooksonia-first-tracheids', 'rhynia-stomatal-valves',
      'archaeopteris-first-woody-trees', 'ginkgo-tracheid-cavitation-cambium', 'conifer-giant-genome-epigenetic-spruce',
      'angiosperm-vessel-vein-amplification', 'sequoia-100m-hydraulic-canopy', 'acacia-ant-defense-holobiont',
      'pando-aspen-clonal-root-network', 'bristlecone-5000yr-ring-archive', 'judean-date-palm-2000yr-seed',
      'miyake-774ce-solar-storm-rings', 'global-arboreal-biosphere-2026'
    ]);

    if (activeDim === 'all') {
      $('forestDimIntro').innerHTML =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px">' +
        '<div><h3 style="margin:0;font-size:1.15rem">Composite 10-Dimension Arboreal Computing Score (0–100) across 2.9 Gyr</h3>' +
        '<p style="margin:4px 0 0;font-size:14px;color:var(--ink-2)">Sum of all ten calibrated 0–10 functional scores—showing the 385 Ma Devonian cambium leap, Mesozoic conifer longevity, Cretaceous vessel canopies, and millennial archives.</p></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px">' +
        Object.entries(GROUP_COLORS).map(([g, col]) => '<span style="display:inline-flex;align-items:center;gap:5px"><i style="width:9px;height:9px;border-radius:50%;background:' + col + '"></i>' + esc(g.replace(/^\d+\.\s*/, '').split(',')[0]) + '</span>').join('') +
        '</div></div>';

      for (let g = 0; g <= 5; g++) {
        const val = g * 20;
        const y = (H - B) - (val / 100) * (H - T - B);
        out += '<line x1="' + Lm + '" x2="' + (W - Rm) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)"/>';
        out += '<text x="' + (Lm - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="var(--ink-3)">' + val + '</text>';
      }

      const sortedByAge = ROWS.slice().sort((a, b) => b._t - a._t);
      let best = -1, envPts = [];
      sortedByAge.forEach(r => {
        if (r._comp >= best) {
          best = r._comp;
          envPts.push([xOfMya(r._t), (H - B) - (r._comp / 100) * (H - T - B)]);
        }
      });
      if (envPts.length > 1) {
        out += '<path d="' + envPts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="var(--s-chem)" stroke-width="2.2" stroke-opacity=".55" stroke-dasharray="5 4"/>';
      }

      ROWS.forEach(r => {
        const x = xOfMya(r._t);
        const y = (H - B) - (r._comp / 100) * (H - T - B);
        const col = GROUP_COLORS[r.stage_group] || '#0d9488';
        const shortLbl = r.species_or_system.split(' (')[0].split(' &')[0].split(' /')[0];
        out += '<g class="b-pt" data-slug="' + esc(r.slug) + '" tabindex="0" role="button" aria-label="' + esc(r.species_or_system + ': 10D score ' + r._comp + ' at ' + fmtAge(r._t)) + '" style="cursor:pointer">' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.2" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8"/>' +
          (calloutSlugs.has(r.slug) ? '<text x="' + (x > 820 ? x - 9 : x + 9).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="' + (x > 820 ? 'end' : 'start') + '" font-size="10.6" font-weight="700" fill="var(--ink)">' + esc(shortLbl.slice(0, 24)) + '</text>' : '') +
          '</g>';
      });
    } else {
      const D = DIM_BY_KEY[activeDim];
      $('forestDimIntro').innerHTML =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px">' +
        '<div><h3 style="margin:0;font-size:1.15rem">Dimension ' + (D.idx + 1) + ' · ' + esc(D.title) + '</h3>' +
        '<p style="margin:4px 0 0;font-size:14px;color:var(--ink-2)">' + esc(D.desc) + '</p></div>' +
        '<span class="paradox-stat">Span: ' + esc(D.span) + '</span></div>';

      const loL = Math.log10(D.lo), hiL = Math.log10(D.hi);
      for (let g = 0; g <= 5; g++) {
        const lv = loL + (hiL - loL) * g / 5;
        const y = (H - B) - (g / 5) * (H - T - B);
        out += '<line x1="' + Lm + '" x2="' + (W - Rm) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)"/>';
        const axisTxt = D.scorePlot ? (g * 2) + '/10' : ('10' + X.sup(Math.round(lv)));
        out += '<text x="' + (Lm - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--ink-3)">' + axisTxt + '</text>';
      }

      const valid = ROWS.filter(r => D.val(r) > 0);
      const sorted = valid.slice().sort((a, b) => b._t - a._t);
      let best = -Infinity, env = [];
      sorted.forEach(r => {
        const v = D.val(r);
        if (v >= best) {
          best = v;
          const lv = Math.max(loL, Math.min(hiL, Math.log10(v)));
          env.push([xOfMya(r._t), (H - B) - ((lv - loL) / (hiL - loL)) * (H - T - B)]);
        }
      });
      if (env.length > 1) {
        out += '<path d="' + env.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="' + D.color + '" stroke-width="2.2" stroke-opacity=".6" stroke-dasharray="5 4"/>';
      }

      valid.forEach(r => {
        const v = D.val(r);
        const lv = Math.max(loL, Math.min(hiL, Math.log10(v)));
        const x = xOfMya(r._t);
        const y = (H - B) - ((lv - loL) / (hiL - loL)) * (H - T - B);
        const col = GROUP_COLORS[r.stage_group] || '#0d9488';
        const shortLbl = r.species_or_system.split(' (')[0].split(' &')[0].split(' /')[0];
        out += '<g class="b-pt" data-slug="' + esc(r.slug) + '" tabindex="0" role="button" aria-label="' + esc(r.species_or_system + ': ' + D.fmt(r)) + '" style="cursor:pointer">' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.1" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8"/>' +
          (calloutSlugs.has(r.slug) ? '<text x="' + (x > 820 ? x - 9 : x + 9).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="' + (x > 820 ? 'end' : 'start') + '" font-size="10.5" font-weight="700" fill="var(--ink)">' + esc(shortLbl.slice(0, 22)) + '</text>' : '') +
          '</g>';
      });
    }

    out += '<text x="500" y="' + (H - 7) + '" text-anchor="middle" font-size="11.5" fill="var(--ink-3)">Deep time (logarithmic scale from 2.9 billion years ago to 2026 — click any circle for full 10D profile)</text>';
    svg.innerHTML = out;
  }

  $('forestTimeSvg').addEventListener('pointerover', ev => {
    const g = ev.target.closest('.b-pt');
    if (!g) return;
    const r = BY_SLUG[g.dataset.slug];
    if (!r) return;
    const D = activeDim === 'all' ? null : DIM_BY_KEY[activeDim];
    $('forestChartReadout').innerHTML =
      '<span><b>' + esc(r.species_or_system) + '</b> (' + esc(fmtAge(r._t)) + ') — ' +
      esc(D ? D.fmt(r) : ('Composite 10D score ' + r._comp + ' / 100 · ' + r.plain_title)) + '</span>' +
      '<button type="button" class="btn sm ghost" data-open-stage="' + esc(r.slug) + '">Inspect 10D card →</button>';
  });
  $('forestTimeSvg').addEventListener('click', ev => {
    const g = ev.target.closest('.b-pt');
    if (g && BY_SLUG[g.dataset.slug]) openStageModal(BY_SLUG[g.dataset.slug]);
  });
  $('forestTimeSvg').addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      const g = ev.target.closest('.b-pt');
      if (g && BY_SLUG[g.dataset.slug]) { ev.preventDefault(); openStageModal(BY_SLUG[g.dataset.slug]); }
    }
  });
  $('forestChartReadout').addEventListener('click', ev => {
    const b = ev.target.closest('[data-open-stage]');
    if (b && BY_SLUG[b.dataset.openStage]) openStageModal(BY_SLUG[b.dataset.openStage]);
  });

  /* ---------- 02. 3-Tree 10-Axis Radar Comparator ---------- */
  const CMP_COLORS = ['#0d9488', '#d97706', '#7c3aed'];
  let cmpSlugs = ['sequoia-100m-hydraulic-canopy', 'bristlecone-5000yr-ring-archive', 'pando-aspen-clonal-root-network'];

  function renderPickers() {
    $('forestPickers').innerHTML = [0, 1, 2].map(k =>
      '<div class="org-pick-field" style="--pc:' + CMP_COLORS[k] + '">' +
      '<label for="fpick-' + k + '">Tree / System ' + (k + 1) + '</label>' +
      '<select id="fpick-' + k + '" data-slot="' + k + '">' +
      ROWS.map(r => '<option value="' + esc(r.slug) + '"' + (r.slug === cmpSlugs[k] ? ' selected' : '') + '>' + esc(r.species_or_system.split(' (')[0] + ' — ' + r.milestone.slice(0, 52)) + '</option>').join('') +
      '</select></div>'
    ).join('');
    $('forestPickers').querySelectorAll('select').forEach(sel => {
      sel.addEventListener('change', () => {
        cmpSlugs[Number(sel.dataset.slot)] = sel.value;
        drawRadarAndTable();
      });
    });
  }

  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const parts = btn.dataset.preset.split(',');
      if (parts.length === 3 && parts.every(s => BY_SLUG[s])) {
        cmpSlugs = parts;
        renderPickers();
        drawRadarAndTable();
      }
    });
  });

  function drawRadarAndTable() {
    const picks = cmpSlugs.map(s => BY_SLUG[s] || ROWS[0]);
    const cx = 260, cy = 228, R = 154;
    let svg = '';

    [2, 4, 6, 8, 10].forEach(lvl => {
      const rr = (lvl / 10) * R;
      const pts = DIMS.map((_, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 10;
        return (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1);
      }).join(' ');
      svg += '<polygon points="' + pts + '" fill="none" stroke="var(--line)" stroke-width="' + (lvl === 10 ? 1.5 : 1) + '"/>';
    });

    DIMS.forEach((d, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / 10;
      const x2 = cx + R * Math.cos(a), y2 = cy + R * Math.sin(a);
      const lx = cx + (R + 24) * Math.cos(a), ly = cy + (R + 20) * Math.sin(a);
      const anchor = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="var(--line-2)"/>';
      svg += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11.1" font-weight="700" fill="var(--ink-2)">' + (i + 1) + '·' + esc(d.short) + '</text>';
    });

    picks.forEach((r, idx) => {
      const col = CMP_COLORS[idx];
      const pts = r._scores.map((sc, i) => {
        const rr = (Math.max(0.3, sc) / 10) * R;
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 10;
        return (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1);
      }).join(' ');
      svg += '<polygon points="' + pts + '" fill="' + col + '" fill-opacity="0.16" stroke="' + col + '" stroke-width="2.5"/>';
      r._scores.forEach((sc, i) => {
        const rr = (Math.max(0.3, sc) / 10) * R;
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 10;
        svg += '<circle cx="' + (cx + rr * Math.cos(a)).toFixed(1) + '" cy="' + (cy + rr * Math.sin(a)).toFixed(1) + '" r="3.6" fill="' + col + '"/>';
      });
    });

    picks.forEach((r, idx) => {
      const y = 434;
      const x = 18 + idx * 168;
      svg += '<rect x="' + x + '" y="' + (y - 9) + '" width="12" height="12" rx="3" fill="' + CMP_COLORS[idx] + '"/>' +
        '<text x="' + (x + 17) + '" y="' + y + '" font-size="11.1" font-weight="700" fill="var(--ink)">' + esc(r.species_or_system.split(' (')[0].split(' /')[0].slice(0, 20)) + '</text>';
    });
    $('forestRadarSvg').innerHTML = svg;

    $('forestCmpHead').innerHTML = '<tr><th scope="col">Dimension</th>' +
      picks.map((r, idx) => '<th scope="col" style="border-bottom:3px solid ' + CMP_COLORS[idx] + '">' + esc(r.species_or_system.split(' (')[0].split(' /')[0]) + '</th>').join('') +
      '</tr>';
    $('forestCmpBody').innerHTML =
      '<tr><th scope="row">Composite 10D</th>' + picks.map(r => '<td><b>' + r._comp + ' / 100</b></td>').join('') + '</tr>' +
      '<tr><th scope="row">Max height</th>' + picks.map(r => '<td>' + esc(fmtDist(r._h)) + '</td>').join('') + '</tr>' +
      DIMS.map((d, i) =>
        '<tr><th scope="row">' + (i + 1) + ' · ' + esc(d.short) + '</th>' +
        picks.map(r => '<td>' + esc(d.fmt(r)) + '</td>').join('') + '</tr>'
      ).join('');
  }

  /* ---------- 03. Zero-Watt Hydraulic, Cavitation Ceiling & Signal Lab ---------- */
  const TREE_SIM_SAMPLES = [
    { id: 'rhynia', name: 'Rhynia (0.2 m, 407 Ma)', h: 0.2, drought: 0.10, chan: 'phloem', note: 'Early vascular stem: negligible gravity tension, ~33 s signal transit' },
    { id: 'acacia', name: 'Bullhorn acacia + ants (10 m)', h: 10.0, drought: 0.45, chan: 'ant', note: 'Hires 50,000 stinging ants: 10-m alarm traversal in ~33 s vs. 28 min phloem!' },
    { id: 'bristlecone', name: 'Bristlecone pine (12 m, 4,855 yr)', h: 12.0, drought: 1.10, chan: 'phloem', note: 'Subalpine dolomite drought specialist (~25 W living skin; 5,000-yr strip bark)' },
    { id: 'pando', name: 'Pando aspen stem (24 m)', h: 24.0, drought: 0.40, chan: 'myco', note: 'Single stem 24 m, connected across 47,000 stems on 43.6-ha shared rootstock' },
    { id: 'mangrove', name: 'Seawater mangrove (25 m)', h: 25.0, drought: 1.85, chan: 'phloem', note: 'Pulls fresh water out of salty seawater at ~−2.5 to −4 MPa osmotic tension' },
    { id: 'archaeopteris', name: 'Archaeopteris (30 m, 385 Ma)', h: 30.0, drought: 0.25, chan: 'phloem', note: 'First true Devonian woody forest canopy (~40 W living + ~300 W solar lift)' },
    { id: 'poplar', name: 'Black cottonwood poplar (35 m)', h: 35.0, drought: 0.25, chan: 'voc', note: 'Airborne VOC shortcut crosses 35-m crown in ~70 s vs. ~97 min via phloem!' },
    { id: 'oak', name: 'English oak (42 m)', h: 42.0, drought: 0.35, chan: 'phloem', note: 'Wide earlywood vessels + mast-seeding weather oscillator' },
    { id: 'pine', name: 'Loblolly pine (50 m)', h: 50.0, drought: 0.40, chan: 'phloem', note: 'Torus-margo tracheid check-valves isolate air embolisms automatically' },
    { id: 'eucalyptus', name: 'Mountain ash Eucalyptus (90 m)', h: 90.0, drought: 0.30, chan: 'phloem', note: 'Tallest flowering tree (~100.5 m record); bark-shielded epicormic fire reboot' },
    { id: 'sequoia', name: 'Giant sequoia (95 m, 1,200 t)', h: 95.0, drought: 0.30, chan: 'phloem', note: '450 W dark respiration vs. ~3,000 W free solar water lift across 20B stomata!' },
    { id: 'hyperion', name: 'Hyperion coast redwood (115.9 m)', h: 115.9, drought: 0.20, chan: 'phloem', note: 'Tallest living tree on Earth—coastal fog drip keeps crown just inside −2.0 MPa wall!' }
  ];

  const CHAN_SPECS = {
    phloem: { speed: 0.006, label: 'Phloem electrical / GLR Ca²⁺ wave (6 mm/s)' },
    voc: { speed: 0.50, label: 'Airborne green-leaf volatile plume (0.5 m/s)' },
    ant: { speed: 0.30, label: 'Symbiotic Pseudomyrmex ant alarm run (0.30 m/s)' },
    myco: { speed: 0.0005, label: 'Root-graft / mycorrhizal gradient (0.5 mm/s)' },
    auxin: { speed: 0.00001, label: 'Polar PIN auxin cell-to-cell transport (0.01 mm/s)' }
  };

  const hSlider = $('simHeightSlider');
  const dSlider = $('simDroughtSlider');
  let activeTreeId = 'sequoia';

  $('treeSimPresets').innerHTML = TREE_SIM_SAMPLES.map(s =>
    '<button type="button" class="btn sm ghost" data-tsample="' + s.id + '">' + esc(s.name) + '</button>'
  ).join('');

  $('treeSimPresets').addEventListener('click', ev => {
    const b = ev.target.closest('[data-tsample]');
    if (!b) return;
    const s = TREE_SIM_SAMPLES.find(x => x.id === b.dataset.tsample);
    if (s) loadTreeSample(s);
  });

  function loadTreeSample(s) {
    activeTreeId = s.id;
    hSlider.value = String(s.h);
    dSlider.value = String(s.drought);
    $('simChannel').value = s.chan;
    updateHydraulicLab(s);
  }

  function syncSliderCss(sl) {
    sl.style.setProperty('--attr-min', sl.min || 0);
    sl.style.setProperty('--attr-max', sl.max || 100);
    sl.style.setProperty('--control-value', sl.value);
  }

  // Biophysical model calibrated to Koch et al. (2004, Nature 428:851):
  // Psi_leaf(h) = -soil_drought - 0.0098 * h (hydrostatic gravity) - 0.0062 * h (xylem path friction)
  // Stomatal turgor / cavitation closure ceiling near -2.05 MPa (~122-128 m in wet coastal fog)
  function psiAtHeight(hm, soilDrought) {
    return -(soilDrought + 0.00981 * hm + 0.0062 * hm);
  }

  function updateHydraulicLab(picked) {
    syncSliderCss(hSlider);
    syncSliderCss(dSlider);
    const hm = Number(hSlider.value);
    const soil = Number(dSlider.value);
    const chanKey = $('simChannel').value;
    const ch = CHAN_SPECS[chanKey] || CHAN_SPECS.phloem;

    const hTxt = hm.toFixed(1) + ' m';
    const dTxt = '−' + soil.toFixed(2) + ' MPa';
    $('simHeightOut').textContent = hTxt;
    $('simDroughtOut').textContent = dTxt;
    hSlider.setAttribute('aria-valuetext', hTxt);
    dSlider.setAttribute('aria-valuetext', 'minus ' + soil.toFixed(2) + ' megapascals soil tension');

    const psiTop = psiAtHeight(hm, soil);
    // Calibrated allometric scaling anchored to 95-m sequoia (~450 W dark resp, ~3000 W solar lift, >97% dead wood)
    const livingW = 0.025 * Math.pow(hm, 2.15);
    const solarLiftW = hm < 0.15 ? 0 : 0.11 * Math.pow(hm, 2.24);
    const deadWoodPct = hm < 1.0 ? 15 : Math.min(98.8, 55 + 22 * Math.log10(hm));
    const transitSec = hm / ch.speed;

    // Draw SVG: Left = Height (0..130 m), Y = Leaf water potential (0 to -3.6 MPa)
    const W = 960, H = 360, L = 74, R = 28, T = 26, B = 48;
    const xOf = h => L + (h / 130) * (W - L - R);
    const yOf = psi => T + ((-psi) / 3.6) * (H - T - B); // 0 MPa at top, -3.6 MPa at bottom
    let out = '';

    for (let gx = 0; gx <= 130; gx += 20) {
      const x = xOf(gx);
      out += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-dasharray="3 3"/>';
      out += '<text x="' + x.toFixed(1) + '" y="' + (H - 26) + '" text-anchor="middle" font-size="11" fill="var(--ink-3)">' + gx + ' m</text>';
    }
    [0, -0.5, -1.0, -1.5, -2.0, -2.5, -3.0, -3.5].forEach(gp => {
      const y = yOf(gp);
      out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)"/>';
      out += '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--ink-3)">' + gp.toFixed(1) + ' MPa</text>';
    });

    // Red cavitation & turgor-loss danger zone below -2.05 MPa
    const yWall = yOf(-2.05);
    out += '<rect x="' + L + '" y="' + yWall.toFixed(1) + '" width="' + (W - L - R) + '" height="' + (H - B - yWall).toFixed(1) + '" fill="var(--crisis)" fill-opacity="0.09"/>';
    out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yWall.toFixed(1) + '" y2="' + yWall.toFixed(1) + '" stroke="var(--crisis)" stroke-width="2" stroke-dasharray="6 4"/>';
    out += '<text x="' + (W - R - 8) + '" y="' + (yWall - 7).toFixed(1) + '" text-anchor="end" font-size="11.2" font-weight="700" fill="var(--crisis)">−2.05 MPa foliar turgor &amp; cavitation ceiling (Koch et al. 2004)</text>';

    // Pure hydrostatic gravity line (-soil - 0.00981*h) vs. Full gravity + xylem friction line
    const gravPts = [], fullPts = [];
    for (let h = 0; h <= 130; h += 2) {
      gravPts.push([xOf(h), yOf(-(soil + 0.00981 * h))]);
      const p = psiAtHeight(h, soil);
      if (p >= -3.58) fullPts.push([xOf(h), yOf(p)]);
    }
    out += '<path d="' + gravPts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="var(--ink-3)" stroke-width="1.6" stroke-dasharray="4 4"/>';
    out += '<path d="' + fullPts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="var(--s-chem)" stroke-width="2.6"/>';

    // Plot measured tree benchmarks along their wet-soil curve
    TREE_SIM_SAMPLES.forEach(s => {
      if (s.id === 'mangrove') return; // osmotic halophyte outlier noted in preset
      const sp = psiAtHeight(s.h, s.drought);
      if (sp < -3.55) return;
      const x = xOf(s.h), y = yOf(sp);
      const isCur = s.id === activeTreeId;
      out += '<g class="sim-pt" data-tsid="' + s.id + '" tabindex="0" role="button" aria-label="' + esc(s.name + ': crown tension ' + sp.toFixed(2) + ' MPa') + '" style="cursor:pointer">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (isCur ? 7.2 : 5.2) + '" fill="#0d9488" stroke="var(--surface)" stroke-width="1.7"/>' +
        (['archaeopteris', 'pine', 'eucalyptus', 'sequoia', 'hyperion'].includes(s.id)
          ? '<text x="' + (x > 780 ? x - 9 : x + 8).toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" text-anchor="' + (x > 780 ? 'end' : 'start') + '" font-size="10.6" font-weight="700" fill="var(--ink)">' + esc(s.name.split(' (')[0]) + '</text>'
          : '') +
        '</g>';
    });

    // Live user crosshair
    const clampedPsi = Math.max(-3.55, psiTop);
    const ux = xOf(hm), uy = yOf(clampedPsi);
    const overWall = psiTop < -2.05;
    out += '<circle cx="' + ux.toFixed(1) + '" cy="' + uy.toFixed(1) + '" r="9.5" fill="none" stroke="' + (overWall ? 'var(--crisis)' : 'var(--c-power)') + '" stroke-width="2.5"/>';
    out += '<line x1="' + (ux - 14).toFixed(1) + '" x2="' + (ux + 14).toFixed(1) + '" y1="' + uy.toFixed(1) + '" y2="' + uy.toFixed(1) + '" stroke="' + (overWall ? 'var(--crisis)' : 'var(--c-power)') + '" stroke-width="1.5"/>';
    out += '<line x1="' + ux.toFixed(1) + '" x2="' + ux.toFixed(1) + '" y1="' + (uy - 14).toFixed(1) + '" y2="' + (uy + 14).toFixed(1) + '" stroke="' + (overWall ? 'var(--crisis)' : 'var(--c-power)') + '" stroke-width="1.5"/>';

    out += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11.5" fill="var(--ink-3)">Tree height (meters) — dashed grey = gravity alone (−0.0098 MPa/m) · solid green = gravity + xylem friction at chosen soil drought</text>';
    $('forestHydraulicSvg').innerHTML = out;

    const statusBadge = overWall
      ? 'Past −2.05 MPa wall: stomata shut & embolism risk (unless halophyte mangrove)!'
      : 'Hydraulically viable crown (' + (2.05 + psiTop).toFixed(2) + ' MPa safety margin)';

    $('forestSimReadout').innerHTML =
      '<span><b>Crown tension: ' + psiTop.toFixed(2) + ' MPa</b> · <b>Living ATP power:</b> ~' + X.watts(livingW) +
      ' vs. <b>Free solar lift:</b> ~' + X.watts(solarLiftW) + ' (' + deadWoodPct.toFixed(1) + '% zero-watt dead wood) · ' +
      '<b>Crown-to-base signal time:</b> ' + fmtSpan(transitSec) + ' via ' + esc(ch.label.split(' (')[0]) +
      (picked ? ' — ' + esc(picked.note) : '') + '</span>' +
      '<span style="font-weight:700;color:' + (overWall ? 'var(--crisis)' : 'var(--s-chem)') + '">' + esc(statusBadge) + '</span>';
  }

  hSlider.addEventListener('input', () => { activeTreeId = ''; updateHydraulicLab(null); });
  dSlider.addEventListener('input', () => { activeTreeId = ''; updateHydraulicLab(null); });
  $('simChannel').addEventListener('change', () => updateHydraulicLab(null));
  $('forestHydraulicSvg').addEventListener('click', ev => {
    const g = ev.target.closest('.sim-pt');
    if (!g) return;
    const s = TREE_SIM_SAMPLES.find(x => x.id === g.dataset.tsid);
    if (s) loadTreeSample(s);
  });
  $('forestHydraulicSvg').addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      const g = ev.target.closest('.sim-pt');
      if (g) {
        ev.preventDefault();
        const s = TREE_SIM_SAMPLES.find(x => x.id === g.dataset.tsid);
        if (s) loadTreeSample(s);
      }
    }
  });

  /* ---------- 04. Arboreal Toolkit Assembly Matrix ---------- */
  const TK_COLS = [
    'Phytochrome shade switch',
    'Stomatal K+/ABA optimal valves',
    'Mycorrhizal P/C root market',
    'Phloem GLR Ca2+ / AP waves',
    'Zero-watt secondary cambial wood',
    'Torus-margo / vessel hydraulics',
    'Airborne VOC self-priming',
    'Multi-year epigenetic / mast clock',
    'Millennial ring / seed archive',
    'Clonal / ant-holobiont network'
  ];

  const TK_ROWS = [
    { slug: 'cyanobacteria-phytochrome-switch', name: 'Cyanobacteria (PhyA/B precursor)', tags: [], vals: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { slug: 'charophyte-bryophyte-toolkit', name: 'Stonewort algae & early mosses', tags: [], vals: [2, 1, 1, 1, 0, 0, 0, 1, 0, 0] },
    { slug: 'rhynia-stomatal-valves', name: 'Rhynia & Aglaophyton (407 Ma)', tags: ['symbio'], vals: [2, 2, 2, 1, 0, 1, 0, 0, 0, 1] },
    { slug: 'archaeopteris-first-woody-trees', name: 'Archaeopteris Devonian tree (385 Ma)', tags: ['wood'], vals: [2, 2, 2, 1, 2, 1, 0, 1, 1, 0] },
    { slug: 'ginkgo-tracheid-cavitation-cambium', name: 'Ginkgo biloba (ageless cambium)', tags: ['wood', 'archive'], vals: [2, 2, 2, 2, 2, 2, 1, 2, 2, 0] },
    { slug: 'conifer-giant-genome-epigenetic-spruce', name: '22-Gbp Pine & 14-yr Methylation Spruce', tags: ['wood', 'symbio'], vals: [2, 2, 2, 2, 2, 2, 2, 2, 1, 1] },
    { slug: 'fagales-masting-ectomycorrhizal-guilds', name: 'Oak & Beech (masting + ECM guild)', tags: ['wood', 'symbio'], vals: [2, 2, 2, 2, 2, 2, 2, 2, 1, 2] },
    { slug: 'sequoia-100m-hydraulic-canopy', name: 'Giant Sequoia & 115.9-m Redwood', tags: ['wood', 'archive'], vals: [2, 2, 2, 2, 2, 2, 2, 2, 2, 1] },
    { slug: 'poplar-phloem-ap-and-voc-priming', name: 'Black Cottonwood Poplar (AP + VOC)', tags: ['wood', 'symbio'], vals: [2, 2, 2, 2, 2, 2, 2, 1, 1, 1] },
    { slug: 'acacia-ant-defense-holobiont', name: 'Bullhorn Acacia + 50k Stinging Ants', tags: ['wood', 'symbio'], vals: [2, 2, 2, 2, 2, 2, 2, 1, 0, 2] },
    { slug: 'pando-aspen-clonal-root-network', name: 'Pando 47,000-Stem Aspen Clone (14 kyr)', tags: ['wood', 'archive', 'symbio'], vals: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2] },
    { slug: 'bristlecone-5000yr-ring-archive', name: 'Bristlecone Pine & 774 CE Solar Rings', tags: ['wood', 'archive'], vals: [2, 2, 2, 2, 2, 2, 1, 2, 2, 0] }
  ];

  function renderToolkitMatrix(filterKey) {
    $('toolkitHead').innerHTML = '<tr><th scope="col" style="text-align:start">Lineage / Benchmark</th>' +
      TK_COLS.map(c => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr>';

    const rows = TK_ROWS.filter(r => filterKey === 'all' || r.tags.includes(filterKey));
    $('toolkitBody').innerHTML = rows.map(r => {
      const cells = r.vals.map(v => {
        const txt = v === 2 ? '● Full' : (v === 1 ? '◐ Proto' : '·');
        const aria = v === 2 ? 'Full capability' : (v === 1 ? 'Precursor or partial capability' : 'Absent');
        return '<td><span class="hk-pill" data-lvl="' + v + '" aria-label="' + aria + '">' + txt + '</span></td>';
      }).join('');
      return '<tr><th scope="row"><button type="button" class="sto-paper" data-open-stage="' + esc(r.slug) + '" style="font-weight:700;text-decoration:none;color:var(--ink)">' +
        esc(r.name) + '</button></th>' + cells + '</tr>';
    }).join('');
  }

  document.querySelectorAll('[data-tk-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-tk-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderToolkitMatrix(btn.dataset.tkFilter);
    });
  });
  $('toolkitBody').addEventListener('click', ev => {
    const b = ev.target.closest('[data-open-stage]');
    if (b && BY_SLUG[b.dataset.openStage]) openStageModal(BY_SLUG[b.dataset.openStage]);
  });

  /* ---------- 05. 68-Moment Planetary Woody Carbon & Forest Strip ---------- */
  function drawBiosphereStrip() {
    const svg = $('forestBioSvg');
    if (!svg || !BIO_ROWS.length) return;
    const W = 1000, H = 320, L = 66, R = 24, T = 26, B = 48;
    const n = BIO_ROWS.length;
    const xOfIdx = i => L + (i / Math.max(1, n - 1)) * (W - L - R);
    const yOfGt = gt => (H - B) - (gt / 800) * (H - T - B);
    let out = '';

    [0, 200, 400, 600, 800].forEach(gt => {
      const y = yOfGt(gt);
      out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)"/>';
      out += '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--ink-3)">' + gt + ' Gt C</text>';
    });

    // Shaded total biomass area + solid woody phytomass area
    const totArea = 'M' + L + ' ' + (H - B) + ' ' +
      BIO_ROWS.map((r, i) => 'L' + xOfIdx(i).toFixed(1) + ' ' + yOfGt(r._bio).toFixed(1)).join(' ') +
      ' L' + xOfIdx(n - 1).toFixed(1) + ' ' + (H - B) + ' Z';
    const woodArea = 'M' + L + ' ' + (H - B) + ' ' +
      BIO_ROWS.map((r, i) => 'L' + xOfIdx(i).toFixed(1) + ' ' + yOfGt(r._wood).toFixed(1)).join(' ') +
      ' L' + xOfIdx(n - 1).toFixed(1) + ' ' + (H - B) + ' Z';

    out += '<path d="' + totArea + '" fill="var(--ink-3)" fill-opacity="0.14"/>';
    out += '<path d="' + BIO_ROWS.map((r, i) => (i ? 'L' : 'M') + xOfIdx(i).toFixed(1) + ' ' + yOfGt(r._bio).toFixed(1)).join(' ') + '" fill="none" stroke="var(--ink-3)" stroke-width="1.6" stroke-dasharray="4 3"/>';
    out += '<path d="' + woodArea + '" fill="var(--s-chem)" fill-opacity="0.24"/>';
    out += '<path d="' + BIO_ROWS.map((r, i) => (i ? 'L' : 'M') + xOfIdx(i).toFixed(1) + ' ' + yOfGt(r._wood).toFixed(1)).join(' ') + '" fill="none" stroke="var(--s-chem)" stroke-width="2.6"/>';

    // Key moment callouts
    const marks = [
      [21, '400 Ma vascular land'],
      [24, '320 Ma coal (314 Gt C)'],
      [26, '252 Ma Great Dying (−77%)'],
      [35, '66 Ma Chicxulub (−66%)'],
      [48, '10 ka peak (583 Gt C)'],
      [67, '2026 (380 Gt C · 3.04T)']
    ];
    marks.forEach(([idx, lbl]) => {
      const r = BIO_ROWS[idx];
      if (!r) return;
      const x = xOfIdx(idx), y = yOfGt(r._wood);
      const isCrisis = idx === 26 || idx === 35;
      out += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="' + (isCrisis ? 'var(--crisis)' : 'var(--line-2)') + '" stroke-dasharray="2 3"/>';
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + (isCrisis ? 'var(--crisis)' : '#0d9488') + '"/>';
      out += '<text x="' + (idx > 55 ? x - 6 : x + 5).toFixed(1) + '" y="' + (idx === 48 ? y - 8 : (isCrisis ? y + 15 : y - 9)).toFixed(1) + '" text-anchor="' + (idx > 55 ? 'end' : 'start') + '" font-size="10.4" font-weight="700" fill="' + (isCrisis ? 'var(--crisis)' : 'var(--ink)') + '">' + esc(lbl) + '</text>';
    });

    BIO_ROWS.forEach((r, i) => {
      const x = xOfIdx(i);
      out += '<rect class="bio-col" data-bidx="' + i + '" x="' + (x - 6).toFixed(1) + '" y="' + T + '" width="12" height="' + (H - T - B) + '" fill="transparent" style="cursor:pointer"/>';
    });

    out += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11.5" fill="var(--ink-3)">68 deep-time moments (one equal step per moment from 4,100 Ma to 2026 CE) — green = dead woody xylem (0 W) · dashed grey = total biospheric carbon</text>';
    svg.innerHTML = out;

    svg.addEventListener('pointerover', ev => {
      const rect = ev.target.closest('.bio-col');
      if (!rect) return;
      const r = BIO_ROWS[Number(rect.dataset.bidx)];
      if (!r) return;
      $('forestBioReadout').innerHTML =
        '<span><b>' + esc(fmtAge(r._t)) + '</b> (' + esc(r.geological_period) + ') — <b>Dead wood:</b> ' + r._wood.toFixed(1) + ' Gt C (' + r._share.toFixed(1) + '% of ' + r._bio.toFixed(1) + ' Gt C total biosphere) · ' +
        '<b>CO₂:</b> ' + r._co2 + ' ppm · <b>O₂:</b> ' + r._o2 + '% · <b>Est. trees:</b> ' + (r.estimated_global_trees ? X.sci(Number(r.estimated_global_trees)) : 'Pre-arboreal') + '</span>';
    });
  }

  /* ---------- 07. Progressive-Enhanced Sortable 28-Row Table ---------- */
  const tbody = $('forestTableBody');
  const sortTable = $('forestSortTable');
  const sortStatus = $('forestSortStatus');
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

  function buildInitialTableRows() {
    const sorted = ROWS.slice().sort((a, b) => b._t - a._t);
    tbody.innerHTML = sorted.map(r => {
      const col = GROUP_COLORS[r.stage_group] || '#0d9488';
      return '<tr data-slug="' + esc(r.slug) + '" data-group="' + esc(r.stage_group) + '">' +
        '<th scope="row" data-value="' + esc(r.species_or_system) + '">' +
        '<button type="button" class="sto-paper" data-open-stage="' + esc(r.slug) + '" style="font-weight:700;text-decoration:none;color:var(--ink)">' +
        '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + col + ';margin-right:6px" aria-hidden="true"></span>' +
        esc(r.species_or_system) + '</button>' +
        '<div style="font-size:11.5px;font-weight:500;color:var(--ink-3);margin-top:2px">' + esc(r.milestone) + '</div></th>' +
        '<td class="num" data-value="' + r._t + '">' + esc(fmtAge(r._t)) + '</td>' +
        '<td class="num" data-value="' + r._h + '">' + esc(fmtDist(r._h)) + '</td>' +
        '<td class="num" data-value="' + (r._mw + r._sw) + '">' + X.watts(r._mw) + (r._sw > 0 ? ' + ' + X.watts(r._sw) : '') + '</td>' +
        '<td class="num" data-value="' + (r._stom || 0) + '">' + (r._stom != null ? X.sci(r._stom) : '—') + '</td>' +
        '<td class="num" data-value="' + r._spd + '">' + (r._spd >= 1e4 ? X.sci(r._spd) : X.plain(r._spd)) + '</td>' +
        '<td class="num" data-value="' + r._ops + '">' + X.sci(r._ops) + '</td>' +
        '<td class="num" data-value="' + r._stm + '">' + esc(fmtSpan(r._stm)) + '</td>' +
        '<td class="num" data-value="' + (r._bp || 0) + '">' + esc(fmtBp(r._bp)) + '</td>' +
        '<td class="num" data-value="' + r._ring + '">' + (r._ring > 0 ? r._ring.toLocaleString('en-US') : '—') + '</td>' +
        '<td class="num" data-value="' + r._stems + '">' + X.sci(r._stems) + ' · ' + esc(fmtDist(r._span)) + '</td>' +
        '<td class="num" data-value="' + r._dorm + '">' + X.plain(r._dorm) + '</td>' +
        '<td class="num" data-value="' + r._comp + '"><b>' + r._comp.toFixed(1) + '</b></td>' +
        '</tr>';
    }).join('');
  }

  function reorderRows(container, orderedNodes) {
    const move = Object.hasOwn(Element.prototype, 'moveBefore')
      ? node => container.moveBefore(node, null)
      : node => container.append(node);
    for (const node of orderedNodes) move(node);
  }

  function sortByHeaderButton(button) {
    const th = button.closest('th');
    if (!th) return;
    const direction = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
    for (const header of sortTable.tHead.rows[0].cells) header.removeAttribute('aria-sort');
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
    if (sortTable.startViewTransition) sortTable.startViewTransition(update);
    else if (document.startViewTransition) document.startViewTransition(update);
    else update();

    const visibleCount = ordered.filter(r => !r.hidden).length;
    sortStatus.textContent = 'Sorted by ' + button.textContent.trim() + ', ' + direction + ', ' + visibleCount + ' stages shown';
  }

  sortTable.addEventListener('command', ev => {
    if (ev.command === '--sort') sortByHeaderButton(ev.source);
  });
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    for (const button of sortTable.tHead.querySelectorAll('button[command="--sort"]')) {
      button.addEventListener('click', () => sortByHeaderButton(button));
    }
  }

  function applyTableFilter() {
    const q = ($('forestSearch').value || '').trim().toLowerCase();
    const grp = $('forestGroupSel').value;
    let shown = 0;
    for (const tr of tbody.rows) {
      const r = BY_SLUG[tr.dataset.slug];
      const matchGrp = grp === 'all' || tr.dataset.group === grp;
      const hay = r ? (r.species_or_system + ' ' + r.milestone + ' ' + r.dominant_signal_channel + ' ' + r.control_program_motif + ' ' + r.plain_title + ' ' + r.source).toLowerCase() : '';
      const ok = matchGrp && (!q || hay.includes(q));
      tr.hidden = !ok;
      if (ok) shown++;
    }
    sortStatus.textContent = shown + ' of ' + tbody.rows.length + ' tree computing stages shown';
  }
  $('forestSearch').addEventListener('input', applyTableFilter);
  $('forestGroupSel').addEventListener('change', applyTableFilter);
  tbody.addEventListener('click', ev => {
    const b = ev.target.closest('[data-open-stage]');
    if (b && BY_SLUG[b.dataset.openStage]) openStageModal(BY_SLUG[b.dataset.openStage]);
  });

  /* ---------- Stage Detail Modal (<dialog closedby="any">) ---------- */
  const modal = $('forestStageModal');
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

  function openStageModal(r) {
    const inv = X.INVK[r.inv];
    modal.innerHTML =
      '<div class="org-modal-inner">' +
      '<div style="display:flex;justify-content:space-between;align-items:start;gap:12px">' +
      '<div><span class="eyebrow">' + esc(r.stage_group.replace(/^\d+\.\s*/, '')) + ' · ' + esc(fmtAge(r._t)) + ' · Composite ' + r._comp + '/100</span>' +
      '<h1 id="forestModalTitle" style="font-size:1.45rem;margin:4px 0 0">' + esc(r.plain_title) + '</h1>' +
      '<p style="margin:4px 0 0;font-size:14px;color:var(--ink-3)"><b>' + esc(r.species_or_system) + '</b> · ' + esc(r.milestone) + '</p></div>' +
      '<form method="dialog"><button value="close" class="btn sm ghost" autofocus aria-label="Close stage details">Close ✕</button></form></div>' +
      '<p style="font-size:15.5px;line-height:1.5;margin:0">' + esc(r.plain_text) + '</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:8px">' +
      DIMS.map((d, i) => '<div style="padding:8px 10px;border-radius:var(--r-md);background:var(--surface-2);font-size:13px">' +
        '<div style="font-weight:700;color:var(--ink-3);font-size:11px;text-transform:uppercase">' + (i + 1) + ' · ' + esc(d.short) + ' (' + r._scores[i].toFixed(1) + '/10)</div>' +
        '<div style="font-weight:700;color:var(--ink);margin-top:2px">' + esc(d.fmt(r)) + '</div></div>').join('') +
      '</div>' +
      '<p style="font-size:13px;color:var(--ink-2);margin:0"><b>Dominant channel:</b> ' + esc(r.dominant_signal_channel) + '<br>' +
      '<b>Control motif:</b> ' + esc(r.control_program_motif) + '<br>' +
      '<b>Primary sources:</b> ' + esc(r.source) + (r.note ? ' — ' + esc(r.note) : '') + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<a class="btn sm" href="journey.html#' + esc(r.epoch_id) + '">Visit stop on the Journey →</a>' +
      (inv ? '<a class="btn sm ghost" href="tree.html#' + esc(r.inv) + '">' + esc(inv.label) + ' in the Tree →</a>' : '') +
      '<a class="btn sm ghost" href="data.html#trees10d">Open in Data Lab →</a></div></div>';
    if (modal.showModal) modal.showModal();
    else modal.setAttribute('open', '');
  }

  /* ---------- Init ---------- */
  renderDimCards();
  drawDeepTimeChart();
  renderPickers();
  drawRadarAndTable();
  updateHydraulicLab(TREE_SIM_SAMPLES.find(x => x.id === 'sequoia'));
  renderToolkitMatrix('all');
  drawBiosphereStrip();
  buildInitialTableRows();
})();
