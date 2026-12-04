// Home hero: five floors of thinking. The story comes first; the measured chart stays in the evidence view below.
(function () {
  'use strict';
  const X = window.SIX, E = X.E, esc = X.esc, now = E[X.N - 1];
  const $ = id => document.getElementById(id);
  const T0 = E[0].t * 1e6;                                     // years in the whole story
  const firstYears = f => E[E.findIndex(f)].t * 1e6;
  // two significant figures: 551,700,000 reads as "550 million"
  const sig2 = n => { const p = Math.pow(10, Math.floor(Math.log10(n)) - 1); return Math.round(n / p) * p; };
  const big = n => { const v = sig2(n); return v >= 1e9 ? String(+(v / 1e9).toFixed(1)) + ' billion' : v >= 1e6 ? String(+(v / 1e6).toFixed(1)) + ' million' : Math.round(n).toLocaleString('en'); };
  const times = n => (n >= 1e6 ? Math.round(n / 1e6) + ' million' : (Math.round(n / 1000) * 1000).toLocaleString('en'));
  // the one-day clock: where a date falls if 4.1 billion years were squeezed into 24 hours
  const secLeft = y => y / T0 * 86400;
  function clock(y) {
    const s = secLeft(y);
    if (s >= 86399) return '00:00';
    if (s < 1) return 'last ' + (s * 1000 < 1 ? (s * 1000).toFixed(1) : Math.round(s * 1000)) + ' thousandths of a second';
    const t = 86400 - s, h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), ss = Math.floor(t % 60);
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + (s < 3600 ? ':' + String(ss).padStart(2, '0') : '');
  }
  // oldest first; `photo` is the stop whose picture stands for the floor, `enter` the moment the floor first appears
  const FLOORS = [
    { k: 'chem', go: 'Meet the first cells', name: 'Chemistry in cells', one: 'Reactions inside single cells keep score of what works.',
      years: T0, photo: 'EP02a', enter: 'EP01a', thread: 'chem',
      title: 'A cell can pass on a recipe for making another cell.',
      text: 'DNA stores inherited instructions, and a living cell reads and copies them. Its chemistry also compares now with a moment ago, which is enough to swim toward food. For 3.5 billion years this was the only floor.',
      today: 'About ' + times(now.cbio / now.cneu) + ' chemical reactions in cells for every nerve signal fired on Earth.', note: 'Still by far the busiest floor.',
      kidName: 'Tiny living cells',
      kidOne: 'One tiny cell holds a DNA recipe book and swims toward food.',
      kidClock: 'Start of the day',
      kidTitle: 'One tiny cell can build another cell!',
      kidText: 'Inside every tiny germ sits a twisted ladder called DNA, like a little LEGO booklet. Even with no eyes and no brain, one tiny cell can taste the water and wiggle toward lunch!',
      kidWait: 'Ground floor—the very first kind of life on Earth.',
      kidLead: '100 tiny germs fit across one strand of your hair!',
      kidNote: 'Even today, tiny cells do way more work every second than all animal brains put together.',
      kidGo: 'See the real bacteria stop',
      kidArt: 'assets/plates/EP02a.jpg',
      kidPage: 3 },
    { k: 'nerve', go: 'Meet the first worm', name: 'Nerves and brains', one: 'Cells send fast signals to each other. Animals can sense, decide and move.',
      years: firstYears(e => e.cneu > 0), photo: 'EP08b', enter: 'EP07b', thread: 'neural',
      title: 'A signal can connect what an animal senses to what it does.',
      text: 'Nerve cells carry signals across a body far faster than a chemical can drift there. That speed made hunting, fleeing and learning within one lifetime possible.',
      today: 'About ' + times(now.cneu / now.cdig) + ' nerve signals for every operation run on a chip.', note: 'Almost all of them in small animals, not in people.',
      kidName: 'Nerves and brains',
      kidOne: 'Fast nerve wires let animals see, feel, chase, and play.',
      kidClock: '8:45 at night',
      kidTitle: 'Nerves are fast message wires inside animals!',
      kidText: 'Bigger animal bodies needed a fast way to send messages. Nerves zip tiny signals from eyes and whiskers to muscles in a blink—helping worms, bugs, fish, birds, and puppies move and learn!',
      kidWait: 'Arrived almost at bedtime on Earth’s 24-hour clock.',
      kidLead: 'Messages zoom across a soccer field in one second!',
      kidNote: 'And your whole brain runs on the same tiny power as one dim fridge lightbulb.',
      kidGo: 'Meet the first tiny worm',
      kidArt: 'assets/plates/EP08b.jpg',
      kidPage: 5 },
    { k: 'exo', go: 'Meet the first toolmaker', name: 'Memory outside the body', one: 'Knowledge survives outside any one brain: tools, then speech, then writing.',
      years: firstYears(e => e.mexo > 0), photo: 'EP25a', enter: 'EP21a', thread: 'memory',
      title: 'Knowledge can reach someone who never met its author.',
      text: 'A stone tool carries the memory of how to make it. Speech lets a group share what one member learned, and writing lets later readers build on earlier work without starting again.',
      today: 'About ' + String(+(now.mexo / 8 / now.grp / 1e12).toFixed(1)) + ' terabytes kept outside the body for every person alive.', note: 'The fastest-growing kind of memory on Earth.',
      kidName: 'Tools, talk & books',
      kidOne: 'People save ideas outside their heads in tools, drawings, and books.',
      kidClock: '70 sec left',
      kidTitle: 'Ideas step outside our heads so they last!',
      kidText: 'People found a neat trick: we save ideas in shaped stones, campfire stories, cave art, mud tablets, and books. That way, kids today can learn from helpers who lived thousands of years ago!',
      kidWait: 'Arrived long after the first animal brains.',
      kidLead: 'Like 2 million chapter books saved for every person alive!',
      kidNote: 'That is how many stories, songs, pictures, and lessons people keep in libraries and drives today.',
      kidGo: 'See the first stone tools',
      kidArt: 'assets/plates/EP25a.jpg',
      kidPage: 11 },
    { k: 'sil', go: 'Meet ENIAC', name: 'Machines that compute', one: 'People build thinking out of something that was never alive.',
      years: firstYears(e => e.id === 'EP30a'), photo: 'EP30a', enter: 'EP30a', thread: 'biggest',
      title: 'A machine can carry out a stored set of instructions.',
      text: 'The first electronic computers filled a room and did a few thousand sums a second. Chips follow their instructions exactly, and for 67 years that was all they did.',
      today: 'About ' + (now.cdig / now.grp / 1e12).toFixed(1) + ' trillion chip operations each second for every person alive.', note: 'Counting every phone, laptop and data center.',
      kidName: 'Fast computers',
      kidOne: 'People teach shiny chips made from sand to follow step-by-step rules.',
      kidClock: 'Last tiny blink',
      kidTitle: 'Tiny chips made from sand do math super fast!',
      kidText: 'The first electronic computer was as heavy as five elephants and filled a whole room! Today, tiny sand chips follow step-by-step code to run games, phones, and Moon rockets.',
      kidWait: 'Built in 1945—just an eye-blink ago on Earth’s clock!',
      kidLead: 'Trillions of math steps every second!',
      kidNote: 'Phones, laptops, and space probes never get tired of adding numbers.',
      kidGo: 'See the room-sized computer',
      kidArt: 'assets/plates/EP30a.jpg',
      kidPage: 12 },
    { k: 'ai', go: 'See deep learning arrive', name: 'Machines that learn', one: 'Chips run neural nets that learn from examples, as brains do.',
      years: firstYears(e => e.cai > 0), photo: 'EP31b', enter: 'EP31b', thread: 'neural',
      title: 'A machine can learn a task from examples.',
      text: 'A neural net is not given the rules. It is shown a great many examples and adjusts itself until its answers improve. It is the newest floor and, so far, a thin one.',
      today: 'Already about ' + Math.round(now.cai / now.cdig * 100) + '% of all chip work, growing about 2.4 times every year.', note: 'Measured since 2012.',
      kidName: 'Computers that practice',
      kidOne: 'New computers learn by practicing on lots of pictures and words.',
      kidClock: 'Right now!',
      kidTitle: 'Computers learn tricks by practicing on examples!',
      kidText: 'Nobody can write exact math rules for what a kitten looks like! Instead, scientists show connected chips millions of pictures and stories until the computer gets better—like you practicing a bike.',
      kidWait: 'Our newest floor, built since 2012!',
      kidLead: 'Growing fast—yet animal brains still fire way more signals!',
      kidNote: 'All phones and computers on Earth together still fire far fewer signals each second than animals do.',
      kidGo: 'See learning chips arrive',
      kidArt: 'assets/plates/EP31b.jpg',
      kidPage: 13 }
  ];
  FLOORS.forEach((f, i) => { f.color = 'var(--l-' + f.k + ')'; f.wait = i ? FLOORS[i - 1].years - f.years : 0; });
  // dates keep three figures (555 million); waits between floors are rounded to two
  const exact = n => (n >= 1e9 ? String(+(n / 1e9).toPrecision(3)) + ' billion' : n >= 1e6 ? String(+(n / 1e6).toPrecision(3)) + ' million' : Math.round(n).toLocaleString('en'));
  const ago = f => (f.years < 200 ? 'since ' + Math.round(2026 - f.years) : exact(f.years) + ' years ago');
  const btns = Array.from(document.querySelectorAll('#floors .floor'));
  if (btns.length !== FLOORS.length) return;

  function syncFloorButtons() {
    const kids = X.isKids && X.isKids();
    btns.forEach((b, i) => {
      const f = FLOORS[i];
      const what = b.querySelector('.what');
      const w = b.querySelector('.when');
      const img = b.querySelector('.ph img');
      if (img) {
        const plateSrc = (X.PLATES && X.PLATES[f.photo] && X.PLATES[f.photo].file) || ('assets/plates/' + f.photo + '.jpg');
        img.src = kids && f.kidArt ? f.kidArt : plateSrc;
        img.width = 160;
        img.height = 120;
      }
      if (what) what.innerHTML = '<b>' + esc(kids ? f.kidName : f.name) + '</b><span class="one">' + esc(kids ? f.kidOne : f.one) + '</span>';
      if (w) w.innerHTML = '<b>' + esc(kids ? f.kidClock : clock(f.years)) + '</b><span>' + esc(ago(f)) + '</span>';
    });
  }
  syncFloorButtons();

  let cur = 0;
  function renderDetail(i) {
    const kids = X.isKids && X.isKids();
    const f = FLOORS[i], up = FLOORS[i + 1];
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    const d = $('floorDetail');
    d.style.setProperty('--k', f.color);
    if (kids) {
      d.innerHTML = '<div><span class="eyebrow"><i class="kbar"></i>Floor ' + (i + 1) + ' of ' + FLOORS.length + ' · ' + esc(f.kidName) + '</span>' +
        '<h3>' + esc(f.kidTitle) + '</h3><p>' + esc(f.kidText) + '</p>' +
        '<p><b>How long did it take?</b> ' + esc(f.kidWait) + '</p>' +
        '<div class="floor-actions"><button type="button" class="btn sm" id="floorNext">' + (up ? 'Climb up: ' + esc(up.kidName) + ' ↑' : 'Back to Floor 1 ↓') + '</button>' +
        '<a href="picture-book.html#page-' + f.kidPage + '">Open Picture Book p.' + f.kidPage + ' →</a>' +
        '<a href="journey.html#' + f.enter + '">' + esc(f.kidGo) + ' →</a></div></div>' +
        '<div class="kid-detail-col">' +
        (f.kidArt ? '<a class="kid-art-card" href="picture-book.html#page-' + f.kidPage + '"><img src="' + esc(f.kidArt) + '" alt="Real science photo for ' + esc(f.kidName) + '" width="500" height="375" fetchpriority="high"><span>Real science photo · Picture Book p.' + f.kidPage + ' →</span></a>' : '') +
        '<div class="kid-box" style="--kc:' + f.color + '"><span class="sub">Cool clue</span><b class="kid-lead">' + esc(f.kidLead) + '</b><p>' + esc(f.kidNote) + '</p></div>' + X.plateCredit(f.photo) + '</div>';
    } else {
      d.innerHTML = '<div><span class="eyebrow"><i class="kbar"></i>Floor ' + (i + 1) + ' of ' + FLOORS.length + ' · ' + esc(f.name) + '</span><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p>' +
        '<p>' + (f.wait ? 'It arrived ' + big(f.wait) + ' years after the floor below it.' : 'It has been running since the start.') + '</p>' +
        '<div class="floor-actions"><button type="button" class="btn sm" id="floorNext">' + (up ? 'Next floor up: ' + esc(up.name) + ' ↑' : 'Back to the ground floor ↓') + '</button>' +
        '<a href="journey.html#' + f.enter + '">' + esc(f.go) + ' →</a>' +
        '<a href="#thread=' + f.thread + '">Ask a question about this floor →</a></div></div>' +
        '<div><div class="today"><span class="sub">Today, in plain numbers</span><b>' + esc(f.today) + '</b><span>' + esc(f.note) + '</span></div>' + X.plateCredit(f.photo) + '</div>';
    }
    $('floorNext').addEventListener('click', () => { show(up ? i + 1 : 0, true); });
  }
  function show(i, focus) {
    const animate = cur !== i && $('floorDetail').innerHTML !== '';
    cur = i;
    if (animate && X.runScopedTransition) {
      X.runScopedTransition($('floorDetail'), () => renderDetail(i));
    } else {
      renderDetail(i);
    }
    if (focus) btns[cur].focus({ preventScroll: true });
  }
  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
  document.addEventListener('si:mode', () => {
    syncFloorButtons();
    renderDetail(cur);
  });

  // the clock beside the building
  const pct = y => (1 - y / T0) * 100;
  $('dayClock').innerHTML = [['00:00', 0], ['06:00', 25], ['12:00', 50], ['18:00', 75], ['24:00', 100]].map(h => '<span class="hr" style="bottom:' + h[1] + '%">' + h[0] + '</span>').join('') +
    FLOORS.map(f => '<i class="mk" style="--k:' + f.color + ';bottom:' + pct(f.years).toFixed(2) + '%"></i>').join('') +
    '<span class="cap" style="bottom:' + (pct(FLOORS[1].years) - 9).toFixed(1) + '%"><b>' + clock(FLOORS[1].years) + '</b>nerves</span>' +
    '<span class="cap" style="top:-4px"><b>last ' + Math.round(secLeft(FLOORS[2].years)) + ' seconds</b>three floors at once</span>';

  // the day drawn to scale: three bars, each a close-up of the last sliver of the one above
  (function () {
    const s = $('zoom'), W = 1000, L = 190, R = 980, PW = R - L, LH = 22, f1 = n => n.toFixed(1), span3 = 100;
    s.classList.add('zm');
    const BARS = [
      { title: 'The whole day', sub: big(T0) + ' years', span: T0, lanes: [0, 1], ticks: [[T0, '00:00'], [T0 * .75, '06:00'], [T0 * .5, '12:00'], [T0 * .25, '18:00'], [0, 'midnight']] },
      { title: 'The last ' + Math.round(secLeft(FLOORS[2].years)) + ' seconds', sub: big(FLOORS[2].years) + ' years', span: FLOORS[2].years, lanes: [0, 1, 2], ticks: [[FLOORS[2].years, big(FLOORS[2].years) + ' years ago'], [2e6, '2 million'], [1e6, '1 million'], [0, 'today']] },
      { title: 'The last ' + Math.round(secLeft(span3) * 1000) + ' thousandths of a second', sub: span3 + ' years', span: span3, lanes: [0, 1, 2, 3, 4], ticks: [[100, '1926'], [81, '1945'], [56, '1970'], [26, '2000'], [14, '2012'], [0, '2026']] }
    ];
    let y = 22, g = '', prev = null;
    BARS.forEach((b, bi) => {
      const top = y + 12, h = b.lanes.length * LH, xx = yr => L + (1 - Math.min(yr, b.span) / b.span) * PW;
      g += '<text class="bt" x="' + L + '" y="' + y + '">' + b.title + '</text><text class="bs" x="' + R + '" y="' + y + '" text-anchor="end">' + b.sub + '</text>';
      if (prev) {
        g += '<path class="zf" d="M' + R + ' ' + prev.bottom + ' L' + R + ' ' + top + ' L' + L + ' ' + top + ' L' + f1(prev.x) + ' ' + prev.bottom + ' Z"/>';
        g += '<path class="zl" d="M' + f1(prev.x) + ' ' + prev.bottom + ' L' + L + ' ' + top + '"/><path class="zl" d="M' + R + ' ' + prev.bottom + ' L' + R + ' ' + top + '"/>';
      }
      b.lanes.forEach((li, r) => {
        const f = FLOORS[li], x0 = xx(f.years), ly = top + (b.lanes.length - 1 - r) * LH;
        g += '<rect class="lane" x="' + f1(x0) + '" y="' + ly + '" width="' + f1(Math.max(2, R - x0)) + '" height="' + LH + '" style="fill:' + f.color + '"/>';
        g += '<text class="ln" x="' + (L - 10) + '" y="' + (ly + 15) + '" text-anchor="end">' + f.name + '</text>';
      });
      g += '<rect class="frame-l" x="' + L + '" y="' + top + '" width="' + PW + '" height="' + h + '"/>';
      b.ticks.forEach(([yr, lbl], k) => { g += '<text class="tk" x="' + f1(xx(yr)) + '" y="' + (top + h + 15) + '" text-anchor="' + (k === 0 ? 'start' : yr === 0 ? 'end' : 'middle') + '">' + lbl + '</text>'; });
      const next = BARS[bi + 1];
      prev = next ? { x: Math.min(R - 3, xx(next.span)), bottom: top + h + 22 } : null;
      y = top + h + 74;
    });
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + (y - 46));
    s.innerHTML = g;
  })();
})();
