/* True Science Stories & 6 Themed Adventure Trails for Kids Journey (ages 5–10)
   Every single one of the 68 stops (EP01a..EP32b) gets:
   - a friendly star name (`who`) and plain one-line `hook`
   - a vivid, short, true mini-story (`title` + 2–3 simple `story` paragraphs)
   - an interactive "Guess what?" mystery question (`q`) and real-science answer (`a`) */
(function () {
  'use strict';

  const TRAILS = [
    {
      id: 'monsters',
      title: 'Sea Monsters, Dinosaurs & Survivors',
      blurb: 'Meet giant sea hunters, hawk-sized bugs, T. rex, and the little burrowers that survived!',
      photo: 'assets/plates/EP17b.jpg',
      color: 'var(--crisis)',
      stops: ['EP08b', 'EP10b', 'EP12a', 'EP13a', 'EP14a', 'EP17b', 'EP18a', 'EP19c']
    },
    {
      id: 'senses',
      title: 'Wild Eyes, Ears & Super-Senses',
      blurb: 'How living things learned to spot light, feel ripples, hear whispers, and see with sound!',
      photo: 'assets/plates/EP08b.jpg',
      color: 'var(--c-io)',
      stops: ['EP04b', 'EP08b', 'EP10b', 'EP12b', 'EP16b', 'EP17m', 'EP19b', 'EP31m']
    },
    {
      id: 'brains',
      title: 'From Tiny Germs to Dreaming Brains',
      blurb: 'Follow a 4-second taste memory all the way to octopuses, birds, whales, and you!',
      photo: 'assets/plates/EP15b.jpg',
      color: 'var(--c-cpu)',
      stops: ['EP02a', 'EP07b', 'EP09b', 'EP11a', 'EP15b', 'EP17a', 'EP20a', 'EP22c']
    },
    {
      id: 'teams',
      title: 'Amazing Teams Working as One',
      blurb: 'Cells that moved in together, million-ant homes, singing whale families, and the web!',
      photo: 'assets/plates/EP19c.jpg',
      color: 'var(--c-net)',
      stops: ['EP04a', 'EP06b', 'EP09a', 'EP17b', 'EP19c', 'EP22b', 'EP24a', 'EP31a']
    },
    {
      id: 'codes',
      title: 'Secret Codes Outside Our Heads',
      blurb: 'Sharp stones, cave horses, hollow mud counting balls, clay tablets, and printed books!',
      photo: 'assets/plates/EP23b.jpg',
      color: 'var(--c-backup)',
      stops: ['EP01b', 'EP21a', 'EP23a', 'EP23b', 'EP24b', 'EP25a', 'EP25b', 'EP28a']
    },
    {
      id: 'machines',
      title: 'Gears, Rockets & Practicing Chips',
      blurb: 'A sunken 2,000-year-old star clock, room-sized computers, sand chips, and learning AI!',
      photo: 'assets/plates/EP30a.jpg',
      color: 'var(--s-silicon)',
      stops: ['EP26b', 'EP28b', 'EP29a', 'EP30a', 'EP30b', 'EP31b', 'EP32a', 'EP32b']
    }
  ];

  const STOPS = {
    EP01a: {
      who: 'Warm Sea-Rock Bubble',
      hook: 'Hot water bubbles through tiny sea-rock holes—and Earth’s first life begins!',
      title: 'The Fizzy Rock Chimney in the Dark Sea',
      story: [
        'Imagine diving to the bottom of Earth’s ocean four billion years ago. There are no fish, no crabs, and no seaweed anywhere—just dark water!',
        'Suddenly you spot tall rock chimneys gushing warm, bubbly water. Inside tiny sponge-like holes in the rock, warm water and salty sea water meet like millions of tiny batteries, helping the first building blocks of life snap together.'
      ],
      q: 'Was that dark cloud coming out of the vent real smoke from a fire?',
      a: 'Nope! Underwater there is no fire—it looks like smoke because hot mineral water turns into dark tiny specks when it hits icy-cold ocean water!'
    },
    EP01b: {
      who: 'Great-Grandparent Cell (LUCA)',
      hook: 'One tiny cell uses a 4-letter DNA recipe book that every living thing still shares!',
      title: 'Every Living Thing’s Great-Great-Grandparent',
      story: [
        'Meet LUCA—short for the tiny single cell that is great-great-grandparent to every tree, mushroom, bug, dinosaur, and kid on Earth!',
        'Inside LUCA sat a twisted recipe ladder called DNA written in just four code letters: A, C, G, and T. Tiny builder helpers slid along that code to snap cell parts together—and your own cells still use that exact same code today!'
      ],
      q: 'Do you and a banana really use the same four DNA code letters?',
      a: 'Yes! People, bananas, dogs, and oak trees all use the exact same four DNA letters—just spelled in different orders!'
    },
    EP02a: {
      who: 'Tiny Swimming Germ',
      hook: 'With zero eyes and zero brain, a tiny germ remembers four seconds ago to find lunch!',
      title: 'Playing "Warmer, Colder" With No Eyes',
      story: [
        'How would you find a plate of cookies in a pitch-dark room? You would sniff the air to see if the smell is getting stronger!',
        'Three billion years ago, tiny swimming germs learned that exact trick. A germ tastes the water right now and compares it to four seconds ago. Sweeter? Keep swimming straight! Less sweet? Tumble and try a new direction!'
      ],
      q: 'How many of these tiny germs could fit end-to-end on one grain of rice?',
      a: 'About 500 of them! You need a strong microscope just to spot one.'
    },
    EP02b: {
      who: 'Sun-Catching Green Germ',
      hook: 'Tiny green cells build an inner 24-hour clock and learn to catch sunlight!',
      title: 'The World’s First Wake-Up Clock',
      story: [
        'Long before wristwatches or roosters, tiny green ocean germs learned how to catch sunlight to make their own food.',
        'Even cooler, they built tiny inner timers that tick once every 24 hours! That way, the little cell gets its sun-catchers ready right before sunrise, and rests safely when night comes.'
      ],
      q: 'What did these tiny green germs puff out into the water as leftovers?',
      a: 'Bubbles of oxygen—the very gas we breathe in every few seconds!'
    },
    EP03a: {
      who: 'The First Planet Freeze',
      hook: 'Fresh oxygen changes the air, turning the whole young Earth into a giant ice ball!',
      title: 'When Tiny Bubbles Froze the Whole Planet!',
      story: [
        'Uh-oh! Those green germs puffed out so much oxygen that it scrubbed away Earth’s cozy blanket of warm gases in the sky.',
        'Slowly, ice sheets crept across the land and oceans until Earth looked like a giant white snowball from space! Tough little germs hid near warm volcanic cracks until the planet thawed out again.'
      ],
      q: 'Why do red striped rocks from this time look rusty?',
      a: 'Because when the new oxygen met iron in the ocean water, the iron literally rusted and sank to the sea floor in red stripes!'
    },
    EP03b: {
      who: 'Oxygen-Breathing Germ',
      hook: 'Clever germs learn to breathe oxygen—getting 16 times more energy from every snack!',
      title: 'Turning Poison Air Into Super-Fuel',
      story: [
        'At first, oxygen was dangerous to old-style germs—it stung them like bleach!',
        'Then one clever kind of germ figured out how to breathe oxygen safely. Suddenly it got 16 times more energy out of the exact same crumb of food—like trading a push-scooter for a rocket!'
      ],
      q: 'Where can you find the great-grandkids of these oxygen-breathing germs today?',
      a: 'Inside YOUR cells! Later on, bigger cells invited them inside to work as tiny battery packs.'
    },
    EP04a: {
      who: 'The Great Cell Team-Up',
      hook: 'One cell swallows a smaller cell and keeps it safe inside as a helper battery!',
      title: 'Two Tiny Neighbors Move In Forever',
      story: [
        'For two billion years, every living thing on Earth was microscopic. Growing bigger took way more energy than one plain cell had.',
        'Then one day, a larger cell wrapped its arms around an oxygen-breathing germ—and instead of eating it, kept it safe inside! That little roommate became a power pack, giving cells enough energy to build seaweeds, trees, and animals.'
      ],
      q: 'How many of these tiny power-pack helpers live inside ONE of your heart cells?',
      a: 'Thousands of them in a single cell, humming away day and night!'
    },
    EP04b: {
      who: 'One-Eyed Pond Swimmer',
      hook: 'A tiny green swimmer wires an orange eye-spot to two whip tails and steers toward sunbeams!',
      title: 'Swimming Breaststroke Toward the Sun',
      story: [
        'Meet a single-celled green swimmer in a sunny puddle! It adopted a green sun-catching helper too, so sunlight is its lunch.',
        'To find the brightest water, it grew one tiny orange dot on its side that works like a sun-sensor. Whenever light hits that spot, its two front tails beat like breaststroke arms to steer right into the sunbeam!'
      ],
      q: 'How fast does this little cell turn when a flashlight shines on it?',
      a: 'In just a few thousandths of a second—faster than you can blink!'
    },
    EP05a: {
      who: 'First Red Seaweed',
      hook: 'Cells hold hands to build seaweed, and two parents mix DNA cards for fresh combos!',
      title: 'Sharing Recipe Cards Under the Waves',
      story: [
        'On shallow ocean rocks, cells stopped floating off alone and stayed attached in tiny red ribbons of seaweed.',
        'Instead of making exact copies of one parent, this seaweed mixed half the DNA cards from two parents! Mixing cards helped life try out new shapes and tricks much faster.'
      ],
      q: 'How big was this billion-year-old red seaweed fossil?',
      a: 'Tiny—only about as thick as a few strands of thread, yet scientists can still see its cells under a microscope!'
    },
    EP05b: {
      who: 'Little Collar-Swimmer Ring',
      hook: 'Tiny sea cells hold hands in a ring and already carry the spare parts that will build brains!',
      title: 'Brain Parts Before Any Brain Existed!',
      story: [
        'Look at these tiny cup-shaped cells floating together like a flower ring! They wave whip-tails to catch germ snacks.',
        'They have zero nerves and zero brain—yet inside them sit the exact little chemical switches that animal brain cells will later use to talk to each other! Nature loves reusing old parts for new jobs.'
      ],
      q: 'Are these tiny collar-cells related to animals?',
      a: 'Yes! They are the closest single-celled cousins to all animals—including puppies, birds, and you.'
    },
    EP06a: {
      who: 'Snowball Earth Freeze',
      hook: 'Ice covers Earth from pole to equator for 55 million years, and tiny survivors hang on!',
      title: 'Fifty-Five Million Years of Winter!',
      story: [
        'Brrrr! Earth froze so hard that thick ice covered the oceans almost all the way to the middle of the planet for 55 million years.',
        'Most living things vanished, yet life did not quit! Tiny algae and microbes huddled in meltwater puddles on the ice and around warm sea vents, waiting for giant volcanoes to warm the sky back up.'
      ],
      q: 'How did scientists figure out ice reached the warm middle of Earth?',
      a: 'Glaciers dropped giant boulders into ocean mud right at the ancient equator—and those rocks are still there today!'
    },
    EP06b: {
      who: 'Brain-Free Sea Sponge',
      hook: 'Melting ice feeds the sea, and sponges pump water together—even sneezes!—with no nerves.',
      title: 'The Animal That Sneezes Without a Brain!',
      story: [
        'When the giant ice sheets finally melted, rivers washed tons of rich minerals into the sea, and the first simple animals—sea sponges—spread across the ocean floor.',
        'A sponge has no eyes, no mouth, and zero nerve cells! Yet if gritty sand clogs its holes, chemical messages ripple slowly across its body and the whole sponge squeezes out a big slow-motion "sneeze" to clean itself!'
      ],
      q: 'How long does one sponge "sneeze" take from start to finish?',
      a: 'About half an hour! Without fast nerve wires, messages travel super slowly.'
    },
    EP07a: {
      who: 'Quilted Sea-Floor Fronds',
      hook: 'Strange leaf-shaped animals wave on the sea floor—with no mouth, no gut, and no brain!',
      title: 'The Weirdest Garden at the Bottom of the Sea',
      story: [
        'Before crabs or fish existed, the sea floor looked like an alien quilt! Soft, leafy creatures as long as your arm swayed in the dark water.',
        'They had no teeth, no claws, and no brains, so nobody chased anybody! Simple flat animals glided peacefully over slimy mats, coordinating their tiny hair-feet with slow chemical whispers.'
      ],
      q: 'Why didn’t these soft quilted creatures need hard shells?',
      a: 'Because no animal on Earth had invented jaws, claws, or hunting eyes yet!'
    },
    EP07b: {
      who: 'First Tiny Nerve-Worm',
      hook: 'A worm the size of a rice grain wires up Earth’s first fast nerves to steer through mud!',
      title: 'A Grain of Rice Changes Everything!',
      story: [
        'Look closely at the sandy sea floor: something tiny is leaving wiggly trails in the mud! Meet Ikaria, a worm no bigger than one grain of rice.',
        'Unlike sponges, this little worm had a front end, a back end, and fast nerve wires! When its nose smelled buried food, its nerves zipped the message to its muscles right away so it could steer toward dinner.'
      ],
      q: 'Did scientists find the soft worm itself, or its fossil footprints?',
      a: 'Both! First they spotted thousands of tiny fossil burrows, and then laser scans found the rice-sized worm impressions right at the ends of the trails!'
    },
    EP08a: {
      who: '3D Tunnel Digger',
      hook: 'Worms start digging deep zig-zag tunnels to find snacks and dodge hungry neighbors!',
      title: 'Underground Hide-and-Seek Begins',
      story: [
        'Once animals could steer with nerves, the sea floor got busy! Instead of just sliding on top of the mud, worms began digging twisting three-dimensional tunnels underneath.',
        'If a worm poked into an old empty tunnel, it turned away; if it smelled fresh food, it dug deeper! Simple "turn toward good, turn away from bad" brains were hard at work.'
      ],
      q: 'Why do geologists love this exact wiggly burrow fossil so much?',
      a: 'Scientists around the whole world use its first appearance in rock layers to mark the start of the big animal boom!'
    },
    EP08b: {
      who: 'Multi-Eyed Sea Hunter',
      hook: 'Anomalocaris grows eyes with 16,000 tiny lenses—starting a high-speed ocean chase!',
      title: 'Sixteen Thousand Lenses in One Pair of Eyes!',
      story: [
        'Suddenly, hiding on the open sea floor stopped working! Gliding overhead was Anomalocaris—a meter-long hunter with wavy side flaps, two curl-up grabbing arms, and giant eyes packed with 16,000 tiny lenses.',
        'Sharp eyes turned ocean life into a fast game of tag! Animals quickly evolved hard shells, sharp spines, swimming tails, and faster brains to spot danger in time.'
      ],
      q: 'How do we know for sure it had 16,000 lenses?',
      a: 'Paleontologists in Australia found a pair of its fossilized eyes preserved in rock, with every tiny lens bump still visible!'
    },
    EP09a: {
      who: 'Jet-Squid Cousin & Coral Reefs',
      hook: 'Cone-shelled squid cousins as long as a van jet through the sea above giant coral reefs!',
      title: 'The Jet-Powered Ice-Cream-Cone Monster!',
      story: [
        'Picture an ice-cream cone as long as a family minivan—with tentacles and big camera-style eyes peeking out the wide end!',
        'That was a giant shelled cousin of today’s octopus and squid, squirting water to jet backward through the sea while millions of tiny coral animals teamed up below to build huge stone reefs.'
      ],
      q: 'Do squids and octopuses today still swim using water jets?',
      a: 'Yes! They suck water into their body pouch and squirt it out a funnel—nature’s own jet ski.'
    },
    EP09b: {
      who: 'First Armored Little Fish',
      hook: 'Early boneless-jaw fish swim with backbones and learn from happy "Yay!" brain signals!',
      title: 'How Fish Learned From Happy Surprises',
      story: [
        'Wiggling among the giant sea shells were small, shield-headed fish no longer than your hand! They had no jaws yet—just funny little vacuum mouths for slurping mud snacks.',
        'Inside their heads worked a superpower you use every day: a "Yay, that worked!" brain signal called dopamine that fires whenever a try turns out better than expected!'
      ],
      q: 'When does that exact same "Yay!" signal fire inside YOUR brain?',
      a: 'Whenever you land a tricky jump, solve a puzzle, or taste an unexpectedly yummy bite!'
    },
    EP10a: {
      who: 'Ice-Age Trilobite',
      hook: 'A sudden ice age freezes shallow seas, and tough armored trilobites curl up to survive!',
      title: 'The Armored Bug With Crystal Stone Eyes',
      story: [
        'Brrrr—another big freeze hit Earth! Glaciers sucked up ocean water, drying out warm shallow reefs where most sea creatures lived.',
        'Among the survivors were trilobites—armored sea cousins of pill-bugs that could roll into a tight ball like an armadillo and peered through lenses made of real clear rock crystal!'
      ],
      q: 'What everyday backyard bug rolls into a ball just like a trilobite?',
      a: 'A roly-poly pill bug! (Though trilobites lived underwater hundreds of millions of years earlier.)'
    },
    EP10b: {
      who: 'Six-Foot Sea Scorpion',
      hook: 'Giant sea scorpions prowl the bottom while fish grow side-sensors to feel water ripples!',
      title: 'Feeling a Monster’s Ripples in the Dark',
      story: [
        'After the ice melted, claws snapped in the murky shallows! Some sea scorpions grew longer than a tall grown-up.',
        'How did small fish dodge them in muddy water? Fish evolved an invisible stripe of tiny hair-sensors down both sides of their bodies—feeling the slightest water wave and flipping their tails to dart away!'
      ],
      q: 'Do goldfish in a bowl still have that ripple-feeling stripe today?',
      a: 'Yes! That is how fish swim in tight schools without bumping into their neighbors, even in the dark.'
    },
    EP11a: {
      who: 'First Jawed Fish',
      hook: 'Fish grow hinged jaws and wrap their nerves like charger cords so signals race 50× faster!',
      title: 'Wrapping Nerve Wires for Super-Speed!',
      story: [
        'Two big upgrades arrived together in ancient fish: biting jaws up front, and wrapped nerve wires inside!',
        'Just like rubber insulation keeps electricity zipping cleanly down a lamp cord, wrapping nerves in a fatty coat made body messages race 50 times faster—using way less energy!'
      ],
      q: 'How fast do wrapped nerve messages zoom inside your own legs?',
      a: 'Up to 100 meters in a single second—as fast as a racecar!'
    },
    EP11b: {
      who: 'First Little Land Plants',
      hook: 'Ankle-high green stems creep onto bare rock, turning barren continents green!',
      title: 'When All Dry Land Was Bare Rock—Until Plants Stepped Out!',
      story: [
        'For almost four billion years, if you stood on a beach and looked inland, there wasn’t a single tree, blade of grass, or bug—just bare rock and dirt!',
        'Then ankle-high green plants with no leaves yet crept ashore, teaming up with friendly underground mushroom threads that traded rock minerals for sweet plant sugar.'
      ],
      q: 'How tall were the very first land plants?',
      a: 'Only about as tall as a crayon or your ankle—there were no tall trees yet!'
    },
    EP12a: {
      who: 'Bus-Sized Armored Fish',
      hook: 'New land forests wash nutrients into the sea, starving giant armored fish of oxygen!',
      title: 'The Scissor-Jawed Sea Giant’s Last Swim',
      story: [
        'Meet Dunkleosteus—a sea giant with bony armor plates instead of teeth that sharpened themselves like giant shears every time it bit down!',
        'When the first tall trees grew on land, roots crumbled rock and washed huge waves of plant food into the oceans. Algae bloomed so thick they used up the deep water’s oxygen, and the giant armored fishes vanished.'
      ],
      q: 'Did Dunkleosteus have regular shark teeth?',
      a: 'No! Its skull had sharp, self-sharpening bone blades strong enough to crunch right through turtle-hard shells.'
    },
    EP12b: {
      who: 'Push-Up Walking Fish (Tiktaalik)',
      hook: 'A flat-headed fish props up on wrist-fins and pokes its eyes out into clear open air!',
      title: 'The Fish That Did a Push-Up Onto Land',
      story: [
        'In shallow muddy streams lived Tiktaalik—a fish with scales and gills, PLUS strong wrist bones inside its front fins and a neck that could turn left and right!',
        'When Tiktaalik poked its eyes above the water into clear air, it could suddenly see 100 times farther than underwater! On land, stopping to look and plan beat rushing straight ahead.'
      ],
      q: 'Why couldn’t regular fish look left and right without turning their whole body?',
      a: 'Regular fish have no neck—their head bones are connected straight to their shoulders! Tiktaalik was one of the first with a real turning neck.'
    },
    EP13a: {
      who: 'Hawk-Sized Dragonfly',
      hook: 'Giant lush swamp forests pump extra oxygen into the air, powering huge flying bugs!',
      title: 'The Dragonfly With Wings as Wide as Your Arms!',
      story: [
        'Buzzing above ancient swamp trees was Meganeura—a real dragonfly with wings 70 centimeters wide, as big as a hawk!',
        'Giant fern-tree forests pumped so much oxygen into the sky that insects—who breathe through tiny air tubes in their sides—could grow bigger than ever before or since.'
      ],
      q: 'What happened to all those fallen swamp trees millions of years later?',
      a: 'Buried deep underground and squeezed into rock, those ancient swamp trees became coal!'
    },
    EP13b: {
      who: 'First Shelled-Egg Lizard Cousin',
      hook: 'A cozy shelled egg lets small four-legged pioneers live far inland away from ponds!',
      title: 'Carrying a Private Little Pond Inside an Eggshell',
      story: [
        'Frogs and salamanders have to lay jelly-like eggs in water so they don’t dry out. How could animals move to dry hills and forests far from rivers?',
        'Small lizard-like pioneers invented the shelled land egg—a tiny private pond with a tough breathable shell! Inside, babies grew safely on dry land while their brains built better map-makers for exploring.'
      ],
      q: 'Where did fossil hunters find the first tiny land reptiles?',
      a: 'Curled up inside hollow fossilized tree stumps in Nova Scotia, Canada!'
    },
    EP14a: {
      who: 'Brave Burrowing Survivor',
      hook: 'Giant volcanoes cause Earth’s worst disaster ever—and a stubby digger saves our family branch!',
      title: 'How a Chubby Tunnel-Digger Saved the Future!',
      story: [
        'Two hundred and fifty-two million years ago, cracks in Siberia poured out lava for thousands of years, overheating the air and poisoning the seas. Nine out of ten ocean species disappeared!',
        'On dry land, one stubby, pig-sized plant-eater named Lystrosaurus dug cozy burrows, breathed stale tunnel air without complaint, and survived all across the world!'
      ],
      q: 'How common did Lystrosaurus become right after the volcanoes?',
      a: 'In some fossil rock layers, 9 out of every 10 land skeletons found are Lystrosaurus!'
    },
    EP14b: {
      who: 'Whiskered Burrow Cousin',
      hook: 'Small diggers curl up in burrows with sensitive whiskers while dinosaur cousins stand tall!',
      title: 'Sensitive Whiskers in a Cozy Underground Den',
      story: [
        'In a hot, recovering world, a cat-sized burrower named Thrinaxodon curled nose-to-tail in underground dens—sometimes even sharing a burrow with injured friends!',
        'Tiny pits on its snout show it had twitching whiskers to feel its way in the dark, keeping warm while early cousins of dinosaurs and crocodiles practiced fast running outside.'
      ],
      q: 'How do scientists know what Thrinaxodon looked like curled up asleep?',
      a: 'X-ray scans of fossilized burrows in South Africa caught whole skeletons still curled up in their sleeping pose!'
    },
    EP15a: {
      who: 'Fast Two-Legged Dinosaur',
      hook: 'Two million years of rain turn deserts green, and speedy dinosaurs sprint on two legs!',
      title: 'When Dinosaurs Stood Up and Ran!',
      story: [
        'After millions of dry years, giant monsoons rained and rained across the super-continent Pangaea, growing lush new forests.',
        'Balancing with a long stiff tail, sleek early dinosaurs like Herrerasaurus sprinted upright on two strong hind legs—freeing their front hands to grab prey while super-efficient bird-style lungs kept them from getting winded!'
      ],
      q: 'Do birds today still breathe with those special one-way dinosaur lungs?',
      a: 'Yes! That is why high-flying geese can breathe thin air right over the top of Mount Everest.'
    },
    EP15b: {
      who: 'Night-Shift Furry Explorer',
      hook: 'While dinosaurs rule the sunny day, mouse-sized furry mammals hunt bugs at night and dream!',
      title: 'Hiding From Dinosaurs on the Midnight Shift',
      story: [
        'How do you share a forest with hungry dinosaurs? Wake up after bedtime! Early furry mammals like Morganucodon were no longer than your finger.',
        'Warm fur kept them cozy in the chilly night air while a brand-new six-layered brain wrap—the neocortex—stitched together smells, whisker touches, and faint rustles in the dark.'
      ],
      q: 'Why can dogs and cats still see so well in dim light, while seeing fewer colors than us?',
      a: 'Because early mammals spent over 100 million years hunting at night, trading color sensors for super night-vision!'
    },
    EP16a: {
      who: 'Continent-Splitting Volcanoes',
      hook: 'Earth’s giant supercontinent cracks open with huge lava floods—clearing the stage for giant dinosaurs!',
      title: 'When One Giant Continent Cracked in Two!',
      story: [
        'All the world’s land used to be stuck together in one giant puzzle piece called Pangaea! When it started splitting apart to make the Atlantic Ocean, huge cracks spouted lava.',
        'Many giant crocodile cousins died out in the wild weather swings—leaving wide-open space for feathered, warm-bodied dinosaurs to grow gigantic!'
      ],
      q: 'Could a dinosaur once walk from New York to Africa without getting its feet wet?',
      a: 'Yes! Before the Atlantic Ocean opened up here, North America and Africa were joined side by side.'
    },
    EP16b: {
      who: 'Paperclip-Sized Furry Cousin',
      hook: 'A tiny 2-gram furball turns old jaw bones into three super-sensitive inner ear bones!',
      title: 'The Tiny Furball Weighing Less Than a Paperclip!',
      story: [
        'Hold a metal paperclip in your hand—that’s how light Hadrocodium was! It could sit comfortably on your thumb.',
        'As its brain grew bigger inside its tiny head, tiny rear jaw bones detached from chewing and became three little sound-amplifying bones inside the ear—the exact hammer, anvil, and stirrup bones in YOUR ears right now!'
      ],
      q: 'What is the smallest bone in your entire body today?',
      a: 'The stirrup bone inside your ear—smaller than a grain of rice, inherited from these tiny dinosaur-age furballs!'
    },
    EP17a: {
      who: 'First Feathered Flyer',
      hook: 'Small feathered dinosaurs take to the trees and grow fast balance-brains for flight!',
      title: 'Feathers Take Off Into the Treetops!',
      story: [
        'Look closely at this famous limestone slab from Germany: around the bones of a crow-sized dinosaur are crystal-clear imprints of flight feathers!',
        'Steering between branches at high speed takes split-second balance and sharp color vision—so flying dinosaurs (the first birds!) grew big optic lobes and tight, super-fast brains.'
      ],
      q: 'Did dinosaurs really go completely extinct?',
      a: 'Not all of them! Every pigeon, robin, eagle, and chicken outside your window is a living feathered dinosaur.'
    },
    EP17m: {
      who: 'First Flowers & Busy Bees',
      hook: 'Plants invent bright petals and sweet nectar—hiring flying bees as flower-to-flower helpers!',
      title: 'The Sweetest Deal in Nature: Flowers Meet Bees!',
      story: [
        'Before flowers existed, pine and fern forests were all shades of green and brown, tossing dust-like pollen into the wind and hoping some landed in the right spot.',
        'Then plants tried a brilliant trick: bright colored petals and a sip of sugary nectar! Bees learned to remember which shapes and smells had the best snacks, carrying pollen straight from flower to flower.'
      ],
      q: 'Can honeybees see colors on flowers that human eyes cannot see?',
      a: 'Yes! Many petals have secret ultraviolet "bull’s-eye" landing strips that glow brightly to a bee’s eyes!'
    },
    EP17b: {
      who: 'T. rex & Million-Ant Cities',
      hook: 'Bus-sized T. rex hunts above while tiny ants wire up million-bug team minds underground!',
      title: 'Giant Dinosaur Brains Above, Tiny Super-Teams Below!',
      story: [
        'Towering through redwood forests strode Tyrannosaurus rex—12 meters long, with forward-facing hawk-sharp eyes and a huge smell-brain that could sniff dinner from kilometers away.',
        'Meanwhile right under its giant toes, 3-millimeter ants unlocked team intelligence: leaving tiny scent trails so a million sisters farm food, cool tunnels, and guard their nest like one giant mind!'
      ],
      q: 'Who holds more total brain cells on Earth today—all 8 billion people, or ants and other small bugs?',
      a: 'Small bugs, worms, and fish win by a mile—holding over 99% of all animal nerve cells on Earth!'
    },
    EP18a: {
      who: 'The Dinosaur-Ending Asteroid',
      hook: 'A 10-kilometer space rock slams into the sea, hiding the Sun and ending giant dinosaurs!',
      title: 'The Day a Mountain Fell From Space',
      story: [
        'Sixty-six million years ago, a space rock wider than Mount Everest screamed out of the sky and slammed into shallow ocean water in Mexico.',
        'Dark dust clouds blocked sunlight around the world, stopping plants from growing. Giant dinosaurs starved—while small seed-eating birds, turtles, frogs, and burrowing furry mammals tucked underground made it through!'
      ],
      q: 'What thin clue in rocks all around the world proved an asteroid hit?',
      a: 'A finger-thin layer of grey clay packed with iridium—a metal rare on Earth’s surface, but common in space rocks!'
    },
    EP18b: {
      who: 'Squirrel-Sized Tree Climber',
      hook: 'With giant dinosaurs gone, small warm-blooded tree climbers leap into new forests!',
      title: 'Little Furballs Wake Up to a Brand-New World',
      story: [
        'Once sunlight returned and ferns and fruit trees sprouted back, the world was wide open for the small warm-blooded survivors!',
        'Up in the branches scampered Purgatorius—a squirrel-sized early cousin of monkeys and apes with flexible ankles for climbing after sweet fruit and insects.'
      ],
      q: 'Why were seeds and nuts such great survival food during the dark winter after the asteroid?',
      a: 'Even when green leaves died in the dark, hard seeds and nuts stayed good to eat in the soil for years!'
    },
    EP19a: {
      who: 'Leaping Forest Primate',
      hook: 'Grasping hands with fingernails and forward-facing eyes help tree-leapers judge branch distances!',
      title: 'Why You Have Flat Fingernails Instead of Claws!',
      story: [
        'In warm tropical treetops lived Darwinius—a lemur-like climber whose fossil is so complete you can even see its last meal of fruit and leaves!',
        'Jumping safely from thin twig to thin twig needed two forward-facing eyes to judge exact depth, plus wide fingertip pads with flat nails instead of sharp claws.'
      ],
      q: 'Try closing one eye and touching two pencil tips together—why is it harder?',
      a: 'Two eyes facing forward compare slightly different views so your brain calculates exact 3D distance!'
    },
    EP19b: {
      who: 'Sound-Seeing Whale & Songbird',
      hook: 'Toothed whales bounce sound clicks to "see" in dark oceans while tiny songbirds pack dense brains!',
      title: 'Seeing With Echoes in the Pitch-Dark Sea',
      story: [
        'Some land mammals waded back into the sea and evolved into whales and dolphins! Deep underwater where sunlight fades away, toothed whales invented biological sonar: sending crisp clicks out through their foreheads and listening to the echoes.',
        'Up in the sky, tiny songbirds solved weight limits by packing brain cells four times closer together than mammals—fitting clever problem-solving into a head the size of a walnut!'
      ],
      q: 'Can a dolphin tell the difference between a metal ball and a rubber ball blindfolded?',
      a: 'Easily! Its sound clicks echo right through water and reveal what an object is made of inside.'
    },
    EP19c: {
      who: 'Singing Sperm-Whale Clans',
      hook: 'Deep-diving sperm whales grow Earth’s heaviest brains and pass family click songs down generations!',
      title: 'Eight-Kilogram Brains and Ocean Family Songs',
      story: [
        'Diving a kilometer deep to hunt giant squid in total darkness, sperm whales grew the biggest brains Earth has ever seen—five times heavier than ours!',
        'Mothers, aunts, and grandmothers babysit calves at the surface and teach youngsters rhythmic click patterns ("codas") that tell everyone which whale clan they belong to.'
      ],
      q: 'How long can a sperm whale hold its breath on one deep dive?',
      a: 'Up to 90 minutes—an hour and a half on a single breath!'
    },
    EP20a: {
      who: 'Forest Great Ape',
      hook: 'Tailless forest apes swing below branches and figure out what other friends can see and know!',
      title: 'Guessing What Your Friend Is Thinking!',
      story: [
        'In African forests, tailless apes with mobile shoulders swung from branch to branch and lived in close social groups.',
        'Their big front brain areas could keep track of friendships and model what another ape could or couldn’t see—unlocking teamwork, comforting hugs, and sneaky snack-hiding tricks!'
      ],
      q: 'How can you tell an ape (like a chimp or gorilla) apart from a monkey right away?',
      a: 'Monkeys almost always have tails, while apes—including us!—have no tail at all.'
    },
    EP20b: {
      who: 'Two-Legged Grassland Walker',
      hook: 'Drying grasslands reward standing upright on two legs—freeing two hands to carry food and babies!',
      title: 'Standing Tall and Freeing Both Hands!',
      story: [
        'As forests thinned out into sunny African grasslands, our early cousins began walking upright on two legs between patches of trees.',
        'Walking on two legs uses less energy than knuckle-walking—and best of all, it freed both hands to carry fruit, sticks, and babies across the open land!'
      ],
      q: 'How can scientists tell from just a skull whether an ancient ape walked upright?',
      a: 'In an upright walker, the hole where the spine connects sits right underneath the skull instead of at the back!'
    },
    EP21a: {
      who: 'First Stone Toolmaker',
      hook: 'Striking one rock with another leaves a sharp tool—Earth’s first idea saved outside a living body!',
      title: 'A Lesson That Lasts Ten Thousand Years in Stone!',
      story: [
        'Over three million years ago, hungry hominins figured out that hitting a cobble at just the right angle popped off a razor-sharp stone flake.',
        'Think about what happened when the toolmaker walked away: that shaped rock stayed on the ground for thousands of years! Another curious kid could pick it up, see the chip marks, and figure out the trick—memory had stepped outside the body!'
      ],
      q: 'Did early toolmakers smash rocks randomly, or pick special stones?',
      a: 'They walked kilometers to find fine-grained rocks that snap cleanly with sharp edges!'
    },
    EP21b: {
      who: 'Sharp Stone-Flake Maker',
      hook: 'Nimble thumbs and sharp stone flakes unlock rich food, helping brains grow bigger!',
      title: 'Pocket Knives Made of Volcanic Glass',
      story: [
        'With stronger thumbs and sharper eye-hand coordination, Homo habilis ("handy human") chipped tiny stone flakes sharper than a steak knife.',
        'Instead of needing giant lion teeth, toolmakers could slice food and crack bones open for rich marrow—giving growing brains extra fuel!'
      ],
      q: 'How sharp can a freshly chipped volcanic-glass (obsidian) flake be?',
      a: 'Under a microscope, its edge can be thinner and sharper than a steel doctor’s scalpel!'
    },
    EP22a: {
      who: 'Campfire & Handaxe Traveler',
      hook: 'Shaped teardrop handaxes and cooking over fire unlock huge extra energy for growing brains!',
      title: 'How Cooking Dinner Helped Grow Bigger Brains!',
      story: [
        'Raw roots and tough meat take hours and hours of chewing—chimps spend half their day just chewing!',
        'Homo erectus crafted symmetrical teardrop stone axes and learned to gather around campfires. Cooking softened food outside the body first, freeing up hours of time and extra energy for brains to nearly double in size!'
      ],
      q: 'Besides cooking food, what else did a crackling campfire give early families at night?',
      a: 'Light, warmth, safety from big night cats, and cozy hours together to practice sharing stories!'
    },
    EP22b: {
      who: 'Team Spear-Builders',
      hook: 'Close-knit families carve balanced wooden spears and plan multi-step group hunts together!',
      title: 'The 300,000-Year-Old Wooden Javelins!',
      story: [
        'In soggy coal-mine mud in Germany, archaeologists found whole spruce-wood spears from 300,000 years ago—carved thinner at the tail and heavier near the front, just like modern Olympic javelins!',
        'Making a multi-part tool takes patient step-by-step planning in your head before you make the first cut, and families worked closely together to feed everyone.'
      ],
      q: 'Why didn’t those wooden spears rot away over 300,000 years?',
      a: 'Waterlogged mud with zero oxygen sealed them up so wood-eating bacteria and fungi couldn’t touch them!'
    },
    EP22c: {
      who: 'First Modern Humans & Grandparents',
      hook: 'Homo sapiens arrives in Africa—teaming up across kids, parents, and wise grandparents!',
      title: 'Three Generations Around One Campfire',
      story: [
        'Around 315,000 years ago in Africa, people with faces and modern-sized brains just like ours were trading colorful rocks and shaping fine stone points.',
        'One of humanity’s greatest superpowers was long childhoods plus grandparents! Elders remembered where waterholes hid during rare 50-year droughts and taught hard skills to grandkids.'
      ],
      q: 'How much of a five-year-old kid’s daily food energy goes straight to powering their busy brain?',
      a: 'Over HALF of it! That is why growing kids get hungry so fast while learning so much.'
    },
    EP23a: {
      who: 'First Red-Crayon & Bead Artist',
      hook: 'Carved red rock crayons and tiny sea-shell necklaces carry shared symbols outside the head!',
      title: 'The 75,000-Year-Old Carved Rock Crayon',
      story: [
        'Inside Blombos Cave overlooking the sea in South Africa, someone picked up a chunk of red iron rock 75,000 years ago, scraped it smooth, and carved a neat criss-cross diamond pattern!',
        'Nearby lay tiny sea shells pierced to hang on a string—the oldest jewelry and shared symbols showing "who we are" without saying a word.'
      ],
      q: 'What color did people make when they ground that iron rock into powder?',
      a: 'Warm red and yellow ochre paint—used for body art and cave walls around the world!'
    },
    EP23b: {
      who: 'Ice-Age Storytellers & Cave Painters',
      hook: 'Full spoken language, bone flutes, and glowing cave paintings connect minds across time!',
      title: 'Galloping Horses Painted by Torchlight',
      story: [
        'Deep inside dark Ice Age caves, artists held flickering fat-lamps and drew lions, rhinos, and galloping horses that look like they are moving in the firelight—while musicians played flutes carved from bird bone!',
        'With full spoken grammar, people could connect tiny word-blocks into brand-new "what-if" plans, jokes, and legends at 39 bits of meaning every second.'
      ],
      q: 'How did cave painters leave "signatures" we can still wave back to today?',
      a: 'They placed a hand flat on the rock and blew red pigment over it—leaving crisp handprints of adults and kids!'
    },
    EP24a: {
      who: 'First Farmers & Stone-Circle Builders',
      hook: 'Saved grain seeds feed permanent villages of thousands of neighbors working together!',
      title: 'Giant Carved Stone Pillars Before Metal Tools!',
      story: [
        'When the Ice Age warmed up, people noticed that planting wild grass seeds and tending sheep grew steady food right outside their doors.',
        'Even before metal pots existed, hundreds of neighbors teamed up at Göbekli Tepe in Turkey to carve towering limestone T-pillars decorated with foxes, cranes, and wild boars!'
      ],
      q: 'Which everyday foods in your kitchen started as wild grasses tamed by early farmers?',
      a: 'Wheat (bread and pasta), rice, corn, and oats!'
    },
    EP24b: {
      who: 'Hollow Mud Counting-Ball',
      hook: 'Sealing clay pebbles inside hollow mud balls accidentally invents the first flat marks for writing!',
      title: 'The Mystery Rattling Mud Ball!',
      story: [
        'How do you send ten jars of oil downriver and prove nobody took one on the way? Traders in Mesopotamia made ten tiny clay tokens and sealed them inside a hollow mud ball!',
        'So you wouldn’t have to smash the ball open to check, they pressed each token’s shape into the wet outside first. Soon someone realized: "Wait—if the marks are on the outside, we don’t need the tokens inside!"'
      ],
      q: 'What sounds when archaeologists gently shake an unbroken clay bulla ball in a museum?',
      a: 'It still rattles—the 5,300-year-old clay counting tokens are still loose inside!'
    },
    EP25a: {
      who: 'First Clay-Tablet Writer',
      hook: 'Wedge marks pressed into soft mud bake into 5,000-year-old notebooks that need zero power!',
      title: 'Homework on Mud Tablets 5,000 Years Ago!',
      story: [
        'Using a cut reed stem, Sumerian scribes pressed neat triangle-shaped ("cuneiform") marks into palm-sized pads of wet river mud to track barley, wool, laws, and stories.',
        'If a city burned down, wooden scrolls turned to ash—but fire baked the mud tablets into hard brick, preserving kids’ practice school tablets for 5,000 years!'
      ],
      q: 'Do computer flash drives or baked mud tablets keep writing readable longer without electricity?',
      a: 'Baked mud wins by 1,000 times! An unplugged flash drive loses data in years; baked clay lasts millennia.'
    },
    EP25b: {
      who: 'Inventing the Easy Alphabet',
      hook: 'Shrinking 800 hard picture-signs down to 22 simple sound-letters lets everyday people learn to read!',
      title: 'Twenty-Two Little Letters Anyone Can Learn!',
      story: [
        'Early writing systems had hundreds and hundreds of complicated signs—taking years of school just to memorize!',
        'Then turquoise-mine workers near Egypt had a clever shortcut: use just 22 simple signs, one for each first sound ("b" for house/bet, "m" for water/mem). That tiny alphabet is the direct ancestor of the A-B-C letters you are reading right now!'
      ],
      q: 'Why does our letter "A" look like an upside-down bull’s head if you flip it over?',
      a: 'Because "A" started 3,800 years ago as a tiny drawing of an ox head ("aleph") with two horns!'
    },
    EP26a: {
      who: 'Rule-Makers, Shapes & Coins',
      hook: 'Exact language rules, step-by-step math proofs, and stamped coins link millions of people!',
      title: 'Four Thousand Exact Rules Before Any Computer!',
      story: [
        'In India, a scholar named Panini wrote down 4,000 short, exact rules that build every valid word in Sanskrit—just like modern computer code!',
        'Around the same era, Greek thinkers proved why triangle rules are ALWAYS true, and tiny stamped silver coins let strangers trade food and tools fairly across busy markets.'
      ],
      q: 'How did Panini fit 4,000 rules into his students’ heads before cheap paper?',
      a: 'He made them super short like secret rhyming codes so students could chant and memorize the whole set!'
    },
    EP26b: {
      who: 'Sunken Brass Star-Clock & Great Library',
      hook: 'Divers find a 2,000-year-old bronze gear computer while Alexandria collects scrolls from every ship!',
      title: 'The 2,000-Year-Old Gear Computer Under the Sea',
      story: [
        'In 1900, sponge divers sheltering from a storm off Antikythera, Greece, spotted bronze statues in an ancient Roman shipwreck—and pulled up a corroded lump of gears!',
        'Modern X-ray scans revealed over 30 tiny interlocking bronze gears: turning one handle on the side moved pointers for the Sun, Moon, planets, and upcoming eclipses!'
      ],
      q: 'How did the Great Library of Alexandria collect so many scrolls?',
      a: 'Whenever a ship docked in the harbor, guards borrowed every book on board, copied it, and gave back the copy!'
    },
    EP27a: {
      who: 'The First Flip-Page Book',
      hook: 'Stitching flat pages between covers lets readers flip straight to any page instead of unrolling scrolls!',
      title: 'Why You Flip Pages Instead of Unrolling a Giant Tube!',
      story: [
        'Try finding one sentence near the end of a 10-meter paper towel roll—you have to unroll and re-roll the whole thing with both hands!',
        'Stitching folded sheets along one spine invented the bound book ("codex"). Suddenly you could write on both sides, add page numbers, and jump straight to Chapter 7 in two seconds!'
      ],
      q: 'What computer word meaning "jump straight to any spot in memory" describes what page numbers unlocked?',
      a: '"Random access"—jumping straight to page 142 without reading pages 1 to 141 first!'
    },
    EP27b: {
      who: 'Paper Mills & the Number Zero',
      hook: 'Water-powered paper mills and the ten digits 0–9 make big math fast and easy on paper!',
      title: 'Why the Number "Zero" Was a Giant Superpower!',
      story: [
        'Try multiplying XXIV times LXXXIII in Roman numerals—ouch! Without a symbol for "empty column," people needed bead boards just to do math.',
        'Mathematicians in India treated zero (0) as a real number, scholars in Baghdad wrote step-by-step "algorithm" guides, and rag-paper mills made smooth, affordable notebooks across Asia and Europe!'
      ],
      q: 'Where does the computer word "algorithm" actually come from?',
      a: 'From the name of al-Khwarizmi, a ninth-century mathematician in Baghdad who explained 0–9 math!'
    },
    EP28a: {
      who: 'Gutenberg’s Printing Press',
      hook: 'Stampable metal letters make books 300 times cheaper—turning discoveries into shared world memory!',
      title: 'Twenty Million Books in Fifty Years!',
      story: [
        'Before printing presses, copying one thick book by hand with a quill pen took a monk months—so one book could cost as much as a farm!',
        'Johannes Gutenberg cast thousands of neat metal letters that could be lined up, inked, stamped onto paper, and rearranged for the next page. Books dropped 300-fold in price, and scientists everywhere could check each other’s maps and star charts!'
      ],
      q: 'Where do uppercase and lowercase letters get their names?',
      a: 'Printers kept capital letters in the upper wooden case on their desk, and small letters in the lower case!'
    },
    EP28b: {
      who: 'Brass Gear Calculator',
      hook: 'Turning brass gear wheels adds and multiplies numbers automatically, without tired mistakes!',
      title: 'Teaching Brass Wheels How to Multiply!',
      story: [
        'Astronomers and ship navigators had to fill whole books with hand-calculated number tables—and one sleepy math mistake could sink a ship!',
        'Inventors like Pascal and Leibniz built gleaming brass boxes where turning a crank clicked toothed drums to carry tens and multiply eight-digit numbers automatically.'
      ],
      q: 'What other 0-and-1 code did Leibniz write about in the 1600s that every computer uses today?',
      a: 'Binary numbers—writing any number in the world using only 1s and 0s!'
    },
    EP29a: {
      who: 'Click-Clack Telegraph & First Programmer',
      hook: 'Electric clicks cross continents in a blink while Ada Lovelace imagines programmable machines!',
      title: 'Messages Faster Than Any Horse or Bird!',
      story: [
        'For all of history, a message could travel no faster than a galloping horse, a fast ship, or a carrier pigeon.',
        'Then electric telegraph wires stretched across continents and under the Atlantic Ocean—tapping short and long clicks near light speed! Meanwhile, Ada Lovelace wrote the first complex computer program for Charles Babbage’s planned gear engine, realizing machines could compose music too, not just do sums.'
      ],
      q: 'How long did a letter from London to New York take by ship vs. by undersea telegraph cable?',
      a: 'About ten days by steamship—down to just a few minutes by undersea wire!'
    },
    EP29b: {
      who: 'Hole-Punch Counting Machine & Radio',
      hook: 'Electric pins read holes punched in paper cards to count 63 million people in record time!',
      title: 'Counting a Whole Country With Holes in Paper!',
      story: [
        'By 1880, counting the United States census by hand took eight years—it was almost time for the next census before they finished!',
        'Herman Hollerith punched each person’s facts as little holes in a stiff paper card. When metal pins pressed down through the holes into cups of mercury, electric dials clicked the totals in weeks instead of years—and soon Guglielmo Marconi sent signals flying through the air with zero wires!'
      ],
      q: 'What famous computer company grew out of Hollerith’s punch-card tabulator business?',
      a: 'IBM (International Business Machines)!'
    },
    EP30a: {
      who: 'Room-Sized Computer (ENIAC)',
      hook: 'Eighteen thousand glowing glass tubes replace moving gears—doing 5,000 sums every second!',
      title: 'The Thirty-Ton Computer That Needed Its Own Room!',
      story: [
        'Moving brass gears can only spin so fast before they jam. In 1945, engineers built ENIAC using 18,000 glowing glass vacuum tubes with zero moving gears—flipped purely by zipping electrons!',
        'ENIAC weighed as much as five elephants, glowed hot like a giant toaster, and had a team of six pioneering women programmers who wired its cables to solve physics puzzles in seconds instead of days.'
      ],
      q: 'Why do we call a computer mistake a "software bug"?',
      a: 'In 1947, engineers found a real moth stuck inside a relay switch of an early Harvard computer and taped it into their logbook!'
    },
    EP30b: {
      who: 'Tiny Sand Microchips & Moon Age',
      hook: 'Engineers print thousands of switches onto fingernail-sized silicon chips and link the first computer net!',
      title: 'Shrinking a Whole Room Onto Your Fingernail!',
      story: [
        'Hot glass tubes burned out like lightbulbs. Scientists discovered how to melt ordinary beach-sand silicon into pure crystals and print thousands of tiny switches onto one flat chip!',
        'Tough little microchip computers guided Apollo astronauts safely onto the Moon in 1969, while four university computers sent the very first message ("LO") across the baby internet!'
      ],
      q: 'How does your smartphone’s memory compare to the Apollo computer that landed on the Moon?',
      a: 'Your phone holds millions of times more memory—even one single family photo is bigger than the whole Apollo computer’s memory!'
    },
    EP31a: {
      who: 'The World Wide Web',
      hook: 'Glass light-cables and a billion microchips let Earth save more bits digitally than on all paper ever made!',
      title: 'Flashes of Light Under Every Ocean!',
      story: [
        'Hair-thin glass threads called fiber-optic cables stretched across the ocean floors, shooting laser flashes of information between continents.',
        'Around the year 2000, humanity crossed a quiet milestone: for the first time, computer chips and disks held more saved information than every clay tablet, library book, and movie reel in history combined!'
      ],
      q: 'Do most internet messages cross oceans via space satellites or undersea cables?',
      a: 'About 99% zip through garden-hose-sized fiber cables lying right on the bottom of the ocean—watched by curious sharks and crabs!'
    },
    EP31m: {
      who: 'Pocket Phones & Designer Cell',
      hook: 'Billions of pockets carry connected cameras and maps, while scientists boot a cell from computer-written DNA!',
      title: 'Two Worlds Meet: Chips Read and Write DNA!',
      story: [
        'Supercomputers shrank into smooth glass rectangles that fit in your pocket—packing cameras, GPS maps, and the world’s libraries together.',
        'That same era, biologists typed a million-letter bacterial DNA recipe on a computer, printed it chemically in bottles, and booted up a living, dividing cell—connecting Floor 1 (DNA) and Floor 4 (computers) directly!'
      ],
      q: 'What fun secret did the scientists hide inside that synthetic cell’s non-coding DNA?',
      a: 'They spelled out their own names and famous quotes using the DNA code letters!'
    },
    EP31b: {
      who: 'Video-Game Chips Learn to See',
      hook: 'Fast graphics chips practice on millions of photos—teaching computers to spot cats, dogs, and faces!',
      title: 'How Video-Game Chips Learned to Spot Kittens!',
      story: [
        'For 67 years, if you wanted a computer to spot a cat, you tried writing rules like "pointy ears + whiskers"—and every weird angle fooled it!',
        'In 2012, researchers wired video-game graphics chips (GPUs) into brain-inspired layers and let them practice on over a million labeled photos. By adjusting tiny connection weights after every mistake, the machine taught itself to recognize animals, cars, and handwriting!'
      ],
      q: 'Why were video-game chips so unexpectedly good at brain-style learning?',
      a: 'Drawing millions of screen pixels at once uses the exact same parallel math as updating millions of artificial nerve links!'
    },
    EP32a: {
      who: 'Story-Writing & Protein-Folding AI',
      hook: 'One learning design learns to chat, write code, and predict the 3D shapes of 200 million life proteins!',
      title: 'Solving Nature’s Origami Puzzle!',
      story: [
        'Inside your body, proteins fold up like intricate 3D origami cranes—and for 50 years, figuring out just ONE protein’s 3D shape in a lab could take a scientist years!',
        'Using an "attention" learning network (a Transformer), AlphaFold practiced on known structures and predicted the 3D shapes of all 200 million cataloged proteins across plants, bugs, germs, and people—giving doctors a free map of life’s tiny parts!'
      ],
      q: 'What does the "T" in "ChatGPT" actually stand for?',
      a: '"Transformer"—a network that pays attention to which words in a sentence connect to each other!'
    },
    EP32b: {
      who: 'Earth Today: Cells, Brains & Supercomputers',
      hook: 'Giant AI buildings link 100,000 chips—yet tiny microbes and animal brains still lead our living planet!',
      title: 'All Five Floors Humming Together Right Now!',
      story: [
        'Look around you today: warehouse-sized supercomputers link 100,000 chips with miles of cooling pipes to help design medicines and forecast storms.',
        'Yet here is the coolest surprise of our whole 68-stop adventure: all the world’s chips together still fire 15,000 times fewer signals each second than Earth’s animals—and 97 out of every 100 living cells on our blue planet are still tiny, hardworking bacteria! Every floor we met is still alive and working together—including YOU!'
      ],
      q: 'How much power does a warehouse supercomputer use compared with your 86-billion-cell brain?',
      a: 'A big AI building can use enough electricity for 20,000 homes—while your brain runs on half a banana an hour (20 watts)!'
    }
  };

  window.SI_KID_STORIES = { TRAILS: TRAILS, STOPS: STOPS };
})();
