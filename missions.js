const CATEGORY_ICONS = {
  'Architect': '🤖',
  'Maker': '🛠️',
  'AI': '🧠',
  'Physical': '⚽',
  'Culinary': '🍳',
  'Board Games': '🎲',
  'Music': '🎵',
  'Coding': '💻',
  'Arts': '🎨',
  'Reading': '📚',
  'Gardening': '🌱',
  'Languages': '🗣️',
  'Photography': '📷',
  'Finance': '💰'
};

const CATEGORIES_LIST = Object.keys(CATEGORY_ICONS);

const ALL_MISSIONS = [
  // --- ARCHITECT (8) ---
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🤖', title: 'Roblox Obby Builder', steps: ['Open Roblox Studio', 'Build a 5-stage Obby', 'Add basic Lua spawn scripting', 'Publish map privately'], output: 'A playable Roblox Obby link' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🏠', title: 'Minecraft Redstone Logic', steps: ['Open Minecraft', 'Build a 2x2 piston door', 'Connect redstone logically'], output: 'A working Redstone contraption' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🐍', title: 'Python Text Adventure', steps: ['Learn basic Python print/input statements', 'Design a 3-room text game map', 'Write the conditional logic', 'Playtest the game'], output: 'A playable Python command-line game' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🐱', title: 'Scratch Platformer', steps: ['Open Scratch', 'Add gravity block physics', 'Make a character jump across platforms', 'Implement a scoring system'], output: 'Completed Scratch game' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🏙️', title: 'LEGO City Planner', steps: ['Plan a city grid on paper', 'Build 3 distinct zones (residential, commercial, industrial)', 'Add roads and infrastructure'], output: 'Top-down photo of the LEGO city' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🌐', title: 'HTML/CSS Portfolio', steps: ['Setup code editor', 'Write HTML boilerplate', 'Style with CSS flexbox', 'Add your Avatar'], output: 'A responsive personal webpage' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '📐', title: 'Cardboard Skyscraper', steps: ['Collect cardboard', 'Measure identical structural columns', 'Build 3 floors stacked', 'Test weight capacity'], output: 'A stable physical structure' },
  { category: 'Architect', badgeClass: 'badge-architect', icon: '🏰', title: 'Digital Floorplan', steps: ['Open a room planner tool', 'Map out your bedroom exactly', 'Redesign where furniture goes', 'Export the 2D plan'], output: 'A highly accurate digital floorplan' },

  // --- MAKER (8) ---
  { category: 'Maker', badgeClass: 'badge-maker', icon: '🛠️', title: '3D Pen Sculpture', steps: ['Select a blueprint/idea', 'Build physical object using 3D pen', 'Record cinematic reveal video (10s)'], output: 'Physical 3D object & short cinematic' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '⚡', title: 'Robotics Assembly', steps: ['Take a DIY robotics kit', 'Assemble motor and chassis', 'Test battery connection'], output: 'Moving physical vehicle' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '📦', title: 'Cardboard Arcade Game', steps: ['Design mechanics on paper', 'Cut cardboard slots safely', 'Test playability', 'Decorate exterior'], output: 'Functioning cardboard arcade machine' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '🔌', title: 'Basic Soldering/Electronics', steps: ['Review safety rules', 'Solder or breadboard an LED to a battery', 'Add a switch mechanism', 'Test continuity'], output: 'A working electronic light circuit' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '🎬', title: 'Stop-Motion Animation', steps: ['Set up a static phone tripod', 'Take 50+ photos of moving objects', 'Compile frames', 'Add sound effects'], output: 'A 5-second stop-motion short film' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '🪵', title: 'DIY Birdhouse', steps: ['Measure and mark wood panels', 'Cut pieces safely', 'Assemble with glue or nails', 'Paint and waterproof'], output: 'A completed outdoor birdhouse' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '👕', title: 'Custom T-Shirt Design', steps: ['Sketch a logo', 'Cut out a stencil', 'Place over shirt and apply fabric paint', 'Let dry and iron'], output: 'Custom wearable clothing' },
  { category: 'Maker', badgeClass: 'badge-maker', icon: '🚀', title: 'Water Bottle Rocket', steps: ['Take a 2L plastic bottle', 'Add cardboard fins', 'Fill 1/3 with water, pump air', 'Launch outside safely'], output: 'A successful physics launch' },

  // --- AI (8) ---
  { category: 'AI', badgeClass: 'badge-ai', icon: '🧠', title: 'Face Recognition System', steps: ['Open PictoBlox / Quarky', 'Train AI with 3 faces', 'Trigger alert for unknown faces'], output: 'Working face detection camera script' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '💬', title: 'Chatbot Creation', steps: ['Use an AI block-coding platform', 'Create a bot that answers 5 specific questions', 'Test the conversation'], output: 'Interactive Chatbot' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '🎨', title: 'AI Image Prompt Engineering', steps: ['Open an AI Image Generator', 'Write 5 complex prompts using style modifiers', 'Upscale and save'], output: '3 high-quality AI generated art pieces' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '🎙️', title: 'Voice Assistant Script', steps: ['Use Scratch voice plugins', 'Recognize 3 specific commands', 'Map commands to actions', 'Test live'], output: 'Voice controlled application' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '🖐️', title: 'Teachable Machine Model', steps: ['Open Google Teachable Machine', 'Train vision model on Rock/Paper/Scissors signs', 'Export the model'], output: 'A trained AI classification model' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '📖', title: 'AI Story Co-Author', steps: ['Give an LLM a prompt', 'Steer the plot over 5 back-and-forth turns', 'Edit the AI output into a narrative'], output: 'A collaborative short story' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '🎼', title: 'AI Music Generation', steps: ['Use Suno/Udio', 'Write custom lyrics about a hobby', 'Generate song in 3 different genres', 'Save favorite'], output: 'An original AI generated MP3 track' },
  { category: 'AI', badgeClass: 'badge-ai', icon: '🔍', title: 'Machine Learning Data Set', steps: ['Take 30 pictures of cups', 'Take 30 pictures of bowls', 'Upload to a custom vision trainer', 'Log accuracy metrics'], output: 'A custom trained binary classifier' },

  // --- PHYSICAL (8) ---
  { category: 'Physical', badgeClass: 'badge-physical', icon: '⚽', title: 'Outdoor Active', steps: ['Go outside to park/field', 'Play football, horse riding, or go-karting', 'Interact with peers or family'], output: '60 minutes of elevated heart rate' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '🏃', title: 'Agility Course', steps: ['Set up 5 obstacles in garden', 'Time yourself completing the course 3 times', 'Try to beat your best time'], output: 'Completed physical challenge' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '🚴', title: 'Cycling Challenge', steps: ['Check bicycle tire pressure', 'Map out a 5km safe route', 'Cycle the route', 'Track time'], output: 'Completed 5km cycle ride' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '➰', title: 'Jump Rope Mastery', steps: ['Practice basic jump for 5 mins', 'Attempt double-unders', 'Record continuous 1-minute session'], output: 'Video of unbroken 1-minute jump rope' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '💪', title: 'Bodyweight Workout', steps: ['Do 3 sets of 10 pushups', 'Do 3 sets of 15 air squats', 'Hold a 30-second plank x3'], output: 'Completed workout log entry' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '🏊', title: 'Swimming Routine', steps: ['Visit local pool', 'Swim for 30 minutes continuously', 'Practice a new stroke or treading'], output: '30 minutes of aquatic exercise' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '🧘', title: 'Yoga & Flexibility', steps: ['Find a 20-min beginner Yoga video', 'Follow along with focus on breathing', 'Attempt to touch toes deeply at the end'], output: 'Increased flexibility and calm' },
  { category: 'Physical', badgeClass: 'badge-physical', icon: '🧗', title: 'Climbing/Bouldering', steps: ['Visit an indoor rock climbing gym', 'Map out 3 beginner V0/V1 routes', 'Climb to the top of all 3 safely'], output: 'Successfully sent 3 climbing routes' },

  // --- CULINARY (8) ---
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🍳', title: 'Perfect Scrambled Eggs', steps: ['Crack 3 eggs into a bowl', 'Add salt/pepper and whisk', 'Cook on low heat with butter, stirring constantly'], output: 'Fluffy scrambled eggs' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🥪', title: 'Gourmet Sandwich', steps: ['Select artisan bread', 'Layer protein, cheese, and crunchy veg', 'Add a custom sauce blend', 'Toast perfectly'], output: 'A photogenic sandwich' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🍹', title: 'Custom Mocktail', steps: ['Muddle fresh fruit', 'Mix with sparkling water or soda', 'Garnish with a slice of lemon/mint', 'Serve over ice'], output: 'A delicious customized drink' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🥗', title: 'Vinaigrette Dressing', steps: ['Mix 3 parts oil, 1 part vinegar', 'Add mustard, honey, salt, pepper', 'Whisk vigorously until emulsified', 'Toss a fresh salad'], output: 'Homemade salad dressing' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🍝', title: 'Pasta from Scratch (Sauce)', steps: ['Dice onions and garlic', 'Sauté in olive oil', 'Add crushed tomatoes and simmer for 20 mins', 'Boil pasta and combine'], output: 'Scratch-made pasta night' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🧁', title: 'Cupcake Baking', steps: ['Measure dry and wet ingredients exactly', 'Mix batter without overstirring', 'Bake until a toothpick comes out clean', 'Frost when cool'], output: 'A batch of fresh cupcakes' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🔪', title: 'Knife Skills Practice', steps: ['Review knife safety', 'Hold knife with pinch grip', 'Julienne a carrot', 'Dice an onion'], output: 'Perfectly prepped vegetables' },
  { category: 'Culinary', badgeClass: 'badge-culinary', icon: '🌮', title: 'Taco Tuesday Assembly', steps: ['Warm tortillas properly', 'Cook and season protein', 'Prepare 3 distinct toppings (salsa, guac, cheese)', 'Assemble beautifully'], output: 'A restaurant-quality taco platter' },

  // --- BOARD GAMES (8) ---
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '♟️', title: 'Chess Mastery: Openings', steps: ['Study the Italian Game or Queen\'s Gambit', 'Play 3 games focusing only on opening principles', 'Review mistakes'], output: 'Improved opening phase' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '🧩', title: 'Puzzle Architect', steps: ['Dump out a 500-piece puzzle', 'Sort edge pieces from center pieces', 'Complete the border first', 'Time completion'], output: 'A completed jigsaw puzzle' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '🃏', title: 'Card Trick Illusion', steps: ['Watch a tutorial for a basic sleight-of-hand card trick', 'Practice 20 times in a mirror', 'Perform for a family member seamlessly'], output: 'A successful magic performance' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '🎲', title: 'Game Designer', steps: ['Create a board game concept on paper', 'Use index cards for pieces and rules', 'Playtest with 1 person', 'Adjust rules based on feedback'], output: 'A working prototype of a new game' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '🎫', title: 'Deckbuilder Strategy', steps: ['Play a deckbuilding game (Dominion, Slay the Spire)', 'Commit to a specific synergy strategy early', 'Win a match adhering to the strategy'], output: 'A strategic victory' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '📜', title: 'Rulebook Explainer', steps: ['Read a manual for a complex new game', 'Summarize the rules to 3 bullet points per phase', 'Successfully teach it to someone else'], output: 'Flawless game moderation' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '⚔️', title: 'Tabletop RPG Setup', steps: ['Create a D&D character sheet', 'Roll stats and pick class/race', 'Write a 1-paragraph backstory', 'Prepare required dice'], output: 'A ready-to-play RPG character' },
  { category: 'Board Games', badgeClass: 'badge-boardgames', icon: '🏰', title: 'Eurogame Resource Management', steps: ['Play a resource management game (Catan, Ticket to Ride)', 'Track efficiency ratio of moves', 'Aim for alternative victory paths'], output: 'A high-scoring victory' },

  // --- MUSIC (8) ---
  { category: 'Music', badgeClass: 'badge-music', icon: '🎸', title: 'Chord Transitions', steps: ['Pick two guitar/piano chords you struggle with', 'Switch between them 50 times with a metronome', 'Increase BPM by 10'], output: 'Fluid chord transition muscle memory' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🎹', title: 'Learn a Melody', steps: ['Pick a famous 4-bar melody (Star Wars, Mario)', 'Find notes by ear or sheet music', 'Practice until played flawlessly 3 times in a row'], output: 'A memorized musical phrase' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🎧', title: 'Beat Production', steps: ['Open FL Studio / GarageBand / Soundtrap', 'Program a 4-to-the-floor drum beat', 'Add a hi-hat pattern and snare', 'Loop for 1 minute'], output: 'A custom drum loop' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🎤', title: 'Vocal Pitch Matching', steps: ['Play a random note on a piano app', 'Sing the note and record yourself', 'Check pitch against a tuner app', 'Achieve 5 perfect matches'], output: 'Improved vocal intonation' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🎵', title: 'Music Theory Basics', steps: ['Learn the C Major scale', 'Understand Whole, Whole, Half, Whole, Whole, Whole, Half', 'Construct the G Major Scale manually on paper'], output: 'A written breakdown of a musical scale' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🥁', title: 'Rhythm Reading', steps: ['Write out a sequence of quarter and eighth notes', 'Clap the rhythm while counting out loud', 'Perform flawlessly with a metronome'], output: 'A clapped rhythmic sequence' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🎼', title: 'Song Structure Analysis', steps: ['Listen to your favorite song', 'Write down the timestamps for Intro, Verse, Chorus, Bridge, Outro', 'Identify the main instruments used'], output: 'A mapped song structure' },
  { category: 'Music', badgeClass: 'badge-music', icon: '🎛️', title: 'Audio Mixing', steps: ['Take a raw vocal and instrument recording', 'Adjust volume faders so vocal sits on top', 'Add EQ to remove muddy bass', 'Export final mix'], output: 'A cleanly mixed audio track' },

  // --- CODING (8) ---
  { category: 'Coding', badgeClass: 'badge-coding', icon: '💻', title: 'Hello World+', steps: ['Install a new language (Node.js, Go, or Rust)', 'Write a program that prints Hello World', 'Make it ask for a name and print a personalized greeting'], output: 'A running CLI script' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '🐛', title: 'Bug Hunt', steps: ['Find an old project or scratch script that is broken', 'Use a debugger or print statements to trace variables', 'Fix the core logical error'], output: 'A patched program' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '🔄', title: 'Looping Logic', steps: ['Write a script to loop 1 to 100', 'Print "Fizz" on multiples of 3', 'Print "Buzz" on multiples of 5', 'Print "FizzBuzz" on both'], output: 'A working FizzBuzz algorithm' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '🌐', title: 'API Fetch', steps: ['Find a free public API (like Pokemon or Weather)', 'Write JS to fetch the data async', 'Print a specific datapoint to the console'], output: 'A successful JSON API response' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '🗄️', title: 'Local Storage Save', steps: ['Build a simple HTML counter button', 'Write JS to save the count to LocalStorage', 'Ensure count persists on page reload'], output: 'Persistent web state' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '📱', title: 'Responsive CSS Grid', steps: ['Create 6 div cards in HTML', 'Use CSS Grid to make them display 3-columns on desktop', 'Make them 1-column on mobile screens'], output: 'A responsive visual layout' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '⌨️', title: 'Regex Mastery', steps: ['Open Regex101.com', 'Write a regex to extract email addresses out of a text block', 'Verify it catches 5 test cases accurately'], output: 'A working Regular Expression' },
  { category: 'Coding', badgeClass: 'badge-coding', icon: '🐙', title: 'Git Version Control', steps: ['Initialize a local git repo', 'Make changes and commit them with a descriptive message', 'Push to a GitHub repository'], output: 'A successfully pushed commit history' },

  // --- ARTS (8) ---
  { category: 'Arts', badgeClass: 'badge-arts', icon: '🎨', title: 'Color Theory Wheel', steps: ['Draw a circle divided into 12 sections', 'Use only Red, Yellow, Blue paint/markers', 'Mix all secondary and tertiary colors manually'], output: 'A pure hand-mixed color wheel' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '✏️', title: '1-Point Perspective', steps: ['Draw a horizon line and 1 vanishing point', 'Draw 3 3D boxes floating in space', 'Shade sides according to a light source'], output: 'A mathematically accurate perspective drawing' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '🖼️', title: 'Still Life Sketch', steps: ['Arrange 3 objects on a table', 'Light them with a single lamp from one side', 'Sketch the objects, focusing on shadow shapes'], output: 'A realistic charcoal/pencil sketch' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '🎭', title: 'Character Sheet', steps: ['Invent an original character', 'Draw their face from front profile, side profile, and 3/4 angle', 'Note their key features'], output: 'A professional character reference sheet' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '🖌️', title: 'Watercolor Wash', steps: ['Tape down heavy paper', 'Wet the paper cleanly', 'Drop 2 colors onto the wet paper to watch them bleed', 'Let completely dry'], output: 'A seamless wet-on-wet watercolor background' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '📱', title: 'Digital Vector Art', steps: ['Open Illustrator, Figma or Inkscape', 'Trace a photo using the pen tool', 'Color block the vector shapes without outlines'], output: 'A crisp, scalable vector illustration' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '✂️', title: 'Collage Mastery', steps: ['Find 3 old magazines', 'Cut out 20 interesting shapes/textures', 'Arrange them creatively on paper and glue down', 'Draw over them with ink'], output: 'A mixed media collage' },
  { category: 'Arts', badgeClass: 'badge-arts', icon: '📝', title: 'Calligraphy Practice', steps: ['Using a brush pen or fountain pen', 'Write out the entire alphabet focusing on thick downstrokes and thin upstrokes', 'Write your name beautifully'], output: 'A page of refined calligraphy' },

  // --- READING (8) ---
  { category: 'Reading', badgeClass: 'badge-reading', icon: '📚', title: 'Chapter Sprint', steps: ['Sit in a quiet space without electronics', 'Read 2 full chapters of a fiction book uninterrupted', 'Write down the main plot progression'], output: 'Deep reading immersion' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '📰', title: 'Non-Fiction Deep Dive', steps: ['Read an article or book chapter on a complex real-world topic', 'Summarize the core argument in 3 sentences', 'Identify one bias in the text'], output: 'Critical analysis summary' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '📖', title: 'Speed Reading Practice', steps: ['Use a metronome set to 60bpm', 'Move your finger across textbook lines on every beat', 'Attempt to comprehend without subvocalizing'], output: 'Increased words-per-minute rate' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '📜', title: 'Poetry Analysis', steps: ['Read a classic poem (e.g. Frost, Dickinson)', 'Identify the rhyme scheme (AABB, ABAB, etc)', 'Identify 2 metaphors'], output: 'A detailed structural breakdown of poetry' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '🗣️', title: 'Read Aloud Oratory', steps: ['Pick a famous historical speech', 'Stand and read it aloud with dramatic pacing and inflection', 'Record audio to review delivery'], output: 'A powerful oral performance' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '📝', title: 'Vocabulary Expansion', steps: ['While reading, write down 5 words you don\'t fully know', 'Look up exact definitions', 'Write an original sentence using each word'], output: '5 newly acquired vocabulary words' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '🔎', title: 'Research Journal', steps: ['Pick a scientific topic', 'Find 3 peer-reviewed articles or verified sources', 'Compile the abstract findings into a notebook'], output: 'A synthesized research entry' },
  { category: 'Reading', badgeClass: 'badge-reading', icon: '💭', title: 'Book Review', steps: ['After finishing a book, open a doc/Goodreads', 'Write a 200 word review evaluating pacing, character, and theme', 'Rate out of 5 stars'], output: 'A published critical review' },

  // --- GARDENING (8) ---
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🌱', title: 'Seed Germination', steps: ['Soak seeds overnight', 'Place between damp paper towels in a ziplock bag', 'Check daily until taproots emerge'], output: 'Successfully sprouted seeds' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🪴', title: 'Repotting Ritual', steps: ['Identify a root-bound plant', 'Gently massage roots loose', 'Select a pot 2 inches wider and add fresh soil', 'Water thoroughly'], output: 'A healthier, repotted plant' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '💧', title: 'Pruning & Maintenance', steps: ['Inspect 3 plants for yellowing/dead leaves', 'Use clean shears to snip off dead weight', 'Check soil moisture levels with finger'], output: 'Optimized plant health' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🍅', title: 'Vegetable Prep', steps: ['Prepare a raised bed or deep pot', 'Mix in compost fertilizer', 'Plant tomato/herb seeds at proper depth', 'Label the dirt carefully'], output: 'A prepared vegetable patch' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🐛', title: 'Pest Identification', steps: ['Examine under leaves for aphids, mites, or gnats', 'If found, spray with neem oil solution', 'Isolate affected plants'], output: 'A pest-controlled garden sector' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🌿', title: 'Root Propagation', steps: ['Take a clean cutting from a pothos/mint plant below the node', 'Place cutting in a clear glass of water', 'Change water weekly until roots form'], output: 'A new cloned plant' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🗑️', title: 'Composting Setup', steps: ['Gather food scraps (no meat/dairy)', 'Mix with brown materials (cardboard/dry leaves)', 'Turn the compost bin to aerate'], output: 'Active organic decomposition' },
  { category: 'Gardening', badgeClass: 'badge-gardening', icon: '🌧️', title: 'Rainwater Harvesting', steps: ['Set up a clean bucket outside before a storm', 'Collect rainwater', 'Use it to bottom-water sensitive houseplants'], output: 'Eco-friendly hydration' },

  // --- LANGUAGES (8) ---
  { category: 'Languages', badgeClass: 'badge-languages', icon: '🗣️', title: 'Conversation Starter', steps: ['Learn how to say Hello, My name is, How are you, and Goodbye in a target language', 'Practice speaking aloud to a mirror completely fluidly'], output: 'A memorized introductory flow' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '📱', title: 'App Sprint', steps: ['Open Duolingo/Babbel', 'Complete 3 complete stages focusing on no mistakes', 'Review the words you missed explicitly on paper'], output: 'Completed language sprint' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '🍿', title: 'Immersion Media', steps: ['Watch an episode of a show in target language', 'Turn ON subtitles in the target language (NOT your native language)', 'Write down 3 new phrases heard'], output: 'Active listening immersion' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '📝', title: 'Conjugation Drilling', steps: ['Pick a common irregular verb', 'Write out its present, past, and future tense conjugations 5 times each', 'Test yourself verbally'], output: 'Internalized verb structures' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '🎧', title: 'Shadowing Technique', steps: ['Listen to a native speaker audio clip (10 seconds)', 'Immediately repeat it mimicking the exact accent and speed', 'Do this 10 times'], output: 'Improved phonetic accent' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '✍️', title: 'Daily Journal Entry', steps: ['Write a 5-sentence summary of your day completely in the target language', 'Use Google Translate ONLY to check work, not write it'], output: 'A foreign language diary entry' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '🃏', title: 'Flashcard Mastery', steps: ['Open Anki or paper flashcards', 'Review 50 flashcards completely', 'Rate honesty (hard/easy) to optimize the spaced repetition algorithm'], output: 'A cleared Anki deck queue' },
  { category: 'Languages', badgeClass: 'badge-languages', icon: '💬', title: 'Native Exchange', steps: ['Join a language discord or use HelloTalk app', 'Send 5 text messages in target language to a native speaker', 'Correct any errors they point out'], output: 'Real-world interaction' },

  // --- PHOTOGRAPHY (8) ---
  { category: 'Photography', badgeClass: 'badge-photography', icon: '📷', title: 'Rule of Thirds', steps: ['Turn on the 3x3 grid on your camera/phone', 'Take 5 pictures placing the subject strictly on intersection points', 'Ensure horizon is level'], output: 'Correctly composed photos' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '☀️', title: 'Golden Hour Portrait', steps: ['Go outside 45 mins before sunset', 'Position subject with the sun behind them (backlighting)', 'Expose for the face, capture a warm portrait'], output: 'A cinematic golden hour shot' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '🌑', title: 'Low Light Long Exposure', steps: ['Use a tripod', 'Set camera/pro-app shutter speed to 2+ seconds', 'Capture moving car trails or water flow'], output: 'A sharp, painted-with-light exposure' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '🔍', title: 'Macro Texture', steps: ['Find extreme textures (leaf veins, fabric thread, rust)', 'Get as close as focus allows', 'Lock focus and enhance contrast post-shoot'], output: 'A detailed macro abstract' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '📐', title: 'Leading Lines', steps: ['Find a path, fence, or architectural structure', 'Frame the shot so the lines drag the eye directly to a specific subject', 'Snap the photo'], output: 'A photo with immense depth' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '🎞️', title: 'Editing: Color Grading', steps: ['Open a raw photo in Lightroom/Snapseed', 'Adjust White Balance, then use the Tone Curve', 'Add a split tone (blue shadows/warm highlights)', 'Export'], output: 'A professionally color-graded image' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '👤', title: 'Candid Street', steps: ['Go to a busy public area', 'Wait for a subject to enter "the frame"', 'Capture a candid moment of daily life discreetly'], output: 'A journalistic street shot' },
  { category: 'Photography', badgeClass: 'badge-photography', icon: '💡', title: 'Hard Light vs Soft Light', steps: ['Take a photo of an object under a direct, harsh bulb', 'Take a photo of the same object next to a window (indirect)', 'Compare the shadow falloff'], output: 'A completed lighting study' },

  // --- FINANCE (8) ---
  { category: 'Finance', badgeClass: 'badge-finance', icon: '💰', title: 'Budget Allocation', steps: ['Open a spreadsheet', 'List all monthly income', 'Subtract fixed expenses and savings', 'Allocate remainder to specific envelopes (food, fun)'], output: 'A zero-based budget' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '📈', title: 'Compound Interest Math', steps: ['Use an online calculator', 'Calculate how much $100/month grows to in 40 years at 7% return', 'Compare to keeping it under a mattress'], output: 'A mathematical proof of investing' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '🛒', title: 'Price Comparison Unit', steps: ['Find 3 staple items (e.g. rice, milk)', 'Calculate price per ounce/gram across 2 different brands', 'Determine the true cheapest option'], output: 'An economic shopping assessment' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '🏦', title: 'Understanding Credit', steps: ['Research how a credit score is calculated (Payment history, Utilization, Age)', 'Write a 1-page summary on how to avoid bad debt'], output: 'Financial literacy summary' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '📊', title: 'Mock Stock Portfolio', steps: ['Pick 3 companies you use daily (e.g. Apple, Disney)', 'Look up their ticker symbol and current stock price', 'Pretend to buy $100 of each and track for a week'], output: 'A mock investment tracker' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '🛡️', title: 'Emergency Fund Plan', steps: ['Calculate your bare-minimum monthly living cost', 'Multiply by 3', 'Create a roadmap to save that exact dollar amount'], output: 'A 3-month security roadmap' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '📝', title: 'Taxes 101', steps: ['Research marginal tax brackets vs flat tax', 'Determine your estimated tax bracket', 'Calculate mock tax on a hypothetical $50k income'], output: 'Completed tax calculation' },
  { category: 'Finance', badgeClass: 'badge-finance', icon: '⏳', title: 'Delay Gratification', steps: ['Find something you want to buy right now', 'Put it on a 7-day "Wait List"', 'Review list after 7 days to see if the impulse faded'], output: 'A successfully deterred impulse purchase' },
];
