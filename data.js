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

      // ── 6 ── LIGHT & SHADOW ───────────────────────────────────────────
      {
        id: 'sunny-spot-detectives',
        title: 'Sunny Spot Detectives',
        concept: "Moving Light & Earth's Rotation",
        theme: 'light-shadow',
        materials: [
          'A sunny window',
          'Masking tape or chalk',
          'Paper and a pencil',
          'A clock or phone timer',
        ],
        script: `Agent alert! The Sunbeam Family is visiting your home today! They travelled 150 million kilometres from the sun just to peek through your window. When they arrive, they leave glowing golden patches on your floor. But here is the mystery: the Sunbeam Family NEVER stays still! They are explorers, always creeping somewhere new. If you mark exactly where a sunny patch is right now and come back in 15 minutes — will it still be there? Or will it have moved to a new spot? Your mission is to TRACK the Sunbeam Family. Place your tape, set your timer, and investigate. Where do they go?`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Step into the sunny spot! Is it warm or cool on your feet?',
              'Make a shadow inside the sunny patch!',
              'Come back later — is the sunny spot in the same place, or did it move?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Trace the outline of the sunny patch with tape. Note the exact time.',
              'Come back in 15 minutes — how far has it moved? Which direction?',
              'Can you predict where it will be in another 15 minutes before checking?',
            ],
          },
        },
        physicalActivity: 'Find a sunny patch on the floor or wall. Carefully outline it with tape. Write the time on a slip of paper beside it. Come back every 15 minutes and trace again — compare how far the patch has traveled and in which direction.',
        explanation: "The sun seems to move because Earth is spinning! As our planet rotates, the angle sunlight enters through windows slowly changes. Sunny patches creep across the floor all day — they are nature's own clock!",
        extension: 'Check your sunny patch every hour for three hours. Draw a simple map of its journey. Can you predict exactly where it will be before you check?',
      },

      // ── 7 ── COUNTING & GROUPING ──────────────────────────────────────
      {
        id: 'great-sock-sort',
        title: 'The Great Sock Sort',
        concept: 'Sorting & Grouping',
        theme: 'counting-grouping',
        materials: [
          'A pile of 10 to 14 mixed socks from the laundry',
        ],
        script: `TORNADO ALERT! A terrible sock tornado hit the drawer last night and now all the socks are completely mixed up! Blue socks, stripy socks, tiny baby socks, big grown-up socks — all tumbled together in one confused pile. The socks are very sad! Each sock is missing its partner. A sock family is two socks that match — same colour, same size, same pattern! Can you dig through the pile, find all the sock families, and reunite them? And here is your bonus challenge: once you have found every family, COUNT how many pairs you made. How many sock families live in this house? Ready, sock detective? Go!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Find a blue sock! Now find its matching partner!',
              'Put the matching socks together — great detective work!',
              "How many pairs did we make? Let's count together: 1, 2, 3...",
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Sort ALL the socks by colour first — how many colour groups do you get?',
              'Now sort them again by size. Do you get the same number of groups?',
              'Which sorting rule — colour, size, or pattern — gives the most groups?',
            ],
          },
        },
        physicalActivity: 'Dump a laundry basket of mixed socks on the floor. Sort into matched pairs and count the total. Then challenge: re-sort all of them by colour only, then by size only. Notice how the same socks give different groupings depending on the rule!',
        explanation: 'Sorting means grouping things by a shared rule. Counting pairs means counting by 2s. The same objects can be organised many different ways depending on the rule you choose — this is how databases and libraries are built!',
        extension: 'Sort the socks three ways at once: colour, size, AND pattern. Which method creates the most groups? Which gives the fewest?',
      },

      // ── 8 ── COUNTING & GROUPING ──────────────────────────────────────
      {
        id: 'royal-share-out',
        title: 'The Royal Share-Out',
        concept: 'Equal Sharing & Division',
        theme: 'counting-grouping',
        materials: [
          '10 to 15 small snacks — grapes, raisins, or crackers',
          'Two small plates or bowls',
        ],
        script: `Hear ye, hear ye! Welcome to Counting Kingdom! The Royal Chef has a big pile of grapes and must split them PERFECTLY between Prince Pip and Princess Pearl. The royal rule is strict: both royals must receive EXACTLY the same amount. Not one more, not one less! If Pearl gets more, Pip will be very sad. Can YOU be the Royal Distributor today? The magic move is: one for Pip, one for Pearl, one for Pip, one for Pearl — all the way until the pile is gone! But what if one grape is left over at the very end? What should the Royal Distributor do with it? That is today's royal puzzle!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Give one to THIS plate, one to THAT plate. Keep going!',
              'Are both plates the same now? Count them together!',
              'Is it fair? Does each royal have the same amount?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Count the total snacks first. If there are 10, how many will each royal get?',
              'Try 11 snacks — does it work out evenly? What is left over?',
              'Now share among THREE royals using three plates. Which totals divide perfectly?',
            ],
          },
        },
        physicalActivity: 'Place 10 to 14 small snacks in a pile. Distribute them one at a time, alternating between two plates. Count each plate at the end and compare. Discuss what to do with any leftover. Then try sharing among three plates!',
        explanation: 'Sharing equally is how division works! One-for-you one-for-me divides by 2. Any leftover is called a remainder. Ten divided by 2 gives 5 each with no remainder. Eleven gives 5 each with 1 left over!',
        extension: 'Try the royal share-out with three plates. Use 9, 10, and 11 snacks. Which total divides perfectly with nothing left over?',
      },

      // ── 9 ── SHAPES & PATTERNS ────────────────────────────────────────
      {
        id: 'zigzag-pattern-road',
        title: "Zigzag's Pattern Road",
        concept: 'Patterns & Sequences',
        theme: 'shapes-patterns',
        materials: [
          'Six to ten small items of two different types',
          'For example: spoons and forks, toy cars and blocks, or shoes and books',
        ],
        script: `Zigzag the Zebra is building the most beautiful road in the jungle! But it is not just any road — it follows a SECRET PATTERN. Every step goes: spoon, fork, spoon, fork, spoon, fork! Once you know the rule, you can predict what comes next! Zigzag needs road builders today. Can you lay out the items and keep the pattern going all the way to the end? And here is the real challenge: can you invent your OWN secret pattern using different items? Maybe big, small, big, small? Or red, blue, green, red, blue, green? Once you build it, hide the last two pieces and see if your partner can figure out what goes there. Ready, pattern builder?`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Spoon... fork... spoon... what comes next? YOU put it down!',
              'Point along the whole road — spoon, fork, spoon, fork!',
              'Can you copy my pattern using completely different toys?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Make a pattern using THREE kinds of objects instead of just two.',
              'Hide the last item and ask your partner to guess what it must be.',
              'Can you make a pattern using SIZE — big, small, big, small — instead of type?',
            ],
          },
        },
        physicalActivity: 'Line up items in an AB pattern: fork, spoon, fork, spoon. Have the child continue it, then hide the last two and ask what comes next. Swap — the child builds a secret pattern for you to continue. Try an ABC pattern with three object types!',
        explanation: 'A pattern is a rule that repeats. The repeating part is called the unit. AB patterns repeat two things; ABC patterns repeat three. Spotting and extending patterns is the very first step toward algebra and coding!',
        extension: 'Make a body-movement pattern: clap, stomp, clap, stomp. Or: jump, turn, clap, jump, turn, clap. Can your partner copy the full pattern from start to finish?',
      },

      // ── 10 ── SHAPES & PATTERNS ───────────────────────────────────────
      {
        id: 'bridge-builders',
        title: 'The Bridge Builders',
        concept: 'Shapes, Structure & Strength',
        theme: 'shapes-patterns',
        materials: [
          'Two stacks of books as bridge supports',
          'Several sheets of cardstock or thin cardboard',
          'Small toys to cross the bridge',
        ],
        script: `The Tiny Toy Village has a crisis! A river runs right through the middle of town — which is actually the gap between these two stacks of books — and the toys cannot cross! They need a BRIDGE. But bridges must be STRONG. A floppy flat piece of paper just bends and drops everyone in the river! Splash! Engineers know a secret: the way you fold and shape materials makes them much stronger. A flat paper is weak... but fold it and something amazing happens! Today YOU are the engineers of Tiny Toy Village. Your mission: build a bridge that actually holds your toys without bending. Let the engineering begin!`,
        interactions: {
          age3: {
            label: 'For your 3-year-old',
            prompts: [
              'Is your flat paper bridge strong or wobbly? Push it gently — what happens?',
              'Put one toy on. Did it hold? Try adding another one!',
              'Now fold the paper and try again — is it stronger this time?',
            ],
          },
          age5: {
            label: 'For your 5-year-old',
            prompts: [
              'Why does folding make the paper stronger? What is different about it?',
              'Try an accordion fold vs. a single fold — which holds more toys?',
              'Can you engineer a bridge that holds five toys without bending at all?',
            ],
          },
        },
        physicalActivity: 'Stack 2–3 books on each side about 15 cm apart. Lay a flat sheet of cardstock across as a bridge. Test with a toy — it bends! Now fold the cardstock accordion-style (like a fan) and lay it across. Add toys one at a time and count how many it holds before bending.',
        explanation: 'Flat paper bends because force pushes straight down through it. Accordion folds create ridges that redirect force sideways along the paper. This is why corrugated cardboard is so strong — and why bridge beams have special I-shapes!',
        extension: 'Use only five pencils to build a bridge. Which arrangement is strongest — all laid parallel, or some crossing each other like an X?',
      },

    ],
  },
]
