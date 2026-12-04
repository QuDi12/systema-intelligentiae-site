/* Real-Science Children's Picture Book: "How Earth Learned to Think" (14 spreads, ages 5–10)
   Uses 100% real, openly licensed scientific photographs (fossils, electron micrographs,
   living animals/plants, ancient tablets, and NASA/museum hardware) from window.SI.plates
   and window.SI.inventions, paired with short, clear, kid-friendly sentences. */
(function () {
  'use strict';
  const X = window.SIX;
  if (!X) return;
  X.chrome('picture-book');
  const $ = id => document.getElementById(id);
  const esc = X.esc;

  function platePhoto(ep, label, clue) {
    const p = (X.PLATES && X.PLATES[ep]) || {};
    return {
      src: p.file || ('assets/plates/' + ep + '.jpg'),
      label: label,
      clue: clue,
      credit: p.credit || 'Open licence',
      href: 'credits.html#' + ep
    };
  }

  function invPhoto(invId, idx, label, clue) {
    const u = (X.INVK && X.INVK[invId]) || {};
    const p = (u.pics && u.pics[idx || 0]) || {};
    const rawCred = p.credit || 'Wikimedia Commons';
    const cleanCred = rawCred.replace(/https?:\/\/\S+\s*/g, '').replace(/^Gallery:\s*/i, '').trim() || 'Wikimedia Commons · Open licence';
    return {
      src: p.file || '',
      label: label,
      clue: clue,
      credit: cleanCred,
      href: p.credit_url || ('tree.html#' + invId)
    };
  }

  /* ---------- 14 Real-Science Photo Spreads (Simple Words for Ages 5–10) ---------- */
  const SPREADS = [
    {
      n: 1,
      ep: 'EP01a',
      clock: 'Start of the day · 4.1 billion years ago',
      accent: 'var(--act-1)',
      title: 'Warm Rocks Under the Sea',
      paras: [
        'Long ago, Earth had no trees, no bugs, and no dinosaurs.',
        'Deep under the dark sea, hot water bubbled up through tall rock chimneys.',
        'Tiny holes in the warm rock held little bubbles—and the very first life began!'
      ],
      wonder: '<b>Think about it!</b> Each tiny bubble in the rock was thinner than one strand of your hair.',
      photos: [
        platePhoto('EP01a', 'Hot sea chimney', 'That dark cloud is super-hot mineral water gushing out of the ocean floor!'),
        invPhoto('vent-gradient', 1, 'White rock tower', 'This tall underwater limestone tower has millions of microscopic sponge-like holes.')
      ]
    },
    {
      n: 2,
      ep: 'EP01b',
      clock: 'Early morning · 3.8 billion years ago',
      accent: 'var(--c-store)',
      title: 'A Recipe Book Inside Every Cell',
      paras: [
        'How does one tiny living cell know how to build another cell?',
        'Tucked inside every cell is a twisted ladder called DNA.',
        'DNA uses just four code letters—A, C, G, and T—like a secret LEGO booklet for life!'
      ],
      wonder: '<b>Fun fact!</b> Mushrooms, oak trees, goldfish, and YOU all use those exact same four letters.',
      photos: [
        platePhoto('EP31m', 'Inside a tiny cell', 'Scientists mapped every part inside one tiny cell: yellow strands are DNA recipes!'),
        platePhoto('EP01b', 'Deep-sea microbe', 'A real single-celled creature photographed from a hot ocean vent.'),
        invPhoto('dna', 0, 'First DNA sketch', 'Scientist Francis Crick drew this pencil sketch when he figured out DNA’s twisted shape in 1953!')
      ]
    },
    {
      n: 3,
      ep: 'EP02a',
      clock: 'Morning · 3.2 billion years ago',
      accent: 'var(--act-2)',
      title: 'A Tiny Germ’s Four-Second Memory',
      paras: [
        'These tiny germs have no eyes, no ears, and no brain.',
        'To find lunch, a germ tastes the water now and compares it to four seconds ago.',
        'Tasting sweeter? Keep going! Less sweet? Spin around and try a new way!'
      ],
      wonder: '<b>How tiny?</b> Five hundred of these germs lined up in a row would fit on one grain of rice!',
      photos: [
        platePhoto('EP02a', 'Real bacteria up close', 'A powerful electron microscope zoomed in 10,000 times to snap these rod-shaped germs!'),
        platePhoto('EP04b', 'Two-tail swimmer', 'A tiny green pond cell with two whip-like tails it beats like breaststroke arms.')
      ]
    },
    {
      n: 4,
      ep: 'EP04a',
      clock: 'Afternoon · 1.8 billion years ago',
      accent: 'var(--c-power)',
      title: 'One Cell Adopts a Helper',
      paras: [
        'For billions of years, every living thing stayed super tiny.',
        'Then one bigger cell swallowed a little cell—and kept it safe inside as a friend!',
        'That little helper became an indoor battery pack, giving cells enough power to build plants and animals.'
      ],
      wonder: '<b>Right now!</b> Thousands of those tiny helper power packs are humming inside your heart and brain cells!',
      photos: [
        invPhoto('mitochondria', 0, 'Glowing cell batteries', 'The bright red threads glowing around the blue center are real power packs inside a human cell!'),
        platePhoto('EP04a', 'Ancient cell cousin', 'A real deep-sea microbe growing long reachy arms to team up with neighbors.')
      ]
    },
    {
      n: 5,
      ep: 'EP08b',
      clock: '8:58 at night · 518 million years ago',
      accent: 'var(--c-io)',
      title: 'First Eyes and Fast Nerve Wires',
      paras: [
        'When cells teamed up into swimming animals, they needed a fast way to send messages.',
        'So animals grew nerves—living wires that zip signals from eyes to muscles in a blink!',
        'Soon ocean hunters grew big eyes packed with thousands of tiny lenses.'
      ],
      wonder: '<b>Look how old!</b> This real rock fossil is over 500 million years old—twice as old as the first dinosaurs!',
      photos: [
        platePhoto('EP08b', 'Ancient sea hunter fossil', 'A real meter-long Anomalocaris fossil preserved in dark mountain rock in Canada.'),
        invPhoto('compound-eyes', 0, 'Fossil eye in fool’s gold', 'This real 500-million-year-old eye turned into shiny golden rock, still showing its tiny lenses!'),
        invPhoto('neurons', 0, 'One real brain cell', 'Look at all the branches on one real nerve cell—each branch listens to neighbor cells!')
      ]
    },
    {
      n: 6,
      ep: 'EP12b',
      clock: '9:48 at night · 375 million years ago',
      accent: 'var(--c-wire)',
      title: 'Peeking Out of the Water',
      paras: [
        'Underwater, even clean oceans look blurry past a short distance.',
        'Then a strong-finned fish pushed up in shallow mud and poked its eyes into clear air!',
        'On dry land, animals could see far ahead—so stopping to plan beat rushing right in.'
      ],
      wonder: '<b>Super fast!</b> Wrapped nerves in your leg zip messages to your head across a whole soccer field in one second.',
      photos: [
        platePhoto('EP12b', 'Walking-fish fossil', 'Meet Tiktaalik! Notice its flat head and the two eye holes sitting right on top.'),
        platePhoto('EP13a', 'Giant ancient dragonfly', 'Soon giant dragonflies as wide as a hawk zoomed through the sunny air on fast eyes!')
      ]
    },
    {
      n: 7,
      ep: 'EP17m',
      clock: '11:15 at night · 125 million years ago',
      accent: 'var(--act-3)',
      title: 'Plants Can Count Without a Brain',
      paras: [
        'Green plants have zero brain cells, yet they still sense and count!',
        'If a raindrop taps a Venus flytrap once, the leaf stays open and waits.',
        'If a bug brushes its hairs TWICE in 20 seconds—SNAP!—the trap shuts tight!'
      ],
      wonder: '<b>Sweet teamwork!</b> Flowers grow bright petals and sweet nectar so bees carry pollen from bloom to bloom.',
      photos: [
        invPhoto('calcium-memory', 0, 'Venus flytrap hairs', 'Can you spot the six dark little trigger hairs sticking up inside the red leaf?'),
        platePhoto('EP17m', 'Pollen-dusted bee', 'Look at all the golden specks of flower pollen stuck to this real honeybee’s fuzz!')
      ]
    },
    {
      n: 8,
      ep: 'EP17b',
      clock: '11:36 at night · 66 million years ago',
      accent: 'var(--c-net)',
      title: 'School-Bus Dinosaurs and Ant Teams',
      paras: [
        'Tyrannosaurus rex was as long as a school bus, with sharp eyes and a giant nose for smelling.',
        'Right under its big feet, tiny ants found a different way to be smart: teamwork!',
        'By leaving smell trails, a million ants work together like one giant underground city.'
      ],
      wonder: '<b>Big surprise!</b> Even today, tiny bugs, worms, and fish hold almost all the animal brain cells on Earth!',
      photos: [
        platePhoto('EP17b', 'Real T. rex skeleton', 'Real fossil bones of Tyrannosaurus rex standing tall in a natural history museum.'),
        invPhoto('eusocial', 1, 'Leafcutter ant parade', 'Real leafcutter ants marching home together carrying green leaf pieces bigger than their bodies!')
      ]
    },
    {
      n: 9,
      ep: 'EP18a',
      clock: '11:37 at night · 66 million years ago',
      accent: 'var(--crisis)',
      title: 'A Giant Space Rock and Warm Survivors',
      paras: [
        'One terrible day, a space rock wider than a mountain crashed into Earth and hid the Sun.',
        'All the giant dinosaurs disappeared.',
        'Small warm birds and furry animals hid safely in burrows—and later grew into whales, elephants, and apes!'
      ],
      wonder: '<b>Tiny genius!</b> Songbirds pack way more brain cells into every spoonful of brain than big mammals do.',
      photos: [
        platePhoto('EP19c', 'Mother & baby whale', 'Warm-blooded mammals grew huge caring brains—like this real mother sperm whale and her calf!'),
        platePhoto('EP18a', 'The asteroid crater map', 'NASA radar from space shows the giant 180-kilometer ring where the dinosaur asteroid hit.'),
        invPhoto('giant-cetacean-brains', 1, 'Bottlenose dolphin', 'Dolphins sleep with half their brain at a time so they still remember to swim up and breathe!')
      ]
    },
    {
      n: 10,
      ep: 'EP23b',
      clock: '70 seconds left · Early humans',
      accent: 'var(--act-6)',
      title: 'Sharp Stones, Campfires, and Stories',
      paras: [
        'Early people found a brand-new trick: keeping ideas safe OUTSIDE their heads!',
        'They chipped sharp stone tools, cooked over campfires, and painted wild horses on cave walls.',
        'Best of all, spoken words let grandparents and kids share plans, jokes, and stories.'
      ],
      wonder: '<b>Small power, big mind!</b> Your whole brain runs on the same tiny power as one dim fridge lightbulb.',
      photos: [
        platePhoto('EP23b', '32,000-year-old cave art', 'Ice Age artists painted these galloping horses on a dark cave wall using charcoal!'),
        invPhoto('stone-tools', 0, 'Chipped stone handaxe', 'Someone shaped this sharp stone tool hundreds of thousands of years ago—and it still holds its shape!')
      ]
    },
    {
      n: 11,
      ep: 'EP28a',
      clock: '1 second left · 5,000 to 570 years ago',
      accent: 'var(--c-backup)',
      title: 'Mud Tablets and Printed Books',
      paras: [
        'Spoken words fade away—unless you write them down!',
        'Five thousand years ago, people pressed tiny marks into soft clay tablets and baked them hard.',
        'Later, wooden printing presses stamped thousands of paper books so everyone could read and learn.'
      ],
      wonder: '<b>Built to last!</b> A baked mud tablet needs zero batteries and can still be read 5,000 years later!',
      photos: [
        invPhoto('cuneiform', 1, '5,000-year-old clay tablet', 'You could hold this real baked mud notebook in one hand—it tracks barley and food shares!'),
        platePhoto('EP28a', 'Wooden printing press', 'Turning the big wooden screw pressed inked metal letters onto sheet after sheet of paper.'),
        invPhoto('printing', 0, 'First printed book page', 'A colorful page from the Gutenberg Bible, printed with movable metal letters in the 1450s.')
      ]
    },
    {
      n: 12,
      ep: 'EP30a',
      clock: 'Last tiny blink · Since 1945',
      accent: 'var(--s-silicon)',
      title: 'Computers Fly to the Moon and Stars',
      paras: [
        'About 80 years ago, people built the first electronic computers—and one machine filled a whole room!',
        'Soon smaller computers rode rockets into space and helped astronauts land safely on the Moon.',
        'Today robot computers drive on Mars, peek at distant galaxies, and sail past the planets!'
      ],
      wonder: '<b>So far away!</b> NASA’s Voyager 1 probe is now so far in space that a radio "hello" takes 24 hours to reach it.',
      photos: [
        invPhoto('apollo-guidance', 1, 'Apollo Moon computer', 'Astronauts pressed these real black number buttons to steer their lander onto the Moon in 1969!'),
        invPhoto('offworld-fleet', 1, 'Giant gold space mirror', 'Two engineers in clean-suits stand below the 18 real gold-coated mirrors of the James Webb Space Telescope.'),
        platePhoto('EP30a', 'Room-sized 1945 computer', 'Meet ENIAC! The first big electronic computer weighed as much as five elephants.')
      ]
    },
    {
      n: 13,
      ep: 'EP31b',
      clock: 'Right before midnight · Since 2012',
      accent: 'var(--c-cpu)',
      title: 'Tiny Sand Chips That Practice',
      paras: [
        'Engineers melt ordinary sand to print shiny computer chips smaller than your fingernail.',
        'At first, computers only knew how to follow exact step-by-step rules.',
        'Now new AI computers learn by practicing on millions of pictures and stories—like you practicing a bike!'
      ],
      wonder: '<b>Animals still win!</b> All the world’s phones and computers together still fire way fewer signals than Earth’s animals.',
      photos: [
        platePhoto('EP31a', 'Microchip under a microscope', 'Zoomed way in, one tiny silicon chip looks like a glowing golden city of straight roads!'),
        platePhoto('EP31b', 'AI learning board', 'Water pipes cool these four fast AI chips while they practice spotting patterns in data.')
      ]
    },
    {
      n: 14,
      ep: 'EP32b',
      clock: 'Right Now · Today!',
      accent: 'var(--act-7)',
      title: 'All Five Ways of Thinking Live Together!',
      paras: [
        'Here is the best secret of all: whenever Earth learned a new way to think, the older ways stayed!',
        'Right now, tiny cells work inside you, fast nerves light up your brain, and you are reading words on a screen.',
        'It took a whole planet four billion years to get here—what curious question will YOU ask next?'
      ],
      wonder: '<b>Explore more!</b> Visit the <a href="index.html?mode=kids">5-Floor House</a>, step through the <a href="journey.html?mode=kids">68-Stop Time Machine</a>, or flip <a href="stories.html?mode=kids">12 Science Cards</a>!',
      photos: [
        platePhoto('EP32b', 'Giant supercomputer', 'Rows of cabinets inside Frontier, one of the fastest science supercomputers on Earth!'),
        platePhoto('EP02a', 'Tiny living cells', '97 out of every 100 living cells on Earth today are still tiny hardworking microbes.'),
        platePhoto('EP19c', 'Living ocean minds', 'Whales, birds, bugs, trees, books, computers, and YOU all share Earth together right now!')
      ]
    }
  ];

  let cur = 0;
  let viewMode = 'flip'; // 'flip' | 'scroll'
  let speaking = false;
  let synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
  const activePhotoBySpread = {};
  const prefetched = new Set();

  function prefetchNext(idx) {
    const next = SPREADS[idx];
    const p0 = next && next.photos && next.photos[0];
    if (!p0 || !p0.src || prefetched.has(p0.src)) return;
    prefetched.add(p0.src);
    const run = () => {
      const im = new Image();
      im.decoding = 'async';
      im.src = p0.src;
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1500 });
    else setTimeout(run, 350);
  }

  /* Image priority follows modern-web-guidance (optimize-image-priority):
     - Active/top spread main photo is the LCP candidate: fetchpriority="high", explicit width/height, NEVER loading="lazy".
     - Secondary photo thumbnails on active spread: fetchpriority="low" so they do not compete with the main photo.
     - Below-the-fold spreads in continuous scroll mode: loading="lazy" ALONE (never combined with fetchpriority="low"). */
  function spreadHtml(s, isHero) {
    const pIdx = activePhotoBySpread[s.n] || 0;
    const p = s.photos[pIdx] || s.photos[0];
    const mainAttrs = isHero
      ? 'fetchpriority="high"'
      : 'loading="lazy" decoding="async"';
    const thumbAttrs = isHero
      ? 'fetchpriority="low" decoding="async"'
      : 'loading="lazy" decoding="async"';

    return '<article class="pb-book" style="--accent:' + s.accent + '" data-spread="' + s.n + '">' +
      '<div class="pb-art-page">' +
        '<div class="pb-canvas-wrap" role="button" tabindex="0" aria-label="Zoom real science photo: ' + esc(p.label) + '">' +
          '<img class="pb-backdrop" src="' + esc(p.src) + '" alt="" aria-hidden="true" width="500" height="375" ' + thumbAttrs + '>' +
          '<img class="pb-painting" src="' + esc(p.src) + '" alt="' + esc(p.label + ' — ' + p.clue) + '" width="500" height="375" ' + mainAttrs + '>' +
          '<span class="pb-real-tag">Real science photo · Tap to zoom</span>' +
        '</div>' +
        '<div class="pb-clue-bar"><b>' + esc(p.label) + ':</b> <span>' + esc(p.clue) + '</span></div>' +
        '<div class="pb-photo-strip" role="group" aria-label="Choose a real science photo for page ' + s.n + '">' +
          s.photos.map((ph, k) =>
            '<button type="button" class="pb-thumb" data-spread-n="' + s.n + '" data-photo-k="' + k + '" aria-pressed="' + (k === pIdx) + '">' +
              '<img src="' + esc(ph.src) + '" alt="" width="120" height="90" ' + thumbAttrs + '>' +
              '<span>' + esc(ph.label) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div class="pb-art-cap">' +
          '<span>Photo credit: <a href="' + esc(p.href) + '">' + esc(p.credit) + '</a></span>' +
          '<a href="journey.html?mode=kids#' + esc(s.ep) + '">See stop in Journey →</a>' +
        '</div>' +
      '</div>' +
      '<div class="pb-story-page">' +
        '<div class="pb-ribbon">' +
          '<span class="pb-pnum">Page ' + s.n + ' of ' + SPREADS.length + '</span>' +
          '<span class="pb-clock"><i></i>' + esc(s.clock) + '</span>' +
        '</div>' +
        '<div class="pb-story-body">' +
          '<h2>' + esc(s.title) + '</h2>' +
          '<div class="pb-paras">' + s.paras.map((line, k) => '<p data-p="' + k + '">' + esc(line) + '</p>').join('') + '</div>' +
          '<div class="pb-wonder"><span class="sub">Cool clue</span><p>' + s.wonder + '</p></div>' +
        '</div>' +
        '<div class="pb-story-foot">' +
          '<a href="journey.html?mode=kids#' + esc(s.ep) + '">Visit this time-machine stop →</a>' +
          (s.n < SPREADS.length ? '<button type="button" class="btn sm ghost" data-turn="1">Next: Page ' + (s.n + 1) + ' →</button>' : '<button type="button" class="btn sm ghost" data-jump="0">Start again at Page 1 ↺</button>') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderDots() {
    $('pbDots').innerHTML = SPREADS.map((s, idx) =>
      '<button type="button" class="pb-dot" data-idx="' + idx + '" style="--dc:' + s.accent + '"' +
      (idx === cur ? ' aria-current="step"' : '') +
      ' aria-label="Page ' + s.n + ': ' + esc(s.title) + '" title="Page ' + s.n + ': ' + esc(s.title) + '">' + s.n + '</button>'
    ).join('');
  }

  function updateControls() {
    $('pbPrev').disabled = cur <= 0;
    $('pbNext').textContent = cur >= SPREADS.length - 1 ? 'Start over ↺' : 'Next page →';
    $('pbDots').querySelectorAll('.pb-dot').forEach((d, idx) => {
      if (idx === cur) d.setAttribute('aria-current', 'step');
      else d.removeAttribute('aria-current');
    });
  }

  function renderStage(schedulePrefetch) {
    $('pbStage').innerHTML = spreadHtml(SPREADS[cur], true);
    renderDots();
    updateControls();
    document.title = 'Page ' + SPREADS[cur].n + ': ' + SPREADS[cur].title + ' · Science Picture Book';
    try { history.replaceState(null, '', '#page-' + SPREADS[cur].n); } catch (e) { /* ignore */ }
    if (schedulePrefetch) prefetchNext((cur + 1) % SPREADS.length);
  }

  /* Directional transition helper (modern-web-guidance: directional-navigation-transitions) */
  function navigateSpread(nextIdx, dir) {
    stopReading();
    const wrapped = (nextIdx + SPREADS.length) % SPREADS.length;
    const direction = dir || (wrapped >= cur ? 'forward' : 'backward');
    const apply = () => {
      cur = wrapped;
      renderStage(true);
    };
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced || viewMode !== 'flip') {
      apply();
      return;
    }
    try {
      const vt = document.startViewTransition({
        update: apply,
        types: [direction]
      });
      if (vt && vt.ready && vt.ready.catch) vt.ready.catch(() => {});
    } catch (e) {
      apply();
    }
  }

  /* ---------- "Read to me" Web Speech API narrator ---------- */
  function stopReading() {
    speaking = false;
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
    const btn = $('pbSpeakBtn'), lbl = $('pbSpeakLbl');
    if (btn) btn.setAttribute('aria-pressed', 'false');
    if (lbl) lbl.textContent = 'Read to me';
    document.querySelectorAll('.pb-paras p.speaking').forEach(el => el.classList.remove('speaking'));
  }

  function readCurrentSpread() {
    if (!synth) return;
    if (speaking) { stopReading(); return; }
    const s = SPREADS[cur];
    const scope = viewMode === 'flip' ? $('pbStage') : $('pbAllSpreads').querySelector('[data-spread="' + s.n + '"]');
    const pEls = scope ? Array.from(scope.querySelectorAll('.pb-paras p')) : [];
    const chunks = [s.title].concat(s.paras);
    speaking = true;
    $('pbSpeakBtn').setAttribute('aria-pressed', 'true');
    $('pbSpeakLbl').textContent = 'Stop reading';

    let idx = 0;
    const nextChunk = () => {
      if (!speaking) return;
      pEls.forEach(el => el.classList.remove('speaking'));
      if (idx >= chunks.length) {
        const auto = $('pbAutoTurn') && $('pbAutoTurn').checked;
        stopReading();
        if (auto && viewMode === 'flip' && cur < SPREADS.length - 1) {
          navigateSpread(cur + 1, 'forward');
          setTimeout(() => readCurrentSpread(), 420);
        }
        return;
      }
      if (idx > 0 && pEls[idx - 1]) pEls[idx - 1].classList.add('speaking');
      const u = new SpeechSynthesisUtterance(chunks[idx]);
      u.rate = 0.92;
      u.pitch = 1.03;
      idx++;
      u.onend = nextChunk;
      u.onerror = () => stopReading();
      synth.speak(u);
    };
    try { synth.cancel(); } catch (e) { /* ignore */ }
    nextChunk();
  }

  if (synth && typeof SpeechSynthesisUtterance !== 'undefined') {
    $('pbSpeakBtn').hidden = false;
    $('pbAutoWrap').hidden = false;
    $('pbSpeakBtn').addEventListener('click', readCurrentSpread);
    window.addEventListener('pagehide', stopReading);
  }

  /* ---------- Photo switcher, zoom, page-turn buttons, swipe & keyboard ---------- */
  function swapSpreadPhoto(root, spreadN, photoK) {
    const s = SPREADS.find(x => x.n === spreadN);
    if (!s || !s.photos[photoK]) return;
    activePhotoBySpread[spreadN] = photoK;
    const art = root.querySelector('[data-spread="' + spreadN + '"] .pb-art-page');
    if (!art) return;
    const p = s.photos[photoK];
    const mainImg = art.querySelector('.pb-painting');
    const bgImg = art.querySelector('.pb-backdrop');
    const wrap = art.querySelector('.pb-canvas-wrap');
    const clueBar = art.querySelector('.pb-clue-bar');
    const cap = art.querySelector('.pb-art-cap span');
    if (mainImg) {
      mainImg.src = p.src;
      mainImg.alt = p.label + ' — ' + p.clue;
    }
    if (bgImg) bgImg.src = p.src;
    if (wrap) {
      wrap.classList.remove('poked');
      wrap.setAttribute('aria-label', 'Zoom real science photo: ' + p.label);
    }
    if (clueBar) clueBar.innerHTML = '<b>' + esc(p.label) + ':</b> <span>' + esc(p.clue) + '</span>';
    if (cap) cap.innerHTML = 'Photo credit: <a href="' + esc(p.href) + '">' + esc(p.credit) + '</a>';
    art.querySelectorAll('.pb-thumb').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', String(idx === photoK));
    });
  }

  function bindInteractiveContainer(root) {
    root.addEventListener('click', ev => {
      if (ev.target.closest('a')) return;
      const thumb = ev.target.closest('.pb-thumb');
      if (thumb) {
        swapSpreadPhoto(root, Number(thumb.dataset.spreadN), Number(thumb.dataset.photoK));
        return;
      }
      const turn = ev.target.closest('[data-turn]');
      if (turn) { navigateSpread(cur + Number(turn.dataset.turn), 'forward'); return; }
      const jump = ev.target.closest('[data-jump]');
      if (jump) { navigateSpread(Number(jump.dataset.jump), 'backward'); return; }
      const wrap = ev.target.closest('.pb-canvas-wrap');
      if (wrap) wrap.classList.toggle('poked');
    });
    root.addEventListener('keydown', ev => {
      const wrap = ev.target.closest('.pb-canvas-wrap');
      if (!wrap) return;
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        wrap.classList.toggle('poked');
      }
    });
  }
  bindInteractiveContainer($('pbStage'));
  bindInteractiveContainer($('pbAllSpreads'));

  $('pbPrev').addEventListener('click', () => { if (cur > 0) navigateSpread(cur - 1, 'backward'); });
  $('pbNext').addEventListener('click', () => {
    if (cur >= SPREADS.length - 1) navigateSpread(0, 'backward');
    else navigateSpread(cur + 1, 'forward');
  });
  $('pbDots').addEventListener('click', ev => {
    const b = ev.target.closest('.pb-dot');
    if (!b) return;
    const target = Number(b.dataset.idx);
    if (target !== cur) navigateSpread(target, target > cur ? 'forward' : 'backward');
  });

  // Touch horizontal swipe on .pb-stage
  let touchX = null, touchY = null;
  $('pbStage').addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'touch') return;
    touchX = ev.clientX; touchY = ev.clientY;
  });
  $('pbStage').addEventListener('pointerup', ev => {
    if (touchX == null || ev.pointerType !== 'touch') return;
    const dx = ev.clientX - touchX, dy = ev.clientY - touchY;
    touchX = null; touchY = null;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && cur < SPREADS.length - 1) navigateSpread(cur + 1, 'forward');
      else if (dx > 0 && cur > 0) navigateSpread(cur - 1, 'backward');
    }
  });

  // ArrowLeft / ArrowRight keyboard page turning in flip mode
  document.addEventListener('keydown', ev => {
    if (viewMode !== 'flip' || ev.altKey || ev.metaKey || ev.ctrlKey) return;
    if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test((ev.target && ev.target.tagName) || '')) return;
    if (ev.key === 'ArrowRight' && cur < SPREADS.length - 1) { ev.preventDefault(); navigateSpread(cur + 1, 'forward'); }
    else if (ev.key === 'ArrowLeft' && cur > 0) { ev.preventDefault(); navigateSpread(cur - 1, 'backward'); }
  });

  /* ---------- Flip vs. All-14-pages continuous scroll ---------- */
  function setBookLayout(m) {
    stopReading();
    viewMode = m === 'scroll' ? 'scroll' : 'flip';
    const isScroll = viewMode === 'scroll';
    $('pbModeFlip').setAttribute('aria-pressed', String(!isScroll));
    $('pbModeScroll').setAttribute('aria-pressed', String(isScroll));
    $('pbStage').hidden = isScroll;
    $('pbNav').hidden = isScroll;
    $('pbAllSpreads').hidden = !isScroll;
    if (isScroll && !$('pbAllSpreads').innerHTML) {
      $('pbAllSpreads').innerHTML = SPREADS.map((s, idx) => spreadHtml(s, idx === 0)).join('');
    }
  }
  $('pbModeFlip').addEventListener('click', () => setBookLayout('flip'));
  $('pbModeScroll').addEventListener('click', () => setBookLayout('scroll'));

  // Deep link support (#page-8)
  const mHash = /page-(\d+)/.exec(location.hash);
  if (mHash) {
    const p = Number(mHash[1]) - 1;
    if (p >= 0 && p < SPREADS.length) cur = p;
  }
  renderStage(false);
  window.addEventListener('load', () => prefetchNext((cur + 1) % SPREADS.length), { once: true });
})();
