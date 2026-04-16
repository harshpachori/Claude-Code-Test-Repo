// Story-Based Learning Module — Data
// To add a new module: push a new object into MODULES array.
// WARNING: Never rename module.id or story.id after deployment — they are localStorage keys.

const THEME_COLORS = {
  'motion-speed':      '#f97316',
  'water-floating':    '#0ea5e9',
  'light-shadow':      '#eab308',
  'counting-grouping': '#22c55e',
  'shapes-patterns':   '#a855f7',
}

const THEME_LABELS = {
  'motion-speed':      'Motion & Speed',
  'water-floating':    'Water & Floating',
  'light-shadow':      'Light & Shadow',
  'counting-grouping': 'Counting & Grouping',
  'shapes-patterns':   'Shapes & Patterns',
}

const MODULES = [
  {
    id: 'science-adventures-1',
    title: 'Science Adventures',
    description: 'Explore motion, water, light, counting, and shapes through 10 hands-on stories using everyday household items.',
    icon: '🔬',
    stories: [

      // ── 1 ── MOTION & SPEED ──────────────────────────────────────────
      {
        id: 'rolling-race',
        title: 'The Rolling Race',
        concept: 'Motion & Speed',
        theme: 'motion-speed',
        materials: [
          'A hardcover book (for the ramp)',
          'A small ball — marble, ping-pong ball, or bouncy ball',
          'A larger ball — tennis ball or an orange',
          'A smooth floor or table to roll on',
        ],
        script: `Once upon a time, two balls had a big argument — who was the faster roller? Big Bruno the tennis ball and Little Leo the marble both wanted to win. They found a ramp — a big book leaning against the sofa — and agreed: one race decides it all! Will Bruno win because he is bigger? Or Leo because he is smaller? Nobody knows until we try! Place both balls at the top of the ramp. Count down together: three, two, one — let go! Watch closely — who zooms to the bottom first? Try three races in a row. Is the winner always the same?`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Point to the BIG ball. Now point to the SMALL ball.',
              'Which one do YOU think will win? Point to it!',
              'Let go! Did it roll all the way? Hooray!',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Which ball do you predict will roll faster, and why?',
              'What happens if we make the ramp steeper — does it change who wins?',
              'Were you right? What surprised you?',
            ],
          },
        },
        physicalActivity: 'Lean a hardcover book against a sofa or wall to make a ramp. Each child picks a ball. Hold both balls at the top of the ramp together, count down from 3, then release at the same time. Race three times and keep score!',
        explanation: 'Both balls roll because gravity pulls them down the slope. The winner depends on weight, size, and smoothness. Round things roll well — that is why wheels are round!',
        extension: 'Try rolling a crayon, a block, and a sock down the ramp. Which rolls best? Why does shape matter?',
      },

      // ── 2 ── MOTION & SPEED ──────────────────────────────────────────
      {
        id: 'falling-friends',
        title: 'The Falling Friends',
        concept: 'Gravity & Air Resistance',
        theme: 'motion-speed',
        materials: [
          'One sheet of paper',
          'A hardcover book',
        ],
        script: `Meet Penny the paper and Harry the heavy book! They are having a jumping contest from the edge of the table. Penny says: "I will win — I am light and floaty!" Harry says: "No way — I am heavy so I will zoom down fast!" Hmm, who is right? Let us drop them at the exact same time and see! Now here is the twist — what if we scrunch Penny up into a tiny paper ball first? Will scrunchy Penny fall faster or slower? You are the scientists today. Make your prediction first — then let us find out together!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Scrunch the paper into a ball — squeeze it tight! How does it feel?',
              'Drop both at the same time! Which one landed first?',
              'Is the paper ball heavy or light? Feel it in your hand!',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Predict: will flat paper or a paper ball fall faster?',
              'Why do you think the flat paper falls so slowly?',
              'What changed about the paper when you scrunched it up?',
            ],
          },
        },
        physicalActivity: 'Stand safely on a chair or step. Hold a flat sheet of paper in one hand and a book in the other. Drop both at the exact same time. Observe! Then crumple the paper into a tight ball and drop again alongside the book. Compare the two results.',
        explanation: 'Gravity pulls everything down at the same rate. But flat paper has a large surface that catches air, slowing it down. Scrunching reduces that surface — less air resistance means it falls faster. This is why parachutes work!',
        extension: 'Make a tiny parachute: tie a small toy to a circle of paper with four strings. Does it fall slower than dropping the toy alone?',
      },

      // ── 3 ── WATER & FLOATING ─────────────────────────────────────────
      {
        id: 'captain-cork',
        title: 'Captain Cork and the Sinking Stone',
        concept: 'Floating & Sinking',
        theme: 'water-floating',
        materials: [
          'A large bowl filled with water',
          'A cork or bottle cap',
          'A small stone or coin',
          'A leaf, a grape, and a piece of foam — or whatever you can find',
        ],
        script: `Welcome aboard! I am Captain Cork, and I live on the water! I bob up and down all day — it is so wonderful! But my friend Captain Stone always goes straight to the bottom. Plop! He does not mind — he loves it down there. Today we are exploring a new ocean together — which is actually your big bowl of water! We brought along some new friends: a leaf, a grape, a coin, and something YOU pick from the kitchen! But before anyone jumps in, I need YOUR help as my scientist. Look at each item — will it float like me, or sink like Captain Stone? Make your guess, then drop it in!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Pick up the stone. Is it heavy or light in your hand?',
              'Drop it in! Did it float or sink? Point and tell me!',
              'Now the cork — float or sink? Were you right?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Before each item: predict float or sink — and say why you think so.',
              'After testing all items: sort them into two groups — floaters and sinkers.',
              'What do all the floaters have in common?',
            ],
          },
        },
        physicalActivity: 'Fill a large bowl with water. For each item, first predict (thumbs up = float, thumbs down = sink), then gently drop it in and observe. After testing everything, group results into floaters and sinkers on the table beside the bowl.',
        explanation: 'Objects float when they are less dense than water — lighter for their size. Heavy compact things sink. Shape matters too — the same lump of clay that sinks as a ball can float when shaped into a boat!',
        extension: 'Shape a piece of aluminum foil into a tiny boat. Load it with pennies one at a time. How many can it hold before it sinks?',
      },

      // ── 4 ── WATER & FLOATING ─────────────────────────────────────────
      {
        id: 'wallys-water-journey',
        title: "Wally's Water Journey",
        concept: 'Volume & Container Shapes',
        theme: 'water-floating',
        materials: [
          'A large cup or jug',
          'A small narrow cup',
          'A wide shallow bowl',
          'Water',
        ],
        script: `Wally the water drop lives in a big cup with all his thousands of friends — splash, splash, splash! One day Wally hears about a tiny apartment in the small cup across the room. "Let us all move!" says Wally. But his friends are worried. "We are SO many — will we all fit in that tiny place?" The big cup is like a mansion and the small cup is like a cozy little cottage. What do you think happens when we pour everyone from the mansion into the cottage? Will they all squeeze in and be cozy? Or will some water drops have to wait outside? You are the moving crew today — let us find out!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Which cup is BIG? Which is small? Show me with your hands!',
              'Pour very slowly... watch the water rise up and up!',
              'Uh oh — what happened? Where did the extra water go?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Predict: will ALL the water fit in the small cup?',
              'Now pour from the small cup into the wide bowl. What do you notice?',
              'Is there MORE water in the big cup — or is it the same amount?',
            ],
          },
        },
        physicalActivity: 'Fill a large cup with water. Over a bowl, slowly pour it into the small cup and observe. Then pour from the small cup into the wide shallow bowl. Notice how the water looks totally different — high and narrow vs. wide and shallow — even though it is the same water!',
        explanation: 'Water takes the shape of any container, but the total amount stays exactly the same. High in a narrow cup or spread wide in a bowl — it is still the same water. Scientists call this conservation of volume!',
        extension: 'Use a spoon to transfer water one spoonful at a time. How many spoonfuls fill the small cup? How many fill the big cup? Write the numbers down!',
      },

      // ── 5 ── LIGHT & SHADOW ───────────────────────────────────────────
      {
        id: 'shadow-zoo',
        title: 'The Shadow Zoo',
        concept: 'Light & Shadows',
        theme: 'light-shadow',
        materials: [
          'A flashlight or phone torch',
          'A white wall or a hanging white bedsheet',
          'Your hands!',
        ],
        script: `Shhhh — can you hear that? The Shadow Zoo is opening tonight! This is the most magical zoo in the world. You do not need tickets or a map — just your HANDS and a light! Shadow animals live only in the dark. When light shines from behind you, your hands make mysterious creatures appear on the wall! There is Shadow Dog, Shadow Bunny, Shadow Bird! But tonight the zoo needs NEW animals — strange creatures no one has ever seen before. And here is the big mystery: when you move your hands CLOSER to the flashlight, does your shadow animal grow bigger or get smaller? You are the Shadow Zookeeper — let us find out!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Can you make your shadow HUGE? Now make it tiny!',
              'Point to the shadow bunny on the wall!',
              'Can you make your shadow wave hello to me?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Move your hands closer to the light — what happens to the shadow?',
              'Why does the shadow grow bigger when you are closer to the light?',
              'Can you overlap two hand shadows to make a completely new animal?',
            ],
          },
        },
        physicalActivity: 'Dim or darken the room. Shine a flashlight at a blank wall from about 1 metre away. Make animal shapes with your hands between the light and the wall. Then slowly move your hands closer to the flashlight and farther away — observe how the shadow size changes each time.',
        explanation: 'Shadows form when objects block light. Light travels in perfectly straight lines and cannot bend around things. Move closer to the light source and you block a bigger cone of light — making a much larger shadow on the wall!',
        extension: 'Set up two flashlights from different angles. What happens to your shadow when two lights shine on you at once? Can you make a shadow with no hard edges?',
      },

      // ── Stories 6–10 added in Chunk 2 ──

    ],
  },
]
