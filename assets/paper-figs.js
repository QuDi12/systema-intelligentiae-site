// Figures for Papers 1 to 13 on research.html, drawn from the rows build.py copies out of data/ (assets/paperdata.js).
// X.paperFigureSection(id) returns the Figures section's HTML; X.paperFigures(id) draws it. Every SVG is drawn at its
// own pixel width (and redrawn when that changes), so labels keep their size on phones.
(function () {
  'use strict';
  const X = window.SIX, esc = X.esc, D = window.SI_PAPERDATA || {};
  const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
  const sig = (n, d) => +n.toPrecision(d || 2);
  const lg = Math.log10;
  const words = n => n >= 1e12 ? sig(n / 1e12, 3).toLocaleString('en-US') + ' trillion' : n >= 1e9 ? sig(n / 1e9, 3).toLocaleString('en-US') + ' billion' : n >= 1e6 ? sig(n / 1e6, 3).toLocaleString('en-US') + ' million' : sig(n, 3).toLocaleString('en-US');
  const times = r => r >= 1e6 ? X.sci(r) : sig(r, 2).toLocaleString('en-US');
  const pct = (a, b) => { const v = a / b * 100; return (v >= 10 ? sig(v, 3) : v >= 1 ? sig(v, 2) : sig(v, 1)) + '%'; };
  const T = (cls, x, y, s, anchor) => '<text class="' + cls + '" x="' + f1(x) + '" y="' + f1(y) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(s) + '</text>';
  const L = (cls, x1, y1, x2, y2) => '<line class="' + cls + '" x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '"/>';
  const ctx = document.createElement('canvas').getContext('2d'), bodyFont = getComputedStyle(document.body).fontFamily;
  const tw = (s, px) => { ctx.font = ((px || 6.7) > 6.5 ? '700 13px ' : '12.5px ') + bodyFont; return ctx.measureText(String(s)).width; };
  const wrap = (s, maxW, px) => { const out = []; let cur = ''; String(s).split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && tw(t, px || 6.6) > maxW) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; };
  const TL = (cls, x, y, lines, lh, anchor) => lines.map((l, i) => T(cls, x, y + i * (lh || 16), l, anchor)).join('');
  const yearsAgo = t => { const y = Math.round(t * 1e6); return y === 0 ? 'today' : y >= 1e6 ? sig(y / 1e6, 3) + ' million years ago' : y.toLocaleString('en-US') + ' years ago'; };

  /* ---------- shared chart: one dot per row on a log axis ---------- */
  function dotRows(W, o) {
    const Lm = 10, R = 12, x0 = Lm, x1 = W - R, x = v => x0 + (lg(v) - o.lo) / (o.hi - o.lo) * (x1 - x0);
    const step = W < 420 ? o.stepNarrow || 3 : o.step || 2, RH = 46, GH = 34, top = 30;
    let g = '', y = top, body = '';
    o.rows.forEach(r => {
      if (r.gap) {
        const a = x(r.gap[0]), b = x(r.gap[1]), lw = tw(r.label, 6.6), right = b + 8 + lw < W - 2, left = a - 8 - lw > 2, ym = right || left ? y + 16 : y + 30;
        body += '<path class="gapl" d="M' + f1(a) + ' ' + (ym - 5) + ' V' + (ym + 5) + ' M' + f1(a) + ' ' + ym + ' H' + f1(b) + ' M' + f1(b) + ' ' + (ym - 5) + ' V' + (ym + 5) + '"/>';
        body += right ? T('t', b + 8, ym + 4, r.label) : left ? T('t', a - 8, ym + 4, r.label, 'end') : T('t', x0, y + 14, r.label);
        y += right || left ? GH : GH + 12; return;
      }
      const lines = wrap(r.name, x1 - x0), cx = x(r.v), cy = y + 30 + (lines.length - 1) * 16;
      body += TL('t', x0, y + 14, lines) + L('trk', x0, cy, x1, cy);
      body += r.hollow ? '<circle class="hollow" cx="' + f1(cx) + '" cy="' + cy + '" r="6"/>' : '<circle class="' + r.cls + '" cx="' + f1(cx) + '" cy="' + cy + '" r="6.5"/>';
      body += cx + 12 + tw(r.val, 6.6) < W ? T('s', cx + 12, cy + 4.5, r.val) : T('s', cx - 12, cy + 4.5, r.val, 'end');
      y += RH + (lines.length - 1) * 16;
    });
    for (let p = Math.ceil(o.lo); p <= o.hi; p++) {
      if ((p - Math.ceil(o.lo)) % step) continue;
      const xx = x(Math.pow(10, p));
      g += L('grid', xx, 20, xx, y) + T('tk', xx, 13, o.tick ? o.tick(p) : '10' + X.sup(p), xx < 20 ? 'start' : xx > W - 20 ? 'end' : 'middle');
    }
    return { h: y + 4, svg: g + body };
  }

  /* ---------- paper 1: efficiency ladder ---------- */
  function p1Ladder() {
    const H = D.hw, k = 1.380649e-23, Tk = 300, limit = 1 / (k * Tk * Math.LN2);
    const e = key => H[key].efficiency_ops_per_j;
    const gapH100 = e('synapse') / e('h100'), gapDram = e('synapse') / e('dram');
    const rows = [
      { name: 'AI chip fetching off-chip memory (HBM3 DRAM)', v: e('dram'), cls: 'sil', key: 'dram' },
      { name: 'Top AI chip doing 16-bit maths (Nvidia H100)', v: e('h100'), cls: 'sil', key: 'h100' },
      { name: 'Next-gen AI chip (Nvidia B200)', v: e('b200'), cls: 'sil', key: 'b200' },
      { name: 'Laptop neural engine (Apple M4, 5 W)', v: e('m4'), cls: 'sil', key: 'm4' },
      { name: 'One local synapse in the brain’s cortex (0.01 pJ)', v: e('synapse'), cls: 'nerve', key: 'synapse' },
      { gap: [e('h100'), e('synapse')], label: times(gapH100) + '× more than H100 compute' },
      { gap: [e('dram'), e('synapse')], label: times(gapDram) + '× more than a DRAM fetch' },
      { name: 'Superconducting AQFP chip, counting 400× cooling', v: e('aqfp_wall'), cls: 'cold', key: 'aqfp_wall' },
      { name: 'Superconducting AQFP chip alone at 4.2 kelvin', v: e('aqfp_core'), cls: 'cold', key: 'aqfp_core' },
      { name: 'Landauer physical floor at 300 K (k·T·ln 2)', v: limit, hollow: true }
    ];
    rows.forEach(r => { if (!r.gap) r.val = X.sci(r.v); });
    const table = '<thead><tr><th scope="col">System</th><th scope="col">Operations per joule</th><th scope="col">What one operation is</th></tr></thead><tbody>' + rows.filter(r => !r.gap).map(r =>
      '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.v) + '</td><td>' + esc(r.key ? H[r.key].op_definition : 'Erasing one bit: k·T·ln 2 at 300 K') + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'A local brain synapse gets 71 times more events per joule than an H100 arithmetic unit — and 20,000 times more than an off-chip DRAM fetch.',
      sub: 'Each dot is how many operations one joule of energy buys across biological, silicon and cryogenic substrates. Each grid step is 100×. Pink: cortical synapse. Blue: room-temperature CMOS. Dark: 4.2 K superconducting logic.',
      aria: 'Operations per joule from HBM3 DRAM (' + X.sci(e('dram')) + ') and Nvidia H100 (' + X.sci(e('h100')) + ') to cortical synapses (' + X.sci(e('synapse')) + '), cooled AQFP (' + X.sci(e('aqfp_wall')) + ') and the Landauer limit.',
      draw: W => dotRows(W, { lo: 9, hi: 21, rows, step: 2, stepNarrow: 3 }),
      notes: [
        'Local postsynaptic current costs 0.01 pJ (10¹⁴ events/J, 70.9× above H100); amortising the whole 20 W human brain across 1.5×10¹⁴ synaptic events/s gives 0.133 pJ (7.5×10¹²/J, 5.3× above H100 and on par with Apple M4 at 7.6×10¹²/J).',
        'Wall-plug 4.2 K AQFP logic (1.79×10¹⁷/J) leads Apple M4 by 23,600×, Nvidia B200 by 39,800×, and Nvidia H100 by 127,000×.'
      ],
      src: 'the 33-substrate hardware benchmark table (cleaned_hardware_benchmarks.csv).',
      table
    };
  }

  /* ---------- paper 1: one metre ---------- */
  function p1Metre() {
    const H = D.hw, v = key => H[key].conduction_velocity_m_s, t = key => 1 / v(key);
    const fmt = s => s >= 1 ? sig(s, 2) + ' s' : s >= 1e-3 ? sig(s * 1e3, 2) + ' ms' : s >= 1e-6 ? sig(s * 1e6, 2) + ' µs' : sig(s * 1e9, 2) + ' ns';
    const rows = [
      { name: 'Calcium wave along a brain-cell branch', key: 'dendrite', cls: 'nerve' },
      { name: 'Dragonfly’s target-tracking nerve cell', key: 'dragonfly', cls: 'nerve' },
      { name: 'Squid giant nerve fibre, no insulation', key: 'squid', cls: 'nerve' },
      { name: 'Blue whale nerve, insulated with myelin', key: 'whale', cls: 'nerve' },
      { name: 'Copper wire inside an AI chip (H100)', key: 'h100', cls: 'sil' },
      { name: 'Light in an optical fibre', key: 'fibre', cls: 'sil' }
    ].map(r => Object.assign(r, { v: t(r.key), val: fmt(t(r.key)) }));
    const tick = p => ({ 0: '1 s', '-3': '1 ms', '-6': '1 µs', '-9': '1 ns' }[p] || '10' + X.sup(p) + ' s');
    const table = '<thead><tr><th scope="col">Signal</th><th scope="col">Speed (m/s)</th><th scope="col">Time to cross 1 m</th></tr></thead><tbody>' + rows.map(r =>
      '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(v(r.key)) + '</td><td class="n">' + fmt(r.v) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Across one metre, the fastest myelinated nerve takes ' + sig(t('whale') * 1e3, 2) + ' milliseconds; light in optical fibre takes ' + sig(t('fibre') * 1e9, 2) + ' nanoseconds.',
      sub: 'Transit time across one metre at each substrate’s measured propagation speed (ballistic and cable signals; passive molecular diffusion scales with distance squared).',
      aria: 'Time to cross one metre from dendritic calcium waves (' + fmt(t('dendrite')) + ') down to optical fibre (' + fmt(t('fibre')) + ').',
      draw: W => dotRows(W, { lo: -9, hi: 1, rows, step: 3, stepNarrow: 3, tick }),
      notes: [],
      src: 'the 33-substrate hardware benchmark table.',
      table
    };
  }

  /* ---------- paper 1 NEW fig 3: all 33 substrates length vs latency ---------- */
  function p1SpaceTime() {
    const A = (D.allHw || []).filter(r => r.len > 0 && r.t > 0);
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 230, PW = W - Lm - R;
      const x = len => Lm + (lg(len) - (-9)) / (3.3 - (-9)) * PW;
      const y = lat => top + (5 - lg(lat)) / (5 - (-12)) * h;
      let g = '';
      [-11, -8, -5, -2, 1, 4].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p) + 's', 'end');
      });
      [[-9, '1 nm'], [-6, '1 µm'], [-3, '1 mm'], [0, '1 m'], [3, '1 km']].forEach(([p, lbl]) => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // speed-of-light-in-fibre (2e8 m/s) and fast myelinated nerve (100 m/s) bounds
      g += '<path class="flat" d="M' + f1(x(1e-4)) + ' ' + f1(y(1e-4 / 2e8)) + ' L' + f1(x(1000)) + ' ' + f1(y(1000 / 2e8)) + '"/>';
      g += T('tk', x(100), y(100 / 2e8) - 6, 'Light in fibre (2×10⁸ m/s)', 'end');
      g += '<path class="flat" d="M' + f1(x(1e-6)) + ' ' + f1(y(1e-6 / 100)) + ' L' + f1(x(30)) + ' ' + f1(y(30 / 100)) + '"/>';
      g += T('tk', x(8), y(8 / 100) - 6, 'Myelinated nerve (100 m/s)', 'end');
      A.forEach(r => {
        const isBio = /Bio|Neural|Cell|Molecular/i.test(r.cat) && !/DNA Fountain/i.test(r.name);
        const cls = /Cryo|Supercond|Quantum|Photonic/i.test(r.cat) ? 'cold' : isBio ? 'nerve' : 'sil';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.len)) + '" cy="' + f1(y(r.t)) + '" r="5"><title>' + esc(r.name + ': L=' + X.sci(r.len) + ' m, τ=' + X.sci(r.t) + ' s') + '</title></circle>';
      });
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Substrate</th><th scope="col">Category</th><th scope="col">Length scale (m)</th><th scope="col">Total latency (s)</th><th scope="col">Ops per joule</th></tr></thead><tbody>' +
      A.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.cat) + '</td><td class="n">' + X.sci(r.len) + '</td><td class="n">' + X.sci(r.t) + '</td><td class="n">' + X.sci(r.eff) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Across all 33 benchmarked substrates, operational latency spans 14.8 orders of magnitude from 21 picoseconds to 3.8 hours.',
      sub: 'Every row of Table 1 plotted by physical size (horizontal) and total operation latency (vertical). Pink: biological cells and circuits. Blue: room-temperature silicon. Dark: photonic, quantum and 4.2 K superconducting hardware. Hover any dot for exact values.',
      aria: 'Log-log map of all 33 substrates spanning 1 nanometre to 1 kilometre and 2.13×10⁻¹¹ seconds to 1.36×10⁴ seconds, bounded below by optical and axonal propagation speeds.',
      draw,
      notes: [],
      src: 'all 33 rows of cleaned_hardware_benchmarks.csv.',
      table
    };
  }

  /* ---------- paper 2: where the neurons are (100% bars) ---------- */
  function p2Parts() {
    const C = D.cns, keys = ['dolphin', 'raven', 'mouse', 'human', 'elephant'];
    const name = { dolphin: 'Bottlenose dolphin', raven: 'Common raven', mouse: 'House mouse', human: 'Human', elephant: 'African elephant' };
    const rows = keys.map(k => { const c = C[k], tot = c.cortex_pallium_neurons + c.cerebellum_neurons + c.brainstem_rest_neurons; return { k, c, tot, cx: c.cortex_pallium_neurons / tot, cb: c.cerebellum_neurons / tot, rest: c.brainstem_rest_neurons / tot }; });
    const el = rows.find(r => r.k === 'elephant'), dol = rows.find(r => r.k === 'dolphin');
    const first = k => (k === 'raven' ? 'Pallium' : 'Cortex');
    const draw = W => {
      const Lm = 0, PW = W, RH = 78; let g = '', y = 0;
      rows.forEach(r => {
        const nw = tw(name[r.k], 6.6) + 8, two = nw + tw(words(r.c.total_neurons) + ' neurons', 6.4) > W;
        g += T('t', Lm, y + 15, name[r.k]) + (two ? T('s', Lm, y + 31, words(r.c.total_neurons) + ' neurons') : T('s', Lm + nw, y + 15, words(r.c.total_neurons) + ' neurons'));
        if (two) y += 16;
        let x = Lm;
        [['n3', r.cx], ['nerve', r.cb], ['n1', r.rest]].forEach(([cls, share]) => { const w = share * PW; g += '<rect class="seg ' + cls + '" x="' + f1(x) + '" y="' + (y + 24) + '" width="' + f1(Math.max(w, 0.5)) + '" height="24"/>'; x += w; });
        const pl = wrap(first(r.k) + ' ' + pct(r.cx, 1) + ' · Cerebellum ' + pct(r.cb, 1) + ' · Other ' + pct(r.rest, 1), W, 6.2);
        g += TL('s', Lm, y + 66, pl);
        y += RH + (pl.length - 1) * 16;
      });
      return { h: y - 6, svg: g };
    };
    const table = '<thead><tr><th scope="col">Animal</th><th scope="col">All neurons</th><th scope="col">Cortex or pallium</th><th scope="col">Cerebellum</th><th scope="col">Rest of brain</th></tr></thead><tbody>' + rows.map(r =>
      '<tr><td>' + esc(name[r.k]) + '</td><td class="n">' + words(r.c.total_neurons) + '</td><td class="n">' + words(r.c.cortex_pallium_neurons) + ' (' + pct(r.cx, 1) + ')</td><td class="n">' + words(r.c.cerebellum_neurons) + ' (' + pct(r.cb, 1) + ')</td><td class="n">' + words(r.c.brainstem_rest_neurons) + ' (' + pct(r.rest, 1) + ')</td></tr>').join('') + '</tbody>';
    return {
      say: 'An African elephant places ' + pct(el.cb, 1) + ' of its ' + words(el.c.total_neurons) + ' neurons in its cerebellum — while a raven puts 55% in its forebrain pallium.',
      sub: 'Each bar splits one species’ total brain neurons across associative forebrain (dark grey), cerebellum (pink) and brainstem/rest (light grey).',
      aria: 'Share of neurons in the cerebellum: dolphin ' + pct(dol.cb, 1) + ', raven ' + pct(rows[1].cb, 1) + ', mouse ' + pct(rows[2].cb, 1) + ', human ' + pct(rows[3].cb, 1) + ', elephant ' + pct(el.cb, 1) + '.',
      draw,
      notes: [
        'Terrestrial non-proboscidean mammals allocate ~70–80% of neurons to the cerebellum (human 80.2%), whereas cetaceans drop to 22.4–30.6% and the elephant rises to 97.5%.',
        'Elephant cerebral cortex (5.60 billion neurons) holds 3.27× more cortical neurons than rhesus macaque cortex (1.71 billion), while remaining below chimpanzee (6.20 billion) and human (16.3 billion).'
      ],
      src: 'the 54-species central-nervous-system table (cns_structural_evolution.csv).',
      table
    };
  }

  /* ---------- paper 2: packed tighter ---------- */
  function p2Density() {
    const C = D.cns, d = k => C[k].cortex_pallium_neurons / C[k].cortex_pallium_mass_g;
    const name = { parrot: 'African grey parrot', crow: 'New Caledonian crow', raven: 'Common raven', human: 'Human', dog: 'Domestic dog', pig: 'Domestic pig', orca: 'Killer whale', elephant: 'African elephant' };
    const groups = [['Birds (pallium)', ['parrot', 'crow', 'raven']], ['Mammals (cerebral cortex)', ['human', 'dog', 'pig', 'orca', 'elephant']]];
    const all = groups.flatMap(g => g[1]), max = Math.max.apply(null, all.map(d));
    const brain = k => { const g = C[k].total_brain_mass_g; return g >= 1000 ? sig(g / 1000, 2) + ' kg brain' : sig(g, 3) + ' g brain'; };
    const draw = W => {
      const VR = 92, PW = W - VR; let g = '', y = 0;
      groups.forEach(([head, ks]) => {
        g += T('gh', 0, y + 14, head.toUpperCase()); y += 24;
        ks.forEach(k => {
          const w = d(k) / max * PW;
          const nw = tw(name[k], 6.6) + 8, two = nw + tw(brain(k), 6.4) > W;
          g += T('t', 0, y + 13, name[k]) + (two ? T('s', 0, y + 29, brain(k)) : T('s', nw, y + 13, brain(k)));
          if (two) y += 16;
          g += '<rect class="nerve" x="0" y="' + (y + 20) + '" width="' + f1(Math.max(w, 1.5)) + '" height="16" rx="2"/>' + T('s', w + 8, y + 33, words(d(k)));
          y += 46;
        });
        y += 8;
      });
      return { h: y - 8, svg: g };
    };
    const table = '<thead><tr><th scope="col">Animal</th><th scope="col">Whole brain</th><th scope="col">Cortex or pallium</th><th scope="col">Forebrain neurons</th><th scope="col">Neurons per gram</th></tr></thead><tbody>' + all.map(k =>
      '<tr><td>' + esc(name[k]) + '</td><td class="n">' + sig(C[k].total_brain_mass_g, 3).toLocaleString('en-US') + ' g</td><td class="n">' + sig(C[k].cortex_pallium_mass_g, 3).toLocaleString('en-US') + ' g</td><td class="n">' + words(C[k].cortex_pallium_neurons) + '</td><td class="n">' + words(d(k)) + '</td></tr>').join('') + '</tbody>';
    const pig = C.pig, raven = C.raven;
    return {
      say: 'Gram for gram, a raven’s forebrain packs ' + Math.round(d('raven') / d('human')) + ' times as many neurons as a human cortex — and 3.9 times the total forebrain neurons of a pig.',
      sub: 'Neurons per gram across whole telencephalon (birds) and cerebral cortex (mammals), drawn on one linear scale starting at zero.',
      aria: 'Neurons per gram of cortex or pallium: parrot ' + words(d('parrot')) + ', crow ' + words(d('crow')) + ', raven ' + words(d('raven')) + ', human ' + words(d('human')) + ', pig ' + words(d('pig')) + '.',
      draw,
      notes: [
        'Whole-telencephalon density in the CSV is 1.22×10⁸/g for raven, 1.35×10⁸/g for New Caledonian crow and 1.56×10⁸/g for grey parrot (dissected songbird pallial sub-zones reach 2.78×10⁸/g in Olkowicz et al. 2016).',
        'A 14.5 g raven brain houses ' + words(raven.cortex_pallium_neurons) + ' forebrain neurons versus ' + words(pig.cortex_pallium_neurons) + ' in the 180 g adult pig row (3.87×; and 3.92× against Kazu et al.’s 64.2 g / 3.07×10⁸ cortical pig assay).'
      ],
      src: 'cns_structural_evolution.csv (54 species).',
      table
    };
  }

  /* ---------- paper 2 NEW fig 3: clade cellular scaling lines ---------- */
  function p2Grades() {
    const A = (D.allCns || []).filter(r => r.fmass > 0 && r.forebrain > 0 && /Aves|Mammalia|Primate|Hominini/i.test(r.clade));
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 230, PW = W - Lm - R;
      const x = m => Lm + (lg(m) - (-1)) / (4 - (-1)) * PW;
      const y = n => top + (11 - lg(n)) / (11 - 6.5) * h;
      let g = '';
      [7, 8, 9, 10, 11].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p), 'end');
      });
      [[-1, '0.1 g'], [0, '1 g'], [1, '10 g'], [2, '100 g'], [3, '1 kg'], [4, '10 kg']].forEach(([p, lbl]) => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // Empirical OLS lines from Paper 2: Birds (b=1.1600, a=7.9391), Primates (b=0.7727, a=7.8642), Non-primate mammals (b=0.6471, a=7.4879)
      const line = (a, b, m0, m1, cls) => '<path class="' + cls + '" d="M' + f1(x(m0)) + ' ' + f1(y(Math.pow(10, a + b * lg(m0)))) + ' L' + f1(x(m1)) + ' ' + f1(y(Math.pow(10, a + b * lg(m1)))) + '"/>';
      g += line(7.9391, 1.1600, 0.3, 12, 'neuline');
      g += line(7.8642, 0.7727, 4.5, 1400, 'digline');
      g += line(7.4879, 0.6471, 0.15, 4600, 'flat');
      A.forEach(r => {
        const isBird = /Aves/i.test(r.clade), isPrim = /Primate|Hominini/i.test(r.clade);
        const cls = isBird ? 'nerve' : isPrim ? 'sil' : 'hollow';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.fmass)) + '" cy="' + f1(y(r.forebrain)) + '" r="4.8"><title>' + esc(r.name + ': ' + sig(r.fmass, 3) + ' g forebrain, ' + words(r.forebrain) + ' neurons') + '</title></circle>';
      });
      g += T('t', x(9), y(Math.pow(10, 7.9391 + 1.16 * lg(9))) - 10, 'Birds (slope 1.16)', 'end');
      g += T('t', x(900), y(Math.pow(10, 7.8642 + 0.7727 * lg(900))) - 10, 'Primates & hominins (0.77)', 'end');
      g += T('s', x(2500), y(Math.pow(10, 7.4879 + 0.6471 * lg(2500))) + 18, 'Other mammals (0.65)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Clade</th><th scope="col">Taxa (N)</th><th scope="col">Slope ± SE</th><th scope="col">Intercept</th><th scope="col">R²</th></tr></thead><tbody>' +
      '<tr><td>Birds (pallium)</td><td class="n">6</td><td class="n">1.1600 ± 0.1674</td><td class="n">7.9391</td><td class="n">0.9231</td></tr>' +
      '<tr><td>Primates &amp; hominins (all)</td><td class="n">15</td><td class="n">0.7727 ± 0.0271</td><td class="n">7.8642</td><td class="n">0.9843</td></tr>' +
      '<tr><td>Primates (living only, no fossil imputation)</td><td class="n">5</td><td class="n">0.7897 ± 0.0313</td><td class="n">7.8500</td><td class="n">0.9953</td></tr>' +
      '<tr><td>Non-primate mammals (cortex)</td><td class="n">16</td><td class="n">0.6471 ± 0.0331</td><td class="n">7.4879</td><td class="n">0.9646</td></tr></tbody>';
    return {
      say: 'Birds, primates and other mammals follow three separate neuron-packing power laws across four orders of forebrain mass.',
      sub: 'Forebrain mass (g) versus forebrain neuron count across all 37 birds, primates and non-primate mammals in the dataset, with exact ordinary-least-squares lines (ΔAIC = +44.1 on the same 43-vertebrate sample).',
      aria: 'Log-log plot of forebrain neurons against forebrain mass showing birds rising with slope 1.16 above primates (slope 0.77) and non-primate mammals (slope 0.65).',
      draw,
      notes: [],
      src: 'cns_structural_evolution.csv (6 birds, 15 primates + hominins, 16 non-primate mammals).',
      table
    };
  }

  /* ---------- paper 3: waiting makes you right ---------- */
  const fmtDur = s => s >= 3600 ? sig(s / 3600, 2) + ' h' : s >= 60 ? sig(s / 60, 2) + ' min' : s >= 0.1 ? sig(s, 2) + ' s' : sig(s * 1e3, 2) + ' ms';
  function p3Waiting() {
    const rows = (D.delib || []).filter(r => r.fa != null && r.da != null);
    const draw = W => {
      const Lm = 10, R = 14, x0 = Lm, x1 = W - R, x = pctVal => x0 + (pctVal / 100) * (x1 - x0);
      let g = '', y = 30, body = '';
      rows.forEach(r => {
        const isSil = /Silicon/i.test(r.cat), cls = isSil ? 'sil' : 'nerve';
        const label = r.name + ' (' + fmtDur(r.ft) + ' → ' + fmtDur(r.dt) + ')';
        const lines = wrap(label, x1 - x0), cy = y + 30 + (lines.length - 1) * 16;
        const xa = x(r.fa), xb = x(r.da);
        body += TL('t', x0, y + 14, lines) + L('trk', x0, cy, x1, cy);
        body += L('gapl', xa + 6, cy, Math.max(xa + 6, xb - 8), cy);
        if (xb - xa > 14) body += '<polygon points="' + f1(xb - 7) + ',' + (cy - 3.8) + ' ' + f1(xb - 1) + ',' + cy + ' ' + f1(xb - 7) + ',' + (cy + 3.8) + '" fill="currentColor" opacity="0.55"/>';
        body += '<circle class="hollow" cx="' + f1(xa) + '" cy="' + cy + '" r="5.5"/>';
        body += '<circle class="' + cls + '" cx="' + f1(xb) + '" cy="' + cy + '" r="6.5"/>';
        const valTxt = sig(r.fa, 3) + '% → ' + sig(r.da, 3) + '%';
        body += xb + 11 + tw(valTxt, 6.6) < W ? T('s', xb + 11, cy + 4.5, valTxt) : xa - 11 - tw(valTxt, 6.6) > 0 ? T('s', xa - 11, cy + 4.5, valTxt, 'end') : T('s', x1, cy - 9, valTxt, 'end');
        y += 48 + (lines.length - 1) * 16;
      });
      [0, 25, 50, 75, 100].forEach(p => {
        const xx = x(p);
        g += L('grid', xx, 20, xx, y) + T('tk', xx, 13, p + '%', p === 0 ? 'start' : p === 100 ? 'end' : 'middle');
      });
      return { h: y + 4, svg: g + body };
    };
    const table = '<thead><tr><th scope="col">System &amp; task</th><th scope="col">Fast time</th><th scope="col">Fast accuracy</th><th scope="col">Deliberative time</th><th scope="col">Deliberative accuracy</th><th scope="col">Study</th></tr></thead><tbody>' +
      rows.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + fmtDur(r.ft) + '</td><td class="n">' + sig(r.fa, 3) + '%</td><td class="n">' + fmtDur(r.dt) + '</td><td class="n">' + sig(r.da, 3) + '%</td><td>' + esc(r.src) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Across all 10 paired experiments — from fruit flies, rats and crows to ant quorums, humans and reasoning AI — pausing longer lifts accuracy on the exact same task.',
      sub: 'Hollow circle: fast response. Filled circle: deliberative response on the identical benchmark (pink: nervous systems and colonies; blue: silicon AI).',
      aria: 'Accuracy before and after pausing across 10 paired biological and AI experiments, with 10 out of 10 showing positive accuracy gains.',
      draw,
      notes: [
        'All 10 paired benchmarks show positive accuracy gains (sign test p = 9.8×10⁻⁴), including Taylor et al.’s (2007) New Caledonian crow metatool inspection (3.9 s → 29.6 s, 0% → 57.1% spontaneous first-trial success).'
      ],
      src: 'deliberation_speed_accuracy_energy.csv (10 paired speed-accuracy curves).',
      table
    };
  }

  /* ---------- paper 3: energy per decision ---------- */
  function p3Energy() {
    const all = D.delib || [];
    const pickRow = re => all.find(r => re.test(r.name));
    const ant = pickRow(/Trap-jaw/), fly = pickRow(/Blowfly/), bee = pickRow(/Bumblebee/), rat = pickRow(/^Rat /),
      mac = pickRow(/Macaque/), crow = pickRow(/New Caledonian/), col = pickRow(/Rock ant/),
      hFast = pickRow(/perceptual/), hBat = pickRow(/System-1/), hMath = pickRow(/competition math/),
      o1 = pickRow(/OpenAI o1/), r1 = pickRow(/DeepSeek-R1/), swarm = pickRow(/Honeybee scout/);
    const eOf = r => r ? (r.de != null ? r.de : r.fe) : null;
    const tOf = r => r ? (r.dt != null ? r.dt : r.ft) : null;
    const list = [
      { label: 'Trap-jaw ant hair-trigger reflex', r: ant, cls: 'nerve' },
      { label: 'Blowfly gyroscopic wing reflex', r: fly, cls: 'nerve' },
      { label: 'Bumblebee careful flower choice', r: bee, cls: 'nerve' },
      { label: 'Rat one-second click accumulation', r: rat, cls: 'nerve' },
      { label: 'Macaque accurate visual search', r: mac, cls: 'nerve' },
      { label: 'New Caledonian crow 30 s tool inspection', r: crow, cls: 'nerve' },
      { label: 'Human cautious perceptual choice', r: hFast, cls: 'nerve' },
      { label: 'Rock-ant colony 9.4 h nest quorum', r: col, cls: 'nerve' },
      { label: 'Human 18 s bat-and-ball reflection', r: hBat, cls: 'nerve' },
      { label: 'Human 10 min competition maths problem (20 W)', r: hMath, cls: 'nerve' },
      { label: 'OpenAI o1 2 min maths reasoning (8×H100, 5.6 kW)', r: o1, cls: 'sil' },
      { gap: [eOf(hMath), eOf(o1)], label: times(eOf(o1) / eOf(hMath)) + '× human maths energy (1.75 orders)' },
      { label: 'DeepSeek-R1 2.5 min maths reasoning (8×H100, 5.6 kW)', r: r1, cls: 'sil' },
      { label: 'Honeybee swarm 16 h cavity decision (20 W cluster)', r: swarm, cls: 'nerve' }
    ].filter(x => x.gap || (x.r && eOf(x.r) > 0));
    const rows = list.map(x => x.gap ? x : { name: x.label, v: eOf(x.r), cls: x.cls, val: X.sci(eOf(x.r)) + ' J', raw: x.r });
    const gapMath = o1 && hMath ? Math.round(eOf(o1) / eOf(hMath)) : 56;
    const table = '<thead><tr><th scope="col">Decision</th><th scope="col">Time</th><th scope="col">Active power</th><th scope="col">Energy per decision</th><th scope="col">Study</th></tr></thead><tbody>' +
      rows.filter(r => !r.gap).map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + fmtDur(tOf(r.raw)) + '</td><td class="n">' + X.watts(r.raw.w) + '</td><td class="n">' + X.sci(r.v) + ' J</td><td>' + esc(r.raw.src) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'On competition maths problems, an 8×H100 AI reasoning run spends ' + gapMath + ' to 70 times as much energy as a human brain (672–840 kJ vs 12 kJ).',
      sub: 'Total energy per reflex or deliberation (active power × decision duration) across 14 orders of magnitude from nanojoules to megajoules.',
      aria: 'Energy per decision from trap-jaw ant reflex up to human competition math (1.2×10⁴ J), OpenAI o1 (6.72×10⁵ J, 56× human), DeepSeek-R1 (8.4×10⁵ J, 70× human) and honeybee swarm (1.15×10⁶ J).',
      draw: W => dotRows(W, { lo: -8, hi: 7, rows, step: 3, stepNarrow: 3, tick: p => '10' + X.sup(p) + ' J' }),
      notes: [
        'Standardised on an 8×H100 node (8 × 700 W = 5.60 kW TDP): 120 s = 672 kJ (~82 J/token) for OpenAI o1 and 150 s = 840 kJ for DeepSeek-R1, versus 600 s × 20 W = 12.0 kJ for a human solver.'
      ],
      src: 'deliberation_speed_accuracy_energy.csv.',
      table
    };
  }

  /* ---------- paper 3 NEW fig 3: log-odds accuracy gain vs thinking-time ratio ---------- */
  function p3LogOdds() {
    const pairs = (D.delib || []).filter(r => r.fa > 0 && r.da < 100 && r.ft > 0 && r.dt > 0).map(r => {
      const pf = r.fa / 100, pd = r.da / 100;
      return { name: r.name, cat: r.cat, ratio: r.dt / r.ft, dlo: Math.log(pd / (1 - pd)) - Math.log(pf / (1 - pf)), de: (r.de || 0) - (r.fe || 0) };
    });
    const draw = W => {
      const Lm = 48, R = 18, top = 20, h = 210, PW = W - Lm - R;
      const x = rt => Lm + lg(rt) / 3.2 * PW;
      const y = dlo => top + (4.2 - dlo) / 4.2 * h;
      let g = '';
      [0, 1, 2, 3, 4].forEach(v => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '+' + v, 'end');
      });
      [[1, '1×'], [10, '10×'], [100, '100×'], [1000, '1,000×']].forEach(([v, lbl]) => {
        const xx = x(v);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // OLS fit: dlo = 0.5725 + 0.5395 * ln(ratio)
      const xA = 1.5, xB = 1400;
      g += '<path class="digline" d="M' + f1(x(xA)) + ' ' + f1(y(0.5725 + 0.5395 * Math.log(xA))) + ' L' + f1(x(xB)) + ' ' + f1(y(0.5725 + 0.5395 * Math.log(xB))) + '"/>';
      pairs.forEach(p => {
        const cls = /Silicon/i.test(p.cat) ? 'sil' : 'nerve';
        g += '<circle class="' + cls + '" cx="' + f1(x(p.ratio)) + '" cy="' + f1(y(p.dlo)) + '" r="5.5"><title>' + esc(p.name + ': ' + sig(p.ratio, 3) + '× longer, +' + p.dlo.toFixed(2) + ' log-odds') + '</title></circle>';
      });
      g += T('s', x(900), y(0.5725 + 0.5395 * Math.log(900)) - 10, 'OLS slope 0.54 (R² = 0.67)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Paired experiment</th><th scope="col">Time multiplier (T_slow ÷ T_fast)</th><th scope="col">Log-odds accuracy gain (nats)</th><th scope="col">Extra energy spent (J)</th></tr></thead><tbody>' +
      pairs.map(p => '<tr><td>' + esc(p.name) + '</td><td class="n">' + sig(p.ratio, 3) + '×</td><td class="n">+' + p.dlo.toFixed(2) + '</td><td class="n">' + X.sci(p.de) + ' J</td></tr>').join('') + '</tbody>';
    return {
      say: 'Multiplying deliberation time yields a systematic log-odds accuracy gain (slope 0.54 ± 0.14, R² = 0.67) across brains, swarms and silicon.',
      sub: 'Horizontal axis: how many times longer the deliberative mode thinks than the fast mode. Vertical axis: gain in log-odds of a correct answer across the 9 interior probability pairs.',
      aria: 'Scatter and regression line of log-odds accuracy gain against time ratio across 9 paired biological and AI experiments, rising with slope 0.54 and R² = 0.67.',
      draw,
      notes: [],
      src: 'ordinary least squares on the paired rows of deliberation_speed_accuracy_energy.csv.',
      table
    };
  }

  /* ---------- paper 4: more, but shorter (mirrored bars) ---------- */
  function p4Mirror() {
    const M = D.media, keys = ['clay', 'rag', 'pulp', 'tape', 'hdd', 'flash'];
    const name = { clay: 'Clay tablets and carved stone', rag: 'Rag-paper books', pulp: 'Modern wood-pulp paper', tape: 'Magnetic archival tape', hdd: 'Hard disk drives', flash: '3D NAND flash SSDs' };
    const cls = { clay: 'exo', rag: 'exo', pulp: 'exo', tape: 'sil', hdd: 'sil', flash: 'sil' };
    const life = v => (v >= 100 ? sig(v, 2).toLocaleString('en-US') : sig(v, 2)) + ' yrs';
    const draw = W => {
      const VW = W < 480 ? 52 : 70, cx = W / 2, half = cx - VW - 4;
      const bL = v => (lg(v) - 9) / (24 - 9) * half, bR = v => lg(v) / 4 * half;
      let g = T('t', cx - 6, 14, 'Amount stored', 'end') + T('t', cx + 6, 14, 'How long it lasts', 'start') +
        T('tk', cx - 6, 30, 'worldwide, 2026', 'end') + T('tk', cx + 6, 30, 'with no upkeep', 'start');
      let y = 44;
      keys.forEach(k => {
        const m = M[k], a = bL(m.bits), b = bR(m.life);
        g += T('s', cx, y + 13, name[k], 'middle');
        g += '<rect class="' + cls[k] + '" x="' + f1(cx - 2 - a) + '" y="' + (y + 20) + '" width="' + f1(Math.max(a, 1.5)) + '" height="16" rx="2"/>';
        g += '<rect class="' + cls[k] + '" x="' + f1(cx + 2) + '" y="' + (y + 20) + '" width="' + f1(Math.max(b, 1.5)) + '" height="16" rx="2"/>';
        g += T('s', cx - 2 - a - 6, y + 33, X.sci(m.bits), 'end') + T('s', cx + 2 + b + 6, y + 33, life(m.life)) + L('ax', cx, y + 18, cx, y + 38);
        y += 46;
      });
      return { h: y + 2, svg: g };
    };
    const first = M.clay, last = M.flash;
    const table = '<thead><tr><th scope="col">Medium</th><th scope="col">Bits stored worldwide, 2026</th><th scope="col">Unpowered lifetime (yr)</th><th scope="col">Bits per cm³</th></tr></thead><tbody>' + keys.map(k =>
      '<tr><td>' + esc(name[k]) + '</td><td class="n">' + X.sci(M[k].bits) + '</td><td class="n">' + sig(M[k].life, 3).toLocaleString('en-US') + '</td><td class="n">' + X.sci(M[k].density) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Each newer medium stores vastly more bits, and forgets much sooner without electricity.',
      sub: 'Left: bits stored worldwide in 2026 (log scale). Right: mean unpowered physical retention in years (log scale). Across tape, hard disks and flash (1.20×10²³ bits), the capacity-weighted unpowered mean is 8.30 years (9.96×10²³ bit-years).',
      aria: 'Clay and stone hold ' + X.sci(first.bits) + ' bits lasting ' + first.life.toLocaleString('en-US') + ' years, while flash SSDs hold ' + X.sci(last.bits) + ' bits lasting ' + last.life + ' years unpowered.',
      draw,
      notes: [
        'Sustaining the 15-zettabyte (1.20×10²³-bit) digital stock beyond its 8.30-year unpowered horizon requires 20.0 GW of continuous maintenance power (9.0 GW storage scrubbing + 11.0 GW DRAM refresh).'
      ],
      src: 'paper0_memory_persistence_ledger.csv.',
      table
    };
  }

  /* ---------- paper 4: the brain stopped growing; the library did not ---------- */
  function p4Library() {
    const Hm = D.hominins, E = X.E.filter(e => e.t <= 3.5 && e.mexo > 0), now = X.E[X.N - 1];
    const human = Hm.find(h => /Modern Human/i.test(h[0])), ardi = Hm.find(h => /Ardi/i.test(h[0]));
    const yrs = t => Math.max(t * 1e6, 1);
    const draw = W => {
      const Lm = W < 480 ? 46 : 58, R = 14, PW = W - Lm - R, x = t => Lm + (lg(5e6) - lg(yrs(t))) / lg(5e6) * PW;
      const st = wrap('Bits kept outside bodies (each step up is 10× more)', W - Lm, 6.6), t1 = 22, h1 = 130, t2 = t1 + h1 + 52 + (st.length - 1) * 16, h2 = 180, y1 = g => t1 + h1 - g / 1800 * h1, y2 = b => t2 + h2 - (lg(b) - 3) / 24 * h2;
      const ticks = (W < 480 ? [[1, '1 Ma'], [0.01, '10 ka'], [1e-4, '100 yrs'], [0, '2026']] : [[1, '1 Ma'], [0.1, '100 ka'], [0.01, '10 ka'], [0.001, '1 ka'], [1e-4, '100 yrs'], [1e-5, '10 yrs'], [0, '2026']]);
      let g = T('t', Lm, t1 - 8, 'Brain size of human ancestors (grams)') + TL('t', Lm, t2 - 8 - (st.length - 1) * 16, st);
      [0, 500, 1000, 1500].forEach(v => { g += L('grid', Lm, y1(v), W - R, y1(v)) + T('tk', Lm - 6, y1(v) + 4, v.toLocaleString('en-US'), 'end'); });
      [3, 9, 15, 21].forEach(p => { g += L('grid', Lm, y2(Math.pow(10, p)), W - R, y2(Math.pow(10, p))) + T('tk', Lm - 6, y2(Math.pow(10, p)) + 4, '10' + X.sup(p), 'end'); });
      ticks.forEach(([t, lbl]) => { const xx = x(t); g += L('grid', xx, t1, xx, t1 + h1) + L('grid', xx, t2, xx, t2 + h2) + T('tk', xx, t2 + h2 + 16, lbl, xx > W - 30 ? 'end' : 'middle'); });
      g += L('ax', Lm, t1 + h1, W - R, t1 + h1) + L('ax', Lm, t2 + h2, W - R, t2 + h2);
      g += '<path class="flat" d="M' + f1(x(human[1])) + ' ' + f1(y1(human[2])) + ' H' + f1(x(0)) + '"/>';
      Hm.forEach(h => { g += '<circle class="nerve" cx="' + f1(x(h[1])) + '" cy="' + f1(y1(h[2])) + '" r="4.5"/>'; });
      g += T('s', x(ardi[1]) - 4, y1(ardi[2]) + 20, 'Ardi, ' + ardi[2] + ' g, ' + yearsAgo(ardi[1]).replace(' years ago', '').replace(' million', ' Ma'));
      g += T('s', x(0), y1(human[2]) - 9, 'Modern humans, ' + human[2].toLocaleString('en-US') + ' g', 'end');
      g += '<path class="exoline" d="' + E.map((e, i) => (i ? 'L' : 'M') + f1(x(e.t)) + ' ' + f1(y2(e.mexo))).join(' ') + '"/>';
      E.forEach(e => { g += '<circle class="exo" cx="' + f1(x(e.t)) + '" cy="' + f1(y2(e.mexo)) + '" r="3"/>'; });
      g += T('s', x(0) - 4, y2(now.mexo) - 12, 'Today: ' + X.sci(now.mexo) + ' bits', 'end');
      return { h: t2 + h2 + 24, svg: g };
    };
    const table = '<thead><tr><th scope="col">Human ancestor or moment</th><th scope="col">When</th><th scope="col">Brain mass or outside bits</th></tr></thead><tbody>' + Hm.map(h =>
      '<tr><td>' + esc(h[0]) + '</td><td class="n">' + yearsAgo(h[1]) + '</td><td class="n">' + h[2].toLocaleString('en-US') + ' g</td></tr>').join('') +
      E.map(e => '<tr><td>' + esc(X.titleOf(X.IDX[e.id])) + '</td><td class="n">' + yearsAgo(e.t) + '</td><td class="n">' + X.sci(e.mexo) + ' bits</td></tr>').join('') + '</tbody>';
    return {
      say: 'Hominin brain size plateaued around 1,500 grams while external cultural memory climbed 18 orders of magnitude.',
      sub: 'Top: brain mass of all 11 hominin taxa in cns_structural_evolution.csv. Bottom: external stored bits across the 68-moment census on a shared log-time axis.',
      aria: 'Brain size rises from ' + ardi[2] + ' g to ' + human[2].toLocaleString('en-US') + ' g and plateaus, while external memory climbs to ' + X.sci(now.mexo) + ' bits in 2026.',
      draw, timeKey: true,
      notes: [],
      src: 'cns_structural_evolution.csv (11 hominin rows) and the ' + X.N + '-moment census.',
      table
    };
  }

  /* ---------- paper 4 NEW fig 3: volumetric storage density ladder ---------- */
  function p4Density() {
    const M = D.media;
    const rows = [
      { name: 'Bulk inscribed clay tablets & carved stone', v: M.clay.density, cls: 'exo' },
      { name: 'Engraved Blombos ochre plaque (~75 ka)', v: 75, cls: 'exo' },
      { name: 'Printed rag-paper books (Gutenberg era)', v: M.rag.density, cls: 'exo' },
      { name: 'Magnetic archival tape (LTO Ultrium)', v: M.tape.density, cls: 'sil' },
      { name: 'Enterprise hard disk drives (HDD)', v: M.hdd.density, cls: 'sil' },
      { name: '3D NAND flash solid-state drives (SSD)', v: M.flash.density, cls: 'sil' },
      { gap: [M.clay.density, M.flash.density], label: times(M.flash.density / M.clay.density) + '× denser from clay to flash' },
      { name: 'Experimental synthetic DNA Fountain (Erlich & Zielinski 2017)', v: 2.32e18, cls: 'cold' },
      { name: 'Anhydrous duplex chromosomal B-DNA packing limit', v: M.dna ? M.dna.density : 2.4e21, hollow: true }
    ];
    rows.forEach(r => { if (!r.gap) r.val = X.sci(r.v) + ' bits/cm³'; });
    const table = '<thead><tr><th scope="col">Storage medium</th><th scope="col">Volumetric density (bits per cm³)</th></tr></thead><tbody>' +
      rows.filter(r => !r.gap).map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.v) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Deployed human storage media compressed information 15 orders of magnitude from clay tablets (0.23 bits/cm³) to 3D NAND flash (1.8×10¹⁴ bits/cm³) — and 19 orders to synthetic DNA.',
      sub: 'Bits packed into one cubic centimetre of physical volume, from incised stone and clay up to 200-layer flash dies, DNA Fountain droplets and chromosomal B-DNA.',
      aria: 'Volumetric density ladder from 0.23 bits per cm³ in clay tablets to 8,000 in rag paper, 1.8×10¹⁴ in flash SSDs, 2.32×10¹⁸ in experimental DNA Fountain and 2.4×10²¹ in chromosomal DNA.',
      draw: W => dotRows(W, { lo: -1, hi: 22, rows, step: 3, stepNarrow: 4 }),
      notes: [],
      src: 'paper0_memory_persistence_ledger.csv and Erlich & Zielinski (2017, 215 PB/g at 1.35 g/cm³).',
      table
    };
  }

  /* ---------- paper 5: the group-size ladder ---------- */
  const STAGE = [
    ['Hunter-Gatherer', 'Forager bands and clans', 'Speech, fireside stories, ochre and beads'],
    ['Neolithic', 'First farming villages', 'Speech, clay counting tokens, shrines'],
    ['Chiefdom', 'Chiefdoms', 'Stamp seals and tally tokens'],
    ['City-State', 'First cities and states', 'Writing on clay tablets and papyrus'],
    ['Empire', 'Empires such as Rome and Han China', 'Roads and relay riders, coins, paper archives'],
    ['Industrial', 'Industrial nations', 'Telegraph cables, railways, daily newspapers'],
    ['Multilateral', 'Worldwide institutions', 'Satellites, radio and TV, mainframe computers'],
    ['8.1-Billion', 'Today’s planet-wide civilization', 'Optical fibre, satellites, phones, the internet']
  ];
  function p5Ladder() {
    const G = D.groups.map(g => { const s = STAGE.find(s => g.name.indexOf(s[0]) >= 0) || [g.name, g.name, g.channel]; return Object.assign({ plain: s[1], store: s[2] }, g); });
    const draw = W => {
      const VR = 120, PW = W - VR, x = v => lg(v) / 10 * PW; let g = '', y = 26;
      const tks = W < 480 ? [[0, '1'], [4, '10,000'], [8, '100 million']] : [[0, '1'], [2, '100'], [4, '10,000'], [6, '1 million'], [8, '100 million'], [10, '10 billion']];
      G.forEach(r => {
        const nl = wrap(r.plain, W, 6.6), sl = wrap(yearsAgo(r.t).replace(/^today$/, 'Today') + ' · ' + r.store, W, 6.2), dy = (nl.length + sl.length - 2) * 16;
        g += TL('t', 0, y + 13, nl) + TL('s', 0, y + 30 + (nl.length - 1) * 16, sl);
        g += '<rect class="grp" x="0" y="' + (y + 38 + dy) + '" width="' + f1(x(r.size)) + '" height="14" rx="2"/>' + T('s', x(r.size) + 8, y + 50 + dy, words(r.size) + ' people');
        y += 66 + dy;
      });
      let a = '';
      tks.forEach(([p, lbl]) => { const xx = p / 10 * PW; a += L('grid', xx, 18, xx, y - 8) + T('tk', xx, 12, lbl, p === 0 ? 'start' : 'middle'); });
      return { h: y - 6, svg: a + g };
    };
    const first = G[0], last = G[G.length - 1];
    const table = '<thead><tr><th scope="col">Stage</th><th scope="col">When</th><th scope="col">Group size</th><th scope="col">Coordination &amp; memory channel</th><th scope="col">Total bio + outside memory (bits)</th></tr></thead><tbody>' + G.map(r =>
      '<tr><td>' + esc(r.plain) + '</td><td class="n">' + yearsAgo(r.t) + '</td><td class="n">' + words(r.size) + '</td><td>' + esc(r.store) + '</td><td class="n">' + X.sci(r.memory) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Every tenfold jump in human polity size required roughly a 127-fold (population²·¹⁰) expansion in durable external memory.',
      sub: 'Eight stages of human society from 150-person bands (L = 1) to 8.1 billion people across 10–11 nested coordination tiers (150 × 7^(L−1)).',
      aria: 'Group sizes from ' + words(first.size) + ' people in forager clans to ' + words(last.size) + ' today, paired with each stage’s communication and external storage medium.',
      draw,
      notes: [
        'Regressing external cultural storage on polity population across the 8 stages gives slope 2.10 ± 0.28 (R² = 0.901, ~127× external storage per 10× population), whereas pooling biological brain memory + outside storage gives slope 0.920 (R² = 0.990).'
      ],
      src: 'collective_organization_evolution.csv and outside_memory_by_moment.csv.',
      table
    };
  }

  /* ---------- paper 5: whisper chain (a model) ---------- */
  function p5Whisper() {
    const KEEP = 0.8, N = 8, hops = Array.from({ length: N + 1 }, (_, n) => n), share = n => Math.pow(KEEP, n), six = share(6);
    const draw = W => {
      const Lm = 40, R = W < 480 ? 16 : 24, top = 16, h = 200, PW = W - Lm - R, x = n => Lm + n / N * PW, y = v => top + (1 - v) * h;
      let g = '';
      [0, 0.25, 0.5, 0.75, 1].forEach(v => { g += L('grid', Lm, y(v), W - R, y(v)) + T('tk', Lm - 6, y(v) + 4, Math.round(v * 100) + '%', 'end'); });
      hops.forEach(n => { g += T('tk', x(n), top + h + 16, n, 'middle'); });
      g += T('tk', Lm + PW / 2, top + h + 34, 'Number of retellings', 'middle');
      g += L('ax', Lm, top + h, W - R, top + h);
      g += '<path class="flat" d="M' + f1(x(0)) + ' ' + f1(y(1)) + ' H' + f1(x(N)) + '"/>' + T('s', x(N), y(1) - 8, 'Written record read back directly', 'end');
      g += '<path class="say" d="' + hops.map(n => (n ? 'L' : 'M') + f1(x(n)) + ' ' + f1(y(share(n)))).join(' ') + '"/>';
      hops.forEach(n => { g += '<circle class="' + (n === 6 ? 'hl' : 'cpu') + '" cx="' + f1(x(n)) + '" cy="' + f1(y(share(n))) + '" r="' + (n === 6 ? 6 : 4) + '"/>'; });
      g += W < 480 ? T('t', x(6), y(six) + 26, Math.round(six * 100) + '% left after 6', 'middle') : T('t', x(6) + 10, y(six) - 10, Math.round(six * 100) + '% left after 6');
      g += T('s', x(0) + 8, y(0.42), 'Unchecked word-of-mouth relay (0.8ⁿ)');
      return { h: top + h + 42, svg: g };
    };
    const table = '<thead><tr><th scope="col">Retellings</th><th scope="col">Surviving fidelity (illustrative model)</th></tr></thead><tbody>' + hops.map(n => '<tr><td class="n">' + n + '</td><td class="n">' + sig(share(n) * 100, 3) + '%</td></tr>').join('') + '</tbody>';
    return {
      say: 'Pass an unchecked spoken message across six serial hops at 20% loss per hop and 74% of it is lost.',
      sub: 'Illustrative serial-reproduction bound (0.8ⁿ) showing why multi-tier hierarchies beyond Dunbar’s ~148-person face-to-face limit require external tokens, tallies and writing.',
      aria: 'Model curve showing surviving message fidelity dropping as 0.8 to the power n down to 26% after 6 hops.',
      draw,
      notes: [],
      src: 'illustrative communication-channel model in Section 2.4.',
      table
    };
  }

  /* ---------- paper 5 NEW fig 3: insect superorganisms & swarms vs single mammal brains ---------- */
  function p5Superorganisms() {
    const O = D.allOrgs || [], C = D.cns || {};
    const pickO = re => O.find(r => re.test(r.name));
    const bee = pickO(/Honeybee/i), term = pickO(/Termite/i), leaf = pickO(/Leafcutter/i), star = pickO(/Starling/i), herr = pickO(/Herring/i), wild = pickO(/Wildebeest/i);
    const rows = [
      { name: 'Single dog brain (reference mammal)', v: C.dog ? C.dog.total_neurons : 2.25e9, hollow: true },
      { name: 'Single rhesus macaque brain (reference primate)', v: C.macaque ? C.macaque.total_neurons : 6.37e9, hollow: true },
      { name: 'Honeybee hive (50,000 workers)', v: bee ? bee.neurons : 4.8e10, cls: 'grp' },
      { name: 'Single human brain (reference)', v: C.human ? C.human.total_neurons : 8.6e10, hollow: true },
      { name: 'Cathedral termite mound (2 million workers)', v: term ? term.neurons : 5.0e11, cls: 'grp' },
      { name: 'Mature leafcutter ant colony (8 million workers)', v: leaf ? leaf.neurons : 2.0e12, cls: 'grp' },
      { gap: [C.human ? C.human.total_neurons : 8.6e10, leaf ? leaf.neurons : 2.0e12], label: '23.3× a human brain (2,630× a cat)' },
      { name: 'Starling murmuration (100,000 birds, k ≈ 7 neighbours)', v: star ? star.neurons : 1.9e13, cls: 'nerve' },
      { name: 'Atlantic herring school (100 million fish)', v: herr ? herr.neurons : 1.0e14, cls: 'nerve' },
      { name: 'Serengeti wildebeest migration (1.5 million animals)', v: wild ? wild.neurons : 3.75e15, cls: 'nerve' }
    ];
    rows.forEach(r => { if (!r.gap) r.val = words(r.v) + ' neurons'; });
    const table = '<thead><tr><th scope="col">Collective or single brain</th><th scope="col">Total neurons</th><th scope="col">Multiple of one human brain</th></tr></thead><tbody>' +
      rows.filter(r => !r.gap).map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.v) + '</td><td class="n">' + sig(r.v / 8.6e10, 3) + '×</td></tr>').join('') + '</tbody>';
    return {
      say: 'A single mature leafcutter ant colony pools 2 trillion neurons — 23 times a human brain and 2,630 times a cat brain.',
      sub: 'Total neurons across eusocial insect colonies (purple), egalitarian vertebrate swarms (pink) and single reference mammal brains (hollow rings) on a shared logarithmic axis.',
      aria: 'Collective neuron counts from a honeybee hive (48 billion) and termite mound (500 billion) to a leafcutter colony (2 trillion, 23.3× human) and vertebrate swarms up to 3.75 quadrillion.',
      draw: W => dotRows(W, { lo: 9, hi: 16, rows, step: 2, stepNarrow: 2 }),
      notes: [],
      src: 'collective_organization_evolution.csv and cns_structural_evolution.csv.',
      table
    };
  }

  /* ---------- paper 6: genomic bottleneck & childhood ---------- */
  function p6Crossover() {
    const B = D.brains10d || [];
    const pick = slug => B.find(r => r.slug === slug);
    const dnaLim = 2.0e8;
    const items = [
      { label: 'Roundworm connectome (302 neurons, innate)', r: pick('nematode-302-connectome'), cls: 'nerve' },
      { label: 'Sea hare ganglion (Aplysia, Hebbian learning)', r: pick('aplysia-hebbian-ganglion'), cls: 'nerve' },
      { label: 'Constrained animal DNA ceiling (~200 million bits)', v: dnaLim, hollow: true },
      { label: 'Fruit fly whole-brain connectome (1.25× DNA ceiling)', r: pick('fruit-fly-connectome'), cls: 'nerve' },
      { label: 'Honeybee mushroom-body navigator', r: pick('honeybee-miniature-navigator'), cls: 'nerve' },
      { label: 'Common octopus (RNA recoding, ~1.5 yr maturation)', r: pick('octopus-distributed-mind'), cls: 'nerve' },
      { label: 'Common raven pallial brain', r: pick('raven-corvid-pallium'), cls: 'nerve' },
      { label: 'Adult human brain (~22 yr maturation)', r: pick('homo-sapiens-globular-language'), cls: 'nerve' },
      { label: 'Human child age 4–5 synaptic peak (52% body power)', r: pick('human-child-peak-plasticity'), cls: 'nerve' },
      { label: 'African elephant brain (257B neurons)', r: pick('african-elephant-257b'), cls: 'nerve' }
    ].filter(x => x.v || (x.r && x.r.synBits > 0));
    const rows = items.map(x => x.v ? { name: x.label, v: x.v, hollow: true, val: X.sci(x.v) + ' bits' } : { name: x.label, v: x.r.synBits, cls: x.cls, val: X.sci(x.r.synBits) + ' bits', raw: x.r });
    const table = '<thead><tr><th scope="col">System</th><th scope="col">Synaptic or DNA bits</th><th scope="col">Ratio to 2×10⁸-bit DNA ceiling</th></tr></thead><tbody>' +
      rows.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.v) + '</td><td class="n">' + X.sci(r.v / dnaLim) + '×</td></tr>').join('') + '</tbody>';
    return {
      say: 'Animal brain connection storage crosses the ~200-million-bit constrained DNA ceiling right at the fruit fly — and climbs to 3.5 million times DNA in humans.',
      sub: 'Hollow ring: selectively maintained animal protein-coding DNA (~2.0×10⁸ bits across 14,000–31,000 genes). Pink dots: total synaptic storage bits across key nervous systems.',
      aria: 'Synaptic storage bits from roundworm (3.5×10⁴) through the 2.0×10⁸-bit genomic bottleneck at the fruit fly (2.5×10⁸) up to adult human (7.0×10¹⁴) and African elephant (1.8×10¹⁵).',
      draw: W => dotRows(W, { lo: 4, hi: 16, rows, step: 2, stepNarrow: 3 }),
      notes: ['At age 4–5, a human child’s brain peaks at 1.0×10¹⁵ synaptic bits and draws 26 W (52% of resting body power) before pruning to 7.0×10¹⁴ bits in adulthood.'],
      src: 'brain_evolution_10d.csv and genome_evolution.csv.',
      table
    };
  }

  function p6Childhood() {
    const pts = (D.brains10d || []).filter(r => r.synBits > 0 && r.matYr > 0 && !/Silicon|Organoid|Aneural|Pre-neural/i.test(r.grp));
    const draw = W => {
      const Lm = 52, R = 18, top = 20, h = 220, PW = W - Lm - R;
      const x = b => Lm + (lg(b) - 4) / (16 - 4) * PW;
      const y = yr => top + (2 - lg(yr)) / (2 - (-3)) * h;
      let g = '';
      [[-2, '4 d'], [-1, '36 d'], [0, '1 yr'], [1, '10 yr'], [2, '100 yr']].forEach(([p, lbl]) => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [4, 8, 12, 16].forEach(p => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, '10' + X.sup(p) + ' b', 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      const xb = x(2e8);
      g += '<line class="flat" x1="' + f1(xb) + '" y1="' + top + '" x2="' + f1(xb) + '" y2="' + (top + h) + '"/>';
      g += T('tk', xb + 5, top + 12, '1:1 DNA ceiling');
      g += '<path class="neuline" d="M' + f1(x(1e5)) + ' ' + f1(y(Math.pow(10, -3.6270 + 0.3133 * 5))) + ' L' + f1(x(2e15)) + ' ' + f1(y(Math.pow(10, -3.6270 + 0.3133 * lg(2e15)))) + '"/>';
      pts.forEach(r => {
        const isCeph = /Cephalopod|Octopus|Squid/i.test(r.who + ' ' + r.name);
        g += '<circle class="' + (isCeph ? 'sil' : 'nerve') + '" cx="' + f1(x(r.synBits)) + '" cy="' + f1(y(r.matYr)) + '" r="4.8"><title>' + esc(r.who + ': ' + X.sci(r.synBits) + ' bits, ' + sig(r.matYr, 3) + ' yr') + '</title></circle>';
      });
      g += T('t', W - R - 4, y(Math.pow(10, -3.6270 + 0.3133 * 15)) - 10, 'OLS slope 0.313 (R² = 0.80)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Species or stage</th><th scope="col">Synaptic storage (bits)</th><th scope="col">Maturation time (yr)</th><th scope="col">Body mass (g)</th></tr></thead><tbody>' +
      pts.slice(0, 18).map(r => '<tr><td>' + esc(r.who) + '</td><td class="n">' + X.sci(r.synBits) + '</td><td class="n">' + sig(r.matYr, 3) + '</td><td class="n">' + X.sci(r.body) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Above the genomic bottleneck, maturation time stretches as synaptic bits⁰·³¹³ (R² = 0.80) — and stays significant after removing body mass (partial r = +0.52).',
      sub: 'Log-log scatter of synaptic storage bits versus maturation years across biological nervous systems in the 10D brain ledger. Blue dots mark coleoid cephalopods (octopus and squid), which mature in ~1 year via RNA recoding.',
      aria: 'Maturation time plotted against synaptic bits showing slope 0.313 across 34 biological species.',
      draw,
      notes: [],
      src: 'brain_evolution_10d.csv.',
      table
    };
  }

  function p6TrainingGap() {
    const rows = [
      { name: 'Human brain cumulative childhood energy per adult synaptic bit', v: 2.40e-5, cls: 'nerve' },
      { name: 'Whole-body 13-million-kcal child provisioning per synaptic bit', v: 7.77e-5, cls: 'nerve' },
      { gap: [2.40e-5, 41.6], label: '1.73×10⁶× more energy per bit to pretrain frontier AI' },
      { name: 'Frontier AI pretraining (70–100 MW over 0.25 yr, 1.8T FP8 params)', v: 41.6, cls: 'sil' }
    ];
    rows.forEach(r => { if (!r.gap) r.val = X.sci(r.v) + ' J/bit'; });
    const table = '<thead><tr><th scope="col">Developmental or pretraining regime</th><th scope="col">Total energy</th><th scope="col">Calibrated bits</th><th scope="col">Joules per bit</th></tr></thead><tbody>' +
      '<tr><td>Human brain cumulative childhood budget</td><td class="n">1.68×10¹⁰ J</td><td class="n">7.00×10¹⁴</td><td class="n">2.40×10⁻⁵</td></tr>' +
      '<tr><td>Whole-childhood provisioning (13 million kcal)</td><td class="n">5.44×10¹⁰ J</td><td class="n">7.00×10¹⁴</td><td class="n">7.77×10⁻⁵</td></tr>' +
      '<tr><td>Frontier LLM pretraining (76 MW × 0.25 yr)</td><td class="n">6.00×10¹⁴ J</td><td class="n">1.44×10¹³</td><td class="n">41.6</td></tr></tbody>';
    return {
      say: 'While forward GPU maths sits within 71× of a synapse, pretraining a frontier AI model spends 1.7 million times more energy per bit than growing a human connectome.',
      sub: 'Joules spent per calibrated synaptic or parameter bit across human childhood and 3-month datacentre pretraining.',
      aria: 'Comparison from 2.4×10⁻⁵ J/bit in human brain development to 41.6 J/bit in frontier LLM pretraining (1.73×10⁶× gap).',
      draw: W => dotRows(W, { lo: -5, hi: 2, rows, step: 1, stepNarrow: 2, tick: p => '10' + X.sup(p) + ' J' }),
      notes: [],
      src: 'sexual_reproduction_evolution.csv and brain_evolution_10d.csv.',
      table
    };
  }

  /* ---------- paper 7: sensory compression & executive funnel ---------- */
  function p7Compression() {
    const E = (D.eyes10d || []).filter(r => r.rec > 0 && r.comp > 0);
    const draw = W => {
      const Lm = 48, R = 18, top = 20, h = 220, PW = W - Lm - R;
      const x = rec => Lm + lg(rec) / 9.5 * PW;
      const y = c => top + (3 - lg(c)) / 3 * h;
      let g = '';
      [[0, '1×'], [1, '10×'], [2, '100×'], [3, '1,000×']].forEach(([p, lbl]) => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [0, 3, 6, 9].forEach(p => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, '10' + X.sup(p), 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      g += '<path class="neuline" d="M' + f1(x(1)) + ' ' + f1(y(Math.pow(10, 0.0471))) + ' L' + f1(x(1e9)) + ' ' + f1(y(Math.pow(10, 0.0471 + 0.2427 * 9))) + '"/>';
      E.forEach(r => {
        const isSil = /Silicon|Space|Prosthetic|CMOS|Neuromorphic|Bionic|JWST/i.test(r.grp + ' ' + r.name);
        g += '<circle class="' + (isSil ? 'sil' : 'nerve') + '" cx="' + f1(x(r.rec)) + '" cy="' + f1(y(r.comp)) + '" r="4.8"><title>' + esc(r.who + ': ' + X.sci(r.rec) + ' receptors, ' + sig(r.comp, 3) + '× compression') + '</title></circle>';
      });
      g += T('t', W - R - 4, y(Math.pow(10, 0.0471 + 0.2427 * 8.6)) + 18, 'Biological slope 0.243 (R² = 0.91)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Visual system</th><th scope="col">Photoreceptors / pixels</th><th scope="col">Raw bits/s</th><th scope="col">Output bits/s</th><th scope="col">Compression</th></tr></thead><tbody>' +
      E.slice(-16).map(r => '<tr><td>' + esc(r.who) + '</td><td class="n">' + X.sci(r.rec) + '</td><td class="n">' + X.sci(r.raw) + '</td><td class="n">' + X.sci(r.out) + '</td><td class="n">' + sig(r.comp, 3) + '×</td></tr>').join('') + '</tbody>';
    return {
      say: 'Across all 31 active animal eyes, peripheral retinal compression rises as photoreceptors⁰·²⁴³ (R² = 0.91), reaching 114× in humans and 222× in eagles.',
      sub: 'Photoreceptor or pixel count versus peripheral edge-compression ratio across biological eyes (pink) and engineered sensors (blue: stacked CMOS 475×, neuromorphic DVS 500×).',
      aria: 'Log-log plot of retinal compression ratio against photoreceptor count rising with slope 0.243.',
      draw,
      notes: ['Across active biological eyes, ocular metabolic power rises superlinearly with raw bitrate at slope 1.234 ± 0.051 (R² = 0.953), peaking at 1,500 mW in the swordfish heated eye.'],
      src: 'eye_evolution_10d.csv (36 visual systems).',
      table
    };
  }

  function p7Funnel() {
    const F = (D.funnel || []).filter(r => r.neu > 0 && r.raw > 0 && r.wm > 0);
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 225, PW = W - Lm - R;
      const x = n => Lm + (lg(n) - 2) / (21.5 - 2) * PW;
      const y = b => top + (18.5 - lg(b)) / (18.5 - 0.8) * h;
      let g = '';
      [2, 7, 12, 17].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p) + '/s', 'end');
      });
      [2, 8, 14, 20].forEach(p => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, '10' + X.sup(p) + ' neu', 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      const ln = (a, b, cls) => '<path class="' + cls + '" d="M' + f1(x(100)) + ' ' + f1(y(Math.pow(10, a + b * 2))) + ' L' + f1(x(1e21)) + ' ' + f1(y(Math.pow(10, a + b * 21))) + '"/>';
      g += ln(2.3549, 0.7589, 'neuline') + ln(1.0783, 0.6847, 'digline') + ln(1.3847, 0.0250, 'flat');
      F.forEach(r => {
        g += '<circle class="nerve" cx="' + f1(x(r.neu)) + '" cy="' + f1(y(r.raw)) + '" r="3.8"/>';
        g += '<circle class="sil" cx="' + f1(x(r.neu)) + '" cy="' + f1(y(r.aff)) + '" r="3.4"/>';
        g += '<circle class="hollow" cx="' + f1(x(r.neu)) + '" cy="' + f1(y(r.wm)) + '" r="3.8"/>';
      });
      g += T('t', Lm + 8, y(1e16), 'Raw sensory (slope 0.76)');
      g += T('s', Lm + 8, y(1e13), 'Cranial / backbone nerves (0.68)');
      g += T('t', W - R - 4, y(48) - 8, W < 440 ? 'Working memory: 11–50 b/s' : 'Working memory: 11–50 bits/s (slope 0.025)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Milestone</th><th scope="col">Neurons</th><th scope="col">Raw sensory (bits/s)</th><th scope="col">Afferent nerves (bits/s)</th><th scope="col">Working memory (bits/s)</th></tr></thead><tbody>' +
      F.slice(-14).map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.neu) + '</td><td class="n">' + X.sci(r.raw) + '</td><td class="n">' + X.sci(r.aff) + '</td><td class="n">' + sig(r.wm, 3) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Over 600 million years, raw sensory bitrate climbed seven orders of magnitude while conscious working-memory ingest stayed flat near 11 to 50 bits per second.',
      sub: 'Three-tier sensory funnel across 29 neural milestones: raw sensory receptors (pink), compressed cranial nerves (blue) and executive working-memory ingest (hollow rings), reaching a 2.4×10⁸× funnel in hominins.',
      aria: 'Three-tier log-log chart showing raw sensory bitrate rising steeply with neurons while working memory stays flat between 11 and 50 bits per second.',
      draw,
      notes: [],
      src: 'neural_sensory_evolution_timeseries.csv (30 milestones).',
      table
    };
  }

  function p7SensorEnergy() {
    const E = D.eyes10d || [];
    const pick = slug => E.find(r => r.slug === slug);
    const jpb = r => (r.mw * 1e-3) / r.out;
    const list = [
      ['Prophesee neuromorphic event camera (500× DVS)', 'neuromorphic-event-camera', 'sil'],
      ['Veiled chameleon turret eye (100×)', 'chameleon-negative-lens-turret', 'nerve'],
      ['Songbird 4-colour eye (133×)', 'songbird-4color-compass-eye', 'nerve'],
      ['Wedge-tailed eagle 140-cpd dual-fovea eye (222×)', 'eagle-140cpd-dual-fovea', 'nerve'],
      ['Human 5-layer foveal retina (114×)', 'human-foveal-edge-retina', 'nerve'],
      ['Smartphone stacked BSI-CMOS + 3 nm ISP (475×)', 'smartphone-stacked-cmos', 'sil'],
      ['Barn owl nocturnal tubular eye (125×)', 'barn-owl-tubular-night-eye', 'nerve'],
      ['Swordfish retro-orbitally heated eye (+14 °C)', 'swordfish-heated-eye', 'nerve'],
      ['PRIMA wireless subretinal bionic implant', 'bionic-retinal-cortical-implant', 'sil'],
      ['James Webb Space Telescope at Sun–Earth L2', 'jwst-cryo-infrared-eye', 'cold']
    ].map(([lbl, s, cls]) => ({ lbl, r: pick(s), cls })).filter(x => x.r && x.r.out > 0);
    const rows = list.map(x => { const v = jpb(x.r); return { name: x.lbl, v, cls: x.cls, val: v < 1e-6 ? sig(v * 1e9, 3) + ' nJ/bit' : X.sci(v) + ' J/bit', raw: x.r }; });
    const table = '<thead><tr><th scope="col">Eye or sensor</th><th scope="col">Power (mW)</th><th scope="col">Compressed output (bits/s)</th><th scope="col">Energy per output bit</th></tr></thead><tbody>' +
      rows.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.raw.mw) + '</td><td class="n">' + X.sci(r.raw.out) + '</td><td class="n">' + esc(r.val) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Asynchronous neuromorphic event cameras spend 1.25 nanojoules per output bit — beating the human retina (5.14 nJ/bit) by 4.1× and frame CMOS (7.08 nJ/bit) by 5.7×.',
      sub: 'Joules dissipated per compressed output bit sent downstream across vertebrate retinas, neuromorphic DVS, stacked smartphone CMOS, retinal implants and space telescopes.',
      aria: 'Energy per compressed output bit from 1.25 nJ/bit in neuromorphic DVS through 2–8 nJ/bit in vertebrate retinas up to 7.14×10⁻⁵ J/bit on JWST.',
      draw: W => dotRows(W, { lo: -9, hi: -4, rows, step: 1, stepNarrow: 2, tick: p => '10' + X.sup(p) + ' J' }),
      notes: [],
      src: 'eye_evolution_10d.csv.',
      table
    };
  }

  /* ---------- paper 8: geochemical & thermal brain envelope ---------- */
  function p8ThreePhase() {
    const P = (D.paleoBrain || []).filter(r => r.t <= 700).slice().sort((a, b) => b.t - a.t);
    const draw = W => {
      const Lm = 52, R = 16, PW = W - Lm - R, t1 = 22, h1 = 105, t2 = 162, h2 = 135;
      const x = t => Lm + (700 - t) / 700 * PW;
      const y1 = o2 => t1 + h1 - Math.min(o2, 28) / 28 * h1;
      const y2 = n => t2 + h2 - (lg(Math.max(n, 1e3)) - 3) / (12 - 3) * h2;
      let g = T('t', Lm, t1 - 6, 'Primary reconstructed atmospheric O₂ (% volume)') + T('t', Lm, t2 - 6, 'Largest animal brain alive (neurons)');
      [0, 10, 20].forEach(v => { g += L('grid', Lm, y1(v), W - R, y1(v)) + T('tk', Lm - 6, y1(v) + 4, v + '%', 'end'); });
      [4, 6, 8, 10, 12].forEach(p => { g += L('grid', Lm, y2(Math.pow(10, p)), W - R, y2(Math.pow(10, p))) + T('tk', Lm - 6, y2(Math.pow(10, p)) + 4, '10' + X.sup(p), 'end'); });
      (W < 460 ? [700, 541, 400, 252, 0] : [700, 541, 400, 252, 66, 0]).forEach(t => {
        const xx = x(t);
        g += L('grid', xx, t1, xx, t1 + h1) + L('grid', xx, t2, xx, t2 + h2) + T('tk', xx, t2 + h2 + 16, t === 0 ? '2026' : t + ' Ma', t === 0 ? 'end' : 'middle');
      });
      g += L('ax', Lm, t1 + h1, W - R, t1 + h1) + L('ax', Lm, t2 + h2, W - R, t2 + h2);
      g += '<path class="digline" d="' + P.map((r, i) => (i ? 'L' : 'M') + f1(x(r.t)) + ' ' + f1(y1(r.o2))).join(' ') + '"/>';
      const Pn = P.filter(r => r.nmax > 0);
      g += '<path class="neuline" d="' + Pn.map((r, i) => (i ? 'L' : 'M') + f1(x(r.t)) + ' ' + f1(y2(r.nmax))).join(' ') + '"/>';
      Pn.forEach(r => { g += '<circle class="nerve" cx="' + f1(x(r.t)) + '" cy="' + f1(y2(r.nmax)) + '" r="3.4"><title>' + esc(r.t + ' Ma (' + r.animal + '): ' + X.sci(r.nmax) + ' neurons at ' + sig(r.o2, 3) + '% O₂') + '</title></circle>'; });
      g += T('s', x(518) + 6, y1(1.76) - 8, '518 Ma: 1.76% O₂ (gill perfusion)');
      return { h: t2 + h2 + 24, svg: g };
    };
    const table = '<thead><tr><th scope="col">Time (Ma)</th><th scope="col">Period</th><th scope="col">Reconstructed O₂ (%)</th><th scope="col">Mean temp (°C)</th><th scope="col">Frontier brain</th><th scope="col">Max neurons</th></tr></thead><tbody>' +
      P.filter((_, i) => i % 3 === 0 || _ === P[P.length - 1]).map(r => '<tr><td class="n">' + r.t + '</td><td>' + esc(r.period) + '</td><td class="n">' + sig(r.o2, 3) + '%</td><td class="n">' + sig(r.temp, 3) + '</td><td>' + esc(r.animal) + '</td><td class="n">' + (r.nmax ? X.sci(r.nmax) : '0') + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Cambrian predators built 500,000-neuron brains at just 1.76% atmospheric O₂ via gill perfusion before Silurian–Devonian oxygenation and Cenozoic cooling unlocked 257-billion-neuron brains.',
      sub: 'Top: primary geochemical O₂ curve (Krause et al. 2022 NEOCARBSULF + ice cores). Bottom: maximum single-brain neuron count across the last 700 million years.',
      aria: 'Two-panel history of atmospheric oxygen and largest animal brain across 700 million years.',
      draw,
      notes: [],
      src: 'paleoclimate_by_moment.csv and largest_brain_by_moment.csv (68 moments).',
      table
    };
  }

  function p8Cooling() {
    const P = (D.paleoBrain || []).filter(r => r.t <= 100 && r.t >= 0.05 && r.nmax > 0);
    const draw = W => {
      const Lm = 52, R = 18, top = 20, h = 215, PW = W - Lm - R;
      const x = temp => Lm + (temp - 8) / (34 - 8) * PW;
      const y = n => top + (11.6 - lg(n)) / (11.6 - 8.0) * h;
      let g = '';
      [8, 9, 10, 11].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p), 'end');
      });
      [10, 15, 20, 25, 30].forEach(tp => {
        const xx = x(tp);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, tp + ' °C', 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      g += '<path class="neuline" d="M' + f1(x(9)) + ' ' + f1(y(Math.pow(10, 12.8925 - 0.1335 * 9))) + ' L' + f1(x(33)) + ' ' + f1(y(Math.pow(10, 12.8925 - 0.1335 * 33))) + '"/>';
      P.forEach(r => {
        g += '<circle class="nerve" cx="' + f1(x(r.temp)) + '" cy="' + f1(y(r.nmax)) + '" r="5.2"><title>' + esc(r.t + ' Ma: ' + sig(r.temp, 3) + ' °C, ' + X.sci(r.nmax) + ' neurons (' + r.animal + ')') + '</title></circle>';
      });
      g += T('t', x(32), y(Math.pow(10, 12.8925 - 0.1335 * 32)) - 12, '50 Ma hothouse (32.3 °C)', 'end');
      g += T('t', W - R - 4, top + 14, W < 440 ? 'Cooling unlock (R² = 0.81)' : 'Cenozoic cooling unlock (headroom R² = 0.81)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Time (Ma)</th><th scope="col">Mean surface temp (°C)</th><th scope="col">Headroom below 41 °C</th><th scope="col">Frontier brain</th><th scope="col">Max neurons</th></tr></thead><tbody>' +
      P.map(r => '<tr><td class="n">' + r.t + '</td><td class="n">' + sig(r.temp, 3) + ' °C</td><td class="n">' + sig(41 - r.temp, 3) + ' °C</td><td>' + esc(r.animal) + '</td><td class="n">' + X.sci(r.nmax) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'As Earth cooled from the 32.3 °C Early Eocene hothouse to the Late Cenozoic icehouse, frontier mammal brains jumped 333-fold (thermal headroom R² = 0.81; first-difference p = 0.028).',
      sub: 'Global mean surface temperature (°C) versus maximum brain neuron count across 100 to 0.05 million years ago.',
      aria: 'Scatter plot showing inverse relationship between global surface temperature and maximum brain neurons from 100 to 0.05 Ma.',
      draw,
      notes: [],
      src: 'paleoclimate_by_moment.csv and largest_brain_by_moment.csv.',
      table
    };
  }

  function p8Extinctions() {
    const items = [
      ['End-Ordovician (445 Ma)', 90.0, 0.0, '86% sea species'],
      ['Late Devonian (375 Ma)', 70.0, 0.0, '75% sea species'],
      ['End-Permian Great Dying (251.9 Ma)', 94.0, 0.0, '81% sea species'],
      ['End-Triassic (201 Ma)', 66.7, 0.0, '80% sea species'],
      ['End-Cretaceous asteroid (66 Ma)', 92.5, 70.0, '76% sea species (followed by 857× mammal rebound)']
    ];
    const draw = W => {
      const narrow = W < 480, VR = narrow ? 120 : 190, PW = W - VR; let g = '', y = 10;
      items.forEach(([name, abundDrop, maxDrop, note]) => {
        g += T('t', 0, y + 14, name) + T('s', 0, y + 30, note);
        const w1 = abundDrop / 100 * PW, w2 = Math.max(maxDrop / 100 * PW, 2);
        const lbl1 = narrow ? '−' + abundDrop + '% signals' : '−' + abundDrop + '% global nerve signals';
        const lbl2 = maxDrop === 0
          ? (narrow ? '0% peak loss' : '0% loss in peak brain (1.00×)')
          : (narrow ? '−' + maxDrop + '% peak (0.30×)' : '−' + maxDrop + '% peak brain (0.30×)');
        g += '<rect class="hl" x="0" y="' + (y + 38) + '" width="' + f1(w1) + '" height="13" rx="2"/>' + T('s', w1 + 8, y + 49, lbl1);
        g += '<rect class="nerve" x="0" y="' + (y + 55) + '" width="' + f1(w2) + '" height="13" rx="2"/>' + T('s', w2 + 8, y + 66, lbl2);
        y += 82;
      });
      return { h: y - 4, svg: g };
    };
    const table = '<thead><tr><th scope="col">Mass extinction</th><th scope="col">Global nerve firing lost</th><th scope="col">Peak single-brain neurons lost</th><th scope="col">Species lost</th></tr></thead><tbody>' +
      items.map(r => '<tr><td>' + esc(r[0]) + '</td><td class="n">−' + r[1] + '%</td><td class="n">' + (r[2] === 0 ? '0% (1.00× kept)' : '−' + r[2] + '% (0.30× kept)') + '</td><td>' + esc(r[3]) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Every mass extinction wiped out 67% to 94% of global nerve firing while leaving Earth’s top brain blueprint intact in four of five crises.',
      sub: 'Red bar: percentage drop in total planetary synaptic signalling. Pink bar: percentage drop in the neuron count of the largest individual brain alive.',
      aria: 'Comparison of global neural abundance loss versus peak single-brain loss across all five Phanerozoic mass extinctions.',
      draw,
      notes: [],
      src: 'planetary_intelligence_timeseries.csv, crises.csv and largest_brain_by_moment.csv.',
      table
    };
  }

  /* ---------- paper 9: universal constructor thermodynamics ---------- */
  const isBioConstructor = r => /^[12]\./.test(r.cat) || /Domestication|Synthesized Living Cell/i.test(r.name);

  function p9EigenLaw() {
    const M = (D.making || []).filter(r => r.bits > 0 && r.err > 0);
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 225, PW = W - Lm - R;
      const x = b => Lm + (lg(b) - 2) / (14.5 - 2) * PW;
      const y = e => top + ((-1) - lg(e)) / ((-1) - (-13.5)) * h;
      let g = '';
      [-2, -5, -8, -11, -13].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p), 'end');
      });
      [2, 5, 8, 11, 14].forEach(p => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, '10' + X.sup(p) + ' b', 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      g += '<path class="neuline" d="M' + f1(x(200)) + ' ' + f1(y(Math.pow(10, -1.3204 - 0.9750 * lg(200)))) + ' L' + f1(x(1e10)) + ' ' + f1(y(Math.pow(10, -1.3204 - 0.9750 * 10))) + '"/>';
      g += '<path class="digline" d="M' + f1(x(5e4)) + ' ' + f1(y(Math.pow(10, 3.4843 - 1.2007 * lg(5e4)))) + ' L' + f1(x(1e14)) + ' ' + f1(y(Math.pow(10, 3.4843 - 1.2007 * 14))) + '"/>';
      M.forEach(r => {
        const isBio = isBioConstructor(r);
        g += '<circle class="' + (isBio ? 'nerve' : 'sil') + '" cx="' + f1(x(r.bits)) + '" cy="' + f1(y(r.err)) + '" r="4.8"><title>' + esc(r.name + ': ' + X.sci(r.bits) + ' bits, error ' + X.sci(r.err) + '/bit') + '</title></circle>';
      });
      g += T('s', x(2e9), y(1e-11) + 14, 'Biological Eigen corridor (slope −0.98)', 'middle');
      g += T('t', W - R - 4, y(2e-13) - 10, 'Print-to-EUV yield law (slope −1.20, R² = 0.96)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Constructor milestone</th><th scope="col">Blueprint (bits)</th><th scope="col">Error per bit</th><th scope="col">Expected errors (B·ε)</th></tr></thead><tbody>' +
      M.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.bits) + '</td><td class="n">' + X.sci(r.err) + '</td><td class="n">' + sig(r.bits * r.err, 3) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Across four billion years of cells, printing presses and chip fabs, copying error per bit drops inversely with blueprint length — steepening past −1.2 in wafer lithography.',
      sub: 'Blueprint complexity (bits) versus per-bit copying error across all 24 constructor milestones (pink: biological and synthetic cells; blue: craft, print, mechanical and optical/EUV fabs).',
      aria: 'Log-log plot of copying error per bit versus blueprint bits across 24 biological and technological constructors.',
      draw,
      notes: [],
      src: 'replication_manufacturing_evolution.csv (24 milestones).',
      table
    };
  }

  function p9EnergySpeed() {
    const M = (D.making || []).filter(r => r.bits > 0 && r.cyc > 0 && r.j > 0);
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 225, PW = W - Lm - R;
      const x = jpb => Lm + (lg(jpb) - (-19)) / (3 - (-19)) * PW;
      const y = bps => top + (13 - lg(bps)) / (13 - (-2)) * h;
      let g = '';
      [-1, 3, 7, 11].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p) + '/s', 'end');
      });
      [-18, -12, -6, 0].forEach(p => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, '10' + X.sup(p) + ' J/b', 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      M.forEach(r => {
        const jpb = r.j / r.bits, bps = r.bits / r.cyc;
        const isBio = isBioConstructor(r);
        g += '<circle class="' + (isBio ? 'nerve' : 'sil') + '" cx="' + f1(x(jpb)) + '" cy="' + f1(y(bps)) + '" r="5"><title>' + esc(r.name + ': ' + X.sci(bps) + ' bits/s at ' + X.sci(jpb) + ' J/bit') + '</title></circle>';
      });
      g += T('t', x(3.33e-18) + 8, y(5e3) - 8, 'Bacteria: 3.3×10⁻¹⁸ J/bit (100% self-closed)');
      g += T('t', W - R - 4, y(2.5e11) - 10, '13.5-nm EUV: 5×10⁷× faster, 6×10¹²× J/bit (0% closed)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Constructor</th><th scope="col">Speed (bits/s)</th><th scope="col">Energy per bit (J/bit)</th><th scope="col">Self-closure</th></tr></thead><tbody>' +
      M.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.bits / r.cyc) + '</td><td class="n">' + X.sci(r.j / r.bits) + '</td><td>' + esc(r.auto) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'An ASML 13.5-nm EUV scanner prints 50 million times faster than a dividing bacterium, but spends 6 trillion times more energy per bit and builds 0% of its own parts.',
      sub: 'Energy per copied bit (horizontal) versus replication bitrate (vertical) across all 24 constructors.',
      aria: 'Scatter of replication bitrate versus energy per bit contrasting bacteria at 3.33×10⁻¹⁸ J/bit against EUV fabs at 2.0×10⁻⁵ J/bit.',
      draw,
      notes: [],
      src: 'replication_manufacturing_evolution.csv.',
      table
    };
  }

  function p9Automata() {
    const A = D.automata || [];
    const pick = re => A.find(r => re.test(r.name + ' ' + r.sys));
    const list = [
      ['Adleman combinatorial DNA pool', pick(/Adleman/i), 'nerve'],
      ['Tandem riboswitch mRNA Boolean gate', pick(/Riboswitch/i), 'nerve'],
      ['E. coli DNA Polymerase III kinetic proofreading', pick(/Polymerase III/i), 'nerve'],
      ['Woods 355-tile Rule-110 DNA nanotubes', pick(/355-Tile/i), 'nerve'],
      ['70S Ribosome protein tape constructor', pick(/70S Ribosome/i), 'nerve'],
      ['Lv 24-gate DNA programmable gate array (DPGA)', pick(/Programmable Gate/i), 'nerve'],
      ['Jawed-vertebrate somatic V(D)J immune search', pick(/V\(D\)J/i), 'nerve'],
      ['Wolfram–Cook universal Rule 110 on silicon', pick(/Rule 110/i), 'sil'],
      ['Von Neumann 29-state constructor automaton (silicon)', pick(/29-State/i), 'sil'],
      ['Ocellated lizard living 2D skin-scale automaton', pick(/Skin-Scale/i), 'cold']
    ].filter(x => x[1] && x[1].land > 0);
    const rows = list.map(([lbl, r, cls]) => ({ name: lbl, v: r.land, cls, val: X.sci(r.land) + '× Landauer', raw: r }));
    const table = '<thead><tr><th scope="col">Molecular or cellular automaton</th><th scope="col">Energy per op (J)</th><th scope="col">Multiple of 300 K Landauer</th><th scope="col">Aggregate ops/s</th></tr></thead><tbody>' +
      rows.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.raw.j) + '</td><td class="n">' + X.sci(r.v) + '×</td><td class="n">' + X.sci(r.raw.ops) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Natural polymerases, ribosomes and lab-built DNA tile circuits compute within 10 to 140 times the 300 K Landauer limit — six orders leaner than silicon cellular automata.',
      sub: 'Multiples of the 300 K Landauer bit-erasure floor (2.87×10⁻²¹ J) across molecular enzymes, DNA circuits, silicon cellular automata and living tissue lattices.',
      aria: 'Landauer multiples from 10.4× in Adleman DNA and 19.9× in DNA Pol III up to 6.97×10⁷× in silicon Rule 110 and 3.48×10¹¹× in lizard skin scales.',
      draw: W => dotRows(W, { lo: 1, hi: 12, rows, step: 2, stepNarrow: 3, tick: p => '10' + X.sup(p) + '×' }),
      notes: [],
      src: 'molecular_and_automata_computing.csv (22 benchmarks).',
      table
    };
  }

  /* ---------- paper 10: off-world computing horizon ---------- */
  function p10Zones() {
    const Z = (D.offworldZones || []).filter(r => !/^TOTAL/i.test(r.zone));
    const rows = [
      { name: 'Interstellar space (Voyager 1 & 2 beyond 140 AU; 2 probes)', v: Z[5] ? Z[5].ops : 2.4e4, cls: 'nerve' },
      { name: 'Outer planets & Kuiper Belt (4 active probes)', v: Z[4] ? Z[4].ops : 1.2e9, cls: 'nerve' },
      { name: 'Inner Solar System & asteroid belt cruise (8 probes)', v: Z[2] ? Z[2].ops : 2.5e9, cls: 'nerve' },
      { name: 'Mars surface rovers & relay orbiters (9 craft)', v: Z[3] ? Z[3].ops : 3.5e9, cls: 'nerve' },
      { name: 'Cislunar space & Sun–Earth L1/L2 (18 craft)', v: Z[1] ? Z[1].ops : 4.0e9, cls: 'nerve' },
      { name: 'ALL 41 deep-space probes combined (Zones 2–6)', v: 1.1200024e10, cls: 'cold' },
      { gap: [1.1200024e10, 3.80e13], label: '3,393× less than one 5 W Apple M4 Neural Engine peak' },
      { name: 'One terrestrial smartphone NPU peak (Apple M4, 5 W)', v: 3.80e13, hollow: true },
      { name: 'Earth orbit inside magnetosphere (17,500 satellites = 99.99941%)', v: Z[0] ? Z[0].ops : 1.9e15, cls: 'sil' }
    ];
    rows.forEach(r => { if (!r.gap) r.val = X.sci(r.v) + ' ops/s'; });
    const fmtShare = s => s >= 99.999 && s < 100 ? s.toFixed(5) + '%' : s === 100 ? '100%' : sig(s, 3) + '%';
    const table = '<thead><tr><th scope="col">Heliocentric zone</th><th scope="col">Active craft</th><th scope="col">Executed ops/s</th><th scope="col">Electrical power (W)</th><th scope="col">Off-world share</th></tr></thead><tbody>' +
      (D.offworldZones || []).map(z => '<tr><td>' + esc(z.zone) + '</td><td class="n">' + z.craft.toLocaleString('en-US') + '</td><td class="n">' + X.sci(z.ops) + '</td><td class="n">' + X.sci(z.w) + '</td><td class="n">' + fmtShare(z.share) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Earth orbit holds 99.99941% of off-world computing — while all 41 deep-space probes combined run 3,393 times slower than one smartphone neural engine at peak.',
      sub: 'Executed operations per second across all six 2026 heliocentric zones versus a single 5 W Apple M4 Neural Engine rail.',
      aria: 'Executed operations per second from Voyager 1 & 2 (2.4×10⁴) and all 41 deep-space probes (1.12×10¹⁰) to one Apple M4 NPU (3.8×10¹³) and Earth orbit (1.9×10¹⁵).',
      draw: W => dotRows(W, { lo: 4, hi: 16, rows, step: 2, stepNarrow: 3 }),
      notes: ['All 17,541 active spacecraft together execute 1.90×10¹⁵ ops/s on 42.1 MW — equal to 1.01×10⁻⁷ of Earth’s 1.89×10²² ops/s chip fleet (~3.2 executed datacentre GPUs).'],
      src: 'offworld_inventory_2026.csv and cleaned_hardware_benchmarks.csv.',
      table
    };
  }

  function p10LightTime() {
    const M = (D.offworldMissions || []).filter(r => !/Total Active/i.test(r.name));
    const draw = W => {
      const Lm = 52, R = 18, top = 20, h = 215, PW = W - Lm - R;
      const x = yr => Lm + (yr - 1956) / (2028 - 1956) * PW;
      const y = ops => top + (11 - lg(ops)) / (11 - 1.5) * h;
      let g = '';
      [2, 5, 8, 10].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p) + '/s', 'end');
      });
      [1960, 1980, 2000, 2020].forEach(yr => {
        const xx = x(yr);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, String(yr), 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      g += '<path class="digline" d="M' + f1(x(1958)) + ' ' + f1(y(Math.pow(10, -190.50 + 0.0987 * 1958))) + ' L' + f1(x(2022)) + ' ' + f1(y(Math.pow(10, -190.50 + 0.0987 * 2022))) + '"/>';
      M.forEach(r => {
        const isDeep = r.km > 5e5;
        g += '<circle class="' + (isDeep ? 'nerve' : 'sil') + '" cx="' + f1(x(r.yr)) + '" cy="' + f1(y(r.ops)) + '" r="5"><title>' + esc(r.yr + ' ' + r.name + ': ' + X.sci(r.ops) + ' ops/s, RTT ' + sig(2 * r.lt, 3) + ' s') + '</title></circle>';
      });
      g += T('t', x(2016), y(3e9) - 10, '3.05-yr doubling (R² = 0.91)', 'end');
      g += T('s', x(2026) - 6, y(1.2e4) - 10, 'Voyager 1 at 1 light-day', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Year</th><th scope="col">Spacecraft</th><th scope="col">Round-trip light time</th><th scope="col">Compute (ops/s)</th><th scope="col">Bus ops/J</th></tr></thead><tbody>' +
      M.map(r => '<tr><td class="n">' + r.yr + '</td><td>' + esc(r.name) + '</td><td class="n">' + sig(2 * r.lt, 3) + ' s</td><td class="n">' + X.sci(r.ops) + '</td><td class="n">' + X.sci(r.ops / r.w) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Launch-era spacecraft computing doubled every 3.05 years from Explorer 1 to DART, yet cosmic-ray hardening imposes a 122,000× to 659,000× energy-efficiency tax relative to terrestrial NPUs.',
      sub: 'Onboard operations per second by milestone year (blue: Earth-orbit/lunar; pink: deep-space probes; Voyager 1 plotted at 1977 launch and 2026 one-light-day milestone).',
      aria: 'Timeline of spacecraft compute from 100 ops/s on Explorer 1 in 1958 to 1.5×10⁹ ops/s on Perseverance, with 3.05-year doubling trend.',
      draw,
      notes: [],
      src: 'offworld_computing_evolution.csv (18 milestones).',
      table
    };
  }

  function p10Compression() {
    const baseM = (D.offworldMissions || []).filter(r => !/Total Active/i.test(r.name) && r.km > 0 && r.dl > 0 && r.ops > 0);
    const M = baseM.concat([{ name: 'LEO laser-mesh constellation (17,500 Earth-orbiting craft)', km: 550, dl: 2.5e14, ops: 1.9e15 }]);
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 215, PW = W - Lm - R;
      const x = km => Lm + (lg(km) - 2) / (10.6 - 2) * PW;
      const y = dl => top + (15 - lg(dl)) / (15 - 0.5) * h;
      let g = '';
      [1, 5, 9, 13].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p) + ' b/s', 'end');
      });
      [[3, '1,000 km'], [6, '1M km'], [8, '100M km'], [10, '10B km']].forEach(([p, lbl]) => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      M.forEach(r => {
        const comp = r.ops / r.dl;
        const hiComp = comp >= 500;
        g += '<circle class="' + (hiComp ? 'nerve' : 'sil') + '" cx="' + f1(x(r.km)) + '" cy="' + f1(y(r.dl)) + '" r="' + (hiComp ? 5.6 : 4.6) + '"><title>' + esc(r.name + ': ' + X.sci(r.dl) + ' bps, ' + sig(comp, 3) + ' ops/bit edge compression') + '</title></circle>';
      });
      g += T('s', x(550) + 8, y(2.5e14) + 12, 'LEO laser mesh (250 Tbps)');
      g += T('t', x(3.1e7), y(2.67e8) - 10, 'Psyche DSOC laser (267 Mbps)', 'middle');
      g += T('t', W - R - 4, y(160) - 10, 'Voyager 1: 160 bps · New Horizons: 15,000 ops/bit', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Mission</th><th scope="col">Distance (km)</th><th scope="col">Downlink (bits/s)</th><th scope="col">Edge compression (ops per bit)</th></tr></thead><tbody>' +
      M.map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + X.sci(r.km) + '</td><td class="n">' + X.sci(r.dl) + '</td><td class="n">' + sig(r.ops / r.dl, 4) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'As radio bandwidth collapses 1.56 trillion times across the Solar System, deep-space probes compress up to 15,000 onboard operations into every transmitted bit.',
      sub: 'Distance from Earth versus downlink bitrate across all 18 off-world milestones. Pink dots highlight extreme edge-compression missions (Perseverance 750, Galileo 1,250, Pathfinder 2,750, New Horizons 15,000 ops/bit).',
      aria: 'Log-log plot showing 12-order fall in spacecraft downlink bandwidth with distance from Earth.',
      draw,
      notes: [],
      src: 'offworld_computing_evolution.csv.',
      table
    };
  }

  /* ---------- paper 11: zero-watt wood, xylem cavitation grades & 14,300-yr arboreal computing ---------- */
  function p11ZeroWatt() {
    const T10 = (D.trees10d || []).filter(r => r.slug !== 'global-arboreal-biosphere-2026' && r.slug !== 'fluxnet-gedi-forest-telemetry' && r.slug !== 'pando-aspen-clonal-root-network' && r.slug !== 'ficus-banyan-aerial-root-scaffold' && r.h >= 0.05 && r.sw > 0);
    const draw = W => {
      const Lm = 54, R = 18, top = 20, h = 215, PW = W - Lm - R;
      const x = hm => Lm + (lg(hm) - (-1.4)) / (2.2 - (-1.4)) * PW;
      const y = pw => top + (4.2 - lg(pw)) / (4.2 - (-4.2)) * h;
      let g = '';
      [-4, -2, 0, 2, 4].forEach(p => {
        const yy = y(Math.pow(10, p));
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '10' + X.sup(p) + ' W', 'end');
      });
      [[-1, '0.1 m'], [0, '1 m'], [1, '10 m'], [2, '100 m']].forEach(([p, lbl]) => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      g += '<path class="digline" d="M' + f1(x(0.065)) + ' ' + f1(y(Math.pow(10, -0.5115 + 2.1595 * lg(0.065)))) + ' L' + f1(x(116)) + ' ' + f1(y(Math.pow(10, -0.5115 + 2.1595 * lg(116)))) + '"/>';
      g += '<path class="neuline" d="M' + f1(x(0.065)) + ' ' + f1(y(Math.pow(10, -1.1768 + 2.0262 * lg(0.065)))) + ' L' + f1(x(116)) + ' ' + f1(y(Math.pow(10, -1.1768 + 2.0262 * lg(116)))) + '"/>';
      T10.forEach(r => {
        g += '<circle class="sil" cx="' + f1(x(r.h)) + '" cy="' + f1(y(r.sw)) + '" r="4.8"><title>' + esc(r.who + ': ' + r.h + ' m, free solar lift ' + X.sci(r.sw) + ' W') + '</title></circle>';
        g += '<circle class="nerve" cx="' + f1(x(r.h)) + '" cy="' + f1(y(r.mw)) + '" r="4.2"><title>' + esc(r.who + ': ' + r.h + ' m, living ATP ' + X.sci(r.mw) + ' W') + '</title></circle>';
      });
      g += T('t', x(45), y(6000) + 2, 'Free solar lift (slope 2.16, R² = 0.95)', 'end');
      g += T('s', W - R - 4, y(80) + 18, 'Living ATP respiration (slope 2.03; wood = 0 W)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Species / stage</th><th scope="col">Height (m)</th><th scope="col">Living ATP (W)</th><th scope="col">Free solar lift (W)</th><th scope="col">Solar / ATP ratio</th></tr></thead><tbody>' +
      T10.map(r => '<tr><td>' + esc(r.who) + '</td><td class="n">' + r.h + '</td><td class="n">' + X.sci(r.mw) + '</td><td class="n">' + X.sci(r.sw) + '</td><td class="n">' + sig(r.sw / r.mw, 3) + '×</td></tr>').join('') + '</tbody>';
    return {
      say: 'Dead structural wood holds 69.09% of Earth’s living carbon at 0.000 W of ATP upkeep while solar evaporation delivers 4.2× to 12.5× more free water-lifting work than trees spend metabolically.',
      sub: 'Canopy height versus passive solar vapor-pressure-deficit lift power (blue) and living cambial/leaf/root ATP metabolism (pink) across 35 single-plant vascular benchmarks up to 100.8 m tropical Shorea and 115.9 m coast redwood.',
      aria: 'Log-log plot comparing passive solar hydraulic lift power against living tree metabolic power across 35 vascular plant benchmarks.',
      draw,
      notes: [
        'In the 2026 planetary power closure and 7-biome forest ledgers, 380.0 Gt C of dead lignified wood across 3.040 trillion trees dissipates 0.000 W of ATP while global forests harness 300.0 TW of passive solar transpiration lift (10.0× their 30.0 TW living ATP budget).',
        '10,000-draw bootstrap 95% confidence intervals confirm near-quadratic surface scaling for both solar lift ([1.858, 2.323]) and living ATP ([1.741, 2.176]).'
      ],
      src: 'tree_computing_evolution_10d.csv, global_forest_biomes_2026.csv and paper0_power_closure_ledger.csv.',
      table
    };
  }

  function p11XylemSafety() {
    const XYL = D.treeXylem || [];
    const draw = W => {
      const Lm = 50, R = 18, top = 22, h = 220, PW = W - Lm - R;
      const x = p50 => Lm + (lg(Math.abs(p50)) - (-0.08)) / (1.32 - (-0.08)) * PW;
      const y = hsm => top + (7.8 - hsm) / 7.8 * h;
      let g = '';
      // Danger zone HSM < 1.0 MPa
      g += '<rect x="' + Lm + '" y="' + f1(y(1.0)) + '" width="' + PW + '" height="' + f1(top + h - y(1.0)) + '" style="fill:var(--c-power);opacity:0.10"/>';
      [0, 1, 2, 4, 6].forEach(v => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, '+' + v + ' MPa', 'end');
      });
      [[1, '1 MPa'], [2, '2 MPa'], [5, '5 MPa'], [10, '10 MPa'], [18, '18 MPa']].forEach(([v, lbl]) => {
        const xx = x(v);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      XYL.forEach(r => {
        const isGym = /Gymnosperm/i.test(r.grade);
        const isBasal = /Vesselless/i.test(r.grade);
        const cls = isGym ? 'sil' : isBasal ? 'cold' : 'nerve';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.p50)) + '" cy="' + f1(y(r.hsm)) + '" r="5"><title>' + esc(r.name + ' (' + r.sp + '): Ψ50 ' + r.p50 + ' MPa, safety margin +' + r.hsm + ' MPa, d = ' + r.d + ' µm') + '</title></circle>';
      });
      g += T('t', x(18.8) - 8, y(7.3) + 4, 'Callitris (−18.8 MPa, +7.3 buffer)', 'end');
      g += T('t', x(5.8) + 8, y(3.6) + 4, 'Coast redwood (+3.6 MPa @ 115.9 m)');
      g += T('s', Lm + 8, y(1.0) - 6, 'Danger threshold (1.0 MPa): 87.5% of angiosperms sit below (median +0.35 vs +2.70 MPa, p = 1.2×10⁻⁶)');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Species</th><th scope="col">Anatomical grade</th><th scope="col">Conduit (µm)</th><th scope="col">Ks</th><th scope="col">Ψ50 (MPa)</th><th scope="col">Safety margin (MPa)</th></tr></thead><tbody>' +
      XYL.map(r => '<tr><td>' + esc(r.name) + ' (<i>' + esc(r.sp) + '</i>)</td><td>' + esc(r.grade) + '</td><td class="n">' + r.d + '</td><td class="n">' + r.ks + '</td><td class="n">' + r.p50 + '</td><td class="n">+' + r.hsm.toFixed(2) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Gymnosperm torus-margo check-valves achieve 1.75× higher conductivity than vesselless angiosperms (ΔAIC = +16.33) and maintain a 7.71× wider drought safety margin than flowering trees, 87.5% of which operate within 1.0 MPa of cavitation.',
      sub: 'Cavitation resistance |Ψ₅₀| (horizontal log axis) versus field hydraulic safety margin Ψmin − Ψ₅₀ (vertical) across 36 woody species. Blue: gymnosperm torus-margo tracheids (12). Dark: vesselless basal angiosperms (2). Pink: diffuse-porous & ring-porous angiosperm vessels (22).',
      aria: 'Scatter plot of xylem cavitation resistance against hydraulic safety margin across 36 woody species showing 87.5% of angiosperms below 1.0 MPa.',
      draw,
      notes: [
        'Same-sample 4-grade ANCOVA on log₁₀(Ks) vs log₁₀(d) outperforms single-line OLS by ΔAIC = +16.33 (R² = 0.9278) and collapses Maximum-Likelihood Pagel’s λ from 0.8551 down to 0.0000.',
        'One-sided Mann–Whitney test confirms gymnosperms (+2.70 MPa median) exceed angiosperms (+0.35 MPa median) at p = 1.16×10⁻⁶.'
      ],
      src: 'tree_xylem_hydraulics_comparative.csv (36 species; Choat et al. 2012; Pittermann et al. 2005; Gleason et al. 2016).',
      table
    };
  }

  function p11BiosphereCarbon() {
    const B = (D.treesBiosphere || []).filter(r => r.t <= 450);
    const draw = W => {
      const Lm = 48, R = 48, top = 20, h = 215, PW = W - Lm - R;
      const x = t => Lm + (450 - t) / 450 * PW;
      const yW = w => top + (620 - w) / 620 * h;
      const yC = c => top + (8500 - c) / 8500 * h;
      let g = '';
      [0, 200, 400, 600].forEach(v => {
        const yy = yW(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, v + ' Gt', 'end');
      });
      [[400, '400 Ma'], [300, '300 Ma'], [200, '200 Ma'], [100, '100 Ma'], [0, '2026']].forEach(([t, lbl]) => {
        const xx = x(t);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      if (B.length > 1) {
        const ptsW = B.map((r, i) => (i ? 'L' : 'M') + f1(x(r.t)) + ' ' + f1(yW(r.wood))).join(' ');
        const ptsC = B.map((r, i) => (i ? 'L' : 'M') + f1(x(r.t)) + ' ' + f1(yC(r.co2))).join(' ');
        g += '<path class="digline" d="' + ptsW + '"/>';
        g += '<path class="neuline" style="stroke-dasharray:4 3" d="' + ptsC + '"/>';
      }
      g += T('t', x(320), yW(313.7) - 10, '320 Ma coal peak: 313.7 Gt C · CO₂ 350 ppm', 'middle');
      g += T('s', x(251.9) + 6, yW(66.6) + 14, 'End-Permian: 66.6 Gt C (−78.8%)');
      g += T('t', W - R - 4, yW(582.8) + 12, '10 ka: 582.8 → 2026: 380 Gt C (−34.8%)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const keyRows = B.filter(r => [440, 400, 320, 251.9, 125, 66.05, 66, 0.01, 0].indexOf(r.t) >= 0);
    const table = '<thead><tr><th scope="col">Age (Ma)</th><th scope="col">Moment</th><th scope="col">Woody carbon (Gt C)</th><th scope="col">Share of biosphere</th><th scope="col">CO₂ (ppm)</th></tr></thead><tbody>' +
      keyRows.map(r => '<tr><td class="n">' + r.t + '</td><td>' + esc(r.name) + '</td><td class="n">' + r.wood + '</td><td class="n">' + r.share + '%</td><td class="n">' + r.co2 + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Devonian-Carboniferous forests drew CO₂ down eightfold to 350 ppm, and ten millennia of human land clearing have erased 34.8% of Holocene woody carbon (202.8 Gt C).',
      sub: '450-million-year trajectory of global structural woody carbon (solid blue, left axis) and atmospheric CO₂ (dashed pink, scaled to 8,500 ppm End-Permian spike) across 50 Phanerozoic moments.',
      aria: 'Timeline of global woody carbon and atmospheric CO₂ from 450 million years ago to 380 Gt C across 3.04 trillion trees in 2026.',
      draw,
      notes: [],
      src: 'trees_deep_time_biosphere.csv (68 moments).',
      table
    };
  }

  function p11MemorySpan() {
    const rows = [
      { name: 'Venus flytrap 2-touch cytosolic Ca²⁺ counter (0.10 m/s)', v: 20, cls: 'nerve', note: '20 s working gate; 5 spikes transcribe digestive enzymes' },
      { name: 'Mimosa pudica non-neural drop habituation memory', v: 28 * 86400, cls: 'nerve', note: '28 days of learned stimulus-specific leaflet habituation' },
      { name: 'Arabidopsis / shoot FLC H3K27me3 winter vernalization', v: 3.63e6, cls: 'nerve', note: '6 weeks of cumulative cold counted in histone marks' },
      { name: 'Datacenter SSD / DRAM hardware turnover (~8.3 yr @ 80 GW IT)', v: 8.3 * 3.15576e7, cls: 'sil', note: 'Active silicon storage refresh horizon' },
      { name: 'Norway spruce embryonic DNA-methylation imprint (19.6 Gbp)', v: 4.418e8, cls: 'nerve', note: '14+ yr maternal seed-warmth memory in bud phenology' },
      { name: 'Judean date palm desiccated seed dormancy (Masada)', v: 2000 * 3.15576e7, cls: 'cold', note: '2,000-yr viable embryo germinated at zero upkeep' },
      { name: 'Living Great Basin bristlecone pine trunk (Pinus longaeva)', v: 4856 * 3.15576e7, cls: 'cold', note: '4,856 annual climate rings in one living tree @ 0 W' },
      { name: 'Subfossil Alpine Scots pine Late-Glacial Miyake superstorm', v: 14300 * 3.15576e7, cls: 'cold', note: '14,300-yr single-year ¹⁴C solar-storm archive @ 0.000 W' },
      { gap: [20, 14300 * 3.15576e7], label: '10.35 orders of magnitude (20 s → 14,300 yr @ 0 W)' }
    ];
    const fmtSpan = s => s < 3600 ? sig(s, 3) + ' s' : s < 3.15e7 ? sig(s / 86400, 2) + ' d' : Math.round(s / 3.15576e7).toLocaleString('en-US') + ' yr';
    rows.forEach(r => { if (!r.gap) r.val = fmtSpan(r.v); });
    const tick = p => ({ 1: '10 s', 4: '3 hr', 7: '4 mo', 9: '32 yr', 11: '3,200 yr' }[p] || '10' + X.sup(p) + ' s');
    const table = '<thead><tr><th scope="col">Plant / benchmark memory tier</th><th scope="col">Retention span</th><th scope="col">Mechanism &amp; upkeep</th></tr></thead><tbody>' +
      rows.filter(r => !r.gap).map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + esc(r.val) + '</td><td>' + esc(r.note) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Trading millisecond nerve speed for slow vascular chemistry unlocked 10.35 orders of plant memory — culminating in 14,300-year solar-superstorm tree rings kept at zero watts.',
      sub: 'Retention duration on a logarithmic seconds axis across seven hierarchical plant and arboreal memory mechanisms, compared against the ~8.3-year hardware refresh cycle of datacenter digital media.',
      aria: 'Dot plot of plant and arboreal memory retention spans from 20 seconds in Venus flytraps to 14,300 years in subfossil Scots pine rings.',
      draw: W => dotRows(W, { lo: 1, hi: 12, rows, step: 2, stepNarrow: 3, tick }),
      notes: [],
      src: 'tree_computing_evolution_10d.csv and paper0_memory_persistence_ledger.csv (Bard et al. 2023; Gagliano et al. 2014).',
      table
    };
  }

  /* ---------- paper 12: two-tier write-energy surcharge, mammalian sleep scaling & amniote ultradian cycle ---------- */
  function p12MemoryThermo() {
    const M = (D.memThermo || []).filter(r => r.ratio > 0 && r.eStm > 0 && r.eLtm > 0 && !/^1\.|^5\./.test(r.stage) && !/Dionaea|Arabidopsis/i.test(r.sys));
    const draw = W => {
      const Lm = 54, R = 18, top = 22, h = 220, PW = W - Lm - R;
      const x = r => Lm + (lg(r) - 1.5) / (8.5 - 1.5) * PW;
      const y = s => top + (4.2 - lg(s)) / (4.2 - 2.4) * h;
      let g = '';
      [[300, '300×'], [1000, '1,000×'], [3000, '3,000×'], [10000, '10,000×']].forEach(([v, lbl]) => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [[2, '100×'], [4, '10⁴×'], [6, '10⁶×'], [8, '10⁸×']].forEach(([p, lbl]) => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // OLS fit: log10(E_LTM/E_STM) = 2.7304 + 0.1445 * log10(tau_LTM/tau_STM)
      g += '<path class="digline" d="M' + f1(x(100)) + ' ' + f1(y(Math.pow(10, 2.7304 + 0.1445 * 2))) + ' L' + f1(x(1e8)) + ' ' + f1(y(Math.pow(10, 2.7304 + 0.1445 * 8))) + '"/>';
      M.forEach(r => {
        const sur = r.eLtm / r.eStm;
        const cls = /required/i.test(r.slp) ? 'nerve' : 'sil';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.ratio)) + '" cy="' + f1(y(sur)) + '" r="5"><title>' + esc(r.name + ' (' + r.sys + '): τ ratio ' + X.sci(r.ratio) + '×, energy surcharge ' + Math.round(sur).toLocaleString('en-US') + '×') + '</title></circle>';
      });
      g += T('t', W - R - 4, y(8500), 'OLS slope +0.145 (R² = 0.59, p = 0.0003)', 'end');
      g += T('s', W - R - 4, y(8500) + 16, 'Median surcharge 5,000× → 98.98% ATP saved at 1% sleep promotion', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Neural memory tier</th><th scope="col">System</th><th scope="col">LTM / STM span</th><th scope="col">LTM / STM energy</th><th scope="col">Sleep-gated</th></tr></thead><tbody>' +
      M.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.sys) + '</td><td class="n">' + X.sci(r.ratio) + '×</td><td class="n">' + Math.round(r.eLtm / r.eStm).toLocaleString('en-US') + '×</td><td>' + esc(r.slp) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Locking a memory into permanent structural proteins costs a median 5,000× more energy than short-term synaptic phosphorylation — making two-tier sleep-gated caching save 98.98% of structural write ATP.',
      sub: 'Retention separation ratio (horizontal, log₁₀ τ_LTM / τ_STM) versus write-energy surcharge (vertical, log₁₀ E_LTM / E_STM) across 17 biological neural memory stages. Pink: sleep-required consolidation. Blue: early sleep-modulated circuits.',
      aria: 'Log-log plot of structural long-term write energy surcharge against temporal separation ratio across 17 biological neural stages showing positive scaling and 98.98% caching savings.',
      draw,
      notes: [
        'Biophysical write-energy ratios span 500× (C. elegans habituation) to 6,667× (mammalian hippocampal-neocortical engram maturation), with a positive log-log slope of +0.1445 ± 0.0313 (p = 3.34×10⁻⁴).',
        'Even if the write surcharge is conservatively cut 10× to 500×, sleep-gating 1% of daytime experiences into LTM still saves 98.8% of structural synthesis ATP.'
      ],
      src: 'memory_evolution.csv (26 milestones; 17 neural biological stages plotted).',
      table
    };
  }

  function p12SleepGuilds() {
    const isMam = r => r.clade.indexOf('Mammalia') === 0 || r.clade === 'Primates';
    const S = (D.sleepSpecies || []).filter(r => isMam(r) && r.body > 0 && r.tot > 0);
    const draw = W => {
      const Lm = 48, R = 18, top = 22, h = 225, PW = W - Lm - R;
      const x = m => Lm + (lg(m) - 0.8) / (7.0 - 0.8) * PW;
      const y = hr => top + (1.35 - lg(hr)) / (1.35 - 0.20) * h;
      let g = '';
      [[2, '2 h'], [4, '4 h'], [7, '7 h'], [10, '10 h'], [15, '15 h'], [20, '20 h']].forEach(([v, lbl]) => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [[10, '10 g'], [1000, '1 kg'], [100000, '100 kg'], [4000000, '4 t']].forEach(([v, lbl]) => {
        const xx = x(v);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // Herbivore OLS (slope -0.1657) vs Carnivore OLS (slope -0.0550)
      g += '<path class="neuline" d="M' + f1(x(500)) + ' ' + f1(y(Math.pow(10, 1.445 - 0.1657 * lg(500)))) + ' L' + f1(x(4e6)) + ' ' + f1(y(Math.pow(10, 1.445 - 0.1657 * lg(4e6)))) + '"/>';
      g += '<path class="digline" d="M' + f1(x(10)) + ' ' + f1(y(Math.pow(10, 1.325 - 0.0550 * lg(10)))) + ' L' + f1(x(2e5)) + ' ' + f1(y(Math.pow(10, 1.325 - 0.0550 * lg(2e5)))) + '"/>';
      S.forEach(r => {
        const isAq = r.clade === 'Mammalia_Aquatic';
        const cls = isAq ? 'cold' : r.guild === 'Herbivore' ? 'nerve' : r.guild === 'Carnivore' ? 'sil' : 'n2';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.body)) + '" cy="' + f1(y(r.tot)) + '" r="5"><title>' + esc(r.name + ' (' + r.guild + '): ' + r.tot + ' h/day, ' + r.remPct + '% REM, exposure ' + r.exp + '/5') + '</title></circle>';
      });
      g += T('t', x(2e5), y(14.5) - 6, 'Carnivores flat (β = −0.055, p = 0.19)', 'end');
      g += T('t', x(4e6), y(2.4) - 8, 'Herbivores steep (β = −0.166, R² = 0.81)', 'end');
      g += T('s', Lm + 6, top + 14, '+ Predation exposure: R² 0.61 → 0.83 (ΔAIC = +17.55, PGLS λ → 0.00)');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Mammal</th><th scope="col">Guild</th><th scope="col">Body mass (kg)</th><th scope="col">Total sleep (h)</th><th scope="col">REM (%)</th><th scope="col">Exposure (1–5)</th></tr></thead><tbody>' +
      S.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.guild) + '</td><td class="n">' + sig(r.body / 1000, 3) + '</td><td class="n">' + r.tot + '</td><td class="n">' + r.remPct + '%</td><td class="n">' + (r.exp != null ? r.exp : '—') + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Mammalian sleep duration tracks foraging and predation exposure rather than body size alone — raising R² from 0.61 to 0.83 (ΔAIC = +17.55) and collapsing phylogenetic signal to zero.',
      sub: 'Adult body mass versus daily total sleep duration across all 28 mammals (24 terrestrial + 4 aquatic). Pink: terrestrial herbivores (down to 2.0 h in wild elephants). Blue: carnivores (flat up to 13.5 h in lions). Grey: omnivores & primates. Dark: aquatic USWS/diving mammals.',
      aria: 'Log-log scatter plot of body mass versus daily sleep hours across 28 mammals separating herbivores, carnivores, primates/omnivores and aquatic marine mammals.',
      draw,
      notes: [
        'Terrestrial herbivores drop steeply with body mass (β = −0.1657 ± 0.0356, p = 0.0056) because giant grazers must forage 16–18+ h/day; carnivores stay flat (β = −0.0550, p = 0.187).',
        'Adding the 1–5 ecological exposure index collapses empirical PGLS λ from 0.825 down to 0.000 (ΔAIC_PGLS = +16.37), showing rapid ecological adaptation.'
      ],
      src: 'comparative_sleep_species.csv (48 species; 28 mammals plotted).',
      table
    };
  }

  function p12UltradianCycle() {
    const isAmn = r => r.clade.indexOf('Mammalia') === 0 || r.clade === 'Primates' || r.clade === 'Aves' || r.sub === 'Squamata';
    const A = (D.sleepSpecies || []).filter(r => isAmn(r) && r.brain > 0 && r.tc != null && r.tc > 0);
    const draw = W => {
      const Lm = 50, R = 18, top = 22, h = 225, PW = W - Lm - R;
      const x = br => Lm + (lg(br) - (-0.6)) / (3.85 - (-0.6)) * PW;
      const y = tc => top + (2.25 - lg(tc)) / (2.25 - 0.05) * h;
      let g = '';
      [[1.5, '1.5 m'], [3, '3 m'], [10, '10 m'], [30, '30 m'], [90, '90 m'], [150, '150 m']].forEach(([v, lbl]) => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [[0.5, '0.5 g'], [5, '5 g'], [50, '50 g'], [500, '500 g'], [5000, '5 kg']].forEach(([v, lbl]) => {
        const xx = x(v);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // Mammal line (1.1653 + 0.2307 * log10 M_brain) vs Avian clade-grade line (-0.6068 dex shift)
      g += '<path class="digline" d="M' + f1(x(0.4)) + ' ' + f1(y(Math.pow(10, 1.1653 + 0.2307 * lg(0.4)))) + ' L' + f1(x(5000)) + ' ' + f1(y(Math.pow(10, 1.1653 + 0.2307 * lg(5000)))) + '"/>';
      g += '<path class="neuline" d="M' + f1(x(0.45)) + ' ' + f1(y(Math.pow(10, 1.1653 - 0.6068 + 0.2220 * lg(0.45)))) + ' L' + f1(x(60)) + ' ' + f1(y(Math.pow(10, 1.1653 - 0.6068 + 0.2220 * lg(60)))) + '"/>';
      A.forEach(r => {
        const grp = r.clade === 'Aves' ? 'Bird' : r.sub === 'Squamata' ? 'Reptile' : 'Mammal';
        const cls = grp === 'Bird' ? 'nerve' : grp === 'Reptile' ? 'cold' : 'sil';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.brain)) + '" cy="' + f1(y(r.tc)) + '" r="5"><title>' + esc(r.name + ' (' + grp + '): brain ' + r.brain + ' g, cycle ' + r.tc + ' min, ' + r.tot + ' h sleep, ' + r.remPct + '% REM') + '</title></circle>';
      });
      g += T('t', x(1500), y(95) - 10, 'Mammals β = 0.231 (PGLS λ = 0.92; Human 90 m)', 'end');
      g += T('t', x(55), y(10) + 16, 'Birds cycle 4.04× faster (ΔAIC = +41.85)', 'start');
      g += T('s', Lm + 6, top + 14, 'Primate outlier: Homo sapiens #1 shortest sleep (7.0 h) & #1 highest REM (22.0%, p = 0.046)');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Amniote species</th><th scope="col">Clade</th><th scope="col">Brain mass (g)</th><th scope="col">Ultradian cycle (min)</th><th scope="col">REM (%)</th></tr></thead><tbody>' +
      A.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.clade === 'Aves' ? 'Bird' : r.sub === 'Squamata' ? 'Reptile' : 'Mammal') + '</td><td class="n">' + r.brain + '</td><td class="n">' + r.tc + '</td><td class="n">' + r.remPct + '%</td></tr>').join('') + '</tbody>';
    return {
      say: 'Mammalian sleep cycles obey a quarter-power brain scaling law (β = 0.231, PGLS λ = 0.92), while compact high-temperature avian brains cycle 4.04× faster at matched mass (ΔAIC = +41.85).',
      sub: 'Brain mass versus ultradian NREM–REM cycle period across 35 amniotes. Blue: mammals (26). Pink: birds (7, 2.5–12 min cycles). Dark: squamate reptiles (2, ~1.3 min).',
      aria: 'Log-log plot of brain mass against ultradian sleep cycle period across 35 amniotes showing quarter-power scaling in mammals and a 4.04× faster grade shift in birds.',
      draw,
      notes: [
        'Terrestrial mammal OLS exponent 0.2307 ± 0.0238 (bootstrap 95% CI [0.188, 0.267]) is statistically indistinguishable from Savage & West’s theoretical 0.25 (p = 0.427), with strong phylogenetic signal (λ = 0.915, LRT = 7.87, p = 0.005).',
        'In the N = 8 primate submatrix (holding Homo sapiens out-of-sample), humans are simultaneously Rank #1 shortest total sleep (7.0 h vs 8.43 h predicted) and Rank #1 highest REM% (22.0% vs 13.99% predicted, one-sided p = 0.0463).'
      ],
      src: 'comparative_sleep_species.csv (35 amniotes with measured ultradian cycle periods).',
      table
    };
  }

  /* ---------- paper 13: iso-information hyperbola, neural grade shift & 200 ms turn / exosomatic escape ---------- */
  function p13IsoInfo() {
    const C = D.coupeRates || [];
    const draw = W => {
      const Lm = 50, R = 18, top = 22, h = 230, PW = W - Lm - R;
      const x = hz => Lm + (lg(hz) - (-0.7)) / (1.05 - (-0.7)) * PW;
      const y = bpu => top + (1.30 - lg(bpu)) / (1.30 - (-0.25)) * h;
      let g = '';
      [[0.7, '0.7 b'], [1.5, '1.5 b'], [3, '3 b'], [6, '6 b'], [12, '12 b'], [18, '18 b']].forEach(([v, lbl]) => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [[0.25, '0.25 Hz'], [0.5, '0.5 Hz'], [1, '1 Hz'], [2, '2 Hz'], [4, '4 Hz'], [8, '8 Hz']].forEach(([v, lbl]) => {
        const xx = x(v);
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl, 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // 39.27 bits/s human iso-information hyperbola (bpu = 39.27 / hz) and 11.0 bits/s non-human ceiling
      let pHum = '', pAni = '';
      for (let k = 0; k <= 40; k++) {
        const hz = Math.pow(10, 0.30 + k / 40 * (0.96 - 0.30));
        const bpu = 39.27 / hz;
        if (bpu <= 19.5 && bpu >= 0.6) pHum += (pHum ? ' L' : 'M') + f1(x(hz)) + ' ' + f1(y(bpu));
      }
      for (let k = 0; k <= 40; k++) {
        const hz = Math.pow(10, -0.25 + k / 40 * (0.96 - (-0.25)));
        const bpu = 11.0 / hz;
        if (bpu <= 19.5 && bpu >= 0.6) pAni += (pAni ? ' L' : 'M') + f1(x(hz)) + ' ' + f1(y(bpu));
      }
      g += '<path class="digline" d="' + pHum + '"/>';
      g += '<path class="neuline" style="stroke-dasharray:4 3" d="' + pAni + '"/>';
      C.forEach(r => {
        const cls = r.cat === '1_human_spoken' ? 'sil'
          : r.cat === '2_human_nonspoken_live' ? 'cold'
          : r.cat === '3_human_reading_written' ? 'n2' : 'nerve';
        const rad = (r.code === 'asl' || r.code === 'ptl' || r.code === 'ja' || r.code === 'cmn' || r.code === 'paniscus') ? 5.6 : 4.7;
        g += '<circle class="' + cls + '" cx="' + f1(x(r.hz)) + '" cy="' + f1(y(r.bpu)) + '" r="' + rad + '"><title>' + esc(r.name + ' (' + r.mod + '): ' + r.hz + ' Hz × ' + r.bpu + ' bits/unit = ' + r.bps + ' bits/s') + '</title></circle>';
      });
      g += T('t', W - R - 4, y(17.2), '39.3 bits/s human iso-rate (β = −0.991, R² = 0.985, 8.15× compression)', 'end');
      g += T('s', x(2.35) + 8, y(15.96) + 4, 'ASL & ISN sign (36.8 b/s)');
      g += T('s', x(4.80) - 8, y(6.77) - 8, 'Protactile touch (32.5 b/s)', 'end');
      g += T('t', x(0.65), y(11.0 / 0.65) + 15, 'Non-human ceiling ≤ 11.0 bits/s (p = 3.1×10⁻⁶)', 'start');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Language / system</th><th scope="col">Modality</th><th scope="col">Unit rate (Hz)</th><th scope="col">Density (bits/unit)</th><th scope="col">Throughput (bits/s)</th></tr></thead><tbody>' +
      C.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.mod) + '</td><td class="n">' + r.hz + '</td><td class="n">' + r.bpu + '</td><td class="n">' + r.bps + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Across 17 spoken languages, sign languages and DeafBlind touch, faster gestures carry proportionally fewer bits (slope −0.991, R² = 0.985) — converging on ~33–39 bits/s, more than triple any animal repertoire.',
      sub: 'Unit rate (syllables, signs, touches or calls per second) versus Shannon information per unit across all 36 empirical benchmarks. Blue: 17 Coupé spoken languages (mean 39.27 ± 0.73 bits/s, CV = 1.85%). Dark: ASL, ISN, Protactile touch & whistled/drummed surrogates. Grey: silent foveal & Braille reading (up to 52 bits/s). Pink: 11 animal benchmarks (1.8–11.0 bits/s).',
      aria: 'Log-log plot of unit rate versus information density across 36 human spoken, signed, tactile, written and animal communication systems showing the −0.991 iso-information hyperbola.',
      draw,
      notes: [
        'OLS across the 17 spoken language means gives log₁₀(bits/syl) = 1.586 − (0.9912 ± 0.0314)·log₁₀(Hz), statistically indistinguishable from an exact −1.000 iso-rate hyperbola (p = 0.782), compressing component variance 8.15-fold.',
        'DeafBlind Protactile/Tadoma touch (32.5 bits/s at zero light and zero sound) and visual sign (36.8 bits/s) confirm that the ~35–39 bits/s ceiling reflects central cortical working-memory chunking rather than vocal-tract mechanics.'
      ],
      src: 'coupe_crosslinguistic_and_animal_rates.csv (36 systems; Coupé et al. 2019, Bellugi & Fischer 1972, Reed et al. 1995, Brysbaert 2019).',
      table
    };
  }

  function p13NeuralGrade() {
    const exo = { 'cuneiform-clay-writing': 1, 'proto-sinaitic-alphabet': 1, 'panini-formal-metagrammar': 1, 'gutenberg-print-replication': 1, 'morse-telegraph-shannon-codec': 1, 'global-internet-unicode-web': 1, 'multimodal-transformer-llm': 1, 'blombos-ochre-bead-symbols': 1 };
    const B = (D.lang10d || []).filter(r => r.ineu > 0 && !exo[r.slug]);
    const draw = W => {
      const Lm = 50, R = 18, top = 22, h = 225, PW = W - Lm - R;
      const x = n => Lm + (lg(n) - 2.0) / (10.6 - 2.0) * PW;
      const y = bps => top + (1.75 - lg(bps)) / (1.75 - (-1.15)) * h;
      let g = '';
      [[0.1, '0.1'], [0.5, '0.5'], [2, '2'], [10, '10'], [40, '40 b/s']].forEach(([v, lbl]) => {
        const yy = y(v);
        g += L('grid', Lm, yy, W - R, yy) + T('tk', Lm - 6, yy + 4, lbl, 'end');
      });
      [[2, '100'], [4, '10⁴'], [6, '10⁶'], [8, '10⁸'], [10, '10¹⁰']].forEach(([p, lbl]) => {
        const xx = x(Math.pow(10, p));
        g += L('grid', xx, top, xx, top + h) + T('tk', xx, top + h + 16, lbl + ' neu', 'middle');
      });
      g += L('ax', Lm, top + h, W - R, top + h);
      // Non-human OLS: log10(bps) = -1.0180 + 0.1986 * log10(N_int)
      g += '<path class="neuline" d="M' + f1(x(250)) + ' ' + f1(y(Math.pow(10, -1.0180 + 0.1986 * lg(250)))) + ' L' + f1(x(1.63e10)) + ' ' + f1(y(Math.pow(10, -1.0180 + 0.1986 * lg(1.63e10)))) + '"/>';
      // Vertical 3.82x grade-shift arrow at 16.3B cortical neurons (10.25 -> 39.15 bits/s)
      const xh = x(1.63e10), yPred = y(10.25), yObs = y(39.15);
      g += '<line x1="' + f1(xh) + '" y1="' + f1(yPred) + '" x2="' + f1(xh) + '" y2="' + f1(yObs + 6) + '" style="stroke:var(--c-prog);stroke-width:2.2;stroke-dasharray:3 2"/>';
      B.forEach(r => {
        const isHum = r.grp === 'Human & exosomatic' || /^Homo |^Early Homo|^Australopithecus/.test(r.who);
        const cls = r.grp === 'Human & exosomatic' ? 'sil' : isHum ? 'cold' : 'nerve';
        g += '<circle class="' + cls + '" cx="' + f1(x(r.ineu)) + '" cy="' + f1(y(r.bps)) + '" r="' + (r.slug === 'sapiens-spoken-universal-39bps' ? 6 : 4.7) + '"><title>' + esc(r.name + ' (' + r.who + '): ' + X.sci(r.ineu) + ' integrative neurons, ' + r.bps + ' bits/s') + '</title></circle>';
      });
      g += T('t', x(1e7), y(1.8) + 18, 'Non-human β = 0.199 ± 0.014 (N = 38, R² = 0.85)', 'middle');
      g += T('t', xh - 8, (yPred + yObs) / 2 + 4, '+3.82× recursive grade shift (39.15 vs 10.25 b/s)', 'end');
      return { h: top + h + 26, svg: g };
    };
    const table = '<thead><tr><th scope="col">Stage</th><th scope="col">Species / system</th><th scope="col">Integrative neurons</th><th scope="col">Throughput (bits/s)</th><th scope="col">10D index</th></tr></thead><tbody>' +
      B.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.who) + '</td><td class="n">' + X.sci(r.ineu) + '</td><td class="n">' + r.bps + '</td><td class="n">' + r.idx + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Expanding integrative brain circuits eight orders of magnitude lifts animal signal bit rates as the fifth root of neuron count (β = 0.199) — before human duality of patterning and recursion jump 3.82× above the curve.',
      sub: 'Integrative forebrain/ganglion neuron count versus Shannon throughput across all 49 biological neural communication stages. Pink: 38 non-human invertebrate and vertebrate stages. Dark: hominin intermediates. Blue: modern human spoken, signed, tactile and whistled channels.',
      aria: 'Log-log scatter plot of integrative neurons versus communication bit rate across 49 biological neural stages showing 0.199 fifth-root non-human scaling and the 3.82× positive human grade shift.',
      draw,
      notes: [
        'In our 63×10 standardized SVD morphospace (93.40% variance in PC1–3), vocal production learning strongly drives phonological combinatorics (r = 0.942, p = 1.8×10⁻²¹), yet vocal phonology and semantic displacement remain orthogonal across birds and vocal mammals (r = 0.035, p = 0.897) until their hominin fusion.'
      ],
      src: 'language_communication_10d.csv (63 stages; 49 biological neural stages plotted).',
      table
    };
  }

  function p13TurnAndPersistence() {
    const rows = [
      { name: 'Spoken, signed & tactile human utterances (acoustic/visual fade)', v: 1.5, cls: 'nerve', note: '200 ms universal turn gap (3× faster than 600 ms word planning); 39.2 b/s' },
      { name: 'African elephant 20-Hz rumble + Rayleigh seismic ground wave', v: 30, cls: 'nerve', note: '6–10 km savanna reach; arbitrary individual vocal names (7.8 b/s)' },
      { name: 'Leafcutter ant pheromone highway trail (Atta cephalotes)', v: 1800, cls: 'nerve', note: '30-min volatile chemical stigmergy coordinating millions of workers' },
      { name: 'Physarum brainless slime-mold extracellular repellent trail', v: 7200, cls: 'cold', note: '2-hr external spatial memory avoiding already-searched ground' },
      { name: 'Global WDM subsea laser fiber + cloud SSD/DRAM buffers', v: 3.0e9, cls: 'sil', note: '10¹² bits/s single-fiber bandwidth (2.55×10¹⁰× human speech)' },
      { name: 'Gutenberg movable-type rag/acid-free printed scientific books', v: 1.8e10, cls: 'sil', note: '~570 yr unpowered retention; silent foveal reading at 51.8 bits/s' },
      { name: 'Proto-Sinaitic & Phoenician/Greek 22-letter stone/papyrus inscriptions', v: 1.0e11, cls: 'cold', note: '~3,200 yr persistence; compresses 900 signs to 22 phoneme letters' },
      { name: 'Sumerian Uruk baked-clay cuneiform tablets (3200 BCE)', v: 1.6e11, cls: 'cold', note: '>5,000 yr zero-watt persistence (1.07×10¹¹× spoken sound)' },
      { gap: [1.5, 1.6e11], label: '1.07×10¹¹× persistence jump from ephemeral speech (1.5 s) to clay writing' },
      { name: 'Blombos Cave engraved haematite ochre & shell badges (75 ka)', v: 2.4e12, cls: 'cold', note: '75,000-yr archaeological survival of conventional symbolic identity' }
    ];
    const fmtDur = s => s < 60 ? sig(s, 3) + ' s' : s < 3600 ? sig(s / 60, 3) + ' min' : s < 86400 * 30 ? sig(s / 3600, 3) + ' hr' : Math.round(s / 3.15576e7).toLocaleString('en-US') + ' yr';
    rows.forEach(r => { if (!r.gap) r.val = fmtDur(r.v); });
    const tick = p => ({ 0: '1 s', 3: '17 min', 6: '12 d', 9: '32 yr', 12: '32 kyr' }[p] || '10' + X.sup(p) + ' s');
    const table = '<thead><tr><th scope="col">Communication stage</th><th scope="col">Signal persistence</th><th scope="col">Turn-taking &amp; channel architecture</th></tr></thead><tbody>' +
      rows.filter(r => !r.gap).map(r => '<tr><td>' + esc(r.name) + '</td><td class="n">' + esc(r.val) + '</td><td>' + esc(r.note) + '</td></tr>').join('') + '</tbody>';
    return {
      say: 'Live animal and human conversations lock onto a conserved ~200-millisecond predictive turn-taking clock whose signals vanish in 1.5 seconds — until writing froze speech 107 billion times longer onto clay.',
      sub: 'Unpowered signal persistence on a logarithmic seconds axis from ephemeral 1.5-second speech/sign turns through chemical stigmergy to 5,000-year clay cuneiform and 75,000-year engraved ochre.',
      aria: 'Dot plot of communication signal persistence from 1.5 seconds in spoken and signed conversation to 1.6×10¹¹ seconds in baked clay tablets and 2.4×10¹² seconds in engraved ochre.',
      draw: W => dotRows(W, { lo: 0, hi: 13, rows, step: 3, stepNarrow: 3, tick }),
      notes: [
        'Across all 40 coupled dyadic biological stages (insects, frogs, duetting wrens, marmosets, apes, and spoken/signed/tactile humans), median turn-taking latency is 200.0 ms (IQR [190, 225] ms) — 3.00× faster than the ~600 ms required to plan a single human word, proving predictive oscillator coupling.',
        'Exosomatic media decouple both axes simultaneously: baked clay extends persistence 1.07×10¹¹-fold at 0 W, while WDM optical fiber expands single-channel bit rate 2.55×10¹⁰-fold to 10¹² bits/s.'
      ],
      src: 'language_communication_10d.csv (63 stages; Stivers et al. 2009, Levinson 2016, Schmandt-Besserat 1992).',
      table
    };
  }

  const FIGS = {
    1: [p1Ladder, p1Metre, p1SpaceTime],
    2: [p2Parts, p2Density, p2Grades],
    3: [p3Waiting, p3Energy, p3LogOdds],
    4: [p4Mirror, p4Library, p4Density],
    5: [p5Ladder, p5Superorganisms, p5Whisper],
    6: [p6Crossover, p6Childhood, p6TrainingGap],
    7: [p7Compression, p7Funnel, p7SensorEnergy],
    8: [p8ThreePhase, p8Cooling, p8Extinctions],
    9: [p9EigenLaw, p9EnergySpeed, p9Automata],
    10: [p10Zones, p10LightTime, p10Compression],
    11: [p11ZeroWatt, p11XylemSafety, p11BiosphereCarbon, p11MemorySpan],
    12: [p12MemoryThermo, p12SleepGuilds, p12UltradianCycle],
    13: [p13IsoInfo, p13NeuralGrade, p13TurnAndPersistence]
  };
  const INTRO = {
    1: 'Three live figures drawn directly from the 33-substrate hardware benchmark table across 14.8 orders of latency and 14.2 orders of energy efficiency.',
    2: 'Three live figures drawn directly from the 54-species central-nervous-system evolution table.',
    3: 'Three live figures drawn directly from the 17-benchmark deliberation speed-accuracy-energy ledger.',
    4: 'Three live figures drawn directly from the memory persistence ledger, hominin table and 68-moment census.',
    5: 'Two empirical figures drawn directly from the 22-milestone collective organization ledger, plus the illustrative serial-relay model.',
    6: 'Three live figures drawn directly from the 10D brain, genome and sexual-reproduction ledgers.',
    7: 'Three live figures drawn directly from the 36-system 10D eye ledger and 30-milestone sensory-executive funnel.',
    8: 'Three live figures drawn directly from the 68-moment paleoclimate, largest-brain and extinction crisis ledgers.',
    9: 'Three live figures drawn directly from the 24-row constructor ledger and 22-row molecular and cellular-automaton table.',
    10: 'Three live figures drawn directly from the 2026 six-zone spacecraft inventory and 18 historical off-world milestones.',
    11: 'Four live figures drawn directly from the 42-stage 10D arboreal computing ledger, 36-species xylem hydraulics table, 7-biome forest closure, and 68-moment woody biosphere trajectory.',
    12: 'Three live figures drawn directly from the 26-milestone memory evolution ledger and the 48-species comparative phylogenetic sleep matrix.',
    13: 'Three live figures drawn directly from the 36-system cross-linguistic/signed/tactile/animal bit-rate table and the 63-stage 10D language and communication ledger.'
  };
  let built = [], ro = null;

  X.paperFigureSection = function (id) {
    if (!FIGS[id] || !D.hw) return '<section><h2>Figures</h2><p class="muted">The figures for this paper could not be loaded.</p></section>';
    built = FIGS[id].map(fn => fn());
    return '<section><h2>Figures</h2><p class="muted">' + esc(INTRO[id]) + '</p>' + built.map((f, i) =>
      '<figure class="frame pfx"><p class="fig-say">' + esc(f.say) + '</p><p class="fig-sub">' + esc(f.sub) + '</p>' +
      '<div class="pfw"><svg class="pf" id="pfx' + i + '" role="img" aria-label="' + esc(f.aria) + '"></svg></div>' +
      (f.timeKey ? '<p class="time-key" data-time-key></p>' : '') +
      (f.notes.length ? '<div class="fig-note"><b>Calibration &amp; scope notes</b><ul>' + f.notes.map(n => '<li>' + esc(n) + '</li>').join('') + '</ul></div>' : '') +
      '<p class="fig-src">Data: ' + esc(f.src) + '</p>' +
      '<details class="fig-nums"><summary>Show the numbers</summary><div class="pfx-tw" tabindex="0" role="region" aria-label="' + esc(f.say) + ' data table"><table class="pfx-tbl">' + f.table + '</table></div></details></figure>').join('') + '</section>';
  };

  X.paperFigures = function () {
    if (ro) { ro.disconnect(); ro = null; }
    const draw = (svg, f) => {
      const W = Math.floor(svg.parentNode.clientWidth); if (!W || svg._w === W) return;
      svg._w = W; const out = f.draw(W);
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.ceil(out.h)); svg.setAttribute('width', W); svg.setAttribute('height', Math.ceil(out.h));
      svg.innerHTML = out.svg;
    };
    built.forEach((f, i) => { const svg = document.getElementById('pfx' + i); if (svg) draw(svg, f); });
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => built.forEach((f, i) => { const svg = document.getElementById('pfx' + i); if (svg) draw(svg, f); }));
      document.querySelectorAll('.pfx .pfw').forEach(el => ro.observe(el));
    }
    if (X.timeKeys) X.timeKeys();
  };
})();
