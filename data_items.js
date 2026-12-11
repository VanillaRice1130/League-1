// ============================================================================
// FILE 3 OF 6: data_items.js (PART 1 OF 3)
// Dynamic Characters, Rivals, Villains, and 5-Tier Cars / Homes / Bags
// ============================================================================


const GAME_ITEMS = {
  loveInterests: [
    { id: "izzy_cruz", name: "Izzy Cruz", allegiance: "Corporate", gender: "Female", orientation: "Gay", role: "A-list dramatic film star & Citadel Light Tech exec in Dian", rivalPair: "celine_navarro", beef: "Biometric career curation vs. Kat Volkov's reckless street-rally defiance" },
    { id: "seraphina_lin", name: "Seraphina Lin", allegiance: "Corporate", gender: "Female", orientation: "Straight", role: "Dian Diamond heiress & Mariposa period-romance actress", rivalPair: "julian_sterling_cross", beef: "Global entertainment glamour vs. Lucia Vane's terrace purist activism" },
    { id: "mateo_valdes_jr", name: "Mateo Valdes Jr.", allegiance: "Corporate", gender: "Male", orientation: "Gay", role: "Cattan screen actor & Aegis Sport Network (ASN) broadcast heir", rivalPair: "dorian_thatch", beef: "Avant-garde Mariposa spotlight vs. Larry Stone's 1898 guild craft" },
    { id: "alistair_thorne", name: "Alistair Thorne", allegiance: "Corporate", gender: "Male", orientation: "Straight", role: "Acclaimed Luchasa stage actor & Marrow Steel corporate liaison", rivalPair: "vivienne_vane_hart", beef: "Strategic boardroom leverage vs. Julian Sterling's concrete street code" },
    { id: "kat_volkov", name: "Kat Volkov", allegiance: "Supporters", gender: "Female", orientation: "Gay", role: "Fearless Marrow Steel rally driver & terrace tifo leader", rivalPair: "roxy_kael", beef: "Raw terrace rebellion vs. Izzy Cruz's sterile holographic tech spin" },
    { id: "lucia_vane", name: "Lucia Vane", allegiance: "Supporters", gender: "Female", orientation: "Straight", role: "Working-class screen icon & civic organizer from Foundry-Side, Houz", rivalPair: "maddox_hollis", beef: "Indie working-class integrity vs. Seraphina Lin's luxury diamond syndicate" },
    { id: "larry_stone", name: "Larry Stone", allegiance: "Supporters", gender: "Male", orientation: "Gay", role: "Master stained-glass sculptor & 1898 civic guild advocate", rivalPair: "bram_quarry", beef: "Old-world 1898 artisan craft vs. Mateo Valdes Jr.'s Golden Carpet flash" },
    { id: "julian_sterling", name: "Julian Sterling", allegiance: "Supporters", gender: "Male", orientation: "Straight", role: "Diavlo-raised action star & underground Cage Ball organizer", rivalPair: "talia_crag", beef: "Concrete street grit vs. Alistair Thorne's old-money stage aristocracy" }
  ],


  rivals: {
    izzy_cruz: {
      male: { name: "Carlos Navarro", nickname: "The Lens", pos: "RW", age: 21 },
      female: { name: "Celine Navarro", nickname: "The Lens", pos: "RW", age: 21 },
      primaryClub: "murillion_hive", fallbackClub: "hogwarts_fc",
      lore: "Media-obsessed winger funded by Citadel Light Tech holographic ads; pairs with Izzy Cruz to spite you."
    },
    seraphina_lin: {
      male: { name: "Jules Sterling-Cross", nickname: "Golden-Boy", pos: "CAM", age: 22 },
      female: { name: "Juliana Sterling-Cross", nickname: "Golden-Girl", pos: "CAM", age: 22 },
      primaryClub: "whixhetton_fc", fallbackClub: "moulath_utd",
      lore: "Aristocratic diamond-sponsored playmaker from Castello Estates who flaunts his alliance with Seraphina Lin."
    },
    mateo_valdes_jr: {
      male: { name: "Dorian Thatch", nickname: "Spotlight", pos: "LW", age: 21 },
      female: { name: "Daria Thatch", nickname: "Spotlight", pos: "LW", age: 21 },
      primaryClub: "ac_doung", fallbackClub: "zoung_fc",
      lore: "Camera-hungry winger featured nonstop on ASN alongside Mateo Valdes Jr. while taking Exec bribes."
    },
    alistair_thorne: {
      male: { name: "Victor Vane-Hart", nickname: "The Heir", pos: "ST", age: 22 },
      female: { name: "Vivienne Vane-Hart", nickname: "The Heiress", pos: "ST", age: 22 },
      primaryClub: "fc_marchs", fallbackClub: "sporting_marchs",
      lore: "Cold, ruthless striker backed by Marrow Steel executives who teams up with Alistair Thorne against you."
    },
    kat_volkov: {
      male: { name: "Rocco Kael", nickname: "The Spark", pos: "CDM", age: 21 },
      female: { name: "Roxy Kael", nickname: "The Spark", pos: "CDM", age: 21 },
      primaryClub: "lions_club", fallbackClub: "kilgin_utd",
      lore: "Fierce, working-class midfielder from Old Royal Row terraces; pairs up with rally driver Kat Volkov."
    },
    lucia_vane: {
      male: { name: "Maddox Hollis", nickname: "The Pitbull", pos: "ST", age: 22 },
      female: { name: "Maren Hollis", nickname: "The Pitbull", pos: "ST", age: 22 },
      primaryClub: "borin_fc", fallbackClub: "burton_utd",
      lore: "Hard-nosed hometown striker beloved by The Borin Beacon purists; pairs with Lucia Vane to mock corporate sellouts."
    },
    larry_stone: {
      male: { name: "Bram Quarry", nickname: "The Artisan", pos: "CM", age: 21 },
      female: { name: "Brianna Quarry", nickname: "The Artisan", pos: "CM", age: 21 },
      primaryClub: "lighthouse_fc", fallbackClub: "rio_fc",
      lore: "Rugged, blue-collar box-to-box midfielder from the coastal guilds standing beside Larry Stone at supporter rallies."
    },
    julian_sterling: {
      male: { name: "Tariq Crag", nickname: "Peak-Storm", pos: "LW", age: 22 },
      female: { name: "Talia Crag", nickname: "Peak-Storm", pos: "LW", age: 22 },
      primaryClub: "lake_hower", fallbackClub: "marthe_fc",
      lore: "Iron-lunged mountain-bred winger championing grassroots street ball alongside Julian Sterling."
    }
  },


  cabals: {
    owner: { name: "Bertram Affleck", role: "Legitimate Club Owner (Always Innocent)" },
    Supporters: {
      factionName: "Corrupt Club Execs",
      leaders: [
        { name: "Cassian Vane-Kerr", title: "Vice Chairman of the Board", role: "Orchestrates point-shaving & offshore Somanan (SFA) payouts behind Bertram Affleck's back." },
        { name: "Victoria Vane-Sterling", title: "Chief Financial Officer", role: "Doctors GSF Open-Book Audit ledgers and hides the Black Ledger in a New Town vault." },
        { name: "Gideon 'The Broker' Thorne", title: "Director of Commercial Operations", role: "Bribes officials, coordinates with your Rival, and hires CBSA biometric ringers." }
      ],
      mercsM: ["Vex Volkov (Engine)", "Kaelen Voss (Enforcer)", "Soren Lindqvist (Sniper)"],
      mercsF: ["Vera Volkov (Engine)", "Kira Voss (Enforcer)", "Signe Lindqvist (Sniper)"],
      vaultLocation: "New Town Private Corporate Vault"
    },
    Corporate: {
      factionName: "Radical Club Ultras",
      leaders: [
        { name: "Marek 'The Hammer' Gorka", title: "Head Capo of the Supporter Firm", role: "Leads an extremist terrace splinter faction sabotaging corporate sponsors." },
        { name: "Tessa 'Ash' Marthe", title: "Supporter Trust Treasurer", role: "Diverts union dues and tifo budgets to pay off your Rival." },
        { name: "Corwin Hower", title: "Chief Stadium Groundsman & Union Elder", role: "Uses master keys to hide the Black Ledger in sub-basement catacombs & tamper with Matrix 26 gear." }
      ],
      mercsM: ["Rocco Buskvarian (Wall)", "Dante 'Razor' Kishma (Trickster)", "Brutus Marchs (Bruiser)"],
      mercsF: ["Roxanne Buskvarian (Wall)", "Dahlia Kishma (Trickster)", "Brenna Marchs (Bruiser)"],
      vaultLocation: "Old Town Stadium Sub-Basement Catacombs"
    }
  },


  cars: [
    { id: "car_t1_fm", tier: 1, name: "1994 Foundry Motors 'Rust-Bucket' Hatchback", brand: "Foundry Motors", cost: 0, speedBonus: 0, stealthBonus: -10, perk: "Fits tight Old Town alleys; loud muffler alerts paparazzi early." },
    { id: "car_t1_hca", tier: 1, name: "1998 Hower-Crag 'Pebble' Compact", brand: "Hower-Crag", cost: 0, speedBonus: 0, stealthBonus: -10, perk: "Cracked windshield, hand-crank windows, nimble alley turning." },
    { id: "car_t2_fm", tier: 2, name: "Foundry Motors 'Ironclad' Sedan", brand: "Foundry Motors", cost: 42000, speedBonus: 10, stealthBonus: 5, perk: "Unlocks district fast-travel shortcuts & steady handling." },
    { id: "car_t2_hca", tier: 2, name: "Hower-Crag 'Ridge-Runner' Crossover", brand: "Hower-Crag", cost: 45000, speedBonus: 10, stealthBonus: 5, perk: "All-weather mountain grip & Date 1 pickup eligibility." },
    { id: "car_t3_fm", tier: 3, name: "Foundry Motors '1898 Heritage' Muscle Coupe", brand: "Foundry Motors", cost: 95000, speedBonus: 20, stealthBonus: 10, allegiance: "Supporters", perk: "+15% Escape Speed, heavy ram resistance; required for Act IV getaway." },
    { id: "car_t3_ck", tier: 3, name: "Citadel Kinetic 'Pulse-1' EV", brand: "Citadel Kinetic", cost: 110000, speedBonus: 20, stealthBonus: 20, allegiance: "Corporate", perk: "+15% Escape Speed, silent electric stealth mode; required for Act IV getaway." },
    { id: "car_t4_mariposa", tier: 4, name: "Mariposa 'Monarch GT' Convertible", brand: "Mariposa Touring", cost: 260000, speedBonus: 30, stealthBonus: 15, perk: "Unlocks VIP Valet Drop-Offs at Galas 2 & 3 (skips entrance stealth)." },
    { id: "car_t4_hca", tier: 4, name: "Hower-Crag 'Apex Rally Spec'", brand: "Hower-Crag", cost: 240000, speedBonus: 30, stealthBonus: 15, perk: "Turbocharged widebody tuned by Kat Volkov's crew; unmatched alley drift." },
    { id: "car_t5_dvc", tier: 5, name: "Dian-Vance 'Carat-12' Hypercar", brand: "Dian-Vance", cost: 1800000, speedBonus: 50, stealthBonus: 100, perk: "Total Paparazzi Immunity + unlocks Midnight Street Time Trials." },
    { id: "car_t5_ck", tier: 5, name: "Citadel Kinetic 'Valkyrie' Prototype", brand: "Citadel Kinetic", cost: 1950000, speedBonus: 50, stealthBonus: 100, perk: "Paparazzi Immunity + autonomous evasion HUD." },


    { id: "car_secret_gtr", tier: 5, name: "1999 Foundry-Marrow 'Ghost-Line GT-R'", brand: "Foundry-Marrow", cost: 0, speedBonus: 55, stealthBonus: 100, secret: true, perk: "Road-King Completionist Reward: Infinite Nitro on all 15 highways." }
  ],


  homes: [
    { id: "home_t1", tier: 1, name: "Old Town Walk-Up Studio", cost: 0, garageSlots: 1, ballSlots: 2, jerseySlots: 3, perk: "Starter flat above corner diner; milk-crate ball shelf." },
    { id: "home_t2", tier: 2, name: "Riverfront / Rail-Side Loft", cost: 75000, garageSlots: 2, ballSlots: 6, jerseySlots: 6, perk: "Adds Wardrobe Closet & Wave Vinyl Turntable." },
    { id: "home_t3_supp", tier: 3, name: "1898 Artisan Townhouse (Old Town)", cost: 350000, allegiance: "Supporters", garageSlots: 3, ballSlots: 12, jerseySlots: 10, perk: "Restored brick rowhouse; praised by The Borin Beacon; hosts Date 3." },
    { id: "home_t3_corp", tier: 3, name: "Citadel Glass Sky-Loft (New Town)", cost: 350000, allegiance: "Corporate", garageSlots: 3, ballSlots: 12, jerseySlots: 10, perk: "Holographic glass penthouse; featured in The Nova Torra Times; hosts Date 3." },
    { id: "home_t4", tier: 4, name: "Waterfront / Cliffside Star Villa", cost: 1250000, garageSlots: 4, ballSlots: 18, jerseySlots: 15, perk: "Private Backyard Half-Pitch for solo drills + No Paparazzi Loitering." },
    { id: "home_t5", tier: 5, name: "The Sovereign / Diamond Championship Compound", cost: 3500000, garageSlots: 5, ballSlots: 20, jerseySlots: 20, perk: "Private Cage Ball Court + Subterranean Trophy Vault (at 20/20 Easter Eggs)." }
  ],


  bags: [
    { id: "bag_t1", tier: 1, name: "Academy Drawstring / 90s Nylon Sling", cost: 0, outfits: 1, cleats: 1, balls: 1, consumables: 1, perk: "Starter carry sling; holds 1 spare outfit & 1 match ball." },
    { id: "bag_t2", tier: 2, name: "Y2K Brushed-Silver Messenger / ASN Holdall", cost: 2500, outfits: 2, cleats: 2, balls: 1, consumables: 2, perk: "Side holster for Wave MP3 player & ventilated cleat pockets." },
    { id: "bag_t3_supp", tier: 3, name: "1898 Foundry Canvas & Brass Weekender", cost: 8500, allegiance: "Supporters", outfits: 3, cleats: 3, balls: 2, consumables: 3, perk: "Waxed canvas duffel; carries formalwear + praised by The Borin Beacon." },
    { id: "bag_t3_corp", tier: 3, name: "Citadel Kinetic 'Matrix-Shell' Hardpack", cost: 8500, allegiance: "Corporate", outfits: 3, cleats: 3, balls: 2, consumables: 3, perk: "Smoked-obsidian hardshell with biometric locks & external ball cradle." },
    { id: "bag_t4", tier: 4, name: "Mariposa 'Monarch' Holdall / Hower-Crag Carbon Pack", cost: 28000, outfits: 4, cleats: 4, balls: 3, consumables: 4, perk: "Eliminates wrinkle/stutter penalties when changing into Gala attire on the go." },
    { id: "bag_t5", tier: 5, name: "Dian-Vance 'Carat-12' Trunk / '97 Triangle Kings Duffel", cost: 75000, outfits: 99, cleats: 99, balls: 99, consumables: 99, perk: "Unlimited Mobile Wardrobe Access via Matrix 26 drone/valet sync." }
  ],


  cageSquads: [
    { id: "cage_canon", city: "Canon", squad: "The 1997 Ghost-Line Trio", venue: "Old Town Concrete Cage", beatPro: "30-Year Undefeated Legend", rosterM: "Ezra 'The Clock' Solis, Niko 'Quick-Silver' Paz, Garth 'Iron-Gate' Briggs", rosterF: "Esme 'The Clock' Solis, Nia 'Quick-Silver' Paz, Greta 'Iron-Gate' Briggs", ballSkin: "The '97 Triangle Relic", streetKit: "Ghost-Line '97 Tracksuit", skillMove: "Wall-Rebound Give-and-Go" },
    { id: "cage_houz", city: "Houz", squad: "The Foundry Kiln", venue: "The Glass-Pit Cage (Foundry-Side)", beatPro: "Noel Sanders (121-Rated)", rosterM: "Dexter Kowalski, Malik Osei, Hank Broderick", rosterF: "Daria Kowalski, Maya Osei, Hannah Broderick", ballSkin: "Molten Glass-Pit", streetKit: "Foundry-Side Furnace Kit", skillMove: "Noel Sanders' Triple-Nutmeg Feint" },
    { id: "cage_zoung", city: "Zoung", squad: "The Borderline Patrol", venue: "The Watchtower Cage (Border Garrison)", beatPro: "Aniruddah Neuville", rosterM: "Vaughn Koster, Rory Varga, Clyde Petrov", rosterF: "Valerie Koster, Rosie Varga, Cleo Petrov", ballSkin: "Frontier Barbed-Wire", streetKit: "Watchtower Tactical Strip", skillMove: "Border-Wall Barge Pin" },
    { id: "cage_diavlo", city: "Diavlo", squad: "The Spire Air-Walkers", venue: "The Basalt Roof-Cage (Royal Garrison)", beatPro: "Edgar Lou", rosterM: "Sandro Ruiz, Nolan Mercer, Bramwell Shaw", rosterF: "Sofia Ruiz, Nadia Mercer, Beatrice Shaw", ballSkin: "Volcanic Basalt", streetKit: "Obsidian Cliff-Runner", skillMove: "Thin-Air Overhead Cage Volley" },
    { id: "cage_isengard", city: "New Isengard", squad: "The Timber-Dock Ghosts", venue: "The Pier-7 Floating Cage (Lake Isengard)", beatPro: "Atticus Brassington", rosterM: "Tanner Brooks, Leon Novak, Gareth Gallagher", rosterF: "Tessa Brooks, Leah Novak, Gemma Gallagher", ballSkin: "Pier-7 Driftwood", streetKit: "Pier-7 Boatwright Kit", skillMove: "Brassington's Blind-Side Ghost Cut" },
    { id: "cage_marthe", city: "Marthe", squad: "The Salt-Wharf Wreckers", venue: "The Barnacle Pit (Old Smugglers' Wharf)", beatPro: "Jake Lars", rosterM: "Finnian Lindstrom, Oskar Holm, Sven Dahl", rosterF: "Faye Lindstrom, Olga Holm, Solveig Dahl", ballSkin: "Barnacle & Brine", streetKit: "Smuggler's Wharf Henley", skillMove: "Wet-Plank Quick-Step" },
    { id: "cage_coughpatton", city: "Coughpatton", squad: "The Beacon Watch", venue: "The Lighthouse Beam Cage (Fort Point)", beatPro: "Devon Rubi", rosterM: "Declan Ward, Kieran Boyle, Niall Quinn", rosterF: "Daphne Ward, Keira Boyle, Niamh Quinn", ballSkin: "Lighthouse Strobe", streetKit: "Fort Point Signal Kit", skillMove: "Strobe-Blind Nutmeg" },
    { id: "cage_laklan", city: "Laklan", squad: "The 1997 Rust-Kings", venue: "The Dry-Dock Iron Cage (Shipyard Row)", beatPro: "Silas 'The Triangle King' Vance", rosterM: "Colton Hayes, Aidan Gallagher, Boyd Callahan", rosterF: "Cora Hayes, Ainsley Gallagher, Brigid Callahan", ballSkin: "Riveted Ironworks", streetKit: "Dry-Dock Riveter Strip", skillMove: "1997 Triangular Knuckle-Shot" },
    { id: "cage_hippa", city: "Hippa", squad: "The Alpine Switchbacks", venue: "The Cobble-Terrace Cage (Alpine Citadel)", beatPro: "Djeclan Adames", rosterM: "Lorenz Steiner, Matteo Conti, Fabio Bellini", rosterF: "Lorena Steiner, Martina Conti, Flavia Bellini", ballSkin: "Glacier Peak", streetKit: "Alpine Citadel Tech-Fleece", skillMove: "Adames' Deadpan Toe-Poke" },
    { id: "cage_borin", city: "Borin", squad: "The Press-Room Purists", venue: "The Ink-Stained Cage (Timberline Quarter)", beatPro: "Thancar Ratti", rosterM: "Evander Lindholm, Callum McBride, Jonas Vance-Moor", rosterF: "Eva Lindholm, Claire McBride, Julia Vance-Moor", ballSkin: "Newsprint Edition", streetKit: "The Extra-Edition Kit", skillMove: "Ratti's No-Look Back-Heel" },
    { id: "cage_hower", city: "Hower", squad: "The Quarry Mist", venue: "The Slate-Pit Cage (Old Quarry Village)", beatPro: "Djogo Costo", rosterM: "Zoran Novak, Petar Horvat, Luka Kovac", rosterF: "Zora Novak, Petra Horvat, Lucia Kovac", ballSkin: "Mirror-Lake Slate", streetKit: "Slate-Pit Hooded Jersey", skillMove: "Frost-Court Rebound Chip" },
    { id: "cage_burton", city: "Burton", squad: "The Crag-Stone Rams", venue: "The Shepherd's Pen Cage (Crag-Stone Square)", beatPro: "Elliot Bomerhaus", rosterM: "Hamish MacLeod, Ewan Fraser, Gavin Ross", rosterF: "Hazel MacLeod, Eilidh Fraser, Greta Ross", ballSkin: "Highland Fleece & Stone", streetKit: "Shepherd's Highland Wool-Blend", skillMove: "Bomerhaus Iron-Anchor Shield" },
    { id: "cage_murillion", city: "Murillion", squad: "The Honeycomb Swarm", venue: "The Nectar-Vault Cage (Honeycomb Quarter)", beatPro: "Allia Bashukwat", rosterM: "Ollie Bellamy, Milo Pendelton, Finnian Reid", rosterF: "Olive Bellamy, Mina Pendelton, Fiona Reid", ballSkin: "Golden Nectar", streetKit: "Apiary Swarm Kit", skillMove: "Bashukwat's Illusionist One-Touch Triangle" },
    { id: "cage_kilgin", city: "Kilgin", squad: "The Mill-Wheel Prodigies", venue: "The Golden-Brick Cage (South-Bank Mill)", beatPro: "Ulloriaq Shearer", rosterM: "Toby Dawson, Jude Mercer, Sam Barlow", rosterF: "Tessa Dawson, Jade Mercer, Samantha Barlow", ballSkin: "Golden Academy Brick", streetKit: "South-Bank Mill Heritage", skillMove: "Golden Academy Pinpoint Through-Ball" },
    { id: "cage_dian", city: "Dian", squad: "The Carat Hustlers", venue: "The Velvet Alley Cage (The Leone Quarter)", beatPro: "Seraphina Vance", rosterM: "Enzo Castellanos, Zane Laurent, Rocco Delgado", rosterF: "Elena Castellanos, Zara Laurent, Rosa Delgado", ballSkin: "24-Karat Prism", streetKit: "Jewelers' Mile Velvet & Prism", skillMove: "Seraphina Vance's Prism Elastico" },
    { id: "cage_moulath", city: "Moulath", squad: "The Cinder-Quarry Kings", venue: "The Sunken Pit Cage (Quarry & Miners' Row)", beatPro: "Emery Zidane", rosterM: "Gavin Holloway, Toby Dalton, Warren Foster", rosterF: "Grace Holloway, Tara Dalton, Wendy Foster", ballSkin: "Volcanic Ash & Ember", streetKit: "Cinder-Bowl Miner's Strip", skillMove: "Zidane's Crossbar Knuckleball" },
    { id: "cage_whixhetton", city: "Whixhetton", squad: "The Stone-Arch Troll-Bridge", venue: "The Tollhouse Under-Bridge Cage", beatPro: "Jaxon Reid", rosterM: "Arthur Pendelton, Benji Brooks, Corbin Cross", rosterF: "Alice Pendelton, Bella Brooks, Clara Cross", ballSkin: "Moss & River-Stone", streetKit: "Old Bridge Stonework Kit", skillMove: "Stone-Arch Pillar Ricochet" },
    { id: "cage_marchs", city: "Marchs", squad: "The Cape Pherton Tide-Runners", venue: "The Boardwalk Drift-Cage (Fen & Canal)", beatPro: "Dani Wilmez", rosterM: "Kai Morales, Devon Sato, Lukas Mensah", rosterF: "Kira Morales, Diana Sato, Luna Mensah", ballSkin: "Tusker Driftwood", streetKit: "Cape Pherton Barefoot-Style Kit", skillMove: "Tide-Runner Rainbow Flick" }
  ],


  playerEggs: [
    { id: "pegg_adames", player: "Djeclan Adames", city: "Houz", hub: "oldTown", time: "Evening", hint: "Spot Djeclan visiting his mother Mrs. Adames outside the Houz Glass-Blowers' Foundry.", reward: "Signed 2026 World Cup Final Jersey (+Last-Ditch Slide Tackle)" },
    { id: "pegg_vance", player: "Seraphina Vance", city: "Whixhetton", hub: "park", time: "Morning", hint: "Keep pace with Seraphina Vance jogging along Willow-Bank Greenway.", reward: "Holographic 'Empress of the Flight' Cleats (+5% Sprint Acceleration)" },
    { id: "pegg_wilmez", player: "Dani Wilmez", city: "Dian", hub: "mainStreet", time: "Afternoon", hint: "Win a 30-second sidewalk Styling Showdown with Dani outside Mariposa Flagship Atelier.", reward: "Mariposa Silk-Trimmed Cleats (+15% Showboat Fill; triggers Curse warning at Houz FC)" },
    { id: "pegg_costo", player: "Djogo Costo", city: "Hower", hub: "waterFeature", time: "Morning", hint: "Beat the 2026 Yashin Trophy winner in a 5-shot lakeside penalty shootout.", reward: "Autographed Yashin Goalkeeper Gloves (+15% Penalty Composure)" },
    { id: "pegg_sanders", player: "Noel Sanders", city: "Coughpatton", hub: "newTown", time: "Afternoon", hint: "Catch Noel fishing off Pherton Bay pier and beat Diego Morales' 1990s arcade high score.", reward: "1990s Tabletop Arcade Soccer Machine (Penthouse Lounge)" },
    { id: "pegg_brassington", player: "Atticus Brassington", city: "New Isengard", hub: "park", time: "Morning", hint: "Approach Atticus quietly while he reads along The Lakeside Promenade.", reward: "2025 Ballon d'Or Tactical Film Reel ('Ghost Run' Off-Ball Perk)" },
    { id: "pegg_foster", player: "Qanat Foster", city: "Diavlo", hub: "oldTown", time: "Midnight", hint: "Survive a 45-second rapid-fire volley drill with Qanat in Royal Garrison Quarter.", reward: "Chernovian 'Iron Academy' Training Top" },
    { id: "pegg_bashukwat", player: "Allia Bashukwat", city: "Murillion", hub: "park", time: "Afternoon", hint: "Spot Allia sketching passing triangles in The Botanical Meadow.", reward: "Signature Skill: 'Illusionist One-Touch Triangle'" },
    { id: "pegg_ratti", player: "Thancar Ratti", city: "Dian", hub: "newTown", time: "Afternoon", hint: "Talk to Thancar staring at the Fifth Chair pedestal inside The Dian Grand Theater.", reward: "2025 AC Cali Copa Final Captain's Armband (+5% Squad Chemistry)" },
    { id: "pegg_zidane", player: "Emery Zidane", city: "Whixhetton", hub: "trainStation", time: "Afternoon", hint: "Hit the crossbar twice in three tries with Emery beside Whixhetton Crossing Station.", reward: "Sverige FC Glacier-Blue Scarf (+Knuckleball Crossbar Shot)" }
  ],


  waveStations: [
    { id: "prism", freq: "98.4 FM", name: "Prism FM (Dian Top 40 & Gala Pop)", dj: "DJ Chloe Vane-Light", tracks: ["Carat Lights - Lumina & The Dian Four", "Zero Stoppage - Kairo Bloom", "Velvet Runway - Sienna Prism"] },
    { id: "hexvolt", freq: "103.7 FM", name: "Hex-Volt Radio (Old Town Street Pop)", dj: "MC 'Boombox' Danny", tracks: ["Concrete Bounce (Six-Panel Mix) - The '97 Static", "Rust & River - Laklan Harbor Club", "Midnight Alleyway - Mikael & The Turnstiles"] },
    { id: "mariposa", freq: "91.2 FM", name: "Mariposa Sunshine (Summer Pop)", dj: "Solana Reyes", tracks: ["Crimson Petals (Cattan '26 Remix) - Vela & The Sun-Chasers", "Tide-Line Tempo - Ramin Sound System", "Golden Coastline - Mariposa Drive"] },
    { id: "citadel", freq: "107.9 FM", name: "Citadel Pulse (Matchday Electro-Pop)", dj: "DJ Volt", tracks: ["8.5 Telemetry - The Xenon Grid", "Under the Glass Dome - Houz Collective", "Red Clock (60th Minute) - Diavlo Altitude"] }
  ],


  shopCatalog: {
    formalwear: [
      { id: "fw_1", name: "Sharp Tailored Charcoal Suit", cost: 2500, perk: "+Composure in Act I Contract Interview", reqInterview: true },
      { id: "fw_2", name: "Flashy Designer Velvet Blazer", cost: 4000, perk: "+Early Fame Boost", reqInterview: true },
      { id: "fw_3", name: "Mariposa 'Monarch' Silk Tuxedo", cost: 18000, perk: "+15% Gala Cadence Timing Window", reqGala: true },
      { id: "fw_4", name: "Dian Diamond Couture Evening Gown", cost: 22000, perk: "Maximizes Gala Cadence Sweet-Spot", reqGala: true },
      { id: "fw_5", name: "1898 Foundry Heritage Wool Three-Piece", cost: 9500, perk: "Praised by The Borin Beacon & Lucia Vane", reqGala: true },
      { id: "fw_6", name: "Citadel Kinetic Smart-Weave Blazer", cost: 14500, perk: "Praised by The Nova Torra Times & Seraphina Lin", reqGala: true },
      { id: "fw_7", name: "Paparazzi-Proof Tinted Runway Shades", cost: 2800, perk: "Cuts telephoto camera flash glare by 50%" },
      { id: "fw_8", name: "Ballon d'Or Gala Imperial Gold Suit/Gown", cost: 45000, perk: "Custom ceremony attire for June 4 Gala" }
    ],
    cleats: [
      { id: "cl_1", name: "Matrix 26 'Pulse-Track' Smart Cleats", cost: 8500, perk: "+5% Pass Accuracy in Key Moments" },
      { id: "cl_2", name: "Citadel Kinetic 'Zero-Drag' Carbon Boots", cost: 15000, perk: "+5% Sprint Acceleration" },
      { id: "cl_3", name: "Foundry Motors 'Iron-Toe' Strikers", cost: 6200, perk: "+7% Shot Power" },
      { id: "cl_4", name: "Hower-Crag 'Thin-Air' Altitude Cleats", cost: 9800, perk: "Negates thin-air stamina drain at Diavlo/Hippa" },
      { id: "cl_5", name: "Greenhouse 'Humidity-Grip' Studs", cost: 7400, perk: "Anti-slip soleplate for The Grand Coliseum" },
      { id: "cl_6", name: "Mariposa 'Showboat' Gold-Stitched Boots", cost: 16500, perk: "+10% Showboat Fill (Golden Boots Curse at Houz FC!)" },
      { id: "cl_7", name: "Street-Cage Reinforced Toe-Poke Flats", cost: 4500, perk: "+10% Wall-Rebound Pass Speed in Cage Ball" },
      { id: "cl_8", name: "Matrix 26 Biometric Telemetry Wristband", cost: 4200, perk: "+10% Matrix 26 Match Rating Stability" }
    ],
    gifts: [
      { id: "gf_1", name: "Cattan Sunset Botanical Fragrance", cost: 2400, perk: "+15 Romance Trust (Universal Date Gift)" },
      { id: "gf_2", name: "1898 Guild Silver Locket", cost: 3800, perk: "+25 Romance Trust (Supporters Love Interests)" },
      { id: "gf_3", name: "Dian Diamond Solitaire Pendant", cost: 35000, perk: "+30 Romance Trust (Corporate Love Interests)" },
      { id: "gf_4", name: "Antique Brass Maritime Compass", cost: 2900, perk: "+20 Team Captain Rapport" },
      { id: "gf_5", name: "Mariposa Cashmere Travel Throw", cost: 3600, perk: "+20 Team Diva Rapport" },
      { id: "gf_6", name: "Hand-Carved Obsidian Chess Set", cost: 7200, perk: "+20 Quiet Kid Rapport" }
    ],
    cafe: [
      { id: "cf_1", name: "Matrix 26 'Overdrive' Electrolyte Espresso", cost: 250, perk: "+10% Sprint Stamina in Next Match" },
      { id: "cf_2", name: "Foundry-Side Double-Shot Dark Roast", cost: 150, perk: "+5% Composure in Next Press Conf / Gala" },
      { id: "cf_3", name: "Diavlo High-Altitude Oxygen Tonic", cost: 400, perk: "Negates thin-air penalty for 1 match" },
      { id: "cf_4", name: "Greenhouse Citrus Hydration Flask", cost: 300, perk: "Negates glass-dome humidity fatigue for 1 match" },
      { id: "cf_5", name: "Nova Torra Times VIP Gossip Digest", cost: 500, perk: "Reveals paparazzi stakeouts on Transit26" },
      { id: "cf_6", name: "Vinyl LP: 'Under the Glass Dome' - Houz Collective", cost: 450, perk: "Unlocks Home Stadium Goal Song" }
    ]
  },


  thriftPool: [
    { id: "th_c1", rarity: "Common", name: "Faded Navy Thrift-Store Corduroy Jacket ($800 Interview Alt)", cost: 400, reqInterview: true, perk: "Praised by The Borin Beacon; saves maximum cash!" },
    { id: "th_c2", rarity: "Common", name: "Retro Ringer Tee ('Hex-Volt '97')", cost: 200, perk: "Classic 1990s Old Town street style" },
    { id: "th_c3", rarity: "Common", name: "Baggy Early-2000s Carpenter Jeans", cost: 250, perk: "Authentic 2000s streetwear silhouette" },
    { id: "th_c4", rarity: "Common", name: "Retro Gum-Sole Indoor Futsal Flats", cost: 300, perk: "Ready for impromptu Old Town Cage matches" },
    { id: "th_u1", rarity: "Uncommon", name: "Cyan Matrix 26 Telemetry Track Pants", cost: 450, perk: "+5% Street Cred in Old Town" },
    { id: "th_u2", rarity: "Uncommon", name: "Tinted Amber Y2K Visor Sunglasses", cost: 450, perk: "Reduces flashbulb glare in chases" },
    { id: "th_u3", rarity: "Uncommon", name: "Foundry-Side Glass-Blower Heat-Sleeves", cost: 450, perk: "+5% Composure in Houz" },
    { id: "th_r1", rarity: "Rare", name: "2011 Houz FC '51% Civic Trust' Protest Tee", cost: 500, perk: "+15% Supporter Respect & Borin Beacon praise" },
    { id: "th_r2", rarity: "Rare", name: "1970s Real FC Royal Crest Velvet Blazer", cost: 500, reqGala: true, perk: "Counts as Formalwear for Galas!" },
    { id: "th_r3", rarity: "Rare", name: "2003 Coughpatton United Copa Dynasty Shirt", cost: 500, perk: "Historic continental champion throwback" },
    { id: "th_m1", rarity: "Mythic", name: "1986 Chernoski United 'Iron Invincibles' Warm-Up Jacket", cost: 500, perk: "MYTHIC JACKPOT: Triggers front-page lore feature & +10% Tackling" },
    { id: "th_m2", rarity: "Mythic", name: "1997 Laklan SC 'Triangle Kings' Match-Worn Jersey", cost: 500, perk: "MYTHIC JACKPOT: +15% Set-Piece Curve & street legend status" },
    { id: "th_m3", rarity: "Mythic", name: "Yvresse 'Witch-Weave' Color-Shifting Windbreaker", cost: 500, perk: "MYTHIC JACKPOT: Shifts colors under floodlights; +15% Showboat Fill" }
  ]
};