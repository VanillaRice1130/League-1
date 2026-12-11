// ============================================================================
// FILE 6 OF 6: minigames.js (PART 1 OF 2 - DOCS-SAFE)
// Interactive Gala Cadence, Paparazzi Car Chase & 3v3 Hex-Volt Cage Ball
// ============================================================================


// 1. GALA CADENCE BUTTON-SEQUENCE MINIGAME
function startGalaMinigame(chosenCand, rejectedCand) {
  const prompts = ["▲", "●", "■", "✖"];
  const targetSeq = [
    prompts[Math.floor(Math.random() * 4)],
    prompts[Math.floor(Math.random() * 4)],
    prompts[Math.floor(Math.random() * 4)],
    prompts[Math.floor(Math.random() * 4)]
  ];
  let entered = [];


  function renderGalaUI(statusMsg) {
    const seqDisplay = targetSeq.map((sym, idx) => {
      if (idx < entered.length) return "<span style='color:var(--emerald-ok); font-weight:900;'>[" + sym + "]</span>";
      if (idx === entered.length) return "<span style='color:var(--cyan-pulse); text-decoration:underline; font-weight:900;'>[" + sym + "]</span>";
      return "<span style='color:var(--text-muted);'>[" + sym + "]</span>";
    }).join(" &rarr; ");


    const choices = prompts.map(sym => ({
      label: "Press " + sym + " (Sync to 98.4 Prism FM Beat)",
      style: "cyan",
      action: () => {
        if (sym === targetSeq[entered.length]) {
          entered.push(sym);
          if (entered.length === targetSeq.length) {
            STATE.flags.gala1Done = true;
            STATE.fameTier = Math.max(STATE.fameTier, 2);
            setViewport("Clean Streak! Gala 1 Composure Mastered", [
              "You delivered a smooth, charismatic response without stumbling—impressing both <strong>" + chosenCand.name + "</strong> and the VIP room!",
              "As you step outside onto the neon-lit valet drive with <strong>" + chosenCand.name + "</strong>, camera strobes erupt! <strong>Sarah Voun & Sasha Lexington</strong> sprint toward your car!"
            ], [
              { label: "Hit the Gas! Launch Paparazzi Car Chase Minigame", style: "gold", action: () => startPaparazziChase(chosenCand) }
            ]);
          } else {
            renderGalaUI("Smooth cadence! Hit the next beat...");
          }
        } else {
          entered = [];
          publishHeadline("THE NOVA TORRA TIMES // GALA GOSSIP", "\"" + STATE.mc.lastName.toUpperCase() + " STUTTERS AT THE CHAMPAGNE FOUNTAIN!\"", "Rich patrons in New Town snicker as you regain your footing.");
          renderGalaUI("Stuttered on the beat! Sequence reset—stay cool and try again:");
        }
      }
    }));


    setViewport("Gala Minigame: 'Silver-Tongue Cadence' (Escorting " + chosenCand.name + ")", [
      "<strong>" + chosenCand.name + "</strong> and <strong>" + rejectedCand.name + "</strong> watch closely as the ballroom beat drops.",
      "<div style='font-size:1.3rem; letter-spacing:3px; padding:10px; background:rgba(0,0,0,0.4); border-radius:6px; text-align:center;'>" + seqDisplay + "</div>",
      statusMsg
    ], choices);
  }


  renderGalaUI("Match the 4-button rhythm sequence in exact order without stuttering:");
}


// 2. PAPARAZZI CAR CHASE ("OUTRUN THE FLASHBULBS")
function startPaparazziChase(escortObj) {
  const car = GAME_ITEMS.cars.find(c => c.id === STATE.carId);
  if (car.tier >= 5) {
    setViewport("Paparazzi Immunity! (Tier 5 Hypercar)", [
      "Your <strong>" + car.name + "</strong> leaves Sarah Voun & Sasha Lexington's camera van in the dust in 3 seconds flat!",
      "You drop <strong>" + escortObj.name + "</strong> off safely. Next morning, two flagship Allegiance Contracts land on your desk."
    ], [{ label: "Proceed to Matchday 10 Allegiance Choice", style: "gold", action: () => renderStoryBeat("act2_allegiance") }]);
    return;
  }


  let exposure = 25;
  let escapeProgress = 0;


  function renderChaseTurn(feedback) {
    const choices = [
      {
        label: "Cut Sharp 90-Degree Turn into Narrow Old Town Brick Alley (Best for Tier 1-2 & Rally Cars)",
        style: "green",
        action: () => {
          escapeProgress += 40;
          exposure += Math.max(5, 15 - car.stealthBonus);
          checkChaseOutcome("You drifted hard into a tight Old Town alley—Sarah & Sasha's bulky van scraped the brick walls!");
        }
      },
      {
        label: "Hit Nitro / Electric Boost Down Main Street Highway Straightaway (Best for Tier 3-4)",
        style: "cyan",
        action: () => {
          escapeProgress += 35 + car.speedBonus;
          exposure += 18;
          checkChaseOutcome("You floored it past glowing ASN billboards, pulling ahead of their telephoto lenses!");
        }
      },
      {
        label: "Weave Through Traffic & Dim Headlights Under Overpass",
        action: () => {
          escapeProgress += 30;
          exposure += Math.max(0, 10 - car.stealthBonus);
          checkChaseOutcome("Near-misses past late-night taxis broke their camera lock-on!");
        }
      }
    ];


    setViewport("Paparazzi Car Chase: 'Outrun the Flashbulbs' (" + car.name + ")", [
      "<strong>Exposure Meter:</strong> " + exposure + "% (Caught at 100%) &bull; <strong>Line-of-Sight Escape:</strong> " + escapeProgress + "% (Goal: 100%)",
      feedback
    ], choices);
  }


  function checkChaseOutcome(msg) {
    if (escapeProgress >= 100) {
      setViewport("Clean Escape! Lost the ASN Camera Van", [
        msg,
        "You broke line-of-sight for 10 full seconds and dropped <strong>" + escortObj.name + "</strong> off safely!",
        "Two multi-million-dollar endorsement offers now await you for the <strong>Allegiance Choice</strong>."
      ], [{ label: "Sign Your Flagship Allegiance Deal", style: "gold", action: () => renderStoryBeat("act2_allegiance") }]);
    } else if (exposure >= 100) {
      publishHeadline("THE NOVA TORRA TIMES // FRONT PAGE", "\"ROOKIE ROAD RAGE: " + STATE.mc.lastName.toUpperCase() + " SPINS OUT FLEEING CAMERAS!\"", "Pedestrians on Main Street jump back dramatically when you walk toward your car.");
      setViewport("Caught by Telephoto Strobes! (Retry Escape)", [
        "Sarah Voun & Sasha Lexington boxed you in at a red light and snapped front-page photos! Try another escape route:"
      ], [{ label: "Retry Paparazzi Car Chase", style: "gold", action: () => startPaparazziChase(escortObj) }]);
    } else {
      renderChaseTurn(msg);
    }
  }


  renderChaseTurn("Sarah & Sasha's armored ASN van is 20 meters off your bumper! Choose your evasive maneuver:");
}


// 3. 3v3 HEX-VOLT CAGE BALL (TRUST QUEST 1 & 17 REGIONAL BOSSES)
function startCageMatch(squadObj, isCanonTrust1) {
  let myScore = 0;
  let oppScore = 0;
  let showboat = 20;


  function renderCageTurn(logMsg) {
    const choices = [
      {
        label: "Wall-Rebound Give-and-Go off Chain-Link Fence (+10% Showboat • High Accuracy)",
        style: "cyan",
        action: () => {
          showboat = Math.min(100, showboat + 10);
          if (Math.random() < 0.72) {
            myScore++;
            checkCageEnd("Crisp wall-rebound pass off the steel mesh—clinical finish!");
          } else {
            oppScore++;
            checkCageEnd(squadObj.squad + " intercepted the fence bounce and counter-scored!");
          }
        }
      },
      {
        label: "Attempt Nutmeg + Double-Bank Style Shot (+35% Showboat • High Risk/Reward)",
        style: "gold",
        action: () => {
          if (Math.random() < 0.58) {
            myScore++;
            showboat = Math.min(100, showboat + 35);
            checkCageEnd("NUTMEG! You banked the six-panel Hex-Volt ball off the side wall straight into the net!");
          } else {
            oppScore++;
            showboat = Math.max(0, showboat - 15);
            checkCageEnd("Tackled mid-trick! No fouls in the cage—they poked home a rebound.");
          }
        }
      },
      {
        label: "Trigger 100% 'Street Frenzy' Ignited Hex-Volt Shot (Requires 100% Showboat)",
        style: "pink",
        action: () => {
          if (showboat < 100) {
            alert("Fill your Showboat Meter to 100% first with Wall Passes and Nutmegs!");
            return;
          }
          myScore++;
          showboat = 0;
          checkCageEnd("STREET FRENZY! Your ignited Hex-Volt ball leaves a neon trail into the top corner!");
        }
      }
    ];


    setViewport("3v3 Hex-Volt Cage Ball: " + squadObj.squad + " (" + squadObj.venue + ")", [
      "<strong>Score (First to 3):</strong> Your Squad <strong>" + myScore + "</strong> — <strong>" + oppScore + "</strong> " + squadObj.squad + " &bull; <strong>Showboat Meter:</strong> " + showboat + "%",
      "<em>Famous Pro They Beat: " + squadObj.beatPro + "</em>",
      logMsg
    ], choices);
  }


  function checkCageEnd(msg) {
    if (myScore >= 3) {
      if (isCanonTrust1) STATE.flags.trust1 = true;
      if (!STATE.cageWins.includes(squadObj.id)) STATE.cageWins.push(squadObj.id);
      STATE.cash += 25000;
      STATE.equippedBall = squadObj.ballSkin;
      if (!STATE.inventory.includes(squadObj.streetKit)) STATE.inventory.push(squadObj.streetKit);
      publishHeadline("THE BORIN BEACON // STREET FOOTBALL", "\"" + STATE.mc.lastName.toUpperCase() + " DETHRONES " + squadObj.squad.toUpperCase() + " IN CONCRETE CAGE!\"", "Unlocked Ball Skin: " + squadObj.ballSkin + " & Street Kit: " + squadObj.streetKit + ".");


      setViewport("Cage Victory! " + squadObj.squad + " Defeated (3–" + oppScore + ")", [
        msg,
        "<strong>Loot Unlocked:</strong> Ball Skin <em>" + squadObj.ballSkin + "</em>, Street Kit <em>" + squadObj.streetKit + "</em>, Skill <em>" + squadObj.skillMove + "</em>, +25,000 Credits!",
        STATE.cageWins.length === 18 ? "<strong style='color:var(--imperial-gold);'>18/18 CAGES SWEPT! Mikey 'Mic-Check' Vega crowns you Undisputed Street Monarch!</strong>" : ""
      ], [{ label: "Return to Old Town", style: "green", action: () => visitHub("oldTown") }]);
    } else if (oppScore >= 3) {
      setViewport("Cage Defeat (" + myScore + "–3 vs. " + squadObj.squad + ")", [
        msg,
        "No referees, no excuses—step back into the concrete cage for a rematch!"
      ], [{ label: "Rematch Immediately", style: "gold", action: () => startCageMatch(squadObj, isCanonTrust1) }]);
    } else {
      renderCageTurn(msg);
    }
  }


  renderCageTurn("103.7 Hex-Volt Radio blasts from a courtside boombox. No referees—first to 3 goals wins!");
}


// 4. ACT IV CLIMAX: 4v4 CAGE BALL SHOWDOWN + SHOWBOAT DISTRACTION
function startAct4CageShowdown() {
  const club = getClub();
  const isF = STATE.mc.gender === "Female";
  const captain = isF ? club.captainF : club.captainM;
  const diva = isF ? club.divaF : club.divaM;
  const quiet = isF ? club.quietF : club.quietM;
  const cabal = GAME_ITEMS.cabals[STATE.allegiance];
  const mercs = (isF ? cabal.mercsF : cabal.mercsM).join(", ");


  let goals = 0;
  let showboat = 40;


  function renderShowdown(status) {
    if (goals >= 5) {
      STATE.flags.vaultHeistDone = true;
      STATE.flags.cageShowdownDone = true;
      STATE.dayIndex = 357;
      setViewport("Showboat Distraction Complete! The Black Ledger Is Safe!", [
        "You beat <strong>" + STATE.rivalObj.name + "</strong> & " + mercs + " 5–3 inside the floodlit concrete cage!",
        "When <strong>" + cabal.leaders[0].name + "</strong> signaled their muscle to rush the alley, your consecutive wall-passes and nutmegs kept the <strong>Showboat Crowd Hype above 75%</strong>—whipping the street crowd into a deafening roar while <strong>David Shoun</strong> and the <strong>O'Doyle crew</strong> slipped out the back with the Black Ledger!",
        "Sirens wail in the distance—GSF Integrity Officers are moving in for the arrests!"
      ], [
        { label: "Proceed to Live ASN Arrests & Press Conference 4", style: "gold", action: () => renderStoryBeat("act4_press4") }
      ]);
      return;
    }


    setViewport("Act IV Climax: 4v4 Hex-Volt Cage Ball Showdown", [
      "<strong>Your 4-Person Inner Circle:</strong> " + STATE.mc.firstName + " " + STATE.mc.lastName + ", " + captain + ", " + diva + ", & " + quiet,
      "<strong>Enemy Squad:</strong> " + STATE.rivalObj.name + " + " + mercs,
      "<strong>Goals Scored:</strong> " + goals + " / 5 &bull; <strong>Crowd Distraction / Showboat Meter:</strong> " + showboat + "% (Need 75%+ to cover O'Doyle escape!)",
      status
    ], [
      {
        label: "Synchronized 4-Man Wall-Pass Combo with " + captain + " & " + quiet + " (+1 Goal, +15% Crowd Hype)",
        style: "cyan",
        action: () => {
          goals++;
          showboat = Math.min(100, showboat + 15);
          renderShowdown("Clinical 4-man wall-rebound triangle leaves the mercenaries chasing shadows!");
        }
      },
      {
        label: "Showboat Nutmeg & Elastico Flair with " + diva + " (+1 Goal, +30% Crowd Hype)",
        style: "gold",
        action: () => {
          goals++;
          showboat = Math.min(100, showboat + 30);
          renderShowdown("SHOWBOAT! The street crowd erupts against the chain-link fence, blocking the alley exit!");
        }
      }
    ]);
  }


  renderShowdown("First to 5 goals—and keep the crowd hypnotized so David Shoun & the O'Doyle crew escape with the Black Ledger!");
}


// 5. TRAINING GROUND MORNING DRILLS
function startTrainingMinigame() {
  const club = getClub();
  const isF = STATE.mc.gender === "Female";
  const captain = isF ? club.captainF : club.captainM;
  const diva = isF ? club.divaF : club.divaM;
  const quiet = isF ? club.quietF : club.quietM;


  setViewport("Morning Training Ground (" + club.stadium + ")", [
    "Club Modifier: <strong>" + club.quirk + "</strong>. Choose a Morning Drill to boost your Matrix 26 matchday stats (" + STATE.flags.proTrainingCount + "/3 Preseason Gate complete):"
  ], [
    {
      label: "Drill 1: " + captain + "'s 'Iron-Lung Rondo & Press' (+Stamina & Tackling)",
      style: "green",
      action: () => finishDrill(captain, "Iron-Lung Rondo & Press")
    },
    {
      label: "Drill 2: " + diva + "'s 'Top-Bins Volley & Flair Circuit' (+Finishing & 25% Showboat Start)",
      style: "pink",
      action: () => finishDrill(diva, "Top-Bins Volley & Flair Circuit")
    },
    {
      label: "Drill 3: " + quiet + "'s 'Matrix 26 Passing Triangles' (+Pass Accuracy & Tactical Vision)",
      style: "cyan",
      action: () => finishDrill(quiet, "Matrix 26 Passing Triangles")
    },
    { label: "Leave Training Pitch", action: () => visitHub("stadium") }
  ]);
}


function finishDrill(hostName, drillName) {
  STATE.flags.proTrainingCount++;
  if (STATE.flags.proTrainingCount % 3 === 0) STATE.mc.ovr += 1;
  STATE.phaseIndex = 1;
  updateHUD();
  setViewport("Gold Rank! " + drillName + " Complete", [
    "You aced <strong>" + hostName + "</strong>'s morning drill (" + STATE.flags.proTrainingCount + " total sessions completed).",
    "Your matchday Matrix 26 sharpness is primed!"
  ], [{ label: "Return to Stadium Hub", style: "green", action: () => visitHub("stadium") }]);
}


// 6. BALLON D'OR SPOTLIGHT QUESTS (AUTO-SIM OVERRIDES)
function startBallonSpotlight(num, md) {
  const club = getClub();
  const spotlights = {
    1: { title: "Spotlight Quest 1: 'The Scout's Benchmark'", paper: "THE ISENGARD INQUIRER", prompt: "The Isengard Inquirer questions whether your early stats are just 'rookie luck.' Drop into the 60th minute of a tied away match: complete 15 passes at 90%+ accuracy and log a Goal or Assist!", pts: 200 },
    2: { title: "Spotlight Quest 2: 'The 60th-Minute Wall'", paper: "THE BORIN BEACON", prompt: "Playing away in brutal environmental conditions down 1 goal at the 70th minute with your stamina halved—score or assist the equalizer and stoppage-time winner!", pts: 250 },
    3: { title: "Spotlight Quest 3: 'The Rival's Shadow'", paper: "THE NOVA TORRA TIMES", prompt: "Your Rival scored a hat-trick earlier today! Bag 2+ goals and trigger a Showboat Skill Move inside the box to steal the front-page headline back!", pts: 300 },
    4: { title: "Spotlight Quest 4: 'The Sabotaged Ball'", paper: "THE ISENGARD INQUIRER", prompt: "Conspirators tampered with the Matrix 26 ball's weight sensors! Play the final 20 minutes with heavy, unpredictable physics and win anyway!", pts: 300 },
    5: { title: "Spotlight Quest 5: 'The Golden Ballot Decider'", paper: "AEGIS SPORT NETWORK", prompt: "Scouts from all 6 regional associations watch live as you go head-to-head with Djeclan Adames / Seraphina Vance in the Ballon d'Or race. Deliver a 9.0+ masterclass!", pts: 350 }
  };
  const sp = spotlights[num];


  setViewport("GOLDEN BALLOT ALERT (Auto-Sim Overridden — MD " + md + ")", [
    "<strong style='color:var(--imperial-gold);'>" + sp.title + "</strong>",
    sp.prompt
  ], [
    {
      label: "Step Onto the Pitch & Deliver a Ballon d'Or Masterclass!",
      style: "gold",
      action: () => {
        STATE.matchday = md;
        STATE.dayIndex += 6;
        STATE.phaseIndex = 2;
        STATE.goals += 2;
        STATE.assists += 1;
        STATE.points += 3;
        STATE.ballotPoints += sp.pts;
        if (!STATE.spotlightsCleared.includes(num)) STATE.spotlightsCleared.push(num);
        STATE.avgRating = Number(Math.max(8.6, STATE.avgRating + 0.15).toFixed(2));
        const mult = STATE.allegiance ? 1.25 : 1.0;
        const pay = Math.round((club.wage * 1.5 + 70000) * mult);
        STATE.cash += pay;


        publishHeadline(sp.paper + " // GOLDEN BALLOT RACE", "\"MASTERCLASS! " + STATE.mc.lastName.toUpperCase() + " CONQUERS " + sp.title.toUpperCase() + "!\"", "+" + sp.pts + " Ballot Points & +" + pay.toLocaleString() + " Credits earned.");
        setViewport(sp.title + " Cleared!", [
          "You dominated the Key Moment—bagging <strong>2 Goals & 1 Assist</strong> (9.2 Matrix 26 Rating)!",
          "<strong>Rewards:</strong> +" + sp.pts + " Ballon d'Or Ballot Points & +" + pay.toLocaleString() + " Credits deposited into VaultPay."
        ], [{ label: "Return to Stadium Hub", style: "green", action: () => visitHub("stadium") }]);
      }
    }
  ]);
}