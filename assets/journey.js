(function () {
  'use strict';
  const X = window.SIX;
  X.chrome('journey');
  const $ = id => document.getElementById(id);
  const esc = X.esc;

  let cur = 0;
  let selPart = null;
  let openMyth = null;
  let tourOnly = false;
  let allGauges = false;
  let cmpIdx = 0;
  let cmpOpen = false;
  let viewMode = (new URLSearchParams(location.search).get('view') === 'stairs') ? 'stairs' : 'card';
  let stairsAll = true;
  let stairsBuiltKey = '';
  const KS = window.SI_KID_STORIES || { TRAILS: [], STOPS: {} };
  let activeTrailId = new URLSearchParams(location.search).get('trail') || null;
  if (activeTrailId && !KS.TRAILS.some(t => t.id === activeTrailId)) activeTrailId = null;
  let storySpeaking = false;
  const synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;

  function activeTrailObj() {
    if (!(X.isKids && X.isKids()) || !activeTrailId) return null;
    return KS.TRAILS.find(t => t.id === activeTrailId) || null;
  }

  function stopStorySpeech() {
    storySpeaking = false;
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
    const btn = document.querySelector('[data-speak-stop]');
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      const lbl = btn.querySelector('.ks-speak-lbl');
      if (lbl) lbl.textContent = 'Read story to me';
    }
    document.querySelectorAll('.kid-story-paras p.speaking').forEach(p => p.classList.remove('speaking'));
  }
  window.addEventListener('pagehide', stopStorySpeech);

  function renderKidTrails() {
    const sec = $('kidTrailsSec');
    if (!sec || !KS.TRAILS.length) return;
    sec.innerHTML =
      '<div class="kid-trails-head">' +
        '<div><span class="sub">6 themed adventures · Real science photos</span><h2 id="kidTrailsH">Pick a Story Trail</h2></div>' +
        (activeTrailId ? '<button type="button" class="btn sm ghost" data-clear-trail="1">Show all 68 stops</button>' : '') +
      '</div>' +
      '<div class="kid-trails-grid">' +
        KS.TRAILS.map(t => {
          const on = activeTrailId === t.id;
          return '<button type="button" class="kid-trail-card" data-pick-trail="' + esc(t.id) + '" aria-pressed="' + on + '" style="--tc:' + t.color + '">' +
            '<span class="kt-art"><img src="' + esc(t.photo) + '" alt="" width="160" height="120" loading="lazy"></span>' +
            '<span class="kt-body">' +
              '<span class="kt-meta">' + t.stops.length + ' chapters' + (on ? ' · Playing now' : '') + '</span>' +
              '<b>' + esc(t.title) + '</b>' +
              '<span class="kt-blurb">' + esc(t.blurb) + '</span>' +
            '</span>' +
          '</button>';
        }).join('') +
      '</div>';
  }
  renderKidTrails();
  if ($('kidTrailsSec')) {
    $('kidTrailsSec').addEventListener('click', ev => {
      if (ev.target.closest('[data-clear-trail]')) {
        activeTrailId = null;
        renderKidTrails();
        select(cur, true, true);
        return;
      }
      const btn = ev.target.closest('[data-pick-trail]');
      if (!btn) return;
      const tid = btn.dataset.pickTrail;
      if (activeTrailId === tid) {
        activeTrailId = null;
        renderKidTrails();
        select(cur, true, true);
        return;
      }
      activeTrailId = tid;
      tourOnly = false;
      if ($('tourOnly')) $('tourOnly').checked = false;
      if (viewMode === 'stairs') setViewMode('card', false);
      const tr = KS.TRAILS.find(t => t.id === tid);
      renderKidTrails();
      if (tr && tr.stops.length) {
        const curEp = X.E[cur].id;
        const targetEp = tr.stops.indexOf(curEp) >= 0 ? curEp : tr.stops[0];
        const targetIdx = X.IDX[targetEp] != null ? X.IDX[targetEp] : 0;
        select(targetIdx, true, true);
        const cardEl = $('card');
        if (cardEl) {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          cardEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
  }

  document.querySelectorAll('.n-stops').forEach(el => { el.textContent = X.STOPS.length; });

  /* ---------- act rail ---------- */
  $('actRail').innerHTML = X.ACTS.map(a => {
    const stops = X.STOPS.filter(s => s.i >= a.i0 && s.i <= a.i1);
    return '<button type="button" class="act-seg" data-act="' + a.n + '" style="--ac:' + a.color + ';--w:' + Math.max(2, stops.length) + '" title="Act ' + a.n + ': ' + esc(a.name) + '" aria-label="Act ' + a.n + ': ' + esc(a.name) + '">' +
      '<span class="an">' + a.n + '<span class="full"> · ' + esc(a.name) + '</span></span><span class="dots">' + stops.map(s => '<i data-i="' + s.i + '"' + (s.tour ? ' data-tour="1"' : '') + '></i>').join('') + '</span></button>';
  }).join('');
  $('actRail').addEventListener('click', ev => {
    const dot = ev.target.closest('i[data-i]');
    if (dot) {
      ev.stopPropagation();
      const idx = Number(dot.dataset.i);
      if (viewMode === 'stairs' && !stairsAll && window.SI_STAIRS && !window.SI_STAIRS.hasLandmark(X.E[idx].id)) {
        stairsAll = true; syncStairsButtons();
      }
      select(idx, viewMode === 'stairs', true);
      return;
    }
    const b = ev.target.closest('[data-act]'); if (!b) return;
    const a = X.ACTS.find(x => x.n === b.dataset.act);
    const pool = viewMode === 'stairs'
      ? (stairsAll ? X.STOPS : X.STOPS.filter(s => window.SI_STAIRS && window.SI_STAIRS.hasLandmark(s.epoch)))
      : (tourOnly ? X.TOUR : X.STOPS);
    const first = pool.find(s => s.i >= a.i0 && s.i <= a.i1);
    select(first ? first.i : a.i0, viewMode === 'stairs', true);
    if (viewMode === 'stairs' && window.SI_STAIRS) window.SI_STAIRS.scrollToAct($('stairsView'), a.n);
  });

  /* ---------- chart ---------- */
  const READ = 'Click any column or drag the slider to jump there. Each step up is ten times more.';
  $('legend').innerHTML = X.LEGEND;
  const ch = X.chart($('chart'), {
    height: 260,
    slider: $('slider'),
    onPick: i => select(i, false, true),
    onSlide: (i, done) => select(i, true, done ? 'slide' : 'live'),
    onHover: i => { $('readout').textContent = i == null ? READ : X.fmtTime(X.E[i].t) + ' · ' + (X.STOP[X.E[i].id] ? X.STOP[X.E[i].id].who + ': ' : '') + X.titleOf(i); }
  });

  // When "Key milestones (24)" is active, compare board upgrades and deltas against the previous milestone
  function prevBaseIdx(i) {
    if (i <= 0) return -1;
    if (!tourOnly) return i - 1;
    const prev = X.TOUR.filter(s => s.i < i).pop();
    return prev ? prev.i : 0;
  }

  /* ---------- card pieces ---------- */
  function gaugeRow(g, i, pIdx) {
    const v = X.E[i][g.k], p = pIdx >= 0 ? X.E[pIdx][g.k] : null;
    const [lo, hi] = X.RANGE[g.k];
    const w = v > 0 ? Math.max(3, (Math.log10(v) - lo) / ((hi - lo) || 1) * 100) : 0;
    const d = X.delta(v, p);
    const cls = d.charAt(0) === '−' ? 'down' : (d.charAt(0) === '×' || d === 'new') ? 'up' : '';
    return '<div class="g-row"><div class="g-label">' + g.label + '<span class="sym x-only">' + g.sym + '</span></div>' +
      '<div class="g-val">' + (X.COLOF[g.k] ? X.numBtn(X.COLOF[g.k], (g.fmt ? g.fmt(v) : X.sci(v)) + (g.unit ? ' <span class="g-unit">' + g.unit + '</span>' : ''), i) : (g.fmt ? g.fmt(v) : X.sci(v))) + '</div>' +
      '<div class="g-bar"><span style="width:' + w.toFixed(1) + '%;background:' + g.color + '"></span></div><div class="g-delta ' + cls + '">' + (d === 'same' ? '' : d) + '</div></div>';
  }
  function moved(g, i, pIdx) {
    if (pIdx < 0 || i === pIdx) return 0;
    const v = X.E[i][g.k], p = X.E[pIdx][g.k];
    if (v > 0 && p > 0) return Math.abs(Math.log10(v / p));
    return (v > 0) !== (p > 0) ? 99 : 0;
  }
  function citations(e, i) {
    const set = new Set((e.cites.match(/\d+/g) || []).map(Number));
    if (i != null) X.newAt(i).forEach(u => (u.refs || []).forEach(r => set.add(Number(r))));
    const nums = Array.from(set).filter(Boolean).sort((a, b) => a - b);
    return nums.length ? '<ol class="refs">' + nums.map(n => '<li value="' + n + '">' + esc(X.SI.refs[n] || 'Reference ' + n) + '</li>').join('') + '</ol>' : '';
  }
  function rawTable(i) {
    const CEN = window.SI_CENSUS;
    if (!CEN) return '<p class="note">Loading all 72 census columns…</p>';
    const row = CEN.rows[i];
    return '<details class="evid-disc"><summary>All ' + CEN.columns.length + ' census columns for this moment</summary><div class="raw" style="margin-top:8px"><table><tbody>' +
      CEN.columns.map((c, k) => '<tr><th scope="row">' + esc(c) + '</th><td>' + esc(row[k]) + '</td></tr>').join('') + '</tbody></table></div></details>';
  }
  function needRaw() {
    if (!document.body.classList.contains('expert') || window.SI_CENSUS) return;
    X.loadCensus(() => { const b = $('rawBox'); if (b) b.innerHTML = rawTable(cur); });
  }
  document.addEventListener('si:expert', needRaw);

  const norm = t => t.toLowerCase().replace(/[^a-z0-9 ]+/g, '');
  const proper = t => t.match(/\b[A-Z][a-z]{4,}\b/g) || [];
  function othersOf(e, st) {
    const names = [st.who, st.taxon].map(norm).filter(Boolean);
    const words = proper(st.taxon).concat(proper(st.who.replace(/^\S+/, ''))).map(w => new RegExp('\\b' + norm(w).replace(/s$/, '')));
    return e.clade.split(/,\s*(?![^()]*\))/).filter(c => {
      const n = norm(c);
      return n && !names.some(x => n.includes(x)) && !words.some(w => w.test(n));
    }).join(', ');
  }

  function miniBoard(i, label) {
    const e = X.E[i];
    return '<figure class="mini"><figcaption>' + label + '</figcaption>' +
      '<div class="mini-nums"><span><b>' + X.sci(e.cells) + '</b> cells</span><span><b>' + X.sci(e.cneu) + '</b> nerve/s</span><span><b>' + X.sci(e.mexo) + '</b> outside bits</span><span><b>' + X.watts(e.ptot) + '</b></span></div>' +
      '<div class="mini-board">' + X.ORDER.map(k => {
        const p = X.PK[k], s = X.stateAt(k, i);
        return '<span class="' + (s ? '' : 'off') + '" style="--pc:' + p.color + '" title="' + p.name + '">' + (s ? esc(s.label) : 'Not yet') + '</span>';
      }).join('') + '</div></figure>';
  }

  function fmtRadius(m) {
    if (!m || m <= 0) return '';
    if (m >= 1000) return X.plain(m / 1000) + ' km';
    if (m >= 1) return X.plain(m) + ' m';
    return X.plain(m * 100) + ' cm';
  }

  // Each milestone card shows its own date: it may sit at a stop a little before or after it.
  function whenOf(t) {
    if (!(t > 0)) return 'Today';
    return (t * 1e6 < 10000 ? 'In ' : 'About ') + X.fmtTime(t);
  }

  // How a milestone's date is known (N1): evidence type, range and note, in the Expert block.
  const EVID = { fossil: 'Fossil', molecular_clock: 'Gene clock', living_inference: 'Inferred from living species', measured: 'Measured', estimate: 'Estimate' };
  function dateHtml(r) {
    if (!r.ev) return '';
    const range = (r.lo > 0 && r.hi > 0 && r.lo !== r.hi) ? ', between ' + X.fmtTime(r.hi) + ' and ' + X.fmtTime(r.lo) : '';
    return '<p class="spot-src">Date: ' + esc(EVID[r.ev] || r.ev) + range + (r.dn ? '. ' + esc(r.dn) : '') + (r.ds ? ' (' + esc(r.ds) + ')' : '') + '</p>';
  }

  // Plain title, date and sentence for everyone (principle 1); the formal name, circuit, counts and source in Expert view.
  function spotCard(r, neural) {
    const pills = [];
    if (neural) {
      if (r.neu > 0) pills.push('<b>' + X.sci(r.neu) + '</b> neurons');
      if (r.syn > 0) pills.push('<b>' + X.sci(r.syn) + '</b> synapses');
      if (r.vel > 0) pills.push('<b>' + (r.vel >= 1e5 ? X.sci(r.vel) + ' m/s' : X.plain(r.vel) + ' m/s') + '</b> signal speed');
      if (r.comp > 1) pills.push('<b>' + X.plain(r.comp) + ':1</b> sensory compression');
      if (r.tau > 0) pills.push('<b>' + (r.tau >= 3600 ? X.plain(r.tau / 3600) + ' hr' : X.plain(r.tau) + ' s') + '</b> horizon');
    } else {
      if (r.size > 0) pills.push('<b>' + X.sci(r.size) + '</b> members' + (r.range ? ' (' + esc(r.range) + ')' : ''));
      if (r.neu > 0) pills.push('<b>' + X.sci(r.neu) + '</b> collective neurons');
      if (r.rad > 0) pills.push('<b>' + fmtRadius(r.rad) + '</b> reach');
      if (r.ops > 0) pills.push('<b>' + X.sci(r.ops) + '/s</b> collective ops');
    }
    const all = neural ? (X.SI.neural || []).length : (X.SI.networks || []).length;
    return '<div class="spot-card" style="--sc:var(--c-' + (neural ? 'cpu' : 'net') + ')">' +
      '<span class="sub">' + (neural ? 'Brains and senses · ' + esc(r.stage) : 'Groups that coordinate · ' + esc(r.cat)) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>' + (neural ? 'Circuit: ' + esc(r.motif) : 'Channel: ' + esc(r.chan)) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      '<p>' + esc(r.why) + '</p>' + dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#' + (neural ? 'neural' : 'networks') + '">All ' + all + (neural ? ' brain and sense milestones' : ' group networks') + ' →</a></p></div>';
  }

  function motorCard(r) {
    const pills = [];
    if (r.step > 0) pills.push('<b>' + X.plain(r.step) + ' nm</b> step');
    if (r.vel > 0) pills.push('<b>' + X.plain(r.vel) + ' µm/s</b> speed');
    if (r.force > 0) pills.push('<b>' + X.plain(r.force) + ' pN</b> force');
    if (r.atp > 0) pills.push('<b>' + X.plain(r.atp) + ' ATP/GTP</b> per step');
    const all = (X.SI.motors || []).length;
    return '<div class="spot-card" style="--sc:var(--c-wire)">' +
      '<span class="sub">Molecular motors &amp; tracks · ' + esc(r.track) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>Regime: ' + esc(r.regime) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#motors">All ' + all + ' motor &amp; microtubule milestones →</a></p></div>';
  }

  function genomeCard(r) {
    const pills = [];
    if (r.bp > 0) pills.push('<b>' + X.sci(r.bp) + '</b> DNA letters');
    if (r.genes > 0) pills.push('<b>' + X.sci(r.genes) + '</b> protein genes');
    if (r.err > 0) pills.push('<b>1 in ' + X.sci(Math.round(1 / r.err)) + '</b> copy error');
    const all = (X.SI.genomes || []).length;
    return '<div class="spot-card" style="--sc:var(--c-store)">' +
      '<span class="sub">DNA &amp; genomes · ' + esc(r.lin) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      (r.mech ? '<p class="spot-sys"><span>Mechanism: ' + esc(r.mech) + '</span></p>' : '') +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#genomes">All ' + all + ' genome milestones →</a> · <a href="stories.html#dna-story">Read the DNA story →</a></p></div>';
  }

  function nerveGeneCard(r) {
    const all = (X.SI.nervegenes || []).length;
    return '<div class="spot-card" style="--sc:var(--c-wire)">' +
      '<span class="sub">Nerve genes before nerves · ' + esc(r.grp) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>Role: ' + esc(r.role) + '</span></p>' +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#nervegenes">All ' + all + ' nerve-gene families →</a> · <a href="stories.html#nerves-story">Nerves story →</a></p></div>';
  }

  function sexCard(r) {
    const pills = [];
    if (r.lvl > 0) pills.push('<b>Step ' + r.lvl + '/16</b> sophistication');
    if (r.bits > 0) pills.push('<b>~' + X.sci(r.bits) + '</b> bits shuffled');
    const all = (X.SI.sex || []).length;
    return '<div class="spot-card" style="--sc:var(--c-make)">' +
      '<span class="sub">Sexual reproduction · ' + esc(r.stage) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>Mode: ' + esc(r.mode) + ' · Care: ' + esc(r.care) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#sex">All ' + all + ' sexual-reproduction steps →</a> · <a href="stories.html#sex-story">Sex story →</a></p></div>';
  }

  function makingCard(r) {
    const pills = [];
    if (r.bits > 0) pills.push('<b>~' + X.sci(r.bits) + '</b> blueprint bits');
    if (r.err > 0) pills.push('<b>' + X.sci(r.err) + '</b> error/bit');
    const all = (X.SI.making || []).length;
    return '<div class="spot-card" style="--sc:var(--c-make)">' +
      '<span class="sub">Replication &amp; manufacturing · ' + esc(r.cat) + '</span>' +
      '<h3>' + esc(r.name) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.why) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.sys) + ' · <span>Autonomy: ' + esc(r.auto) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#making">All ' + all + ' replication &amp; manufacturing milestones →</a></p></div>';
  }

  function fmtDistKm(km) {
    if (!(km > 0)) return '';
    if (km >= 1e9) return X.plain(km / 1e9) + 'B km';
    if (km >= 1e6) return X.plain(km / 1e6) + 'M km';
    return Math.round(km).toLocaleString('en-US') + ' km';
  }
  function fmtLightTime(s) {
    if (!(s > 0)) return '';
    if (s >= 3600) return X.plain(s / 3600) + ' hr light-time';
    if (s >= 60) return X.plain(s / 60) + ' min light-time';
    if (s >= 0.5) return X.plain(s) + ' s light-time';
    return X.plain(s * 1000) + ' ms light-time';
  }
  function offworldCard(r) {
    const pills = [];
    if (r.km > 0) pills.push('<b>' + fmtDistKm(r.km) + '</b> from Earth');
    if (r.lt > 0) pills.push('<b>' + fmtLightTime(r.lt) + '</b>');
    if (r.ops > 0) pills.push('<b>' + X.sci(r.ops) + '/s</b> compute');
    if (r.ram > 0) pills.push('<b>' + X.sci(r.ram) + '</b> RAM bits');
    if (r.bps > 0) pills.push('<b>' + X.sci(r.bps) + ' b/s</b> downlink');
    const all = (X.SI.offworld || []).length;
    const when = r.yr >= 2026 ? 'Today (2026)' : 'In ' + r.yr;
    return '<div class="spot-card" style="--sc:var(--s-silicon)">' +
      '<span class="sub">Computing beyond Earth · ' + esc(r.regime) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + esc(when) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.hw) + '</span></p>' +
      '<p class="spot-sys"><span>Power: ' + (r.w > 0 ? X.watts(r.w) + ' · ' : '') + esc(r.pwr) + ' · Status: ' + esc(r.act) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      (r.dn ? '<p>' + esc(r.dn) + '</p>' : '') +
      '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#offworld">All ' + all + ' off-world computing milestones →</a> · <a href="data.html#offworld2026">2026 space inventory →</a></p></div>';
  }

  function plantCard(r) {
    const pills = [];
    if (r.spd > 0) pills.push('<b>' + X.sci(r.spd) + ' m/s</b> signal speed');
    if (r.mem > 0) pills.push('<b>~' + X.sci(r.mem) + ' s</b> memory window');
    const all = (X.SI.plants || []).length;
    return '<div class="spot-card" style="--sc:var(--s-chem)">' +
      '<span class="sub">Plant &amp; fungal sensing · ' + esc(r.cat) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>Channel: ' + esc(r.chan) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#plants">All ' + all + ' plant &amp; fungal milestones →</a> · <a href="stories.html#plants-story">Plants story →</a></p></div>';
  }

  function immuneCard(r) {
    const pills = [];
    if (r.rep > 1) pills.push('<b>~' + X.sci(r.rep) + '</b> receptor variants');
    if (r.mem > 0) pills.push('<b>~' + X.plain(r.mem) + ' yr</b> memory');
    const all = (X.SI.immunity || []).length;
    return '<div class="spot-card" style="--sc:var(--c-prog)">' +
      '<span class="sub">Immune memory · ' + esc(r.stage) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>Mechanism: ' + esc(r.mech) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="data.html#immunity">All ' + all + ' immune milestones →</a> · <a href="stories.html#immunity-story">Immunity story →</a></p></div>';
  }

  function eye10dCard(r) {
    const pills = [];
    if (r.cpd > 0) pills.push('<b>' + X.plain(r.cpd) + ' cpd</b> acuity');
    if (r.rec > 0) pills.push('<b>' + X.sci(r.rec) + '</b> receptors');
    if (r.chan > 0) pills.push('<b>' + r.chan + '</b> color ch');
    if (r.hz > 0) pills.push('<b>' + X.plain(r.hz) + ' Hz</b> speed');
    if (r.comp > 1) pills.push('<b>' + X.plain(r.comp) + ':1</b> compression');
    return '<div class="spot-card" style="--sc:var(--c-io)">' +
      '<span class="sub">Eyes &amp; vision (10D) · ' + esc(r.grp) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>Optics: ' + esc(r.opt) + ' · Opsin: ' + esc(r.opsin) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="eyes.html">Explore all 10 eye dimensions →</a> · <a href="stories.html#eyes-story">Eyes story →</a></p></div>';
  }

  function brain10dCard(r) {
    const pills = [];
    if (r.neu > 0) pills.push('<b>' + X.sci(r.neu) + '</b> neurons');
    if (r.mass > 0) pills.push('<b>' + X.plain(r.mass) + ' g</b>' + (r.eq > 0 ? ' (EQ ' + r.eq + ')' : ''));
    if (r.w > 0) pills.push('<b>' + X.watts(r.w) + '</b> (' + r.share + '%)');
    if (r.bps > 0) pills.push('<b>' + X.plain(r.bps) + ' b/s</b> comm');
    return '<div class="spot-card" style="--sc:var(--c-cpu)">' +
      '<span class="sub">Brain evolution (10D) · ' + esc(r.grp) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="brains.html">Explore all 10 brain dimensions →</a> · <a href="stories.html#nerves-story">Brains story →</a></p></div>';
  }

  function fmtMemSpan(sec) {
    if (!(sec > 0)) return 'None';
    if (sec >= 3.1536e13) return X.sci(sec / 3.1536e7) + ' yr';
    if (sec >= 3.1536e7) return (sec / 3.1536e7).toFixed(1).replace(/\.0$/, '') + ' yr';
    if (sec >= 86400) return Math.round(sec / 86400) + ' d';
    if (sec >= 3600) return (sec / 3600).toFixed(1).replace(/\.0$/, '') + ' h';
    if (sec >= 60) return Math.round(sec / 60) + ' min';
    if (sec >= 1) return sec + ' s';
    return Math.round(sec * 1000) + ' ms';
  }

  function memoryCard(r) {
    const all = (X.SI.memory || []).length;
    const pills = [];
    if (r.stm > 0) pills.push('<b>' + fmtMemSpan(r.stm) + '</b> STM');
    if (r.ltm > 0) pills.push('<b>' + fmtMemSpan(r.ltm) + '</b> LTM');
    if (r.tier) pills.push(esc(r.tier));
    return '<div class="spot-card" style="--sc:var(--c-ram)">' +
      '<span class="sub">Memory evolution · ' + esc(r.stage.replace(/^\d+\.\s*/, '')) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>STM: ' + esc(r.stmm) + ' · LTM lock: ' + esc(r.ltmm) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="sleep-memory.html#memory-evolution">All ' + all + ' memory milestones →</a> · <a href="stories.html#memory-story">Memory story →</a></p></div>';
  }

  function sleepCard(r) {
    const all = (X.SI.sleep || []).length;
    const pills = [];
    if (r.hrs > 0) pills.push('<b>~' + r.hrs + ' h/24h</b> sleep');
    if (r.rem > 0) pills.push('<b>~' + r.rem + '%</b> REM/active');
    if (r.arch) pills.push(esc(r.arch));
    return '<div class="spot-card" style="--sc:var(--c-prog)">' +
      '<span class="sub">Sleep &amp; memory sorting · ' + esc(r.stage.replace(/^\d+\.\s*/, '')) + '</span>' +
      '<h3>' + esc(r.pt) + '</h3><p class="spot-when">' + whenOf(r.t) + '</p><p>' + esc(r.px) + '</p>' +
      '<div class="x-only spot-x"><p class="spot-sys">' + esc(r.name) + ' · <span>' + esc(r.sys) + '</span></p>' +
      '<p class="spot-sys"><span>Sorting job: ' + esc(r.sort) + '</span></p>' +
      (pills.length ? '<div class="spot-pills">' + pills.map(p => '<span>' + p + '</span>').join('') + '</div>' : '') +
      dateHtml(r) + '<p class="spot-src">Source: ' + esc(r.src) + '</p></div>' +
      '<p class="spot-foot"><a href="sleep-memory.html#sleep-evolution">All ' + all + ' sleep milestones →</a> · <a href="stories.html#sleep-story">Sleep story →</a></p></div>';
  }

  function renderSpotlights(ep) {
    const cards = (X.EYES10D[ep] || []).map(e => eye10dCard(e))
      .concat((X.BRAINS10D[ep] || []).map(b => brain10dCard(b)))
      .concat((X.MEMORY[ep] || []).map(m => memoryCard(m)))
      .concat((X.SLEEP[ep] || []).map(s => sleepCard(s)))
      .concat((X.OFFWORLD[ep] || []).map(o => offworldCard(o)))
      .concat((X.GENOMES[ep] || []).map(g => genomeCard(g)))
      .concat((X.SEX[ep] || []).map(s => sexCard(s)))
      .concat((X.PLANTS[ep] || []).map(p => plantCard(p)))
      .concat((X.IMMUNITY[ep] || []).map(im => immuneCard(im)))
      .concat((X.NEURAL[ep] || []).map(n => spotCard(n, true)))
      .concat((X.NERVEGENES[ep] || []).map(g => nerveGeneCard(g)))
      .concat((X.NETWORKS[ep] || []).map(g => spotCard(g, false)))
      .concat((X.MOTORS[ep] || []).map(m => motorCard(m)))
      .concat((X.MAKING[ep] || []).map(m => makingCard(m)));
    if (!cards.length) return '';
    const SHOW = 3;
    return '<div class="spotlights">' + cards.slice(0, SHOW).join('') + '</div>' +
      (cards.length > SHOW ? '<details class="evid-disc sm-disc spot-more"><summary>' + (cards.length - SHOW) + ' more from around this time</summary><div class="spotlights">' + cards.slice(SHOW).join('') + '</div></details>' : '');
  }

  function renderCompare(i) {
    const other = cmpIdx === i ? (i > 0 ? 0 : X.N - 1) : cmpIdx;
    const opts = X.E.map((ep, k) => {
      const s = X.STOP[ep.id];
      return '<option value="' + k + '"' + (k === other ? ' selected' : '') + '>' + esc(X.fmtShort(ep.t) + ' · ' + (s ? s.who : X.titleOf(k))) + '</option>';
    }).join('');
    return '<details class="evid-disc compare-disc"' + (cmpOpen ? ' open' : '') + '><summary>Compare this stop side by side with another moment</summary>' +
      '<div class="cmp-body"><div class="cmp-pick"><label for="cmpSel">Compare against</label><select id="cmpSel">' + opts + '</select></div>' +
      '<div class="then-now">' +
      miniBoard(other, esc((X.STOP[X.E[other].id] ? X.STOP[X.E[other].id].who : X.titleOf(other)) + ' · ' + X.fmtShort(X.E[other].t))) +
      miniBoard(i, esc((X.STOP[X.E[i].id] ? X.STOP[X.E[i].id].who : X.titleOf(i)) + ' · ' + X.fmtShort(X.E[i].t))) +
      '</div></div></details>';
  }

  /* Kid-friendly size & landmark explainers for Kids 5–10 mode */
  const KID_STOPS = {
    EP01a: ['Warm sea rocks act like tiny batteries!', 'Hot water bubbled up through small holes in sea rocks—starting the very first life on Earth!'],
    EP01b: ['Every living thing’s great-grandparent!', 'Inside this tiny cell sat a four-letter DNA recipe book—the same code inside YOUR cells today!'],
    EP02a: ['A four-second food memory!', 'With no eyes and no brain, this tiny germ tastes the water and swims toward sweeter food!'],
    EP02b: ['Tiny cells tell day from night!', 'Long before clocks, green germs built tiny inner timers so they wake up ready for sunrise.'],
    EP03b: ['Breathing oxygen gives cells super-energy!', 'Cells learned to use oxygen, getting 16 times more energy from the exact same snack of food!'],
    EP04a: ['One cell adopts a helper battery!', 'A big cell swallowed a smaller cell and kept it as a friendly power pack—making plants and animals possible!'],
    EP05a: ['Life mixes family recipe cards!', 'Red seaweed started mixing half the DNA from two parents so babies get fresh combinations.'],
    EP07b: ['The first tiny worm with nerves!', 'No bigger than a grain of rice, this worm used fast nerve wires to steer through ocean mud toward snacks.'],
    EP08b: ['Big eyes start a giant game of tag!', 'Once sea hunters grew sharp eyes with thousands of tiny lenses, animals grew shells, fins, and faster brains!'],
    EP09b: ['Early fish learn from happy surprises!', 'A brain signal fired whenever something went well—the same "Yay!" feeling that helps you learn a game!'],
    EP11a: ['Wrapped nerves zoom 50 times faster!', 'Fish wrapped their nerve wires like a phone cord so body messages race super fast!'],
    EP12b: ['Peeking out of water into clear air!', 'Lifting eyes above the water let animals see far across land and plan their next step.'],
    EP14a: ['Tough burrowers survive Earth’s worst day!', 'Giant volcanoes wiped out most sea life, but pig-sized diggers hid in burrows and survived!'],
    EP15b: ['Warm furry night-explorers!', 'While dinosaurs ruled the day, mouse-sized furry animals sniffed through dark forests and dreamed in their sleep.'],
    EP17m: ['Flowers hire bees with sweet snacks!', 'Bright petals and sweet nectar turned flying bees into helpful flower-to-flower messengers.'],
    EP17b: ['Giant T. rex and million-ant teams!', 'School-bus-sized T. rex hunted above, while tiny ants teamed up by the million underground!'],
    EP18a: ['A giant space rock changes everything!', 'A mountain-sized rock hit Earth and blocked the Sun. Dinosaurs vanished, and small birds and furry mammals survived!'],
    EP19b: ['Whales see with sound clicks!', 'Whales and dolphins bounce sound clicks through dark water to spot food, while tiny songbirds pack super-busy brains.'],
    EP20a: ['Apes guess what friends are thinking!', 'Big front brains helped apes notice what a friend can see—great for sharing and teamwork!'],
    EP21a: ['A sharp stone saves a lesson!', 'A chipped stone tool shows the next kid how to make one—Earth’s first idea kept outside a body!'],
    EP22c: ['Our own human family arrives!', 'Parents, kids, and grandparents teamed up around campfires to share food, tools, and stories.'],
    EP23b: ['Spoken stories and cave paintings!', 'Words let people share plans and jokes, while charcoal cave drawings lasted thousands of years.'],
    EP25a: ['Writing on baked mud tablets!', 'Pressing marks into soft clay and baking it hard made notebooks that last 5,000 years with zero batteries!'],
    EP28a: ['Printing presses fill the world with books!', 'Metal letter stamps printed pages fast and cheap, so kids and grown-ups everywhere could read!'],
    EP30a: ['A room-sized electronic computer!', 'ENIAC weighed as much as five elephants and solved math puzzles at lightning speed!'],
    EP32b: ['Supercomputers and living cells together!', 'Giant buildings of chips learn from data—yet tiny germs are still 97 out of every 100 cells on Earth!']
  };
  function kidSizeText(scale) {
    if (!scale) return '';
    const s = scale.toLowerCase();
    if (s.indexOf('planet') >= 0 || s.indexOf('continent') >= 0) return 'Across the whole Earth!';
    if (s.indexOf('µm') >= 0) return 'Super tiny (' + scale + ') — dozens fit across one hair!';
    if (s.indexOf('12 m') >= 0 || s.indexOf('15 m') >= 0) return 'Big as a school bus (' + scale + ')!';
    if (s.indexOf('mm') >= 0 && s.indexOf('m') === s.indexOf('mm')) return 'Tiny (' + scale + ') — about the size of an ant!';
    return scale;
  }
  function kidStoryCard(i, e, st, news, crisis) {
    const ks = KS.STOPS[e.id];
    const pb = X.KID_BOOK && X.KID_BOOK[e.id];
    const pbLink = pb
      ? '<a class="kid-pb-peek" href="picture-book.html#page-' + pb.page + '">' +
        '<img src="' + esc(pb.art) + '" alt="" width="200" height="150">' +
        '<span><b>Picture Book · Page ' + pb.page + ' of 14</b>' + esc(pb.title) + ' →</span></a>'
      : '';
    if (!ks) {
      const hit = KID_STOPS[e.id];
      return '<div class="kid-box y-only" style="--kc:' + (crisis ? 'var(--crisis)' : X.actOf(i).color) + ';margin-top:12px">' +
        '<span class="sub">Kid’s clue</span><b class="kid-lead">' + esc(hit ? hit[0] : (st ? st.who : X.titleOf(i))) + '</b>' +
        '<p>' + esc(hit ? hit[1] : 'Life keeps practicing and spreading across Earth!') + '</p>' + pbLink + '</div>';
    }
    const canSpeak = !!(synth && typeof SpeechSynthesisUtterance !== 'undefined');
    const speakBtn = canSpeak
      ? '<button type="button" class="btn sm ghost kid-speak-btn" data-speak-stop="' + esc(e.id) + '" aria-pressed="false">' +
          '<svg viewBox="0 0 24 24" class="picon" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>' +
          '<span class="ks-speak-lbl">Read story to me</span>' +
        '</button>'
      : '';
    return '<div class="kid-story-card y-only" style="--kc:' + (crisis ? 'var(--crisis)' : X.actOf(i).color) + '">' +
      '<div class="kid-story-top">' +
        '<span class="sub">True science story · Stop ' + (i + 1) + ' of ' + X.N + '</span>' +
        speakBtn +
      '</div>' +
      '<h3 class="kid-story-title">' + esc(ks.title) + '</h3>' +
      '<div class="kid-story-paras">' + ks.story.map(p => '<p>' + esc(p) + '</p>').join('') + '</div>' +
      (ks.q && ks.a
        ? '<details class="kid-mystery">' +
            '<summary><span class="km-badge">Guess what?</span><span>' + esc(ks.q) + '</span></summary>' +
            '<div class="kid-mystery-ans"><p>' + esc(ks.a) + '</p></div>' +
          '</details>'
        : '') +
      pbLink +
    '</div>';
  }
  function kidTempFeel(c) {
    if (c <= 0) return 'Freezing ice-world!';
    if (c < 12) return 'Chilly jacket weather';
    if (c <= 20) return 'Comfy sweater weather';
    if (c <= 27) return 'Warm T-shirt weather';
    return 'Hot tropical greenhouse!';
  }

  function renderCard() {
    const kids = X.isKids && X.isKids();
    const i = cur, e = X.E[i], a = X.actOf(i), st = X.STOP[e.id], crisis = X.CRISIS[e.id];
    const pIdx = prevBaseIdx(i);
    const news = X.INV.filter(u => u.i > pIdx && u.i <= i).sort((p, q) => X.ORDER.indexOf(p.part) - X.ORDER.indexOf(q.part));
    if (news.length && (!selPart || !news.some(u => u.part === selPart))) selPart = news[0].part;
    if (!selPart) selPart = 'cpu';
    const epi = X.EPI[e.epi] || { label: e.epi, lvl: 0, about: '' };
    const meter = '<span class="meter" aria-hidden="true">' + [1, 2, 3, 4].map(n => '<i class="' + (n <= epi.lvl ? 'on' : '') + '"></i>').join('') + '</span>';
    const card = $('card');
    card.className = 'card' + (crisis ? ' is-crisis' : '');
    card.style.setProperty('--ac', a.color);
    const ka = (X.KID_ACTS || {})[a.n];

    const ks = KS.STOPS[e.id];
    const tr = activeTrailObj();
    const trPos = tr ? tr.stops.indexOf(e.id) : -1;
    const trailBanner = tr
      ? '<div class="kid-trail-bar y-only" style="--tc:' + tr.color + '">' +
          '<div class="ktb-top">' +
            '<span class="ktb-name"><i></i>Story Trail: <b>' + esc(tr.title) + '</b>' + (trPos >= 0 ? ' · Chapter ' + (trPos + 1) + ' of ' + tr.stops.length : '') + '</span>' +
            '<div class="ktb-actions">' +
              (trPos >= 0 && trPos < tr.stops.length - 1
                ? '<button type="button" class="btn sm" data-jump="' + X.IDX[tr.stops[trPos + 1]] + '">Next chapter →</button>'
                : '<button type="button" class="btn sm ghost" data-jump="' + X.IDX[tr.stops[0]] + '">Restart trail ↺</button>') +
              '<button type="button" class="btn sm ghost" data-exit-trail="1">All 68 stops</button>' +
            '</div>' +
          '</div>' +
          '<div class="ktb-steps" role="group" aria-label="Chapters in this story trail">' +
            tr.stops.map((epId, idx) => {
              const sIdx = X.IDX[epId];
              const sKs = KS.STOPS[epId];
              const lbl = sKs ? sKs.who : (X.STOP[epId] ? X.STOP[epId].who : epId);
              return '<button type="button" class="ktb-step" data-jump="' + sIdx + '"' + (epId === e.id ? ' aria-current="step"' : '') + ' title="Chapter ' + (idx + 1) + ': ' + esc(lbl) + '">' + (idx + 1) + '. ' + esc(lbl) + '</button>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    const heroWho = (kids && ks && ks.who) ? ks.who : (st ? st.who : X.titleOf(i));
    const sciSub = (kids && st && ks && ks.who && ks.who !== st.who) ? ' · Science name: ' + esc(st.who) : '';
    const band = trailBanner + '<div class="card-band"><span class="eyebrow">' + (kids ? 'Chapter ' + a.n + ' · ' + esc(ka ? ka.title : a.name) : 'Act ' + a.n + ' · ' + esc(a.name)) + ' · ' + X.fmtTime(e.t) + '</span>' +
      '<h2>' + esc(heroWho) + '</h2>' +
      (st ? '<p class="formal k-only">' + (kids ? '<b>Size:</b> ' + esc(kidSizeText(st.scale)) + sciSub : '<i>' + esc(st.taxon) + '</i> · ' + esc(st.scale)) + '</p>' : '') +
      '<p class="formal x-only mono" style="font-size:13px">' + e.id + ' · ' + esc(e.name) + ' · ' + esc(e.period) + '</p>' +
      '<div class="chips"><span class="chip" title="' + esc(epi.about) + '">' + meter + (kids ? 'Clues: ' : 'How sure: ') + esc(epi.label) + '</span>' +
      (st && st.tour ? '<span class="chip">' + (kids ? 'Star stop' : 'Key milestone') + '</span>' : '') +
      (crisis ? '<span class="chip crisis">Crisis: ' + esc(crisis) + '</span>' : '') +
      '<button type="button" class="btn sm ghost share" data-share="' + e.id + '">Copy link</button></div></div>';

    const near = X.stopsAround(i), nx = near.next || near.prev;
    const others = st ? othersOf(e, st) : e.clade;
    const around = others ? '<p class="dom"><b>Also around:</b> ' + esc(others) + '</p>' : '';
    const plate = st
      ? '<figure class="plate" style="--g:' + (crisis ? 'var(--crisis)' : a.color) + '">' + X.plateArt(e.id, st.glyph, st.who, true) + '<figcaption>' + X.plateCredit(e.id) + around + '</figcaption></figure>'
      : '<figure class="plate between" style="--g:' + X.actOf(nx.i).color + '">' + X.plateArt(nx.epoch, nx.glyph, nx.who, true) + '<figcaption>' +
        '<span class="sub">' + (near.next ? 'Next stop' : 'Last stop') + ' · ' + X.fmtShort(X.E[nx.i].t) + '</span><span class="who">' + esc(nx.who) + '</span>' +
        X.plateCredit(nx.epoch) + around + '</figcaption></figure>';

    const newLabel = kids
      ? (tourOnly && pIdx < i - 1 ? 'New superpowers since the last Star Stop' : 'Brand-new right now!')
      : (tourOnly && pIdx < i - 1 ? 'Upgraded since the last milestone' : 'New right now');
    const hookTxt = (kids && ks && ks.hook) ? ks.hook : X.hookOf(i);
    const lead = '<div class="lead">' + plate + '<div class="lead-story"><p class="hook">' + esc(hookTxt) + '</p>' +
      kidStoryCard(i, e, st, news, crisis) +
      (news.length ? '<div class="new-now"><span class="sub">' + newLabel + '</span><div class="new-list">' + news.map(u => '<a class="part-chip" href="tree.html#' + u.id + '" style="--pc:' + X.PK[u.part].color + '">' + X.icon(u.part) + esc(u.label) + '</a>').join('') + '</div></div>' : '') +
      '</div></div>';

    const board = '<div class="board-col"><span class="sub">' + (kids ? 'Earth’s 10 superpowers at this moment (tap one!)' : 'The best parts on Earth right now') + '</span><div class="board">' +
      X.ORDER.map(k => {
        const p = X.PK[k], kp = (X.KID_PARTS || {})[k], s = X.stateAt(k, i), isNew = s && s.i > pIdx && s.i <= i;
        return '<button type="button" class="slot' + (s ? '' : ' off') + (isNew ? ' new' : '') + (selPart === k ? ' sel' : '') + '" data-part="' + k + '" aria-pressed="' + (selPart === k) + '" style="--pc:' + p.color + ';--po:' + p.on + '">' +
          '<span class="sn">' + X.icon(k) + esc(kids && kp ? kp.nick : p.name) + '</span><span class="sv">' + (s ? esc(s.label) : 'Not yet') + '</span>' + (isNew ? '<span class="pill">New</span>' : '') + '</button>';
      }).join('') + '</div><div class="pp" id="pp"></div></div>';

    const ranked = X.GAUGES.map((g, k) => ({ g, k, m: moved(g, i, pIdx) })).sort((p, q) => q.m - p.m || p.k - q.k);
    const top = ranked.slice(0, 3).sort((p, q) => p.k - q.k), rest = ranked.slice(3).sort((p, q) => p.k - q.k);
    const sg = e.gould, pct = Math.max(0, Math.min(100, sg / 18 * 100));
    const sinceTxt = tourOnly && pIdx < i - 1 ? 'biggest changes since the last milestone' : 'biggest changes since the last moment';
    const planet = '<div class="planet"><span class="sub">' + (kids ? 'Planet scoreboard right now' : 'Earth at this moment') + ' <span class="k-only" style="text-transform:none;letter-spacing:0;font-weight:400">· ' + sinceTxt + '</span></span>' +
      '<div class="gauges">' + top.map(x => gaugeRow(x.g, i, pIdx)).join('') + '</div>' +
      '<details class="more-g"' + (allGauges ? ' open' : '') + '><summary>Show all ' + X.GAUGES.length + ' numbers</summary><div class="gauges">' + rest.map(x => gaugeRow(x.g, i, pIdx)).join('') + '</div></details>' +
      '<div class="tail no-kids"><span class="sub">The long tail</span><div class="tail-track"><span class="tail-dot" style="left:' + pct.toFixed(1) + '%"></span></div>' +
      '<div class="tail-scale"><span>typical cell</span><span>10¹⁸× more</span></div>' +
      '<p>Most cells are still simple microbes doing about 850 operations a second. The most capable single thing alive does ' + X.sci(e.cmax) + (sg > 0 ? ', about ' + X.sci(Math.pow(10, sg)) + ' times more.' : ', no more than a typical microbe today.') + '<span class="x-only"> σ_Gould = ' + sg.toFixed(2) + ' dex.</span></p></div>' +
      '<dl class="world"><div><dt>' + (kids ? 'Weather' : 'Surface') + '</dt><dd>' + X.numBtn('surface_temp_c', X.plain(e.temp) + ' °C', i) + (kids ? ' <small class="muted">(' + esc(kidTempFeel(e.temp)) + ')</small>' : '') + '</dd></div><div><dt>Oxygen</dt><dd>' + X.numBtn('atm_o2_pct', X.sci(e.o2) + '%', i) + '</dd></div><div class="no-kids"><dt>CO₂</dt><dd>' + X.numBtn('atm_co2_ppm', Math.round(e.co2).toLocaleString('en-US') + ' ppm', i) + '</dd></div>' +
      '<div class="wide"><dt>' + (kids ? 'Continents & seas' : 'The map') + '</dt><dd>' + esc(e.cont) + '</dd></div></dl></div>';

    const myths = X.MYTHS.filter(m => m.epochs.indexOf(e.id) >= 0);
    if (openMyth && !myths.some(m => m.id === openMyth)) openMyth = null;
    const evid = '<details class="evid-disc x-only"><summary>Evidence &amp; sources for this stop (' + esc(epi.label) + ')</summary>' +
      '<div class="evid-body"><p class="note"><b>What happened:</b> ' + esc(e.key) + (e.shock ? '<br><b>Context:</b> ' + esc(e.shock) : '') + '<br><b>Span:</b> ' + esc(e.dur) + ' · <b>How sure:</b> ' + esc(epi.label) + ' — ' + esc(epi.about) + '</p>' +
      citations(e, i) + '<p class="evid-links"><a href="data.html#' + e.id + '">Inspect this row in the Data Lab →</a></p></div></details>';

    const story = '<div class="story">' +
      '<div class="no-kids">' + renderSpotlights(e.id) + '</div>' +
      '<div class="no-kids">' + X.perspForEpoch(e.id) + '</div>' +
      (myths.length ? '<div class="know"><span class="sub">Myth busters</span>' + myths.map(m => '<button type="button" class="myth-chip" data-myth="' + m.id + '" aria-expanded="' + (openMyth === m.id) + '">' + esc(m.title) + '</button>').join('') + '</div><div id="mythbox"></div>' : '') +
      renderCompare(i) +
      evid +
      '<div class="lab x-only"><h3><span class="tag">EXPERT</span>Derivation &amp; raw census row ' + e.id + '</h3>' +
      '<pre class="formula">' + esc(e.formula.split('; ').join('\n')) + '</pre><div id="rawBox">' + rawTable(i) + '</div></div></div>';

    const finale = i === X.N - 1
      ? '<section class="finale" aria-labelledby="finH"><h3 id="finH">You crossed 4.1 billion years across ' + (tourOnly ? X.TOUR.length + (kids ? ' star stops' : ' key milestones') : X.STOPS.length + ' stops') + '!</h3>' +
        '<p>' + (kids ? 'Look how far Earth’s 10 superpowers came—from a fizzy underwater rock to Moon rockets and learning computers!' : 'The same ten parts, then and now. Every box on the right rests on something older on the left.') + '</p>' +
        '<div class="then-now">' + miniBoard(0, 'Then · ' + X.fmtTime(X.E[0].t)) + miniBoard(i, 'Now · ' + X.fmtTime(e.t)) + '</div>' +
        '<div class="cta"><a class="btn" href="tree.html">Follow a guided path in the tree →</a><a class="btn ghost" href="index.html#today-pie">See today’s pie breakdown</a></div></section>'
      : '';

    card.innerHTML = band + '<div class="card-body">' + lead + '<div class="card-grid">' + board + planet + '</div>' + story + '<div class="minds" id="minds" hidden></div>' + finale + '</div>';
    const sel = $('cmpSel');
    if (sel) sel.addEventListener('change', ev => { cmpIdx = Number(ev.target.value); cmpOpen = true; renderCard(); $('cmpSel').focus(); });
    renderMinds();
    renderPart();
    renderMyth();
    needRaw();
  }

  function renderMinds() {
    const at = cur;
    X.loadAtlas(A => {
      const box = $('minds');
      if (!A || !box || at !== cur) return;
      const a = X.actOf(cur), yr = t => Math.max(1, t * 1e6);
      const hi = yr(X.E[a.i0].t) * 1.0001, lo = a.i1 + 1 < X.N ? yr(X.E[a.i1 + 1].t) : 0;
      const here = Math.log10(yr(X.E[cur].t));
      const pick = A.systems.filter(d => d[1] <= hi && d[1] > lo)
        .sort((p, q) => (p[4] - q[4]) || (Math.abs(Math.log10(p[1]) - here) - Math.abs(Math.log10(q[1]) - here)))
        .slice(0, 3);
      if (!pick.length) return;
      box.hidden = false;
      box.innerHTML = '<span class="sub">Other minds from this act</span><ul>' + pick.map(d => '<li><i style="--k:' + X.KIND[d[3]].color + '"></i>' + esc(d[0]) + '<span>' + esc(X.yearsAgo(d[1])) + ' · ' + X.sci(d[2]) + ' operations a second</span></li>').join('') +
        '</ul><a href="atlas.html#kind=' + pick[0][3] + '">See all ' + A.systems.length + ' in the atlas of minds →</a>';
    });
  }

  function renderPart() {
    const kids = X.isKids && X.isKids();
    const k = selPart, p = X.PK[k], kp = (X.KID_PARTS || {})[k], s = X.stateAt(k, cur);
    const pp = $('pp');
    pp.style.setProperty('--pc', p.color);
    const invRefs = s && s.refs && s.refs.length
      ? '<details class="evid-disc sm-disc x-only"><summary>Sources for ' + esc(s.label) + ' (' + s.refs.length + ')</summary><ol class="refs">' + s.refs.map(n => '<li value="' + n + '">' + esc(X.SI.refs[n] || 'Reference ' + n) + '</li>').join('') + '</ol></details>'
      : '';
    pp.innerHTML = '<div class="pp-head"><strong>' + esc(kids && kp ? kp.nick + ' (' + p.short + ')' : p.name) + '</strong><span>' + esc(kids && kp ? kp.q : p.question) + '</span></div>' +
      (kids && kp ? '<p class="muted" style="font-size:15px"><b>What’s it like?</b> ' + esc(kp.like) + '</p>' : '') +
      '<p class="pp-detail">' + (s ? esc(s.detail) : (kids ? 'Nothing on Earth has unlocked this superpower yet!' : 'Nothing on Earth has this part yet.')) + '</p>' +
      (s ? X.invThumbStrip(s) : '') + X.invMore(s) +
      '<ol class="pp-hist" aria-label="History of this part">' + X.HIST[k].map(u => '<li><button type="button" data-jump="' + u.i + '" class="' + (u.i > cur ? 'future' : '') + (s === u ? ' now' : '') + '"><span class="when">' + X.fmtShort(X.E[u.i].t) + '</span>' + esc(u.label) + '</button></li>').join('') + '</ol>' +
      invRefs +
      (s ? '<a href="tree.html#' + s.id + '">Follow ' + esc(s.label) + ' in the tree →</a>' : '');
    document.querySelectorAll('.slot').forEach(b => { const on = b.dataset.part === k; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', String(on)); });
  }
  document.addEventListener('si:mode', () => {
    stopStorySpeech();
    renderKidTrails();
    renderCard();
    if ($('pos')) $('pos').textContent = posText();
  });

  function renderMyth() {
    const box = $('mythbox'); if (!box) return;
    document.querySelectorAll('.myth-chip').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.myth === openMyth)));
    const m = X.MYTHS.find(x => x.id === openMyth);
    box.innerHTML = m ? '<div class="mythbox"><div class="vs"><div><span class="sub">The popular estimate</span><p class="bad">' + esc(m.myth) + '</p></div><div><span class="sub">What the evidence says</span><p class="good">' + esc(m.measured) + '</p></div></div><p>' + esc(m.why) + '</p><a href="how.html#' + m.id + '">More on how we know →</a></div>' : '';
  }

  /* ---------- navigation ---------- */
  function posText() {
    const tr = activeTrailObj();
    if (tr) {
      const k = tr.stops.indexOf(X.E[cur].id);
      if (k >= 0) return 'Chapter ' + (k + 1) + ' / ' + tr.stops.length;
    }
    if (tourOnly) {
      const idx = X.TOUR.findIndex(s => s.i === cur);
      return idx >= 0 ? 'Milestone ' + (idx + 1) + ' / ' + X.TOUR.length : 'Stop ' + (cur + 1) + ' / ' + X.N;
    }
    return 'Stop ' + (cur + 1) + ' / ' + X.STOPS.length;
  }
  function setMeta(prop, val) {
    const el = document.querySelector('meta[property="' + prop + '"], meta[name="' + prop + '"]');
    if (el) el.setAttribute('content', val);
  }
  function syncStairsButtons() {
    const sv = $('stairsView');
    if (!sv) return;
    sv.querySelectorAll('[data-st-density]').forEach(btn => {
      const wantAll = btn.dataset.stDensity === 'all';
      btn.setAttribute('aria-pressed', String(stairsAll === wantAll));
    });
  }
  function renderStairsIfNeeded(force) {
    if (!window.SI_STAIRS) return;
    const key = stairsAll ? 'all' : 'landmarks';
    const sv = $('stairsView');
    if (!sv) return;
    if (force || stairsBuiltKey !== key) {
      stairsBuiltKey = key;
      window.SI_STAIRS.render(sv, { all: stairsAll, cur });
    } else {
      window.SI_STAIRS.updateSelection(sv, cur);
    }
    syncStairsButtons();
  }
  function openFullCardAt(idx) {
    const sv = $('stairsView');
    if (sv && window.SI_STAIRS) window.SI_STAIRS.closePopover(sv);
    if (viewMode === 'stairs') setViewMode('card', true);
    select(idx, true, true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = $('actRail').getBoundingClientRect().top;
    window.scrollBy({ top: top - 14, behavior: reduce ? 'auto' : 'smooth' });
  }
  function setViewMode(mode, pushUrl) {
    viewMode = mode === 'stairs' ? 'stairs' : 'card';
    if (viewMode === 'stairs' && !stairsAll && window.SI_STAIRS && !window.SI_STAIRS.hasLandmark(X.E[cur].id)) {
      stairsAll = true;
    }
    const isSt = viewMode === 'stairs';
    if ($('modeCard')) $('modeCard').setAttribute('aria-pressed', String(!isSt));
    if ($('modeStairs')) $('modeStairs').setAttribute('aria-pressed', String(isSt));
    if ($('cardView')) $('cardView').hidden = isSt;
    if ($('jumpStairsBtn')) $('jumpStairsBtn').hidden = isSt;
    renderStairsIfNeeded(false);
    if (!isSt) ch.select(cur);
    if (pushUrl) {
      try {
        const u = new URL(location.href);
        if (isSt) u.searchParams.set('view', 'stairs');
        else u.searchParams.delete('view');
        u.hash = '#' + X.E[cur].id;
        history.pushState(null, '', u.pathname + u.search + u.hash);
      } catch (e) { /* ignore */ }
    }
  }

  function select(i, keepScroll, push) {
    stopStorySpeech();
    cur = Math.max(0, Math.min(X.N - 1, i));
    renderCard(); ch.select(cur);
    renderStairsIfNeeded(false);
    const tr = activeTrailObj();
    const trPos = tr ? tr.stops.indexOf(X.E[cur].id) : -1;
    $('pos').textContent = posText();
    if (tr && trPos >= 0) {
      $('prev').disabled = trPos === 0;
      $('next').disabled = trPos === tr.stops.length - 1;
    } else {
      $('prev').disabled = cur === 0;
      $('next').disabled = cur === X.N - 1;
    }
    const a = X.actOf(cur), e = X.E[cur], st = X.STOP[e.id];
    const mTitle = (st ? st.who : X.titleOf(cur)) + ' (' + X.fmtShort(e.t) + ') · The Journey · Systema Intelligentiae';
    const mDesc = X.hookOf(cur);
    const mImg = 'assets/og/' + e.id + '.png';
    document.title = mTitle;
    setMeta('og:title', mTitle); setMeta('twitter:title', mTitle);
    setMeta('og:description', mDesc); setMeta('twitter:description', mDesc);
    setMeta('og:image', mImg); setMeta('twitter:image', mImg);
    document.querySelectorAll('.act-seg').forEach(b => b.classList.toggle('on', b.dataset.act === a.n));
    document.querySelectorAll('.act-seg .dots i').forEach(d => {
      const di = Number(d.dataset.i);
      const isDim = viewMode === 'stairs'
        ? (!stairsAll && window.SI_STAIRS && !window.SI_STAIRS.hasLandmark(X.E[di].id) && di !== cur)
        : (tourOnly && !d.dataset.tour && di !== cur);
      d.classList.toggle('on', di === cur);
      d.classList.toggle('dim', isDim);
    });
    $('actNow').textContent = 'Act ' + a.n + ' · ' + a.name;
    const hash = '#' + X.E[cur].id;
    const urlStr = location.pathname + location.search + hash;
    try {
      if (push === 'live') { /* wait for drag end */ }
      else if (push === 'slide') {
        if (history.state && history.state.slide) history.replaceState({ slide: true }, '', urlStr);
        else if (location.hash !== hash) history.pushState({ slide: true }, '', urlStr);
      }
      else if (push && location.hash !== hash) history.pushState(null, '', urlStr);
      else history.replaceState(null, '', urlStr);
    } catch (e) { /* ignore */ }
    X.writeLast(cur);
    if (!keepScroll) {
      const top = $('actRail').getBoundingClientRect().top;
      if (top < 0) window.scrollBy({ top: top - 12, behavior: 'auto' });
    }
  }
  function move(dir) {
    const tr = activeTrailObj();
    if (tr) {
      const k = tr.stops.indexOf(X.E[cur].id);
      if (k >= 0) {
        const nextEp = tr.stops[k + dir];
        if (nextEp && X.IDX[nextEp] !== undefined) select(X.IDX[nextEp]);
        return;
      }
    }
    if (tourOnly) {
      const list = X.TOUR.map(s => s.i);
      const t = dir > 0 ? list.find(x => x > cur) : list.slice().reverse().find(x => x < cur);
      if (t !== undefined) select(t);
    } else select(cur + dir);
  }
  function speakCurrentStop(btn) {
    if (!synth) return;
    if (storySpeaking) { stopStorySpeech(); return; }
    const ks = KS.STOPS[X.E[cur].id];
    if (!ks) return;
    const pEls = Array.from(document.querySelectorAll('.kid-story-paras p'));
    const chunks = [ks.title].concat(ks.story);
    if (ks.q) chunks.push('Guess what? ' + ks.q);
    storySpeaking = true;
    btn.setAttribute('aria-pressed', 'true');
    const lbl = btn.querySelector('.ks-speak-lbl');
    if (lbl) lbl.textContent = 'Stop reading';
    let idx = 0;
    const nextChunk = () => {
      if (!storySpeaking) return;
      pEls.forEach(el => el.classList.remove('speaking'));
      if (idx >= chunks.length) {
        stopStorySpeech();
        return;
      }
      if (idx > 0 && idx <= pEls.length && pEls[idx - 1]) pEls[idx - 1].classList.add('speaking');
      const u = new SpeechSynthesisUtterance(chunks[idx]);
      u.rate = 0.93;
      u.pitch = 1.03;
      idx++;
      u.onend = nextChunk;
      u.onerror = () => stopStorySpeech();
      synth.speak(u);
    };
    try { synth.cancel(); } catch (e) { /* ignore */ }
    nextChunk();
  }
  $('prev').addEventListener('click', () => move(-1));
  $('next').addEventListener('click', () => move(1));
  $('first').addEventListener('click', () => select(0));
  $('today').addEventListener('click', () => select(X.N - 1));
  $('tourOnly').addEventListener('change', ev => {
    tourOnly = ev.target.checked;
    stairsAll = !tourOnly;
    renderStairsIfNeeded(false);
    select(cur, true);
  });
  $('card').addEventListener('click', ev => {
    const spk = ev.target.closest('[data-speak-stop]'); if (spk) { speakCurrentStop(spk); return; }
    if (ev.target.closest('[data-exit-trail]')) { activeTrailId = null; renderKidTrails(); select(cur, true, true); return; }
    const slot = ev.target.closest('.slot'); if (slot) { selPart = slot.dataset.part; renderPart(); return; }
    const j = ev.target.closest('[data-jump]'); if (j) { select(Number(j.dataset.jump), true, true); return; }
    const m = ev.target.closest('.myth-chip'); if (m) { openMyth = openMyth === m.dataset.myth ? null : m.dataset.myth; renderMyth(); return; }
    const sh = ev.target.closest('[data-share]'); if (sh) copyLink(sh);
  });
  let shareTimer = null, lastShareMsg = '';
  function copyLink(btn) {
    const url = new URL('s/' + btn.dataset.share + '.html', location.href).href;
    const done = ok => {
      const msgText = ok ? 'Link copied' : 'Copy failed. The link is ' + url;
      const outMsg = msgText === lastShareMsg ? msgText + '\u00A0' : msgText;
      lastShareMsg = outMsg;
      const live = $('shareMsg');
      if (live) live.textContent = outMsg;
      btn.dataset.state = ok ? 'copied' : 'failed';
      btn.textContent = ok ? 'Link copied ✓' : 'Copy link';
      if (!ok) { try { window.prompt('Copy this link:', url); } catch (e) { /* prompts blocked */ } }
      clearTimeout(shareTimer);
      shareTimer = setTimeout(() => {
        if (btn.isConnected) { delete btn.dataset.state; btn.textContent = 'Copy link'; }
        if (live) live.textContent = '';
      }, 2200);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(() => done(true), () => done(false));
    else done(false);
  }
  $('card').addEventListener('toggle', ev => {
    if (!ev.target.classList) return;
    if (ev.target.classList.contains('more-g')) allGauges = ev.target.open;
    if (ev.target.classList.contains('compare-disc')) cmpOpen = ev.target.open;
  }, true);
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && $('stairsView') && window.SI_STAIRS) {
      window.SI_STAIRS.closePopover($('stairsView'));
      return;
    }
    if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
    const ae = document.activeElement;
    if (ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return;
    ev.preventDefault(); move(ev.key === 'ArrowRight' ? 1 : -1);
  });
  if ($('modeCard')) $('modeCard').addEventListener('click', () => setViewMode('card', true));
  if ($('modeStairs')) $('modeStairs').addEventListener('click', () => setViewMode('stairs', true));
  ['jumpStairsBtn', 'jumpStairsIntro'].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('click', ev => {
      const sv = $('stairsView');
      if (!sv) return;
      ev.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      sv.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });
  if ($('stairsView')) {
    const sv = $('stairsView');
    sv.addEventListener('click', ev => {
      const densBtn = ev.target.closest('[data-st-density]');
      if (densBtn) {
        const nextAll = densBtn.dataset.stDensity === 'all';
        if (nextAll === stairsAll) return;
        stairsAll = nextAll;
        tourOnly = !nextAll;
        if ($('tourOnly')) $('tourOnly').checked = tourOnly;
        renderStairsIfNeeded(true);
        select(cur, true);
        return;
      }
      if (ev.target.closest('[data-close-pop]')) {
        if (window.SI_STAIRS) window.SI_STAIRS.closePopover(sv);
        return;
      }
      const popNav = ev.target.closest('[data-pop-step]');
      if (popNav && window.SI_STAIRS) {
        const pool = window.SI_STAIRS.poolIndices(stairsAll);
        const baseIdx = popNav.hasAttribute('data-cur') ? Number(popNav.dataset.cur) : cur;
        let pIdx = pool.indexOf(baseIdx);
        if (pIdx < 0) pIdx = 0;
        const nextIdx = pool[Math.max(0, Math.min(pool.length - 1, pIdx + Number(popNav.dataset.popStep)))];
        if (nextIdx !== undefined) {
          select(nextIdx, true, true);
          window.SI_STAIRS.openPopover(sv, nextIdx, stairsAll, true);
        }
        return;
      }
      const openBtn = ev.target.closest('[data-open-card]');
      if (openBtn) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
        ev.preventDefault();
        openFullCardAt(Number(openBtn.dataset.openCard));
        return;
      }
      if (ev.target.closest('.st-cal-inv, .part-chip, .st-part-pill, .st-fin-link, [data-num]')) {
        return;
      }
      const stepEl = ev.target.closest('[data-i]');
      if (stepEl) {
        ev.preventDefault();
        const idx = Number(stepEl.dataset.i);
        select(idx, true, true);
        if (stepEl.closest('.stairs-fig') && window.SI_STAIRS) {
          window.SI_STAIRS.openPopover(sv, idx, stairsAll, true);
        }
        return;
      }
      if (!ev.target.closest('#stairsPop') && window.SI_STAIRS) {
        window.SI_STAIRS.closePopover(sv);
      }
    });
    sv.addEventListener('dblclick', ev => {
      if (ev.target.closest('.st-cal-inv, .part-chip, .st-part-pill, .st-fin-link, [data-num], #stairsPop')) return;
      const stepEl = ev.target.closest('[data-i]');
      if (stepEl) {
        ev.preventDefault();
        openFullCardAt(Number(stepEl.dataset.i));
      }
    });
  }

  window.addEventListener('popstate', () => {
    const nextMode = (new URLSearchParams(location.search).get('view') === 'stairs') ? 'stairs' : 'card';
    if (nextMode !== viewMode) setViewMode(nextMode, false);
    const k = X.IDX[(location.hash || '').slice(1)];
    if (k !== undefined && k !== cur) select(k, true);
  });

  const h = (location.hash || '').slice(1);
  const last = X.readLast();
  if (X.IDX[h] === undefined && last) {
    const r = $('resume');
    r.innerHTML = '<a href="#' + X.E[last].id + '">Continue at ' + esc(X.placeOf(last)) + ' →</a>';
    r.hidden = false;
    r.querySelector('a').addEventListener('click', ev => { ev.preventDefault(); r.hidden = true; select(last, false, true); });
  }
  const initTrail = activeTrailObj();
  const defaultIdx = (initTrail && initTrail.stops.length && X.IDX[initTrail.stops[0]] !== undefined) ? X.IDX[initTrail.stops[0]] : 0;
  select(X.IDX[h] !== undefined ? X.IDX[h] : defaultIdx, true);
  setViewMode(viewMode, false);
})();
