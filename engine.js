// ============================================================================
// FILE 4 OF 6: engine.js (PART 1 OF 2 - DOCS-SAFE)
// Core State, New Career Reset, HUD Sync & 7-Hub City Navigation
// ============================================================================


const SAVE_KEY = "league1_save_v3";
const DAY_PHASES = ["MORNING", "AFTERNOON", "EVENING", "MIDNIGHT"];
const WEATHERS = ["CLEAR SUN", "COASTAL FOG", "HEAVY RAIN"];


function getDefaultState() {
  return {
    mc: {
      firstName: "Gary",
      lastName: "Larson",
      gender: "Male",
      orientation: "Straight",
      personality: "Humble",
      hometown: "Laklan",
      ovr: 74
    },
    clubId: null,
    currentCity: "Laklan",
    currentHub: "stadium",
    allegiance: null,
    loveInterestId: null,
    rejectedLoveId: null,
    rivalObj: null,


    dayIndex: 0,
    phaseIndex: 0,
    weather: "CLEAR SUN",


    act: "PROLOGUE",
    storyStep: "prologue_tape",
    matchday: 0,
    points: 0,
    goals: 0,
    assists: 0,
    cleanSheets: 0,
    avgRating: 0.0,
    ballotPoints: 0,
    spotlightsCleared: [],


    cash: 5000,
    fameTier: 1,
    carId: "car_t1_fm",
    homeId: "home_t1",
    bagId: "bag_t1",
    inventory: [],
    equippedOutfit: "Academy Tracksuit",
    equippedCleats: "Standard Academy Boots",
    equippedBall: "Standard Matrix 26 Ball",
    hasInterviewSuit: false,
    hasGalaOutfit: false,


    flags: {
      tunnelSneakDone: false,
      proTrainingCount: 0,
      friendship1: false,
      friendship2: false,
      friendship3: false,
      trust1: false,
      trust2: false,
      trust3: false,
      trust4: false,
      gala1Done: false,
      gala2Done: false,
      smokingGunDone: false,
      date1Done: false,
      date2Done: false,
      gala3Done: false,
      burnerPhoneDone: false,
      date3Done: false,
      odoyleDone: false,
      vaultHeistDone: false,
      cageShowdownDone: false,
      pressConf4Done: false,
      seasonComplete: false
    },
    cageWins: [],
    foundEggs: [],
    activePaper: {
      source: "THE BORIN BEACON // FRONT PAGE",
      headline: "\"ACADEMY GRADUATION SHOWCASE SET TO KICK OFF NEW MORDOR SUMMER\"",
      bark: "Street Buzz: Locals are watching to see which League 1 club signs the next big hometown prospect."
    },
    headlinesHistory: [],
    messages: [
      { from: "Luis Garcia (Academy Coach)", text: "Big night tonight! Scouts from across New Mordor—including Steven Ashbury—are watching the showcase." }
    ],
    waveIndex: 0
  };
}


let STATE = getDefaultState();


function initGame() {
  const saved = localStorage.getItem(SAVE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      const fresh = getDefaultState();
      STATE = {
        ...fresh,
        ...parsed,
        mc: { ...fresh.mc, ...(parsed.mc || {}) },
        flags: { ...fresh.flags, ...(parsed.flags || {}) }
      };
    } catch (e) {
      console.warn("Save load skipped:", e);
      STATE = getDefaultState();
    }
  }
  updateHUD();
  if (typeof renderStoryBeat === "function") {
    renderStoryBeat(STATE.storyStep || "prologue_tape");
  }
}


function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(STATE));
  } catch (e) {
    console.warn("Save skipped:", e);
  }
}


function startNewCareer(skipPrompt) {
  if (!skipPrompt && !confirm("Start a brand new career? Your current progress will be wiped.")) {
    return;
  }
  localStorage.removeItem(SAVE_KEY);
  localStorage.removeItem("league1_save_v2");
  localStorage.removeItem("league1_save_v1");
  STATE = getDefaultState();
  const modal = document.getElementById("phone-modal");
  if (modal) modal.classList.remove("open");
  updateHUD();
  if (typeof renderStoryBeat === "function") {
    renderStoryBeat("prologue_tape");
  }
}


function resetSave() {
  startNewCareer(true);
}


function getFormattedDate() {
  const start = new Date(2027, 5, 3);
  start.setDate(start.getDate() + STATE.dayIndex);
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  return days[start.getDay()] + ", " + months[start.getMonth()] + " " + start.getDate() + ", " + start.getFullYear();
}


function getClub() {
  if (typeof WORLD_DATA === "undefined") return null;
  return WORLD_DATA.clubs.find(c => c.id === STATE.clubId) || null;
}


function getCity() {
  if (typeof WORLD_DATA === "undefined") return { id: "Laklan", hubs: {} };
  return WORLD_DATA.cities[STATE.currentCity] || WORLD_DATA.cities["Houz"];
}


function publishHeadline(source, headline, bark) {
  STATE.activePaper = { source, headline, bark };
  STATE.headlinesHistory.unshift({ date: getFormattedDate(), source, headline });
  if (STATE.headlinesHistory.length > 15) STATE.headlinesHistory.pop();
  updateHUD();
}


function addMessage(from, text) {
  STATE.messages.unshift({ from, text, date: getFormattedDate() });
}


function safeSetText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}


function updateHUD() {
  const city = getCity();
  const club = getClub();
  const phase = DAY_PHASES[STATE.phaseIndex] || "MORNING";
  const hubLabel = (city.hubs && city.hubs[STATE.currentHub]) ? city.hubs[STATE.currentHub].toUpperCase() : "HUB";


  safeSetText("hud-location", city.id.toUpperCase() + " // " + hubLabel);
  safeSetText("hud-clock", getFormattedDate() + " - " + phase);
  safeSetText("hud-weather", STATE.weather);
  safeSetText("hud-cash", "$" + STATE.cash.toLocaleString());
  safeSetText("hud-fame", "TIER " + STATE.fameTier + " FAME");
  safeSetText("city-badge", city.id.toUpperCase());
  safeSetText("md-badge", "MD " + STATE.matchday + " / 40");


  safeSetText("stage-act", STATE.act + " // NEW MORDOR 2027-28");
  safeSetText("stage-club", club ? (club.name.toUpperCase() + " (" + (STATE.mc.gender === "Female" ? "LEAGUE A" : "LEAGUE 1") + ")") : "UNATTACHED ROOKIE");


  safeSetText("paper-source", STATE.activePaper.source);
  safeSetText("paper-headline", STATE.activePaper.headline);
  safeSetText("paper-bark", STATE.activePaper.bark);


  safeSetText("mc-ovr", "OVR " + STATE.mc.ovr + " - " + STATE.avgRating.toFixed(1) + " RAT");
  safeSetText("stat-name", STATE.mc.firstName + " " + STATE.mc.lastName);
  safeSetText("stat-div", STATE.mc.gender === "Female" ? "League A (Women's)" : "League 1 (Men's)");
  safeSetText("stat-pers", STATE.mc.personality);
  safeSetText("stat-allegiance", STATE.allegiance || "Undecided");
  safeSetText("stat-ga", STATE.goals + " Goals - " + STATE.assists + " Assists");
  safeSetText("stat-cage", STATE.cageWins.length + " / 18 Squads");
  safeSetText("stat-eggs", STATE.foundEggs.length + " / 20 Found");


  if (club) {
    const isF = STATE.mc.gender === "Female";
    safeSetText("cast-coach", club.coach);
    safeSetText("cast-captain", isF ? club.captainF : club.captainM);
    safeSetText("cast-diva", isF ? club.divaF : club.divaM);
    safeSetText("cast-quiet", isF ? club.quietF : club.quietM);
  }


  if (typeof GAME_ITEMS !== "undefined") {
    const li = GAME_ITEMS.loveInterests.find(l => l.id === STATE.loveInterestId);
    safeSetText("cast-love", li ? li.name : "Gala 1 Tug-of-War");
    safeSetText("cast-rival", STATE.rivalObj ? (STATE.rivalObj.name + " (" + STATE.rivalObj.clubName + ")") : "TBD");


    const car = GAME_ITEMS.cars.find(c => c.id === STATE.carId);
    const home = GAME_ITEMS.homes.find(h => h.id === STATE.homeId);
    const bag = GAME_ITEMS.bags.find(b => b.id === STATE.bagId);
    safeSetText("asset-car", car ? (car.name + " (T" + car.tier + ")") : "Tier 1 Beater");
    safeSetText("asset-home", home ? (home.name + " (T" + home.tier + ")") : "Tier 1 Flat");
    safeSetText("asset-bag", bag ? (bag.name + " (T" + bag.tier + ")") : "Tier 1 Sling");


    const st = GAME_ITEMS.waveStations[STATE.waveIndex] || GAME_ITEMS.waveStations[0];
    const tr = st.tracks[STATE.dayIndex % st.tracks.length];
    safeSetText("wave-now-playing", "WAVE RADIO: " + st.freq + " " + st.name.toUpperCase() + " — \"" + tr + "\"");
  }


  saveGame();
}


function advanceDayPhase(steps) {
  const count = steps || 1;
  for (let i = 0; i < count; i++) {
    STATE.phaseIndex++;
    if (STATE.phaseIndex >= DAY_PHASES.length) {
      STATE.phaseIndex = 0;
      STATE.dayIndex++;
      STATE.weather = WEATHERS[(STATE.dayIndex + STATE.currentCity.length) % WEATHERS.length];
    }
  }
  updateHUD();
  visitHub(STATE.currentHub);
}


function setViewport(title, paragraphs, choices) {
  const body = document.getElementById("viewport-body");
  const grid = document.getElementById("viewport-choices");
  if (!body || !grid) return;


  let html = "<h3 style='color:#ff6b00; margin-bottom:10px; letter-spacing:0.5px;'>" + title + "</h3>";
  paragraphs.forEach(p => { html += "<p>" + p + "</p>"; });
  body.innerHTML = html;


  grid.innerHTML = "";
  choices.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "choice-btn " + (c.style || "");
    btn.innerHTML = c.label;
    btn.onclick = c.action;
    grid.appendChild(btn);
  });
}


function visitHub(hubKey) {
  if (STATE.act === "PROLOGUE") {
    renderStoryBeat(STATE.storyStep);
    return;
  }
  STATE.currentHub = hubKey;
  updateHUD();


  const city = getCity();
  const club = getClub();
  const phase = DAY_PHASES[STATE.phaseIndex];
  const hubName = city.hubs[hubKey];
  const choices = [];
  const desc = ["You arrive at <strong>" + hubName + "</strong> in <strong>" + city.id + "</strong> (" + phase + " &bull; " + STATE.weather + ")."];


  if (city.easterEgg && city.easterEgg.hub === hubKey && !STATE.foundEggs.includes(city.easterEgg.id)) {
    desc.push("<span style='color:#b8ff00;'>Matrix 26 Pulse Ping:</span> " + city.easterEgg.hint);
    choices.push({
      label: "[EXPLORE] Investigate Location Relic: " + city.easterEgg.title,
      style: "gold",
      action: () => {


        STATE.foundEggs.push(city.easterEgg.id);
        publishHeadline("THE BORIN BEACON // LORE DESK", "\"" + STATE.mc.lastName.toUpperCase() + " UNCOVERS " + city.easterEgg.title.toUpperCase() + "!\"", "Unlocked: " + city.easterEgg.reward);
        setViewport("Easter Egg Found: " + city.easterEgg.title, ["You uncovered <strong>" + city.easterEgg.title + "</strong>!", "<strong>Reward Unlocked:</strong> " + city.easterEgg.reward], [{ label: "Continue Exploring", action: () => visitHub(hubKey) }]);
      }
    });
  }


  const pEgg = GAME_ITEMS.playerEggs.find(e => e.city === city.id && e.hub === hubKey && !STATE.foundEggs.includes(e.id));
  if (pEgg) {
    desc.push("<span style='color:#ff6b00;'>Wild Pro Sighting:</span> " + pEgg.hint);
    choices.push({
      label: "[ENCOUNTER] Approach " + pEgg.player + " (" + pEgg.time + " Event)",
      style: "gold",
      action: () => {
        STATE.foundEggs.push(pEgg.id);
        STATE.mc.ovr += 1;
        setViewport("Wild Pro Encounter: " + pEgg.player, [pEgg.hint, "<strong>Reward Unlocked:</strong> " + pEgg.reward + " (+1 OVR!)"], [{ label: "Awesome! Continue", action: () => visitHub(hubKey) }]);
      }
    });
  }


  if (hubKey === "oldTown") {
    desc.push("Brick alleys hum with street-ballers and the scent of vintage wool outside <strong>" + city.thriftShop + "</strong>.");
    choices.push({ label: "Dig in " + city.thriftShop + " Mystery Bin (500 Credits)", style: "green", action: () => openThriftShop(city) });
    const regionalCage = GAME_ITEMS.cageSquads.find(s => s.city === city.id);
    if (regionalCage && STATE.flags.trust1) {
      const beaten = STATE.cageWins.includes(regionalCage.id);
      choices.push({
        label: "[CAGE BALL] Challenge " + regionalCage.squad + " at " + regionalCage.venue + (beaten ? " (CROWN CLAIMED)" : " (3v3 Boss)"),
        style: "gold",
        action: () => startCageMatch(regionalCage, false)
      });
    }
    if (!STATE.flags.trust1 && club && city.id === club.city) {
      choices.push({ label: "[TRUST QUEST 1] Night on the Town & 3v3 vs. The 1997 Ghost-Line Trio", style: "green", action: () => renderStoryBeat("trust_quest_1") });
    }
    if (STATE.allegiance === "Corporate" && STATE.flags.odoyleDone && !STATE.flags.vaultHeistDone && club && city.id === club.city) {
      choices.push({ label: "[ACT IV CLIMAX] Infiltrate Ultras' Sub-Basement Catacombs", style: "gold", action: () => renderStoryBeat("act4_vault_heist") });
    }
  } else if (hubKey === "newTown") {
    desc.push("Glass skyscrapers and glowing Matrix 26 billboards tower over <strong>" + hubName + "</strong>.");
    if (STATE.flags.friendship2 && !STATE.flags.gala1Done && city.id === "Dian") {
      choices.push({ label: "[MAIN STORY] Enter Gala 1: Two-Candidate Tug-of-War at The Dian Grand Theater", style: "pink", action: () => renderStoryBeat("act2_gala1") });
    }
    if (club && STATE.flags.gala1Done && !STATE.allegiance) {
      choices.push({ label: "[MAJOR PIVOT] Sign Your Flagship Allegiance Contract (Supporters vs. Corporate)", style: "gold", action: () => renderStoryBeat("act2_allegiance") });
    }
    if (STATE.allegiance && STATE.matchday >= 20 && !STATE.flags.gala2Done && club && city.id === WORLD_DATA.cities[club.city].awayKey.gala2) {
      choices.push({ label: "[ACT III] Attend Gala 2 Charity Summit & Eavesdrop on Conspirators", style: "pink", action: () => renderStoryBeat("act3_gala2") });
    }
    if (STATE.flags.smokingGunDone && !STATE.flags.date1Done && club && city.id === club.city) {
      choices.push({ label: "[ROMANCE] Go on Date 1 at New Town Bistro (Tabloid Ambush Risk!)", style: "pink", action: () => renderStoryBeat("act3_date1") });
    }
    if (STATE.flags.date2Done && !STATE.flags.gala3Done && club && city.id === club.city) {
      choices.push({ label: "[ROMANCE] Attend Gala 3: Balcony Beef & Reconciliation", style: "pink", action: () => renderStoryBeat("act3_gala3") });
    }
    if (STATE.allegiance === "Supporters" && STATE.flags.odoyleDone && !STATE.flags.vaultHeistDone && club && city.id === club.city) {
      choices.push({ label: "[ACT IV CLIMAX] Infiltrate Cassian Vane-Kerr's Private Corporate Vault", style: "gold", action: () => renderStoryBeat("act4_vault_heist") });
    }
  } else if (hubKey === "mainStreet") {
    desc.push("Five core Y2K storefronts line <strong>" + hubName + "</strong>.");
    choices.push({ label: "Browse " + city.shops.formalwear + " (Suits & Gala Attire)", action: () => openShop("formalwear", city.shops.formalwear) });
    choices.push({ label: "Browse " + city.shops.cleats + " (Cleats & Telemetry Gear)", action: () => openShop("cleats", city.shops.cleats) });
    choices.push({ label: "Visit " + city.shops.auto + " (Tier 2-5 Cars & Upgrades)", action: () => openAutoShowroom(city.shops.auto) });
    choices.push({ label: "Visit " + city.shops.gifts + " (Gifts & Keepsakes)", action: () => openShop("gifts", city.shops.gifts) });
    choices.push({ label: "Visit " + city.shops.cafe + " (Matchday Tonics & Vinyls)", action: () => openShop("cafe", city.shops.cafe) });
    if (club && STATE.matchday >= 1 && !STATE.flags.friendship2 && city.id === WORLD_DATA.cities[club.city].awayKey.friendship2) {
      choices.push({ label: "[FRIENDSHIP 2] Shopping Trip with Your Team Diva (Unlocks Gala 1 VIP)", style: "green", action: () => renderStoryBeat("friendship_2") });
    }
  } else if (hubKey === "trainStation") {
    desc.push("High-speed Maglevs and civic trolleys arrive at <strong>" + hubName + "</strong>.");
    choices.push({ label: "Open Transit26 Rail Kiosk (9 Regional Lines)", action: () => openTrainKiosk() });
    if (club && STATE.matchday >= 1 && !STATE.flags.friendship2) {
      const dest = WORLD_DATA.cities[club.city].awayKey.friendship2;
      choices.push({ label: "[QUEST TRAVEL] Express Train to " + dest + " (Friendship 2)", style: "green", action: () => { STATE.currentCity = dest; visitHub("mainStreet"); } });
    }
    if (club && STATE.allegiance && STATE.matchday >= 20 && !STATE.flags.gala2Done) {
      const dest = WORLD_DATA.cities[club.city].awayKey.gala2;
      choices.push({ label: "[ACT III TRAVEL] Express Train to " + dest + " (Gala 2 Summit)", style: "pink", action: () => { STATE.currentCity = dest; visitHub("newTown"); } });
    }
    if (club && STATE.flags.date1Done && !STATE.flags.date2Done) {
      const dest = WORLD_DATA.cities[club.city].awayKey.date2;
      choices.push({ label: "[ROMANCE TRAVEL] Express Train to " + dest + " (Date 2 Walk)", style: "pink", action: () => { STATE.currentCity = dest; visitHub("waterFeature"); } });
    }
  } else if (hubKey === "stadium") {
    desc.push("The floodlights of <strong>" + hubName + "</strong> loom overhead.");
    if (!STATE.flags.tunnelSneakDone && STATE.clubId) {
      choices.push({ label: "[ACT I GATE] Sneak into Restricted Tunnels with Jaxon Hall", style: "gold", action: () => renderStoryBeat("act1_tunnel") });
    }
    if (STATE.flags.tunnelSneakDone && STATE.hasInterviewSuit && STATE.act === "ACT I") {
      choices.push({ label: "[MAIN STORY] Attend Contract Interview with Head Coach & Bertram Affleck", style: "gold", action: () => renderStoryBeat("act1_interview") });
    }
    if (STATE.act !== "ACT I" && STATE.act !== "PROLOGUE") {
      choices.push({ label: "[TRAINING] Morning Drills with Captain, Diva & Quiet Kid (+Stats)", style: "green", action: () => startTrainingMinigame() });
      choices.push({ label: "[MATCHDAY] Play Next League Fixture (MD " + (STATE.matchday + 1) + "/40)", style: "gold", action: () => triggerNextMatch() });
    }
    if (STATE.flags.gala2Done && !STATE.flags.smokingGunDone && club && city.id === club.city) {
      choices.push({ label: "[ACT III] Review Late-Night Video Room Footage (The Smoking Gun)", style: "gold", action: () => renderStoryBeat("act3_smoking_gun") });
    }
  } else if (hubKey === "park") {
    desc.push("Quiet trails and stone chess tables wind through <strong>" + hubName + "</strong>.");
    if (STATE.act === "ACT II" && !STATE.flags.friendship1 && club && city.id === club.city) {
      choices.push({ label: "[FRIENDSHIP 1] 5:00 AM Dawn Run with Team Captain", style: "green", action: () => renderStoryBeat("friendship_1") });
    }
    if (STATE.flags.gala3Done && !STATE.flags.friendship3 && club && city.id === club.city) {
      choices.push({ label: "[FRIENDSHIP 3] Chess in the Park with Quiet Kid & Burner Phone Dead Drop", style: "green", action: () => renderStoryBeat("friendship_3") });
    }
  } else if (hubKey === "waterFeature") {
    desc.push("Moonlight reflects off <strong>" + hubName + "</strong>.");
    if (STATE.flags.date1Done && !STATE.flags.date2Done && club && city.id === WORLD_DATA.cities[club.city].awayKey.date2) {
      choices.push({ label: "[ROMANCE] Date 2: Quiet Recovery Walk by the Water", style: "pink", action: () => renderStoryBeat("act3_date2") });
    }
    if (STATE.flags.friendship3 && !STATE.flags.odoyleDone && club && city.id === club.city) {
      choices.push({ label: "[ACT III CLIMAX] Date 3 Confession & Midnight O'Doyle Crew Rendezvous", style: "pink", action: () => renderStoryBeat("act3_date3_odoyle") });
    }
  }


  choices.push({ label: "[SYSTEM] Start a New Career (Reset Save)", action: () => startNewCareer(false) });
  setViewport(city.id + " — " + hubName, desc, choices);
}


// ============================================================================
// FILE 4 OF 6: engine.js (PART 2 OF 2 - DOCS-SAFE)
// Shops, Strict Act III-IV Game Week Checkpoints, Ballon d'Or Gates & Phone OS
// ============================================================================


function openShop(category, shopTitle) {
  const pool = GAME_ITEMS.shopCatalog[category] || [];
  const start = (STATE.matchday * 2) % Math.max(1, pool.length - 4);
  const display = pool.slice(start, start + 5);
  if (category === "formalwear" && !STATE.hasInterviewSuit && !display.some(i => i.reqInterview)) {
    display[0] = pool[0];
  }


  const choices = display.map(item => ({
    label: "Buy " + item.name + " — $" + item.cost.toLocaleString() + " (" + item.perk + ")",
    action: () => {
      if (STATE.cash < item.cost) {
        alert("Not enough cash in VaultPay!");
        return;
      }
      STATE.cash -= item.cost;
      STATE.inventory.push(item.name);
      if (item.reqInterview) { STATE.hasInterviewSuit = true; STATE.equippedOutfit = item.name; }
      if (item.reqGala) { STATE.hasGalaOutfit = true; STATE.equippedOutfit = item.name; }
      if (category === "cleats") STATE.equippedCleats = item.name;
      updateHUD();
      setViewport("Purchased: " + item.name, ["You bought <strong>" + item.name + "</strong> at " + shopTitle + ".", "<strong>Effect:</strong> " + item.perk], [{ label: "Back to Main Street", action: () => visitHub("mainStreet") }]);
    }
  }));
  choices.push({ label: "Leave Store", action: () => visitHub("mainStreet") });
  setViewport(shopTitle + " (5-Item Matchday Display)", ["Rotating display. Stock refreshes after every matchday!"], choices);
}


function openThriftShop(city) {
  if (STATE.cash < 500) {
    alert("You need $500 for the Mystery Bin dig fee!");
    return;
  }
  STATE.cash -= 500;
  const roll = Math.random();
  let rarity = "Common";
  if (roll < 0.05) rarity = "Mythic";
  else if (roll < 0.20) rarity = "Rare";
  else if (roll < 0.45) rarity = "Uncommon";


  const candidates = GAME_ITEMS.thriftPool.filter(t => t.rarity === rarity);
  const prize = candidates[Math.floor(Math.random() * candidates.length)];
  STATE.inventory.push(prize.name);
  if (prize.reqInterview) { STATE.hasInterviewSuit = true; STATE.equippedOutfit = prize.name; }
  if (prize.reqGala) { STATE.hasGalaOutfit = true; STATE.equippedOutfit = prize.name; }


  if (rarity === "Mythic") {
    publishHeadline("THE BORIN BEACON // MYTHIC FIND", "\"" + STATE.mc.lastName.toUpperCase() + " UNEARTHS " + prize.name.toUpperCase() + " IN " + city.id.toUpperCase() + "!\"", "Old Town locals cheer your incredible thrift pull.");
  }
  updateHUD();
  setViewport(city.thriftShop + " — Mystery Cutscene!", [
    "<em>You slide dusty hangers aside in a warm sunbeam and pull out...</em>",
    "<strong style='color:#b8ff00;'>[" + prize.rarity.toUpperCase() + " PULL] " + prize.name + "</strong>",
    "<strong>Perk:</strong> " + prize.perk
  ], [{ label: "Equip & Head Back to Old Town", style: "green", action: () => visitHub("oldTown") }]);
}


function openAutoShowroom(shopTitle) {
  const choices = GAME_ITEMS.cars.filter(c => !c.secret && c.cost > 0).map(car => ({
    label: "Tier " + car.tier + ": " + car.name + " — $" + car.cost.toLocaleString() + " (" + car.perk + ")",
    action: () => {
      if (STATE.cash < car.cost) { alert("Insufficient funds!"); return; }
      STATE.cash -= car.cost;
      STATE.carId = car.id;
      updateHUD();
      setViewport("New Ride Unlocked: " + car.name, ["Delivered to your Home Garage!", "<strong>Perk:</strong> " + car.perk], [{ label: "Back to Main Street", action: () => visitHub("mainStreet") }]);
    }
  }));
  choices.push({ label: "Leave Showroom", action: () => visitHub("mainStreet") });
  setViewport(shopTitle + " // 5-Tier Automotive Showroom", ["Upgrade your garage to dominate Paparazzi Car Chases and unlock Act IV getaways."], choices);
}


function openTrainKiosk() {
  const choices = WORLD_DATA.trains.map(tr => ({
    label: "[" + tr.region.toUpperCase() + " • " + tr.tier.toUpperCase() + "] " + tr.name + " ($" + tr.cost + ") — " + tr.route.join(" -> ") + " (+" + tr.clockHours + "h)",
    action: () => {
      const actualCost = (tr.id === "C-3" && STATE.allegiance === "Corporate") ? 0 : tr.cost;
      if (STATE.cash < actualCost) { alert("Not enough cash for ticket!"); return; }
      STATE.cash -= actualCost;
      const dest = tr.route[tr.route.length - 1] === STATE.currentCity ? tr.route[0] : tr.route[tr.route.length - 1];
      STATE.currentCity = dest;
      STATE.dayIndex += Math.floor((STATE.phaseIndex + Math.ceil(tr.clockHours / 6)) / 4);
      STATE.phaseIndex = (STATE.phaseIndex + Math.ceil(tr.clockHours / 6)) % 4;
      updateHUD();
      setViewport("Transit26 Arrival: " + dest, [
        "You rode <strong>" + tr.name + "</strong> (" + tr.tier + " Tier — +" + tr.clockHours + " in-game hours).",
        "<strong>Route Effect:</strong> " + tr.perk
      ], [{ label: "Step Out into " + dest, style: "green", action: () => visitHub("trainStation") }]);
    }
  }));
  choices.push({ label: "Exit Station", action: () => visitHub("trainStation") });
  setViewport("Transit26 // 9-Line Regional Rail Network", ["Choose between Free Civic/Freight Lines or Exorbitant Maglev Bullets."], choices);
}


function triggerNextMatch() {
  const club = getClub();
  if (!club) { alert("Sign a pro contract in Act I first!"); return; }


  if (STATE.act === "ACT I") {
    if (STATE.flags.proTrainingCount < 3 || !STATE.flags.friendship1) {
      alert("Act I Checkpoint Locked: Complete 3 Pro Training Sessions (Stadium) and Friendship Quest 1 (Dawn Run in Park) before Matchday 1!");
      return;
    }
    STATE.act = "ACT II";
  }


  const nextMD = STATE.matchday + 1;
  if (nextMD > 40) {
    if (STATE.spotlightsCleared.length < 5) {
      alert("Ballon d'Or Gala Locked: Complete all 5 Ballon d'Or Spotlight Quests first (" + STATE.spotlightsCleared.length + "/5 cleared)!");
      return;
    }
    renderStoryBeat("post_season_gala");
    return;
  }


  // ACT II CHECKPOINTS
  if (nextMD === 1) { renderStoryBeat("act2_md1_debut"); return; }
  if (nextMD === 11 && !STATE.allegiance) {
    alert("Act II Checkpoint (Game Week 11): Complete Friendship Quest 2 -> Gala 1 -> Sign your Allegiance Deal before Matchday 11!");
    return;
  }
  if (nextMD === 12) { renderStoryBeat("act2_derby"); return; }


  // ACT III CHECKPOINTS (Strict Game-Week Gates preventing Act III-IV skipping)
  if (nextMD >= 21 && !STATE.flags.gala2Done) {
    alert("Act III Checkpoint (Game Week 21): Travel to your Gala 2 Away City (" + WORLD_DATA.cities[club.city].awayKey.gala2 + ") and complete Gala 2 before playing MD 21!");
    return;
  }
  if (nextMD >= 25 && !STATE.flags.smokingGunDone) {
    alert("Act III Checkpoint (Game Week 25): Return to your Home Stadium Video Room and uncover 'The Smoking Gun' before playing MD 25!");
    return;
  }
  if (nextMD >= 28 && !STATE.flags.date1Done) {
    alert("Act III Checkpoint (Game Week 28): Meet your Love Interest in Home New Town for Date 1 before playing MD 28!");
    return;
  }
  if (nextMD >= 31 && (!STATE.flags.date2Done || !STATE.flags.gala3Done)) {
    alert("Act III Checkpoint (Game Week 31): Complete Date 2 (" + WORLD_DATA.cities[club.city].awayKey.date2 + " Water Feature) AND Gala 3 (Home New Town) before playing MD 31!");
    return;
  }
  if (nextMD >= 34 && (!STATE.flags.friendship3 || !STATE.flags.odoyleDone)) {
    alert("Act III Checkpoint (Game Week 34): Complete Friendship Quest 3 (Chess in Home Park) AND Date 3 / O'Doyle Rendezvous (Home Water Feature) before playing MD 34!");
    return;
  }


  // ACT IV CHECKPOINTS
  if (nextMD >= 36 && (!STATE.flags.vaultHeistDone || !STATE.flags.cageShowdownDone)) {
    alert("Act IV Checkpoint (Game Week 36): Complete the Black Ledger Vault Heist & 4v4 Cage Ball Showdown before playing MD 36!");
    return;
  }
  if (nextMD === 40) {
    if (STATE.spotlightsCleared.length < 5) {
      alert("Ballon d'Or Quest Gate: All 5 Ballon d'Or Spotlight Quests must be completed before Matchday 40 (" + STATE.spotlightsCleared.length + "/5 cleared)!");
      return;
    }
    if (!STATE.flags.pressConf4Done) { renderStoryBeat("act4_press4"); return; }
    renderStoryBeat("act4_final_md40");
    return;
  }


  // MANDATORY BALLON D'OR SPOTLIGHT QUESTS (MD 8, 15, 24, 30, 37)
  const spotlightMap = { 8: 1, 15: 2, 24: 3, 30: 4, 37: 5 };
  if (spotlightMap[nextMD]) {
    startBallonSpotlight(spotlightMap[nextMD], nextMD);
    return;
  }


  const opp = WORLD_DATA.clubs[(nextMD + 3) % WORLD_DATA.clubs.length];
  setViewport("Matchday " + nextMD + " / 40: " + club.name + " vs. " + opp.name, [
    "Fixture at <strong>" + (nextMD % 2 === 1 ? club.stadium : opp.stadium) + "</strong>. Choose your Hybrid Match Mode:",
    "Base Weekly Wage: <strong>$" + club.wage.toLocaleString() + "</strong> + Win/Goal Bonuses " + (STATE.allegiance ? "(1.25x Sponsor Multiplier Active)" : "")
  ], [
    { label: "Play Key Moments (Clutch Final 15 Mins — High Goal/Assist Odds)", style: "gold", action: () => resolveRoutineMatch(nextMD, opp, "key") },
    { label: "Tactical Sim (Matrix 26 Radar & Touchline Calls)", action: () => resolveRoutineMatch(nextMD, opp, "tactical") },
    { label: "Instant Sim (Fast-Forward Result)", action: () => resolveRoutineMatch(nextMD, opp, "instant") }
  ]);
}


function resolveRoutineMatch(md, opp, mode) {
  const club = getClub();
  STATE.matchday = md;
  STATE.dayIndex += 6;
  STATE.phaseIndex = 2;


  const winRoll = Math.random() + (club.rating - opp.rating) * 0.02 + (mode === "key" ? 0.15 : 0);
  const won = winRoll > 0.45;
  const g = mode === "key" ? (Math.random() < 0.65 ? 1 : 0) : (Math.random() < 0.35 ? 1 : 0);
  const a = Math.random() < 0.45 ? 1 : 0;
  const rating = Number((7.6 + g * 0.6 + a * 0.4 + (won ? 0.4 : 0)).toFixed(1));


  STATE.goals += g;
  STATE.assists += a;
  if (won) STATE.points += 3;


  STATE.avgRating = Number(((STATE.avgRating * (md - 1) + rating) / md).toFixed(2));
  if (md >= 5 && STATE.fameTier < 2) STATE.fameTier = 2;
  if (md >= 20 && STATE.fameTier < 3) STATE.fameTier = 3;


  const mult = STATE.allegiance ? 1.25 : 1.0;
  const payout = Math.round((club.wage + (won ? club.wage * 0.5 : 0) + (g + a) * 15000 + (rating >= 8.5 ? 25000 : 0)) * mult);
  STATE.cash += payout;


  if (md === 20) {
    STATE.act = "ACT III";
    addMessage("David Shoun (Investigative Reporter)", "Meet me at the Train Station immediately. Offshore Somanan betting spikes are pointing straight at your club.");
  }


  publishHeadline(
    won ? "THE ISENGARD INQUIRER // MATCHDAY REPORT" : "THE BORIN BEACON // POST-MATCH",
    won ? ("\"" + club.name.toUpperCase() + " TOPS " + opp.name.toUpperCase() + "; " + STATE.mc.lastName.toUpperCase() + " POSTS " + rating + " MATRIX 26 RATING\"") : ("\"" + club.name.toUpperCase() + " STUMBLES AGAINST " + opp.name.toUpperCase() + " ON MATCHDAY " + md + "\""),
    "Matchday Payout: +$" + payout.toLocaleString() + " deposited into VaultPay."
  );


  setViewport("Matchday " + md + " Full-Time: " + club.name + (won ? " 2 - 1 " : " 1 - 2 ") + opp.name, [
    "<strong>Personal Output:</strong> " + g + " Goal(s), " + a + " Assist(s) &bull; Matrix 26 Rating: <strong>" + rating + "</strong>",
    "<strong>VaultPay Deposit:</strong> +$" + payout.toLocaleString() + " (New Balance: $" + STATE.cash.toLocaleString() + ")"
  ], [{ label: "Return to City Hub", style: "green", action: () => visitHub("stadium") }]);
}


function togglePhone() {
  const modal = document.getElementById("phone-modal");
  if (!modal) return;
  modal.classList.toggle("open");
  if (modal.classList.contains("open")) {
    safeSetText("phone-time", getFormattedDate() + " - " + DAY_PHASES[STATE.phaseIndex]);
    openApp("chrono");
  }
}


function openApp(appId, btnEl) {
  if (btnEl) {
    document.querySelectorAll(".app-icon").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  const scr = document.getElementById("phone-screen");
  if (!scr) return;
  const car = GAME_ITEMS.cars.find(c => c.id === STATE.carId) || GAME_ITEMS.cars[0];
  const home = GAME_ITEMS.homes.find(h => h.id === STATE.homeId) || GAME_ITEMS.homes[0];


  if (appId === "chrono") {
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>CHRONO26 // 2027-28 SEASON CHECKPOINTS</h4>" +
      "<p style='font-size:0.86rem; margin-bottom:10px;'>Date: <strong>" + getFormattedDate() + "</strong> | Phase: <strong>" + DAY_PHASES[STATE.phaseIndex] + "</strong> | Matchday: <strong>" + STATE.matchday + "/40</strong></p>" +
      "<div class='stat-row'><span>Act I Gate (MD 1):</span><span>3 Drills + Friendship 1</span></div>" +
      "<div class='stat-row'><span>Act II Gate (MD 11):</span><span>Friendship 2 -&gt; Gala 1 -&gt; Allegiance</span></div>" +
      "<div class='stat-row'><span>Act III Gates:</span><span>Gala 2 (MD21) -&gt; Gun (MD25) -&gt; Date 1 (MD28) -&gt; Date 2/Gala 3 (MD31) -&gt; Fr.3/Date 3 (MD34)</span></div>" +
      "<div class='stat-row'><span>Act IV Gates:</span><span>Vault Heist &amp; 4v4 Cage (MD36) -&gt; 5/5 Ballon Spotlights -&gt; MD 40 Final</span></div>" +
      "<div style='margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;'>" +
      "<button class='choice-btn' onclick='advanceDayPhase(1); togglePhone();'>Wait 1 Phase (+6h)</button>" +
      "<button class='choice-btn green' onclick='advanceDayPhase(4); togglePhone();'>Sleep Until Tomorrow</button>" +
      "<button class='choice-btn gold' onclick='startNewCareer(false);'>New Career (Reset)</button></div>";
  } else if (appId === "locker") {
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>LOCKERROOM // MESSAGES</h4>" +
      STATE.messages.map(m => "<div class='newspaper-box' style='margin-bottom:6px;'><strong>" + m.from + ":</strong> " + m.text + "</div>").join("");
  } else if (appId === "transit") {
    const cities = Object.keys(WORLD_DATA.cities);
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>TRANSIT26 // 17 MUNICIPALITIES</h4>" +
      "<p style='font-size:0.84rem; margin-bottom:8px;'>Drive your <strong>" + car.name + "</strong> directly to any city hub:</p>" +
      "<div style='display:grid; grid-template-columns:repeat(3,1fr); gap:6px;'>" +
      cities.map(c => "<button class='choice-btn' style='padding:6px 8px; font-size:0.78rem;' onclick=\"STATE.currentCity='" + c + "'; togglePhone(); visitHub('mainStreet');\">" + c + "</button>").join("") +
      "</div>";
  } else if (appId === "kitroom") {
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>KITROOM // 11-SLOT GEAR &amp; TROPHY VAULT</h4>" +
      "<div class='stat-row'><span>Equipped Outfit:</span><strong>" + STATE.equippedOutfit + "</strong></div>" +
      "<div class='stat-row'><span>Matchday Cleats:</span><strong>" + STATE.equippedCleats + "</strong></div>" +
      "<div class='stat-row'><span>Active Cage Ball:</span><strong>" + STATE.equippedBall + "</strong></div>" +
      "<p style='font-size:0.82rem; margin-top:10px;'>Inventory (" + STATE.inventory.length + " items): " + (STATE.inventory.join(", ") || "Starter Gear Only") + "</p>";
  } else if (appId === "ballot") {
    const missing = [1, 2, 3, 4, 5].filter(n => !STATE.spotlightsCleared.includes(n));
    const mdLookup = { 1: 8, 2: 15, 3: 24, 4: 30, 5: 37 };


    scr.innerHTML = "<h4 class='mono' style='color:#b8ff00; margin-bottom:8px;'>BALLOT26 // MANDATORY GOLDEN BALLOT QUESTS</h4>" +
      "<div class='stat-row'><span>Spotlights Completed (5/5 Required):</span><strong>" + STATE.spotlightsCleared.length + " / 5</strong></div>" +
      "<div class='stat-row'><span>Ballot Points (450+ Target):</span><strong>" + STATE.ballotPoints + " pts</strong></div>" +
      "<div class='stat-row'><span>Matrix 26 Avg Rating:</span><strong>" + STATE.avgRating.toFixed(2) + "</strong></div>" +
      "<div class='stat-row'><span>Season G/A:</span><strong>" + (STATE.goals + STATE.assists) + "</strong></div>" +
      (missing.length > 0
        ? "<div style='margin-top:10px;'><p style='font-size:0.82rem; margin-bottom:6px; color:#b8ff00;'>Launch Missed Ballon d'Or Spotlight Quests:</p>" +
          missing.map(n => "<button class='choice-btn gold' style='margin-bottom:6px; width:100%;' onclick=\"togglePhone(); startBallonSpotlight(" + n + ", " + Math.max(STATE.matchday, mdLookup[n]) + ");\">Play Ballon d'Or Spotlight Quest #" + n + "</button>").join("") + "</div>"
        : "<p style='color:#b8ff00; margin-top:8px; font-weight:bold;'>All 5 Ballon d'Or Spotlight Quests Cleared!</p>");
  } else if (appId === "pitchgram") {
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>PITCHGRAM // 6-CHANNEL SHORTS</h4>" +
      "<p style='font-size:0.84rem; margin-bottom:6px;'><strong>Ch. 1 Deadpan Diaries:</strong> Djeclan Adames — <em>'I am bad at jogging. If I win the ball back immediately, I get to stand still.'</em></p>" +
      "<p style='font-size:0.84rem; margin-bottom:6px;'><strong>Ch. 2 ASN Bloopers:</strong> Mateo Valdes Jr. &amp; Alistair Thorne argue over 0-assist dribbles live on air.</p>" +
      "<p style='font-size:0.84rem;'><strong>Ch. 6 Influencer Interviews:</strong> " + STATE.cageWins.length + "/18 Cage Squads defeated.</p>";
  } else if (appId === "pressbox") {
    scr.innerHTML = "<h4 class='mono' style='color:#b8ff00; margin-bottom:8px;'>PRESSBOX // ORGANIC NEWSPAPER MORALE</h4>" +
      (STATE.headlinesHistory.map(h => "<div class='newspaper-box' style='margin-bottom:6px;'><div class='paper-name'>" + h.date + " — " + h.source + "</div><div class='paper-headline'>" + h.headline + "</div></div>").join("") || "No major headlines yet.");
  } else if (appId === "table") {
    const sorted = [...WORLD_DATA.clubs].sort((a, b) => b.rating - a.rating).slice(0, 8);
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>TABLE &amp; MATRIX 26 // TOP CONTENDERS</h4>" +
      sorted.map((c, idx) => "<div class='stat-row'><span>#" + (idx + 1) + " " + c.name + " (" + c.city + ")</span><span>OVR " + c.rating + " &bull; " + c.quirk + "</span></div>").join("");
  } else if (appId === "vaultpay") {
    scr.innerHTML = "<h4 class='mono' style='color:#b8ff00; margin-bottom:8px;'>VAULTPAY // BANK &amp; 5-TIER REAL ESTATE</h4>" +
      "<p style='font-size:0.85rem; margin-bottom:8px;'>Balance: <strong>$" + STATE.cash.toLocaleString() + "</strong> | Current Home: <strong>" + home.name + "</strong></p>" +
      GAME_ITEMS.homes.filter(h => h.cost > 0).map(h => "<button class='choice-btn' style='margin-bottom:6px; width:100%;' onclick=\"if(STATE.cash>=" + h.cost + "){STATE.cash-=" + h.cost + "; STATE.homeId='" + h.id + "'; updateHUD(); openApp('vaultpay');}else{alert('Insufficient cash!');}\">Upgrade to Tier " + h.tier + ": " + h.name + " ($" + h.cost.toLocaleString() + ")</button>").join("");
  } else if (appId === "wave") {
    scr.innerHTML = "<h4 class='mono' style='color:#ff6b00; margin-bottom:8px;'>WAVE FM // 4 POP RADIO STATIONS</h4>" +
      GAME_ITEMS.waveStations.map((st, idx) => "<button class='choice-btn' style='margin-bottom:6px; width:100%;' onclick=\"STATE.waveIndex=" + idx + "; updateHUD(); openApp('wave');\">Tune " + st.freq + " — " + st.name + " (DJ: " + st.dj + ")</button>").join("");
  }
}


window.addEventListener("DOMContentLoaded", initGame);