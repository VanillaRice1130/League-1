// ============================================================================
// FILE 2 OF 6: data_world.js (PART 1 OF 2)
// 17 Municipalities, 7-Hub Geography, 3-City Away Travel Key & Local Shops
// ============================================================================


const WORLD_DATA = {
  cities: {
    Houz: {
      id: "Houz", code: "H", state: "Houz",
      hubs: {
        oldTown: "Foundry-Side",
        newTown: "San Francisco District",
        mainStreet: "Stadium Boulevard & Camino de San Francisco",
        trainStation: "Houz Central Terminal",
        stadium: "The Grand Coliseum / The Citadel of Light / AC Doung Stadium",
        park: "Foundry Park & Greenhouse Botanical Terraces",
        waterFeature: "The River Doung"
      },
      awayKey: { friendship2: "Dian", gala2: "Marchs", date2: "Zoung" },
      thriftShop: "The Soot & Stitch Exchange",
      shops: {
        formalwear: "Camino Couture",
        cleats: "Greenhouse Pitch & Tech",
        auto: "Citadel Kinetic Flagship",
        gifts: "Dian-Houz Diamond Vault",
        cafe: "ASN Broadcast Cafe"
      },
      easterEgg: {
        id: "egg_houz",
        title: "The Whispering Glass & 1898 Stone",
        hub: "stadium",
        hint: "Visit The Grand Coliseum during Heavy Rain and tap the 1898 Limestone Block.",
        reward: "1898 Glass-Blowers' Mason Hammer (+10% Home Composure)"
      }
    },
    Zoung: {
      id: "Zoung", code: "Z", state: "Houz",
      hubs: {
        oldTown: "The Border Garrison",
        newTown: "Riverbend Modern",
        mainStreet: "Frontier Avenue",
        trainStation: "Zoung Border Junction",
        stadium: "Zoung Frontier Ground",
        park: "Doung-Bank Commons",
        waterFeature: "The River Doung"
      },
      awayKey: { friendship2: "Houz", gala2: "Dian", date2: "Diavlo" },
      thriftShop: "Checkpoint Surplus & Rags",
      shops: {
        formalwear: "Riverbend Haberdashery",
        cleats: "Borderline Bootworks",
        auto: "Foundry Motors East",
        gifts: "Doung River Curios",
        cafe: "The Checkpoint Diner"
      },
      easterEgg: {
        id: "egg_zoung",
        title: "The Zoung Vendetta Shrine",
        hub: "oldTown",
        hint: "Inspect the Bushkvaria Bulletin clippings behind the pub dartboard in The Border Garrison.",
        reward: "Zoung Bulls 'Hostile Front' Scarf"
      }
    },
    Diavlo: {
      id: "Diavlo", code: "V", state: "Diavlo",
      hubs: {
        oldTown: "The Royal Garrison Quarter",
        newTown: "The Capital Diplomatic Tier",
        mainStreet: "The Sovereign Promenade",
        trainStation: "Diavlo Cog-Rail & Peak Terminal",
        stadium: "The Obsidian Spires Arena",
        park: "The Headwaters Overlook Gardens",
        waterFeature: "The Whixhetton River Headwaters"
      },
      awayKey: { friendship2: "Hippa", gala2: "Houz", date2: "New Isengard" },
      thriftShop: "The Crown's Cast-Offs",
      shops: {
        formalwear: "Sovereign Bespoke",
        cleats: "Obsidian Altitude Gear",
        auto: "Dian-Vance Capital Motors",
        gifts: "The Royal Crown Jeweler",
        cafe: "Headwaters Espresso & Press"
      },
      easterEgg: {
        id: "egg_diavlo",
        title: "Il Plazzia di Sauron II (The Emperor's Vault)",
        hub: "park",
        hint: "Sneak past the royal guards at the gothic cathedral in Headwaters Overlook Gardens at Midnight.",
        reward: "1930 Sovereign Miracle Replica Ball & Emperor's Gold-Trimmed Kit"
      }
    },
    "New Isengard": {
      id: "New Isengard", code: "I", state: "New Isengard",
      hubs: {
        oldTown: "The Timber Quarter",
        newTown: "Conglomerate Plaza",
        mainStreet: "Heartland Boulevard",
        trainStation: "Isengard Central Hub",
        stadium: "Isengard Arena / New Isengard Ground",
        park: "The Lakeside Promenade",
        waterFeature: "Lake Isengard"
      },
      awayKey: { friendship2: "Marthe", gala2: "Hippa", date2: "Coughpatton" },
      thriftShop: "Timber-Line Secondhand",
      shops: {
        formalwear: "Conglomerate Tailors",
        cleats: "Matrix 26 Lab Store",
        auto: "Heartland Auto Exchange",
        gifts: "Lakeview Galleries",
        cafe: "The Inquirer Newsstand Cafe"
      },
      easterEgg: {
        id: "egg_isengard",
        title: "The Sunken 1985 Mainframe",
        hub: "waterFeature",
        hint: "Take a boat out to the center of Lake Isengard at Evening dusk.",
        reward: "1985 Xenon Biometric Punch-Card Deck (8-Bit Tactical Sim HUD)"
      }
    },
    Marthe: {
      id: "Marthe", code: "T", state: "New Isengard",
      hubs: {
        oldTown: "Old Smugglers' Wharf",
        newTown: "Northern Cove Estates",
        mainStreet: "Seaside Promenade",
        trainStation: "Marthe Harbor Terminal",
        stadium: "Marthe Coastal Ground",
        park: "Dune-Crest Park",
        waterFeature: "The Pherton Sea"
      },
      awayKey: { friendship2: "New Isengard", gala2: "Coughpatton", date2: "Laklan" },
      thriftShop: "Salt-Stained Salvage",
      shops: {
        formalwear: "Harborview Resortwear",
        cleats: "Gale-Force Athletics",
        auto: "Coastal Cruising Motors",
        gifts: "Sea-Glass & Pearl Co.",
        cafe: "Smuggler's Cove Vinyl & Tea"
      },
      easterEgg: {
        id: "egg_marthe",
        title: "The Smuggler's Tide Bell",
        hub: "oldTown",
        hint: "Ring the tarnished brass harbor bell at Old Smugglers' Wharf during Coastal Fog.",
        reward: "1898 Maritime Brass Compass (+Captain Rapport)"
      }
    },
    Coughpatton: {
      id: "Coughpatton", code: "C", state: "Coughpatton",
      hubs: {
        oldTown: "Fort Point Cliffs",
        newTown: "Pherton Bay District",
        mainStreet: "Beacon Way",
        trainStation: "Coughpatton Coastal Station",
        stadium: "Fort Point Arena / Tidewater Ground / The Beacon Bowl",
        park: "Cliffside Overlook Park",
        waterFeature: "The Pherton Sea & Fort Point Cove"
      },
      awayKey: { friendship2: "Dian", gala2: "New Isengard", date2: "Hippa" },
      thriftShop: "The Lighthouse Lost & Found",
      shops: {
        formalwear: "Pherton Bay Clothiers",
        cleats: "Tidewater Cleat Co.",
        auto: "Bayfront Imports",
        gifts: "Fort Point Antiques",
        cafe: "The Lighthouse Roastery"
      },
      easterEgg: {
        id: "egg_coughpatton",
        title: "The Washed-Up 1997 Ball",
        hub: "waterFeature",
        hint: "Search the rocky tidal pools of Fort Point Cove at low tide.",
        reward: "Barnacle-Crusted Calodan Captain's Pennant"
      }
    },
    Laklan: {
      id: "Laklan", code: "L", state: "Coughpatton",
      hubs: {
        oldTown: "The Ironworks & Shipyard Row",
        newTown: "Canal-Side Renewal",
        mainStreet: "Foundry-Gate Street",
        trainStation: "Laklan Dockside Depot",
        stadium: "The Dockside Foundry",
        park: "Shipwrights' Green",
        waterFeature: "The Northern Shipping Canals & Pherton Sea"
      },
      awayKey: { friendship2: "Coughpatton", gala2: "Dian", date2: "Borin" },
      thriftShop: "The '97 Triangle Bin",
      shops: {
        formalwear: "Ironworks Suit & Thrift",
        cleats: "1997 Triangle Bootshop",
        auto: "Marrow Steel Used & Muscle",
        gifts: "Shipwrights' Guild Crafts",
        cafe: "Canal-Side Diner & Records"
      },
      easterEgg: {
        id: "egg_laklan",
        title: "The Foundry Ghost's Medal",
        hub: "stadium",
        hint: "Walk onto the penalty spot beneath the East Embankment at Midnight.",
        reward: "1997 'Triangle Kings' Winner's Medal (+10% Fog/Rain Set-Piece Accuracy)"
      }
    },
    Hippa: {
      id: "Hippa", code: "P", state: "Hippa",
      hubs: {
        oldTown: "The Alpine Citadel",
        newTown: "Highland Capital Quarter",
        mainStreet: "Stallion Avenue",
        trainStation: "Hippa Valley Grand Station",
        stadium: "Inter Hippa Arena / Real Hippa Ground",
        park: "Glacier Creek Botanical Gardens",
        waterFeature: "Glacier Creek & The Alpine Falls"
      },
      awayKey: { friendship2: "Diavlo", gala2: "Coughpatton", date2: "Hower" },
      thriftShop: "Switchback Ski & Sport Thrift",
      shops: {
        formalwear: "Alpine Chalet Couture",
        cleats: "Thin-Air Performance",
        auto: "Hower-Crag Mountain HQ",
        gifts: "Glacier Crystal Jewelers",
        cafe: "Summit Sound & Cocoa"
      },
      easterEgg: {
        id: "egg_hippa",
        title: "The Glacial Carabiner Shrine",
        hub: "waterFeature",
        hint: "Inspect the frozen stone basin behind The Alpine Falls in the Morning.",
        reward: "1970s Alpine Carabiner Keychain (+Cold Weather Stamina)"
      }
    },
    Borin: {
      id: "Borin", code: "B", state: "Hippa",
      hubs: {
        oldTown: "Timberline Quarter",
        newTown: "Western Pass Terrace",
        mainStreet: "Beacon Press Street",
        trainStation: "Borin Pass Railhead",
        stadium: "Borin Pass Ground",
        park: "Pine-Ridge Commons",
        waterFeature: "The Borin Gorge Stream"
      },
      awayKey: { friendship2: "Hower", gala2: "Diavlo", date2: "Burton" },
      thriftShop: "Ink & Wool Relics",
      shops: {
        formalwear: "Timberline Outfitters",
        cleats: "Pass-Guardian Sports",
        auto: "Western Pass Motors",
        gifts: "Borin Wood & Silver",
        cafe: "The Beacon Press Coffeehouse"
      },
      easterEgg: {
        id: "egg_borin",
        title: "The Unprinted 'Triangle Jinx' Issue",
        hub: "oldTown",
        hint: "Open the archive drawer behind the printing press in Timberline Quarter.",
        reward: "Playable 1997 Triangular Match Ball (Authentic Wobble Physics)"
      }
    },
    Hower: {
      id: "Hower", code: "W", state: "Hippa",
      hubs: {
        oldTown: "Old Quarry Village",


        newTown: "High-Ridge Estates",
        mainStreet: "Lakeside Promenade",
        trainStation: "Hower Summit Station",
        stadium: "Hower Peak Ground / Mirror-Lake Arena",
        park: "Mist-Shore Park",
        waterFeature: "Lake Hower"
      },
      awayKey: { friendship2: "Hippa", gala2: "Borin", date2: "Murillion" },
      thriftShop: "Quarry-Dust Vintage",
      shops: {
        formalwear: "Mirror-Lake Apparel",
        cleats: "Peak-Climber Athletics",
        auto: "Hower-Crag Summit Lot",
        gifts: "Mist-Shore Artisans",
        cafe: "Quarry Village Lounge"
      },
      easterEgg: {
        id: "egg_hower",
        title: "Djogo Costo's Morning Stone-Skip",
        hub: "waterFeature",
        hint: "Spot goalkeeper Djogo Costo along Lake Hower in the Morning.",
        reward: "Signed 2026 Yashin Trophy Gloves (+15% Penalty Composure)"
      }
    },
    Burton: {
      id: "Burton", code: "U_B", state: "Hippa",
      hubs: {
        oldTown: "Crag-Stone Square",
        newTown: "Bighorn Heights",
        mainStreet: "Highland Way",
        trainStation: "Burton Ridge Depot",
        stadium: "Crag-Stone Ground",
        park: "Bighorn Meadow",
        waterFeature: "Burton Mountain Spring & Brook"
      },
      awayKey: { friendship2: "Murillion", gala2: "Hippa", date2: "Kilgin" },
      thriftShop: "The Shepherd's Bale",
      shops: {
        formalwear: "Crag-Stone Tailoring",
        cleats: "Bighorn Turf & Track",
        auto: "Highland 4x4 Depot",
        gifts: "Shepherd's Gold & Goods",
        cafe: "Bighorn Meadow Cafe"
      },
      easterEgg: {
        id: "egg_burton",
        title: "The Highland Ram's Horn",
        hub: "park",
        hint: "Search the stone cairn at the edge of Bighorn Meadow.",
        reward: "Highland Shepherd's Wool Pennant"
      }
    },
    Murillion: {
      id: "Murillion", code: "U", state: "Murillion",
      hubs: {
        oldTown: "The Honeycomb Quarter",
        newTown: "Basin Tech District",
        mainStreet: "Stinger Boulevard",
        trainStation: "Murillion Basin Terminal",
        stadium: "The Hive Ground / The Mystic Bowl",
        park: "The Botanical Meadow",
        waterFeature: "Lake Murillion"
      },
      awayKey: { friendship2: "Houz", gala2: "Kilgin", date2: "Dian" },
      thriftShop: "The Nectar & Thread Co-Op",
      shops: {
        formalwear: "Honeycomb Formalwear",
        cleats: "Swarm Speed & Cleats",
        auto: "Basin Tech Motors",
        gifts: "Amber & Nectar Gifts",
        cafe: "Botanical Beats Cafe"
      },
      easterEgg: {
        id: "egg_murillion",
        title: "The Moving Staircases & Witch-Weave Room",
        hub: "stadium",
        hint: "Climb the shifting stone alley behind Hogwarts FC's Mystic Bowl.",
        reward: "Yvresse 'Witch-Weave' Iridescent Jersey"
      }
    },
    Kilgin: {
      id: "Kilgin", code: "K", state: "Murillion",
      hubs: {
        oldTown: "The Mill Quarter",
        newTown: "Basin Plaza",
        mainStreet: "Academy Way",
        trainStation: "Kilgin South Station",
        stadium: "Kilgin Academy Ground",
        park: "Lakeside Commons",
        waterFeature: "Lake Kilgin"
      },
      awayKey: { friendship2: "Murillion", gala2: "Houz", date2: "Moulath" },
      thriftShop: "Mill-Wheel Hand-Me-Downs",
      shops: {
        formalwear: "Golden Stitch Boutique",
        cleats: "Academy Pro Outfitter",
        auto: "South-Bank Auto Plaza",
        gifts: "Willow-Wood Keepsakes",
        cafe: "Mill Quarter Vinyl Cafe"
      },
      easterEgg: {
        id: "egg_kilgin",
        title: "The Proximity Trench Whistle",
        hub: "stadium",
        hint: "Walk along the stone drainage trench at The Spire of Kilgin before kickoff.",
        reward: "Golden Academy Whistle (+Tactical Stamina Perk)"
      }
    },
    Dian: {
      id: "Dian", code: "D", state: "Dian",
      hubs: {
        oldTown: "The Leone Quarter & Old Royal Row",
        newTown: "The Diamond District",
        mainStreet: "Jewelers' Mile",
        trainStation: "Dian Grand Union Station",
        stadium: "The Diamond Arena / Real Dian Ground / The Savanna Ground",
        park: "Wea Oasis Gardens",
        waterFeature: "The Wea Oasis & Western Canal"
      },
      awayKey: { friendship2: "Houz", gala2: "Murillion", date2: "Whixhetton" },
      thriftShop: "Old Royal Row Consignment",
      shops: {
        formalwear: "Mariposa Flagship Atelier",
        cleats: "Carat-Class Athletics",
        auto: "Dian-Vance Grand Salon",
        gifts: "The Dian Diamond House",
        cafe: "Oasis VIP Listening Lounge"
      },
      easterEgg: {
        id: "egg_dian",
        title: "The Myth of the Fifth Chair",
        hub: "newTown",
        hint: "Inspect the bolted-down Calodan marble pedestal inside The Dian Grand Theater.",
        reward: "Miniature Bronze Hall of Fame Bust ('Il Clasico Legend' Title)"
      }
    },
    Moulath: {
      id: "Moulath", code: "O", state: "Moulath",
      hubs: {
        oldTown: "The Quarry & Miners' Row",
        newTown: "North-Bank Commons",
        mainStreet: "Cinder Avenue",
        trainStation: "Moulath Quarry Depot",
        stadium: "The Cinder Bowl",
        park: "Ash-Ridge Park",
        waterFeature: "The Whixhetton River"
      },
      awayKey: { friendship2: "Dian", gala2: "Houz", date2: "Marchs" },
      thriftShop: "Cinder-Block Rag & Bone",
      shops: {
        formalwear: "North-Bank Suit Co.",
        cleats: "Quarry-Grit Football",
        auto: "Cinder Block Motors",
        gifts: "50+1 Community Goods",
        cafe: "Miners' Row Diner & Jukebox"
      },
      easterEgg: {
        id: "egg_moulath",
        title: "The Underground 'Smog-Gate' Valve",
        hub: "oldTown",
        hint: "Inspect the locked brass pressure gauge beneath The Cinder Bowl.",
        reward: "Belovakian Railway Respirator Mask"
      }
    },
    Whixhetton: {
      id: "Whixhetton", code: "WHX", state: "Moulath",
      hubs: {
        oldTown: "The Old Bridge Settlement",
        newTown: "Castello Estates",
        mainStreet: "River-Cross High Street",
        trainStation: "Whixhetton Crossing Station",
        stadium: "River-Cross Ground",
        park: "Willow-Bank Greenway",
        waterFeature: "The Whixhetton River"
      },
      awayKey: { friendship2: "New Isengard", gala2: "Dian", date2: "Houz" },
      thriftShop: "Troll-Bridge Treasures",
      shops: {
        formalwear: "Castello Estates Clothiers",
        cleats: "River-Cross Tactical Gear",
        auto: "Bridge-Plaza Exotics",
        gifts: "Stone-Arch Fine Gifts",
        cafe: "Willow-Bank Espresso"
      },
      easterEgg: {
        id: "egg_whixhetton",
        title: "Seraphina Vance's Morning Jog",
        hub: "park",
        hint: "Keep pace with Seraphina Vance along Willow-Bank Greenway in the Morning.",
        reward: "Holographic 'Empress of the Flight' Cleats (+5% Sprint Acceleration)"
      }
    },
    Marchs: {
      id: "Marchs", code: "S", state: "Marchs",
      hubs: {
        oldTown: "The Fen & Canal Quarter",
        newTown: "Cape Pherton Marina",
        mainStreet: "Tusker Promenade",
        trainStation: "Marchs Peninsula Terminus",
        stadium: "Marchs Mudbowl / Cape Pherton Ground",
        park: "Marshland Reserve Park",
        waterFeature: "Cape Pherton (Pherton Sea & River Doung)"
      },
      awayKey: { friendship2: "Houz", gala2: "New Isengard", date2: "Dian" },
      thriftShop: "Marshland Driftwood Thrift",
      shops: {
        formalwear: "Cape Pherton Marina Style",
        cleats: "Mudbowl & Turf Gear",
        auto: "Peninsula Auto Works",
        gifts: "Ivory-Tusk & Maritime Art",
        cafe: "Boardwalk Records & Brew"
      },
      easterEgg: {
        id: "egg_marchs",
        title: "The Phantom Foghorn",
        hub: "waterFeature",
        hint: "Stand at the tip of Cape Pherton at 1:00 AM Midnight.",
        reward: "Luchasa Maritime Brass Foghorn (Penthouse Goal Horn)"
      }
    }
  },


  clubs: [
    { id: "houz_fc", name: "Houz FC", city: "Houz", tier: "Title Contender", wage: 150000, rating: 88, stadium: "The Grand Coliseum (The Greenhouse)", quirk: "Glass Dome Humidity", ritual: "The 1898 Limestone Tap", coach: "Hans-Dieter 'The Architect' Berlin", captainM: "Noel Sanders", captainF: "Lyra Hower", divaM: "Dani Wilmez", divaF: "Valerie Stone-Vance", quietM: "Celeborn West", quietF: "Clara Valen" },
    { id: "sf_elite", name: "SF Elite", city: "Houz", tier: "Luxury Giant", wage: 150000, rating: 89, stadium: "The Citadel of Light", quirk: "Holographic Tech & Afternoon Sun Glare", ritual: "The Sun-Prism Walkout", coach: "Marcus 'The General' Sterling", captainM: "Gregor Thorne", captainF: "Seraphina Vance", divaM: "Devon Rubi", divaF: "Marlena Teel", quietM: "Silas Reed", quietF: "Nimue Reed" },
    { id: "zoung_fc", name: "Zoung FC", city: "Zoung", tier: "Mid-Table", wage: 90000, rating: 79, stadium: "Zoung Frontier Ground", quirk: "Borderland Winds", ritual: "The Border Bell Toll", coach: "Grigor 'The Ram' Gorka", captainM: "Aniruddah Neuville", captainF: "Anastasia Neuville", divaM: "Rico Riverbend", divaF: "Roxanne Riverbend", quietM: "Varda Zoung", quietF: "Vera Zoung" },
    { id: "ac_doung", name: "AC Doung", city: "Houz", tier: "Mid-Table", wage: 95000, rating: 80, stadium: "AC Doung Stadium", quirk: "River-Gale Crosswinds", ritual: "The Ferryman's Oar Salute", coach: "Marco 'The Ferryman' Russo", captainM: "Jude Doung", captainF: "Julia Doung", divaM: "Leo Boulevard", divaF: "Luna Boulevard", quietM: "Emil Ferry", quietF: "Emily Ferry" },


    { id: "diavlo_city", name: "Diavlo City", city: "Diavlo", tier: "Rising Contender", wage: 110000, rating: 84, stadium: "The Obsidian Spires Arena", quirk: "High Altitude (-15% Visiting Stamina)", ritual: "The Crimson Clock Ignition", coach: "Darius 'The Press' Vrandosk", captainM: "Kieran 'The Spire' Borin", captainF: "Eliana Solis-Vance", divaM: "Matteo Diavlo", divaF: "Isolde Sterling", quietM: "Bastian Holt", quietF: "Miriam Holt" },
    { id: "real_fc", name: "Real FC", city: "Diavlo", tier: "Relegation Battle", wage: 65000, rating: 74, stadium: "The Obsidian Spires Arena", quirk: "High Altitude", ritual: "The Gilded Crest Bow", coach: "Arthur 'The Old Guard' Pendelton-Vance", captainM: "Beckett Thane Jr.", captainF: "Eleanor Thane", divaM: "Cassian Royal", divaF: "Valeria Royal", quietM: "Qanat Foster", quietF: "Qiana Foster" },
    { id: "sauron_sc", name: "Sauron SC", city: "Diavlo", tier: "Title Contender", wage: 135000, rating: 86, stadium: "The Black Gate Arena", quirk: "Volcanic Pyro Smoke", ritual: "The Iron Gate Slam", coach: "Malakor 'The Chancellor' Vane", captainM: "Titus Sovereign", captainF: "Sybilla Sovereign", divaM: "Dorian Spire", divaF: "Sabrina Spire", quietM: "Lucian Obsidian", quietF: "Lydia Obsidian" },
    { id: "ac_new_isengard", name: "AC New Isengard", city: "New Isengard", tier: "Rising Upstart", wage: 100000, rating: 83, stadium: "Isengard Arena", quirk: "Central Plains Lake Winds", ritual: "The Matrix 26 Sync-Check", coach: "Viktor 'The Overhaul' Kael", captainM: "Atticus Brassington", captainF: "Mina le Goff", divaM: "Nicholas Ramirez", divaF: "Aurelia Thornhill", quietM: "Elidor Hower", quietF: "Tessa Frost" },
    { id: "new_isengard_fc", name: "New Isengard FC", city: "New Isengard", tier: "Mid-Table", wage: 85000, rating: 78, stadium: "New Isengard Ground", quirk: "Timber-Yard Mist", ritual: "The Sawdust Scatter", coach: "Lukas 'The Clockwork' Weber Jr.", captainM: "Isildur Hinnapoli", captainF: "Ingrid Hinnapoli", divaM: "Tristan Lake", divaF: "Tessa Lake", quietM: "Beren Isengard", quietF: "Freya Isengard" },
    { id: "marthe_fc", name: "Marthe FC", city: "Marthe", tier: "Mid-Table", wage: 85000, rating: 78, stadium: "Marthe Coastal Ground", quirk: "Pherton Sea Gales", ritual: "The Tide-Gauge Touch", coach: "Henrik 'The Gale' Lindstrom", captainM: "Stellan Harbor", captainF: "Signe Harbor", divaM: "Kieran Cove", divaF: "Kaia Cove", quietM: "Nils Marthe", quietF: "Nina Marthe" },
    { id: "laklan_sc", name: "Laklan SC", city: "Laklan", tier: "Hardcore Underdog", wage: 50000, rating: 72, stadium: "The Dockside Foundry", quirk: "Harbor Fog & Rust", ritual: "The Open-Air Salutation", coach: "Hendrik 'The Hammer' Krag", captainM: "Caleb Mercer", captainF: "Brenna Mercer", divaM: "Jaxson Laklan", divaF: "Sienna Laklan", quietM: "Toby Coughpatton", quietF: "Nora Coughpatton" },
    { id: "coughpatton_utd", name: "Coughpatton United", city: "Coughpatton", tier: "Mid-Table", wage: 95000, rating: 81, stadium: "Fort Point Arena", quirk: "Cliffside Crosswinds", ritual: "The Three-Star Banner Touch", coach: "Damian 'The Rebuilder' Blake", captainM: "Jaxson Hayes", captainF: "Jasmine Hayes", divaM: "Rory Cliff", divaF: "Rosalie Cliff", quietM: "Gavin Port", quietF: "Grace Port" },
    { id: "rio_fc", name: "RIO FC", city: "Coughpatton", tier: "Mid-Table", wage: 85000, rating: 78, stadium: "Tidewater Ground", quirk: "Coastal Surf Mist", ritual: "The Harbor Horn Blast", coach: "Carlos 'The Mariner' Mendoza", captainM: "Rafael Rio", captainF: "Raquel Rio", divaM: "Milo Tide", divaF: "Maya Tide", quietM: "Tomas Beacon", quietF: "Tamara Beacon" },
    { id: "lighthouse_fc", name: "Lighthouse FC", city: "Coughpatton", tier: "Mid-Table", wage: 80000, rating: 77, stadium: "The Beacon Bowl", quirk: "Lighthouse Beam Sweep", ritual: "The Beacon Sweep", coach: "Cormac 'The Keeper' Tide Sr.", captainM: "Callum Watch", captainF: "Camille Watch", divaM: "Finn Lantern", divaF: "Fiona Lantern", quietM: "Owen Mist", quietF: "Olivia Mist" },
    { id: "inter_hippa", name: "Inter Hippa FC", city: "Hippa", tier: "Rising Contender", wage: 105000, rating: 82, stadium: "Inter Hippa Arena", quirk: "Thin Alpine Air", ritual: "The Alpine Carabiner Link", coach: "Enzo 'The Mountaineer' Rossi Jr.", captainM: "Lorenzo Peak", captainF: "Lucia Peak", divaM: "Marco Summit", divaF: "Marina Summit", quietM: "Leo Alpine", quietF: "Lena Alpine" },
    { id: "real_hippa", name: "Real Hippa", city: "Hippa", tier: "Mid-Table", wage: 80000, rating: 76, stadium: "Real Hippa Ground", quirk: "Freezing Mountain Drafts", ritual: "The Glacier Ice-Splash", coach: "Konrad 'The Crag' Stein", captainM: "Friedrich Crag", captainF: "Frieda Crag", divaM: "Sebastian Ridge", divaF: "Sophia Ridge", quietM: "Anton Valley", quietF: "Anna Valley" },
    { id: "borin_fc", name: "Borin FC", city: "Borin", tier: "Mid-Table", wage: 85000, rating: 78, stadium: "Borin Pass Ground", quirk: "Timberline Gorge Gusts", ritual: "The Front-Page Pin-Up", coach: "Magnus Borin", captainM: "Garrett Borin", captainF: "Greta Borin", divaM: "Jaxon Pass", divaF: "Juliet Pass", quietM: "Silas Timber", quietF: "Sylvia Timber" },
    { id: "hower_utd", name: "Hower United", city: "Hower", tier: "Mid-Table", wage: 90000, rating: 79, stadium: "Hower Peak Ground", quirk: "Glacial Lake Mist", ritual: "The Quarry Chisel Strike", coach: "Nikolai Volkov Jr.", captainM: "Callum Highland", captainF: "Celine Highland", divaM: "Dorian Frost", divaF: "Dahlia Frost", quietM: "Tobias Hale", quietF: "Thalia Hale" },
    { id: "lake_hower", name: "Lake Hower Sport", city: "Hower", tier: "Mid-Table", wage: 85000, rating: 77, stadium: "Mirror-Lake Arena", quirk: "Slick Dew Turf", ritual: "The Mist-Pier Circle", coach: "Renato Castellanos Jr.", captainM: "Elias Lake", captainF: "Evelyn Lake", divaM: "Fabian Mirror", divaF: "Freya Mirror", quietM: "Jonas Mist", quietF: "Juno Mist" },
    { id: "burton_utd", name: "Burton United", city: "Burton", tier: "Mid-Table", wage: 80000, rating: 76, stadium: "Crag-Stone Ground", quirk: "Highland Plateau Winds", ritual: "The Highland Wool Walkout", coach: "Declan 'The Blitz' Sterling", captainM: "Garrett Stone", captainF: "Gemma Stone", divaM: "Liam Bighorn", divaF: "Lily Bighorn", quietM: "Caleb Crag", quietF: "Chloe Crag" },
    { id: "murillion_hive", name: "Murillion Hive", city: "Murillion", tier: "Mid-Table", wage: 95000, rating: 81, stadium: "The Hive Ground", quirk: "Swarming Crowd Acoustics", ritual: "The Honeycomb Huddle", coach: "Hovo Roscoe Sr.", captainM: "Kellan Hive", captainF: "Keira Hive", divaM: "Zane Honey", divaF: "Zara Honey", quietM: "Milo Stinger", quietF: "Maya Stinger" },
    { id: "kilgin_utd", name: "Kilgin United", city: "Kilgin", tier: "Mid-Table", wage: 90000, rating: 80, stadium: "Kilgin Academy Ground", quirk: "Proximity Trench Stomp", ritual: "The Trench Stomp", coach: "Tiberius 'The Iron Anchor' Vale", captainM: "Ulloriaq Shearer", captainF: "Una Shearer", divaM: "Jaxon Kilgin", divaF: "Jade Kilgin", quietM: "Ori Basin", quietF: "Aria Basin" },
    { id: "hogwarts_fc", name: "Hogwarts FC", city: "Murillion", tier: "Mid-Table", wage: 95000, rating: 81, stadium: "The Mystic Bowl", quirk: "Inverted Acoustic Echo Domes", ritual: "The Echo-Dome Clap", coach: "Aldous Mirage", captainM: "Cedric Gryff", captainF: "Celeste Gryff", divaM: "Draco Wyrm", divaF: "Daphne Wyrm", quietM: "Neville Sprout", quietF: "Luna Sprout" },
    { id: "fc_dian", name: "FC Dian", city: "Dian", tier: "Title Contender", wage: 140000, rating: 87, stadium: "The Diamond Arena", quirk: "Refracted Prism Lights", ritual: "The Prism Laser Arch", coach: "Mireille Laurent", captainM: "Jasper 'The Architect' Vance Jr.", captainF: "Juliana Vance", divaM: "Sienna Jewel", divaF: "Nadia Jewel", quietM: "Victor Prism", quietF: "Victoria Prism" },
    { id: "real_dian", name: "Real Dian", city: "Dian", tier: "Relegation Battle", wage: 65000, rating: 73, stadium: "Real Dian Ground", quirk: "Dry Western Heat", ritual: "The Velvet Ribbon Knot", coach: "Kelvin 'The Iron Wall' Voss Jr.", captainM: "Malcolm Plains", captainF: "Maya Plains", divaM: "Leo Crown", divaF: "Leah Crown", quietM: "Simon West", quietF: "Simone West" },
    { id: "lions_club", name: "Lion's Club", city: "Dian", tier: "Mid-Table", wage: 90000, rating: 79, stadium: "The Savanna Ground", quirk: "Deafening Lion-Roar PA", ritual: "The Mane Roar", coach: "Mateo 'El Sol' Valdes Sr.", captainM: "Damon Leone", captainF: "Diana Leone", divaM: "Rocco Mane", divaF: "Roxy Mane", quietM: "Tariq Savanna", quietF: "Tabitha Savanna" },
    { id: "moulath_utd", name: "Moulath United", city: "Moulath", tier: "Mid-Table", wage: 90000, rating: 80, stadium: "The Cinder Bowl", quirk: "Sunken Volcanic Quarry Air", ritual: "The Ash-Palm Rub", coach: "Silas 'The Triangle King' Vane-Moor", captainM: "Gideon Quarry", captainF: "Giselle Quarry", divaM: "Ashton Cinder", divaF: "Ariana Cinder", quietM: "Emmett Ash", quietF: "Emma Ash" },
    { id: "whixhetton_fc", name: "Whixhetton FC", city: "Whixhetton", tier: "Mid-Table", wage: 90000, rating: 79, stadium: "River-Cross Ground", quirk: "River-Bridge Mist", ritual: "The Toll-Coin Toss", coach: "Hana Sato", captainM: "Ronan River", captainF: "Rowan River", divaM: "Castello Valen", divaF: "Camila Valen", quietM: "Finn Current", quietF: "Faye Current" },
    { id: "sporting_marchs", name: "Sporting Marchs", city: "Marchs", tier: "Mid-Table", wage: 80000, rating: 76, stadium: "Marchs Mudbowl", quirk: "Heavy Waterlogged Turf", ritual: "The Tusker Foot-Stomp", coach: "Brutus 'The Iron-Lung' Mercer Sr.", captainM: "Magnus Tusker", captainF: "Maren Tusker", divaM: "Kai Peninsula", divaF: "Kaia Peninsula", quietM: "Lukas Marsh", quietF: "Lina Marsh" },


    { id: "fc_marchs", name: "FC Marchs", city: "Marchs", tier: "Mid-Table", wage: 85000, rating: 78, stadium: "Cape Pherton Ground", quirk: "Salt-Spray Sea Breeze", ritual: "The Mud-Check Kick", coach: "Zara Al-Fayed", captainM: "Tariq Cape", captainF: "Tara Cape", divaM: "Devon Pherton", divaF: "Diana Pherton", quietM: "Noah Doung", quietF: "Naomi Doung" }
  ],


  highways: [
    { id: "R1", name: "Route 1: Pherton Sea Coastal Hwy", color: "Baby Blue", path: "Coughpatton -> Laklan -> New Isengard -> Marthe -> Marchs", outpost: "Pherton Bluff", trial: "The Pherton Sea Lighthouse Sprint ($20k)", egg: "The Ghost Beacon of 1912" },
    { id: "I-97", name: "Interstate 97: River Doung Expressway", color: "Dark Blue", path: "Marchs -> Houz -> Zoung", outpost: "Iron-Spur Crossing", trial: "The Glass-Dome Express ($15k)", egg: "The Midnight Freight Train Race" },
    { id: "I-5", name: "Interstate 5: Southern Alpine Rimway", color: "Red", path: "Hippa -> Southern Mountain Border -> Zoung", outpost: "Cinder-Pass Junction", trial: "The Obsidian Pass Descent ($75k)", egg: "The Frozen 1930 Campsite" },
    { id: "R12", name: "Route 12: Western Frontier Parkway", color: "Magenta", path: "Coughpatton -> Western Border -> Borin -> Hippa", outpost: "Scrub-Line Oasis", trial: "The Western Mirage Run ($22k)", egg: "The Roadside UFO / Airship Sighting" },
    { id: "I-1", name: "Interstate 1: The Sovereign Spine", color: "Gold", path: "Coughpatton -> Dian -> Diavlo", outpost: "Carat-Creek Rest", trial: "The Diamond Mile Midnight Run ($30k)", egg: "The Buried Diamond Time Capsule" },
    { id: "R26", name: "Route 26: Matrix-26 Turnpike", color: "Purple", path: "Dian -> Moulath -> Houz", outpost: "Telemetry Flats", trial: "The Lake Isengard Causeway Circuit ($35k)", egg: "The Rogue Matrix-26 Test Drone" },
    { id: "R4", name: "Route 4: Whixhetton River Pkwy", color: "Teal", path: "New Isengard -> Moulath -> Diavlo -> Borin", outpost: "Whixhetton Ferry-Ford", trial: "The River-Ford Valley Dash ($18k)", egg: "The Troll-Bridge Toll Coin" },
    { id: "R8", name: "Route 8: Heartland-Highland Pass", color: "Dark Green", path: "Hippa -> Hower -> Kilgin -> Murillion -> Zoung", outpost: "Quarry-Mist Hollow", trial: "The Hippa-Hower Alpine Switchbacks ($25k)", egg: "The Echoing Quarry Chant" },
    { id: "SR-19", name: "SR-19: Shipyard-Diamond Cutoff", color: "Gray", path: "Laklan -> Dian", outpost: null, trial: null, egg: null },
    { id: "SR-33", name: "SR-33: Cinder-Canal Parkway", color: "Gray", path: "Laklan -> Moulath", outpost: null, trial: null, egg: null },
    { id: "SR-41", name: "SR-41: Smuggler's Coast Connector", color: "Gray", path: "Moulath -> Marthe", outpost: null, trial: null, egg: null },
    { id: "SR-48", name: "SR-48: Spire-Millway Pass", color: "Gray", path: "Diavlo -> Kilgin", outpost: null, trial: null, egg: null },
    { id: "SR-52", name: "SR-52: Honeycomb-Border Spur", color: "Gray", path: "Murillion -> I-5", outpost: null, trial: null, egg: null },
    { id: "SR-64", name: "SR-64: Slate-Quarry Descent", color: "Gray", path: "Hower -> I-5", outpost: null, trial: null, egg: null },
    { id: "SR-77", name: "SR-77: Alpine Switchback Cutoff", color: "Gray", path: "Hippa -> R8", outpost: null, trial: null, egg: null }
  ],


  trains: [
    { id: "C-1", region: "Coast", tier: "Free", cost: 0, clockHours: 4, staminaMod: -10, name: "The Dockworker's Tide-Local", route: ["Laklan", "Coughpatton", "Marthe", "Marchs"], perk: "100% Undetectable by Paparazzi + David Shoun Rumors" },
    { id: "C-2", region: "Coast", tier: "Moderate", cost: 250, clockHours: 1.5, staminaMod: 0, name: "The Pherton-Doung Harborliner", route: ["Coughpatton", "New Isengard", "Houz", "Zoung"], perk: "Away-Day Diner Encounter with Off-Duty GSF Referees" },
    { id: "C-3", region: "Coast", tier: "Exorbitant", cost: 3500, clockHours: 0.5, staminaMod: 100, name: "The Citadel Kinetic 'Aqua-Lev'", route: ["New Isengard", "Houz", "Marchs"], perk: "Free on Corporate Path; +5% First-15-Min Composure" },
    { id: "M-1", region: "Mountain", tier: "Free", cost: 0, clockHours: 4, staminaMod: -10, name: "The Quarry & Timber Freight Spur", route: ["Borin", "Hippa", "Burton", "Hower"], perk: "Zero Paparazzi Radar in Mountain Passes" },
    { id: "M-2", region: "Mountain", tier: "Moderate", cost: 300, clockHours: 1.5, staminaMod: 0, name: "The Alpine Switchback Flyer", route: ["Diavlo", "Borin", "Hower", "Hippa"], perk: "Clears High-Altitude Fatigue Before Away Matches" },
    { id: "M-3", region: "Mountain", tier: "Exorbitant", cost: 4000, clockHours: 0.5, staminaMod: 100, name: "The Sovereign Royal Orient", route: ["Diavlo", "Hippa"], perk: "+10% Gala Cadence Timing Window on Arrival" },
    { id: "P-1", region: "Plains", tier: "Free", cost: 0, clockHours: 4, staminaMod: -10, name: "The Mill-Wheel Heartland Local", route: ["Moulath", "Whixhetton", "Kilgin", "Murillion"], perk: "Boosts Supporter Respect + Free Commuter Snacks" },
    { id: "P-2", region: "Plains", tier: "Moderate", cost: 250, clockHours: 1.5, staminaMod: 0, name: "The Matrix-26 Central Turnpike Rail", route: ["Dian", "Moulath", "Whixhetton", "Murillion", "Kilgin"], perk: "Fastest Standard Cross-Plains Shopping Link" },
    { id: "P-3", region: "Plains", tier: "Exorbitant", cost: 5000, clockHours: 0.5, staminaMod: 100, name: "The Dian-Vance 'Carat-Class' Bullet", route: ["Dian", "Whixhetton", "Houz"], perk: "+Fame & Corporate Executive Eavesdropping Hints" }
  ]
};