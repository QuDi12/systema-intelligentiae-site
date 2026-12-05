(function () {
  'use strict';
  const X = window.SIX;
  X.chrome('stories');
  const $ = id => document.getElementById(id);
  const esc = X.esc;

  /* ---------- Ten deep-time stories: collector deck + cross-story milestone archive ---------- */
  const TRACKS = [
    {
      id: 'dna-story', key: 'dna', short: 'DNA & genomes', color: 'var(--c-store)', ledgers: ['genomes'], inv: 'dna',
      plateEp: 'EP01b', stats: ['4.2 Ga → 2026', '3.6×10³⁷ bits', '1 in 50B best fidelity'],
      title: 'How heredity grew: from RNA copiers to 3.6×10³⁷ bits of DNA',
      lead: 'Life’s memory started as a short RNA strand that copied itself. Today every living cell together holds about 3.6×10³⁷ bits of DNA.',
      body: [
        'About 4 billion years ago, the first heredity may have been short RNA strands that copied themselves. A copier like that has a hard limit: it must make fewer than about one mistake per copy, or its message melts into noise. In the lab, the best RNA copiers today manage strands of about 200 letters.',
        'By 4.2 billion years ago, the common ancestor of all life had solved the problem with DNA, proofreading proteins and a code every cell still uses. Its genome held about 2.5 million letters and 2,600 genes, the size of a modern bacterium. Microbes did not only pass genes to their offspring: they swapped them sideways, so a useful gene could spread across the living world.',
        'The next big step was the complex cell, about 1.65 to 2 billion years ago. It wound its DNA on protein spools, captured a bacterium that became the mitochondrion, and moved most of that bacterium’s genes into its own nucleus. Genomes could now grow a hundredfold.',
        'Early vertebrates copied their whole genome twice, and the spare copies took on new jobs. After that, genome size stopped tracking complexity: a lungfish has 14 times our DNA, a small fern 50 times, and a roundworm of 1,000 cells has nearly as many genes as we do.',
        'Accuracy follows population size: E. coli makes about one error per 5 billion letters, Paramecium one per 50 billion, and each human child carries about 70 new changes. Since 1977 people have learned to read DNA, write it (2010), edit it (2012) and run universal Wolfram cellular automata on synthetic DNA tiles.'
      ],
      links: [['Why DNA is really a computer', 'dna.html'], ['Walk DNA in the Tree', 'tree.html#path=dna'], ['Genome figure in the Data Lab', 'data.html#genomes']]
    },
    {
      id: 'eyes-story', key: 'eyes', short: 'Eyes & vision (10D)', color: 'var(--c-io)', ledgers: ['eyes10d'], inv: 'pinhole-lens-eyes',
      plateEp: 'EP08b', stats: ['2.7 Ga → 2026', '140 cpd eagle peak', '16 colors · 300 Hz'],
      title: 'From bacterial microlenses to 140-cpd eagles, 100:1 retinas & JWST',
      lead: 'A flat patch of light-sensitive skin can evolve into a focused camera eye in fewer than 364,000 generations—and vision sparked the Cambrian arms race.',
      body: [
        'Nearly three billion years ago, spherical cyanobacteria already used their own three-micrometer bodies as tiny lenses to steer toward light, and green algae backed channelrhodopsin pores with orange pigment mirrors to beat their flagella within milliseconds.',
        'Before the Cambrian explosion, animals split vitamin-A opsins into two sister families—rhabdomeric opsins in insect eyes and ciliary opsins in vertebrate rods and cones—all switched on by the same Pax6 master gene. Living animals still preserve every optical step: flatworm cups, Nautilus pinholes that reveal the sharpness-versus-brightness trap, 200-mirror scallop eyes, crystal-calcite trilobite doublets, and brainless box jellyfish carrying 24 eyes.',
        'Compound eyes hit a physical diffraction wall near 2 cycles per degree, so dragonflies maximized 360-degree panorama and 300-Hz speed while mantis shrimp stacked 16 UV-to-red channels and circular polarization. Vertebrates bet on graded-index and corneal camera lenses: lifting eyes out of water 365 million years ago multiplied visible range 100-fold and monitored volume a millionfold.',
        'Nocturnal Mesozoic mammals traded two color cones for 100 million single-photon rods, before Old World primates re-evolved three-color foveas and eagles pushed biological sharpness to 140 cycles per degree. Yet dark current is expensive—blind cavefish saved 15% of juvenile energy by deleting their eyes—while our five-layer retina compresses a gigabit of raw light 114-fold into 30 parallel movies before the optic nerve.'
      ],
      links: [['Open 10-Dimension Eye Explorer', 'eyes.html'], ['Walk eyes in the Tree', 'tree.html#path=eyes'], ['Eye 10D ledger in Data Lab', 'data.html#eyes10d']]
    },
    {
      id: 'nerves-story', key: 'nerves', short: 'Nerves & brains (10D)', color: 'var(--c-cpu)', ledgers: ['nervegenes', 'neural', 'brains10d'], inv: 'neurons',
      plateEp: 'EP23b', stats: ['900 Ma → 2026', '257B elephant · 86B human', '20 W · 39.1 bits/s'],
      title: 'From spare synapse parts to 86-billion-neuron language brains & AI',
      lead: 'No single number captures a brain: elephants lead total neurons, whales lead weight, songbirds lead packing density, and humans lead cortical integration and recursive speech.',
      body: [
        'Single-celled choanoflagellates 900 million years ago already carried calcium channels and synaptic scaffold proteins before a single neuron existed, and sponges still coordinate whole-body sneezes with slow chemical waves.',
        'True spiking nerve nets appear around 560 million years ago, followed by 302-neuron worm head rings, Cambrian arthropod visual brains, and jawed-fish myelin sheaths that boosted conduction speed past 100 metres a second at 1% of the energy cost.',
        'Across 500 million years, lineages solved brain scaling in wildly different ways: octopuses put three-fifths of their 500 million neurons inside eight semi-autonomous arms; ravens packed 1.2 billion forebrain neurons into 14.5 grams at one-third the mammal energy cost; sperm whales grew 7.8-kilogram brains; and African elephants placed 251 billion of their 257 billion neurons in the cerebellum to steer a 40,000-muscle trunk.',
        'Primates prevented neurons from ballooning as brains grew, and cooking let hominins triple brain size in 3.2 million years: a modern human brain spends 20 watts (and over half of a five-year-old’s glucose!) to wire 16.3 billion cortical and 69 billion cerebellar neurons, linking minds via recursive speech at ~39.1 bits per second.'
      ],
      links: [['Open 10-Dimension Brain Explorer', 'brains.html'], ['Walk brains in the Tree', 'tree.html#path=neural'], ['Brain 10D ledger in Data Lab', 'data.html#brains10d']]
    },
    {
      id: 'sex-story', key: 'sex', short: 'Sex', color: 'var(--c-make)', ledgers: ['sex'], inv: 'sex',
      plateEp: 'EP05a', stats: ['1.85 Ga → 2026', '16 evolutionary steps', 'Two-parent shuffling'],
      title: 'When sex began, and how it grew into flowers, songs and grandmothers',
      lead: 'Sex began as a way to repair broken DNA. Over a billion years it built bodies, flowers, courtship songs and long human childhoods.',
      body: [
        'Long before two-parent sex, bacteria and archaea repaired broken DNA against a neighbour’s copy and passed genes across cell-to-cell bridges. By about 1.85 billion years ago, the ancestor of all complex cells had turned those repair tools into meiosis: pairing two chromosome sets, swapping matching stretches, and dealing one clean half into each sex cell.',
        'By 1.05 billion years ago, a many-celled red seaweed, Bangiomorpha, left fossils with clear sexual spores. As bodies grew, sex cells split into two kinds: millions of small searching sperm and a few large, well-fed eggs. Armoured fish 385 million years ago left the oldest evidence of internal mating, and on land seed plants piped sperm through pollen tubes.',
        'Later lineages stacked new tricks on top: sex chromosomes in mammals and birds, flowers that hire insects with colour and nectar, ant and bee queens that store sperm for decades, placentas and milk, songbird courtship, and human grandmothers who help feed grandchildren. Since 1978, IVF has brought medicine into conception itself.'
      ],
      links: [['Walk sex in the Tree', 'tree.html#path=sex'], ['Sex figure in the Data Lab', 'data.html#sex']]
    },
    {
      id: 'motors-story', key: 'motors', short: 'Molecular motors', color: 'var(--c-wire)', ledgers: ['motors'], inv: 'molecular-motors',
      plateEp: 'EP04a', stats: ['2.0 Ga → 2026', '8 nm kinesin step', '4–7 pN · 1 ATP/step'],
      title: 'How cells beat diffusion: protein roads and two-footed walkers',
      lead: 'Big cells were too big for drifting molecules, so they built microtubule highways and walking motors to carry their cargo.',
      body: [
        'Across a bacterium one micrometre wide, random drifting crosses the cell in thousandths of a second, so bacteria never needed walking motors. When complex cells grew a thousand times larger, drifting hit a wall: its time grows with the square of the distance. Drifting a protein down a one-metre human nerve would take about 1,585 years.',
        'Powered by the energy from mitochondria, early complex cells built hollow protein tubes, microtubules, and two-footed motors, kinesin and dynein, that walk along them at a few micrometres a second. The same parts were later reused to pull chromosomes apart, beat algal and respiratory cilia, stir plant cells and keep every synapse in a brain supplied.'
      ],
      links: [['Walk motors in the Tree', 'tree.html#path=motors'], ['Motors in the Data Lab', 'data.html#motors']]
    },
    {
      id: 'plants-story', key: 'plants', short: 'Plants, trees & fungi (10D)', color: 'var(--s-chem)', ledgers: ['plants', 'trees10d'], inv: 'vascular-cambium',
      plateEp: 'EP11b', stats: ['380 Gt C @ 0 W wood', '3.04T trees · 20-s flytrap', '10,000-yr ring archive'],
      title: 'Zero-watt giants: how plants and trees sense, pump water and keep 10,000-year records without brains',
      lead: 'Plants hold four-fifths of Earth’s living carbon—including 380 billion tonnes of zero-watt wood—while sensing, counting and recording millennia without a single neuron.',
      body: [
        'Plants hold about 450 billion tonnes of carbon—more than four-fifths of all living biomass—and roughly 380 billion tonnes of it sits in dead woody trunks and roots that require zero ongoing ATP maintenance while solar evaporation lifts water 115 meters up redwoods for free.',
        'Without nerves, green life runs distributed electrical and chemical circuits across billions of leaf pores and millions of root tips: a Venus flytrap counts two touches in 20 seconds, caterpillar bites trigger glutamate-calcium waves within two minutes, oaks synchronize continental acorn masting on a two-summer weather cue, and bullhorn acacias hire 50,000 stinging ants as fast 25-second bodyguards.',
        'Trees also write Earth’s longest living memories: bristlecone pines add annual rings for nearly 5,000 years (extending past 10,000 years in cross-dated wood), Pando’s single aspen clone links 47,000 trunks by root, and 407-million-year-old fungal markets trade soil phosphorus for sugar—without needing mythical “mother-tree” conversations.'
      ],
      links: [['Open 10-Dimension Forest & Tree Explorer', 'forests.html'], ['Walk plants & trees in the Tree', 'tree.html#path=plants'], ['Tree 10D ledger in Data Lab', 'data.html#trees10d']]
    },
    {
      id: 'immunity-story', key: 'immunity', short: 'Immunity', color: 'var(--c-prog)', ledgers: ['immunity'], inv: 'adaptive-immunity',
      plateEp: 'EP11a', stats: ['3.5 Ga → 2026', '10¹¹ V(D)J receptors', 'Decade T/B memory'],
      title: 'From bacterial CRISPR mugshots to antibodies and mRNA vaccines',
      lead: 'Life’s second memory: cells keep records of the enemies they have met, and pass them on.',
      body: [
        'Every cell is hunted by viruses that change far faster than their hosts. Bacteria and archaea invented two defences: chemical tags that mark their own DNA so unmarked invader DNA can be cut, and CRISPR, which stores short snippets of past viruses and passes that memory to daughter cells.',
        'Animals added roving cells that eat invaders and sensors that recognise common germ patterns. Around 500 to 425 million years ago, vertebrates twice invented a way to shuffle gene pieces into billions of different receptors: jawed fish with V(D)J antibodies, lampreys with a separate leucine-rich system. Memory cells last for decades.',
        'People learned to steer this second memory on purpose: Jenner’s cowpox vaccine in 1796, smallpox eradicated by 1980, monoclonal antibodies from 1975, CAR-T cells in 2017 and programmable mRNA vaccines in 2020.'
      ],
      links: [['Walk immunity in the Tree', 'tree.html#path=immunity'], ['Immunity in the Data Lab', 'data.html#immunity']]
    },
    {
      id: 'networks-story', key: 'networks', short: 'Collective networks', color: 'var(--c-net)', ledgers: ['networks'], inv: 'planetary-net',
      plateEp: 'EP17b', stats: ['10¹⁰ biofilm cells', '10⁶-ant colonies', '8.1B people + web'],
      title: 'How separate bodies wire up into biofilms, colonies, pods and civilizations',
      lead: 'Again and again, evolution connected separate individuals into a larger coordinator—by chemical quorum, pheromone trail, whale song, coin, print and fiber.',
      body: [
        'Three billion years ago, microbial mats already voted with diffusing quorum molecules so billions of bacteria switched state together. Clonal corals and bryozoans shared food and electrical warnings across whole reefs, while fish schools and starling flocks passed turns faster than any single predator could strike.',
        'In the Cretaceous, ants, bees and termites crossed into full superorganisms: a million sterile workers acting as a distributed sensory-motor body around one long-lived queen. Warm-blooded whales, elephants and apes built smaller societies glued instead by individual recognition, grandmother memory and learned dialects.',
        'Humans broke the ape group-size ceiling (~150) by externalizing trust into shared grammar, clay ledgers, alphabets, coins, printing presses, scientific journals and today’s 8.1-billion-person planetary internet.'
      ],
      links: [['Walk networks in the Tree', 'tree.html#path=networks'], ['Networks in the Data Lab', 'data.html#networks']]
    },
    {
      id: 'making-story', key: 'making', short: 'Replication & making', color: 'var(--c-backup)', ledgers: ['making'], inv: 'euv-fabs-synbio',
      plateEp: 'EP28a', stats: ['20-min bacterial copy', '300× print drop', '13.5-nm EUV fabs'],
      title: 'How life and technology make copies: from ribozymes to EUV chip fabs',
      lead: 'A single bacterium builds a full copy of itself in water in twenty minutes—a closed self-manufacturing loop no silicon factory has yet matched.',
      body: [
        'Four billion years ago, mineral-bound RNA chains catalyzed rough copies before full cells pinched apart by binary fission. Complex cells synchronized mitosis on protein spindles, and multicellular animals invented a counterintuitive reset: squeezing back through a single fertilized egg every generation so somatic wear resets and modular Hox body plans stamp out fresh organs.',
        'Humans externalized manufacturing outside DNA: repeatable stone-core knapping 3.3 million years ago, selective crop and herd breeding, Gutenberg’s hand mold casting interchangeable metal letters, precision steam lathes cutting parts that build more machines, and ultraviolet photolithography printing 100 billion transistors at once while synthetic biologists boot cells from computer-written genomes.'
      ],
      links: [['Walk making in the Tree', 'tree.html#path=making'], ['Making ledger in Data Lab', 'data.html#making']]
    },
    {
      id: 'space-story', key: 'space', short: 'Computing beyond Earth', color: 'var(--s-silicon)', ledgers: ['offworld'], inv: 'offworld-fleet',
      plateEp: 'EP32b', stats: ['~17,500 spacecraft', '25.9B km Voyager 1', '1 light-day reach'],
      title: 'When Earth’s memory and computers left the planet',
      lead: 'Since 1957, Earth’s biosphere has pushed sensors, radiation-hardened computers and billion-year gold records out past the edge of interstellar space.',
      body: [
        'In 1969, Apollo’s 72-kilobyte Rope-memory computer guided astronauts onto the Moon 384,400 kilometres away, shedding radar overloads mid-descent. Eight years later, the twin Voyager probes carried radiation-hardened computers and gold-plated copper phonograph records—built to outlast terrestrial continents—beyond the heliopause.',
        'Because radio waves take four to twenty-four minutes one way to reach Mars, rovers like Perseverance must see hazards and pick laser-spectrometer rock targets autonomously on radiation-hardened chips, while 6.5-meter cryogenic mirrors at L2 count ancient infrared photons and ~17,500 active satellites link continents by laser. In November 2026, Voyager 1 sits ~25.9 billion kilometres away—one full light-day from home.'
      ],
      links: [['Walk space in the Tree', 'tree.html#path=space'], ['Off-world ledger in Data Lab', 'data.html#offworld']]
    },
    {
      id: 'memory-story', key: 'memory', short: 'Short- vs. long-term memory', color: 'var(--c-ram)', ledgers: ['memory'], inv: 'hippocampal-maps',
      plateEp: 'EP15b', stats: ['4 s → 70+ yr span', 'CREB & Synaptic Tag', '~4-chunk human RAM'],
      title: 'How short-term buffers and long-term memories evolved',
      lead: 'Life solved the speed-versus-permanence dilemma by splitting memory in two: fast local chemical tweaks for seconds, and nuclear genes, replays and engrams for decades.',
      body: [
        'Three billion years ago, swimming bacteria already carried a four-second working memory built from slow receptor methylation—enough to steer up a food gradient, then vanish. Long-term memory sat separately in DNA and bacterial CRISPR viral spacers.',
        'Animals fused short- and long-term memory inside the same neurons. As Eric Kandel showed in sea slugs, a single event tweaks existing synapse proteins via cAMP and PKA for minutes (short-term), while spaced repetition flips nuclear CREB on to synthesize new proteins and grow permanent synaptic branches (long-term).',
        'Vertebrates added Synaptic Tagging and Capture so weak events near a surprising moment can grab fresh memory proteins, while octopuses (vertical lobe) and mammals (hippocampus + six-layer neocortex) independently separated fast episodic scratchpads from slow general libraries so new facts do not erase old ones.',
        'Primates expanded prefrontal working memory to ~4 active chunks, humans stitched episodes into lifelong stories—and computers and large language models rebuilt the exact same hierarchy in SRAM, DRAM, KV-caches and long-term storage.'
      ],
      links: [['Open Sleep & Memory Explorer', 'sleep-memory.html'], ['Walk STM & LTM in the Tree', 'tree.html#path=stm-ltm'], ['Memory ledger in Data Lab', 'data.html#memory']]
    },
    {
      id: 'sleep-story', key: 'sleep', short: 'Sleep & memory sorting', color: 'var(--c-cpu)', ledgers: ['sleep'], inv: 'simulating',
      plateEp: 'EP19b', stats: ['600 Ma jellyfish sleep', '18% synaptic pruning', 'Human ~22% REM peak'],
      title: 'How sleep evolved from cellular repair into a memory-sorting engine',
      lead: 'Brainless jellyfish already slept 600 million years ago—long before evolution hijacked nightly quiescence to replay, prune, triage and protect long-term memories.',
      body: [
        'Sleep began before brains. Upside-down jellyfish and Hydra slow down at night, take longer to wake and sleep extra after deprivation, while transparent zebrafish show that waking spikes crack neuronal DNA and sleep speeds chromosome motion to stitch breaks back together.',
        'Once animals built large plastic brains, nightly offline time became a sorting machine. In fruit flies, sleep blocks active dopamine-driven forgetting and trims swollen synapses back down; in octopuses, lizards, birds and mammals, two-stage sleep alternates slow-wave oscillations with wake-like active or REM bursts.',
        'During mammalian slow-wave sleep, cortical slow waves, thalamic spindles and 200-Hz hippocampal sharp-wave ripples replay tagged daytime events at high speed into the cortex while glymphatic channels widen 60% to wash out waste. Dolphins and soaring frigatebirds split sleep one hemisphere at a time rather than giving it up, humans compressed NREM to pack ~22% REM into ~7 hours—and artificial neural networks rediscovered offline sleep replay to stop catastrophic forgetting.'
      ],
      links: [['Open Sleep & Memory Explorer', 'sleep-memory.html'], ['Walk sleep in the Tree', 'tree.html#path=sleep'], ['Sleep ledger in Data Lab', 'data.html#sleep']]
    },
    {
      id: 'language-story', key: 'language', short: 'Language & signals (10D)', color: 'var(--c-net)', ledgers: ['language10d'], inv: 'speaking',
      plateEp: 'EP23a', stats: ['2.9 Ga → 2026', '39.3 bits/s human', '200 ms turn clock'],
      title: 'From bacterial quorum votes and bee dances to ~39 bits/s human grammar',
      lead: 'Every spoken, signed and touch-based human language converges near 35–39 bits per second—more than triple any animal repertoire—atop a conserved 200-millisecond turn-taking clock.',
      body: [
        'Nearly three billion years ago, microbes began voting with diffusing quorum molecules, and brainless slime molds left repellent floor trails so they never re-searched barren ground. Once nerves and muscles evolved, animals radiated across every physical carrier: leafcutter pheromone highways, honeybee figure-eight vector dances in pitch darkness, cuttlefish skin pixels, treehopper plant vibrations, and 15-micrometer fish electric organ discharges.',
        'Across eight independent bird and mammal lineages, direct forebrain-to-vocal-organ loops unlocked vocal imitation: nightingales chain hundreds of song phrases, sperm whales combine four-axis click codas, and African elephants address individuals by arbitrary vocal names. Meanwhile, wild apes paired flexible intentional gestures and mutual gaze with modest vocal repertoires—leaving vocal syntax and rich referential meaning split across separate animal branches.',
        'Hominins fused both halves—cooperative shared attention, a descended low-pitch vocal tract, motor FOX-gene tuning, and an expanded arcuate-Broca-Wernicke loop—jump-starting a 3.82-fold throughput leap above non-human neural scaling. Across 17 spoken languages, fast Japanese (~8 syllables/s × 4.9 bits) and dense Mandarin (~5.2 syllables/s × 7.4 bits) trace a −0.991 iso-information hyperbola at 39.27 ± 0.73 bits/s, matched by Nicaraguan and American Sign Languages (36.8 bits/s) and DeafBlind Protactile touch (32.5 bits/s), before clay writing froze speech 107 billion times longer and fiber lasers scaled bandwidth past a terabit per second.'
      ],
      links: [['Open 10-Dimension Language Explorer', 'language.html'], ['Walk language in the Tree', 'tree.html#path=language'], ['Language 10D ledger in Data Lab', 'data.html#language10d']]
    }
  ];
  const TK = {}; TRACKS.forEach(t => { TK[t.key] = t; });

  const EVID = { fossil: 'Fossil', molecular_clock: 'Gene clock', living_inference: 'Inferred from living species', measured: 'Measured', estimate: 'Estimate' };
  const EV_ABOUT = {
    fossil: 'Dated by fossils in rock of known age',
    molecular_clock: 'Dated by counting gene differences between living species',
    living_inference: 'Dated by which living species share it',
    measured: 'Measured directly',
    estimate: 'No direct date exists, so this is an estimate'
  };

  /* ---------- Build deduplicated milestone cards across all 10 tracks ---------- */
  const ALL = [];
  TRACKS.forEach(tr => {
    const seenTitle = new Set();
    tr.ledgers.forEach(lk => (X.SI[lk] || []).forEach(r => {
      if (!r || !r.pt || X.IDX[r.ep] == null) return;
      const dedup = r.ep + '|' + r.pt;
      if (seenTitle.has(dedup)) return;
      seenTitle.add(dedup);
      ALL.push(Object.assign({ tr: tr, i: X.IDX[r.ep] }, r));
    }));
  });
  ALL.sort((a, b) => b.t - a.t || a.i - b.i);
  ALL.forEach((r, k) => { r.uid = r.tr.key + '-' + k; });
  if ($('allCount')) $('allCount').textContent = String(ALL.length);

  const papersOf = r => String(r.src || '').split(/;\s*/).map(s => s.trim()).filter(Boolean);
  const when = t => t >= 1 ? X.fmtShort(t) + ' ago' : X.fmtShort(t);
  const rangeText = r => (r.lo != null && r.hi != null && r.lo !== '' && r.hi !== '' && (Number(r.lo) !== Number(r.t) || Number(r.hi) !== Number(r.t)))
    ? 'between ' + X.fmtShort(Number(r.hi)) + ' and ' + X.fmtShort(Number(r.lo)) : '';

  /* ---------- Collector's Deck (#storyDeck + #storyModal) ---------- */
  const KID_STORY = {
    dna: {
      short: 'DNA recipe books',
      title: 'How four little code letters build every living thing!',
      lead: 'Every cell holds a twisted ladder called DNA written in just four letters: A, C, G, and T.',
      stats: ['4 code letters', 'Fern = 50× our DNA', 'Shared by all life'],
      body: [
        'Four billion years ago, life invented a sturdy twisted zipper called DNA with tiny helpers that check for mistakes.',
        'Funny surprise: a bigger DNA book does NOT mean a bigger brain! A tiny green fern plant has 50 times more DNA letters than you do.',
        'Today scientists can read DNA letters and even fix tiny code mistakes!'
      ]
    },
    eyes: {
      short: 'Wild eyes',
      title: 'Slow-motion dragonflies, 24-eyed jellyfish, and eagle zoom!',
      lead: 'How tiny sun-spots turned into sharp eyes that see worlds we cannot see!',
      stats: ['Dragonfly: slow-mo', 'Shrimp: 16 colors', 'Jellyfish: 24 eyes'],
      body: [
        'Long before eyeballs, tiny pond cells used little orange spots to swim toward sunlight!',
        'Later, sea hunters grew big eyes with thousands of tiny lenses. Today dragonflies see in slow motion, mantis shrimp see extra colors, and eagles spot tiny bugs from high up!'
      ]
    },
    nerves: {
      short: 'Animal brains',
      title: 'Smart octopus arms, tiny bird brains, and your lightbulb mind!',
      lead: 'Animals build brains in many cool ways—and yours runs on tiny power!',
      stats: ['Octopus arm-brains', '86B brain cells', 'Uses 1 lightbulb!'],
      body: [
        'Nerves are fast message wires inside animals that zip signals across a body in a blink!',
        'An octopus keeps most of its brain cells inside its eight wiggly arms, and tiny birds remember hundreds of hidden seeds.',
        'Your brain holds 86 billion cells, yet uses no more power than one dim fridge lightbulb!'
      ]
    },
    sex: {
      short: 'Flowers & families',
      title: 'Why flowers are bright, bees visit blooms, and families care!',
      lead: 'Mixing family recipes gave us colorful flowers, bird songs, and caring grandparents.',
      stats: ['Fresh combos!', 'Bee helpers', 'Caring families'],
      body: [
        'When one germ splits in two, both twins are identical. Mixing DNA from two parents gives every baby a brand-new mix!',
        'Plants grew bright, sweet flowers so bees carry pollen from bloom to bloom, and birds, whales, and human families teamed up to raise their young.'
      ]
    },
    motors: {
      short: 'Tiny cell walkers',
      title: 'Meet the two-footed helpers walking inside your cells!',
      lead: 'Tiny two-legged helpers walk along tube roads inside your cells carrying snacks and parts!',
      stats: ['Two tiny feet!', '125 steps/sec', 'Tiny cell roads'],
      body: [
        'When cells grew bigger, waiting for food to float across the cell took way too long.',
        'So cells built tiny hollow roads and little two-footed helpers that walk step-over-step like mail carriers!'
      ]
    },
    plants: {
      short: 'Smart plants & trees',
      title: 'Flytraps that count to two and 100-meter trees with 5,000 rings!',
      lead: 'Green plants and giant trees have zero brain cells, yet they count touches, lift water with sunbeams, and keep 10,000-year wood diaries!',
      stats: ['Counts to 2!', '115 m sun-pump', '5,000-yr tree rings'],
      body: [
        'Touch a Venus flytrap hair once and it waits—so a raindrop never tricks it. Touch it TWICE in 20 seconds and SNAP, it closes!',
        'Giant redwood trees pull water higher than the Statue of Liberty using sunbeams and zero heart pumps, while bristlecone pines write down every summer in wood rings for nearly 5,000 years!'
      ]
    },
    immunity: {
      short: 'Germ bodyguards',
      title: 'How your body remembers sneaky germs for years!',
      lead: 'Helper cells inside your body keep "Wanted!" posters of past germs to keep you safe.',
      stats: ['Germ memory!', 'Custom shields', 'Safe practice'],
      body: [
        'Even tiny bacteria save little snip-clues of viruses that bothered them before!',
        'Inside your body, guard cells make millions of custom shields—and vaccines let your guards practice safely ahead of time.'
      ]
    },
    networks: {
      short: 'Big teams',
      title: 'Fish schools, million-ant homes, and 8 billion people!',
      lead: 'See what happens when thousands or millions of living things work together as one team.',
      stats: ['Million-ant homes', 'Whale songs', '8B people'],
      body: [
        'Fish schools and bird flocks turn together faster than a shark or hawk can catch them!',
        'Ants and bees build giant underground homes using smell trails, and people use words, books, and the internet to share ideas worldwide.'
      ]
    },
    making: {
      short: 'Making copies',
      title: 'Twin germs in 20 minutes, printed books, and chip factories!',
      lead: 'One tiny germ copies itself in warm water in 20 minutes—something no laptop can do!',
      stats: ['20-min twins!', 'Fast book presses', 'Clean chip rooms'],
      body: [
        'Every living thing grows from cells that copy themselves! Even a huge whale starts as one tiny speck.',
        'Machines cannot grow babies—people have to stamp books on presses and build computer chips inside super-clean factories.'
      ]
    },
    space: {
      short: 'Space computers',
      title: 'Moon landers, Mars rovers, and a golden space record!',
      lead: 'Tough little computers help astronauts land on the Moon and steer rovers on Mars.',
      stats: ['Moon landing', 'Self-driving Mars', '24-hr radio reach'],
      body: [
        'The computer that guided astronauts onto the Moon had less memory than one phone photo! On Mars, rovers steer around big rocks all by themselves.',
        'Farthest of all is Voyager 1—so far in deep space that a radio message takes 24 hours to reach it!'
      ]
    },
    memory: {
      short: 'Quick & long memory',
      title: 'Quick sticky-notes vs. memories that last your whole life!',
      lead: 'Brains keep a quick scratchpad for right now—and a big library for years and years.',
      stats: ['4-sec germ taste', 'Quick scratchpad', 'Lifelong library'],
      body: [
        'A tiny germ remembers how sweet the water was four seconds ago, then forgets!',
        'Your brain keeps a quick scratchpad for right now AND builds strong new bridges between brain cells when you practice—saving favorite memories for life.'
      ]
    },
    sleep: {
      short: 'Why we sleep',
      title: 'Sleepy jellyfish, half-awake dolphins, and night brain cleanup!',
      lead: 'While you sleep, your brain replays your best memories and washes itself clean!',
      stats: ['Jellyfish nap!', 'Half-awake dolphins', 'Night cleanup'],
      body: [
        'Even brainless jellyfish slow down and nap at night! Dolphins sleep with half their brain at a time so they still swim up to breathe.',
        'When you sleep, your brain replays what you learned today to save it, and washes away tiny waste so you wake up fresh!'
      ]
    },
    language: {
      short: 'Animal & human talk',
      title: 'Dancing bees, whale clicks, elephant names, and your 40-bit voice!',
      lead: 'How animals buzz, flash, dance, and sing—and how kids can invent a brand-new sign language!',
      stats: ['Bee map-dance!', 'Elephant names', 'Sign & spoken = 1 speed!'],
      body: [
        'Honeybees wiggle-dance in the dark to draw a map to sweet flowers, and elephants rumble secret names for their friends!',
        'Whether people speak fast Spanish, tonal Mandarin, or sign with their hands, human minds share ideas at the exact same speed—and baked clay books let voices last 5,000 years!'
      ]
    }
  };
  let curModalKey = '';
  if ($('deckToolbar')) {
    $('deckToolbar').innerHTML =
      '<span class="sub">' + TRACKS.length + ' collector cards · ' + ALL.length + ' dated milestones</span>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<a class="btn sm ghost" href="brains.html">Brains across 10 dimensions →</a>' +
      '<a class="btn sm ghost" href="eyes.html">Eyes across 10 dimensions →</a>' +
      '<a class="btn sm ghost" href="language.html">Language across 10 dimensions →</a>' +
      '<a class="btn sm ghost" href="forests.html">Forests across 10 dimensions →</a>' +
      '<a class="btn sm ghost" href="sleep-memory.html">Sleep &amp; memory evolution →</a>' +
      '<a class="btn sm ghost" href="dna.html">DNA &amp; Wolfram automata →</a></div>';
  }
  function renderDeck() {
    if (!$('storyDeck')) return;
    const kids = X.isKids && X.isKids();
    $('storyDeck').innerHTML = TRACKS.map((t, idx) => {
      const cnt = ALL.filter(r => r.tr === t).length;
      const p = (X.PLATES && X.PLATES[t.plateEp]) || {};
      const ks = KID_STORY[t.key];
      const short = kids && ks ? ks.short : t.short;
      const title = kids && ks ? ks.title : t.title;
      const lead = kids && ks ? ks.lead : t.lead;
      const stats = kids && ks ? ks.stats : (t.stats || []);
      return '<article class="bcard" style="--sc:' + t.color + '">' +
        '<div class="bcard-art">' +
        (p.file ? '<img src="' + esc(p.file) + '" alt="' + esc(p.caption || t.short) + '"' + (idx > 2 ? ' loading="lazy"' : '') + ' width="640" height="360">' : '') +
        '<span class="bcard-badge">Card ' + String(idx + 1).padStart(2, '0') + ' · ' + cnt + ' milestones</span></div>' +
        '<div class="bcard-body">' +
        '<span class="eyebrow" style="color:var(--ink-3)">' + esc(short) + '</span>' +
        '<h3>' + esc(title) + '</h3>' +
        '<p>' + esc(lead) + '</p>' +
        '<div class="bcard-stats">' + stats.map(s => '<span>' + esc(s) + '</span>').join('') + '</div></div>' +
        '<div class="bcard-foot">' +
        '<button type="button" class="btn sm" data-open-story="' + t.key + '">' + (kids ? 'Flip card open' : 'Read card & timeline') + '</button>' +
        '<a class="btn sm ghost" href="' + esc(t.links[0][1]) + '">' + esc(t.links[0][0]) + ' →</a></div></article>';
    }).join('');
  }
  renderDeck();

  const storyModal = $('storyModal');
  if (storyModal) {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, d) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOut = false;
      storyModal.addEventListener('pointerdown', e => { pressedOut = outside(e, storyModal); });
      storyModal.addEventListener('pointerup', e => { if (pressedOut && outside(e, storyModal)) storyModal.close(); });
    }
    storyModal.addEventListener('close', () => { storyModal.returnValue = ''; curModalKey = ''; });
  }

  function openStoryModal(key) {
    const t = TK[key];
    if (!t || !storyModal) return;
    curModalKey = key;
    const kids = X.isKids && X.isKids();
    const ks = KID_STORY[t.key];
    const tRows = ALL.filter(r => r.tr === t);
    const inv = X.INVK[t.inv];
    const av = inv && X.avCardHtml ? X.avCardHtml(inv.watch, inv.listen) : '';
    const links = (t.links || []).filter(l => !kids || l[1].indexOf('data.html') < 0);
    storyModal.innerHTML =
      '<div class="org-modal-inner" style="--sc:' + t.color + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:start;gap:12px">' +
      '<div><span class="eyebrow">' + esc(kids && ks ? ks.short : t.short) + ' · ' + tRows.length + ' dated milestones</span>' +
      '<h1 id="storyModalTitle" style="font-size:1.5rem;margin:4px 0 0">' + esc(kids && ks ? ks.title : t.title) + '</h1></div>' +
      '<form method="dialog"><button value="close" class="btn sm ghost" autofocus aria-label="Close story card">Close ✕</button></form></div>' +
      '<p style="font-size:1.08rem;font-weight:600;margin:0;color:var(--ink)">' + esc(kids && ks ? ks.lead : t.lead) + '</p>' +
      '<div style="display:grid;gap:10px;font-size:' + (kids ? '17.5px' : '15px') + ';line-height:1.58;color:var(--ink-2)">' +
      (kids && ks ? ks.body : t.body).map(p => '<p style="margin:0">' + esc(p) + '</p>').join('') + '</div>' +
      av +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      links.map((l, idx) => '<a class="btn sm' + (idx ? ' ghost' : '') + '" href="' + esc(l[1]) + '">' + esc(l[0]) + ' →</a>').join('') +
      '<button type="button" class="btn sm ghost" data-jump-archive="' + t.key + '">Browse all ' + tRows.length + ' dated cards below ↓</button></div>' +
      '</div>';
    if (!storyModal.open) {
      if (storyModal.showModal) storyModal.showModal();
      else storyModal.setAttribute('open', '');
    }
  }
  document.addEventListener('si:mode', () => {
    renderDeck();
    if (storyModal && storyModal.open && curModalKey) openStoryModal(curModalKey);
  });

  if ($('storyDeck')) {
    $('storyDeck').addEventListener('click', ev => {
      const b = ev.target.closest('[data-open-story]');
      if (b) openStoryModal(b.dataset.openStory);
    });
  }
  if (storyModal) {
    storyModal.addEventListener('click', ev => {
      const jb = ev.target.closest('[data-jump-archive]');
      if (jb) {
        storyModal.close();
        st.track = jb.dataset.jumpArchive;
        st.view = 'time'; st.paper = ''; st.pic = '';
        if ($('allExplorer')) $('allExplorer').open = true;
        draw(); writeHash();
        requestAnimationFrame(() => $('storyIndex').scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    });
  }

  function credit(p) {
    return '<span class="sto-credit">' + esc(p.author || '') + (p.licence ? ' · ' + (p.licence_url ? '<a href="' + esc(p.licence_url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.licence) + '</a>' : esc(p.licence)) : '') +
      (p.credit_url ? ' · <a href="' + esc(p.credit_url) + '" target="_blank" rel="noopener noreferrer">Source ↗</a>' : '') + '</span>';
  }
  function picture(ep, big) {
    const p = X.PLATES && X.PLATES[ep];
    if (!p || !p.file) return '';
    return '<figure class="sto-pic' + (big ? ' big' : '') + '"><img src="' + esc(p.file) + '" alt="' + esc(p.caption || '') + '" loading="lazy" decoding="async">' +
      '<figcaption>' + (big ? '' : '<span class="sto-cap">Picture from this moment: ' + esc(p.caption || '') + '</span>') + credit(p) + '</figcaption></figure>';
  }
  function evidence(r) {
    const ps = papersOf(r);
    const rng = rangeText(r);
    return '<div class="sto-ev"><span class="sub">How we know</span>' +
      (r.ev ? '<p><span class="chip ev-' + esc(r.ev) + '">' + esc(EVID[r.ev] || r.ev) + '</span> ' + esc(EV_ABOUT[r.ev] || '') + (rng ? ', ' + esc(rng) : '') + '.</p>' : '') +
      (r.dn ? '<p class="sto-note">' + esc(r.dn) + '</p>' : '') +
      (ps.length ? '<p class="sto-papers"><b>' + (ps.length > 1 ? 'Papers' : 'Paper') + ':</b> ' + ps.map(p => '<button type="button" class="sto-paper" data-paper="' + esc(p) + '">' + esc(p) + '</button>').join('; ') + '</p>' : '') +
      '</div>';
  }
  function thumb(ep) {
    const p = X.PLATES && X.PLATES[ep];
    return p && p.file ? '<img class="sto-thumb" src="' + esc(p.file) + '" alt="" loading="lazy" decoding="async">' : '';
  }
  function card(r, opts) {
    opts = opts || {};
    const inv = r.inv && X.INVK[r.inv];
    return '<article class="sto-card" id="' + r.uid + '" style="--sc:' + r.tr.color + '">' +
      '<div class="sto-txt"><p class="sto-when">' + (opts.thumb ? thumb(r.ep) : '') + '<span class="sto-tag">' + esc(r.tr.short) + '</span><b>' + esc(when(r.t)) + '</b></p>' +
      '<h3>' + esc(r.pt) + '</h3><p>' + esc(r.px || '') + '</p>' +
      '<p class="sto-sys x-only">' + esc(r.name || '') + (r.sys ? ' · ' + esc(r.sys) : '') + '</p>' +
      evidence(r) +
      '<p class="sto-go">' + (opts.thumb ? '<a href="journey.html#' + esc(r.ep) + '">See this moment on the Journey →</a>' : '') + (inv ? '<a href="tree.html#' + esc(r.inv) + '">' + esc(inv.label || 'This invention') + ' in the Tree →</a>' : '') + '</p>' +
      '</div></article>';
  }
  function momentGroups(list) {
    const groups = [];
    list.forEach(r => { const g = groups.find(x => x.ep === r.ep); if (g) g.rows.push(r); else groups.push({ ep: r.ep, i: r.i, rows: [r] }); });
    return groups;
  }
  function momentBlock(g) {
    const p = X.PLATES[g.ep] || {}, st0 = X.STOP && X.STOP[g.ep];
    return '<section class="sto-pgroup" id="pic-' + esc(g.ep) + '"><div class="sto-pg-pic">' + picture(g.ep, true) + '</div><div class="sto-pg-body">' +
      '<p class="sto-when"><b>' + esc(when(X.E[g.i].t)) + '</b>' + (st0 && st0.who ? '<span>' + esc(st0.who) + '</span>' : '') + '</p>' +
      '<h3>' + esc(p.caption || X.titleOf(g.i)) + '</h3>' +
      '<p class="sto-hint">' + (g.rows.length === 1 ? 'One story' : g.rows.length + ' stories') + ' from this moment · <a href="journey.html#' + esc(g.ep) + '">Open it on the Journey →</a></p>' +
      '<div class="sto-grid">' + g.rows.map(r => card(r)).join('') + '</div></div></section>';
  }

  /* ---------- state: which track, told which way ---------- */
  const st = { track: 'dna', view: 'time', paper: '', pic: '' };
  const VIEWS = [['time', 'In time order'], ['picture', 'By picture'], ['paper', 'By paper']];

  $('storyIndex').innerHTML =
    '<div class="sto-tracks" role="group" aria-label="Pick a story">' +
    TRACKS.map(t => '<button type="button" class="sto-track" data-track="' + t.key + '" style="--sc:' + t.color + '"><b>' + esc(t.short) + '</b><span>' + ALL.filter(r => r.tr === t).length + ' milestones</span></button>').join('') +
    '<button type="button" class="sto-track" data-track="all" style="--sc:var(--ink-3)"><b>All ten</b><span>' + ALL.length + ' milestones</span></button></div>' +
    '<div class="sto-views"><span class="sub" id="tellH">Tell it</span><div class="seg" role="group" aria-labelledby="tellH">' +
    VIEWS.map(v => '<button type="button" data-view="' + v[0] + '">' + v[1] + '</button>').join('') + '</div></div>';

  function rows() { return st.track === 'all' ? ALL : ALL.filter(r => r.tr.key === st.track); }

  function narrative() {
    if (st.track === 'all') return '<header class="sto-head"><h2>Ten stories, ' + ALL.length + ' dated milestones</h2><p class="sto-lead">Every card is one step in one of the ten stories, shown with a picture from its moment and the evidence behind its date.</p></header>';
    const t = TK[st.track];
    const inv = X.INVK[t.inv];
    const av = inv && X.avCardHtml ? X.avCardHtml(inv.watch, inv.listen) : '';
    return '<header class="sto-head" id="' + t.id + '" style="--sc:' + t.color + '"><span class="eyebrow">' + esc(t.short) + ' · ' + rows().length + ' dated milestones</span>' +
      '<h2>' + esc(t.title) + '</h2><p class="sto-lead">' + esc(t.lead) + '</p>' +
      '<details class="sto-read"' + (st.view === 'time' ? ' open' : '') + '><summary>Read the whole story</summary><div class="story-body">' + t.body.map(p => '<p>' + esc(p) + '</p>').join('') + av + '</div></details>' +
      '<div class="story-links">' + t.links.map(l => '<a class="btn sm ghost" href="' + l[1] + '">' + esc(l[0]) + ' →</a>').join('') + '</div></header>';
  }

  function strip(list) {
    const lanes = {};
    const dots = list.map(r => { const l = lanes[r.i] = (lanes[r.i] || 0) + 1; return { r: r, lane: l - 1 }; });
    const maxLane = Math.max(1, ...Object.values(lanes));
    const x = i => ((i + 0.5) / X.N * 100).toFixed(2) + '%';
    return '<div class="sto-strip" style="--lanes:' + Math.min(maxLane, 6) + '" aria-label="Timeline of these milestones">' +
      '<div class="sto-acts">' + X.ACTS.map(a => '<span style="left:' + (a.i0 / X.N * 100).toFixed(2) + '%;width:' + ((a.i1 - a.i0 + 1) / X.N * 100).toFixed(2) + '%;--ac:' + a.color + '" title="' + esc(a.name) + '">' + toRoman(a.k) + '</span>').join('') + '</div>' +
      '<div class="sto-dots">' + dots.map(d => '<a class="sto-dot" href="#' + d.r.uid + '" style="left:' + x(d.r.i) + ';bottom:' + (Math.min(d.lane, 5) * 12 + 4) + 'px;--sc:' + d.r.tr.color + '" title="' + esc(when(d.r.t) + ': ' + d.r.pt) + '"><span class="sr-only">' + esc(when(d.r.t) + ': ' + d.r.pt) + '</span></a>').join('') + '</div>' +
      '<div class="sto-ends"><span>' + X.fmtShort(X.E[0].t) + ' ago</span><span>Today</span></div></div>';
  }
  function toRoman(n) { return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][n] || String(n); }

  function byTime(list) {
    let out = '', act = null;
    momentGroups(list).forEach(g => {
      const a = X.actOf(g.i);
      if (a !== act) { act = a; out += '<h3 class="sto-act" style="--ac:' + a.color + '">Act ' + toRoman(a.k) + ' · ' + esc(a.name) + '</h3>'; }
      out += momentBlock(g);
    });
    return out;
  }
  function byPicture(list) {
    const groups = momentGroups(list);
    if (st.pic) {
      const g = groups.find(x => x.ep === st.pic);
      if (g) return '<p class="sto-hint"><button type="button" class="btn sm ghost" data-allpics="1">← All ' + groups.length + ' pictures</button></p>' + momentBlock(g);
    }
    return '<p class="sto-hint">' + groups.length + ' pictures. Each is the star of one moment on the Journey; pick one to read the stories it tells.</p>' +
      '<div class="sto-gallery">' + groups.map(g => {
        const p = X.PLATES[g.ep] || {};
        return '<button type="button" class="sto-tile" data-pic="' + esc(g.ep) + '">' + (p.file ? '<img src="' + esc(p.file) + '" alt="" loading="lazy" decoding="async">' : '') +
          '<span class="sto-tile-t"><b>' + esc(when(X.E[g.i].t)) + '</b> · ' + (g.rows.length === 1 ? '1 story' : g.rows.length + ' stories') + '</span>' +
          '<span class="sto-tile-c">' + esc(p.caption || X.titleOf(g.i)) + '</span></button>';
      }).join('') + '</div>';
  }
  function byPaper(list) {
    const map = new Map();
    list.forEach(r => papersOf(r).forEach(p => { if (!map.has(p)) map.set(p, []); map.get(p).push(r); }));
    let groups = [...map.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
    if (st.paper) groups = groups.filter(g => g[0] === st.paper);
    return '<p class="sto-hint">' + (st.paper ? 'One paper and the stories it supports. <button type="button" class="btn sm ghost" data-allpapers="1">← All ' + map.size + ' papers</button>'
      : map.size + ' papers and books, most-used first. One paper can tell several stories, and a story often rests on more than one paper.') + '</p>' +
      groups.map(g => '<section class="sto-paper-group"><h3><span class="sto-pnum" title="Stories that cite it">' + g[1].length + '</span>' + esc(g[0]) + '</h3><div class="sto-grid">' + g[1].map(r => card(r, { thumb: true })).join('') + '</div></section>').join('');
  }

  function draw() {
    const list = rows();
    document.querySelectorAll('.sto-track').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.track === st.track)));
    document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === st.view)));
    $('storiesList').innerHTML = narrative() + strip(list) +
      (st.view === 'picture' ? byPicture(list) : st.view === 'paper' ? byPaper(list) : byTime(list));
  }
  function writeHash() {
    const t = st.track === 'all' ? 'all' : TK[st.track].id;
    const h = '#' + t + (st.view !== 'time' ? '&view=' + st.view : '') + (st.view === 'picture' && st.pic ? '&pic=' + st.pic : '');
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  function readHash() {
    const h = decodeURIComponent((location.hash || '').slice(1));
    if (!h || h === 'books' || h === 'crossroads') return false;
    const parts = h.split('&');
    const t = TRACKS.find(x => x.id === parts[0] || x.key === parts[0]);
    if (t) st.track = t.key; else if (parts[0] === 'all') st.track = 'all'; else return false;
    const v = parts.find(p => p.startsWith('view='));
    st.view = v && VIEWS.some(x => x[0] === v.slice(5)) ? v.slice(5) : 'time';
    const pc = parts.find(p => p.startsWith('pic='));
    st.pic = pc && X.IDX[pc.slice(4)] != null ? pc.slice(4) : '';
    st.paper = '';
    return true;
  }

  $('storyIndex').addEventListener('click', ev => {
    const tb = ev.target.closest('[data-track]'), vb = ev.target.closest('[data-view]');
    if (tb) { st.track = tb.dataset.track; st.paper = ''; st.pic = ''; }
    else if (vb) { st.view = vb.dataset.view; st.paper = ''; st.pic = ''; }
    else return;
    draw(); writeHash();
  });
  const toTop = () => { const h = document.querySelector('.sto-strip'); if (h) h.scrollIntoView({ block: 'start' }); };
  $('storiesList').addEventListener('click', ev => {
    const pb = ev.target.closest('.sto-paper'), tile = ev.target.closest('[data-pic]'), dot = ev.target.closest('.sto-dot');
    if (pb) { st.view = 'paper'; st.paper = pb.dataset.paper; draw(); writeHash(); toTop(); }
    else if (tile) { st.pic = tile.dataset.pic; draw(); writeHash(); toTop(); }
    else if (ev.target.closest('[data-allpics]')) { st.pic = ''; draw(); writeHash(); toTop(); }
    else if (ev.target.closest('[data-allpapers]')) { st.paper = ''; draw(); writeHash(); toTop(); }
    else if (dot) {
      ev.preventDefault();
      const id = dot.getAttribute('href').slice(1);
      if (!document.getElementById(id) || st.view !== 'time') { st.view = 'time'; st.paper = ''; st.pic = ''; draw(); writeHash(); }
      const c = document.getElementById(id);
      if (c) { document.querySelectorAll('.sto-card.hit').forEach(x => x.classList.remove('hit')); c.classList.add('hit'); c.scrollIntoView({ block: 'center' }); }
    }
  });

  const fromHash = readHash();
  draw();
  if (fromHash) {
    if ($('allExplorer')) $('allExplorer').open = true;
    requestAnimationFrame(() => $('storyIndex').scrollIntoView({ block: 'start' }));
  }
  addEventListener('hashchange', () => {
    if (readHash()) {
      if ($('allExplorer')) $('allExplorer').open = true;
      draw();
    }
  });

  /* ---------- three books ---------- */
  $('booksGrid').innerHTML =
    '<article class="book-card" style="--bc:var(--c-power)"><span class="sub">Physics and heredity · 1944</span><h3>Erwin Schrödinger · <cite>What Is Life?</cite></h3><p>Living things stay ordered by constantly drawing in usable energy. Nine years before the double helix, Schrödinger predicted that genes must be a code written in an irregular crystal.</p><p class="book-go"><a href="journey.html#EP01a">Visit the first vents →</a> · <a href="dna.html">DNA as computer →</a></p></article>' +
    '<article class="book-card" style="--bc:var(--c-prog)"><span class="sub">Brain evolution · 2023</span><h3>Max Bennett · <cite>A Brief History of Intelligence</cite></h3><p>Five breakthroughs, each built on the last: steering, learning from reward, imagining, reading other minds, and speaking. He argues language models got the fifth before the first four.</p><p class="book-go"><a href="brains.html">Brains in 10 dimensions →</a> · <a href="tree.html#path=bennett">Five steps in the Tree →</a></p></article>' +
    '<article class="book-card" style="--bc:var(--c-net)"><span class="sub">Life as computation · 2025</span><h3>Blaise Agüera y Arcas · <cite>What Is Intelligence?</cite></h3><p>Life and mind are both prediction. Random programs can start copying themselves, big steps in evolution come from mergers such as the mitochondrion, and prediction machines can be truly intelligent.</p><p class="book-go"><a href="tree.html#path=symbio">Mergers in the Tree →</a></p></article>';
  if (X.PERSP && X.PERSP.length) $('booksPersp').innerHTML = X.PERSP.map(p => X.perspCard(p, false)).join('');
  if (/^#(books|crossroads)$/.test(location.hash)) {
    if (location.hash === '#crossroads') $('crossroads').open = true;
    requestAnimationFrame(() => document.querySelector(location.hash).scrollIntoView({ block: 'start' }));
  }
})();
