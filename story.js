// ============================================================================
// FILE 5 OF 6: story.js (PART 1 OF 2 - DOCS-SAFE)
// Playable Prologue ("The Hex-Volt Tape") & Act I-II Narrative Scripts
// ============================================================================


function renderStoryBeat(step) {
  STATE.storyStep = step;
  const club = getClub();
  const isF = STATE.mc.gender === "Female";
  const captain = club ? (isF ? club.captainF : club.captainM) : "Team Captain";
  const diva = club ? (isF ? club.divaF : club.divaM) : "Team Diva";
  const quiet = club ? (isF ? club.quietF : club.quietM) : "Quiet Kid";
  const li = GAME_ITEMS.loveInterests.find(l => l.id === STATE.loveInterestId);
  const rejLi = GAME_ITEMS.loveInterests.find(l => l.id === STATE.rejectedLoveId);
  const cabal = STATE.allegiance ? GAME_ITEMS.cabals[STATE.allegiance] : null;


  if (step === "prologue_tape") {
    STATE.act = "PROLOGUE";
    setViewport("Prologue: 'The Hex-Volt Tape' (Character & World Intro)", [
      "<em>VHS static flickers across your living room TV on Thursday, June 3, 2027. Aegis Sport Network (ASN) replays New Mordor's dramatic 2026 World Cup penalty shootout triumph in Cattan with the six-panel Hex-Volt ball.</em>",
      "The camcorder pans to toddler you kicking a scuffed ball across the kitchen floor, knocking over stacks of <strong>The Borin Beacon</strong> and <strong>The Isengard Inquirer</strong>, before jumping to your High School Graduation Party.",
      "Behind the camcorder, your parents—<strong>Martin &amp; Elena</strong>—ask: <em>'When you finally make it to League 1... what kind of player are you going to be?'</em>"
    ], [
      { label: "Play as Gary Larson (Male • Straight • Laklan Hometown • Humble)", style: "gold", action: () => { STATE.mc = { firstName: "Gary", lastName: "Larson", gender: "Male", orientation: "Straight", personality: "Humble", hometown: "Laklan", ovr: 74 }; STATE.currentCity = "Laklan"; renderStoryBeat("prologue_showcase"); } },
      { label: "Play as Djeclan Adames (Male • Straight • Foundry-Side, Houz • Analytical)", style: "gold", action: () => { STATE.mc = { firstName: "Djeclan", lastName: "Adames", gender: "Male", orientation: "Straight", personality: "Analytical", hometown: "Houz", ovr: 76 }; STATE.currentCity = "Houz"; renderStoryBeat("prologue_showcase"); } },
      { label: "Play as Maya Rush (Female • Gay • Kilgin Hometown • Confident)", style: "pink", action: () => { STATE.mc = { firstName: "Maya", lastName: "Rush", gender: "Female", orientation: "Gay", personality: "Confident", hometown: "Kilgin", ovr: 75 }; STATE.currentCity = "Kilgin"; renderStoryBeat("prologue_showcase"); } },
      { label: "Customize Your Own MC (Name, Gender, Orientation & Personality)", action: () => {
        const fn = prompt("Enter MC First Name:", "Alex") || "Alex";
        const ln = prompt("Enter MC Last Name:", "Mercer") || "Mercer";
        const g = confirm("Click OK for Male (League 1) or Cancel for Female (League A):") ? "Male" : "Female";
        const o = confirm("Click OK for Straight or Cancel for Gay:") ? "Straight" : "Gay";
        const p = prompt("Starting Personality (Humble, Confident, or Analytical):", "Humble") || "Humble";
        STATE.mc = { firstName: fn, lastName: ln, gender: g, orientation: o, personality: p, hometown: "Houz", ovr: 74 };
        STATE.currentCity = "Houz";
        renderStoryBeat("prologue_showcase");
      }}
    ]);
  } else if (step === "prologue_showcase") {
    setViewport("Graduation Showcase & Scout Steven Ashbury's Offer", [
      "Dusk falls over your graduation terrace as <strong>" + STATE.mc.firstName + " " + STATE.mc.lastName + "</strong> (" + STATE.mc.gender + " &bull; " + STATE.mc.orientation + " &bull; " + STATE.mc.personality + ") steps onto the academy pitch with a chip-embedded <strong>Matrix 26</strong> match ball.",
      "In the 89th minute, you thread a pinpoint pass and bury the winning goal! In the concrete tunnel, top-flight pro scout <strong>Steven Ashbury</strong> intercepts you with a glowing telemetry tablet:",
      "<em>'92% pass accuracy under pressure, and you didn't blink in stoppage time. League 1 clubs need homegrown talent to satisfy the GSF's 5-Pure-Bloodline quota. Talk to your parents tonight—you're ready to go pro.'</em>"
    ], [
      { label: "Open the Act I Club Rolodex (Choose Your Pro Club)", style: "gold", action: () => { STATE.act = "ACT I"; STATE.dayIndex = 2; renderStoryBeat("act1_rolodex"); } }
    ]);
  } else if (step === "act1_rolodex") {
    const featured = ["houz_fc", "sf_elite", "ac_new_isengard", "diavlo_city", "laklan_sc", "kilgin_utd", "real_fc", "hogwarts_fc"];
    const choices = featured.map(cid => {
      const c = WORLD_DATA.clubs.find(x => x.id === cid);
      return {
        label: "Sign with " + c.name + " (" + c.city + " • " + c.tier + " • $" + (c.wage / 1000) + "k/wk • Coach: " + c.coach + ")",
        action: () => selectClub(c.id)
      };
    });
    choices.push({ label: "Browse All 30 League 1 / League A Clubs...", action: () => {
      const allChoices = WORLD_DATA.clubs.map(c => ({
        label: c.name + " (" + c.city + " • $" + (c.wage / 1000) + "k/wk)",
        action: () => selectClub(c.id)
      }));
      setViewport("Complete 30-Club League 1 / League A Rolodex", ["Every municipality across New Mordor's 9 states has tailored rosters for both men's and women's divisions."], allChoices);
    }});
    setViewport("Act I: Family Counsel & The Club Rolodex", [
      "Over dinner, your parents lay out the leather <strong>League 1 / League A Club Rolodex</strong>. Your choice locks in your Home City, Stadium Quirk, Head Coach, and Locker Room Trio.",
      "<em>Note: Before Club Owner <strong>Bertram Affleck</strong> will hold your Contract Interview, you must buy an Interview Suit on <strong>Main Street</strong> and sneak into the restricted stadium tunnel with <strong>Jaxon Hall</strong>!</em>"
    ], choices);
  } else if (step === "act1_tunnel") {
    setViewport("Act I Gate: 'Behind the Scenes' with Jaxon Hall", [
      "Outside <strong>" + club.stadium + "</strong>, 19-year-old kit-room runner <strong>Jaxon Hall</strong> tosses you a borrowed staff windbreaker. You crouch-walk behind rolling ASN camera carts and toss a coin to distract a tunnel guard.",
      "Slipping into the <strong>Matrix 26 Analytics Booth</strong>, you witness " + club.name + "'s sacred pre-match ritual (<strong>" + club.ritual + "</strong>)—then spot Vice Chairman <strong>Cassian Vane-Kerr</strong> and Commercial Director <strong>Gideon Thorne</strong> arguing over a silver briefcase in the VIP box!",
      "<em>Jaxon whispers: 'Weird, right? Owner Bertram Affleck isn't even here today, and Vane-Kerr's acting like he owns the place.'</em>"
    ], [
      { label: "Complete Tunnel Sneak-In & Head to Main Street / Interview", style: "green", action: () => {
        STATE.flags.tunnelSneakDone = true;
        STATE.dayIndex = 7;
        updateHUD();
        visitHub("mainStreet");
      }}
    ]);
  } else if (step === "act1_interview") {
    setViewport("Contract Interview & Signing Day (" + club.name + ")", [
      "Inside the sleek boardroom overlooking <strong>" + club.stadium + "</strong>, legitimate Club Owner <strong>Bertram Affleck</strong> shakes your hand warmly beside Head Coach <strong>" + club.coach + "</strong>.",
      "<strong>" + club.coach + ":</strong> <em>'My system demands total discipline. When the clock hits the 60th minute and your legs feel like lead, how do you impact the match?'</em>"
    ], [
      { label: "A) [Humble]: 'I track back, cover for my Captain, and do whatever dirty work the badge needs.'", action: () => finishSigning("Humble") },
      { label: "B) [Confident]: 'Give me the ball in space—one moment of magic changes the scoreboard.'", action: () => finishSigning("Confident") },
      { label: "C) [Analytical]: 'I watch the opponent's fullbacks push too high and exploit the weak-side half-space.'", action: () => finishSigning("Analytical") }
    ]);
  } else if (step === "friendship_1") {
    setViewport("Friendship Quest 1: 'The Captain's Dawn Run'", [
      "At 5:00 AM in <strong>" + getCity().hubs.park + "</strong>, Team Captain <strong>" + captain + "</strong> pushes you through a grueling stamina run along the mist-covered trails.",
      "Catching your breath by the water, <strong>" + captain + "</strong> drops their guard: <em>'Watch your back in that boardroom, rookie. Strange money is pressuring the staff over late-game substitutions.'</em>"
    ], [
      { label: "Lock In " + captain + " as Your First Act IV Inner Circle Teammate", style: "green", action: () => {
        STATE.flags.friendship1 = true;
        STATE.mc.ovr += 1;
        addMessage(captain, "Good pace this morning. Keep what I said between us.");
        visitHub("park");
      }}
    ]);
  } else if (step === "trust_quest_1") {
    const canonTrio = GAME_ITEMS.cageSquads[0];
    setViewport("Trust Quest 1: 'Night on the Town & The Concrete Cage'", [
      "After a celebration toast on Main Street with <strong>" + captain + "</strong> and <strong>" + diva + "</strong>, a crew of street-ballers in Old Town mocks pro players as 'soft academy kids who rely on VAR.'",
      "Stepping into the floodlit chain-link cage, <strong>" + (isF ? canonTrio.rosterF : canonTrio.rosterM) + "</strong> (<strong>" + canonTrio.squad + "</strong> — undefeated for 30 years!) drop a scuffed six-panel <strong>Hex-Volt</strong> ball from the top of the fence."
    ], [
      { label: "Play 3v3 Hex-Volt Cage Ball Match (First to 3 Goals!)", style: "gold", action: () => startCageMatch(canonTrio, true) }
    ]);
  } else if (step === "act2_md1_debut") {
    STATE.matchday = 1;
    STATE.dayIndex = 86;
    STATE.phaseIndex = 2;
    STATE.goals += 1;
    STATE.points += 3;
    STATE.avgRating = 8.4;
    STATE.cash += Math.round(club.wage * 1.5 + 15000);


    publishHeadline("THE ISENGARD INQUIRER // SEASON OPENER", "\"DREAM DEBUT: " + STATE.mc.lastName.toUpperCase() + " BAGS WINNER AS " + club.name.toUpperCase() + " OPENS CAMPAIGN!\"", "Fans chant your name outside " + club.stadium + ".");
    setViewport("Matchday 1 Debut & Press Conference 1", [
      "You score a clutch late winner on your League debut! Afterward in the media room, a reporter from <strong>The Isengard Inquirer</strong> grills you: <em>'Your Matrix 26 telemetry showed 91% pass completion, yet " + club.coach + " pulled you back defensively in the 65th minute. Did you hit a physical wall?'</em>",
      "<em>(Next Objective: Travel to <strong>" + WORLD_DATA.cities[club.city].awayKey.friendship2 + "</strong> via Train Station for Friendship Quest 2 with " + diva + "!)</em>"
    ], [
      { label: "A) [Humble]: 'Top-flight tempo is no joke. I trusted the manager's tactical call to protect three points.'", action: () => { publishHeadline("THE BORIN BEACON // FRONT PAGE", "\"" + STATE.mc.lastName.toUpperCase() + " CREDITS MANAGER AND GRIT IN DEBUT\"", "Traditionalists praise your humility."); visitHub("stadium"); } },
      { label: "B) [Confident]: 'Hit a wall? I could play another ninety right now. They couldn't handle our pace.'", action: () => { STATE.fameTier = 2; publishHeadline("THE NOVA TORRA TIMES // HEADLINE", "\"NEW KID ON THE BLOCK: " + STATE.mc.lastName.toUpperCase() + " BOASTS AFTER WIN!\"", "Tabloids love your bravado."); visitHub("stadium"); } },
      { label: "C) [Analytical]: 'Our xT dropped once they overloaded the half-spaces. Dropping deeper compressed their lanes.'", action: () => { publishHeadline("THE ISENGARD INQUIRER // COLUMN", "\"TACTICAL MATURITY: " + STATE.mc.lastName.toUpperCase() + " BREAKS DOWN MATRIX 26 DATA\"", "Analysts hail your tactical IQ."); visitHub("stadium"); } }
    ]);
  } else if (step === "friendship_2") {
    setViewport("Friendship Quest 2: 'The Golden Carpet & Velvet Rope'", [
      "Your flashy Team Diva <strong>" + diva + "</strong> drags you through the luxury boutiques of <strong>" + getCity().hubs.mainStreet + "</strong> in " + STATE.currentCity + ".",
      "Impressed by your eye for style, <strong>" + diva + "</strong> flashes two gold-trimmed VIP wristbands: <em>'You're on the VIP guest list for Gala 1 at The Dian Grand Theater. Meet me in Dian's New Town!'</em>"
    ], [
      { label: "Accept VIP Passes & Travel to Dian (New Town) for Gala 1", style: "pink", action: () => {
        STATE.flags.friendship2 = true;
        STATE.hasGalaOutfit = true;
        STATE.currentCity = "Dian";
        visitHub("newTown");
      }}
    ]);
  } else if (step === "act2_gala1") {
    const corpLi = GAME_ITEMS.loveInterests.find(l => l.allegiance === "Corporate" && l.gender === (STATE.mc.orientation === "Straight" ? (isF ? "Male" : "Female") : STATE.mc.gender));
    const suppLi = GAME_ITEMS.loveInterests.find(l => l.allegiance === "Supporters" && l.gender === (STATE.mc.orientation === "Straight" ? (isF ? "Male" : "Female") : STATE.mc.gender));
    setViewport("Gala 1: The Two-Candidate Tug-of-War (The Dian Grand Theater)", [
      "Searchlights sweep across <strong>The Dian Grand Theater</strong>. Near the champagne fountain, two magnetic public figures approach you at once:",
      "<strong>" + corpLi.name + " (Corporate):</strong> <em>'" + corpLi.role + ". When the spotlights turn on, are you ready to become the global face of modern football?'</em>",
      "<strong>" + suppLi.name + " (Supporters):</strong> <em>'" + suppLi.role + ". Careful—if you sign with them, they'll put a barcode on your jersey. Play for the people.'</em>"
    ], [
      { label: "Play Gala Cadence Minigame & Walk Out With " + corpLi.name + " (Corporate Nudge)", style: "cyan", action: () => startGalaMinigame(corpLi, suppLi) },
      { label: "Play Gala Cadence Minigame & Walk Out With " + suppLi.name + " (Supporters Nudge)", style: "pink", action: () => startGalaMinigame(suppLi, corpLi) }
    ]);
  } else if (step === "act2_allegiance") {
    const corpLi = GAME_ITEMS.loveInterests.find(l => l.allegiance === "Corporate" && l.gender === (STATE.mc.orientation === "Straight" ? (isF ? "Male" : "Female") : STATE.mc.gender));
    const suppLi = GAME_ITEMS.loveInterests.find(l => l.allegiance === "Supporters" && l.gender === (STATE.mc.orientation === "Straight" ? (isF ? "Male" : "Female") : STATE.mc.gender));
    setViewport("Matchday 10 Pivot: The Flagship Allegiance Choice", [
      "Two multi-million-dollar endorsement contracts sit on your counter. Signing one locks in your <strong>Love Interest</strong>, pairs your <strong>Rejected Candidate</strong> with a <strong>16-Identity Mid-Table Rival</strong>, and determines which corrupt cabal inside your club becomes your enemy!"
    ], [
      { label: "Sign Supporters Allegiance (" + suppLi.name + " Love Interest • Enemies: Corrupt Club Execs)", style: "pink", action: () => lockAllegiance("Supporters", suppLi, corpLi) },
      { label: "Sign Corporate Allegiance (" + corpLi.name + " Love Interest • Enemies: Radical Club Ultras)", style: "cyan", action: () => lockAllegiance("Corporate", corpLi, suppLi) }
    ]);
  } else if (step === "act2_derby") {
    STATE.matchday = 12;
    STATE.dayIndex += 7;
    STATE.goals += 1;
    STATE.points += 3;
    STATE.cash += Math.round(club.wage * 1.5 * 1.25 + 15000);
    setViewport("Mid-Season Clash vs. " + STATE.rivalObj.name + " (" + STATE.rivalObj.clubName + ")", [
      "In the stadium tunnel, <strong>" + STATE.rivalObj.name + "</strong> steps into your path arm-in-arm with <strong>" + rejLi.name + "</strong>: <em>'Enjoy the headlines while they last, rookie.'</em>",
      "You answer on the pitch—burying a late goal to win the clash 2–1!"
    ], [{ label: "Continue Season Toward Act III", style: "green", action: () => visitHub("stadium") }]);
  } else if (step === "act3_gala2") {
    setViewport("Act III: Gala 2 Espionage & Love Interest Beef", [
      "At the charity gala in <strong>" + STATE.currentCity + "</strong>, <strong>" + rejLi.name + "</strong> and <strong>" + STATE.rivalObj.name + "</strong> try to provoke <strong>" + li.name + "</strong> near the VIP balcony!",
      "After shutting them down, you slip away and overhear <strong>" + cabal.leaders[0].name + "</strong> and <strong>" + cabal.leaders[1].name + "</strong> whispering about <em>'The Ledger'</em> and <em>'Matchday 40.'</em>"
    ], [
      { label: "Slip Out & Return to Home Stadium Video Room (The Smoking Gun)", style: "gold", action: () => {
        STATE.flags.gala2Done = true;
        STATE.currentCity = club.city;
        visitHub("stadium");
      }}
    ]);
  } else if (step === "act3_smoking_gun") {
    setViewport("The Smoking Gun (Late-Night Stadium Video Room)", [
      "Reviewing late-night scouting footage at <strong>" + club.stadium + "</strong>, you spot <strong>" + STATE.rivalObj.name + "</strong> slipping into a darkened sub-basement room to accept a silver cash briefcase from <strong>" + cabal.leaders[2].name + "</strong>!",
      "Your suspicions are 100% confirmed: your Rival is on the conspirators' payroll."
    ], [
      { label: "Rush to Meet Your Love Interest for Date 1 (New Town)", style: "pink", action: () => {
        STATE.flags.smokingGunDone = true;
        visitHub("newTown");
      }}
    ]);
  } else if (step === "act3_date1") {
    setViewport("Date 1: 'The Fallout' with " + li.name, [
      "You arrive 25 minutes late to the candlelit bistro. <strong>" + li.name + "</strong> asks why you're shaking—right as paparazzi <strong>Sarah Voun &amp; Sasha Lexington</strong> burst onto the patio with flashing cameras! How does Date 1 unravel?"
    ], [
      { label: "A) Snap Under Pressure: 'You shouldn't even be out here with me—it's too messy!'", action: () => finishDate1("Snapped under pressure") },
      { label: "B) Lie to Protect Them: 'It's just lineup tactics, you wouldn't understand.'", action: () => finishDate1("Caught lying") },
      { label: "C) Bolt to Chase a Lead: Sprint out mid-sentence to tail a conspirator's car.", action: () => finishDate1("Ghosted on the patio") }
    ]);
  } else if (step === "act3_date2") {
    setViewport("Date 2: 'The Recovery Walk' with " + li.name, [
      "Along the quiet waterfront of <strong>" + getCity().hubs.waterFeature + "</strong> in " + STATE.currentCity + ", you and <strong>" + li.name + "</strong> finally catch a breather away from the cameras.",
      "<em>" + li.name + ": 'Meet me at Gala 3 back home. Make this right.'</em>"
    ], [
      { label: "Head Back to Home City New Town for Gala 3", style: "pink", action: () => {
        STATE.flags.date2Done = true;
        STATE.currentCity = club.city;
        visitHub("newTown");
      }}
    ]);
  } else if (step === "act3_gala3") {
    setViewport("Gala 3: Balcony Beef & Reconciliation with " + li.name, [
      "You step smoothly between <strong>" + li.name + "</strong> and <strong>" + rejLi.name + "</strong> on the ballroom balcony, shutting down their tabloid bait before apologizing sincerely on the terrace.",
      "<strong>" + li.name + ":</strong> <em>'No more secrets. Beat " + quiet + " at chess in the Park, then meet me by the water tomorrow night.'</em>"
    ], [
      { label: "Reconcile & Head to Park for Friendship Quest 3", style: "pink", action: () => {
        STATE.flags.gala3Done = true;
        visitHub("park");
      }}
    ]);
  } else if (step === "friendship_3") {
    setViewport("Friendship Quest 3: 'Checkmate & Telemetry' with " + quiet, [
      "Over a stone chessboard in <strong>" + getCity().hubs.park + "</strong>, <strong>" + quiet + "</strong> reveals anomalous <strong>Matrix 26</strong> ball-tracking logs proving your club's losses were rigged—and you find a prepaid <strong>Burner Phone</strong> taped under the bench with vault passcode <strong>#1898</strong>!"
    ], [


      { label: "Take Telemetry Proof & Passcode to Water Feature (Date 3)", style: "green", action: () => {
        STATE.flags.friendship3 = true;
        STATE.flags.burnerPhoneDone = true;
        visitHub("waterFeature");
      }}
    ]);
  } else if (step === "act3_date3_odoyle") {
    setViewport("Date 3 Confession & Midnight O'Doyle Crew Rendezvous", [
      "At midnight along <strong>" + getCity().hubs.waterFeature + "</strong>, you confess everything to <strong>" + li.name + "</strong>—who whistles into the shadows. <strong>Joey O'Connell, Tony O'Doyle, and Susan O'Doyle</strong> step into the lamplight.",
      "Seeing the Matrix 26 proof, Joey unrolls blueprints to <strong>" + cabal.vaultLocation + "</strong>: <em>'Make sure you own a Tier 3+ Car. Tomorrow night, we hit the vault.'</em>"
    ], [
      { label: "Unlock Act IV Vault Heist & Cage Ball Climax!", style: "gold", action: () => {
        STATE.flags.odoyleDone = true;
        STATE.flags.date3Done = true;
        STATE.act = "ACT IV";
        visitHub(STATE.allegiance === "Supporters" ? "newTown" : "oldTown");
      }}
    ]);
  } else if (step === "act4_vault_heist") {
    const car = GAME_ITEMS.cars.find(c => c.id === STATE.carId);
    if (!STATE.flags.friendship1 || !STATE.flags.friendship2 || !STATE.flags.friendship3 || !STATE.flags.trust1 || car.tier < 3) {
      alert("Cross-System Gate Locked! Before the Act IV Heist you need: All 3 Friendship Quests, Trust Quest 1 (Old Town Cage), and a Tier 3+ Car in your garage (Current: Tier " + car.tier + ").");
      return;
    }
    setViewport("Act IV Climax: The Black Ledger Vault Heist (" + cabal.vaultLocation + ")", [
      "At midnight, <strong>Susan O'Doyle</strong> loops the exterior cameras while <strong>Tony O'Doyle</strong> idles the getaway van. Using passcode <strong>#1898</strong>, you crack the safe and pull out <strong>The Black Ledger</strong>!",
      "Suddenly, heavy steel shutters slam shut! <strong>" + cabal.leaders[0].name + "</strong>, <strong>" + cabal.leaders[2].name + "</strong>, and <strong>" + STATE.rivalObj.name + "</strong> corner you with three hired mercenaries.",
      "You invoke New Mordor's unbreakable street rule: <em>'Four-on-four. Inside the Old Town cage. Winner takes the files.'</em>"
    ], [
      { label: "Launch 4v4 Hex-Volt Cage Ball Showdown + Showboat Distraction!", style: "gold", action: () => startAct4CageShowdown() }
    ]);
  } else if (step === "act4_press4") {
    setViewport("Live ASN Arrests & Press Conference 4 (The Final Moral Choice)", [
      "Red-and-blue sirens echo across " + club.city + " as GSF Integrity Officers arrest <strong>" + cabal.leaders[0].name + "</strong>, <strong>" + cabal.leaders[1].name + "</strong>, and <strong>" + cabal.leaders[2].name + "</strong> live on ASN!",
      "At Press Conference 4, legitimate owner <strong>Bertram Affleck</strong> sits beside you to clear your name. Reporters press in about the backup drive of non-public GSF audit files you still hold:"
    ], [
      { label: "A) [Humble]: Hand files quietly to GSF reformers & Bertram Affleck (Maximum Squad Composure)", action: () => finishPress4("Humble") },
      { label: "B) [Confident]: Put your Rival on blast live on ASN (Rattles Rival before Kickoff)", action: () => finishPress4("Confident") },
      { label: "C) [Analytical]: Publish all Matrix 26 telemetry & audit logs publicly (Sweeping GSF Reforms)", action: () => finishPress4("Analytical") }
    ]);
  } else if (step === "act4_final_md40") {
    STATE.matchday = 40;
    STATE.dayIndex = 366;
    STATE.phaseIndex = 2;
    STATE.goals += 2;
    STATE.points += 3;
    STATE.cash += 5100000;
    STATE.flags.seasonComplete = true;
    publishHeadline("THE BORIN BEACON // CHAMPIONSHIP EDITION", "\"IMMORTALITY! " + STATE.mc.lastName.toUpperCase() + " BURIES 88TH-MINUTE WINNER TO CROWN " + club.name.toUpperCase() + "!\"", "Confetti falls over " + club.stadium + " as " + club.name + " clinches the Super 16 Copa de Campiones berth!");


    setViewport("Matchday 40 Final & Date 4: 'The Championship Kiss'", [
      "In the 88th minute tied 2–2 against <strong>" + STATE.rivalObj.clubName + "</strong>, Captain <strong>" + captain + "</strong> threads a pass into your stride. You shrug off <strong>" + STATE.rivalObj.name + "</strong>'s desperate tackle and bury the championship-winning goal (3–2)!",
      "Later that night along <strong>" + getCity().hubs.waterFeature + "</strong> under midnight fireworks, <strong>" + li.name + "</strong> smiles holding the front page: <em>'League 1 Champion, saved the club, and still didn't let them break you. What's next?'</em>"
    ], [
      { label: "Pull Them Close for Date 4's Championship Kiss & Advance to Ballon d'Or Gala!", style: "pink", action: () => renderStoryBeat("post_season_gala") }
    ]);
  } else if (step === "post_season_gala") {
    const allSpotlightsDone = STATE.spotlightsCleared.length >= 5;
    const wonBallon = allSpotlightsDone && (STATE.avgRating >= 8.2 || (STATE.goals + STATE.assists) >= 12 || STATE.ballotPoints >= 400);
    if (wonBallon) {
      STATE.carId = "car_t5_dvc";
    }
    setViewport("June 4, 2028: The Ballon d'Or Gala & Season 2 Copa de Campiones", [
      wonBallon
        ? "<strong style='color:#b8ff00;'>BALLON D'OR WINNER! (5/5 Spotlight Quests Cleared)</strong> At The Dian Grand Theater, you hoist the Volcanic Ore / White Marble Ballon d'Or Trophy and claim a free <strong>Dian-Vance 'Carat-12' Tier 5 Hypercar</strong>!"
        : "You finish on the Ballon d'Or podium at The Dian Grand Theater alongside <strong>" + li.name + "</strong> (" + STATE.spotlightsCleared.length + "/5 Ballon d'Or Spotlight Quests cleared).",
      "Your supersonic summer world tour kicks off before Season 2's <strong>256-Team Copa de Campiones</strong> knockout bracket (Verdun &rarr; Wilson Bears &rarr; Voltaron SC &rarr; FC Mago &rarr; Bvarn Buskvarian &rarr; Sverige FC &rarr; AC Cali &rarr; Club Calan)."
    ], [
      { label: "Enter Post-Game Free-Roam Across All 17 Municipalities!", style: "gold", action: () => visitHub("stadium") },
      { label: "Start a New Career (Wipe Save & Return to Prologue)", style: "green", action: () => startNewCareer(false) }
    ]);
  }
}


function selectClub(clubId) {
  STATE.clubId = clubId;
  const club = getClub();
  STATE.currentCity = club.city;
  STATE.dayIndex = 5;
  updateHUD();
  setViewport("Target Club Selected: " + club.name, [
    "You chose <strong>" + club.name + "</strong> in <strong>" + club.city + "</strong> (" + club.tier + " &bull; $" + club.wage.toLocaleString() + "/wk).",
    "<strong>Home Ground:</strong> " + club.stadium + " (Quirk: <em>" + club.quirk + "</em>)",
    "Complete your two Act I prerequisites: buy an <strong>Interview Suit</strong> on Main Street and sneak into the tunnel with <strong>Jaxon Hall</strong> at the Stadium!"
  ], [
    { label: "Go to Main Street to Buy an Interview Outfit", style: "green", action: () => visitHub("mainStreet") },
    { label: "Go to Stadium for Jaxon Hall's Tunnel Sneak-In", style: "gold", action: () => visitHub("stadium") }
  ]);
}


function finishSigning(tone) {
  const club = getClub();
  STATE.mc.personality = tone;
  STATE.act = "ACT II";
  STATE.dayIndex = 15;
  STATE.cash += 25000;
  publishHeadline("THE BORIN BEACON // SIGNING DAY", "\"" + club.name.toUpperCase() + " UNVEILS HOMEGROWN PRODIGY " + STATE.mc.firstName.toUpperCase() + " " + STATE.mc.lastName.toUpperCase() + "!\"", "Owner Bertram Affleck welcomes you to " + club.stadium + ".");
  setViewport("Signing Day Complete! Welcome to Act II", [
    "You signed your official GSF contract with <strong>" + club.name + "</strong> ($" + club.wage.toLocaleString() + "/wk)!",
    "Before Coach <strong>" + club.coach + "</strong> puts you in the Starting XI for Matchday 1, complete <strong>3 Pro Training Drills</strong> (Stadium) and <strong>Friendship Quest 1</strong> (Dawn Run in Park)."
  ], [{ label: "Head to Stadium Training Ground", style: "green", action: () => visitHub("stadium") }]);
}


function lockAllegiance(side, chosenLi, rejectedLi) {
  const club = getClub();
  STATE.allegiance = side;
  STATE.loveInterestId = chosenLi.id;
  STATE.rejectedLoveId = rejectedLi.id;


  const rTemplate = GAME_ITEMS.rivals[rejectedLi.id];
  const rData = STATE.mc.gender === "Female" ? rTemplate.female : rTemplate.male;
  const rClubId = STATE.clubId === rTemplate.primaryClub ? rTemplate.fallbackClub : rTemplate.primaryClub;
  const rClub = WORLD_DATA.clubs.find(c => c.id === rClubId);


  STATE.rivalObj = {
    name: rData.name + " (" + rData.nickname + ")",
    pos: rData.pos,
    clubId: rClub.id,
    clubName: rClub.name
  };


  if (side === "Supporters") {
    STATE.carId = "car_t3_fm";
    STATE.homeId = "home_t3_supp";
  } else {
    STATE.carId = "car_t3_ck";
    STATE.homeId = "home_t3_corp";
  }


  publishHeadline(
    side === "Supporters" ? "THE BORIN BEACON // PEOPLE'S CHAMPION" : "THE NOVA TORRA TIMES // CORPORATE ICON",
    "\"" + STATE.mc.lastName.toUpperCase() + " SIGNS " + side.toUpperCase() + " DEAL; " + rejectedLi.name.toUpperCase() + " BACKS " + rData.name.toUpperCase() + "!\"",
    "Your Tier 3 Sponsored Car & Home are unlocked!"
  );
  updateHUD();
  setViewport("Allegiance Locked: " + side + " Path!", [
    "<strong>Official Love Interest:</strong> " + chosenLi.name,
    "<strong>Rejected Candidate Shift:</strong> " + rejectedLi.name + " teams up with Mid-Table Rival <strong>" + STATE.rivalObj.name + "</strong> (" + rClub.name + ")!",
    "<strong>Main Enemies Inside " + club.name + ":</strong> " + GAME_ITEMS.cabals[side].factionName
  ], [{ label: "Continue Season Toward Mid-Season Clash", style: "gold", action: () => visitHub("stadium") }]);
}


function finishDate1(reason) {
  const club = getClub();
  const li = GAME_ITEMS.loveInterests.find(l => l.id === STATE.loveInterestId);
  STATE.flags.date1Done = true;


  const awayCity = WORLD_DATA.cities[club.city].awayKey.date2;
  publishHeadline("THE NOVA TORRA TIMES // TABLOID SCOOP", "\"HEARTBREAK ON THE PATIO: " + STATE.mc.lastName.toUpperCase() + " & " + li.name.toUpperCase() + " CLASH!\"", "Reason: " + reason + ". Travel to " + awayCity + " via Train Station for Date 2!");


  setViewport("Date 1 Fallout Complete", [
    "Your double life caught up with you (" + reason + "), and <strong>" + li.name + "</strong> walked out.",
    "Board the train at the <strong>Train Station</strong> to visit <strong>" + awayCity + "</strong> for a quiet recovery walk (Date 2)."
  ], [{ label: "Head to Train Station", style: "pink", action: () => visitHub("trainStation") }]);
}


function finishPress4(tone) {
  STATE.flags.pressConf4Done = true;
  STATE.mc.personality = tone;
  publishHeadline("AEGIS SPORT NETWORK // SPECIAL BULLETIN", "\"" + STATE.mc.lastName.toUpperCase() + " CLEARED AS GSF CORRUPTION RING FALLS!\"", "All eyes turn to the Matchday 40 Championship Final!");
  renderStoryBeat("act4_final_md40");
}