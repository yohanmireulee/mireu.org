export const projects = [
  {
    "slug": "timeline",
    "title": "Timeline Pro and Sidekick",
    "blurb": "A day planner for the iPhone Duo, and a desk screen to go with it",
    "course": "DESN 263 App Design and DESN 395 Senior Capstone",
    "paras": [
      "Timeline Pro is a day planner I designed for the iPhone Duo in App Design, and the Timeline Sidekick is a desk screen I built to go with it for my senior capstone. I keep the big stuff in Calendar and my tasks in Reminders, but neither one tells me how long anything takes. Ten tasks could be an hour or an all-nighter, and a list doesn't tell you which. In Timeline Pro every task is a block, and the size of the block is how long it takes, so you can see how packed your day is before you read a single word.",
      "You only type when you make a task. After that it's all dragging blocks out of the Task Bin, where the stuff you do every week lives, and anything you don't get to goes into the Carryover bin for tomorrow. Blocks snap into place or bounce back if they don't fit, the editing tools stay hidden until you tap Edit, and a red line marks the current time with everything before it faded out. It reads your Calendar and Reminders but never writes to them, and there's no account or cloud behind any of it. Before designing anything I talked to a few people about how they plan their day, and the Live Notification on the Lock Screen, Magnetic Linking and the Carryover bin all came out of those conversations.",
      "I started out designing for the regular iPhone. Then the iPhone Duo came out mid-semester, so I preordered one and moved the whole design over. The Duo has four ways to hold it, so the app has four layouts: closed for a quick check on the cover screen, open for planning, sideways with the month on one screen and the day on the other, and tent mode, which sits on your desk and only shows the next few hours. The first Duo version meant rebuilding all 33 iPhone screens for every pose, 114 screens in all. Thankfully most of that was copy, paste and adjust. Everything was built in Figma on top of Apple's iOS 27 kit, with variables so dark mode is the same design with one setting flipped.",
      "The catch is that Timeline Pro lives on my phone. Every time I check what's next I unlock my phone, and five minutes later I'm watching YouTube Shorts. So for my capstone I built a screen that keeps my day on my desk, kind of like tent mode but all day long. The Sidekick is a 14.5 inch touchscreen at 2560 by 720, run by a Raspberry Pi 5 that syncs with my iPhone over Bluetooth, with no server and no account, and the whole thing runs off one USB-C cable. Since the screen is so long and thin, time runs sideways like a ruler. It shows about five hours around right now, so even a 30-minute block has room for a title, and the scroll bar along the bottom doubles as a map of the whole day. If you swipe ahead, it slides back to now after 15 seconds. It uses Inter instead of SF Pro, since Apple's license only allows SF Pro on Apple devices.",
      "Before the final design I printed a simpler version in brass PLA on my Bambu Lab H2D, so I could test the screen, the electronics and the software on my desk. The final design is oiled walnut and brass with a cork base. The screen tilts back on a tension hinge, and everything inside is held together with real screws, threaded inserts and standoffs, so it could actually be built. There are no vents either, since the Pi barely breaks a sweat running a calendar. I modeled and rendered the whole thing in Blender. Drag the model on this page to look around, or use the Explode slider to take it apart."
    ],
    "software": [
      "Figma",
      "FigJam",
      "Blender",
      "Bambu Studio"
    ],
    "tileVideo": "assets/tiles/timeline.mp4",
    "videos": [
      {
        "label": "Timeline Pro walkthrough",
        "src": "walkthrough.mp4",
        "poster": "walkthrough.webp",
        "w": 1920,
        "h": 1080
      },
      {
        "label": "Sidekick showcase",
        "src": "sidekick.mp4",
        "poster": "sidekick.webp",
        "w": 1920,
        "h": 1080
      }
    ],
    "rows": [
      [
        1
      ],
      [
        2,
        3,
        4
      ],
      [
        5
      ],
      [
        6
      ],
      [
        7,
        8
      ],
      [
        9
      ],
      [
        10,
        11
      ],
      [
        12,
        13
      ]
    ],
    "view": {
      "model": "sidekick.glb",
      "yaw": -32,
      "pitch": 16,
      "zoom": 1,
      "explode": true,
      "explodeScale": 0.6,
      "exposure": 1
    }
  },
  {
    "slug": "disposable-by-design",
    "title": "Disposable by Design",
    "blurb": "A 3D visual essay about things built not to be fixed",
    "course": "DESN 345 Design III",
    "paras": [
      "The brief for Project Four was a visual essay. I picked planned obsolescence, but not the conspiracy version where things are rigged to die early. I mean the much more common kind, where a product is built so that buying a new one is cheaper than fixing it. The site takes five things most people own (an iPhone 18 Pro, a 2019 MacBook Air, a front-load washer, an LG French-door fridge and a Tesla Model Y) and takes each one apart layer by layer. Each important part gets a card that tells you what it costs and how it could be fixed, and the essay ends with three demands: make it open with a screwdriver, sell the parts and the manual, and put a repair score on the price tag.",
      "Most of the project, easily three quarters of my time, went into the models. I built all five in PTC Onshape, working from iFixit teardown photos, CT scans and published dimensions so the parts inside sit where they really sit: the logic board, battery and Taptic Engine in the iPhone, the fan, heat sink and pull-tab battery in the MacBook Air, the welded tub and bearings in the washer, the sealed refrigerant loop in the fridge, and the castings and structural battery pack in the Model Y. Each model had to look right when it was closed and still make sense once it was pulled apart. From Onshape I brought everything into Blender for materials and texturing, then exported it all to glTF and compressed the files so the whole essay still loads on a phone.",
      "The site is plain JavaScript and three.js with no framework. Scrolling is step-locked, so each scroll, swipe or arrow press moves exactly one step and every card lines up with one part. The selected part gets an orange outline while everything else fades back, and the camera refits itself to the exploded object so nothing slides off the edge of a phone screen. The ocean behind it all is a single shader adapted from Alexander Alekseev's Seascape. The phone and the laptop even have their screens on, showing the design philosophy page of this site.",
      "Every number on the site is cited, from Apple's own repair prices and environmental reports to the EPA, Germany's environment agency and iFixit's teardowns, and some of what I believed going in turned out to be wrong. Tesla's giant rear casting, for example, is actually cheaper to repair than a conventional steel body, so I rewrote that section around it. It showed me that repairability really is a design choice, and that made the foam-filled battery pack sitting right next to it look even worse. Click any of the objects on this page to open it in the essay."
    ],
    "software": [
      "PTC Onshape",
      "Blender",
      "three.js"
    ],
    "tileVideo": "assets/tiles/disposable-by-design.mp4",
    "rows": [
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        6,
        7,
        8
      ]
    ],
    "view": {
      "orbit": "disposablebydesign/"
    }
  },
  {
    "slug": "kessler",
    "title": "Kessler",
    "blurb": "An arcade game about cleaning up Earth's orbit",
    "course": "DESN 172 Game Design",
    "paras": [
      "The final project for Game Design was a 2D digital game about a contemporary issue, and I picked space junk. In 1978, NASA scientists Donald Kessler and Burton Cour-Palais warned that once low Earth orbit gets crowded enough, one collision scatters debris that causes more collisions, until some orbits become too dangerous to use. That chain reaction is now called the Kessler syndrome, and with over 4,000 satellites launched in 2025 alone, it's not really hypothetical anymore.",
      "In Kessler you're a contractor hired to clean up orbit. You steer a small ship with the mouse, thrust with the spacebar, and hold left click to fire a laser. There are three ways to get rid of junk: burn it with the laser, shove it past the orange outer ring with your engine flame, or push it down into Earth so it burns up in the atmosphere. Every piece pays, and you finish a contract by hitting the level's cash target. The problem is everything else up there. Damaging a working satellite costs you money, and touching the International Space Station in any way ends the mission on the spot. There are five levels, and each one adds more junk and more satellites.",
      "Everything starts out on rails, riding a fixed circular orbit until something knocks it loose. From then on real gravity takes over, so a careless shove can send a piece spiraling into the atmosphere or straight into the ISS. When two pieces hit each other hard enough they break into smaller shards, which is basically the Kessler effect on a small scale. If you get sloppy, the mess grows faster than you can clean it up. My first version fit the whole map on one screen and it felt claustrophobic, so I made the map a lot bigger, with a camera that follows the ship and a minimap in the corner. Playtesting also showed that most losses came from junk hitting the ISS a second after it got knocked loose, so I cleared a lane around the station's orbit, added a red warning ring when something is headed for it, and gave loose debris a little drag so it settles down instead of flying forever.",
      "I wrote the game design document and flowchart in Figma and drew every sprite in Illustrator, then exported them as PNGs. The engine flame and the laser are drawn in code so they can flicker and pulse. The game itself is written in p5.js. The music and sound effects come from open license libraries and are credited in the game, and the typeface is Jost. Click the orbit on this page to play it. It's made for a computer with a mouse and keyboard."
    ],
    "software": [
      "p5.js",
      "Adobe Illustrator",
      "Figma"
    ],
    "tileVideo": "assets/tiles/kessler.mp4",
    "book": {
      "label": "Game design document",
      "pages": 8,
      "size": [
        920,
        1300
      ]
    },
    "rows": [
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        6,
        7
      ],
      [
        8,
        9
      ]
    ],
    "view": {
      "game": "kessler/"
    }
  },
  {
    "slug": "museum-exhibition",
    "title": "Shin-Bijutsukai Exhibition",
    "blurb": "A gallery room for vintage Japanese garden art",
    "course": "DESN 370 Entrepreneurship For Designers",
    "paras": [
      "For this project I designed a gallery room for an exhibition of vintage Japanese art. Most of the works feature flowers, trees, gardens and landscapes, and traditional Japanese households took real pride in their gardens, so I built the room around that idea. A wrap-around planter with tall wild grass and bamboo frames the space, and a large live-edge bench gives people a place to sit and take the art in slowly.",
      "The materials were picked to keep the room warm and calm. Rattan pendant lights give off a soft glow. The display lamps and picture frames are brass, a naturally warm metal that picks up a vintage patina. Wood tones run through the planter and the slatted divider wall, and the faux-stone wall tiles are meant to look like a traditional garden wall.",
      "Because this was an entrepreneurship class, I also priced it out the way a contractor would: lumber, soil, siding, freight and labor. The labor rates are on the high side on purpose. Crews working around museum pieces carry expensive insurance, and the work would happen overnight while the rest of the museum is open.",
      "I built the room layout, frames and planter in PTC Onshape, then brought it into Blender to texture, light and render it. The decorative props and some textures came from open-license libraries."
    ],
    "software": [
      "PTC Onshape",
      "Blender"
    ],
    "rows": [
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        6,
        7
      ]
    ],
    "view": {
      "model": "museum.glb",
      "yaw": 40,
      "pitch": 42,
      "zoom": 1,
      "cutaway": true,
      "ground": false,
      "exposure": 1.05
    }
  },
  {
    "slug": "animal-crossing",
    "title": "3D Animal Crossing Scene",
    "blurb": "My family as Animal Crossing frogs",
    "course": "3D Modeling - Project 3",
    "paras": [
      "Tasked with creating original characters and compositing those characters into an existing image, my wife insisted that I create a frog family in the style of the video game \"Animal Crossing: New Horizons,\" her favorite Nintendo Switch game. The frog family is supposed to represent our family, which consists of my wife, my puppy, and myself. The frog theme is a running joke derived from a Korean folk story my mother used to tell me when I misbehaved as a child, \"The Green Frog\" or \"Opposite Frog.\" This was a story about a frog son who always did the exact opposite of what the mother frog instructed.",
      "Anyways, the background scene is an actual screenshot from the Animal Crossing video game. I modeled the characters and textured them using a Blender extension called PaintSystem. Funny side note, the most complex model is the backpack, which isn't even visible from the render angle. This project was meant to teach us about compositing and rendering in greater depth, and I learned quite a lot about lighting, shadows, focal length, and color temperature. This is highly relevant to my future career skillset as these are essential to knowing how to render designs realistically in context."
    ],
    "software": [
      "Blender 4.5",
      "Adobe Photoshop"
    ],
    "rows": [
      [
        1
      ],
      [
        2
      ],
      [
        3
      ],
      [
        4
      ]
    ],
    "view": {
      "model": "frogs.glb",
      "yaw": 78,
      "pitch": 6,
      "zoom": 1
    }
  },
  {
    "slug": "dog-scene",
    "title": "3D Dog Scene",
    "blurb": "A Blender dachshund named after my poodle",
    "course": "3D Modeling - Project 2",
    "paras": [
      "The second project of my 3D Modeling class was a follow-along exercise in which the class models a Paw Patrol dog. Some of us decided to get a bit more creative and model an original dog, which Professor Voldman encouraged. I modeled a dachshund, and named him \"Beanie\" after my own puppy at home. This was the first project in which I abstained from leveraging my prior experience in NURBS-based CAD (Onshape/Fusion), which is more of an engineering tool, in favor of mesh-based CAD (Blender), which is a tool more commonly used for animation and digital design. The modeling process is completely different, with NURBS-based CAD relying on dimensional drawings and mesh-based CAD being more akin to sculpting. This project gave me insight into the inner-workings of Blender, with a more detailed foray into the lighting aspect of 3D rendering."
    ],
    "software": [
      "Blender 4.5"
    ],
    "rows": [
      [
        1
      ],
      [
        2
      ],
      [
        3
      ],
      [
        4
      ]
    ],
    "view": {
      "model": "dog.glb",
      "yaw": 35,
      "pitch": 8,
      "zoom": 1
    }
  },
  {
    "slug": "kitchen-scene",
    "title": "3D Kitchen Scene",
    "blurb": "A kettle, teacup and laptop, modeled from scratch",
    "course": "3D Modeling - Project 1",
    "paras": [
      "Tasked with designing a kettle and two other objects of our choice, I leveraged my prior experience with NURBS-based CAD software to model the kettle, a teacup, and a laptop. I then took it a step further and modeled all the background assets as well, creating a detailed kitchen counter complete with cabinets, drawers, tile backsplash, and an outlet. Fun fact, you can actually see me designing this scene on the laptop screen! I took a screenshot of Onshape after I finished the modeling phase and composited the screenshot into the laptop within Blender. This project was by far the most time consuming of any class this semester, but I think it was well worth the effort. I hope you agree!"
    ],
    "software": [
      "PTC Onshape",
      "Blender 4.5"
    ],
    "rows": [
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        6
      ]
    ],
    "view": {
      "model": "kitchen.glb",
      "yaw": 12,
      "pitch": 14,
      "zoom": 1,
      "ground": false,
      "target": [
        0,
        0.18,
        0
      ]
    }
  },
  {
    "slug": "billiards-rebrand",
    "title": "Billiards Rebrand",
    "blurb": "Crest, menu and trophy for a Flatiron billiards bar",
    "course": "Design I - Project 3",
    "paras": [
      "Tasked to rebrand a local business, I chose Society Billiards &amp; Bar because my wife works there as a manager. For the primary logo, I leaned heavily into the billiards theme, creating a crest from two billiards sticks, the eight ball, and the white ball. As the establishment is highly regarded for its craft cocktail menu, I included an outline of a martini and a glass of wine. As the primary logo is quite decorative and elaborate, I also created a more simplistic secondary logo in which I manipulated the typography of the \"8\" in the eight ball to resemble an \"S\" for Society. The primary logo was drawn in Procreate, while the secondary logo was designed in Adobe Illustrator.",
      "For the menu cover, I knew I wanted to lean into the location of Society Billiards, the Flatiron District of Midtown Manhattan. I found a painting of the famed Flatiron building, which I vectorized into a single color line-art style using Adobe Illustrator. The color is meant to be a dull gold for printing in metallic foil. For the menu itself, I used olive branches as dividers and corner accents to emphasize the establishment's reputation as an upscale cocktail bar, continuing the dull gold color theme. All of the typography and menu document layout was done in Adobe InDesign.",
      "This establishment is also known for hosting various billiards tournaments, thus I modeled and rendered a trophy adorned with the newly minted primary logo. This time, I used Autodesk Fusion as my CAD software to demonstrate platform flexibility.",
      "Click <a href=\"https://societybilliards.com/\" target=\"_blank\" rel=\"noopener\">HERE</a> to see Society Billiards &amp; Bar's original branding for comparison."
    ],
    "software": [
      "Autodesk Fusion",
      "Blender 4.5",
      "Procreate",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Adobe Photoshop"
    ],
    "rows": [
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4
      ],
      [
        5
      ],
      [
        6,
        7
      ]
    ],
    "view": {
      "model": "trophy.glb",
      "yaw": 25,
      "pitch": 12,
      "zoom": 1,
      "explode": true,
      "explodeScale": 0.9,
      "exposure": 1
    }
  },
  {
    "slug": "air-towel",
    "title": "Air Towel",
    "blurb": "A handheld dryer that replaces the bath towel",
    "course": "DESN 370 Entrepreneurship For Designers",
    "paras": [
      "The Air Towel is a handheld device that dries you off after a shower with a thin blade of fast-moving air instead of a towel. Bath towels sit damp in a warm bathroom and grow bacteria within days, and rubbing your skin with one is rougher on it than most people think. The Air Towel never touches you, and it cuts down on the towel laundry a household runs every week.",
      "The class was about taking a product from idea to pitch, so I treated it like a real hardware startup: market sizing, a bill of materials, cost of goods, a stage-gate plan and a technical whitepaper, ending in a pitch deck. The engineering side is where I had the most fun. A single motor can't push enough air through a 1 mm slit, so the design stacks three small high-speed motors in series with stator vanes between them. The blade and vane counts are prime numbers (11 and 13) so it hums instead of whistling. A tapered \"coat-hanger\" plenum spreads the air evenly across the 5-inch nozzle, and the power electronics live in a separate spine along the back, away from the air path.",
      "I modeled the full assembly in PTC Onshape, including the motors, heater, filter, buttons, screen, magnetic wall mount and the safety plug on the cord, then textured and rendered it in Blender. I also made a cut-in-half version to show how everything fits inside."
    ],
    "software": [
      "PTC Onshape",
      "Blender",
      "Pixelmator Pro",
      "Google Slides"
    ],
    "rows": [
      [
        1
      ],
      [
        2
      ],
      [
        3
      ]
    ],
    "view": {
      "model": "airtowel.glb",
      "yaw": 28,
      "pitch": 8,
      "zoom": 1,
      "explode": true,
      "explodeScale": 1.6,
      "exposure": 1.05
    }
  },
  {
    "slug": "schrodingers-american",
    "title": "Schrödinger's American",
    "blurb": "A case-file booklet on growing up undocumented",
    "course": "DESN 245 Typography II",
    "paras": [
      "The brief asked for a booklet and a poster built around at least three texts with different perspectives on one topic. I chose growing up undocumented in the United States, and instead of collecting other people's writing, I wrote all of it myself: a poem called \"Original Sin,\" a personal essay called \"The Price of Home\" about enlisting in the Army as a 68W combat medic to earn my citizenship, and \"The Sins of Our Fathers,\" a debate-style essay that argues both sides like a courtroom. I didn't think it was right to borrow someone else's words when I had lived it.",
      "The whole booklet is designed to look and feel like a USCIS case file. When I was younger I couldn't afford a lawyer, so I filled out hundreds of pages of that paperwork myself, and I wanted the design to feel just as cold and bureaucratic. Article titles are set in Nitti Typewriter for the government-document tone. Body copy is Freight Text, a serif that keeps the heavier arguments grounded. Headers and captions use Interstate, which is based on the lettering on U.S. highway signs, since the whole topic is about crossing borders. Inside, I included my Army service portrait from 2017 in a collage cut-out style inspired by Carin Goldberg's cover for \"Kafka's Last Trial.\"",
      "The poster, also titled \"Original Sin,\" is a hand drawn illustration of a hand reaching for an apple, after Hugo van der Goes's The Fall of Man.",
      "I didn't want a generic mockup, so I modeled the booklet cover in PTC Onshape and 3D printed it. Beige PLA gives it the look of a manila folder, black PLA forms the lettering and a cat made of stars and stripes on the front, and neodymium magnets snap it shut. A normal printed hinge would pinch and wear out the spine, so I designed a dual-pivot hinge and sewed the pages directly into it. I then rendered all of the deliverables in Blender."
    ],
    "software": [
      "Adobe InDesign",
      "Adobe Photoshop",
      "PTC Onshape",
      "Blender"
    ],
    "book": {
      "label": "The case-file booklet",
      "pages": 16,
      "size": [
        1144,
        1463
      ]
    },
    "rows": [
      [
        1,
        3
      ],
      [
        2,
        4
      ],
      [
        5
      ]
    ],
    "view": {
      "model": "schrodinger.glb",
      "yaw": 0,
      "pitch": 62,
      "zoom": 1,
      "explode": true,
      "explodeScale": 2.2
    }
  },
  {
    "slug": "atoms-for-air",
    "title": "Atoms for Air",
    "blurb": "A friendly campaign that makes the case for nuclear",
    "course": "DESN 345 Design III",
    "paras": [
      "The prompt was to reimagine propaganda for an environmental cause. I made Atoms for Air, a public service campaign from a made-up nonprofit of nuclear engineers and climate scientists. It asks people to give nuclear energy a second look, then do one small thing: contact their representative and ask for faster, more predictable licensing for new plants.",
      "Most of what people believe about nuclear comes from Chernobyl, The Simpsons and disaster movies. The actual numbers are pretty different. Per unit of electricity, nuclear is about as safe as wind and solar, it has the lowest lifecycle carbon of any source, and all the used fuel the U.S. has ever made would fit on one football field. Each piece of the campaign picks one of those fears and answers it with one number and one picture.",
      "I didn't want it to look like the usual nuclear imagery with hazard signs, green glow and gray cooling towers. Instead it uses soft blues, mint and butter yellow, rounded type, and a bluebird named Pip who wears round glasses. Birds are sensitive to air pollution, and the glasses are there to show that Pip has done his homework. There are three pieces. The billboard has to land in a few seconds from the road. The Instagram carousel carries the details for anyone who swipes. The animated poster ends on a QR code that takes you to a page for finding your representative.",
      "I'll admit this is still propaganda. It uses the same tools as the gas stove influencers, like friendly visuals, selective facts and a clear call to action. Everything in it is true, but it doesn't tell the whole story, and making it showed me how much of persuasion comes down to what you choose to leave out."
    ],
    "software": [
      "Figma",
      "Adobe Photoshop"
    ],
    "tileVideo": "assets/tiles/atoms-for-air.mp4",
    "rows": [
      [
        1
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        6,
        7
      ],
      [
        8
      ]
    ],
    "view": {
      "video": "poster.mp4",
      "poster": "poster.webp"
    }
  },
  {
    "slug": "constellation-shelter",
    "title": "Constellation Shelter",
    "blurb": "A Flushing bus shelter lit by the Big Dipper",
    "course": "DESN 345 Design III",
    "paras": [
      "We were each assigned a New York City neighborhood and asked to design something that preserves its cultural identity as it changes. I got Flushing. I lived in College Point, right next door, for almost twenty years and never knew that Flushing has been a place of refuge for over 350 years: Quakers in the 1650s, freedom seekers on the Underground Railroad in the 1840s, and immigrants today. If I didn't know, a lot of the people waiting at these bus stops probably don't either.",
      "So I designed a bus shelter. Freedom seekers navigated north by following the Big Dipper to the North Star, so the roof has the whole Great Bear constellation cut into it, and sunlight through the cutouts lands as stars on the sidewalk where people stand. The shelters would sit at four stops along a \"Flushing Freedom Mile\": Macedonia AME Church, the Bowne House, the Friends Meeting House and the Lewis Latimer House. The outer display is the same at every stop, so the four read as one trail. The inner display tells that stop's story to whoever is waiting on the bus, in the four languages you hear on those corners: English, Chinese, Korean and Spanish.",
      "I kept the shelter itself clean and modern so it would have a realistic chance of getting past the community boards, and put the history into the details instead. I also modeled a real NYC bus stop pole with all of its signage, because a shelter without one looked naked, and any New Yorker would notice."
    ],
    "software": [
      "Pixelmator Pro",
      "Figma",
      "PTC Onshape",
      "Blender"
    ],
    "rows": [
      [
        1,
        2,
        3
      ],
      [
        5,
        6,
        7
      ],
      [
        8,
        9,
        10
      ],
      [
        4,
        11
      ]
    ],
    "view": {
      "model": "shelter.glb",
      "yaw": 32,
      "pitch": 12,
      "zoom": 1,
      "explode": true,
      "explodeScale": 0.7,
      "ground": false,
      "target": [
        0,
        -0.08,
        0
      ]
    }
  }
];

for (const p of projects) p.tile = `assets/tiles/${p.slug}.webp`;
