/* Interactive 10-Dimension Language & Animal Communication Explorer (language.html) */
(function () {
  'use strict';
  const X = window.SIX;
  X.chrome('language');
  const $ = id => document.getElementById(id);
  const esc = X.esc;

  // Hydrate full 48-column ledger rows from window.SI_LEDGERS.language10d
  const LED = (window.SI_LEDGERS && window.SI_LEDGERS.language10d) || { columns: [], rows: [] };
  const COLS = LED.columns;
  const ROWS = LED.rows.map(arr => {
    const obj = {};
    COLS.forEach((c, i) => { obj[c] = arr[i]; });
    obj._t = Number(obj.time_mya || 0);
    obj._spd = Number(obj.carrier_speed_m_s || 0);
    obj._rng = Number(obj.max_range_m || 0);
    obj._per = Number(obj.signal_persistence_s || 0);
    obj._rep = Number(obj.repertoire_units || 0);
    obj._phon = Number(obj.phonemic_elements || 0);
    obj._dep = Number(obj.max_clause_depth || 0);
    obj._disp = Number(obj.displacement_horizon_s || 0);
    obj._bps = Number(obj.info_rate_bits_sec || 0);
    obj._ups = Number(obj.units_per_sec || 0);
    obj._bpu = Number(obj.bits_per_unit || 0);
    obj._lyr = Number(obj.learning_window_yr || 0);
    obj._turn = Number(obj.turn_gap_ms || 0);
    obj._aud = Number(obj.audience_scale || 0);
    obj._w = Number(obj.comm_power_watts || 0);
    obj._comp = Number(obj.composite_10d_index || 0);
    obj._scores = [
      Number(obj.d1_channel_speed_score || 0),
      Number(obj.d2_reach_persistence_score || 0),
      Number(obj.d3_lexicon_score || 0),
      Number(obj.d4_phonology_score || 0),
      Number(obj.d5_syntax_score || 0),
      Number(obj.d6_displacement_score || 0),
      Number(obj.d7_throughput_score || 0),
      Number(obj.d8_learning_culture_score || 0),
      Number(obj.d9_pragmatics_score || 0),
      Number(obj.d10_substrate_score || 0)
    ];
    return obj;
  });
  const BY_SLUG = {};
  ROWS.forEach(r => { BY_SLUG[r.slug] = r; });

  const GROUP_COLORS = {
    'Chemical & cellular': '#169674',
    'Invertebrates & ectotherms': '#0e87b8',
    'Birds & vocal mammals': '#d97706',
    'Primates & hominins': '#b83280',
    'Human & exosomatic': '#6b46c1'
  };

  function fmtAge(mya) {
    if (!(mya > 0)) return 'Today (2026)';
    return X.fmtShort(mya) + (mya >= 0.01 ? ' ago' : '');
  }
  function fmtSpan(s) {
    if (!(s > 0)) return 'Here & now (0 s)';
    if (s >= 3.15e15) return 'Unbounded (past/future)';
    if (s >= 3.15e7) return X.plain(s / 3.15e7) + ' yr';
    if (s >= 86400) return X.plain(s / 86400) + ' days';
    if (s >= 3600) return X.plain(s / 3600) + ' hr';
    if (s >= 60) return X.plain(s / 60) + ' min';
    return X.plain(s) + ' s';
  }
  function fmtDist(m) {
    if (m >= 1e9) return X.sci(m / 1000) + ' km';
    if (m >= 1000) return X.plain(m / 1000) + ' km';
    if (m >= 1) return X.plain(m) + ' m';
    if (m >= 0.01) return X.plain(m * 100) + ' cm';
    return Math.round(m * 1e6) + ' µm';
  }

  const DIMS = [
    {
      key: 'd1', idx: 0, short: 'Channel & speed', color: 'var(--c-wire)', span: '10⁻⁴ → 3×10⁸ m/s',
      title: 'Physical modality & carrier velocity',
      desc: 'Chemical diffusion (0.1 mm/s) → plant-stem & ground Rayleigh waves (90–250 m/s) → air sound (343 m/s) → ocean SOFAR (1,500 m/s) → visual skin/gesture & optical fiber (2–3×10⁸ m/s).',
      val: r => r._spd, lo: 5e-5, hi: 4e8,
      fmt: r => (r._spd >= 1e4 ? X.sci(r._spd) : X.plain(r._spd)) + ' m/s · ' + r.modality_channel.split(' (')[0]
    },
    {
      key: 'd2', idx: 1, short: 'Reach & persistence', color: 'var(--c-backup)', span: '200 µm / 1 ms → global / 5 kyr',
      title: 'Spatial range & temporal persistence',
      desc: 'Spoken words fade in ~1 s across 300 m; whale songs span 500 km of ocean; Sumerian clay wedges and printed books freeze utterances across 5,000+ years.',
      val: r => Math.max(1e-4, r._rng * Math.max(0.1, Math.pow(r._per, 0.35))), lo: 1e-4, hi: 1e16,
      fmt: r => fmtDist(r._rng) + ' · ' + fmtSpan(r._per)
    },
    {
      key: 'd3', idx: 2, short: 'Lexicon size', color: 'var(--c-store)', span: '3 → 60k bio / 1M exosomatic',
      title: 'Signal repertoire & vocabulary size',
      desc: 'From 3 quorum thresholds, 28 vervet calls, ~70 ape gestures, 156 sperm-whale codas, and 1,800 thrasher phrases to 50,000+ adult human mental-lexicon lemmas.',
      val: r => r._rep, lo: 1, hi: 1.5e6,
      fmt: r => r._rep.toLocaleString('en-US') + ' units'
    },
    {
      key: 'd4', idx: 3, short: 'Phonemic duality', color: 'var(--c-io)', span: 'Graded → 11–141 phonemes',
      title: 'Combinatorial phonology (duality of patterning)',
      desc: 'Recombining meaningless contrastive sounds or handshapes into thousands of meaningful words—previewed in babbler AB/BAB calls and sperm-whale 4-axis codas.',
      val: r => Math.pow(10, r._scores[3]), lo: 1, hi: 1e10, scorePlot: true,
      fmt: r => (r._phon > 0 ? r._phon + ' elements · ' : '') + r.combinatorial_tier
    },
    {
      key: 'd5', idx: 4, short: 'Syntax & recursion', color: 'var(--c-prog)', span: '0 → ∞ nested clauses',
      title: 'Compositional syntax & recursive embedding',
      desc: 'From Campbell’s monkey -oo suffixes, Japanese tit ABC-D order, and bonobo call pairs to unbounded nested relative clauses, Pāṇinian rules, and code ASTs.',
      val: r => Math.pow(10, r._scores[4]), lo: 1, hi: 1e10, scorePlot: true,
      fmt: r => 'Depth ' + (r._dep >= 7 ? r._dep + '+ (recursive)' : r._dep) + ' · ' + r.syntax_tier
    },
    {
      key: 'd6', idx: 5, short: 'Displacement', color: 'var(--c-ram)', span: '0 s → past, future & fiction',
      title: 'Referential scope & Hockett displacement',
      desc: 'Talking about things absent in space or time: 10-km honeybee flower vectors, arbitrary elephant vocal names, and human counterfactuals, laws and mathematics.',
      val: r => Math.max(0.05, r._disp), lo: 0.05, hi: 5e17,
      fmt: r => fmtSpan(r._disp) + ' · ' + r.reference_mode.split(' (')[0]
    },
    {
      key: 'd7', idx: 6, short: 'Bit rate (bits/s)', color: 'var(--c-net)', span: '0.01 → 39.15 b/s bio → 10¹² fiber',
      title: 'Information throughput & encoding efficiency',
      desc: '1.8 bits/s in bee dances, ~8.5 bits/s in whale codas, universal ~39.15 bits/s across 17 human spoken languages (~37.5 signed, ~52 silent reading), and 10¹² bits/s on fiber.',
      val: r => r._bps, lo: 0.005, hi: 2e12,
      fmt: r => (r._bps >= 1000 ? X.sci(r._bps) : X.plain(r._bps)) + ' bits/s (' + X.plain(r._ups) + '/s × ' + X.plain(r._bpu) + ' b)'
    },
    {
      key: 'd8', idx: 7, short: 'Vocal & cultural learning', color: 'var(--c-make)', span: 'Innate → cumulative culture',
      title: 'Vocal/motor learning & cultural ratcheting',
      desc: 'Direct forebrain-to-vocal-motor plasticity evolved in 8 clades (songbirds, parrots, hummingbirds, whales, seals, bats, elephants, humans)—absent in non-human ape voices.',
      val: r => Math.pow(10, r._scores[7]), lo: 1, hi: 1e10, scorePlot: true,
      fmt: r => (r._lyr > 0 ? X.plain(r._lyr) + ' yr window · ' : 'Innate · ') + r.learning_mode.slice(0, 48)
    },
    {
      key: 'd9', idx: 8, short: 'Pragmatics & turns', color: 'var(--c-cpu)', span: 'Broadcast → ~200-ms mind-reading',
      title: 'Audience gaze, turn-taking & shared intentionality',
      desc: 'From blind broadcast to cuttlefish split-body deception, ape gaze-checking, ~200-ms universal conversational turn gaps, white-sclera pointing, and planetary publics.',
      val: r => Math.pow(10, r._scores[8]), lo: 1, hi: 1e10, scorePlot: true,
      fmt: r => (r._turn > 0 ? Math.round(r._turn) + ' ms turn · ' : '') + 'Audience ~' + X.sci(r._aud)
    },
    {
      key: 'd10', idx: 9, short: 'Neural & media', color: 'var(--c-power)', span: '10⁻¹⁵ W → 20 W arcuate → 120 MW',
      title: 'Neural, anatomical & exosomatic substrate',
      desc: 'LuxR operons → syrinx & HVC-RA-Area X → Atapuerca 2–4 kHz ear, lost laryngeal air sacs, FOXP2 & expanded arcuate fasciculus (20 W) → clay, print & 120-MW GPU clusters.',
      val: r => Math.max(1e-15, r._w), lo: 1e-15, hi: 5e10,
      fmt: r => X.watts(r._w) + ' · ' + r.substrate_architecture.split(' + ')[0]
    }
  ];
  const DIM_BY_KEY = {};
  DIMS.forEach(d => { DIM_BY_KEY[d.key] = d; });

  /* ---------- KPI Strip ---------- */
  $('langKpis').innerHTML = [
    ['0.01 → 39.15 b/s', 'Biological bit-rate span', 'From diffusing bacterial quorum molecules and 1.8-b/s bee dances to universal ~39.15-b/s human speech.', 'var(--c-net)'],
    ['17 langs · 1 rate', 'Coupé et al. (2019) invariance', '8-syl/s Japanese and 5.2-syl/s Mandarin trade speed against density to land on the same ~39.15 b/s curve.', 'var(--c-prog)'],
    ['8 clades vs. 0 apes', 'Vocal-learning paradox', 'Songbirds, parrots, bats, seals, whales & elephants learn calls by ear; wild apes unlocked ~70 gestures instead.', 'var(--c-make)'],
    ['156 codas + names', 'Whale & elephant breakthroughs', '4-axis sperm-whale phonetic click codas (2024) and arbitrary non-imitative vocal names in wild elephants (2024).', 'var(--c-ram)'],
    ['~200 ms turns', 'Universal conversation clock', 'Marmosets, apes, spoken languages worldwide and signers swap turns in ~200 ms—3× faster than word planning.', 'var(--c-cpu)'],
    ['1 s → 5,000+ yr', 'Exosomatic escape', 'Clay cuneiform, 22-letter alphabets, 52-b/s silent print reading, terabit fiber and 200-language LLMs.', 'var(--c-backup)']
  ].map(k =>
    '<article class="org-kpi" style="--kc:' + k[3] + '">' +
    '<div class="k-lbl">' + esc(k[1]) + '</div>' +
    '<div class="k-num">' + esc(k[0]) + '</div>' +
    '<p>' + esc(k[2]) + '</p></article>'
  ).join('');

  /* ---------- 01. 10-Dimension Cards + Deep-Time Chart ---------- */
  let activeDim = 'all';

  function renderDimCards() {
    $('langDimCards').innerHTML = DIMS.map((d, idx) =>
      '<button type="button" class="dim-card" data-pick-dim="' + d.key + '" aria-pressed="' + (activeDim === d.key) + '" style="--dc:' + d.color + '">' +
      '<div class="dim-card-top"><span class="dim-num">Dimension ' + (idx + 1) + '</span><span class="dim-span">' + esc(d.span) + '</span></div>' +
      '<h3>' + esc(d.title) + '</h3>' +
      '<p>' + esc(d.desc) + '</p></button>'
    ).join('');
  }

  function selectDim(key, focusTab) {
    activeDim = key;
    const tabs = [...$('langTabs').querySelectorAll('[role="tab"]')];
    tabs.forEach(btn => {
      const on = btn.dataset.dim === key;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      if (on) {
        $('langTabPanel').setAttribute('aria-labelledby', btn.id);
        try { btn.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' }); } catch (e) { /* older browsers */ }
        if (focusTab) btn.focus();
      }
    });
    renderDimCards();
    drawDeepTimeChart();
  }

  $('langTabs').addEventListener('click', ev => {
    const b = ev.target.closest('[role="tab"]');
    if (b) selectDim(b.dataset.dim, false);
  });
  $('langTabs').addEventListener('keydown', ev => {
    const tabs = [...$('langTabs').querySelectorAll('[role="tab"]')];
    const cur = tabs.indexOf(document.activeElement);
    if (cur < 0) return;
    let nx = -1;
    if (ev.key === 'ArrowRight') nx = (cur + 1) % tabs.length;
    else if (ev.key === 'ArrowLeft') nx = (cur - 1 + tabs.length) % tabs.length;
    else if (ev.key === 'Home') nx = 0;
    else if (ev.key === 'End') nx = tabs.length - 1;
    if (nx >= 0) { ev.preventDefault(); selectDim(tabs[nx].dataset.dim, true); }
  });
  $('langDimCards').addEventListener('click', ev => {
    const c = ev.target.closest('[data-pick-dim]');
    if (c) {
      selectDim(c.dataset.pickDim, false);
      $('langTabs').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Pseudo-log time x-axis mapping 3000 Ma -> Today (0 Ma) smoothly
  function xOfMya(mya) {
    const Lm = 76, Rm = 28, W = 1000;
    const hi = Math.log10(3000 + 0.00002), lo = Math.log10(0.00002);
    const v = Math.log10(Math.max(0, mya) + 0.00002);
    return Lm + (hi - v) / (hi - lo) * (W - Lm - Rm);
  }

  function drawDeepTimeChart() {
    const svg = $('langTimeSvg');
    const W = 1000, H = 390, T = 26, B = 52, Lm = 76, Rm = 28;
    const xTicks = [
      [2900, '2.9 Ga'], [455, '455 Ma'], [100, '100 Ma'], [20, '20 Ma'],
      [2, '2 Ma'], [0.05, '50 ka'], [0.005, '5 ka'], [0, 'Today']
    ];
    let out = '';

    xTicks.forEach(([t, lbl]) => {
      const x = xOfMya(t);
      out += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-dasharray="3 3"/>';
      out += '<text x="' + x.toFixed(1) + '" y="' + (H - 28) + '" text-anchor="middle" font-size="11" fill="var(--ink-3)">' + esc(lbl) + '</text>';
    });

    if (activeDim === 'all') {
      $('langDimIntro').innerHTML =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px">' +
        '<div><h3 style="margin:0;font-size:1.15rem">Composite 10-Dimension Communication &amp; Language Score (0–100) across 2.9 Gyr</h3>' +
        '<p style="margin:4px 0 0;font-size:14px;color:var(--ink-2)">Sum of all ten calibrated 0–10 dimension scores—showing independent climbs in bees, songbirds, cetaceans, elephants and apes before hominin speech, sign, writing and AI.</p></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px">' +
        Object.entries(GROUP_COLORS).map(([g, col]) => '<span style="display:inline-flex;align-items:center;gap:5px"><i style="width:9px;height:9px;border-radius:50%;background:' + col + '"></i>' + esc(g) + '</span>').join('') +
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
        out += '<path d="' + envPts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="var(--c-net)" stroke-width="2.2" stroke-opacity=".55" stroke-dasharray="5 4"/>';
      }

      const calloutSlugs = new Set([
        'bacterial-quorum-autoinducer', 'cricket-tracheal-stridulation', 'cephalopod-chromatophore-skin',
        'honeybee-waggle-vector-dance', 'sperm-whale-coda-alphabet', 'elephant-arbitrary-names-infrasound',
        'bonobo-compositional-vocal', 'heidelbergensis-speech-ear', 'sapiens-spoken-universal-39bps',
        'proto-sinaitic-alphabet', 'nicaraguan-sign-language-genesis', 'multimodal-transformer-llm'
      ]);

      ROWS.forEach(r => {
        const x = xOfMya(r._t);
        const y = (H - B) - (r._comp / 100) * (H - T - B);
        const col = GROUP_COLORS[r.lineage_group] || '#6b46c1';
        const shortLbl = r.species_or_system.split(' (')[0].split(' /')[0];
        out += '<g class="b-pt" data-slug="' + esc(r.slug) + '" tabindex="0" role="button" aria-label="' + esc(r.species_or_system + ': 10D score ' + r._comp + ' at ' + fmtAge(r._t)) + '" style="cursor:pointer">' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.1" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8"/>' +
          (calloutSlugs.has(r.slug) ? '<text x="' + (x > 845 ? x - 9 : x + 9).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="' + (x > 845 ? 'end' : 'start') + '" font-size="10.8" font-weight="700" fill="var(--ink)">' + esc(shortLbl.slice(0, 24)) + '</text>' : '') +
          '</g>';
      });
    } else {
      const D = DIM_BY_KEY[activeDim];
      $('langDimIntro').innerHTML =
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

      const labelSlugs = new Set([
        'bacterial-quorum-autoinducer', 'honeybee-waggle-vector-dance', 'sperm-whale-coda-alphabet',
        'humpback-cultural-song-revolution', 'nightingale-thrasher-hierarchy', 'elephant-arbitrary-names-infrasound',
        'chimpanzee-intentional-gestures', 'sapiens-spoken-universal-39bps', 'cuneiform-clay-writing',
        'global-internet-unicode-web', 'multimodal-transformer-llm'
      ]);

      valid.forEach(r => {
        const v = D.val(r);
        const lv = Math.max(loL, Math.min(hiL, Math.log10(v)));
        const x = xOfMya(r._t);
        const y = (H - B) - ((lv - loL) / (hiL - loL)) * (H - T - B);
        const col = GROUP_COLORS[r.lineage_group] || '#6b46c1';
        const shortLbl = r.species_or_system.split(' (')[0].split(' /')[0];
        out += '<g class="b-pt" data-slug="' + esc(r.slug) + '" tabindex="0" role="button" aria-label="' + esc(r.species_or_system + ': ' + D.fmt(r)) + '" style="cursor:pointer">' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.1" fill="' + col + '" stroke="var(--surface)" stroke-width="1.8"/>' +
          (labelSlugs.has(r.slug) ? '<text x="' + (x > 845 ? x - 9 : x + 9).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="' + (x > 845 ? 'end' : 'start') + '" font-size="10.6" font-weight="700" fill="var(--ink)">' + esc(shortLbl.slice(0, 22)) + '</text>' : '') +
          '</g>';
      });
    }

    out += '<text x="500" y="' + (H - 7) + '" text-anchor="middle" font-size="11.5" fill="var(--ink-3)">Deep time (logarithmic scale from 2.9 billion years ago to 2026 — click any circle for full 10D profile)</text>';
    svg.innerHTML = out;
  }

  $('langTimeSvg').addEventListener('pointerover', ev => {
    const g = ev.target.closest('.b-pt');
    if (!g) return;
    const r = BY_SLUG[g.dataset.slug];
    if (!r) return;
    const D = activeDim === 'all' ? null : DIM_BY_KEY[activeDim];
    $('langChartReadout').innerHTML =
      '<span><b>' + esc(r.species_or_system) + '</b> (' + esc(fmtAge(r._t)) + ') — ' +
      esc(D ? D.fmt(r) : ('Composite 10D score ' + r._comp + ' / 100 · ' + r.plain_title)) + '</span>' +
      '<button type="button" class="btn sm ghost" data-open-stage="' + esc(r.slug) + '">Inspect 10D card →</button>';
  });
  $('langTimeSvg').addEventListener('click', ev => {
    const g = ev.target.closest('.b-pt');
    if (g && BY_SLUG[g.dataset.slug]) openStageModal(BY_SLUG[g.dataset.slug]);
  });
  $('langTimeSvg').addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      const g = ev.target.closest('.b-pt');
      if (g && BY_SLUG[g.dataset.slug]) { ev.preventDefault(); openStageModal(BY_SLUG[g.dataset.slug]); }
    }
  });
  $('langChartReadout').addEventListener('click', ev => {
    const b = ev.target.closest('[data-open-stage]');
    if (b && BY_SLUG[b.dataset.openStage]) openStageModal(BY_SLUG[b.dataset.openStage]);
  });

  /* ---------- 02. 3-System 10-Axis Radar Comparator ---------- */
  const CMP_COLORS = ['#0ea5e9', '#d97706', '#9333ea'];
  let cmpSlugs = ['honeybee-waggle-vector-dance', 'sperm-whale-coda-alphabet', 'sapiens-spoken-universal-39bps'];

  function renderPickers() {
    $('langPickers').innerHTML = [0, 1, 2].map(k =>
      '<div class="org-pick-field" style="--pc:' + CMP_COLORS[k] + '">' +
      '<label for="lpick-' + k + '">System ' + (k + 1) + '</label>' +
      '<select id="lpick-' + k + '" data-slot="' + k + '">' +
      ROWS.map(r => '<option value="' + esc(r.slug) + '"' + (r.slug === cmpSlugs[k] ? ' selected' : '') + '>' + esc(r.species_or_system + ' — ' + r.milestone) + '</option>').join('') +
      '</select></div>'
    ).join('');
    $('langPickers').querySelectorAll('select').forEach(sel => {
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
    const cx = 260, cy = 228, R = 156;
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
      svg += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11.2" font-weight="700" fill="var(--ink-2)">' + (i + 1) + '·' + esc(d.short) + '</text>';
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
      const x = 20 + idx * 168;
      svg += '<rect x="' + x + '" y="' + (y - 9) + '" width="12" height="12" rx="3" fill="' + CMP_COLORS[idx] + '"/>' +
        '<text x="' + (x + 17) + '" y="' + y + '" font-size="11.2" font-weight="700" fill="var(--ink)">' + esc(r.species_or_system.split(' (')[0].slice(0, 20)) + '</text>';
    });
    $('langRadarSvg').innerHTML = svg;

    $('langCmpHead').innerHTML = '<tr><th scope="col">Dimension</th>' +
      picks.map((r, idx) => '<th scope="col" style="border-bottom:3px solid ' + CMP_COLORS[idx] + '">' + esc(r.species_or_system.split(' (')[0]) + '</th>').join('') +
      '</tr>';
    $('langCmpBody').innerHTML =
      '<tr><th scope="row">Composite 10D</th>' + picks.map(r => '<td><b>' + r._comp + ' / 100</b></td>').join('') + '</tr>' +
      DIMS.map((d, i) =>
        '<tr><th scope="row">' + (i + 1) + ' · ' + esc(d.short) + '</th>' +
        picks.map(r => '<td>' + esc(d.fmt(r)) + '</td>').join('') + '</tr>'
      ).join('') +
      '<tr><th scope="row">Pragmatic tier</th>' + picks.map(r => '<td>' + esc(r.pragmatic_tier) + '</td>').join('') + '</tr>';
  }

  /* ---------- 03. Coupé et al. (2019) 17-Language ~39.15 bits/s Tradeoff & Channel Physics Lab ---------- */
  // Calibrated empirical syllable rates (syl/s) & bits/syllable across all 17 spoken languages in Coupé et al. (2019, Science Advances)
  // plus signed, whistled, written, and animal comparators.
  const COUPE_SAMPLES = [
    // 17 Spoken Languages (Coupé, Oh, Dediu & Pellegrino 2019)
    { id: 'ja', name: 'Japanese', kind: 'spoken', rate: 8.03, bpu: 4.88, medium: 'air', note: 'Fastest simple CV moras (~4.9 b/syl) → ~39.2 bits/s' },
    { id: 'es', name: 'Spanish', kind: 'spoken', rate: 7.82, bpu: 5.05, medium: 'air', note: 'Rapid open CV syllables (~5.1 b/syl) → ~39.5 bits/s' },
    { id: 'eu', name: 'Basque', kind: 'spoken', rate: 7.58, bpu: 5.15, medium: 'air', note: 'Language isolate hugging the exact ~39.0 bits/s curve' },
    { id: 'it', name: 'Italian', kind: 'spoken', rate: 7.36, bpu: 5.34, medium: 'air', note: 'Romance open-syllable stream → ~39.3 bits/s' },
    { id: 'fr', name: 'French', kind: 'spoken', rate: 7.18, bpu: 5.56, medium: 'air', note: 'Rich vowel inventory (~16 vowels) → ~39.9 bits/s' },
    { id: 'ko', name: 'Korean', kind: 'spoken', rate: 7.06, bpu: 5.52, medium: 'air', note: '3-way laryngeal stop contrasts → ~39.0 bits/s' },
    { id: 'fi', name: 'Finnish', kind: 'spoken', rate: 6.96, bpu: 5.58, medium: 'air', note: 'Phonemic vowel/consonant length → ~38.8 bits/s' },
    { id: 'tr', name: 'Turkish', kind: 'spoken', rate: 6.92, bpu: 5.66, medium: 'air', note: 'Agglutinative vowel-harmony chains → ~39.2 bits/s' },
    { id: 'ca', name: 'Catalan', kind: 'spoken', rate: 6.81, bpu: 5.79, medium: 'air', note: 'More coda consonants than Spanish → ~39.4 bits/s' },
    { id: 'sr', name: 'Serbian', kind: 'spoken', rate: 6.76, bpu: 5.72, medium: 'air', note: 'Pitch-accent Slavic stream → ~38.7 bits/s' },
    { id: 'hu', name: 'Hungarian', kind: 'spoken', rate: 6.52, bpu: 5.95, medium: 'air', note: 'Uralic case suffixes & long/short vowels → ~38.8 bits/s' },
    { id: 'en', name: 'English', kind: 'spoken', rate: 6.19, bpu: 6.59, medium: 'air', note: 'Heavy consonant clusters (strengths!) → ~40.8 bits/s' },
    { id: 'de', name: 'German', kind: 'spoken', rate: 6.08, bpu: 6.50, medium: 'air', note: 'Dense CCVCC syllables → ~39.5 bits/s' },
    { id: 'cmn', name: 'Mandarin', kind: 'spoken', rate: 5.38, bpu: 7.36, medium: 'air', note: '4 lexical tones pack high bits/syllable → ~39.6 bits/s' },
    { id: 'th', name: 'Thai', kind: 'spoken', rate: 4.96, bpu: 7.62, medium: 'air', note: '5 tones + vowel length contrasts → ~37.8 bits/s' },
    { id: 'yue', name: 'Cantonese', kind: 'spoken', rate: 5.12, bpu: 7.52, medium: 'air', note: '6 lexical tones + stop codas → ~38.5 bits/s' },
    { id: 'vi', name: 'Vietnamese', kind: 'spoken', rate: 5.22, bpu: 7.78, medium: 'air', note: '6 tones + dense monosyllabic morphemes → ~40.6 bits/s' },
    // Non-spoken human & animal comparators
    { id: 'sign', name: 'Sign language (ISN/ASL)', kind: 'human-alt', rate: 2.4, bpu: 15.6, medium: 'visual', note: 'Hands, location, motion & brow fire in parallel → ~37.5 bits/s!' },
    { id: 'silbo', name: 'Silbo Gomero whistle', kind: 'human-alt', rate: 4.5, bpu: 5.33, medium: 'air', note: 'Spanish compressed into 1 whistled F2 band across 3 km → ~24 bits/s' },
    { id: 'read', name: 'Silent print reading', kind: 'human-alt', rate: 4.5, bpu: 11.56, medium: 'fiber', note: '~270 wpm foveal saccades bypass vocal muscles → ~52 bits/s' },
    { id: 'kanzi', name: 'Kanzi lexigram board', kind: 'animal', rate: 1.4, bpu: 7.86, medium: 'visual', note: '384 visual symbols without recursive syntax → ~11 bits/s' },
    { id: 'whale', name: 'Sperm whale codas', kind: 'animal', rate: 4.0, bpu: 2.13, medium: 'water', note: '4-axis click-coda phonetic alphabet across 30 km → ~8.5 bits/s' },
    { id: 'bird', name: 'Nightingale song', kind: 'animal', rate: 5.5, bpu: 2.0, medium: 'air', note: '200 hierarchical song packages (non-semantic) → ~11 bits/s' },
    { id: 'bonobo', name: 'Wild bonobo calls', kind: 'animal', rate: 2.1, bpu: 4.38, medium: 'air', note: 'Compositional 2-call modifiers → ~9.2 bits/s' },
    { id: 'bee', name: 'Honeybee waggle dance', kind: 'animal', rate: 0.25, bpu: 7.2, medium: 'seismic', note: '10-km flower angle + distance vector per 4-s run → ~1.8 bits/s' }
  ];

  const MEDIA_SPECS = {
    air: { speed: 343, rangeM: 300, persist: '1.5 s (vanishes)', label: 'Airborne sound (343 m/s)' },
    water: { speed: 1500, rangeM: 30000, persist: '2–20 s in ocean canyon', label: 'Underwater acoustics (1,500 m/s)' },
    seismic: { speed: 250, rangeM: 10000, persist: '4 s ground / comb vibration', label: 'Substrate / Rayleigh wave (250 m/s)' },
    visual: { speed: 3e8, rangeM: 60, persist: 'Instant, requires line-of-sight', label: 'Optical gesture / sign (3×10⁸ m/s)' },
    chem: { speed: 1e-4, rangeM: 2, persist: '30 min evaporating trail', label: 'Chemical diffusion (0.1 mm/s)' },
    fiber: { speed: 2e8, rangeM: 4e7, persist: 'Millennia (clay/print/cloud)', label: 'Exosomatic print & optical fiber' }
  };

  const rateSlider = $('simRateSlider');
  const densSlider = $('simDensSlider');
  let activeSampleId = 'en';

  const quickIds = ['ja', 'es', 'en', 'cmn', 'vi', 'sign', 'silbo', 'read', 'whale', 'bonobo', 'bee'];
  $('langSamplePresets').innerHTML = quickIds.map(id => {
    const s = COUPE_SAMPLES.find(x => x.id === id);
    return '<button type="button" class="btn sm ghost" data-sample="' + s.id + '">' + esc(s.name) + '</button>';
  }).join('');

  $('langSamplePresets').addEventListener('click', ev => {
    const b = ev.target.closest('[data-sample]');
    if (!b) return;
    const s = COUPE_SAMPLES.find(x => x.id === b.dataset.sample);
    if (s) loadSample(s);
  });

  function loadSample(s) {
    activeSampleId = s.id;
    rateSlider.value = String(Math.min(12, Math.max(0.2, s.rate)));
    densSlider.value = String(Math.min(17, Math.max(0.4, s.bpu)));
    $('simMedium').value = s.medium;
    updateTradeoffLab(s);
  }

  function syncSliderCss(sl) {
    sl.style.setProperty('--attr-min', sl.min || 0);
    sl.style.setProperty('--attr-max', sl.max || 100);
    sl.style.setProperty('--control-value', sl.value);
  }

  function updateTradeoffLab(pickedSample) {
    syncSliderCss(rateSlider);
    syncSliderCss(densSlider);
    const rate = Number(rateSlider.value);
    const bpu = Number(densSlider.value);
    const medKey = $('simMedium').value;
    const med = MEDIA_SPECS[medKey] || MEDIA_SPECS.air;
    const bps = rate * bpu;

    const rateTxt = rate.toFixed(2) + ' units/s';
    const densTxt = bpu.toFixed(2) + ' bits/unit';
    $('simRateOut').textContent = rateTxt;
    $('simDensOut').textContent = densTxt;
    rateSlider.setAttribute('aria-valuetext', rateTxt);
    densSlider.setAttribute('aria-valuetext', densTxt);

    // Draw SVG scatter: X = rate (0..12.5 units/s), Y = bits/unit (0..17.5)
    const W = 960, H = 360, L = 66, R = 28, T = 24, B = 48;
    const xOf = u => L + (u / 12.5) * (W - L - R);
    const yOf = b => (H - B) - (b / 17.5) * (H - T - B);
    let out = '';

    // Grid
    for (let gx = 0; gx <= 12; gx += 2) {
      const x = xOf(gx);
      out += '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--line)" stroke-dasharray="3 3"/>';
      out += '<text x="' + x.toFixed(1) + '" y="' + (H - 26) + '" text-anchor="middle" font-size="11" fill="var(--ink-3)">' + gx + '/s</text>';
    }
    for (let gy = 0; gy <= 16; gy += 4) {
      const y = yOf(gy);
      out += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--line)"/>';
      out += '<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--ink-3)">' + gy + ' b</text>';
    }

    // Constant-bit-rate hyperbolas: 10 bits/s (animal ceiling) & 39.15 bits/s (human spoken universal) & ±1 SD band (34-44 b/s)
    function hyperbolaPath(targetBps) {
      const pts = [];
      for (let u = 1.6; u <= 12.4; u += 0.2) {
        const b = targetBps / u;
        if (b <= 17.3) pts.push([xOf(u), yOf(b)]);
      }
      return pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    }

    // Shaded 34..44 bits/s human cognitive corridor
    const upperPts = [], lowerPts = [];
    for (let u = 2.0; u <= 12.4; u += 0.25) {
      upperPts.push([xOf(u), yOf(Math.min(17.3, 44.2 / u))]);
      lowerPts.push([xOf(u), yOf(Math.min(17.3, 34.1 / u))]);
    }
    const bandPath = upperPts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + ' ' +
      lowerPts.reverse().map(p => 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + ' Z';
    out += '<path d="' + bandPath + '" fill="var(--c-net)" fill-opacity="0.10"/>';
    out += '<path d="' + hyperbolaPath(39.15) + '" fill="none" stroke="var(--c-net)" stroke-width="2.4" stroke-dasharray="6 4"/>';
    out += '<path d="' + hyperbolaPath(10.0) + '" fill="none" stroke="var(--c-make)" stroke-width="1.6" stroke-dasharray="4 4"/>';

    out += '<text x="' + xOf(9.9).toFixed(1) + '" y="' + (yOf(39.15 / 9.9) - 8).toFixed(1) + '" font-size="11.5" font-weight="700" fill="var(--c-net)">Universal ~39.15 bits/s human channel</text>';
    out += '<text x="' + xOf(9.8).toFixed(1) + '" y="' + (yOf(10 / 9.8) - 7).toFixed(1) + '" font-size="11" font-weight="600" fill="var(--c-make)">~10 bits/s non-human bio ceiling</text>';

    // Plot all 25 empirical points
    const labelSet = new Set(['ja', 'es', 'fr', 'en', 'cmn', 'th', 'vi', 'sign', 'silbo', 'read', 'kanzi', 'whale', 'bird', 'bonobo', 'bee']);
    COUPE_SAMPLES.forEach(s => {
      const x = xOf(s.rate), y = yOf(s.bpu);
      const col = s.kind === 'spoken' ? '#6b46c1' : (s.kind === 'human-alt' ? '#0ea5e9' : '#d97706');
      const rRad = s.id === activeSampleId ? 7.2 : 5.4;
      out += '<g class="sim-pt" data-sid="' + s.id + '" tabindex="0" role="button" aria-label="' + esc(s.name + ': ' + s.rate + ' units/s, ' + s.bpu + ' bits/unit, ' + (s.rate * s.bpu).toFixed(1) + ' bits/s') + '" style="cursor:pointer">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rRad + '" fill="' + col + '" stroke="var(--surface)" stroke-width="1.7"/>' +
        (labelSet.has(s.id) ? '<text x="' + (x + 8).toFixed(1) + '" y="' + (y + 3.5).toFixed(1) + '" font-size="10.8" font-weight="700" fill="var(--ink)">' + esc(s.name) + '</text>' : '') +
        '</g>';
    });

    // Live user crosshair
    const ux = xOf(rate), uy = yOf(bpu);
    out += '<circle cx="' + ux.toFixed(1) + '" cy="' + uy.toFixed(1) + '" r="9.5" fill="none" stroke="var(--crisis)" stroke-width="2.4"/>';
    out += '<line x1="' + (ux - 14).toFixed(1) + '" x2="' + (ux + 14).toFixed(1) + '" y1="' + uy.toFixed(1) + '" y2="' + uy.toFixed(1) + '" stroke="var(--crisis)" stroke-width="1.5"/>';
    out += '<line x1="' + ux.toFixed(1) + '" x2="' + ux.toFixed(1) + '" y1="' + (uy - 14).toFixed(1) + '" y2="' + (uy + 14).toFixed(1) + '" stroke="var(--crisis)" stroke-width="1.5"/>';

    out += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="11.5" fill="var(--ink-3)">Unit rate (syllables, signs, words or calls per second) — purple = 17 spoken languages · blue = sign/whistle/print · amber = animals</text>';
    $('langTradeoffSvg').innerHTML = out;

    const delay100m = 100 / med.speed;
    const delayStr = delay100m >= 60 ? X.plain(delay100m / 3600) + ' hr' : (delay100m >= 0.01 ? delay100m.toFixed(2) + ' s' : (delay100m * 1e6).toFixed(2) + ' µs');
    const cogZone = bps > 60
      ? 'Exceeds live auditory working memory (~39–52 b/s) — requires visual reading or silicon buffers!'
      : (bps >= 32 ? 'Inside the ~39.15 bits/s human language corridor (optimal working-memory chunking)' : 'Below full human speech rate — matches animal calls, whistles or slow noisy channels');

    $('langSimReadout').innerHTML =
      '<span><b>Live throughput: ' + bps.toFixed(1) + ' bits/s</b> (' + rate.toFixed(1) + '/s × ' + bpu.toFixed(1) + ' b) · ' +
      '<b>100-m transit delay:</b> ' + delayStr + ' via ' + esc(med.label) + ' · ' + esc(pickedSample ? pickedSample.note : cogZone) + '</span>' +
      '<span style="font-weight:700;color:' + (bps >= 32 && bps <= 56 ? 'var(--c-net)' : 'var(--ink-2)') + '">' +
      (bps >= 32 && bps <= 56 ? 'Human cognitive sweet spot' : (bps > 56 ? 'Above auditory speech ceiling' : 'Sub-speech bandwidth')) + '</span>';
  }

  rateSlider.addEventListener('input', () => { activeSampleId = ''; updateTradeoffLab(null); });
  densSlider.addEventListener('input', () => { activeSampleId = ''; updateTradeoffLab(null); });
  $('simMedium').addEventListener('change', () => updateTradeoffLab(null));
  $('langTradeoffSvg').addEventListener('click', ev => {
    const g = ev.target.closest('.sim-pt');
    if (!g) return;
    const s = COUPE_SAMPLES.find(x => x.id === g.dataset.sid);
    if (s) loadSample(s);
  });
  $('langTradeoffSvg').addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      const g = ev.target.closest('.sim-pt');
      if (g) {
        ev.preventDefault();
        const s = COUPE_SAMPLES.find(x => x.id === g.dataset.sid);
        if (s) loadSample(s);
      }
    }
  });

  /* ---------- 04. Hockett Design-Features & Compositionality Matrix ---------- */
  const HOCKETT_COLS = [
    'Intentional / audience-checked',
    'External semantic reference',
    'Arbitrary individual names',
    'Displacement (absent space/time)',
    'Vocal production learning',
    'Phonemic duality (sound->word)',
    'Compositional word order',
    'Unbounded recursion',
    '~200-ms turn-taking & gaze',
    'Multi-gen / exosomatic persistence'
  ];

  // 2 = Full, 1 = Proto / partial, 0 = Absent
  const HOCKETT_ROWS = [
    { slug: 'bacterial-quorum-autoinducer', name: 'Bacterial quorum sensing', tags: [], vals: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { slug: 'honeybee-waggle-vector-dance', name: 'Honeybee waggle dance', tags: ['names'], vals: [1, 2, 0, 2, 0, 0, 1, 0, 1, 0] },
    { slug: 'cephalopod-chromatophore-skin', name: 'Cuttlefish split-body skin', tags: [], vals: [2, 1, 0, 0, 0, 1, 1, 0, 1, 0] },
    { slug: 'babbler-phonemic-recombination', name: 'Babbler AB vs. BAB calls', tags: ['vocal', 'syntax'], vals: [1, 1, 0, 0, 1, 2, 1, 0, 1, 1] },
    { slug: 'japanese-tit-compositional-syntax', name: 'Japanese tit ABC-D syntax', tags: ['vocal', 'syntax'], vals: [1, 2, 0, 0, 2, 1, 2, 0, 1, 1] },
    { slug: 'nightingale-thrasher-hierarchy', name: 'Nightingale 200-song hierarchy', tags: ['vocal', 'syntax'], vals: [1, 0, 0, 0, 2, 2, 1, 0, 1, 1] },
    { slug: 'sperm-whale-coda-alphabet', name: 'Sperm whale 4-axis codas', tags: ['vocal', 'syntax'], vals: [2, 1, 1, 1, 2, 2, 1, 0, 2, 1] },
    { slug: 'dolphin-signature-whistles', name: 'Dolphin signature whistles', tags: ['vocal', 'names'], vals: [2, 2, 2, 2, 2, 1, 1, 0, 2, 1] },
    { slug: 'elephant-arbitrary-names-infrasound', name: 'African elephant vocal names', tags: ['vocal', 'names'], vals: [2, 2, 2, 2, 2, 1, 1, 0, 2, 1] },
    { slug: 'campbells-monkey-affixation', name: 'Campbell’s monkey -oo suffix', tags: ['syntax'], vals: [1, 2, 0, 1, 0, 1, 2, 0, 1, 0] },
    { slug: 'chimpanzee-intentional-gestures', name: 'Wild chimp ~70 gestures & bonobo calls', tags: ['syntax'], vals: [2, 2, 0, 1, 0, 1, 2, 0, 2, 1] },
    { slug: 'sapiens-spoken-universal-39bps', name: 'Human spoken language (~39.15 b/s)', tags: ['vocal', 'syntax', 'names'], vals: [2, 2, 2, 2, 2, 2, 2, 2, 2, 1] },
    { slug: 'nicaraguan-sign-language-genesis', name: 'Human sign language (ISN / ASL)', tags: ['syntax', 'names'], vals: [2, 2, 2, 2, 0, 2, 2, 2, 2, 1] },
    { slug: 'gutenberg-print-replication', name: 'Written alphabet, print & 2026 LLMs', tags: ['syntax', 'names'], vals: [2, 2, 2, 2, 1, 2, 2, 2, 1, 2] }
  ];

  function renderHockettMatrix(filterKey) {
    $('hockettHead').innerHTML = '<tr><th scope="col" style="text-align:start">Species / Modality</th>' +
      HOCKETT_COLS.map(c => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr>';

    const rows = HOCKETT_ROWS.filter(r => filterKey === 'all' || r.tags.includes(filterKey));
    $('hockettBody').innerHTML = rows.map(r => {
      const cells = r.vals.map(v => {
        const txt = v === 2 ? '● Full' : (v === 1 ? '◐ Proto' : '·');
        const aria = v === 2 ? 'Full feature' : (v === 1 ? 'Partial or proto-precursor' : 'Absent');
        return '<td><span class="hk-pill" data-lvl="' + v + '" aria-label="' + aria + '">' + txt + '</span></td>';
      }).join('');
      return '<tr><th scope="row"><button type="button" class="sto-paper" data-open-stage="' + esc(r.slug) + '" style="font-weight:700;text-decoration:none;color:var(--ink)">' +
        esc(r.name) + '</button></th>' + cells + '</tr>';
    }).join('');
  }

  document.querySelectorAll('[data-hk-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-hk-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      renderHockettMatrix(btn.dataset.hkFilter);
    });
  });
  $('hockettBody').addEventListener('click', ev => {
    const b = ev.target.closest('[data-open-stage]');
    if (b && BY_SLUG[b.dataset.openStage]) openStageModal(BY_SLUG[b.dataset.openStage]);
  });

  /* ---------- 06. Progressive-Enhanced Sortable 47-Row Table (modern-web-guidance: sortable-table & dynamic-sort) ---------- */
  const tbody = $('langTableBody');
  const sortTable = $('langSortTable');
  const sortStatus = $('langSortStatus');
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

  function buildInitialTableRows() {
    const sorted = ROWS.slice().sort((a, b) => b._t - a._t);
    tbody.innerHTML = sorted.map(r => {
      const col = GROUP_COLORS[r.lineage_group] || '#6b46c1';
      return '<tr data-slug="' + esc(r.slug) + '" data-group="' + esc(r.lineage_group) + '">' +
        '<th scope="row" data-value="' + esc(r.species_or_system) + '">' +
        '<button type="button" class="sto-paper" data-open-stage="' + esc(r.slug) + '" style="font-weight:700;text-decoration:none;color:var(--ink)">' +
        '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + col + ';margin-right:6px" aria-hidden="true"></span>' +
        esc(r.species_or_system) + '</button>' +
        '<div style="font-size:11.5px;font-weight:500;color:var(--ink-3);margin-top:2px">' + esc(r.milestone) + '</div></th>' +
        '<td class="num" data-value="' + r._t + '">' + esc(fmtAge(r._t)) + '</td>' +
        '<td class="num" data-value="' + r._spd + '">' + (r._spd >= 1e4 ? X.sci(r._spd) : X.plain(r._spd)) + '</td>' +
        '<td class="num" data-value="' + r._rng + '">' + esc(fmtDist(r._rng)) + ' · ' + esc(fmtSpan(r._per)) + '</td>' +
        '<td class="num" data-value="' + r._rep + '">' + r._rep.toLocaleString('en-US') + '</td>' +
        '<td class="num" data-value="' + r._scores[3] + '">' + (r._phon > 0 ? r._phon + ' el' : 'Graded') + ' (' + r._scores[3].toFixed(1) + ')</td>' +
        '<td class="num" data-value="' + r._scores[4] + '">d=' + (r._dep >= 7 ? r._dep + '+' : r._dep) + ' (' + r._scores[4].toFixed(1) + ')</td>' +
        '<td class="num" data-value="' + r._disp + '">' + esc(fmtSpan(r._disp)) + '</td>' +
        '<td class="num" data-value="' + r._bps + '">' + (r._bps >= 1000 ? X.sci(r._bps) : X.plain(r._bps)) + '</td>' +
        '<td class="num" data-value="' + r._scores[7] + '">' + (r._lyr > 0 ? X.plain(r._lyr) + ' yr' : 'Innate') + '</td>' +
        '<td class="num" data-value="' + r._aud + '">' + (r._turn > 0 ? Math.round(r._turn) + ' ms · ' : '') + X.sci(r._aud) + '</td>' +
        '<td class="num" data-value="' + r._w + '">' + X.watts(r._w) + '</td>' +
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
    const q = ($('langSearch').value || '').trim().toLowerCase();
    const grp = $('langGroupSel').value;
    let shown = 0;
    for (const tr of tbody.rows) {
      const r = BY_SLUG[tr.dataset.slug];
      const matchGrp = grp === 'all' || tr.dataset.group === grp;
      const hay = r ? (r.species_or_system + ' ' + r.milestone + ' ' + r.modality_channel + ' ' + r.combinatorial_tier + ' ' + r.syntax_tier + ' ' + r.reference_mode + ' ' + r.learning_mode + ' ' + r.plain_title).toLowerCase() : '';
      const ok = matchGrp && (!q || hay.includes(q));
      tr.hidden = !ok;
      if (ok) shown++;
    }
    sortStatus.textContent = shown + ' of ' + tbody.rows.length + ' communication stages shown';
  }
  $('langSearch').addEventListener('input', applyTableFilter);
  $('langGroupSel').addEventListener('change', applyTableFilter);
  tbody.addEventListener('click', ev => {
    const b = ev.target.closest('[data-open-stage]');
    if (b && BY_SLUG[b.dataset.openStage]) openStageModal(BY_SLUG[b.dataset.openStage]);
  });

  /* ---------- Stage Detail Modal (<dialog closedby="any">) ---------- */
  const modal = $('langStageModal');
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
      '<div><span class="eyebrow">' + esc(r.lineage_group) + ' · ' + esc(fmtAge(r._t)) + ' · Composite ' + r._comp + '/100</span>' +
      '<h1 id="langModalTitle" style="font-size:1.45rem;margin:4px 0 0">' + esc(r.plain_title) + '</h1>' +
      '<p style="margin:4px 0 0;font-size:14px;color:var(--ink-3)"><b>' + esc(r.species_or_system) + '</b> · ' + esc(r.milestone) + '</p></div>' +
      '<form method="dialog"><button value="close" class="btn sm ghost" autofocus aria-label="Close stage details">Close ✕</button></form></div>' +
      '<p style="font-size:15.5px;line-height:1.5;margin:0">' + esc(r.plain_text) + '</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:8px">' +
      DIMS.map((d, i) => '<div style="padding:8px 10px;border-radius:var(--r-md);background:var(--surface-2);font-size:13px">' +
        '<div style="font-weight:700;color:var(--ink-3);font-size:11px;text-transform:uppercase">' + (i + 1) + ' · ' + esc(d.short) + ' (' + r._scores[i].toFixed(1) + '/10)</div>' +
        '<div style="font-weight:700;color:var(--ink);margin-top:2px">' + esc(d.fmt(r)) + '</div></div>').join('') +
      '</div>' +
      '<p style="font-size:13px;color:var(--ink-2);margin:0"><b>Substrate:</b> ' + esc(r.substrate_architecture) + ' · <b>Pragmatics:</b> ' + esc(r.pragmatic_tier) + '<br>' +
      '<b>Sources:</b> ' + esc(r.source) + (r.note ? ' — ' + esc(r.note) : '') + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<a class="btn sm" href="journey.html#' + esc(r.epoch_id) + '">Visit stop on the Journey →</a>' +
      (inv ? '<a class="btn sm ghost" href="tree.html#' + esc(r.inv) + '">' + esc(inv.label) + ' in the Tree →</a>' : '') +
      '<a class="btn sm ghost" href="data.html#language10d">Open in Data Lab →</a></div></div>';
    if (modal.showModal) modal.showModal();
    else modal.setAttribute('open', '');
  }

  /* ---------- Init ---------- */
  renderDimCards();
  drawDeepTimeChart();
  renderPickers();
  drawRadarAndTable();
  updateTradeoffLab(COUPE_SAMPLES.find(x => x.id === 'en'));
  renderHockettMatrix('all');
  buildInitialTableRows();
})();
