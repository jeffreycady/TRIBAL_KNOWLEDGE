/* Physical & Medical content.
   Every outcome cites a source. Keep ids stable when editing.
   To suggest a change, open contribute.html. */
// This file loads FIRST. It makes the three objects that every other data file adds to:
//   OUTCOMES        the answers, by id: severity, title, body (what's likely going on), action (do this now), source.
//                   Optional: band, symptoms, steps, prevention, links, diagram, prerace, sports.
//   NODES           the questions, by id: text, and opts, each with a label and the id that comes next.
//   DECISION_TREES  the starting points, at the bottom: id, title, blurb and the first question (root).
// Run "node scripts/check-content.js" after any change.
const OUTCOMES = {
  out_emergency:{
    severity:'high', title:"This needs emergency medical attention now",
    body:"Many things can cause this: heat stroke, a heart problem, low blood sodium, low blood sugar, and more. You can't tell which one just by looking, and you don't have to. Get help first.",
    action:"Call 911 or your local emergency number now, and put the phone on speaker. At a race, also send someone to the nearest aid station. Don't leave the person alone.",
    stepsTitle:"Then do the lines that match",
    steps:[
      {when:"Not responding, and not breathing normally (gasping doesn't count):", do:"start CPR. Push hard and fast in the center of the chest. Send someone for an AED, the machine that can restart a heart."},
      {when:"Bleeding a lot:", do:"press hard on it with a clean cloth, and don't let go."},
      {when:"Fell hard, or hit the head:", do:"keep them still. Don't carry them or help them walk. Face in water, throwing up, or can't breathe freely: move them just enough, with the head, neck, and back in one line."},
      {when:"Not responding, but breathing, with no fall:", do:"roll them onto their side, and keep watching their breathing."},
      {when:"Swollen face or throat, or hives:", do:"use their epinephrine pen now, if they have one."},
      {when:"Cold from freezing air, rain, snow, wind, or cold water:", do:"don't cool them. Keep them flat, and wrap them up."},
      {when:"Not cold, no hard fall or hit to the head, and confused or not responding, on a hot day or after hard effort:", do:"pour cold water over the whole body now, and keep going, even if the skin is cool and sweaty. High in the mountains: get them down, and use cold water only if the day is warm or the chest feels hot."},
      {when:"Diabetes, or takes insulin:", do:"if they are awake and can swallow, give sugar now: juice, regular soda, a gel, or candy. Everyone else: no food or drink."},
      {when:"Tell the crew:", do:"when it started, and if they drank a lot, have diabetes or sickle cell trait, ate or were stung by something, or hit their head."}
    ],
    goTitle:"Does one of these fit too? Tap it",
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Hot day or hard effort: how to cool them", id:"out_heat_stroke"},
      {label:"Cold from freezing air, rain, snow, wind, or cold water", id:"out_hypothermia"},
      {label:"High in the mountains", id:"out_alt_down"},
      {label:"Face droops, an arm or leg is weak, or the words come out wrong", id:"out_stroke"},
      {label:"Fell hard, or hit the head", id:"out_head_danger"},
      {label:"Bleeding a lot", id:"out_bleeding"},
      {label:"Hives, a swollen face or throat, or it started after a sting or a food", id:"out_anaphylaxis"},
      {label:"Chest pain or pressure", id:"out_chest_cardiac"},
      {label:"Drank a lot, looks puffy, or keeps throwing up", id:"out_hyponatremia"},
      {label:"Hit by lightning", id:"out_lightning_strike"},
      {label:"Was under water", id:"out_emergency_water"},
      {label:"Snake bite, or small holes in the skin", id:"out_snake_bite"}
    ],
    strength:"Strong agreement among experts. It comes from national first aid guidelines (2024) and an expert group's advice for race medical teams (2021). Most studies on cooling are small.",
    checked:"2026-12-27",
    source:{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
    moreSources:[
      {title:"'Too much of a coincidence': identical twins with exertional heatstroke in the same race", host:"BMJ Case Reports (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4746505/"},
      {title:"Prehospital management of exertional heat stroke at sports competitions", host:"International Olympic Committee expert group, British Journal of Sports Medicine (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8639927/"}
    ],
    learn:[
      {name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"},
      {name:"How to cool someone with heat stroke, with and without a tub", host:"Korey Stringer Institute", url:"https://koreystringer-institute.media.uconn.edu/wp-content/uploads/sites/3814/2024/08/ColdWaterImmersionGuide_ResourceUpdate_8.pdf"}
    ]
  },
  out_heat_stroke:{
    severity:'high', band:"Cool first, and call 911", title:"Heat stroke: cool the whole body now, before the ambulance comes",
    symptoms:"Confused, angry, stumbling, talking nonsense, or passed out, on a hot day or during hard effort. The skin can be hot or cool, dry or sweaty.",
    body:"The body has become so hot that the brain stops working normally. This can kill, and every minute counts. Fast cooling saves lives. It can also happen on a cool day, during hard effort.",
    action:"Call 911. Start cooling at once, and don't stop to measure or to be sure. Take off extra clothes and gear, but don't let that slow you down. If they aren't breathing normally, start CPR first.",
    steps:[
      {when:"With a tub, a stream, or a tarp:", do:"put them in cold water up to the neck. In a tarp, hold up the edges, and pour in water and ice. One person holds the head above the water the whole time. Never use a stream that could carry them away."},
      {when:"Without one, or if they don't respond:", do:"lay them on their side in the shade. Pour cold water over the whole body, or cover as much skin as you can with ice or cold wet cloths. Change the cloths often, and fan the skin."},
      {when:"How long:", do:"in cold water up to the neck, take them out after 15 minutes, or sooner if they think clearly. Still confused after that: keep wetting and fanning the skin until help takes over."},
      {when:"Wet from sweat, warm rain, or water poured on them:", do:"this doesn't mean that they are cold. Keep cooling."},
      {when:"Cold from the weather (freezing air, cold rain, snow, wind, or cold water, and the chest or belly feels cold):", do:"this isn't heat stroke. Don't cool them. Tap the button about cold."},
      {when:"High in the mountains:", do:"the brain may be swelling too. Cool them if it is a warm day or the chest feels hot, and get them down."},
      {when:"Went down early in a short, very hard effort, or carries sickle cell trait:", do:"tell the medical team \"possible sickling\"."},
      {when:"Food and drink:", do:"nothing while they are confused. The only exception is sugar for a person with diabetes who is awake and can swallow."}
    ],
    goTitle:"Does one of these fit better? Tap it",
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Cold from freezing air, rain, snow, wind, or cold water", id:"out_hypothermia"},
      {label:"High in the mountains", id:"out_alt_down"},
      {label:"Drank a lot, looks puffy, or keeps throwing up", id:"out_hyponatremia"}
    ],
    prevention:"Slow down on hot days. Give your body one to two weeks to get used to heat. Don't race with a fever.",
    strength:"Strong agreement among experts (2021 and 2024). Most studies on cooling are small. The 15 minutes come from US first aid guidelines (2024). What to do after them, and the prevention tips, are common advice.",
    checked:"2026-12-27",
    source:{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
    moreSources:[
      {title:"Prehospital management of exertional heat stroke at sports competitions", host:"International Olympic Committee expert group, British Journal of Sports Medicine (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8639927/"},
      {title:"'Too much of a coincidence': identical twins with exertional heatstroke in the same race", host:"BMJ Case Reports (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4746505/"},
      {title:"Exertional Sickling", host:"Korey Stringer Institute", url:"https://koreystringer.institute.uconn.edu/exertional-sickling/"}
    ],
    learn:[
      {name:"How to cool someone with heat stroke, with and without a tub", host:"Korey Stringer Institute", url:"https://koreystringer-institute.media.uconn.edu/wp-content/uploads/sites/3814/2024/08/ColdWaterImmersionGuide_ResourceUpdate_8.pdf"},
      {name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}
    ]
  },
  out_bleeding:{
    severity:'high', band:"Call 911 now", title:"Heavy bleeding: press hard, and don't let go",
    symptoms:"Blood spurts, or keeps flowing. Or there is about as much blood as half a soda can. Or the person gets pale, cold, sweaty, weak, or confused.",
    body:"A person can bleed to death within minutes. Pressing hard is what stops most bleeding.",
    action:"Call 911, with the phone on speaker. Press hard on the wound with both hands and a clean cloth, a shirt, or gauze. Don't lift it to look.",
    unordered:true,
    steps:[
      "Blood soaks through: leave the first cloth on. Put another one on top, and press harder.",
      "Deep wound in an arm, a leg, the neck, a shoulder, the groin, or the back: push cloth or gauze down into it, and keep pressing. Don't do this in the chest or belly.",
      "Alone: lean your weight on it. Then tie the cloth down as tight as you can, but never around the neck: there, keep pressing by hand.",
      "Don't press on a hurt eye, or on a head wound where the skull may be broken. An open wound in the chest: cover it loosely with a dry cloth. Don't seal it.",
      "Arm or leg, and pressing doesn't stop it: use a real tourniquet if there is one. Put it 2 to 3 inches from the wound, on the side toward the body, not on a joint. Twist until the bleeding stops. It will hurt. Remember the time. Never loosen it.",
      "Something is stuck in the wound: leave it in. Press around it.",
      "Lay them down, and keep them warm. Give no food or drink.",
      "Never use a tourniquet for a snake bite."
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Hit the head, or fell hard", id:"out_head_danger"},
      {label:"Nosebleed", id:"out_nosebleed"},
      {label:"A small cut or scrape", id:"out_trail_skin"}
    ],
    prevention:"On long remote runs, carry gauze or a cloth, and tape. Take a free Stop the Bleed class.",
    strength:"Strong. The American Heart Association, the Red Cross, and surgeons agree on pressing, packing, and tourniquets. Not packing the chest or belly, and tying the cloth down, are standard training, not from these pages.",
    checked:"2026-12-27",
    source:{title:"Bleeding (Life-Threatening External)", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external"},
    moreSources:[
      {title:"How to Apply a Tourniquet", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet"},
      {title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
      {title:"Severe bleeding: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-cuts/basics/art-20056661"}
    ],
    learn:[
      {name:"How to stop the bleed, in 2 minutes", host:"American College of Surgeons video (2023)", url:"https://www.youtube.com/watch?v=7LEqWoK_aS0"}
    ]
  },
  out_nosebleed:{
    severity:'mid', band:"Usually easy to stop", title:"Nosebleed: lean forward, and pinch for 15 minutes",
    body:"Most nosebleeds come from small blood vessels at the front of the nose. Cold dry air, hard effort, and a cold make them more likely. They look worse than they are, and most stop with pressure.",
    action:"Stop. Sit down and lean forward, with your mouth open. Pinch the soft part of your nose shut for 15 minutes without letting go. Breathe through your mouth.",
    unordered:true,
    steps:[
      "Don't lean your head back. Spit out blood, don't swallow it.",
      "Look at the time. Don't let go early to check.",
      "Go to an emergency department or call 911: it still bleeds after 15 minutes, it bleeds a lot, you feel weak or dizzy, or you have trouble breathing.",
      "It started after a hit to the head or face: get medical care now.",
      "You take blood thinners, or have a bleeding disorder: get medical care, unless it has already stopped.",
      "After it stops: no hard effort and no nose blowing for 24 hours. Walk out, don't run."
    ],
    go:[
      {label:"Hit to the head or face", id:"h_root"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Good. The NHS and St John Ambulance agree on leaning forward and pinching. Walking out is our own practical advice.",
    checked:"2026-12-27",
    source:{title:"Nosebleed", host:"NHS (2023)", url:"https://www.nhs.uk/conditions/nosebleed/"},
    moreSources:[
      {title:"Nosebleeds", host:"St John Ambulance (2025)", url:"https://www.sja.org.uk/first-aid-advice/nosebleed/"}
    ]
  },
  out_vomiting:{
    severity:'mid', band:"Slow down, and check for danger signs", title:"Throwing up, feeling sick, or diarrhea during a run",
    body:"More than half of the runners in a 100-mile race feel sick or throw up. Hard effort, heat, and too much food or drink at once are common reasons. Most of the time it passes when you slow down. But it can also be the first sign of something dangerous, so check that first.",
    action:"Slow down to a walk, or sit in the shade. If you are hot, cool your skin with water. If you are cold, get warm and dry. Stop eating and drinking for a few minutes. Then take small sips, only if you are thirsty.",
    steps:[
      {when:"Call 911:", do:"you are confused, pass out, or have a very bad headache or chest pressure. Or you throw up blood, or something that looks like ground coffee, or green."},
      {when:"Go to the medical tent or an emergency department now:", do:"nothing stays down for an hour, you can't stand without getting dizzy, you hardly pee, your belly hurts a lot, or there is blood in your poop."},
      {when:"You drank a lot, or your hands or face are puffy:", do:"don't drink more, and call 911. It can be low blood sodium."},
      {when:"Starting to eat again:", do:"one small bite or sip every few minutes. Try something different from what made you sick. Plain food is easier than sweet or fatty food."},
      {when:"Shaky and weak, and you haven't eaten for a long time:", do:"a little sugar can make you feel better, even if you feel sick."},
      {when:"Go on only if:", do:"you think clearly, walk in a straight line, and keep small sips down. If not, stop at the next aid station."}
    ],
    goTitle:"Does one of these fit? Tap it",
    go:[
      {label:"Confused, or pressure in the chest", id:"out_emergency"},
      {label:"I'm high in the mountains", id:"alt_root"},
      {label:"I drank a lot, or I look puffy", id:"out_hyponatremia"},
      {label:"I feel hot", id:"out_heat_exhaustion"},
      {label:"Blood in my poop, or black poop", id:"out_gut_bleed"},
      {label:"Hives, or it started after a sting, a food, or a medicine", id:"out_anaphylaxis"},
      {label:"Belly pain is the main problem", id:"out_uncertain_pain"}
    ],
    prevention:"Practice your race food and drink in training. Take small amounts often, not a lot at once. Don't take ibuprofen or similar painkillers: they can hurt the gut and the kidneys.",
    strength:"Weak to moderate. The danger signs are well agreed. No treatment has been proven to stop vomiting during a race. In one small ultramarathon trial, an anti-nausea medicine didn't help. The one hour, and when to go on, are our own rules.",
    checked:"2026-12-27",
    source:{title:"Diarrhoea and vomiting", host:"NHS (2023)", url:"https://www.nhs.uk/symptoms/diarrhoea-and-vomiting/"},
    moreSources:[
      {title:"'I think I'm gonna hurl': A Narrative Review of the Causes of Nausea and Vomiting in Sport", host:"Sports (2019)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6680692"},
      {title:"Statement of the 3rd International Exercise-Associated Hyponatremia Consensus Development Conference", host:"British Journal of Sports Medicine (2015)", url:"https://bjsm.bmj.com/content/49/22/1432"},
      {title:"Does oral buffered sodium supplementation reduce nausea and vomiting during an ultramarathon?", host:"Research in Sports Medicine (2016), summary read", url:"https://doi.org/10.1080/15438627.2015.1126278"},
      {title:"Ondansetron for nausea during ultramarathons (TOO FUN study)", host:"Sports (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8001581/"},
      {title:"Ibuprofen versus placebo effect on acute kidney injury in ultramarathons: a randomised controlled trial", host:"Emergency Medicine Journal (2017), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/28679502/"}
    ]
  },
  out_eye_danger:{
    severity:'high', band:"Get emergency help now", title:"Sudden loss of sight, bad eye pain, or something stuck in the eye",
    symptoms:"You suddenly can't see from one or both eyes. Or a dark shadow or curtain moves across your sight. Or you see flashes or many new spots. Or the eye hurts badly. Or something has cut the eye or is stuck in it.",
    body:"Some eye problems can take your sight for good if you wait. Sudden trouble seeing can also be a stroke.",
    action:"Stop. Call 911, or have someone take you to an emergency department now. Don't drive.",
    steps:[
      {when:"Something is stuck in the eye, or cut it:", do:"don't pull it out, don't rinse, and don't press. Cover the eye without touching it, for example with the bottom of a paper cup."},
      {when:"Don't take:", do:"ibuprofen, naproxen, or aspirin for a cut eye. They can make it bleed more."},
      {when:"A chemical, a gel, or sunscreen in the eye:", do:"rinse first, right now, with a lot of clean water for 15 minutes. Then get help."},
      {when:"Face droops, or an arm or leg is weak:", do:"tell 911 \"possible stroke\"."}
    ],
    go:[
      {label:"Face droops, or an arm or leg is weak", id:"out_stroke"},
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"High in the mountains", id:"out_alt_down"},
      {label:"Both eyes sore and gritty, hours after sun on snow or water", id:"out_eye_sore"}
    ],
    strength:"Strong. The NHS and the American Academy of Ophthalmology. The 15 minutes of rinsing is standard first aid, not from these pages.",
    checked:"2026-12-27",
    source:{title:"Vision loss", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/vision-loss/"},
    moreSources:[
      {title:"Recognizing and Treating Eye Injuries", host:"American Academy of Ophthalmology (2023)", url:"https://www.aao.org/eye-health/tips-prevention/injuries"},
      {title:"Vision Loss, Sudden", host:"MSD Manual (2025)", url:"https://www.msdmanuals.com/home/eye-disorders/symptoms-of-eye-disorders/vision-loss-sudden"}
    ]
  },
  out_eye_cloudy:{
    severity:'mid', band:"Usually clears after you stop", title:"Cloudy or foggy sight late in a long race, with no pain",
    symptoms:"White, cloudy, or foggy sight in one or both eyes. No pain, no redness, and light doesn't hurt.",
    body:"In very long races, the clear front of the eye can swell. Everything looks white or foggy, like looking through steam. It usually clears within hours after you stop. In a survey of 173 runners who had it, half were clear again after about 3 and a half hours, and all within 2 days. The biggest danger is falling, because you can't see the trail.",
    action:"Slow down, and don't go on alone. Walk with someone to the next aid station. If you can't see where you put your feet, stop there. Stopping is the only thing known to clear it.",
    unordered:true,
    steps:[
      "Check it: is it white and foggy, not dark? Is there no pain? If it is dark, hurts, or came all at once, this is an emergency.",
      "Take out contact lenses. Don't rub your eyes.",
      "Don't drive until you see normally again.",
      "Make sure that you aren't confused or weak on one side.",
      "See an eye doctor if it isn't clear after 2 days, if it is only in one eye, or if this is the first time."
    ],
    go:[
      {label:"It is dark, it hurts, or it came all at once", id:"out_eye_danger"},
      {label:"Face droops, or an arm or leg is weak", id:"out_stroke"}
    ],
    prevention:"It often comes back in later races, above all if you had laser eye surgery. Eye drops without medicine, and glasses against wind and dust, seem to help.",
    strength:"Weak. It comes from one survey, a few case reports, and eye doctors' experience. Walking with someone is our own advice.",
    checked:"2026-12-27",
    source:{title:"Ultramarathon-induced Corneal Edema", host:"EyeWiki, American Academy of Ophthalmology (2026)", url:"https://eyewiki.aao.org/Ultramarathon-induced_Corneal_Edema"},
    moreSources:[
      {title:"Ultramarathon-associated visual impairment", host:"Wilderness & Environmental Medicine (2015), summary read", url:"https://doi.org/10.1016/j.wem.2014.10.003"},
      {title:"Vision loss", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/vision-loss/"}
    ]
  },
  out_eye_sore:{
    severity:'mid', band:"Rinse, and don't rub", title:"Something in the eye, a scratch, or eyes sore from the sun",
    symptoms:"It feels like sand in the eye. The eye waters and is red. Light hurts.",
    body:"Dust, sand, or a branch can scratch the front of the eye. Sun on snow, sand, or water can burn it. A sunburn of the eye starts hours later. Both usually heal in 1 to 3 days.",
    action:"Don't rub it. Blink many times, and rinse the eye with clean water. Take out contact lenses.",
    steps:[
      "Pull the upper lid down over the lower lashes, and blink. Don't use tweezers or a cotton swab.",
      "Sore from sun or snow: go inside or into the dark, or wear dark glasses. Put a cold cloth on your closed eyes. If you can't see well, don't walk out alone.",
      "Get medical care today: it still hurts after rinsing, you see worse, the eye looks different, or you wear contact lenses.",
      "No contact lenses until it is healed."
    ],
    go:[
      {label:"I can't see, it hurts badly, or something is stuck in it", id:"out_eye_danger"}
    ],
    prevention:"Wear sunglasses that block 99 to 100 percent of UV light, above all on snow. On brushy trails, wear clear glasses.",
    strength:"Good. The American Academy of Ophthalmology and Mayo Clinic.",
    checked:"2026-12-27",
    source:{title:"Recognizing and Treating Eye Injuries", host:"American Academy of Ophthalmology (2023)", url:"https://www.aao.org/eye-health/tips-prevention/injuries"},
    moreSources:[
      {title:"Corneal abrasion (scratch): First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-corneal-abrasion/basics/art-20056659"},
      {title:"What Is Photokeratitis, Including Snow Blindness?", host:"American Academy of Ophthalmology (2023)", url:"https://www.aao.org/eye-health/diseases/photokeratitis-snow-blindness"}
    ]
  },
  out_headache_danger:{
    severity:'high', band:"Call 911 now", title:"Headache with a danger sign: get emergency help",
    symptoms:"The worst headache of your life, or one that came on in seconds. Or a headache with confusion, sleepiness, a seizure, passing out, trouble speaking, seeing, or walking, weakness or numbness, a stiff neck, a fever, bright light that hurts, or a rash that doesn't fade when you press a glass on it.",
    body:"Most headaches are harmless, but a few come from bleeding or swelling in or around the brain, or from an infection. Hard effort can set off a bleed.",
    action:"Stop. Call 911 now. Sit or lie down. Don't drive.",
    unordered:true,
    steps:[
      "Look at the time when it started, and tell the crew. Also tell them if you hit your head in the last 3 months.",
      "Don't drink lots of water. If you drank a lot already, say so: it can be low blood sodium.",
      "High in the mountains, and an ambulance can't reach you soon: go down, carried if possible.",
      "Hot, and confused: cool the whole body with cold water.",
      "Don't take ibuprofen, naproxen, or aspirin. They can make bleeding worse."
    ],
    go:[
      {label:"I drank a lot, or I look puffy", id:"out_hyponatremia"},
      {label:"High in the mountains", id:"out_alt_down"},
      {label:"Hot, and confused", id:"out_heat_stroke"},
      {label:"Face droops, or an arm or leg is weak", id:"out_stroke"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Strong. The NHS lists these signs as emergencies. Avoiding those painkillers is standard medical advice, not from these pages.",
    checked:"2026-12-27",
    source:{title:"Headaches", host:"NHS (2024)", url:"https://www.nhs.uk/symptoms/headaches/"},
    moreSources:[
      {title:"Subarachnoid haemorrhage", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/subarachnoid-haemorrhage/"},
      {title:"Meningitis", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/meningitis/"}
    ]
  },
  out_headache:{
    severity:'mid', band:"Stop, and watch it", title:"Headache during or after a run, with no danger sign",
    body:"Hard effort, heat, too little food or drink, too much drink, altitude, and bright sun can all give you a headache. A headache from effort often throbs on both sides, and goes away within minutes to 2 days.",
    action:"Slow down or stop. Sit in the shade. Drink only if you are thirsty, and eat a little if you haven't for a while. If it isn't better after 30 minutes, stop for today.",
    unordered:true,
    steps:[
      "Ask yourself again in 15 minutes: is it much worse? Am I confused, stumbling, or throwing up? Then call 911.",
      "Blurry sight or other eye trouble with it: get medical care today. Sudden loss of sight: call 911.",
      "Call a doctor today if this is your first headache of this kind, even if it goes away. A doctor has to rule out other causes before anyone can call it harmless.",
      "It comes with effort and goes away with rest, together with a tight chest, arm, or jaw: don't run until a doctor has checked your heart. Pain in the chest, jaw, or arm now, while you rest: call 911."
    ],
    goTitle:"Does one of these fit? Tap it",
    go:[
      {label:"It is the worst ever, came on in seconds, or I have a stiff neck or a fever", id:"out_headache_danger"},
      {label:"I drank a lot, or I look puffy", id:"out_hyponatremia"},
      {label:"I'm high in the mountains", id:"out_alt_mild"},
      {label:"I feel hot", id:"out_heat_exhaustion"},
      {label:"I hit my head in the last 3 months", id:"out_headache_danger"},
      {label:"It comes with effort, with a tight chest, arm, or jaw", id:"out_effort_warning"}
    ],
    prevention:"Warm up slowly. Go easier in heat and at altitude.",
    strength:"Good for when to get help (NHS, Mayo Clinic, Cleveland Clinic). Weak for what helps. The heart line comes from heart doctors' warning signs, on the page about effort. The 15 and 30 minutes are our own limits.",
    checked:"2026-12-27",
    source:{title:"Headaches", host:"NHS (2024)", url:"https://www.nhs.uk/symptoms/headaches/"},
    moreSources:[
      {title:"Exercise headaches", host:"Mayo Clinic (2022)", url:"https://www.mayoclinic.org/diseases-conditions/exercise-headaches/symptoms-causes/syc-20372276"},
      {title:"Exertion Headaches", host:"Cleveland Clinic (2026)", url:"https://my.clevelandclinic.org/health/diseases/21959-exertion-headaches"}
    ]
  },
  out_dehydration:{
    severity:'mid', band:"Drink when you are thirsty", title:"Thirsty and dried out: drink a little at a time",
    symptoms:"Thirst, a dry mouth, dark yellow pee, peeing less than usual, a headache, or feeling a bit dizzy or tired. Your hands and face are not puffy.",
    body:"You have lost more water than you drank. Mild dehydration is common in long runs, and it isn't dangerous by itself. Drinking far too much is the bigger danger, so drink because you are thirsty, not by a schedule.",
    action:"Slow down, and get into the shade. Drink small amounts until you aren't thirsty anymore. Eat something salty if you want to.",
    steps:[
      {when:"Call 911:", do:"confused, very sleepy, cold and pale or gray skin, or trouble breathing."},
      {when:"Get medical care now:", do:"you are still dizzy when you stand up after drinking and resting, you can't keep fluids down, or you haven't peed for 12 hours."},
      {when:"Pee is brown, red, or like cola:", do:"this can be muscle breakdown. Go to an emergency department today."},
      {when:"You drank a lot today, or you have puffy hands or face, or a sloshing stomach:", do:"stop drinking, even if you are thirsty. This may be low blood sodium. Tap that button."},
      {when:"Go on only if:", do:"you think clearly, the dizziness is gone, and you can drink and keep it down."}
    ],
    go:[
      {label:"I'm puffy, or I drank a lot", id:"out_hyponatremia"},
      {label:"My pee is brown or like cola", id:"rhabdomyolysis"},
      {label:"I feel hot", id:"out_heat_exhaustion"},
      {label:"I keep throwing up", id:"out_vomiting"}
    ],
    prevention:"Drink when you are thirsty, before, during, and after. Know where the next water is. You shouldn't weigh more after a run than before it.",
    strength:"Good. Most expert groups say to drink when thirsty. Some prefer a drinking plan for racers who go for a time. The 12 hours is our own limit.",
    checked:"2026-12-27",
    source:{title:"Dehydration", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/dehydration/"},
    moreSources:[
      {title:"NATA Position Statement: Fluid Replacement for the Physically Active", host:"Journal of Athletic Training (2017)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5634236"},
      {title:"Statement of the 3rd International Exercise-Associated Hyponatremia Consensus Development Conference", host:"British Journal of Sports Medicine (2015)", url:"https://bjsm.bmj.com/content/49/22/1432"}
    ]
  },
  out_frostbite:{
    severity:'high', band:"Get to a hospital today", title:"Frozen skin: frostbite",
    symptoms:"A patch of skin is white, gray, yellowish, or blue, and feels hard or waxy, and numb. Fingers, toes, nose, ears, and cheeks freeze first.",
    body:"The skin and the tissue under it are freezing. Thawing it and then freezing it again does much more harm than keeping it frozen a little longer. In a hospital, some medicines can save fingers and toes. They work best in the first 12 hours, but can still help for a day or two. Go even if you are late.",
    action:"Get out of the wind and the wet. Take off rings. Loosen your shoes, but take them off only in shelter, because you may not get them on again. Get to an emergency department today, as fast as you can. Call 911 if the person is also confused, very sleepy, or stumbling.",
    steps:[
      {when:"Only cold, red, and numb, and still soft:", do:"this can be frostnip, the step before. Warm it now against warm skin: fingers in an armpit, a warm hand on the ear. If feeling and color come back, cover it better and go on, and check it often. If not, treat it as frostbite."},
      {when:"It could freeze again before you reach help:", do:"don't thaw it. Keep it dry and padded."},
      {when:"You are safe, it can't freeze again, help is more than 2 hours away, and nobody has to walk on it afterward:", do:"warm it in water at 99 to 102°F (37 to 39°C), for about 30 minutes, until it is soft and red. Test the water with a part that isn't frozen. It will hurt a lot."},
      {when:"Never:", do:"rub it, use snow, or use a fire, a stove, or a heating pad. Don't break blisters."},
      {when:"Feet:", do:"don't walk on frozen feet if you can be carried. If walking is the only way out, leave them frozen, and pad them."},
      {when:"After warming:", do:"let it dry in the air. Put loose, dry gauze around it, and between fingers and toes."}
    ],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"Feet cold and wet for hours, not frozen", id:"out_wet_feet"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    prevention:"Mittens are warmer than gloves. Keep skin covered and dry. In a group, look at each other's faces every few minutes. Numb means act now.",
    strength:"Strong for not letting it freeze again and for warm water. Weaker for walking on frozen feet (expert opinion). The line about shoes is common advice. From a 2024 wilderness medicine guideline and national first aid guidelines.",
    checked:"2026-12-27",
    source:{title:"Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Frostbite: 2024 Update", host:"Wilderness & Environmental Medicine (2024)", url:"https://journals.sagepub.com/doi/10.1177/10806032231222359"},
    moreSources:[
      {title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
      {title:"Preventing Frostbite", host:"CDC (2026)", url:"https://www.cdc.gov/winter-weather/prevention/preventing-frostbite.html"}
    ]
  },
  out_wet_feet:{
    severity:'mid', band:"Dry them now", title:"Wet, white, wrinkled feet",
    body:"Skin that stays wet gets soft, tears, and blisters. In warm water this usually heals within days. In cold water, wet feet can be badly hurt without freezing. That is called trench foot, and it can leave pain that lasts for years.",
    action:"Stop at the next dry place. Take off your shoes and wet socks. Dry your feet well, also between the toes. Let them air for as long as you can, then put on dry socks.",
    steps:[
      {when:"Feet cold and wet for hours, and numb, like blocks of wood:", do:"this can be trench foot. Stop your run. Warm the whole body, and let the feet warm slowly at room temperature, raised. Don't use hot water, a heater, or rubbing. See a doctor today."},
      {when:"Go to an emergency department today:", do:"feeling doesn't come back after drying and warming, the skin is blue, gray, purple, or black, there are blood blisters, or redness spreads, with pus or a fever."},
      {when:"Skin only soft and wrinkled, with normal feeling and color:", do:"dry them, cover sore spots, change your socks, and go on if you want to."},
      {when:"Skin splits, or comes off in sheets:", do:"stop for today. Cover it like an open wound."}
    ],
    go:[
      {label:"White, hard, or waxy skin", id:"out_frostbite"},
      {label:"A blister", id:"blisters"}
    ],
    prevention:"Carry dry socks in a waterproof bag. Change them 2 or 3 times a day in cold, wet weather. Dry your feet every night on a run of several days.",
    strength:"Good for cold wet feet (a 2023 guideline, mostly from soldiers). Weak for soft, wrinkled feet in races. When to go on or stop is our own rule.",
    checked:"2026-12-27",
    source:{title:"Prevention and Treatment of Nonfreezing Cold Injuries and Warm Water Immersion Tissue Injuries: A Supplement to the WMS Clinical Practice Guidelines", host:"Wilderness & Environmental Medicine (2023)", url:"https://journals.sagepub.com/doi/10.1016/j.wem.2023.02.006"},
    moreSources:[
      {title:"Cold-related Illnesses in Workers", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/cold-stress/about/related-illness.html"},
      {title:"Nonfreezing Cold Injury (Trench Foot)", host:"International Journal of Environmental Research and Public Health (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8508462"}
    ]
  },
  out_heat_exhaustion:{
    severity:'mid', title:"Likely heat exhaustion",
    symptoms:"You feel hot, weak, dizzy, or sick to your stomach. You sweat a lot. Your head may hurt. You are still thinking and speaking clearly. It can happen on a mild day during hard effort.",
    body:"Your body is having trouble getting rid of heat. Thinking clearly is a good sign, but that can change within minutes. If this goes on, it can turn into heat stroke, which can kill. Confusion is the sign that it has changed.",
    action:"Stop. Get into shade or cool air. Take off extra clothing and gear. Pour cool water on your skin and fan it. Lie down. Sip a cool drink if you are thirsty. Have someone stay with you. Call 911 if you get confused, pass out, or keep throwing up.",
    steps:[
      "Every few minutes, have someone ask you simple questions: your name, where you are, what day it is.",
      "Wrong or strange answers: treat it as heat stroke. Call 911, and cool the whole body with cold water right away. Cool, sweaty skin doesn't rule it out.",
      "If you have been drinking a lot, and your hands are puffy or your stomach sloshes, don't drink more. Read the page on low blood sodium.",
      "Go to the medical tent or a clinic to be checked. If you aren't clearly better after 30 minutes of cooling and rest, go to an emergency department.",
      "Don't go back to running today."
    ],
    strength:"Strong agreement among experts on cooling and watching for confusion. The CDC tells workers to get checked every time. The 30 minutes is our own limit.",
    checked:"2026-12-27",
    source:{title:"Heat-related Illnesses", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/heat-stress/about/illnesses.html"},
    moreSources:[
      {title:"Prevention and Treatment of Heat Illness: Guidelines From the Wilderness Medical Society", host:"American Family Physician (2025)", url:"https://www.aafp.org/pubs/afp/issues/2025/1200/practice-guidelines-heat-illness.html"},
      {title:"ACSM Expert Consensus Statement on Exertional Heat Illness", host:"Current Sports Medicine Reports (2023), summary read", url:"https://doi.org/10.1249/JSR.0000000000001058"}
    ],
    learn:[{name:"How to cool someone with heat stroke, with and without a tub", host:"Korey Stringer Institute", url:"https://koreystringer-institute.media.uconn.edu/wp-content/uploads/sites/3814/2024/08/ColdWaterImmersionGuide_ResourceUpdate_8.pdf"}],
    go:[
      {label:"Confused, or gives wrong answers", id:"out_heat_stroke"},
      {label:"I drank a lot, or I'm puffy", id:"out_hyponatremia"}
    ]
  },
  out_hyponatremia:{
    severity:'high', title:"Possible low blood sodium from drinking too much",
    symptoms:"You have been drinking a lot. You may not feel thirsty, but some people still do. You feel sick to your stomach, bloated, dizzy, or weak, or your head hurts. Your hands or feet are puffy, or your rings, watch, or shoes feel tight.",
    body:"You may have taken in more fluid than your body can get rid of. The extra fluid thins out the salt in your blood. The medical name is exercise-associated hyponatremia. Water can cause it. Sports drinks can cause it too, because they hold much less salt than your blood does. Drinking more makes it worse. In bad cases the brain swells, and people have died.",
    action:"Stop drinking. That means water, sports drinks, and every other fluid, except the small salty broth below. Stop moving and sit down. Tell the aid station or medical team: \"I may have low blood sodium from drinking too much.\" Call 911 now if there is confusion, vomiting, a very bad headache, trouble breathing, or a seizure, or if the person is hard to wake up.",
    unordered:true,
    steps:[
      "Pee is or was brown, you pee very little, or the swelling has grown for days? Go to an emergency department today. It can be muscle breakdown.",
      "Don't start drinking again until you have peed and you feel better. Do this even if you feel thirsty.",
      "If you also feel hot, sit in the shade and put cold water on your skin. That cools you without drinking.",
      "If you are thinking clearly and can swallow, eat something salty, or sip a small cup of very salty broth. The studies used 4 bouillon cubes in half a cup (125 ml) of water. This is early evidence.",
      "It can start hours after you finish. If you feel sick or shaky later that day, go to an emergency department, and don't drive yourself. Any confusion at all: call 911.",
      "If someone wants to give you fluid through a needle (an IV), ask them to test your blood sodium first. Ordinary IV fluid can make this worse.",
      "Watch for confusion or a worse headache for the next 24 hours. Have someone stay with you. If either happens, get emergency help."
    ],
    prevention:"Drink when you feel thirsty, and stop when you don't. Salt pills and sports drinks don't protect you if you drink too much. Painkillers such as ibuprofen are listed as a risk factor, so ask your doctor before you take them for a long run.",
    strength:"Strong agreement among experts, based on studies of runners and case reports. There are few large trials.",
    checked:"2026-12-27",
    source:{title:"Statement of the 3rd International Exercise-Associated Hyponatremia Consensus Development Conference", host:"British Journal of Sports Medicine (2015)", url:"https://bjsm.bmj.com/content/49/22/1432"},
    moreSources:[
      {title:"Exercise-Associated Hyponatremia: 2017 Update", host:"Frontiers in Medicine (2017)", url:"https://www.frontiersin.org/articles/10.3389/fmed.2017.00021/full"},
      {title:"Pathophysiology and treatment of exercise-associated hyponatremia", host:"Review, 2025", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12847173/"}
    ],
    learn:[
      {name:"The basics on hyponatremia, by a doctor who studied Western States runners", host:"UltraRunning Magazine (2014)", url:"https://ultrarunning.com/featured/the-basics-on-hyponatremia/"}
    ],
    go:[
      {label:"Confused, or hard to wake", id:"out_emergency"},
      {label:"Brown pee, or very little pee", id:"rhabdomyolysis"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_breath_emergency:{
    severity:'high', band:'Get emergency help now', title:"Trouble breathing that needs emergency help now",
    symptoms:"You can't say a full sentence without stopping for air. Or lips or face look blue or gray. Or you feel like you're about to pass out. Or there is a gurgling sound in the chest, or pink, frothy spit.",
    body:"Many things can cause this, such as an asthma attack, a clot in the lung, a heart problem, or a bad allergic reaction. You don't need to know which one. All of them need help now.",
    action:"Stop moving. Call 911 or your local emergency number now, or send someone to the nearest aid station. Sit up in whatever position makes breathing easiest. Don't stay alone.",
    steps:[
      "High in the mountains, or came up in the last few days? Fluid may be filling the lungs. Call, then go down at least 3,300 feet (1,000 m) now. Be carried, get a ride, or go very slowly. Use oxygen if there is any.",
      "If you have asthma and have your own inhaler, use it now, the way it was prescribed.",
      "If there is also itching, hives, or swelling of the face or throat, and you have an epinephrine pen, use it now.",
      "If the person stops responding and isn't breathing normally, start CPR. Push hard and fast in the center of the chest."
    ],
    strength:"Strong. National first aid guidelines (2024).",
    checked:"2026-12-27",
    source:{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
    moreSources:[{title:"Exercise-Induced Asthma", host:"Cleveland Clinic (2024)", url:"https://my.clevelandclinic.org/health/articles/exercise-induced-asthma"}],
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Hives, a swollen face, or it started after a sting or a food", id:"out_anaphylaxis"},
      {label:"High in the mountains", id:"out_alt_down"}
    ]
  },
  out_effort_warning:{
    severity:'mid', band:'Stop running until a doctor checks you', title:"Tightness or choking that comes with effort and goes with rest",
    symptoms:"A tight, squeezed, heavy, or choking feeling, or being much more short of breath than usual. It comes when you work hard. It goes away when you rest. It may happen at about the same point in each run.",
    body:"This can be a warning sign that your heart isn't getting enough blood. It can happen without any chest pain, and to people who are fit. In one published case, a runner of about 50 felt choking and short of breath at around 20 km for months. The cause was a badly narrowed heart artery. It can also be something else, such as asthma, but the heart has to be checked first.",
    action:"Don't run or train at all, not even easy, until a doctor has checked your heart. Call your doctor today and say: \"I get tightness or trouble breathing with effort, and it goes away with rest.\" Call 911 if this is the first time you feel pressure in your chest, or if it happens when you are resting, comes more often than before, lasts more than a few minutes, or comes with a cold sweat, nausea, or feeling faint.",
    steps:[
      "Write down when it happens, how long it lasts, and what makes it stop. Take that to the doctor.",
      "Tell the doctor about high blood pressure, high cholesterol, smoking, or heart disease in your family.",
      "Normal lung tests don't rule out a heart problem. Ask about heart tests too."
    ],
    strength:"Strong that these are heart warning signs. The runner's story is a single case report.",
    checked:"2026-12-27",
    source:{title:"Warning Signs of a Heart Attack", host:"American Heart Association", url:"https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack"},
    moreSources:[
      {title:"Chest Pain After Exercising: Should You Be Concerned?", host:"Cleveland Clinic (2026)", url:"https://health.clevelandclinic.org/chest-pain-after-exercise"},
      {title:"An Unexpected Cause of Marathon Dyspnea: A Diagnostic Challenge in an Amateur Athlete", host:"American Journal of Case Reports (2026)", url:"https://amjcaserep.com/abstract/full/idArt/951838"}
    ]
  },
  out_lung_clot:{
    severity:'high', band:'Get medical help now', title:"Sharp pain when you breathe in, or sudden trouble breathing: get checked now",
    symptoms:"Pain in the chest, side, or upper back that gets worse when you take a deep breath or cough. Or trouble breathing that started suddenly. Your heart may beat fast even when you rest. You may cough up blood or feel faint.",
    body:"This can be a blood clot in the lung (pulmonary embolism). A clot can form in a leg when you sit still for more than about 4 hours, such as on a long drive or flight, and then move to the lung. You can have a lung clot with no leg pain at all. A sore muscle or rib can also hurt when you breathe, but you can't tell the difference on your own.",
    action:"Don't race or train. Go to an emergency department now. Don't drive yourself. Call 911 if you have trouble breathing, feel faint, cough up blood, or your heart is racing while you rest.",
    steps:[
      "Tell them if any of these fit you: a clot before, a long drive or flight in the past few weeks, recent surgery or injury, pregnancy, or birth control or hormones with estrogen.",
      "Say if one leg is swollen, warm, or sore.",
      "Feeling better after a rest or a massage doesn't rule this out."
    ],
    strength:"Strong. CDC guidance on clot warning signs.",
    checked:"2026-12-27",
    source:{title:"About Venous Thromboembolism (Blood Clots)", host:"CDC (2025)", url:"https://www.cdc.gov/blood-clots/about/"},
    learn:[{name:"Understanding your risk for blood clots with travel", host:"CDC (2024)", url:"https://www.cdc.gov/blood-clots/risk-factors/travel.html"}],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_alt_down:{
    severity:'high', band:'Go down now, and call for help', title:"Altitude illness: go down now",
    symptoms:"In the lungs: out of breath while resting or much more easily than before, a cough, a gurgling chest, or pink, frothy spit. In the brain: confused, very sleepy, stumbling as if drunk, or trouble seeing. You may have only one of these.",
    body:"Thin air can make fluid collect in the lungs or make the brain swell. Both can kill, sometimes within a day. It can look like a chest infection, asthma, a migraine, or just being tired. It can start days after you arrive, and it can happen to people who had no trouble at altitude before.",
    action:"Go down now. Don't wait for morning, and don't go any higher. Call 911 or the local rescue number. Go down at least 3,300 feet (1,000 m), and keep going down if the signs aren't gone. If there is oxygen, use it.",
    unordered:true,
    steps:[
      "Has diabetes, or takes insulin? If they are awake and can swallow, give sugar now. Then go down.",
      "Use as little effort as you can on the way down. Get a ride or be carried if possible. Working hard makes fluid in the lungs worse.",
      "Don't leave the person alone. If you are alone, call for help and say where you are. If you can still walk in a straight line, start down now. Take a lift or a ride if there is one.",
      "Can't go down? Keep the person resting and warm, give oxygen if you have it, and keep calling for rescue.",
      "One side of the face droops, or one arm or leg is weak? Call 911 first, say \"possible stroke\" and the time it started, and go down only if an ambulance can't reach you soon.",
      "Also cold from the weather, and confused? Wrap them up and keep them flat. Go down only if they can be carried.",
      "Altitude tablets don't replace going down.",
      "Get checked by a doctor today, even if you feel better lower down."
    ],
    strength:"Strong. CDC and Wilderness Medical Society guidelines agree. Trouble seeing as a first sign comes from a single case report.",
    checked:"2026-12-27",
    source:{title:"High-Altitude Travel and Altitude Illness", host:"CDC Yellow Book (2025)", url:"https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html"},
    moreSources:[
      {title:"Acute Altitude Illness: Updated Prevention and Treatment Guidelines from the Wilderness Medical Society", host:"American Family Physician (2020)", url:"https://www.aafp.org/afp/2020/0415/p505.html"},
      {title:"Atypical High-Altitude Cerebral Edema Presentation at an Altitude of Less Than 3000 Meters Elevation: A Case Report", host:"Open Access Emergency Medicine (2022)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8976477/"}
    ],
    go:[
      {label:"Face droops, or an arm or leg is weak", id:"out_stroke"},
      {label:"Cold from the weather", id:"out_hypothermia"},
      {label:"Hot day, and confused", id:"out_heat_stroke"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_alt_mild:{
    severity:'mid', band:"Stop going up", title:"Headache or feeling sick at altitude: don't go higher",
    symptoms:"A headache, often with feeling sick, dizzy, very tired, or not hungry. It usually starts 2 to 12 hours after you go up, often during the first night. You are thinking clearly, walking straight, and breathing normally at rest.",
    body:"This is likely mild altitude sickness (acute mountain sickness). It usually gets better in 12 to 48 hours if you stay at the same height. If you keep going up, it can turn into something that kills.",
    action:"Don't go any higher until you feel completely well. Rest where you are. Go down if you feel worse, or if you aren't better after a day. Going down 1,000 feet (300 m) or more usually helps fast.",
    steps:[
      "Drank a lot today? Low blood sodium can feel the same. Stop drinking, and read the page about it.",
      "Any trouble seeing, even for a minute: go down now, and get checked today.",
      "Tell someone how you feel, and have them check on you, also at night.",
      "Every few hours, walk in a straight line. If you stumble, get confused, cough, or are out of breath while resting, go down now and get help.",
      "Never sleep higher than you are now while you have any of these signs.",
      "If it started more than 3 days after you arrived, and you haven't gone higher since, it may be something else. Still don't go higher, and see a doctor today."
    ],
    prevention:"Go up slowly, and give your body a few days before a hard effort up high.",
    strength:"Strong. CDC and Wilderness Medical Society guidelines agree. \"After a day\" and the walking check are practical rules.",
    checked:"2026-12-27",
    source:{title:"High-Altitude Travel and Altitude Illness", host:"CDC Yellow Book (2025)", url:"https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html"},
    moreSources:[{title:"Acute Altitude Illness: Updated Prevention and Treatment Guidelines from the Wilderness Medical Society", host:"American Family Physician (2020)", url:"https://www.aafp.org/afp/2020/0415/p505.html"}],
    go:[
      {label:"Out of breath at rest, stumbling, or confused", id:"out_alt_down"},
      {label:"I drank a lot, or I'm puffy", id:"out_hyponatremia"}
    ]
  },
  out_asthma:{
    severity:'mid', band:'Stop and let it settle', title:"Coughing or whistling breaths with running",
    symptoms:"Coughing, a whistling sound when you breathe, a tight chest, or trouble pushing air out. It starts a few minutes into a run, or soon after you stop.",
    body:"This may be asthma that is set off by exercise. The airways get narrow for a while. It usually starts to get better after about 30 minutes of rest. It can come back up to 12 hours later.",
    action:"Stop and rest, sitting up. If you have your own inhaler, use it the way it was prescribed. Call 911 if you can't say a full sentence, your lips look blue or gray, or your inhaler doesn't help.",
    steps:[
      "High in the mountains, above about 8,000 feet (2,500 m)? This may not be asthma. Use the page called \"Altitude illness: go down now\".",
      "Don't run again today. It can come back for up to 12 hours.",
      "If this is new for you, don't run again until a doctor has seen you. A tight chest can come from the heart. If no doctor has told you that you have asthma, call 911 for a tight chest.",
      "If there is itching, hives, or swelling too, use the page for allergic reactions."
    ],
    strength:"Good. A hospital's patient guide, and national first aid guidelines for using an inhaler.",
    checked:"2026-12-27",
    source:{title:"Exercise-Induced Asthma", host:"Cleveland Clinic (2024)", url:"https://my.clevelandclinic.org/health/articles/exercise-induced-asthma"},
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}],
    go:[
      {label:"High in the mountains", id:"out_alt_down"},
      {label:"I can't speak a full sentence, or my lips look blue", id:"out_breath_emergency"}
    ]
  },
  out_anaphylaxis:{
    severity:'high', band:'Get emergency help now', title:"Serious allergic reaction: use an epinephrine pen and call 911",
    symptoms:"Trouble breathing, a tight throat, a swollen face, lips, or tongue, belly cramps, throwing up, dizziness, or passing out. It comes with itching or hives, or it starts soon after a sting, a food, or a medicine. You may have no rash at all.",
    body:"The medical name is anaphylaxis. It can get worse within minutes. A sting, a food, or a medicine can set it off. Exercise can set it off too, sometimes only when you run within a few hours after eating a certain food, such as wheat or shellfish.",
    action:"Stop moving. If you have an epinephrine pen (such as an EpiPen), use it now. Then call 911, even if you start to feel better, because it can come back hours later.",
    steps:[
      "Lie on your back with your legs raised. If breathing is hard, sit up instead. If you are throwing up, lie on your side. Don't stand up or walk, even if you feel better, until the crew says so.",
      "Not sure if you should use the pen? Use it. An old pen is better than none.",
      "Could it be a snake or a scorpion? Tell 911, and read that page too.",
      "Look at the time when you use the pen, and tell the ambulance crew.",
      "If help is still on the way after 5 minutes, you aren't better, and you have a second pen, use it.",
      "If the person stops responding and isn't breathing normally, start CPR.",
      "Later: don't run again until an allergy doctor has seen you. After that, carry your pen on every run, and run with someone who knows how to use it."
    ],
    strength:"Strong. National first aid guidelines (2024) and the American Red Cross. Not standing up comes from Australian allergy doctors. That a rash can be missing comes from the World Allergy Organization's 2019 criteria, as reported in a 2021 review.",
    checked:"2026-12-27",
    source:{title:"Anaphylaxis Awareness and Response: What to Know and How to Help", host:"American Red Cross (2026)", url:"https://www.redcross.org/take-a-class/resources/articles/anaphylaxis-awareness-and-response"},
    moreSources:[{title:"How to position a person having anaphylaxis", host:"Australasian Society of Clinical Immunology and Allergy (2026)", url:"https://www.allergy.org.au/hp/anaphylaxis/positioning"},{title:"Overview of Allergy and Anaphylaxis", host:"Emergency Medicine Clinics of North America (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8604419"},{title:"Anaphylaxis", host:"American College of Allergy, Asthma, and Immunology (2025)", url:"https://acaai.org/allergies/symptoms/anaphylaxis/"},{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},{title:"What Is Exercise-Induced Anaphylaxis?", host:"Cleveland Clinic (2022)", url:"https://health.clevelandclinic.org/exercise-induced-anaphylaxis"}],
    go:[
      {label:"It could be a snake", id:"out_snake_bite"},
      {label:"It could be a scorpion or a spider", id:"out_scorpion_spider"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_hives:{
    severity:'mid', band:'Stop and watch closely', title:"Itching or hives while running, and nothing else",
    symptoms:"Itchy skin, or raised red or pale bumps, during or after a run. Breathing is normal. Nothing is swollen. Your stomach feels normal.",
    body:"This can be a mild allergic reaction. In some people it's the first sign of a serious one, and running can make it worse.",
    action:"Stop running now, and don't push through it. Stay with someone. Watch for trouble breathing, swelling, belly cramps, throwing up, or dizziness. If any of those start, use an epinephrine pen if you have one, and call 911.",
    steps:[
      "Write down what you ate in the last 4 hours, any medicine you took, and any sting.",
      "See an allergy doctor before you run again. Tell them it happened with exercise.",
      "Until then, don't run alone."
    ],
    strength:"Good. Based on an allergy doctor's guidance from one hospital.",
    checked:"2026-12-27",
    source:{title:"What Is Exercise-Induced Anaphylaxis?", host:"Cleveland Clinic (2022)", url:"https://health.clevelandclinic.org/exercise-induced-anaphylaxis"},
    go:[
      {label:"Trouble breathing, a swollen face, belly cramps, or dizzy", id:"out_anaphylaxis"}
    ]
  },
  out_head_danger:{
    severity:'high', band:'Get emergency help now', title:"Hit to the head with a danger sign: call 911 and keep them still",
    symptoms:"Passed out, even for a moment. Very sleepy, or can't be woken up. Confused, or acting differently. Blood or clear fluid from the ear or nose. A headache that keeps getting worse. Throwing up more than once. Slurred speech, weakness, numbness, or a seizure. One pupil (the black part of the eye) bigger than the other. Neck pain.",
    body:"The brain may be bleeding or swelling, or the skull or neck may be broken. The person may say they are fine. Believe the signs, not what they say.",
    action:"Call 911 or your local emergency number now. Keep the person still, in the position you found them. Don't let them walk out, and don't carry them, unless the place itself is dangerous. Stay with them.",
    unordered:true,
    steps:[
      "Face in water, or in the way of danger such as falling rock: move them just far enough to be safe.",
      "Ask them not to move their head or neck. They can answer you out loud.",
      "Throwing up or choking: roll them onto their side, with the head, neck, and back kept in one line.",
      "Keep them warm. Put layers over them.",
      "Don't give painkillers. They can hide a sign that things are getting worse.",
      "Keep watching their breathing. If they stop responding and aren't breathing normally, start CPR.",
      "No phone signal: one person stays, and another goes for help with the location written down."
    ],
    strength:"Strong. The signs come from the CDC, the NHS, and the Red Cross. Their lists overlap but are not the same. Rolling a person who is throwing up is standard first aid.",
    checked:"2026-12-27",
    source:{title:"Symptoms of Mild TBI and Concussion", host:"CDC (2025)", url:"https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/"},
    moreSources:[{title:"Head injury and concussion", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/head-injury-and-concussion/"},{title:"Head, Neck, and Spinal Injury", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/learn-first-aid/head-neck-spinal-injury"}],
    go:[
      {label:"Bleeding a lot", id:"out_bleeding"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_concussion:{
    severity:'mid', band:'Stop for today', title:"Hit to the head, no danger signs: stop, and have someone stay with you",
    symptoms:"A headache, feeling foggy or slow, dizziness, or light and noise bothering you. You were awake the whole time. You may feel a little slow, but you can say your name, where you are, and what day it is.",
    body:"This may be a concussion, which is a mild brain injury. Some signs start right away. Others start hours or days later, so you can feel fine at first.",
    action:"Stop your run or race. Have an adult stay with you for at least the first 24 hours. Call 911 if you get confused, throw up more than once, have a headache that keeps getting worse, get very sleepy, or have weakness, slurred speech, a seizure, neck pain, one pupil bigger than the other, or blood or clear fluid from the ear or nose.",
    steps:[
      "See a doctor today if you take blood thinners, have thrown up, or feel dizzy. Otherwise, go in the next day or two.",
      "Don't drive until you have fully recovered.",
      "Don't drink alcohol until you feel better.",
      "Don't go back to hard running until you feel normal and a doctor agrees."
    ],
    strength:"Strong. National health services in the US and the UK agree.",
    checked:"2026-12-27",
    source:{title:"Head injury and concussion", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/head-injury-and-concussion/"},
    moreSources:[{title:"Symptoms of Mild TBI and Concussion", host:"CDC (2025)", url:"https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/"}],
    go:[
      {label:"A worse headache, throwing up, confused, or sleepy", id:"out_head_danger"}
    ]
  },
  out_gut_bleed:{
    severity:'mid', band:'Get medical care today', title:"Blood in your poop, or throwing up blood",
    symptoms:"Red or dark red blood in your poop, bloody diarrhea, or black, sticky poop.",
    body:"Hard running sends blood away from the gut, and that can hurt the gut lining. Painkillers such as ibuprofen make bleeding more likely. A tiny amount of hidden blood is common after long races. Blood that you can see is different. It needs a doctor, because it can also come from an illness that has nothing to do with running.",
    action:"Stop running. Get medical care today. You threw up blood, or something like ground coffee: call 911. Call 911 or go to an emergency department now if your poop is black and sticky, there is a lot of blood, it won't stop, you feel faint, or you have strong belly pain.",
    steps:[
      "Don't take ibuprofen, naproxen, or aspirin for pain. If a doctor prescribed one of them, call that doctor today.",
      "Take note of how much blood you saw, what color it was, and when it started.",
      "Don't run hard again until a doctor has found the cause."
    ],
    strength:"Good. One review of athletes (2023), built mostly on small studies, and NHS advice on when to get help.",
    checked:"2026-12-27",
    source:{title:"Gastrointestinal bleeding in athletes", host:"Annals of Gastroenterology (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10152804/"},
    moreSources:[{title:"Bleeding from the bottom (rectal bleeding)", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/bleeding-from-the-bottom-rectal-bleeding/"}],
    go:[
      {label:"Confused, on a hot day or after hard effort", id:"out_heat_stroke"}
    ]
  },
  out_hip_bone:{
    severity:'mid', band:'Stop running today', title:"Pain in the groin or front of the hip: possible stress fracture",
    symptoms:"Pain deep in the groin, the front of the hip, or the front of the upper thigh. It gets worse when you run or put weight on that leg, and it eases when you rest. Hopping on that leg may hurt.",
    body:"This can be a small crack in the top of the thigh bone (the femoral neck). It's often mistaken for a pulled muscle. If you keep running on it, the bone can break all the way through, and that can need surgery and cause lasting damage.",
    action:"Stop running now. Don't test it with another run or a hop. Keep weight off the leg, and see a doctor in the next day or two. Ask: \"Could this be a stress fracture of the hip?\" If you can't put your full weight on the leg, take no more steps on it. Get help to leave the course, and go to an emergency department today.",
    steps:[
      "Ask about an MRI scan. An early X-ray misses most of these cracks.",
      "Use crutches, or keep weight off the leg, until you know.",
      "Tell the doctor about any recent jump in training, missed periods, or not eating enough for your training.",
      "If someone says it's a muscle strain and it still hurts to walk after a few days, go back and ask for a scan."
    ],
    strength:"Limited. Case reports that also review other studies. They agree with each other.",
    checked:"2026-12-27",
    source:{title:"Young man with sudden severe hip pain secondary to femoral neck stress fracture", host:"BMJ Case Reports (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5093804/"},
    moreSources:[
      {title:"Femoral neck stress fracture in a female athlete: a case report", host:"Journal of Chiropractic Medicine (2012)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3706699/"}
    ]
  },
  out_compartment:{
    severity:'high', band:'Go to an emergency department now', title:"Leg pain that keeps getting worse after you stop",
    symptoms:"The pain is much worse than normal soreness, and it keeps growing for hours. The lower leg feels tight, full, or hard. It hurts a lot when someone moves your foot or toes. The foot may tingle, burn, or feel numb. Painkillers don't help.",
    body:"Pressure may be building up inside the muscle and cutting off its blood. The medical name is acute compartment syndrome. Muscles and nerves can be damaged for good if the pressure isn't relieved quickly. The only treatment is surgery.",
    action:"Go to an emergency department now, or call 911. Say: \"The pain is getting worse, and my leg feels tight.\" Don't wait until morning.",
    steps:[
      "Numbness is a late sign. Don't wait for it.",
      "Keep the leg level with your heart. Don't raise it, ice it, or wrap it.",
      "Take off anything tight: compression sleeves, tape, socks, and shoes.",
      "Don't use strong painkillers to get through the night. They can hide the warning.",
      "If your pee is dark, tell them. Muscle breakdown can happen at the same time.",
      "Different problem: pain that comes at the same point in each run and goes away when you stop. That isn't an emergency, but see a doctor about it."
    ],
    strength:"Strong. The American Academy of Orthopaedic Surgeons calls it a medical emergency. Keeping the leg level and free of ice is common medical advice that isn't on that page.",
    checked:"2026-12-27",
    source:{title:"Compartment Syndrome", host:"American Academy of Orthopaedic Surgeons, OrthoInfo", url:"https://www.orthoinfo.org/bodypart/kneelower-leg/compartment-syndrome"},
    moreSources:[{title:"Compartment Syndrome with Rhabdomyolysis in a Marathon Runner", host:"Clinical Practice and Cases in Emergency Medicine (2018)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6075483/"}],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_leg_clot:{
    severity:'mid', band:'See a doctor today', title:"One leg swollen, warm, or sore: possible blood clot",
    symptoms:"One calf or leg is swollen, warm, or sore to touch. The skin may look red or darker. The other leg feels normal. You can't think of a pulled muscle that explains it.",
    body:"This can be a blood clot in a deep vein. It can happen to fit people, often after sitting still for a long time, such as the drive or flight home from a race. It can also happen after an injury. The clot can break off and move to the lung, and that can kill.",
    action:"See a doctor today, or go to urgent care. Don't run on it, and don't massage it. Call 911 if you have trouble breathing, chest pain that gets worse when you breathe in, or a racing heart, or if you cough up blood or feel faint.",
    steps:[
      "Tell them about any long drive or flight, a clot before, recent surgery or injury, pregnancy, or birth control or hormones with estrogen.",
      "Ask: \"Do I need an ultrasound of my leg?\""
    ],
    strength:"Strong for the warning signs (CDC). \"Don't massage it\" is common medical advice that isn't on the CDC page.",
    checked:"2026-12-27",
    source:{title:"About Venous Thromboembolism (Blood Clots)", host:"CDC (2025)", url:"https://www.cdc.gov/blood-clots/about/"},
    learn:[{name:"Understanding your risk for blood clots with travel", host:"CDC (2024)", url:"https://www.cdc.gov/blood-clots/risk-factors/travel.html"}],
    go:[
      {label:"Trouble breathing, or pain when I breathe in", id:"out_lung_clot"}
    ]
  },
  out_faint_effort:{
    severity:'high', band:'Stop and get medical help now', title:"Passed out, or almost, while still moving. Get checked even if you feel fine now",
    symptoms:"You passed out, or came very close to it, during hard effort. Not after you stopped. You are awake now.",
    body:"Passing out after you stop is often harmless. Passing out while you are still moving is different. It can be the only warning of a heart problem. Sickle cell trait, which many people carry without knowing, can also make you slump to the ground, weak but still able to talk. That is an emergency too.",
    action:"Stop for the day. Get medical help now: the aid station, the race medical team, or 911. Don't run again until a doctor has checked your heart, even if you feel completely fine.",
    unordered:true,
    steps:[
      "A sudden sharp pain in the foot or leg before it? Read the page on snake bites.",
      "Confused, drowsy, or acting strangely? That can be heat stroke. Call 911, and cool the whole body with cold water now.",
      "Sit or lie down. Don't stay alone.",
      "Ask anyone who saw it what they saw. Write it down for the doctor.",
      "Tell the doctor about anyone in your family who died suddenly or young.",
      "Ask about a heart tracing (ECG), an ultrasound of the heart, and a sickle cell trait blood test.",
      "If the person passes out again and isn't breathing normally, start CPR and send for an AED."
    ],
    strength:"Strong agreement among heart doctors that passing out during effort always needs heart tests.",
    checked:"2026-12-27",
    source:{title:"The Syncopal Athlete", host:"American College of Cardiology (2016)", url:"https://www.acc.org/latest-in-cardiology/articles/2016/04/29/19/06/the-syncopal-athlete"},
    moreSources:[
      {title:"What to Watch for in the Medical Tents: Non-Cardiac Emergencies and Challenges Faced in Race Medicine", host:"American College of Cardiology (2021)", url:"https://www.acc.org/latest-in-cardiology/articles/2021/10/05/16/42/what-to-watch-for-in-the-medical-tents"},
      {title:"Exertional Sickling", host:"Korey Stringer Institute", url:"https://koreystringer.institute.uconn.edu/exertional-sickling/"}
    ],
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}],
    go:[
      {label:"Confused, drowsy, or acting strangely", id:"out_emergency"},
      {label:"A sharp pain in the foot or leg came first", id:"out_snake_bite"}
    ]
  },
  out_ankle_sprain:{
    severity:'mid', band:'Stop, and test it carefully', title:"Rolled or twisted ankle that you can still stand on",
    symptoms:"Pain, swelling, or a bruise, usually on the outside of the ankle. It started when your foot rolled. You can still take more than a few steps on it.",
    body:"This is probably a sprain. That means that the bands that hold the joint together are stretched or torn. A small break can feel the same, so watch the signs below.",
    action:"Stop running. If you can walk without the pain growing, walk slowly to the nearest aid station or road. If the pain grows, stop, sit down, and call for help. Keep your shoe on for support until you are there. Then rest it, cool it, and raise it.",
    steps:[
      "First 2 to 3 days: rest it. Put ice in a cloth on it for up to 20 minutes, every 2 to 3 hours. Wrap it during the day. Raise it on a pillow.",
      "First 2 days: no hot baths, no alcohol, and no massage. They can add swelling.",
      "When it hurts less, start moving it gently so that it doesn't get stiff.",
      "Get care today if you can't take more than a few steps, the pain or swelling is bad or growing, it is very stiff, or it hurts when you press on the bone.",
      "Go to an emergency department now if you heard a crack, the ankle changed shape, the foot is numb or tingling, or the skin looks blue or gray, or feels cold.",
      "Most sprains feel better after about 2 weeks. Running may have to wait up to 8 weeks."
    ],
    strength:"Good. NHS advice. Keeping the shoe on while you walk out, and pressing on the bone, are common advice.",
    checked:"2026-12-27",
    source:{title:"Sprains and strains", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sprains-and-strains/"}
  },
  out_cant_use:{
    severity:'high', band:'Get medical help now', title:"Can't use the arm or leg after a fall: possible broken bone",
    symptoms:"You can't put weight on it or use it. It looks bent or out of place. It is swollen, or it hurts too much to touch.",
    body:"The bone may be broken, or a joint may be out of place. Walking on it can make it worse.",
    action:"Stop, and don't put weight on it. Call 911 or send for help if you can't get out safely, if it looks bent or out of place, if bone shows, if it bleeds a lot, or if the fingers or toes are numb or a strange color. Otherwise, keep it still and go to an emergency department today.",
    steps:[
      "Keep it in the position you found it. Don't try to straighten it.",
      "Bleeding a lot: press hard with a clean cloth, and keep pressing. If bone shows, press around it, not on it. Don't push it back in.",
      "If the neck or back may be hurt, don't move. Call 911.",
      "No phone signal: use the page called \"Hurt, ill, or can't go on\".",
      "Stay warm while you wait. Put on every layer. You cool down fast when you stop."
    ],
    strength:"Standard first aid advice from one hospital.",
    checked:"2026-12-27",
    source:{title:"Fractures (broken bones): First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-fractures/basics/art-20056641"},
    go:[
      {label:"The leg is tight, and hurts more and more", id:"out_compartment"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_stroke:{
    severity:'high', band:'Call 911 now', title:"Face, arm, speech, or balance trouble: possible stroke",
    symptoms:"It starts suddenly. One side of the face droops. One arm or leg is weak or numb. Speech is slurred, or the person can't find or understand words. Sudden trouble seeing, sudden loss of balance, or a sudden, very bad headache.",
    body:"Blood may have stopped reaching a part of the brain, or a blood vessel in the brain may be bleeding. The best treatments only work in the first hours, so every minute counts. It can happen to fit people.",
    action:"Call 911 now, even if the signs are already gone. Look at the time, and remember when they started. Tell the ambulance crew that time.",
    unordered:true,
    steps:[
      "Hot day or hard effort, and confused? It can be heat stroke. Call 911, and pour cold water over the whole body now. But cold from rain, snow, or wind: don't cool them. Wrap them up, and use the page called \"Dangerously cold\".",
      "High in the mountains, or came up in the last few days? The brain may be swelling. Call 911, and tell them how high you are. If an ambulance can't reach you soon, start going down, carried if possible.",
      "Ask the person to smile, to raise both arms, and to say a short sentence. If one side droops or drifts down, or the words sound wrong, call.",
      "Don't drive to the hospital, and don't let the person drive. The crew can start treatment on the way.",
      "Stay with them. Help them lie on their side with the head slightly raised. If they stop responding, check their breathing, and start CPR if they aren't breathing normally.",
      "Do they have diabetes, or take insulin? If they are awake and can swallow, give sugar now: juice, regular soda, a gel, or candy. Call 911 all the same. Low blood sugar can look just like a stroke.",
      "Otherwise, don't give food, drink, or aspirin.",
      "No phone signal: use the page called \"Hurt, ill, or can't go on\".",
    ],
    strength:"Strong for the signs and for calling right away (CDC). Not giving food, drink, or aspirin comes from Australia's Stroke Foundation. Sugar for a person with diabetes comes from US first aid guidelines (2024).",
    checked:"2026-12-27",
    source:{title:"Signs and Symptoms of Stroke", host:"CDC (2026)", url:"https://cdc.gov/stroke/signs-symptoms/"},
    moreSources:[{title:"Stroke: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-stroke/basics/ART-20056602"},{title:"What to do while you wait for an ambulance", host:"Stroke Foundation, Australia", url:"https://strokefoundation.org.au/About-Stroke/Learn/signs-of-stroke/What-to-do-while-you-wait-for-an-ambulance"},{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}],
    go:[
      {label:"Hot day or hard effort, and confused", id:"out_heat_stroke"},
      {label:"High in the mountains", id:"out_alt_down"},
      {label:"Cold from rain, snow, or wind", id:"out_hypothermia"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_lightning:{
    severity:'high', band:'Move now', title:"Thunder or lightning near you: get off high and open ground now",
    symptoms:"You hear thunder, see lightning, or see a dark storm building.",
    body:"If you can hear thunder, you are close enough to be hit. Lightning can strike more than 10 miles (16 km) from a storm. The start and the end of a storm are the most dangerous times.",
    action:"Go down now. Leave peaks, ridges, and open slopes right away, even if it means missing a cutoff. The safest places are a building, or a car with a hard roof and the windows closed.",
    steps:[
      "Hair standing up, or a buzzing sound: a strike can come any second. Move down at once.",
      "No building or car: get below the trees' upper edge, into low trees of about the same height, or into a low, dry spot.",
      "Stay away from lone trees, tall things, cliffs, caves, rock overhangs, water, fences, and power lines.",
      "Put down trekking poles and other metal things.",
      "In a group, spread out, so that one strike can't hit all of you.",
      "Can't get any lower? Crouch or sit on your pack, so that little of you touches the ground. Never lie flat. This is a last choice. It doesn't make you safe.",
      "Wait at least 30 minutes after the last thunder before you go back up.",
      "Someone is hit: they are safe to touch. Read the page called \"Someone was hit by lightning\"."
    ],
    prevention:"Check the forecast, and plan to be off high ground before afternoon storms.",
    strength:"Strong for going down and waiting 30 minutes (CDC and the National Park Service). The crouch is weaker advice: the Park Service lists it, and the CDC page doesn't. The line about hair and buzzing is common advice.",
    checked:"2026-12-27",
    source:{title:"Safety Guidelines: Lightning", host:"CDC (2026)", url:"https://www.cdc.gov/lightning/safety/"},
    moreSources:[{title:"Lightning Safety", host:"Rocky Mountain National Park, National Park Service", url:"https://www.nps.gov/romo/planyourvisit/lightning-safety.htm"}],
    go:[
      {label:"Someone was hit", id:"out_lightning_strike"}
    ]
  },
  out_lightning_strike:{
    severity:'high', band:'Get emergency help now', title:"Someone was hit by lightning: safe to touch, call 911, check breathing",
    symptoms:"The person fell, or doesn't respond, or is confused, burned, or can't hear well. There was lightning close by.",
    body:"A person who was hit doesn't hold any electricity. You can touch them right away. Lightning can stop the heart and the breathing. People often recover if someone starts CPR at once.",
    action:"Check their breathing. If they aren't breathing normally, start CPR now, with rescue breaths if you know how. Have someone call 911, or put your phone on speaker and call. A cell phone is safe to use in a storm.",
    steps:[
      "More than one person hit: go first to the ones who don't move or don't breathe. The ones who talk or moan can wait a little.",
      "You are still in danger. If the storm is still over you, CPR comes first. Move the others to lower ground if you can. Someone who may have a neck or back injury: move them only if you must, with the head and back in one line.",
      "Don't stop CPR until help takes over.",
      "Breathing again, or still breathing: keep watching. The airway can swell and close, above all with burns on the face, mouth, or neck.",
      "Keep them warm, and keep their head and neck still if they fell.",
      "Everyone who was hit needs a hospital, even if they feel fine.",
      "No phone signal: use the page called \"Hurt, ill, or can't go on\"."
    ],
    strength:"Strong for touching, calling, and CPR (CDC). Going first to those who seem dead is what emergency doctors teach for lightning. The swelling comes from one case report. Sending everyone to a hospital is our own cautious rule.",
    checked:"2026-12-27",
    source:{title:"Safety Guidelines: Lightning", host:"CDC (2026)", url:"https://www.cdc.gov/lightning/safety/"},
    moreSources:[{title:"Lightning Injuries: An Electric Case", host:"American College of Emergency Physicians, Wilderness Medicine Section (2019)", url:"https://acep.org/wilderness/newsroom/newsroom-articles/oct2019/lightning-injuries-an-electric-case"},
      {title:"Emergency Cricothyrotomy in a Harsh Environment: A Case Report of Complete Airway Obstruction Following a Lightning Strike", host:"A&A Practice (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10977055/"},
      {title:"Lightning Injuries", host:"Merck Manual, Professional Edition", url:"https://www.merckmanuals.com/professional/injuries-poisoning/electrical-and-lightning-injuries/lightning-injuries"}
    ],
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}],
    go:[
      {label:"They fell, or hit the head", id:"out_head_danger"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_snake_bite:{
    severity:'high', band:'Call 911 now', title:"Snake bite, or a sudden sharp pain with puncture marks",
    symptoms:"One or two small holes in the skin, with strong pain, swelling, or bruising. You may not see or hear the snake. Later: tingling in the face, hands, or feet, a metal or rubber taste, feeling sick, trouble seeing or breathing, or feeling faint. With a coral snake, signs can start hours later.",
    body:"Venom can spread before you feel ill. The treatment is antivenom, and only a hospital has it. The earlier you get it, the better.",
    action:"Move away from the snake. Call 911 now. Don't wait to see if it swells. Go to the hospital even if you have no pain or swelling, because it can start hours later. Sit or lie down, stay as calm and still as you can, and take off rings, your watch, and tight clothes near the bite.",
    unordered:true,
    steps:[
      "Keep the bitten part in a comfortable, level position.",
      "Wash the bite with soap and water if you have them, and cover it with something clean and dry.",
      "Draw a line on the skin where the swelling ends, and write the time next to it. Do it again every 15 minutes or so.",
      "Don't cut it, suck it, put ice on it, or tie anything tight around it. Don't drink alcohol. Don't take ibuprofen, naproxen, or aspirin.",
      "Don't try to catch or kill the snake. Take a photo only if you don't have to go closer or look for it.",
      "Tight throat, swollen face, or hives: use an epinephrine pen now, if you have one. Not breathing normally: start CPR.",
      "Don't drive yourself. You can get dizzy or pass out.",
      "Alone with no signal: walk slowly toward people or a road, with rests. Don't run.",
      "Tingling face, trouble breathing, or feeling faint: this can kill quickly. Tell 911 exactly that."
    ],
    prevention:"Look before you step over rocks and logs or put your hands down. Snakes are most active in warm weather, at dawn and dusk.",
    strength:"Strong for what to do and not to do (CDC). Marking every 15 minutes and walking out slowly are common advice, not from that page.",
    checked:"2026-12-27",
    source:{title:"Venomous Snakes at Work", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/outdoor-workers/about/venomous-snakes.html"},
    moreSources:[{title:"Bites and stings", host:"National Capital Poison Center", url:"https://www.poison.org/poison-prevention-by-substances/bites-and-stings"}],
    go:[
      {label:"Tight throat, swollen face, or hives", id:"out_anaphylaxis"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_scorpion_spider:{
    severity:'mid', band:'Call Poison Control now', title:"Scorpion sting or spider bite",
    symptoms:"Scorpion: burning pain, often with little swelling, and tapping the spot hurts a lot. Spider: pain, redness, or a blister, sometimes with cramps, sweating, or feeling sick.",
    body:"Most of these hurt a lot and get better. A few are dangerous. The bark scorpion, which lives in the southwestern US, can kill, above all children. Black widow and brown recluse spiders can make you very ill or damage the skin.",
    action:"Call 911 now if a child was stung by a scorpion, or for trouble breathing or swallowing, stiff or jerking muscles, dizziness, confusion, slurred speech, drooling, or eyes that move around by themselves. Everyone else: call Poison Control now at 1-800-222-1222 (US). It's free, day and night.",
    unordered:true,
    steps:[
      "Wash the spot with soap and water.",
      "Put a cold cloth, or ice wrapped in cloth, on it for 10 to 20 minutes.",
      "Stay calm and stop running. Stay with someone for the next few hours.",
      "Take a photo of the animal if that is safe.",
      "Get medical care today if the pain spreads or is severe, you get cramps, sweating, or a fever, or the skin turns dark, blisters, or opens.",
      "Tight throat, swollen face, or hives: use an epinephrine pen now, if you have one. Not breathing normally: start CPR.",
      "No phone signal: try 911 anyway, then a satellite SOS. Go toward people now. Carry a child. Alone: walk slowly."
    ],
    strength:"Good. CDC, Mayo Clinic, and national first aid guidelines (2024).",
    checked:"2026-12-27",
    source:{title:"Insects and Scorpions at Work", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/outdoor-workers/about/insects-and-scorpions.html"},
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},{title:"Venomous Spiders at Work", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/outdoor-workers/about/venomous-spiders.html"},{title:"Insect bites and stings: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-insect-bites/basics/art-20056593"},{title:"Bites and stings", host:"National Capital Poison Center", url:"https://www.poison.org/poison-prevention-by-substances/bites-and-stings"}],
    go:[
      {label:"Tight throat, swollen face, or hives", id:"out_anaphylaxis"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_sting:{
    severity:'low', band:'Watch closely for an hour', title:"Bee, wasp, or hornet sting: sore and swollen only near the sting",
    symptoms:"Sharp, burning pain, a bump, and swelling around the sting. You breathe normally, and you don't feel faint or sick.",
    body:"This is usually not dangerous. The swelling can grow for a day or two. A serious allergic reaction can start within minutes, and usually starts within an hour, so that is the time to watch.",
    action:"Move away from the insects. Stop and stay with someone for an hour. Call 911, and use an epinephrine pen if you have one, if you get trouble breathing, a tight throat, a swollen face or tongue, hives in other places, dizziness, or throwing up. One of these is enough.",
    unordered:true,
    steps:[
      "Get the stinger out as fast as you can. Scrape it off sideways with a fingernail or a card.",
      "Wash the spot with soap and water.",
      "Put something cold on it for 10 to 20 minutes, and raise the arm or leg.",
      "Take off rings if a hand was stung.",
      "Spreading pain, tingling, jerking muscles, or two small holes: it may not be a bee. Read the pages on snakes and scorpions.",
      "Stung more than about 12 times, or stung inside the mouth or throat: get medical care now, even if you feel fine."
    ],
    strength:"Good. CDC and Mayo Clinic advice. Watching for an hour, taking off rings, and the line about the mouth are common advice.",
    checked:"2026-12-27",
    source:{title:"Bee sting", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/diseases-conditions/bee-stings/symptoms-causes/syc-20353869"},
    moreSources:[{title:"Insect bites and stings: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-insect-bites/basics/art-20056593"},{title:"Insects and Scorpions at Work", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/outdoor-workers/about/insects-and-scorpions.html"}],
    go:[
      {label:"Trouble breathing, a swollen face, hives, or dizzy", id:"out_anaphylaxis"},
      {label:"Two small holes, or strong swelling", id:"out_snake_bite"},
      {label:"Tingling, jerking muscles, or spreading pain", id:"out_scorpion_spider"}
    ]
  },
  out_animal_bite:{
    severity:'mid', band:'Get medical care today', title:"Bitten or scratched by an animal, or a bat touched you",
    symptoms:"Any bite or scratch that breaks the skin, from a dog, a bat, or a wild animal. A bat bite can be too small to see.",
    body:"The two risks are infection and rabies. Rabies almost always kills once a person feels ill, but shots given soon after the bite prevent it.",
    action:"Bleeding a lot: press hard with a clean cloth first. Then wash the wound with soap and water for 15 minutes. Get medical care today, even if the wound is small. Call 911 if it bleeds a lot, or if the bite is deep on the face, neck, or hand.",
    steps:[
      "Write down which animal it was, where it was, and if it acted strangely.",
      "A pet: ask the owner for proof of its rabies shots. Still get care today.",
      "Don't try to catch a wild animal. Call animal control.",
      "You woke up with a bat near you, or a bat touched you: call a doctor or the health department today, even with no mark. Don't touch the bat or let it out. Shut the door and call animal control, so that it can be tested."
    ],
    strength:"Strong for washing and for getting care right away (CDC). The advice about waking up with a bat comes from national vaccine experts (2008).",
    checked:"2026-12-27",
    source:{title:"Rabies Prevention and Control", host:"CDC (2025)", url:"https://www.cdc.gov/rabies/prevention/index.html"},
    moreSources:[{title:"Preventing Rabies from Bats", host:"CDC", url:"https://www.cdc.gov/rabies/prevention/bats.html"},{title:"Human Rabies Prevention, United States, 2008", host:"CDC, Advisory Committee on Immunization Practices", url:"https://www.cdc.gov/mmwr/preview/mmwrhtml/rr5703a1.htm"}]
  },
  out_tick:{
    severity:'low', band:"Take it out as soon as you can", title:"A tick: pull it out now, then watch for a rash or a fever",
    body:"Some ticks carry germs that make you ill days or weeks later. The sooner the tick is out, the lower the risk.",
    action:"Take fine tweezers. Grab the tick as close to your skin as you can. Pull straight up, slowly and evenly. Don't twist. No tweezers: use your fingers, and don't wait.",
    unordered:true,
    steps:[
      "Fever, a bad headache, or a rash in the weeks after a tick bite: see a doctor the same day, and say \"I had a tick bite\". Don't wait for a test. Some of these illnesses can kill if they are treated late.",
      "Where Lyme disease is common: call a doctor within 3 days, above all if the tick was swollen with blood. A medicine may prevent it.",
      "Small mouth parts stay in the skin: leave them, if they don't come out easily.",
      "Clean the bite and your hands with soap and water, or with alcohol.",
      "Don't use petroleum jelly, nail polish, or heat. Don't crush the tick with your fingers.",
      "Write down the date and the place. A photo of the tick helps.",
      "Check the rest of your body too: behind the knees, groin, belly button, armpits, behind the ears, and hair."
    ],
    go:[
      {label:"Trouble breathing, hives, or a swollen face", id:"out_anaphylaxis"}
    ],
    prevention:"Walk in the middle of the trail. Use an insect repellent that is registered with the EPA. Shower within 2 hours, and check your skin.",
    strength:"Strong. CDC and national first aid guidelines.",
    checked:"2026-12-27",
    source:{title:"What to Do After a Tick Bite", host:"CDC", url:"https://cdc.gov/ticks/after-a-tick-bite"},
    moreSources:[
      {title:"Signs and Symptoms of Untreated Lyme Disease", host:"CDC (2026)", url:"https://www.cdc.gov/lyme/signs-symptoms/index.html"},
      {title:"About Rocky Mountain Spotted Fever", host:"CDC (2026)", url:"https://www.cdc.gov/rocky-mountain-spotted-fever/about/index.html"},
      {title:"Preventing Tick Bites", host:"CDC", url:"https://www.cdc.gov/ticks/prevention/index.html"},
      {title:"Lyme disease prophylaxis after tick bite", host:"CDC", url:"https://www.cdc.gov/lyme/media/pdfs/Lyme-Disease-Prophylaxis-After-Tick-Bite-Poster.pdf"}
    ],
    learn:[
      {name:"How to remove a tick, in 1 minute", host:"CDC video (2023)", url:"https://www.youtube.com/watch?v=S4Ny5YJh6Ws"}
    ]
  },
  out_sunburn:{
    severity:'low', band:"Cover up and cool down", title:"Sunburn: get out of the sun, and cool your skin",
    body:"The sun has burned your skin. It gets worse for a day or so before it gets better. A bad burn makes it harder for your body to stay cool, so heat illness is more likely.",
    action:"Get into the shade, or cover up. Cool the skin with cool water or a wet cloth. Drink when you are thirsty.",
    steps:[
      {when:"Call 911:", do:"confused, passed out, or a seizure."},
      {when:"Get medical care today:", do:"blisters over a large area, swelling, chills, a fever, vomiting, a bad headache, dizziness, or you can't pee."},
      {when:"Care:", do:"use a plain lotion. No ice, no petroleum jelly, and don't pop blisters. Wear loose clothes over it."},
      {when:"Go on only if:", do:"the skin is only red, you feel well, and you can keep it covered."}
    ],
    go:[
      {label:"Confused, in the heat", id:"out_heat_stroke"},
      {label:"I feel hot, weak, or sick", id:"out_heat_exhaustion"},
      {label:"My eyes hurt from the sun", id:"out_eye_sore"}
    ],
    prevention:"Wear a hat, long sleeves, and sunscreen. Put it on again every 2 hours, and more often when you sweat.",
    strength:"Good. NHS and Cleveland Clinic. When to go on is our own rule. Every 2 hours is standard advice, not from these pages.",
    checked:"2026-12-27",
    source:{title:"Sunburn", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/sunburn/"},
    moreSources:[
      {title:"Burned and Blistering? When To See a Doctor for a Sunburn", host:"Cleveland Clinic (2023)", url:"https://health.clevelandclinic.org/when-to-get-care-for-a-sunburn"}
    ]
  },
  out_hypothermia:{
    severity:'high', band:'Get emergency help now', title:"Dangerously cold: call for help, keep them flat, and wrap them up",
    symptoms:"Confused, very sleepy, stumbling, slurring words, or not able to walk. Shivering has slowed down or stopped, but the person is still cold.",
    body:"The body has become so cold that the brain and heart don't work normally. The medical name is hypothermia. When shivering stops in someone who is still cold, it's a bad sign. It doesn't mean they are warming up. Rough handling, or getting up to walk, can harm the heart.",
    action:"Call 911 or your local emergency number now, or send someone for help. Lay the person down flat, out of the wind. Move them gently. Don't let them stand or walk. Put clothing, packs, or a pad under them. Wrap the whole body, with the head and neck covered.",
    unordered:true,
    steps:[
      "Warm or mild day, hard effort, and the chest or belly doesn't feel cold? It is more likely heat stroke, even with cool, sweaty skin. Don't wrap them. Cool the whole body.",
      "Alone? Call 911 now and give your location. Get out of the wind, put on everything you have, cover your head, and stay lying or sitting on your pack.",
      "Put something under them first, so they aren't lying on cold ground.",
      "Wrap dry layers around them, then a waterproof or foil layer on the outside to block wind and water. Cover the head and neck.",
      "Still outside in the cold: leave wet clothes on, and wrap over them. Inside a warm place: take wet clothes off gently.",
      "Put large heat packs or warm water bottles on the chest, back, and armpits. Keep cloth between the heat and the skin. Check the skin often for burns.",
      "Not responding but breathing, or throwing up: roll them gently onto their side, still lying level.",
      "Don't give food or drink to someone who is confused or very sleepy.",
      "Don't rub their arms or legs. Don't put them in a hot shower or bath.",
      "If they don't respond, check their breathing for a full minute, because it can be very slow. If they aren't breathing normally, start CPR, even if they look dead. Keep going until help arrives."
    ],
    strength:"Strong agreement among experts. Much of it rests on small studies and rescue experience, because trials would not be safe.",
    checked:"2026-12-27",
    source:{title:"Accidental Hypothermia: Guidelines from the Wilderness Medical Society", host:"American Family Physician (2020)", url:"https://www.aafp.org/pubs/afp/issues/2020/1101/p571.html"},
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}],
    learn:[
      {name:"Preventing hypothermia, and what to do", host:"CDC (2026)", url:"https://www.cdc.gov/winter-weather/prevention/index.html"}
    ],
    go:[
      {label:"Skin is white, hard, or numb", id:"out_frostbite"},
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Warm or mild day, hard effort, and the chest doesn't feel cold", id:"out_heat_stroke"}
    ]
  },
  out_hypoglycemia:{
    severity:'mid', title:"Likely low blood sugar",
    symptoms:"Shaky, weak, light-headed, or in a bad mood. You haven't eaten in a while.",
    body:"Your body may be short of sugar to burn. Eating usually fixes it quickly. Other problems can feel the same at first, so check that it really gets better.",
    action:"Stop. Eat or drink 15 to 20 grams of sugar now: a gel, half a cup of juice or regular soda, or candy. The label shows the grams. If you aren't better in 10 to 15 minutes, have the same amount again and get medical help.",
    steps:[
      "Once you feel better, eat something more filling before you go on.",
      "If you have diabetes, check your blood sugar and follow your own plan.",
      "Confused: call 911. Give sugar only if they have diabetes or take insulin, are awake, and can swallow. Very sleepy, having a seizure, or not able to swallow: put nothing in the mouth."
    ],
    strength:"Strong for people with diabetes. For runners without diabetes it is borrowed from that advice. We found no studies of them (Dec 27, 2026).",
    checked:"2026-12-27",
    source:{title:"Treatment of Low Blood Sugar (Hypoglycemia)", host:"CDC (2024)", url:"https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"},
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}],
    go:[
      {label:"Confused, very sleepy, or can't swallow", id:"out_emergency"}
    ]
  },
  out_uncertain:{
    severity:'mid', title:"Not a clear match. Treat this carefully.",
    body:"You feel unwell, and the answers don't point to one cause. Harmless and serious problems can feel the same in the first few minutes. A person should look at you, not only an app.",
    action:"Stop. Don't push through it. If you are high in the mountains, don't go higher, and go down if you feel worse. Go to an aid station or medical tent if there is one, or have someone stay with you. Check again in 15 minutes. If you aren't clearly better, get medical care today. Call 911 for confusion, passing out, chest pressure, trouble breathing, or throwing up again and again.",
    unordered:true,
    steps:[
      "It started after a sting, a food, or a medicine? It can be an allergic reaction, even with no itching. Use the page called \"Serious allergic reaction\"."
    ],
    strength:"Practical advice, based on heart doctors' guidance for race medical tents. The 15 minutes is our own limit.",
    checked:"2026-12-27",
    source:{title:"What to Watch for in the Medical Tents: Non-Cardiac Emergencies and Challenges Faced in Race Medicine", host:"American College of Cardiology (2021)", url:"https://www.acc.org/latest-in-cardiology/articles/2021/10/05/16/42/what-to-watch-for-in-the-medical-tents"},
    go:[
      {label:"It started after a sting, a food, or a medicine", id:"out_anaphylaxis"},
      {label:"Pressure in the chest, or trouble breathing", id:"out_chest_cardiac"},
      {label:"Confused, or passed out", id:"out_emergency"}
    ]
  },
  out_eac:{
    severity:'low', title:"Likely a harmless faint feeling after stopping",
    symptoms:"You felt faint, dizzy, or wobbly soon after you stopped or finished. You are awake and thinking clearly. You feel better lying down.",
    body:"While you run, your leg muscles push blood back up to your heart. When you stop suddenly, blood stays in your legs for a while, and you feel faint. The medical name is exercise-associated collapse. It's the most common reason runners need help at a finish line.",
    action:"Lie down and raise your legs above your heart. You should feel better within several minutes. Sip a drink once you aren't dizzy and you feel thirsty. Get medical help if you aren't clearly better in 15 minutes. Call 911 for confusion, chest pressure, or trouble breathing.",
    steps:[
      "Get up slowly: sit first, then stand.",
      "Has this happened after hard efforts before? Don't run hard again until a doctor has checked your heart. Ask about a blood test for sickle cell trait too.",
      "Did it start before you stopped running? Then this page is wrong for you. Go back and choose \"Passed out, or almost passed out, while still moving\"."
    ],
    prevention:"Keep walking for a few minutes after you finish. Don't stop dead at the line.",
    strength:"Good for the cause. Raising the legs comes from the 2011 review. The recovery times and the advice about earlier faints are our own cautious rules.",
    checked:"2026-12-27",
    source:{title:"What to Watch for in the Medical Tents: Non-Cardiac Emergencies and Challenges Faced in Race Medicine", host:"American College of Cardiology (2021)", url:"https://www.acc.org/latest-in-cardiology/articles/2021/10/05/16/42/what-to-watch-for-in-the-medical-tents"},
    moreSources:[{title:"Exercise-associated collapse: an evidence-based review and primer for clinicians", host:"British Journal of Sports Medicine (2011), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/21948122/"}]
  },
  out_eamc:{
    severity:'low', title:"Likely a normal muscle cramp",
    symptoms:"One or a few muscles cramp hard, such as a calf, hamstring, or thigh. The rest of you feels normal.",
    body:"This is common in long or hard efforts. It comes mostly from tired muscles and the nerves that control them. A lack of water or salt plays a much smaller part than people think.",
    action:"Stop, and stretch the cramped muscle gently. Hold the stretch until the cramp lets go. That is the fastest and safest fix. Drink only if you feel thirsty.",
    steps:[
      "When it lets go, rest a little and rub the muscle. Then start again slowly.",
      "Don't drink large amounts to stop a cramp. Drinking too much, even sports drinks, can make your blood sodium dangerously low.",
      "Pain that keeps growing after you stop, or a tight leg or numb foot, is not a cramp. Go to an emergency department now.",
      "Get medical help now if you also feel dizzy or sick, throw up, pass out, get confused, or have dark pee."
    ],
    prevention:"Train for the length and speed of your race. If one muscle keeps cramping, ask a doctor or physical therapist about it.",
    strength:"Good. One expert review (2022) gives stretching its top grade. Proof for drinks, salt, and magnesium is weak or mixed.",
    checked:"2026-12-27",
    source:{title:"An Evidence-Based Review of the Pathophysiology, Treatment, and Prevention of Exercise-Associated Muscle Cramps", host:"Journal of Athletic Training (2022)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8775277"}
  },
  blisters:{
    severity:'low', title:"Blisters",
    symptoms:"A sore bubble under the skin. First comes a hot, burning spot.",
    body:"Rubbing and wet skin make the top layer of the skin come loose, and fluid collects under it. The skin on top protects the raw skin below.",
    action:"Stop as soon as you feel a hot spot. Dry the skin, and cover it with tape or a blister patch. If there is a blister, leave it closed if you can, clean it, and cover it.",
    unordered:true,
    steps:[
      "It hurts too much to walk: you can let the fluid out. Wash your hands and the blister. Clean a needle with alcohol. Make small holes at the edge. Leave the skin on top, and cover it.",
      "You have diabetes or poor blood flow in your feet: don't open it yourself. Ask a doctor.",
      "See a doctor today: the skin around it is hot, redness spreads, there is pus, the pain grows, or you have a fever. It keeps coming back: see a doctor when you can."
    ],
    go:[
      {label:"My feet are white, wrinkled, or numb", id:"out_wet_feet"}
    ],
    prevention:"Shoes and socks that fit and are worn in. Dry socks. Thin paper tape on spots that always blister: it cut blisters by 40 percent in one trial in a 155-mile (250 km) race, though an earlier trial found no clear benefit.",
    strength:"Good for keeping it closed, clean, and covered. Experts disagree about opening one: the NHS says don't, and Mayo Clinic says how, if it hurts. Weak for most ways to prevent them.",
    checked:"2026-12-27",
    source:{title:"Blisters: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-blisters/basics/art-20056691"},
    moreSources:[
      {title:"Blisters", host:"NHS (2023)", url:"https://www.nhs.uk/conditions/blisters/"},
      {title:"Paper Tape Prevents Foot Blisters: Pre-TAPED II", host:"Clinical Journal of Sport Medicine (2016), summary read", url:"https://doi.org/10.1097/JSM.0000000000000319"},
      {title:"Paper tape and foot blisters in ultramarathons: Pre-TAPED", host:"Wilderness & Environmental Medicine (2014), summary read", url:"https://doi.org/10.1016/j.wem.2014.06.013"}
    ]
  },
  chafing:{
    severity:'low', title:"Chafing",
    symptoms:"Raw, burning, red skin, mostly on the inner thighs, armpits, nipples, groin, or under a bra strap or a waistband.",
    body:"Skin rubs on skin or cloth. Sweat and salt make it worse, above all in heat and over long hours.",
    action:"Clean the skin with water, and dry it. Put on petroleum jelly or an anti-chafe balm. Change out of damp clothes if you can.",
    unordered:true,
    steps:[
      "Cover raw spots so that nothing rubs on them.",
      "See a doctor: it isn't better in a few days, it gets worse, there is pus, redness spreads, or you have a fever."
    ],
    prevention:"Put balm on before you start, and again during long runs. Wear clothes that fit, take away sweat, and have no rough seams. No cotton.",
    strength:"Good. Common medical advice, with few studies.",
    checked:"2026-12-27",
    source:{title:"Chafing", host:"Cleveland Clinic (2025)", url:"https://my.clevelandclinic.org/health/diseases/23517-chafing"}
  },
  'black-toenails':{
    severity:'low', title:"Black or lost toenails",
    symptoms:"Dark red, purple, or black color under a toenail, sometimes with pain or pressure.",
    body:"Your toe hits the shoe again and again, mostly downhill, and bleeds under the nail. The nail may fall off weeks later. A new one takes 6 to 9 months.",
    action:"If it doesn't hurt much, leave it alone. Let it grow out. Don't make a hole in the nail yourself.",
    unordered:true,
    steps:[
      "Strong pain or pressure: a doctor can let the blood out. It works best in the first 2 days.",
      "See a doctor today: something heavy fell on it, or there is redness, swelling, pus, or a fever.",
      "See a doctor soon: a dark stripe along the nail, or a dark spot that doesn't grow out with the nail, or that didn't come from running. Rarely, this is skin cancer."
    ],
    prevention:"Leave about half an inch in front of your longest toe. Keep your toenails short.",
    strength:"Good. Dermatologists and Cleveland Clinic. Keeping nails short is common advice.",
    checked:"2026-12-27",
    source:{title:"Subungual haemorrhage", host:"DermNet", url:"https://www.dermnetnz.org/topics/subungual-haemorrhage"},
    moreSources:[
      {title:"Subungual Hematoma", host:"Cleveland Clinic (2024)", url:"https://my.clevelandclinic.org/health/diseases/subungual-hematoma"},
      {title:"Shoes: Finding the Right Fit", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/staying-healthy/shoes-finding-the-right-fit/"}
    ]
  },
  'bruised-ball-of-foot':{
    severity:'low', title:"Pain in the ball of the foot (stone bruise)",
    symptoms:"It feels like a pebble under your foot with every step. It can also be the heel.",
    body:"The padding and the joints behind your toes are sore, from a rock, hard ground, thin shoes, or more running than before.",
    action:"Rest from running for a few days. Put something cold on it for up to 20 minutes at a time. Wear shoes with soft, thick soles, also at home.",
    unordered:true,
    steps:[
      "Get medical care today: you can't walk, the foot has changed shape, you heard a snap, or it is hot, red, and swollen.",
      "One small spot on the bone that gets worse: this can be a stress fracture. Stop running.",
      "See a doctor: tingling or numbness, no better after 2 weeks, or you have diabetes."
    ],
    go:[
      {label:"One small spot on the bone, and it gets worse", id:"stress-fracture"}
    ],
    prevention:"Shoes with enough padding for rocky ground, and enough room for your toes.",
    strength:"Good for when to get help (NHS). The rest is common medical advice.",
    checked:"2026-12-27",
    source:{title:"Pain in the ball of the foot", host:"NHS (2025)", url:"https://www.nhs.uk/symptoms/foot-pain/pain-in-the-ball-of-the-foot/"}
  },
  'it-band':{
    severity:'low', title:"IT band syndrome",
    symptoms:"Pain on the outside of the knee. It gets worse as you run, mostly downhill.",
    body:"The band on the outside of your thigh gets sore where it crosses the knee. Too much running too soon is a common reason. Weak hip muscles may play a part, but studies don't agree.",
    action:"Run less, and skip downhills, until it doesn't hurt. Start exercises for your hips and buttocks. Most runners are back within about 6 weeks.",
    unordered:true,
    steps:[
      "Hip exercises: lie on your side and lift the top leg. Stand on one leg. Do side steps with a band.",
      "Stretching can feel good, but don't count on it alone.",
      "Get medical care today: the knee is very swollen, locks, gives way, or is hot and red, you can't put weight on it, or you have a fever.",
      "See a doctor: it isn't better after a few weeks."
    ],
    prevention:"Add downhill running slowly, and keep your hips strong.",
    strength:"Moderate. Hip exercises helped in a 2024 review of 13 small studies (201 people), often together with other treatment. Skipping downhills is common advice.",
    checked:"2026-12-27",
    source:{title:"Iliotibial Band (IT Band) Syndrome", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/iliotibial-band-it-band-syndrome"},
    moreSources:[
      {title:"Effects of conservative treatment strategies for iliotibial band syndrome on pain and function in runners: a systematic review", host:"Frontiers in Sports and Active Living (2024), summary read", url:"https://doi.org/10.3389/fspor.2024.1386456"},
      {title:"Knee pain and other running injuries", host:"NHS (2022)", url:"https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/"}
    ]
  },
  'plantar-fasciitis':{
    severity:'low', title:"Heel pain with the first steps: plantar fasciitis",
    symptoms:"Pain under the heel. It is worst with the first steps in the morning or after sitting. It eases when you walk, and can come back later.",
    body:"The thick band under your foot is sore where it joins the heel. It often starts after more running, more hills, or worn-out shoes. It heals slowly, but more than 9 in 10 people get better within 10 months.",
    action:"Run less until it settles. Stretch your calf and the sole of your foot every day, above all before the first steps in the morning.",
    unordered:true,
    steps:[
      "Sole stretch: sit, cross the sore foot over your knee, and pull your toes back toward you.",
      "Calf stretch: lean on a wall with the sore leg back, the knee straight, and the heel down.",
      "Wear cushioned shoes with good arch support. Don't go barefoot on hard floors. Tape can help for a while.",
      "Add calf raises and foot exercises when they don't hurt.",
      "Get medical care today: you heard a snap or pop, you can't walk or stand on your toes, or the foot has changed shape.",
      "See a doctor: no better after 2 weeks, tingling or numbness, or you have diabetes."
    ],
    go:[
      {label:"It hurts more and more, also at rest", id:"stress-fracture"}
    ],
    prevention:"Add running and hills slowly. Change worn-out shoes.",
    strength:"Good. Orthopedic surgeons, family doctors, and a 2021 best practice guide agree on stretching first.",
    checked:"2026-12-27",
    source:{title:"Plantar Fasciitis and Bone Spurs", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/bodypart/foot-ankle/plantar-fasciitis-and-bone-spurs"},
    moreSources:[
      {title:"Heel Pain: Diagnosis and Management", host:"American Family Physician (2025)", url:"https://www.aafp.org/afp/2025/1200/heel-pain"},
      {title:"Heel pain", host:"NHS (2025)", url:"https://www.nhs.uk/symptoms/foot-pain/heel-pain/"},
      {title:"Management of plantar heel pain: a best practice guide", host:"British Journal of Sports Medicine (2021), summary read", url:"https://doi.org/10.1136/bjsports-2019-101970"}
    ]
  },
  'shin-splints':{
    severity:'low', title:"Shin splints",
    symptoms:"An ache along the shin bone, over a long stretch, not in one small spot.",
    body:"The muscles and the tissue on your shin bone are sore from more running than they are used to. If you keep running through it, the bone itself can crack.",
    action:"Stop running for a few weeks. Swim or cycle instead, if that doesn't hurt. Go back only after 2 weeks with no pain, and start shorter and easier.",
    unordered:true,
    steps:[
      "Something cold on it for 20 minutes at a time can help with the pain.",
      "One small spot hurts, or it hurts at rest, at night, or when you walk: this can be a stress fracture. Stop, and see a doctor.",
      "Tightness or numbness comes at the same point in every run, and goes when you stop: see a doctor. Pressure may be building up in the muscle.",
      "The pain keeps growing after you stopped, and the leg is tight or hard: this is an emergency."
    ],
    goTitle:"Does one of these fit better? Tap it",
    go:[
      {label:"One small spot, or pain at rest or at night", id:"stress-fracture"},
      {label:"It keeps growing after I stopped, and the leg is tight", id:"out_compartment"}
    ],
    prevention:"Add distance and speed slowly. Change worn-out shoes.",
    strength:"Good for rest and for the danger signs. A 2026 review of 3 trials (130 runners) found no treatment that is clearly best.",
    checked:"2026-12-27",
    source:{title:"Shin Splints", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/bodypart/kneelower-leg/shin-splints"},
    moreSources:[
      {title:"Shin splints", host:"NHS (2023)", url:"https://www.nhs.uk/conditions/shin-splints/"},
      {title:"Load-induced medial leg pain in runners: a systematic review", host:"Physical Therapy in Sport (2026), summary read", url:"https://doi.org/10.1016/j.ptsp.2026.101962"}
    ]
  },
  achilles:{
    severity:'low', title:"Achilles tendon pain",
    symptoms:"Pain and stiffness behind the ankle, worst in the morning, and when you run uphill.",
    body:"The thick tendon behind your ankle is overloaded, often from more hills, more speed, or new shoes. The medical word is tendinopathy. It gets better slowly. Exercise helps more than rest alone.",
    action:"Did you feel a sudden pop, snap, or kick in the calf or heel? Then stop, don't stretch it, and get medical care today: the tendon may be torn. If not: run less, skip hills and speed work, and start calf exercises.",
    unordered:true,
    steps:[
      "Torn tendon signs: you can't push off or stand on your toes, or the calf and ankle are bruised and swollen. Get medical care today.",
      "One calf is swollen, warm, and sore: this can be a blood clot.",
      "Calf exercises: rise up on your toes and come down slowly. Start with both legs, then one. Do them for at least 12 weeks. A little pain is fine if it is gone the next day.",
      "It hurts low down, where the tendon meets the heel bone: do them on flat ground. Don't let your heel drop below a step.",
      "See a doctor or a physical therapist: no better after 2 to 3 weeks, or it came after an antibiotic (some can weaken tendons)."
    ],
    go:[
      {label:"One calf is swollen, warm, and sore", id:"out_leg_clot"},
      {label:"I can't put weight on it", id:"out_cant_use"}
    ],
    prevention:"Add hills and speed slowly, and keep your calves strong.",
    strength:"Good. A 2021 guideline. Most athletes get back to sport, but about 1 in 3 or 4 still feel it years later. How much pain is fine during exercise is common physical therapy advice.",
    checked:"2026-12-27",
    source:{title:"Dutch multidisciplinary guideline on Achilles tendinopathy", host:"British Journal of Sports Medicine (2021)", url:"https://doi.org/10.1136/bjsports-2020-103867"},
    moreSources:[
      {title:"Achilles Tendinitis", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/bodypart/foot-ankle/achilles-tendinitis"},
      {title:"Knee pain and other running injuries", host:"NHS (2022)", url:"https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/"}
    ]
  },
  'runners-knee':{
    severity:'low', title:"Runner's knee: pain around the kneecap",
    symptoms:"A dull ache around or behind the kneecap. It is worse downhill, on stairs, or after sitting with bent knees.",
    body:"The joint behind the kneecap is sore, usually from more running or more downhill than before. Strong thigh muscles take load off it.",
    action:"Run less, and skip downhills and stairs, until it settles. Do exercises for your thighs and hips about 3 times a week, for 6 to 8 weeks.",
    unordered:true,
    steps:[
      "Good exercises: small squats, straight leg raises, and lifting the top leg while lying on your side.",
      "Tape or shoe insoles can help for a while.",
      "Get medical care today: the knee is very swollen, hot, or red, it locks or gives way, you hurt it in a fall, or you can't put weight on it.",
      "See a doctor: it isn't better after 1 to 2 weeks of easier running."
    ],
    prevention:"Keep your thighs and hips strong. Add downhill running slowly.",
    strength:"Good. A 2024 guide based on 65 trials says that exercise and learning about it come first.",
    checked:"2026-12-27",
    source:{title:"Patellofemoral Pain Syndrome", host:"American Family Physician (2019)", url:"https://www.aafp.org/afp/2019/0115/p88"},
    moreSources:[
      {title:"Best practice guide for patellofemoral pain", host:"British Journal of Sports Medicine (2024), summary read", url:"https://doi.org/10.1136/bjsports-2024-108110"},
      {title:"Knee pain and other running injuries", host:"NHS (2022)", url:"https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/"}
    ]
  },
  'stress-fracture':{
    severity:'mid', band:"Stop running until a doctor has checked it", title:"Possible stress fracture: stop running, and get it checked",
    symptoms:"Pain in one small spot on a bone. It hurts when you press on it, and gets worse the more you run. Later it also hurts at rest or at night.",
    body:"The bone has small cracks from more load than it can repair. If you run on it, it can break all the way. Not eating enough for your training makes it much more likely.",
    action:"Stop running today. If it hurts to walk, don't put weight on that leg. See a doctor within a few days. Ask about an MRI, because a first X-ray misses most stress fractures.",
    unordered:true,
    steps:[
      "Get medical care today: it hurts to walk, you can't put weight on the leg, or it hurts at rest. Pain in the groin or the front of the hip: at the latest in the next day or two.",
      "See a sports or bone doctor quickly, because these places heal badly: the front of the shin, the top middle of the foot, the outer edge of the foot, the inner ankle bone, and the kneecap.",
      "Don't hop on it to test it.",
      "Healing takes 4 to 12 weeks, or longer. Go back to running only when a doctor says so.",
      "Missed periods, often ill, always tired, or a second stress fracture: you may not be eating enough. Tell the doctor."
    ],
    goTitle:"Does one of these fit too? Tap it",
    go:[
      {label:"Pain in the groin or the front of the hip", id:"out_hip_bone"},
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"},
      {label:"I can't put weight on it", id:"out_cant_use"}
    ],
    prevention:"Add distance slowly, and eat enough for your training.",
    strength:"Strong. Family doctors' reviews (2011 and 2024) and orthopedic surgeons.",
    checked:"2026-12-27",
    source:{title:"Bone Stress Injuries: Diagnosis and Management", host:"American Family Physician (2024)", url:"https://www.aafp.org/pubs/afp/issues/2024/1200/bone-stress-injuries.html"},
    moreSources:[
      {title:"Stress Fractures", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/sports-injuries/stress-fractures"},
      {title:"Stress Fractures: Diagnosis, Treatment, and Prevention", host:"American Family Physician (2011)", url:"https://www.aafp.org/pubs/afp/issues/2011/0101/p39.html"}
    ]
  },
  'side-stitch':{
    severity:'low', title:"Side stitch",
    symptoms:"Sharp or cramping pain at the side, just under the ribs. It comes while you run, and fades soon after you stop.",
    body:"Nobody knows for sure what causes it. The best guess today is that the thin lining of the belly gets irritated. It is usually harmless, and about 1 in 5 runners get one in a race. Eating or drinking a lot before a run makes it more likely, above all sweet drinks.",
    action:"Slow down, or stop until it is gone. Many people also press on the spot, bend forward, or breathe deeply. That may help, but it isn't proven.",
    unordered:true,
    steps:[
      "It doesn't fade within a few minutes after you stop: it may be something else. Look at the buttons below.",
      "Call 911: pressure in the chest, trouble breathing, faintness, or pain that spreads to the arm, back, neck, or jaw.",
      "It comes back on most runs: see a doctor."
    ],
    goTitle:"It doesn't go away after I stop. Tap what fits",
    go:[
      {label:"Pressure in the chest, trouble breathing, or faint", id:"out_chest_cardiac"},
      {label:"It hurts more when I breathe in", id:"out_lung_clot"},
      {label:"Strong belly pain, or it keeps getting worse", id:"out_uncertain_pain"}
    ],
    prevention:"No big meal or drink in the 2 hours before a run. Take small sips while you run.",
    strength:"Moderate. One large review (2015). What makes it go away has hardly been tested. The few minutes are our own limit.",
    checked:"2026-12-27",
    source:{title:"Exercise-Related Transient Abdominal Pain (ETAP)", host:"Sports Medicine (2015)", url:"https://doi.org/10.1007/s40279-014-0245-z"},
    moreSources:[
      {title:"Stomach ache", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/stomach-ache/"}
    ]
  },
  rhabdomyolysis:{
    severity:'high', title:'Possible muscle breakdown: dark pee, very little pee, growing swelling, or extreme muscle pain',
    symptoms:"Your pee is brown, red, or the color of tea or cola. Or your muscles hurt far more than normal, or are swollen or weak. You can have only one of these. Dark pee can come with no muscle pain at all. Very little pee, or swelling all over your body, can mean the kidneys are not working well. Your pee can look normal again by then. It can start hours or days after the effort.",
    body:"Damaged muscle is leaking into your blood. The medical name is rhabdomyolysis. It can harm your kidneys. Very hard or very new effort, heat, and not drinking enough make it more likely. Painkillers such as ibuprofen and naproxen can harm the kidneys too.",
    action:"Go to an emergency department today, even if you feel fine otherwise. Ask for a blood test for muscle breakdown (creatine kinase, or CK) and a kidney test. Don't wait to see if your pee clears up.",
    steps:[
      "Go now, not later, if you haven't peed for 12 hours after a long effort, your body is swelling, or a limb is very weak.",
      "Don't try to flush it out with lots of water. On the way there, drink only if you are thirsty.",
      "Don't take ibuprofen, naproxen, or aspirin.",
      "One leg or arm feels tight, hard, or numb, and the pain keeps growing: say that first when you arrive. It may need surgery right away.",
      "Don't exercise until a doctor says you can.",
      "If you drank a lot, and you feel sick or puffy, say so. Low blood sodium can happen at the same time."
    ],
    prevention:"Build up hard efforts step by step, above all after time off. Don't take ibuprofen or similar painkillers to get through a race.",
    strength:"Strong for dark pee, severe muscle pain, and weakness (CDC). Swelling, very little pee, and the 12 hours come from a sports doctor's article (2018). Pee that looks normal again comes from one case report.",
    checked:"2026-12-27",
    source:{title:"Signs and Symptoms of Rhabdomyolysis", host:"CDC (2026)", url:"https://www.cdc.gov/niosh/rhabdo/signs-symptoms/index.html"},
    moreSources:[{title:"Severe Kidney Injury After a 110-km Trail Race", host:"Case report, PubMed Central", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7249747/"},
      {title:"Ibuprofen versus placebo effect on acute kidney injury in ultramarathons: a randomised controlled trial", host:"Emergency Medicine Journal (2017), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/28679502/"}],
    learn:[{name:"Let's Break It Down: Rhabdomyolysis in Ultramarathons", host:"iRunFar (2018)", url:"https://www.irunfar.com/break-it-down-exertional-rhabdomyolysis-in-ultramarathons"}]
  },
  doms:{
    severity:'low', title:"Normal muscle soreness",
    symptoms:"The muscles that worked hard are sore, stiff, and tender on both sides. No big swelling, no real weakness, and your pee looks normal.",
    body:"Hard or new effort, above all running downhill, makes tiny injuries in the muscle. Your body repairs them. It is uncomfortable, but not dangerous.",
    action:"Keep moving gently: walk, swim, or cycle easily. Give it time. It starts 1 to 3 days after the effort, and is usually gone within 5 days.",
    unordered:true,
    steps:[
      "Go to an emergency department today: dark pee, big swelling, a very weak muscle, or pain that is far worse than you know it.",
      "Sharp pain in one spot isn't normal soreness.",
      "See a doctor: it gets worse, or it lasts longer than 5 days."
    ],
    go:[
      {label:"Dark pee, swelling, or very bad pain", id:"rhabdomyolysis"},
      {label:"Sharp pain in one spot on a bone", id:"stress-fracture"},
      {label:"One leg is tight and hurts more and more", id:"out_compartment"}
    ],
    prevention:"Add downhill running and new exercises slowly.",
    strength:"Good. Cleveland Clinic, the NHS in Scotland, and CDC for the danger signs.",
    checked:"2026-12-27",
    source:{title:"Delayed Onset Muscle Soreness (DOMS)", host:"Cleveland Clinic (2025)", url:"https://my.clevelandclinic.org/health/diseases/delayed-onset-muscle-soreness"},
    moreSources:[
      {title:"Pain and injuries after exercise", host:"NHS inform, Scotland (2024)", url:"https://nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/pain-and-injuries-after-exercise"},
      {title:"Signs and Symptoms of Rhabdomyolysis", host:"CDC (2026)", url:"https://www.cdc.gov/niosh/rhabdo/signs-symptoms/index.html"}
    ]
  },
  hot_spot_warning:{
    severity:'mid', title:'Possible Early Warning Sign',
    symptoms:"A hot, burning, or aching feeling under the skin — not a surface rub, and no fluid bubble — often before any sharp or specific pain has developed.",
    body:"A hot or burning feeling can be the first sign of a developing overuse injury — a muscle strain, tendon irritation, or early bone stress — before it becomes clearly painful. Catching it at this stage, before it turns into a defined injury, is worth taking seriously rather than pushing through.",
    action:"Ease off that area now rather than continuing to load it. Rest, ice if it helps, and watch it closely over the next day. If it develops into sharp, specific, or worsening pain, come back here and answer the questions again. Hot, red, and swollen, or a fever: see a doctor today.",
    strength:"Weak. We found no good source for this feeling as an early sign (Dec 27, 2026), so this is a careful rule, not a proven one.",
    checked:"2026-12-27",
    source:{title:"Most Common Running Injuries", host:"Marathon Handbook", url:"https://marathonhandbook.com/most-common-running-injuries/"}
  },
  out_uncertain_pain:{
    severity:'mid', band:'Stop, and check it', title:"Pain that doesn't match one cause",
    symptoms:"The pain is new, or it doesn't feel like normal soreness, and the answers don't point to one cause.",
    body:"Many different problems can feel like this. An app can't tell them apart. How bad the pain is, and whether it is growing, tells you how fast to get help.",
    action:"Stop. If the pain is severe, constant, or getting worse, or you also feel ill, get medical care now. If it's mild and you feel well, rest the area for a day or two, and see a doctor if it isn't clearly better.",
    stepsTitle:"Call 911 or go to an emergency department now if any of these fit",
    steps:[
      {when:"Arm or leg:", do:"it has changed shape, it is numb or tingling, or the skin looks blue or gray, or feels cold. Or you heard a crack."},
      {when:"Belly:", do:"the pain started suddenly and is severe, you throw up blood, your vomit looks green or like ground coffee, there is blood in your poop, or it is black and sticky, you can't pee, poop, or fart at all, or it started after a blow to the belly."},
      {when:"Back or neck:", do:"a leg or arm is weak or numb, you are numb around your bottom or genitals, you can't pee, you can't control your pee or poop, or it started with a hard fall."},
      {when:"Arm, back, neck, or jaw:", do:"there is also chest pressure, trouble breathing, a cold sweat, or you feel faint. Call 911. This can be your heart."}
    ],
    strength:"Good for arms, legs, and belly (NHS). The lines for the back are NHS advice too. The line for a weak arm is standard medical advice.",
    checked:"2026-12-27",
    source:{title:"Sprains and strains", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sprains-and-strains/"},
    moreSources:[{title:"Stomach ache", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/stomach-ache/"},{title:"Slipped disc", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/slipped-disc/"}],
    go:[
      {label:"Pressure in the chest, or a cold sweat", id:"out_chest_cardiac"},
      {label:"One leg or arm is tight, and hurts more and more", id:"out_compartment"}
    ]
  },
  out_chest_muscular:{
    severity:'mid', band:'Probably a muscle or rib. Be careful.', title:"Sharp chest pain in one spot that hurts when you press it",
    symptoms:"A sharp pain in one small spot. It hurts more when you press on it, or when you twist or reach. It often starts after a certain movement, a fall, or a change in training.",
    body:"Pain that you can bring back by pressing on it usually comes from a muscle, a rib, or the joint where a rib meets the breastbone. A heart problem is less likely, but pressing on it can't rule one out completely.",
    action:"Rest from what makes it hurt for a few days. Call 911 if you also have pressure or squeezing, trouble breathing, a cold sweat, nausea, or feel faint, or if the pain spreads to your arm, back, neck, or jaw. If the pain gets worse when you breathe in, go to an emergency department now.",
    steps:[
      "See a doctor even if the pain goes away.",
      "Call 911 if the pain came during or after exercise, and someone in your family died suddenly from a heart problem."
    ],
    strength:"Good. A 2008 study that combined 28 others found that soreness to touch makes a heart attack less likely, not impossible. It looked at people who were at low risk.",
    checked:"2026-12-27",
    source:{title:"Chest Pain After Exercising: Should You Be Concerned?", host:"Cleveland Clinic (2026)", url:"https://health.clevelandclinic.org/chest-pain-after-exercise"},
    moreSources:[{title:"Signs and symptoms in diagnosing acute myocardial infarction and acute coronary syndrome", host:"British Journal of General Practice (2008), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/18307844/"}]
  },
  out_chest_cardiac:{
    severity:'high', title:"Possible heart problem: stop now and call for emergency help",
    symptoms:"Pressure, squeezing, fullness, or tightness in the chest. You may also feel it, or only feel it, in an arm, your back, neck, jaw, or stomach. You may have trouble breathing, a cold sweat, or nausea, or feel faint. It may go away and come back.",
    body:"This can be a heart problem, and it can happen to fit people. In US marathons and half marathons from 2010 to 2023, narrowed heart arteries were the most common known cause when a runner's heart stopped. It may turn out to be something else, but only a medical check can tell.",
    action:"Stop moving. Sit or lie down. Call 911 or your local emergency number now, even if you aren't sure, and even if it eases when you rest. Tell someone near you what you feel. Go by ambulance if you can, because the crew can start treatment on the way.",
    unordered:true,
    steps:[
      "Don't try to walk it off or finish the race.",
      "Stay with someone. If you're alone on a trail, call for help and make yourself easy to find.",
      "If the person stops responding and isn't breathing normally, start CPR. Push hard and fast in the center of the chest. Send someone for an AED, the machine that can restart a heart."
    ],
    strength:"Strong. National heart and first aid guidelines say to call for an ambulance. The race numbers come from one large US registry.",
    checked:"2026-12-27",
    source:{title:"Warning Signs of a Heart Attack", host:"American Heart Association", url:"https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack"},
    moreSources:[
      {title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
      {title:"Cardiac Arrest During Long-Distance Running Races", host:"JAMA (2025), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/40159341/"}
    ],
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  }
};

// The questions. "next" names another question here or an outcome.
const NODES = {
  loc_root:{
    text:"Where do you feel it?",
    opts:[
      {label:"Head or face", next:'p_head'},
      {label:"Neck or jaw", next:'q_upper'},
      {label:"Chest", next:'q_chest'},
      {label:"Shoulder or arm", next:'q_upper'},
      {label:"Back", next:'q_upper'},
      {label:"Stomach or abdomen", next:'q_upper'},
      {label:"Hip or groin", next:'p_hip'},
      {label:"Thigh", next:'q_generic'},
      {label:"Knee", next:'p_knee'},
      {label:"Shin (front of lower leg)", next:'p_shin'},
      {label:"Calf (back of lower leg)", next:'p_calf'},
      {label:"Ankle", next:'q_ankle'},
      {label:"Foot", next:'p_foot'},
      {label:"On my skin", next:'sk_root'},
      {label:"More than one place / all over", next:'q_generic'}
    ]
  },
  // A heart problem can be felt only in the arm, back, neck, jaw, or stomach, so ask before treating it as a muscle.
  q_upper:{
    text:"Do you also have any of these, now or whenever you work hard: pressure or tightness in your chest, more trouble breathing than your effort explains, a cold sweat, or feeling like you might pass out?",
    opts:[
      {label:"Yes, one or more of those", next:'out_chest_cardiac'},
      {label:"No, but one arm is suddenly weak or numb", next:'out_stroke'},
      {label:"No, but the pain gets worse when I breathe in", next:'out_lung_clot'},
      {label:"No, none of those", next:'q_generic'}
    ]
  },
  q_generic:{
    text:"What does it feel like?",
    opts:[
      {label:"It started with a sudden sharp pain, and I see one or two small holes, a sting, or a bite. Also if I thought it was a thorn", next:'bite_root'},
      {label:"Suddenly numb or weak, with no injury", next:'out_stroke'},
      {label:"The pain keeps getting worse after I stopped, and it feels tight, hard, or numb", next:'out_compartment'},
      {label:"I can't use it, or I can't put weight on it", next:'out_cant_use'},
      {label:"Numb, tingling, or weak", next:'numb_root'},
      {label:"Burning or rubbing on the skin", next:'q_friction'},
      {label:"Deep, severe pain — way more than normal soreness — with swelling, weakness, or dark urine", next:'rhabdomyolysis'},
      {label:"Just sore, tired, or achy — the normal kind after a hard effort", next:'doms'},
      {label:"None of these match, or I'm not sure", next:'out_uncertain_pain'}
    ]
  },
  p_head:{
    text:"Did you hit your head, or fall hard?",
    opts:[
      {label:"Yes", next:'h_root'},
      {label:"No. I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'alt_root'},
      {label:"No, my head hurts", next:'hd_root'},
      {label:"No, it's my eyes", next:'e_root'},
      {label:"No, it's a nosebleed", next:'out_nosebleed'},
      {label:"No, I feel dizzy or sick", next:'q1'},
      {label:"No, it's my skin (burning, rubbing, or raw)", next:'q_friction'}
    ]
  },
  h_root:{
    text:"Look for these danger signs. Do you see even one?",
    list:[
      "Passed out, even for a moment",
      "Confused, very sleepy, or acting differently",
      "Blood or clear fluid from the ear or nose",
      "A headache that keeps getting worse",
      "Throwing up more than once",
      "Slurred speech, weakness, numbness, or a seizure",
      "One pupil (the black part of the eye) bigger than the other",
      "Neck pain"
    ],
    opts:[
      {label:"Yes, at least one", next:'out_head_danger'},
      {label:"No, but the head was hit", next:'out_concussion'},
      {label:"The head wasn't hit. Something else hurts", next:'loc_root_after_fall'}
    ]
  },
  // After a fall with no hit to the head. It doesn't lead back to loc_root, so that no path can go in a circle.
  loc_root_after_fall:{
    text:"Which one fits best?",
    opts:[
      {label:"My back, chest, or belly hurts a lot", next:'out_emergency'},
      {label:"I can't use it or put weight on it. It hurts too much, looks bent, or the bone may be broken", next:'out_cant_use'},
      {label:"I can use it almost like normal. It's sore or scraped", next:'q_generic'}
    ]
  },
  p_hip:{
    text:"Which one is closest?",
    opts:[
      {label:"I can't put my full weight on that leg", next:'out_hip_bone'},
      {label:"Deep in the groin or the front of the hip. Worse when I run or put weight on that leg", next:'out_hip_bone'},
      {label:"The outside of the hip, the buttock, or a muscle I can press on. I can stand on that leg", next:'q_generic'},
      {label:"On the skin (burning, rubbing, or raw)", next:'q_friction'}
    ]
  },
  p_calf:{
    text:"Which one is closest?",
    opts:[
      {label:"I felt a sudden pop, snap, or kick in the calf or heel", next:'achilles'},
      {label:"The pain keeps getting worse after I stopped. The leg feels tight or hard, or the foot tingles or is numb", next:'out_compartment'},
      {label:"One calf is swollen, warm, or sore to touch, and I didn't pull a muscle", next:'out_leg_clot'},
      {label:"It cramps, and the rest of me feels fine", next:'out_eamc'},
      {label:"None of those", next:'q_generic'}
    ]
  },
  q_friction:{
    text:"Is there a fluid-filled bubble under the skin? Just red, raw skin with no bubble? Or is it a burning ache under the skin, not on the surface?",
    opts:[
      {label:"A fluid-filled bubble", next:'blisters'},
      {label:"Red, raw skin, no bubble", next:'chafing'},
      {label:"A burning ache under the skin, no bubble, no redness", next:'hot_spot_warning'}
    ]
  },
  q_chest:{
    text:"Which one is closest?",
    opts:[
      {label:"Pressure, squeezing, or tightness. Or any chest pain with trouble breathing, dizziness, a cold sweat, or feeling sick", next:'out_chest_cardiac'},
      {label:"Sharp, and worse when I breathe in", next:'out_lung_clot'},
      {label:"Sharp, in one small spot, and worse when I press on it or twist", next:'out_chest_muscular'},
      {label:"I'm not sure", next:'out_chest_cardiac'}
    ]
  },
  q_ankle:{
    text:"Which one is closest?",
    opts:[
      {label:"Back of ankle, in the tendon, worse mornings/hills", next:'achilles'},
      {label:"I can't put weight on it", next:'out_cant_use'},
      {label:"Twisted or rolled it, and I can still stand on it", next:'out_ankle_sprain'},
      {label:"Neither of those", next:'q_generic'}
    ]
  },
  p_foot:{
    text:"Is it on the bottom of your foot, or the top/front?",
    opts:[
      {label:"My feet were cold or wet for hours, and are white, wrinkled, hard, or numb", next:'ft_cold'},
      {label:"Bottom of the foot", next:'p_foot_bottom'},
      {label:"Top of the foot, or the toes", next:'p_foot_top'}
    ]
  },
  p_foot_bottom:{
    text:"Where on the bottom?",
    opts:[
      {label:"Heel", next:'p_foot_heel'},
      {label:"Arch", next:'plantar-fasciitis'},
      {label:"Ball of the foot (just behind the toes)", next:'p_foot_ball'},
      {label:"All over the bottom, or not sure", next:'q_generic'}
    ]
  },
  p_foot_heel:{
    text:"Is it a deep ache, worst with your first few steps after resting? Or more like a bruise, especially after hard impacts (rocks, roots, hard ground)?",
    opts:[
      {label:"Ache, worst with first steps after resting", next:'plantar-fasciitis'},
      {label:"Bruise-like, especially after hard impacts", next:'bruised-ball-of-foot'},
      {label:"Neither of those", next:'q_generic'}
    ]
  },
  p_foot_ball:{
    text:"Does it feel like a burning or rubbing spot, maybe a fluid-filled bubble? Or a deep, bruise-like ache — like you're stepping on a pebble with every step?",
    opts:[
      {label:"Burning, rubbing, or a fluid-filled bubble", next:'blisters'},
      {label:"Deep, bruise-like ache — like a pebble underfoot", next:'bruised-ball-of-foot'},
      {label:"Neither of those", next:'q_generic'}
    ]
  },
  p_foot_top:{
    text:"Is it your toes, or the top of your foot?",
    opts:[
      {label:"Toes", next:'p_foot_toes'},
      {label:"My foot is numb or burning, and the leg or foot feels tight and hurts more and more", next:'out_compartment'},
      {label:"Top of the foot", next:'q_generic'}
    ]
  },
  p_foot_toes:{
    text:"Does it feel like a burning or rubbing spot, maybe a fluid-filled bubble? Or discoloration/pressure under a toenail?",
    opts:[
      {label:"Burning, rubbing, or a fluid-filled bubble", next:'blisters'},
      {label:"Dark or discolored area under a toenail", next:'black-toenails'},
      {label:"Neither of those", next:'q_generic'}
    ]
  },
  p_shin:{
    text:"Is it a broad ache along the shin bone? Or a specific, pinpoint spot that's getting worse and doesn't ease up as you warm up?",
    opts:[
      {label:"Broad ache along the shin", next:'shin-splints'},
      {label:"Pinpoint spot, worsening, doesn't warm away", next:'stress-fracture'},
      {label:"The pain keeps getting worse after I stopped, and the leg feels tight or hard, or the foot is numb", next:'out_compartment'},
      {label:"Neither of those", next:'q_generic'}
    ]
  },
  p_knee:{
    text:"Is it more on the outside of your knee, especially worse downhill? Or more around/behind your kneecap, worse downstairs or after sitting?",
    opts:[
      {label:"Outside of the knee, worse downhill", next:'it-band'},
      {label:"Around/behind the kneecap", next:'runners-knee'},
      {label:"Neither of those", next:'q_generic'}
    ]
  },
  q1:{
    text:"What is happening?",
    opts:[
      {label:"Someone collapsed and won't wake up, or isn't breathing normally", next:'out_emergency'},
      {label:"Suddenly, one side of the face droops, one arm or leg is weak or numb, or the words come out wrong, even in the middle of a run", next:'out_stroke'},
      {label:"Confused, very drowsy, or acting strangely", next:'out_emergency'},
      {label:"Passed out, or almost passed out, while still moving. Now fully awake, and answers questions normally", next:'out_faint_effort'},
      {label:"Awake and feeling bad, and it started while moving", next:'q2'},
      {label:"Awake and feeling bad, and it started after stopping or finishing", next:'q_eac'}
    ]
  },
  q2:{
    text:"Say your name, where you are, and what day it is. Then pick the first line that fits, even if it seems mild.",
    opts:[
      {label:"Suddenly, one side of the face droops, one arm or leg is weak or numb, or the words come out wrong, even in the middle of a run", next:'out_stroke'},
      {label:"Confused, or acting strangely", next:'out_emergency'},
      {label:"Chest pressure, squeezing, or tightness", next:'out_chest_cardiac'},
      {label:"The main problem is trouble breathing", next:'b_root'},
      {label:"Itching, hives, or a swollen face came with it, or it started after a sting, a food, or a medicine", next:'a_root'},
      {label:"I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'alt_root'},
      {label:"Thinking clearly, no chest symptoms, just feel bad", next:'q4'}
    ]
  },
  q3:{
    text:"Do you feel hot — flushed, overheated, like you're burning up inside — maybe with heavy sweating? (This can happen during hard effort even when it's not actually that hot outside.)",
    opts:[
      {label:"Yes — I feel hot/flushed, maybe sweating heavily, but thinking clearly", next:'out_heat_exhaustion'},
      {label:"No, that's not really it", next:'q5'}
    ]
  },
  q4:{
    text:"Have you been drinking a lot over several hours: more than you usually do, or big amounts at every stop? It counts even if you still feel thirsty. Now you feel sick, shaky, bloated, or dizzy, or your head hurts, or your face, hands, or feet look puffy.",
    opts:[
      {label:"Yes, that matches", next:'out_hyponatremia'},
      {label:"No, that doesn't match", next:'q3'}
    ]
  },
  q5:{
    text:"Which one fits best?",
    opts:[
      {label:"I'm shaky or weak, and I haven't eaten for a while", next:'out_hypoglycemia'},
      {label:"I'm sick to my stomach, throwing up, or have diarrhea", next:'out_vomiting'},
      {label:"My head hurts", next:'hd_root'},
      {label:"Very thirsty, with a dry mouth and dark yellow pee", next:'out_dehydration'},
      {label:"None of those", next:'out_uncertain'}
    ]
  },
  q_eac:{
    text:"Now that you've stopped, which one fits you (or them) best?",
    opts:[
      {label:"Suddenly, one side of the face droops, one arm or leg is weak or numb, or the words come out wrong, even in the middle of a run", next:'out_stroke'},
      {label:"Confused, not fully awake, or acting strangely", next:'out_emergency'},
      {label:"Chest pressure, squeezing, or tightness", next:'out_chest_cardiac'},
      {label:"The main problem is trouble breathing", next:'b_root'},
      {label:"Itching, hives, or a swollen face came with it, or it started after a sting, a food, or a medicine", next:'a_root'},
      {label:"I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'alt_root'},
      {label:"Awake and answering normally, no chest pressure", next:'q_eac_fluid'}
    ]
  },
  // Low blood sodium often starts after the finish, sometimes hours later, so ask here too.
  q_eac_fluid:{
    text:"Did you drink a lot during or after the effort: more than you usually do, or big amounts at every stop? It counts even if you still feel thirsty. Now you feel sick, shaky, bloated, or dizzy, or your head hurts, or your face, hands, or feet look puffy.",
    opts:[
      {label:"Yes, that matches", next:'out_hyponatremia'},
      {label:"No, that doesn't match", next:'q_eac_legs'}
    ]
  },
  q_eac_legs:{
    text:"Lie down and raise your legs. Do you feel better within a few minutes?",
    opts:[
      {label:"Yes, that helps", next:'out_eac'},
      {label:"I feel hot, and I'm sweating a lot", next:'out_heat_exhaustion'},
      {label:"No, I'm sick to my stomach, throwing up, or have diarrhea", next:'out_vomiting'},
      {label:"No, my head hurts", next:'hd_root'},
      {label:"No, I'm very thirsty, with a dry mouth and dark yellow pee", next:'out_dehydration'},
      {label:"No, I don't feel better", next:'out_uncertain'}
    ]
  },
  b_root:{
    text:"Do you (or they) have any of these right now?",
    list:[
      "Can't say a full sentence without stopping for air, even after resting for a minute",
      "Lips or face look blue or gray",
      "About to pass out",
      "A gurgling or bubbling sound in the chest, or pink, frothy spit"
    ],
    opts:[
      {label:"Yes, at least one", next:'out_breath_emergency'},
      {label:"Pressure, squeezing, or tightness in the chest right now", next:'out_chest_cardiac'},
      {label:"Itching, hives, or a swollen face came with it, or it started after a sting, a food, or a medicine", next:'out_anaphylaxis'},
      {label:"I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'alt_root'},
      {label:"None of those", next:'b_kind'}
    ]
  },
  b_kind:{
    text:"Which one is closest?",
    opts:[
      {label:"A tight or choking feeling in my throat, neck, or jaw, right now", next:'out_chest_cardiac'},
      {label:"A tight, squeezed, or choking feeling, or bad breathlessness, that came while I was running and went away when I rested", next:'out_effort_warning'},
      {label:"A sharp pain when I breathe in, or I got short of breath suddenly and don't know why", next:'out_lung_clot'},
      {label:"Coughing, or a whistling sound when I breathe", next:'out_asthma'},
      {label:"None of those, or I'm not sure", next:'out_uncertain'}
    ]
  },
  a_root:{
    text:"Do you (or they) have any of these?",
    list:[
      "Trouble breathing, or a tight throat",
      "Swelling of the face, lips, or tongue",
      "Belly cramps, or throwing up",
      "Dizziness, or passing out"
    ],
    opts:[
      {label:"Yes, and there is itching or hives too", next:'out_anaphylaxis'},
      {label:"Yes, and it started after a sting, a food, or a medicine, even with no rash", next:'out_anaphylaxis'},
      {label:"No, only itching or hives, and nothing stung me", next:'out_hives'},
      {label:"Yes, but no itching, and I don't know what started it", next:'a_unknown'},
      {label:"I was stung, and now I have hives in other places on my body", next:'out_anaphylaxis'},
      {label:"No, only pain and swelling around a sting or bite", next:'bite_root'},
      {label:"No itching, hives, or sting. I drank a lot, and my hands, feet, or face are puffy", next:'out_hyponatremia'},
      {label:"No itching, hives, or sting. Only one leg is swollen", next:'out_leg_clot'},
      {label:"No itching, hives, or sting. My body has been swelling more and more in the hours or days after a long effort", next:'rhabdomyolysis'}
    ]
  },
  alt_root:{
    text:"Do you (or they) have any of these, now or in the last day? It counts even if it came and went.",
    list:[
      "Out of breath while resting, or much more easily than the others",
      "A new cough, or a gurgling sound in the chest",
      "Confused, very sleepy, or acting strangely",
      "Stumbling, or can't walk in a straight line",
      "Trouble seeing, or slurred speech"
    ],
    opts:[
      {label:"Yes, at least one", next:'out_alt_down'},
      {label:"No, but I have a headache, or I feel sick, dizzy, or very tired", next:'out_alt_mild'},
      {label:"None of those", next:'out_uncertain'}
    ]
  },
  a_unknown:{
    text:"What is the main problem?",
    opts:[
      {label:"Swollen face, lips, or tongue, or a tight throat", next:'out_anaphylaxis'},
      {label:"Trouble breathing", next:'b_root'},
      {label:"Chest pressure, squeezing, or tightness", next:'out_chest_cardiac'},
      {label:"Passed out, and still confused or hard to wake", next:'out_emergency'},
      {label:"Belly cramps, throwing up, or dizziness, and in the last few hours I ate, took a medicine, or may have been stung", next:'out_anaphylaxis'},
      {label:"Belly cramps, throwing up, or dizziness, and none of that", next:'q_eac_fluid'}
    ]
  },
  numb_root:{
    text:"Did it start suddenly, with no injury, or is one whole side of the body weak or numb?",
    opts:[
      {label:"Yes", next:'out_stroke'},
      {label:"The leg or arm is also tight or hard, and the pain keeps growing", next:'out_compartment'},
      {label:"No", next:'out_uncertain_pain'}
    ]
  },
  bite_root:{
    text:"What bit or stung you (or them)?",
    opts:[
      {label:"A snake. Or a sudden sharp pain near the ground, with one or two small holes, even if you thought it was a thorn. Also if you now feel faint or sick", next:'out_snake_bite'},
      {label:"A scorpion or a spider", next:'out_scorpion_spider'},
      {label:"Another sting, or I don't know what, and now there is trouble breathing, a tight throat, a swollen face, hives in other places, dizziness, belly cramps, or throwing up", next:'out_anaphylaxis'},
      {label:"A bee, wasp, or hornet, or I didn't see it. Only sore and swollen near the spot", next:'out_sting'},
      {label:"A tick", next:'out_tick'},
      {label:"A dog, a bat, or another animal", next:'out_animal_bite'}
    ]
  },
  s_root:{
    text:"Did any of these start suddenly? It counts even if it went away again.",
    list:[
      "One side of the face droops",
      "One arm or leg is weak or numb",
      "Slurred speech, or trouble finding or understanding words",
      "Trouble seeing",
      "Loss of balance",
      "A very bad headache"
    ],
    opts:[
      {label:"Yes, and I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'out_alt_down'},
      {label:"Yes, at least one", next:'out_stroke'},
      {label:"No, but they are confused or acting strangely", next:'out_emergency'},
      {label:"No", next:'out_uncertain'}
    ]
  },
  hd_root:{
    text:"Do you (or they) have any of these?",
    list:[
      "The worst headache ever, or it came on in seconds",
      "Confused, very sleepy, passed out, or had a seizure",
      "Trouble speaking, seeing, or walking, or weak or numb on one side",
      "A stiff neck, a fever, bright light that hurts, or a rash that doesn't fade when you press on it",
      "Throwing up again and again"
    ],
    opts:[
      {label:"Yes, at least one", next:'out_headache_danger'},
      {label:"No, but I hit my head in the last 3 months", next:'out_headache_danger'},
      {label:"No, and I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'alt_root'},
      {label:"No, but I drank a lot, or my hands or face are puffy", next:'out_hyponatremia'},
      {label:"None of those", next:'out_headache'}
    ]
  },
  e_root:{
    text:"What is wrong with the eyes? Pick the first line that fits.",
    opts:[
      {label:"Both eyes hurt, water, and feel gritty, hours after sun on snow, sand, or water", next:'out_eye_sore'},
      {label:"I see badly, and I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'out_alt_down'},
      {label:"I suddenly can't see, there is a dark shadow or flashes, it hurts badly, or something is stuck in the eye", next:'out_eye_danger'},
      {label:"One side of the face droops, one arm or leg is weak or numb, or the words come out wrong", next:'out_stroke'},
      {label:"Everything looks white or foggy, late in a long run, with no pain", next:'out_eye_cloudy'},
      {label:"It feels like sand in the eye, it got scratched, or it is sore from sun or snow", next:'out_eye_sore'},
      {label:"I see things that aren't there", next:'out_hallucinations'},
      {label:"Something else, or I'm not sure", next:'out_eye_danger'}
    ]
  },
  bl_root:{
    text:"Where is the blood coming from?",
    opts:[
      {label:"A wound. It spurts, keeps flowing, or something is stuck in it", next:'out_bleeding'},
      {label:"The nose", next:'out_nosebleed'},
      {label:"The ear or nose, after a hit to the head", next:'out_head_danger'},
      {label:"A small cut or scrape", next:'out_trail_skin'},
      {label:"My poop, or I threw up blood", next:'out_gut_bleed'},
      {label:"My pee is red, brown, or like cola", next:'rhabdomyolysis'}
    ]
  },
  g_root:{
    text:"Pick the first line that fits.",
    opts:[
      {label:"Confused, very sleepy, or passed out", next:'out_emergency'},
      {label:"Pressure in the chest, a cold sweat, or pain in the arm, back, neck, or jaw", next:'out_chest_cardiac'},
      {label:"Blood in my poop or in what I threw up, or black poop", next:'out_gut_bleed'},
      {label:"I drank a lot, or my hands or face are puffy", next:'out_hyponatremia'},
      {label:"Hives, a swollen face, or trouble breathing, or it started soon after a sting, a new food, or a medicine", next:'out_anaphylaxis'},
      {label:"I'm high in the mountains (above about 8,000 feet, or 2,500 m), or I came up in the last few days", next:'alt_root'},
      {label:"Strong belly pain is the main problem", next:'out_uncertain_pain'},
      {label:"I feel hot", next:'out_heat_exhaustion'},
      {label:"I just feel sick, throw up, or have diarrhea", next:'out_vomiting'}
    ]
  },
  sk_root:{
    text:"What does the skin look or feel like?",
    opts:[
      {label:"White, gray, hard, or numb from the cold", next:'out_frostbite'},
      {label:"Feet are wet, white, and wrinkled, or were cold and wet for hours", next:'out_wet_feet'},
      {label:"Burned by the sun", next:'out_sunburn'},
      {label:"There is a tick in it", next:'out_tick'},
      {label:"A bite or a sting", next:'bite_root'},
      {label:"Itching or hives", next:'a_root'},
      {label:"Rubbed, raw, or a blister", next:'q_friction'},
      {label:"Cut or scraped", next:'out_trail_skin'}
    ]
  },
  ft_cold:{
    text:"Touch the skin. Which one fits?",
    opts:[
      {label:"Hard or waxy, white or gray, and numb, and it was freezing outside", next:'out_frostbite'},
      {label:"Soft, wrinkled, swollen, or numb, and wet for hours", next:'out_wet_feet'}
    ]
  },
  storm_root:{
    text:"Was someone hit by lightning?",
    opts:[
      {label:"Yes, or someone fell right after a strike", next:'out_lightning_strike'},
      {label:"No, but there is thunder or lightning near us", next:'out_lightning'}
    ]
  },
  t_root:{
    text:"What looks wrong?",
    opts:[
      {label:"My pee is, or was, brown, red, or the color of tea or cola", next:'rhabdomyolysis'},
      {label:"After a long effort, I pee very little, or I haven't peed for 12 hours", next:'rhabdomyolysis'},
      {label:"There is blood in my poop, or my poop is black", next:'out_gut_bleed'},
      {label:"Diarrhea with no blood", next:'out_vomiting'},
      {label:"My pee is dark yellow, and I'm thirsty", next:'out_dehydration'}
    ]
  },
  c1:{
    text:"Which one fits best?",
    opts:[
      {label:"One or a few muscles cramp, and the rest of me feels normal", next:'out_eamc'},
      {label:"Cramps with something else: dizzy, sick, confused, puffy, dark pee, or cramps all over", next:'c_redirect'}
    ]
  },
  c_redirect:{
    text:"That can be more than a normal cramp. Which one fits best?",
    opts:[
      {label:"Confused, very drowsy, or acting strangely", next:'out_emergency'},
      {label:"Cramps all over, or dizzy, sick, faint, or puffy", next:'q1'},
      {label:"Dark pee, or very bad muscle pain or swelling in many places", next:'rhabdomyolysis'}
    ]
  }
};

const DECISION_TREES = [
  { id:'location', title:"Something hurts, or feels off", blurb:"Point to where it is — you don't need to know the name of the injury to get here.", root:'loc_root' },
  { id:'collapse', title:"Someone collapsed, or you feel faint, dizzy, or sick", blurb:"The most important cluster to get right — several very different causes look similar at first, and the wrong response can make some of them worse.", root:'q1' },
  { id:'breathing', title:"Trouble breathing, or a tight or choking feeling", blurb:"During a run, after it, or one that keeps coming back.", root:'b_root' },
  { id:'altitude', title:"Feeling ill high in the mountains", blurb:"Above about 8,000 feet (2,500 m), or within a few days of going up.", root:'alt_root' },
  { id:'head', title:"Hit your head, or had a bad fall", blurb:"Check for danger signs first, even if you (or they) say it's fine.", root:'h_root' },
  { id:'stroke', title:"Sudden trouble with face, arm, speech, sight, or balance", blurb:"These can be signs of a stroke, even if they go away again.", root:'s_root' },
  { id:'storm', title:"Thunder or lightning", blurb:"What to do now, and what to do if someone is hit.", root:'storm_root' },
  { id:'bite', title:"Bitten or stung", blurb:"Snake, bee, scorpion, spider, or animal. Start here even if you didn't see what it was.", root:'bite_root' },
  { id:'allergy', title:"Allergic reaction, itching, hives, or swelling", blurb:"It can start with a sting, a food, a medicine, or the run itself. You may have no rash.", root:'a_root' },
  { id:'bleeding', title:"Bleeding", blurb:"A wound, a nosebleed, or blood where it shouldn't be.", root:'bl_root' },
  { id:'gut', title:"Throwing up, diarrhea, or a sick stomach", blurb:"Common in long races. A few causes are dangerous, so check them first.", root:'g_root' },
  { id:'headache', title:"Headache", blurb:"Most are harmless. A few need help right away.", root:'hd_root' },
  { id:'eyes', title:"Eyes hurt, or you can't see well", blurb:"Foggy sight late in a race, something in the eye, or sudden loss of sight.", root:'e_root' },
  { id:'skin', title:"Something on your skin", blurb:"Cold and white, wet and wrinkled, sunburn, a tick, or a rub.", root:'sk_root' },
  { id:'toilet', title:"Pee or poop looks wrong", blurb:"Dark pee, no pee, or blood. These matter even if you feel fine.", root:'t_root' },
  { id:'cramping', title:"Muscle cramping", blurb:"Usually simple, but worth a quick check to make sure it isn't part of something bigger.", root:'c1' }
];

// Same shared OUTCOMES data, reachable directly by name for anyone who
// already knows what it's called and just wants to jump straight there.
const DIRECT_INDEX = [
  'out_emergency','out_heat_stroke','out_bleeding','out_chest_cardiac','out_hypothermia','out_hyponatremia','out_heat_exhaustion',
  'out_anaphylaxis','out_head_danger','out_concussion','out_faint_effort','out_effort_warning','out_lung_clot','out_leg_clot',
  'out_alt_down','out_alt_mild','out_stroke','out_lightning','out_lightning_strike','out_snake_bite','out_scorpion_spider','out_sting','out_animal_bite','out_asthma','out_gut_bleed','out_hip_bone','out_compartment','out_ankle_sprain',
  'out_headache_danger','out_headache','out_eye_danger','out_eye_cloudy','out_eye_sore','out_nosebleed','out_vomiting','out_dehydration','out_frostbite','out_wet_feet','out_tick','out_sunburn',
  'blisters','chafing','black-toenails','bruised-ball-of-foot','it-band','plantar-fasciitis',
  'shin-splints','achilles','runners-knee','stress-fracture','side-stitch',
  'rhabdomyolysis','doms','hot_spot_warning'
];


// Back, belly, pregnancy, periods, and pee (batch 6). Kept together here, so this part can be added or taken out on its own.
Object.assign(OUTCOMES, {
  out_back_danger:{
    severity:'high',
    band:"Emergency department now",
    title:"Back pain with numbness, weakness, or trouble with pee or poop: go now",
    symptoms:"You have back or leg pain, and one of these is new: numbness between your legs, around your genitals, or around your bottom. Trouble peeing, or you don't feel that you need to. You leak pee or poop. Both legs hurt, tingle, or are weak. One leg is getting weaker, or the foot drags. Sex feels different or numb.",
    body:"Something may be pressing on the nerves at the bottom of your spine. The most common reason is a disc that slipped out of place. Doctors call it cauda equina syndrome. It is rare. Without quick surgery, the damage to the bladder, the bowel, and the legs can stay forever.",
    action:"You fell hard or crashed today: lie still, and call 911. Everyone else: go to an emergency department now, also at night. Don't wait for a doctor's appointment. Don't drive yourself. Call 911 if you can't walk, or if nobody can take you.",
    unordered:true,
    steps:[
      "Say this first: \"I have back pain, and I'm numb between my legs\", or \"and I can't pee\". Say what fits you, even if it is embarrassing.",
      "Go even if it is mild, or comes and goes. It can start slowly.",
      "Go even if someone told you before that it is a pulled muscle or sciatica. These signs are new, so you need a new check.",
      "Ask: \"Do I need an MRI scan today?\"",
      "Far from a road: stop, and call for help. Don't carry a pack.",
      "Don't lift, run, or stretch it to test it."
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Suddenly, one arm or one side of the body is weak or numb", id:"out_stroke"}
    ],
    strength:"Strong agreement among experts (orthopedic surgeons and the NHS). That a disc is the most common reason is common medical knowledge. In one report (2025), a strength athlete was told that it was a muscle strain. A year later the numbness came, and she needed emergency surgery.",
    checked:"2026-12-29",
    source:{title:"Cauda Equina Syndrome", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/bodypart/back/cauda-equina-syndrome"},
    moreSources:[
      {title:"Back pain", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/back-pain/"},
      {title:"Sciatica", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sciatica/"},
      {title:"Massive Lumbar Disc Extrusion and Cauda Equina Syndrome in a Female Athlete Following Deadlift Training", host:"Case report, Cureus (2025)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12854390/"}
    ]
  },
  out_back_fever:{
    severity:'high',
    band:"Get medical care today. Fever and strong pain: emergency department",
    title:"Back pain with a fever, feeling ill, or a recent skin infection",
    symptoms:"Your back hurts, and you have a fever, chills, or sweats at night, or you feel ill. Or you had an infected wound or blister in the last weeks. The pain doesn't get better when you rest.",
    body:"Two infections can feel like this. One is in the kidneys. The other is in the spine, and it is rare. Germs can get into the blood through a small wound, even through a blister. A flu can make your back ache too, but you can't tell the difference at home.",
    action:"Get medical care today, also on a weekend. With a fever and strong back pain, or if you shiver hard, go to an emergency department now, because you may need an MRI scan.",
    unordered:true,
    steps:[
      "Call 911: you are confused or very sleepy, or it is hard to breathe.",
      "Go to an emergency department now: a leg gets weak or numb, you are numb between the legs, or you have trouble with pee or poop.",
      "You are pregnant, or you gave birth in the last year: go to an emergency department now.",
      "The fever went away again, but your back still hurts: get checked anyway.",
      "Tell the doctor about any infected blister, cut, or skin wound, an injection in the back, or a surgery in the last weeks. Also if you have diabetes, or inject drugs.",
      "It burns when you pee, or the pain is on one side under the ribs: say that too.",
      "Ask: \"Could this be an infection in my spine or my kidney?\"",
      "Back pain and weight loss for no reason, or you have had cancer: see a doctor this week, even with no fever."
    ],
    go:[
      {label:"Numb between the legs, a weak leg, or trouble with pee or poop", id:"out_back_danger"},
      {label:"It burns when I pee, or it hurts on one side", id:"out_kidney"},
      {label:"I was in a lake, a river, or mud in the last weeks", id:"out_swim_ill"}
    ],
    strength:"Good. The NHS, a German health institute, and a review (2024). The review says that doctors miss an infection in the spine at first in more than half of the cases, and that few people have all the signs. In one report (2021), a young rower had back pain, an infected heel blister, and a fever for only one day. Going to an emergency department with a fever and strong pain is our own careful rule.",
    checked:"2026-12-29",
    source:{title:"Low back pain: When should you see a doctor?", host:"InformedHealth.org, IQWiG (2025)", url:"https://www.informedhealth.org/low-back-pain-when-should-you-see-a-doctor.html"},
    moreSources:[
      {title:"Back pain", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/back-pain/"},
      {title:"A Clinical Review on Spinal Epidural Abscess", host:"HCA Healthcare Journal of Medicine (2024)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11404591"},
      {title:"Delayed diagnosis of osteodiscitis in an adolescent athlete", host:"Case report, Journal of the Canadian Chiropractic Association (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8791545"}
    ]
  },
  out_back_fall:{
    severity:'high',
    band:"Call 911 now",
    title:"Hard fall or hit, and your back hurts: keep still, and call 911",
    symptoms:"You fell hard, crashed, or were hit today. Your back or neck hurts a lot, or the bone in the middle hurts when it is touched.",
    body:"A bone in the spine may be broken. If you move, it can hurt the nerves inside. Something in the chest or belly may also be bleeding.",
    action:"Lie still, and call 911. Don't sit up to test it. Don't let anyone pull you up or carry you off, unless you are in danger where you are.",
    unordered:true,
    steps:[
      "Say it at once if a leg or an arm is numb or weak, or if you can't feel that you need to pee.",
      "Helping someone: ask them not to move. Hold the head still, in line with the body.",
      "Water, fire, traffic, or falling rocks: move them only as far as you must, with the head, neck, and back in one line.",
      "They throw up or can't breathe freely: roll them onto one side, with the head, neck, and back in one line.",
      "Keep warm. Put something under you if that works without twisting.",
      "Don't eat or drink."
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Hit the head too", id:"h_root"},
      {label:"Not responding, or bleeding a lot", id:"out_emergency"}
    ],
    strength:"Good for keeping still and calling: standard first aid, and the NHS for back pain after a serious accident. The question about the height of the fall is our own careful rule.",
    checked:"2026-12-29",
    source:{title:"Back pain", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/back-pain/"},
    moreSources:[
      {title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}
    ]
  },
  out_back_bone:{
    severity:'mid',
    band:"Stop running until a doctor has checked it",
    title:"Low back or buttock pain that comes back with running: possible stress fracture",
    symptoms:"Pain low in the back or deep in one buttock. It comes with running or jumping, and gets worse from week to week. It can hurt to stand on that leg, or to lean back. In a teenager, low back pain that comes with sport is enough.",
    body:"A bone at the bottom of your spine can have a small crack from too much load. In runners it can be the sacrum, the flat bone between the hips. In teenagers it is more often a small part of a bone in the lower spine. Both are often mistaken for a pulled muscle or a disc problem.",
    action:"Stop running and jumping today. See a doctor within a few days. Ask: \"Could this be a stress fracture of the sacrum or the lower spine?\"",
    unordered:true,
    steps:[
      "It hurts to walk: use crutches, or don't put weight on that leg. Get medical care today.",
      "Ask about an MRI. An X-ray often looks normal. In one report, even a first MRI missed it, because it didn't show the sacrum from the right side. Say exactly where it hurts.",
      "Don't hop on it to test it.",
      "Tell the doctor about a jump in training, missed periods, an earlier stress fracture, or if you had a baby in the last months.",
      "It usually heals with rest. That takes weeks to months. Go back to running only when a doctor says so."
    ],
    go:[
      {label:"Numb between the legs, a weak leg, or trouble with pee or poop", id:"out_back_danger"},
      {label:"It hurts in the groin or the front of the hip", id:"out_hip_bone"},
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"}
    ],
    prevention:"Add distance slowly, and eat enough for your training.",
    strength:"Limited. One review of 124 cases, mostly athletes and military or police recruits (2022), read as a summary, and single case reports. Not hopping on it is our own careful rule.",
    checked:"2026-12-29",
    source:{title:"Sacral stress fractures in athletes", host:"European Spine Journal (2022), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/34727235/"},
    moreSources:[
      {title:"Sacral stress fracture in an amateur rugby player", host:"Journal of Medical Case Reports (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5112619/"},
      {title:"Postpartum bilateral sacral stress fracture without osteoporosis", host:"Osteoporosis International (2021), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/33439310/"},
      {title:"Spondylolysis", host:"Nemours KidsHealth (2022)", url:"https://www.nemours.org/kidshealth/parents/articles/spondylolysis.html"}
    ]
  },
  out_back_sore:{
    severity:'low',
    band:"Keep moving gently",
    title:"Sore or stiff back, or pain down one leg, with no danger signs",
    symptoms:"Your low back is sore or stiff. It may have started after a long run, a heavy pack, or lifting. Or the pain runs from the buttock down one leg, with some tingling. You feel well, and you pee and poop as usual.",
    body:"Most back pain comes from muscles, joints, or a disc, and gets better by itself. Pain down one leg is often called sciatica: a nerve in the lower back is irritated. It takes longer, often weeks to a few months.",
    action:"Keep moving, and do your normal day as well as you can. Walk a little, several times a day. Staying in bed makes it slower. Leave out what makes the pain clearly worse, such as running or heavy lifting, for a few days.",
    unordered:true,
    steps:[
      "Go to an emergency department now: numb between the legs, trouble with pee or poop, both legs hurt or tingle, or a leg gets weak.",
      "Check for those signs every day while it hurts.",
      "Get medical care today: a fever, or the pain is severe and grows fast. Also if you have weak bones or take steroids, and it started suddenly. A bone may have cracked.",
      "You are over 60, and strong pain came suddenly: call 911. The big blood vessel in the belly may be tearing.",
      "Tingling, or one small numb spot on the leg that stays the same: see a doctor this week. It grows, or the leg gets weak: go now.",
      "Try heat, or a cold pack wrapped in a cloth. Use what feels better.",
      "Start running again with short, easy runs, once you can walk fast with no pain, or almost none.",
      "See a doctor: it isn't better after a few weeks, it wakes you at night, it is between your shoulder blades, or it comes back with each run.",
      "You are far out: drop weight from your pack, and take the easy way back."
    ],
    go:[
      {label:"Numb, weak, or trouble with pee or poop", id:"out_back_danger"},
      {label:"It gets worse with each run", id:"out_back_bone"},
      {label:"I have a fever, or I feel ill", id:"out_back_fever"}
    ],
    prevention:"Add distance, hills, and pack weight step by step.",
    strength:"Moderate for staying active instead of resting: a Cochrane overview of 31 reviews (2025), as reported by family doctors. When to run again is our own rule. The lines about weak bones and about one numb spot are common practice.",
    checked:"2026-12-29",
    source:{title:"Nonpharmacologic and Nonsurgical Treatment of Low Back Pain in Adults", host:"American Family Physician (2026)", url:"https://www.aafp.org/pubs/afp/issues/2026/0200/cochrane-low-back-pain.html"},
    moreSources:[
      {title:"Back pain", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/back-pain/"},
      {title:"Sciatica", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sciatica/"}
    ]
  },
  out_aorta:{
    severity:'high',
    band:"Call 911 now",
    title:"Sudden, very bad pain in the back or belly: call 911",
    symptoms:"The pain came in seconds or minutes, and it is one of the worst you have had. It can feel like ripping or tearing. You may feel faint, look pale, sweat, or have a fast heartbeat. It started with no fall and no wrong move.",
    body:"The biggest blood vessel in the body may be tearing. It runs in front of the spine, so it can feel like a bad back or a kidney stone. It is rare. It is more likely if you are 65 or older, a man, smoke or used to smoke, or have a parent, brother, or sister who had it. But other causes of pain like this are dangerous too.",
    action:"Call 911 now. Say: \"Sudden, very bad back pain\" or \"belly pain\", and that you feel faint, if you do. Lie down, and keep still.",
    unordered:true,
    steps:[
      "Don't drive yourself.",
      "Don't eat or drink. Don't take aspirin or ibuprofen for the pain.",
      "You could be pregnant: say that first. A pregnancy outside the womb can also bleed inside.",
      "Tell them if someone in your family had an aneurysm, or died suddenly.",
      "Numb between the legs, or a leg went weak: say that too.",
      "With someone who has this pain: stay with them. If they stop responding and don't breathe normally, start CPR."
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Not responding, or not breathing normally", id:"out_emergency"},
      {label:"Pressure in the chest", id:"out_chest_cardiac"}
    ],
    strength:"Good. Mayo Clinic (2025) for the signs and for who is at risk. Calling 911, lying still, and not eating are common practice.",
    checked:"2026-12-29",
    source:{title:"Abdominal aortic aneurysm", host:"Mayo Clinic (2025)", url:"https://www.mayoclinic.org/diseases-conditions/abdominal-aortic-aneurysm/symptoms-causes/syc-20350688"}
  },
  out_belly_bad:{
    severity:'high',
    band:"Emergency department now",
    title:"Strong belly pain that doesn't go away: go now",
    symptoms:"The pain started suddenly and is severe. Or it has grown for hours. Or it began near the belly button and moved low to the right. It doesn't stop when you stop moving. It may hurt more when you walk or cough. You may feel sick, not want to eat, have a fever, or look pale. Your belly may be hard or swollen.",
    body:"Many things can cause this. Some need surgery within hours: a swollen appendix, a twisted ovary, a twisted testicle, or a pregnancy in the wrong place. Nobody can tell them apart outdoors. Strong pain that doesn't stop is reason enough to go.",
    action:"Go to an emergency department now. Call 911 if you can't walk, feel faint, or look pale and sweaty. Outdoors, call for help now. Don't wait for the morning, because it can get worse in the night.",
    stepsTitle:"What to do, and what to tell them",
    steps:[
      {when:"You could be pregnant, even with birth control, or your last period was late, missed, or strange:", do:"call 911, and say that first. A pregnancy outside the womb can bleed inside."},
      {when:"You have testicles:", do:"check them. The pain can be in the belly although the problem is in a testicle. If one is sore or swollen, it needs surgery within hours."},
      {when:"Low on one side, sudden, and you have ovaries:", do:"it can be a twisted ovary. It can come and go. Go now, also when it eases."},
      {when:"You were hit or kicked in the belly in the last weeks:", do:"call 911."},
      {when:"It came in seconds, like ripping or tearing, or you are over 60 and it came suddenly:", do:"call 911. The big blood vessel in the belly may be tearing."},
      {when:"You have mono (glandular fever), or had it in the last 2 months:", do:"call 911. The spleen can tear, even with no hit."},
      {when:"High in the mountains:", do:"strong belly pain isn't altitude sickness. Go down, and get help."},
      {when:"While you wait:", do:"lie in the way that hurts least. Don't eat. Don't drink, except small sips of water if help is hours away. Don't take ibuprofen, naproxen, or aspirin. Write down when it started and where it is."},
      {when:"With someone who has this pain:", do:"check them again every 15 minutes. Paler, a faster pulse, or more pain means: call again, and say so."}
    ],
    go:[
      {label:"I'm pregnant, or I could be", id:"preg_root"},
      {label:"A testicle hurts", id:"out_testicle"},
      {label:"I was hit, or fell hard, in the last weeks", id:"out_hit_later"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Good for when to go (NHS and Cleveland Clinic). In a teaching case from a wilderness medicine school, a river guide had belly pain for 36 hours, and it was a pregnancy outside the womb. Checking every 15 minutes, not eating, and the lines about mono and altitude are common medical knowledge.",
    checked:"2026-12-29",
    source:{title:"Stomach ache", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/stomach-ache/"},
    moreSources:[
      {title:"Symptoms & Causes of Appendicitis", host:"National Institute of Diabetes and Digestive and Kidney Diseases (2021)", url:"https://www.niddk.nih.gov/health-information/digestive-diseases/appendicitis/symptoms-causes"},
      {title:"Abdominal aortic aneurysm", host:"Mayo Clinic (2025)", url:"https://www.mayoclinic.org/diseases-conditions/abdominal-aortic-aneurysm/symptoms-causes/syc-20350688"},
      {title:"Ovarian Torsion", host:"Cleveland Clinic (2024)", url:"https://my.clevelandclinic.org/health/diseases/ovarian-torsion"},
      {title:"Ectopic pregnancy: symptoms", host:"NHS (2022)", url:"https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/"},
      {title:"Abdominal pain on a rafting trip (teaching case)", host:"Wilderness Medical Associates", url:"https://www.wildmed.com/wp-content/uploads/2022/05/38.-ABD-Pain-Rafting.pdf"}
    ]
  },
  out_preg_danger:{
    severity:'high',
    band:"Get emergency care now",
    title:"Pregnant, could be, or gave birth in the last year, with a danger sign",
    symptoms:"Strong belly pain, or pain under the ribs, mostly on the right. Pain in the tip of the shoulder. Bleeding that soaks a pad, or any bleeding after about week 20. Fainting, or dizziness that doesn't go away. A racing heart, trouble breathing, or chest pain. A bad headache, or you see badly. A very puffy face or hands. A fever. The baby moves less. You fell on your belly, or something hit it.",
    body:"Some problems in pregnancy, and in the year after, can kill within hours. Early on, a pregnancy outside the womb can bleed inside. It can feel like cramps, like a pulled muscle, or like an upset stomach. Later, and after the birth, it can be very high blood pressure, a blood clot, bleeding, or an infection.",
    action:"Stop. Call 911 for strong belly pain, shoulder pain, heavy bleeding, fainting, a seizure, chest pain, or trouble breathing. For any other sign on this page, go to an emergency department or a labor and delivery unit now.",
    stepsTitle:"Say this first: \"I'm pregnant\", \"I could be pregnant\", or \"I gave birth\", and when",
    steps:[
      {when:"Belly pain or dizziness, and your period was late, missed, or strange:", do:"treat it like a pregnancy until a test shows that it isn't. This is true with birth control too."},
      {when:"You got an injection or pills for a pregnancy in the wrong place:", do:"it can still tear and bleed. Strong pain or dizziness isn't just the medicine. Call 911."},
      {when:"Faint, pale, or sweaty:", do:"lie down. In the second half of pregnancy, lie on your left side. Don't drive. Don't go to sleep and wait."},
      {when:"Headache that is very bad or won't stop, spots or blurry sight, a very puffy face or hands, or pain under the right ribs:", do:"it can be dangerous blood pressure, also in the weeks after the birth. Don't blame the run or the heat."},
      {when:"One leg is swollen and sore, or you are suddenly out of breath:", do:"it can be a blood clot."},
      {when:"A fever of 100.4°F (38°C) or more:", do:"go now, during pregnancy and after the birth."},
      {when:"You fell on your belly, or something hit it, or you were in a crash:", do:"after about week 20, go to a labor and delivery unit now, even if nothing hurts. They need to watch the baby for some hours. Before week 20, call now."},
      {when:"Any bleeding after about week 20:", do:"call your labor unit now, and go there."},
      {when:"The baby moves less, water leaks, or tightenings come again and again before week 37:", do:"call your labor unit while you go there."},
      {when:"You think about hurting yourself or your baby:", do:"call or text 988 (US) now. You can also call or text 1-833-852-6262, the US line for mothers."}
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Not breathing normally, or not responding", id:"out_emergency"},
      {label:"Bleeding from a wound", id:"out_bleeding"}
    ],
    strength:"Strong agreement among experts. The signs come from the CDC, the NHS, and Mayo Clinic. The advice after a fall comes from family doctors (2014). Lying on the left side is standard first aid in later pregnancy.",
    checked:"2026-12-29",
    source:{title:"Urgent Maternal Warning Signs and Symptoms", host:"CDC (2024)", url:"https://www.cdc.gov/hearher/maternal-warning-signs/"},
    moreSources:[
      {title:"Ectopic pregnancy: symptoms", host:"NHS (2022)", url:"https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/"},
      {title:"Vaginal bleeding in pregnancy", host:"NHS (2026)", url:"https://www.nhs.uk/pregnancy/common-symptoms/vaginal-bleeding"},
      {title:"Preeclampsia", host:"Mayo Clinic (2022)", url:"https://www.mayoclinic.org/diseases-conditions/preeclampsia/symptoms-causes/syc-20355745"},
      {title:"Trauma in Pregnancy: Assessment, Management, and Prevention", host:"American Family Physician (2014)", url:"https://www.aafp.org/pubs/afp/issues/2014/1115/p717.html"},
      {title:"National Maternal Mental Health Hotline", host:"US Health Resources and Services Administration", url:"https://mchb.hrsa.gov/national-maternal-mental-health-hotline/faq"}
    ]
  },
  out_preg_call:{
    severity:'mid',
    band:"Call today",
    title:"Pregnant, or could be: light bleeding, mild pain, or something that isn't right",
    symptoms:"Spots of blood, or light bleeding. Mild cramps or a mild ache. Or something feels different from other days. You have none of the danger signs.",
    body:"Light bleeding is common early in pregnancy, and often the pregnancy goes on well. It can also be the first sign of a problem that needs care. Only an examination can show which one it is.",
    action:"Stop running for today. Call your doctor, midwife, or maternity unit today, also if the bleeding stopped. If you can't reach anyone, call a nurse line or an urgent care clinic.",
    unordered:true,
    steps:[
      "Call 911: strong belly pain, pain in the tip of the shoulder, you feel faint, or the bleeding soaks a pad.",
      "After about week 20, any bleeding, a fall on the belly, or a hit to it: call your labor unit now, and go there.",
      "Not sure that you are pregnant? Take a test today. The test is positive, and you have pain or bleeding: get examined today. A call isn't enough.",
      "You don't have a doctor for this pregnancy yet: say \"I'm pregnant and I'm bleeding\" when you call. Then they know that it can't wait.",
      "Bleeding comes back during or after runs: don't run until you have been examined, even if a blood test was normal. Ask for an ultrasound.",
      "It burns when you pee: tell them. An infection needs treatment soon in pregnancy.",
      "Use a pad, not a tampon, so that you can see how much blood there is.",
      "Before week 20, you fell on your belly or something hit it: call now, even if nothing hurts."
    ],
    go:[
      {label:"Strong pain, a lot of blood, or I feel faint", id:"out_preg_danger"},
      {label:"How to run while pregnant", id:"out_preg_run"}
    ],
    strength:"Good. NHS advice (2026). The lines about running, the tampon, and a fall are common practice. That light bleeding often ends well is common medical knowledge. One runner wrote that she bled during and after runs, and her blood tests were normal. Ultrasounds then found a serious problem.",
    checked:"2026-12-29",
    source:{title:"Vaginal bleeding in pregnancy", host:"NHS (2026)", url:"https://www.nhs.uk/pregnancy/common-symptoms/vaginal-bleeding"},
    moreSources:[
      {title:"Urinary tract infections (UTIs)", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/urinary-tract-infections-utis/"},
      {title:"Pregnancy Loss and Ultrarunning", host:"UltraRunning Magazine (a runner's own report)", url:"https://ultrarunning.com/featured/pregnancy-loss-and-ultrarunning/"}
    ]
  },
  out_preg_run:{
    severity:'low',
    band:"Ask your doctor or midwife first",
    title:"Running and training while pregnant",
    body:"For most healthy pregnancies, exercise is good for you and the baby. If you ran before, you can usually go on. A few health problems in pregnancy make it unsafe, so ask first.",
    action:"Ask your doctor or midwife: \"Is it safe for me to keep running?\" Then go by how you feel, not by pace or a plan. You should be able to talk while you run.",
    unordered:true,
    steps:[
      "Stop, and get help now: bleeding, water leaking, belly pain or regular tightenings, chest pain, you feel faint, a bad headache, the baby moves less, or a swollen, sore calf. Stop too if you are short of breath before you start.",
      "Stay cool. Don't run in the heat of the day. Carry more water than you usually do, and turn back early.",
      "Eat before you go. Running on an empty stomach can make you faint.",
      "Your balance changes. Choose easy ground. Don't do what can end in a hard fall or a hit to the belly: technical trails, mountain biking, skiing, contact sports.",
      "No scuba diving.",
      "You didn't run before: don't start now. Walk, swim, or cycle indoors.",
      "High in the mountains, or a long race: talk it through with your doctor first. There is little research.",
      "Run with someone, or tell someone your route. Carry a phone."
    ],
    go:[
      {label:"I have a sign that worries me", id:"preg_root"},
      {label:"Running after the birth", id:"out_postpartum_run"}
    ],
    strength:"Good for exercise in a healthy pregnancy (Canadian guideline, 2019, read as a summary). Weak for long races, heat, and high places: hardly studied. How hard is too hard isn't known.",
    checked:"2026-12-29",
    source:{title:"2019 Canadian guideline for physical activity throughout pregnancy", host:"British Journal of Sports Medicine (2018), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/30337460/"},
    moreSources:[
      {title:"Exercise in pregnancy", host:"NHS (2026)", url:"https://www.nhs.uk/pregnancy/keeping-well/exercise/"},
      {title:"Guidelines for Physical Activity during Pregnancy: Comparisons From Around the World (signs to stop)", host:"American Journal of Lifestyle Medicine (2014)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4206837/table/T5"}
    ]
  },
  out_postpartum_run:{
    severity:'low',
    band:"Build up slowly. There is no fixed date",
    title:"Running after a birth",
    body:"The muscles and tissue that hold up your bladder, womb, and bowel need time to heal. This is true after a birth through the vagina and after a C-section. Running puts much more load on them than walking.",
    action:"Rest and walk first, for at least 3 weeks. After that, your body decides when. A well-known guideline (2019) says to wait 3 months. A newer group of experts (2024) says to decide person by person. See a pelvic floor physical therapist before your first run if you can. After a C-section, ask your doctor first.",
    unordered:true,
    steps:[
      "Ready to try: you can walk for 30 minutes, jog on the spot for 1 minute, and hop 10 times on each leg, with no pain, no leaking, and no heavy feeling. Don't try the hops if your low back, buttock, or groin hurts.",
      "Start with short runs and walk breaks. Add a little each week.",
      "Stop, and see a pelvic floor physical therapist: you leak pee or poop, or something feels heavy, or like it bulges in the vagina.",
      "Pain low in the back, the buttock, or the groin that gets worse when you run or walk: stop, and get it checked. Bones can crack more easily in the months after a birth.",
      "Get help now: heavy bleeding, a fever, a bad headache, chest pain, trouble breathing, or a sore, swollen leg. These can come up to a year after the birth.",
      "You breastfeed: eat and drink more than usual, and feed or pump before you run. It is more comfortable."
    ],
    go:[
      {label:"I have a danger sign", id:"out_preg_danger"},
      {label:"I leak pee, or something feels heavy", id:"out_leak"},
      {label:"Low back or buttock pain that gets worse", id:"out_back_bone"}
    ],
    strength:"Weak. The 3 months and the tests are the opinion of the physical therapists who wrote the 2019 guideline. The 3 weeks and deciding person by person are the opinion of 118 experts (2024), read as a summary. We found no trial that tested them. The line about breastfeeding is common advice.",
    checked:"2026-12-29",
    source:{title:"Returning to running postnatal", host:"Goom, Donnelly and Brockwell (2019)", url:"https://athleticsni.org/download/files/Returning_to_running_postnatal_guideline_for_medical_health_and_fitness_professionals_managing_this_population.05.pdf"},
    moreSources:[
      {title:"Clinical and exercise professional opinion of return-to-running readiness after childbirth", host:"British Journal of Sports Medicine (2024), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/38148108/"},
      {title:"Urgent Maternal Warning Signs and Symptoms", host:"CDC (2024)", url:"https://www.cdc.gov/hearher/maternal-warning-signs/"},
      {title:"Postpartum bilateral sacral stress fracture without osteoporosis", host:"Osteoporosis International (2021), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/33439310/"}
    ]
  },
  out_preg_back:{
    severity:'mid',
    band:"Check a few things first",
    title:"Back pain while pregnant, or in the year after a birth",
    symptoms:"Your low back, a buttock, or the back of the pelvis aches. You have none of the danger signs.",
    body:"Back pain is very common in pregnancy and after a birth, and mostly harmless. But a few things can hide behind it: early labor, a kidney infection, or a small crack in a bone at the bottom of the spine. Very early on, it can be a pregnancy outside the womb.",
    action:"Pregnant, and the pain is new, comes in waves, or is only on one side: call your doctor or midwife today. If it is an ache you know, or it is just sore after a birth, keep moving gently, and leave out running until it is better.",
    unordered:true,
    steps:[
      "Early in pregnancy, or not sure that you are pregnant, with strong or one-sided pain, shoulder pain, or you feel faint: call 911.",
      "Go to a labor and delivery unit now: before week 37, the pain comes and goes in a pattern, or your belly gets tight with it.",
      "Go to an emergency department now: a fever or chills, or numb between the legs, a weak leg, or new trouble with pee or poop.",
      "Low in the back or a buttock, and worse when you stand on one leg, walk, or run: stop running. Ask about a stress fracture. It can come late in pregnancy and in the months after a birth.",
      "It burns when you pee: call today."
    ],
    go:[
      {label:"I have a danger sign", id:"out_preg_danger"},
      {label:"Numb, weak, or trouble with pee or poop", id:"out_back_danger"},
      {label:"It gets worse when I run or walk", id:"out_back_bone"}
    ],
    strength:"Moderate. The CDC for the danger signs, and one review of case reports for the crack in the bone (2021), read as a summary. That back pain is common, and the line about pain in a pattern, are common medical knowledge.",
    checked:"2026-12-29",
    source:{title:"Urgent Maternal Warning Signs and Symptoms", host:"CDC (2024)", url:"https://www.cdc.gov/hearher/maternal-warning-signs/"},
    moreSources:[
      {title:"Postpartum bilateral sacral stress fracture without osteoporosis", host:"Osteoporosis International (2021), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/33439310/"}
    ]
  },
  out_period_heavy:{
    severity:'mid',
    band:"Check how much you bleed",
    title:"Very heavy period, or bleeding between periods",
    symptoms:"You soak a pad or a tampon in an hour or less. You need two at once, or pass clots bigger than a quarter. It lasts longer than 7 days. Or you bleed between periods or after menopause.",
    body:"Losing a lot of blood can make you faint now. Over months it can empty your iron, and that makes you slow, tired, and short of breath on runs. There is often a cause that can be treated.",
    action:"If you soak a pad or a tampon every hour for more than 2 hours, stop running and get medical care today. Call 911 if you feel faint, look pale and sweaty, or have trouble breathing.",
    unordered:true,
    steps:[
      "You could be pregnant, even with birth control, or you gave birth in the last year: this much bleeding is an emergency. Call 911.",
      "Out on a trail: sit or lie down when you feel dizzy. Don't go on alone.",
      "Tell the doctor if you take blood thinners or aspirin. Don't take aspirin for the cramps.",
      "It is like this every month: see a doctor soon. Ask for a blood count and an iron test (ferritin), and if you could have a bleeding disorder.",
      "Bleeding after menopause always needs a doctor, even one spot."
    ],
    go:[
      {label:"I'm pregnant, or I could be", id:"preg_root"},
      {label:"Strong pain that doesn't stop", id:"out_belly_bad"}
    ],
    strength:"Good. CDC (2024) and Mayo Clinic (2026). Which blood tests to ask for, and not taking aspirin, are common practice.",
    checked:"2026-12-29",
    source:{title:"About Heavy Menstrual Bleeding", host:"CDC (2024)", url:"https://cdc.gov/female-blood-disorders/about/heavy-menstrual-bleeding.html"},
    moreSources:[
      {title:"Heavy menstrual bleeding", host:"Mayo Clinic (2026)", url:"https://mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829"}
    ]
  },
  out_period_cramps:{
    severity:'low',
    title:"Period cramps, and running on your period",
    symptoms:"Cramps low in the belly, the back, or the thighs, around the start of your period. They feel like the cramps you know.",
    body:"You can run and race on your period. On average, studies find almost no change in performance. But people differ a lot, so what you feel counts more than the average.",
    action:"Easy movement and heat often help. Run if you want to. Make it easier or shorter if it feels bad. A day off costs you nothing.",
    unordered:true,
    steps:[
      "Get care now: the pain is sudden and strong, or only on one side, or much worse than your normal cramps.",
      "Get care today: pain with a fever, or a discharge that smells bad.",
      "Take care with ibuprofen or naproxen before or during a long run. They can hurt the kidneys and the gut. Ask a pharmacist what you can take.",
      "Put pads or tampons in your drop bag and your pack, and a small bag for the used ones. Change a tampon after 8 hours at the latest, also in a race. Empty a cup as often as its package says.",
      "Write down for 3 months when your period comes and how you run. Then you know what is normal for you.",
      "See a doctor: cramps stop you from doing your normal day, they get worse from month to month, or it hurts to pee, poop, or have sex. This isn't something you have to live with."
    ],
    go:[
      {label:"Sudden, strong, or only on one side", id:"out_belly_bad"},
      {label:"I bleed a lot", id:"out_period_heavy"},
      {label:"I'm pregnant, or I could be", id:"preg_root"}
    ],
    strength:"Good for cramps (NHS, 2026). For performance: 78 studies (2020), but most of them were weak. The tampon limit comes from the FDA (2026). Writing it down, and the line about a fever, are common advice.",
    checked:"2026-12-29",
    source:{title:"Period pain", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/period-pain/"},
    moreSources:[
      {title:"The Facts on Tampons, and How to Use Them Safely", host:"US Food and Drug Administration (2026)", url:"https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely"},
      {title:"The Effects of Menstrual Cycle Phase on Exercise Performance in Eumenorrheic Women", host:"Sports Medicine (2020)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7497427/"},
      {title:"Ibuprofen versus placebo effect on acute kidney injury in ultramarathons: a randomised controlled trial", host:"Emergency Medicine Journal (2017), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/28679502/"}
    ]
  },
  out_period_late:{
    severity:'mid',
    band:"Take a test, then see a doctor",
    title:"My period is late, or has stopped",
    symptoms:"Your period didn't come when you expected it, or you haven't had one for months. You feel well otherwise.",
    body:"Pregnancy is a common reason. It can happen with birth control too. In athletes, another common reason is not eating enough for the training. A period that stops is not a sign of being fit. It means that your bones may be losing strength.",
    action:"Take a pregnancy test today if there is any chance. If it is negative and your period still doesn't come, test again after a week. See a doctor if you miss 3 periods in a row.",
    unordered:true,
    steps:[
      "Call 911: a late period and strong belly pain, pain in the tip of the shoulder, or you feel faint.",
      "You train a lot, or you eat little: don't wait for 3 months. Eat more now, and see a doctor who knows athletes.",
      "Pain in one spot on a bone: stop running until it is checked.",
      "Some birth control stops periods. That is a normal effect. But then your period can't warn you that you eat too little.",
      "Your first period hasn't come by age 15: see a doctor."
    ],
    go:[
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"},
      {label:"The test is positive, or I feel ill", id:"preg_root"},
      {label:"Pain in one spot on a bone", id:"stress-fracture"}
    ],
    strength:"Good. The NHS (2026) and an expert group of the Olympic Committee (2023). Testing again after a week, and that birth control can hide the warning, are common medical knowledge.",
    checked:"2026-12-29",
    source:{title:"Missed or late periods", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/missed-or-late-periods/"},
    moreSources:[
      {title:"2023 International Olympic Committee's (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs)", host:"British Journal of Sports Medicine (2023)", url:"https://bjsm.bmj.com/content/57/17/1073"}
    ]
  },
  out_tss:{
    severity:'high',
    band:"Emergency department now",
    title:"Suddenly ill with a fever while using a tampon or a cup",
    symptoms:"A sudden fever or chills, aching muscles, and a rash like sunburn or sandpaper. You may throw up, have diarrhea, or feel dizzy or confused.",
    body:"This can be toxic shock syndrome. Germs make a poison that gets into the blood. It is rare, but it gets worse within hours. It can also start from a wound, a burn, or a blister, in anyone. In a race it is easy to mistake for heat or a stomach bug.",
    action:"Take out the tampon or the cup now. Go to an emergency department. Say: \"I had a tampon in, and I suddenly got a fever.\" Call 911 if you are confused, faint, or it is hard to breathe, or if your skin or lips look blue, gray, or blotchy.",
    unordered:true,
    steps:[
      "Don't wait for the rash. It can come late, or be hard to see on brown or black skin.",
      "Don't put in a new tampon. Use a pad.",
      "Don't drive yourself."
    ],
    go:[
      {label:"Confused, on a hot day or after hard effort", id:"out_heat_stroke"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    prevention:"Wash your hands first. Change a tampon after 8 hours at the latest, and use the lowest absorbency you need. On a long run, use a pad or period underwear if you can't change it.",
    strength:"Good. The NHS and the FDA. Not waiting for the rash is our own careful rule.",
    checked:"2026-12-29",
    source:{title:"Toxic shock syndrome", host:"NHS (2023)", url:"https://www.nhs.uk/conditions/toxic-shock-syndrome/"},
    moreSources:[
      {title:"The Facts on Tampons, and How to Use Them Safely", host:"US Food and Drug Administration (2026)", url:"https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely"}
    ]
  },
  out_cant_pee:{
    severity:'high',
    band:"Emergency department now",
    title:"I need to pee, but I can't",
    symptoms:"Your bladder feels full or hurts, and nothing comes out, or only drops. Your lower belly may be swollen and sore.",
    body:"Something blocks the way out, or the nerves to the bladder don't work. The bladder can be damaged if it is stretched for too long, and this can become life-threatening. It is different from having nothing to pee because you are dried out.",
    action:"Go to an emergency department now. Don't wait until morning.",
    unordered:true,
    steps:[
      "Your back hurts, a leg is weak, or you are numb between the legs: say that first. It can be a pressed nerve in the spine, and that is urgent.",
      "Stop drinking. More water only fills the bladder more.",
      "Take a list of your medicines. Some for colds and allergies can cause this, and also some strong painkillers.",
      "It started after a crash or a blow between the legs, such as on a bike: don't press or force it. Tell them."
    ],
    go:[
      {label:"My back hurts, or I'm numb between the legs", id:"out_back_danger"},
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"I don't feel full. I just pee very little after a long effort", id:"rhabdomyolysis"}
    ],
    strength:"Good. A US government health institute (2019). Not drinking more is common practice.",
    checked:"2026-12-29",
    source:{title:"Symptoms & Causes of Urinary Retention", host:"National Institute of Diabetes and Digestive and Kidney Diseases (2019)", url:"https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-retention/symptoms-causes"}
  },
  out_kidney:{
    severity:'high',
    band:"Get medical care today. With a fever: emergency department now",
    title:"Strong pain in your side or back, or a fever with pee trouble: kidney infection or kidney stone",
    symptoms:"Infection: pain in your side or in the back, just under the ribs, with a fever or chills. You may throw up. It may burn when you pee. Stone: very strong pain in your side or back that comes in waves, and can run down to the groin. You can't find a way to sit or lie still.",
    body:"An infection can move from the bladder up to the kidneys, and from there into the blood. A stone can block the way out of a kidney. A stone together with a fever is the most dangerous mix.",
    action:"Stop running, and get medical care today. Go to an emergency department now if you have both pain and a fever or chills, if you can't keep fluids down, if the pain is very bad, if you haven't peed all day, or if you are pregnant or have only one kidney.",
    unordered:true,
    steps:[
      "Call 911: confused, very sleepy, or it is hard to speak.",
      "Call 911: you are over 60, and the pain came suddenly, or you feel faint. The big blood vessel in the belly may be tearing. It can feel like a kidney stone.",
      "You could be pregnant: say that first. A pregnancy outside the womb can feel like this too.",
      "It started after a long effort, and your pee is brown or like cola: say that too. It can be muscle breakdown.",
      "Drink when you are thirsty. Don't try to flush it out with a lot of water during or after a long effort.",
      "Don't take ibuprofen, naproxen, or aspirin for this until a doctor says so. They can harm the kidneys.",
      "A testicle hurts too: that needs a check within hours. Tap that button.",
      "Far out: call for help early. This pain can stop you from walking."
    ],
    go:[
      {label:"I'm pregnant, or I could be", id:"preg_root"},
      {label:"A testicle hurts", id:"out_testicle"},
      {label:"I can't pee at all", id:"out_cant_pee"},
      {label:"My pee is brown, or like cola", id:"rhabdomyolysis"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Good. NHS advice on kidney infections (2025) and kidney stones (2026). The NHS says to see a doctor urgently for a fever with side pain. Going to an emergency department for it is our own careful rule. For a stone with a fever, or with one kidney, it is common practice.",
    checked:"2026-12-29",
    source:{title:"Kidney infection", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/kidney-infection/"},
    moreSources:[
      {title:"Kidney stones", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/kidney-stones/"},
      {title:"Abdominal aortic aneurysm", host:"Mayo Clinic (2025)", url:"https://www.mayoclinic.org/diseases-conditions/abdominal-aortic-aneurysm/symptoms-causes/syc-20350688"},
      {title:"Ibuprofen versus placebo effect on acute kidney injury in ultramarathons: a randomised controlled trial", host:"Emergency Medicine Journal (2017), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/28679502/"}
    ]
  },
  out_uti:{
    severity:'mid',
    band:"See a doctor or a clinic in the next day or two",
    title:"It burns when I pee, or I need to go all the time",
    symptoms:"Burning or stinging when you pee. You need to pee often or suddenly, and little comes out. Cloudy pee. A mild ache low in the belly. No fever, and no pain in your side or back.",
    body:"This is most often an infection in the bladder. After a long run it can also come from skin that is rubbed raw, or from very dark pee. Those should get better within a day.",
    action:"Call a doctor or a clinic today or tomorrow. You may need antibiotics. Rest until it is better.",
    unordered:true,
    steps:[
      "Get care today: you are pregnant, you have a penis, you have diabetes or a weak immune system, you are over 65, you see blood, or it comes back again and again.",
      "Go to an emergency department: a fever or chills, or you keep throwing up. The infection may be in the kidneys.",
      "Drink when you are thirsty. Don't force down a lot of water.",
      "Leave out coffee, alcohol, and fruit juice until it is better.",
      "You get antibiotics: take all of them. Tell the doctor that you run. Some antibiotics can hurt the tendons, so ask about that.",
      "You have a new partner, or a discharge: ask for a test for sexually transmitted infections too.",
      "It burns only on the skin: wash with water, dry it, and put on petroleum jelly."
    ],
    go:[
      {label:"Fever, or pain in my side or back", id:"out_kidney"},
      {label:"My pee is red or pink", id:"out_pee_blood"},
      {label:"The skin is rubbed raw", id:"chafing"},
      {label:"I'm pregnant, or I could be", id:"preg_root"}
    ],
    strength:"Good. NHS advice (2025). The lines about raw skin, dark pee, sexually transmitted infections, and tendons are common medical knowledge. The one day is our own limit.",
    checked:"2026-12-29",
    source:{title:"Urinary tract infections (UTIs)", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/urinary-tract-infections-utis/"}
  },
  out_pee_blood:{
    severity:'mid',
    band:"Get checked, even if it goes away",
    title:"Red or pink pee, and my muscles feel normal",
    symptoms:"Your pee is red or pink, or has small clots. Your muscles aren't very sore, swollen, or weak. It may come after runs and clear up within a day or two.",
    body:"Running can cause a little bleeding in the bladder, and it often stops with rest. But you can't tell this from a stone, an infection, or a tumor. All of them can bleed only after runs. So \"it's just from running\" is what a doctor says after the tests, not before.",
    action:"Stop running until it is clear again. Call a doctor today, and get your pee tested within a few days, also if it has cleared up.",
    unordered:true,
    steps:[
      "Go to an emergency department today: it looks brown or like cola, your muscles hurt a lot, or it came after an effort that was very long, very hot, or much harder than you are used to. That can be muscle breakdown.",
      "Go to an emergency department now: you were hit or fell on your side, back, or belly. Or there are big clots, you can't pee, you feel faint, or you have a fever or strong pain.",
      "Take a photo of the color. Write down how far you ran, and when it started and stopped.",
      "It has happened more than once, or it burns too: say so. Ask for more than one test. Someone should look at the kidneys and the bladder.",
      "You have an IUD, or had one that nobody could find: tell the doctor.",
      "You ate beets, or take a medicine that can color the pee: if you aren't sure, get it tested.",
      "You take blood thinners: you still need the tests.",
      "It could be from your period: test again after it ends."
    ],
    go:[
      {label:"Brown or like cola, or my muscles hurt a lot", id:"rhabdomyolysis"},
      {label:"Fever, or strong pain in my side or back", id:"out_kidney"},
      {label:"I can't pee", id:"out_cant_pee"},
      {label:"I'm pregnant, or I could be", id:"preg_root"}
    ],
    prevention:"Some doctors suggest not to start a run with a completely empty bladder. This isn't proven.",
    strength:"Good for getting every case of blood checked (NHS, 2026). In one report (2012), a woman had red pee after 5 to 10 km runs for 4 months. The cause was an IUD that had moved into her bladder. We have no source for the empty bladder advice, and the line about blood thinners is common practice.",
    checked:"2026-12-29",
    source:{title:"Blood in urine", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/blood-in-urine"},
    moreSources:[
      {title:"Exercise-Induced Hematuria as the Main Manifestation of Migration of Intrauterine Contraceptive Device into the Bladder", host:"Case Reports in Urology (2012)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3523576/"}
    ]
  },
  out_testicle:{
    severity:'high',
    band:"Emergency department now",
    title:"Sudden or strong pain in a testicle: go now",
    symptoms:"Strong pain in one testicle, often sudden, also at night. It may be swollen, or sit higher than usual. You may feel sick or throw up. Sometimes only the lower belly or the groin hurts.",
    body:"The testicle may have twisted on its cord, so that no blood gets in. Doctors call it testicular torsion. It is most common in teenagers, but it can happen at any age, with or without sport. Within about 6 hours, surgeons can save it in most cases. The chance falls with each hour. Go even if it has been a day or more.",
    action:"Go to an emergency department now, also at night. Don't wait to see if it gets better. Say: \"Sudden testicle pain\", and the time it started.",
    unordered:true,
    steps:[
      "Go even if the pain stopped by itself. It can twist again.",
      "Go if new pain has lasted more than an hour, or doesn't stop when you rest.",
      "Don't eat, because you may need surgery. Don't drink, except small sips of water if help is hours away.",
      "Far out: call for help now, and give the time it started. A helicopter can save hours.",
      "A teenager may only say that the belly hurts. Ask directly about the testicles.",
      "Only a mild ache or a lump, for days: see a doctor this week."
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Numb between the legs, with back pain or trouble peeing", id:"out_back_danger"}
    ],
    strength:"Strong. The American Academy of Pediatrics (2025) and the NHS (2025). Not eating, and calling for a helicopter, are common practice.",
    checked:"2026-12-29",
    source:{title:"Testicle Pain & Testicular Torsion: Why It's an Emergency", host:"American Academy of Pediatrics (2025)", url:"https://www.healthychildren.org/English/health-issues/conditions/genitourinary-tract/pages/Testicular-Torsion.aspx"},
    moreSources:[
      {title:"Testicle pain", host:"NHS (2025)", url:"https://www.nhs.uk/symptoms/testicle-pain"}
    ]
  },
  out_genital_mild:{
    severity:'mid',
    band:"See a doctor this week",
    title:"A mild ache, a lump, or a sore spot around the genitals",
    symptoms:"A mild ache, a lump, a swelling that came slowly, a sore, or a discharge. The pain isn't strong, and it didn't start suddenly.",
    body:"Many things can cause this, and most can be treated. A lump in a testicle must always be checked, because it can be a cancer that is easy to cure early.",
    action:"See a doctor this week. You can say \"I have a problem in the genital area\", and tell the rest in the room.",
    unordered:true,
    steps:[
      "Go to an emergency department now: sudden or strong pain in a testicle, or new pain in a testicle that hasn't stopped after an hour.",
      "Go to an emergency department now: a lump in the groin that hurts and can't be pushed back, or you also throw up.",
      "Get care today: a fever, or skin that is red, hot, and spreading.",
      "A sore, a discharge, or a new partner: ask for a test for sexually transmitted infections."
    ],
    go:[
      {label:"Strong or sudden pain in a testicle", id:"out_testicle"},
      {label:"It burns when I pee", id:"out_uti"},
      {label:"The skin is rubbed raw", id:"chafing"}
    ],
    strength:"Good for testicles (NHS, 2025). The rest is common medical knowledge.",
    checked:"2026-12-29",
    source:{title:"Testicle pain", host:"NHS (2025)", url:"https://www.nhs.uk/symptoms/testicle-pain"}
  },
  out_leak:{
    severity:'low',
    band:"Common, and it can be treated",
    title:"I leak pee when I run, or something feels heavy down there",
    symptoms:"Some pee comes out when you run, jump, cough, or go downhill. Or you feel something heavy, or like a bulge, in the vagina.",
    body:"This is very common. In one survey, more than 1 in 3 women who run leaked. It also happens to people who never had a baby, and to men, for example after prostate surgery. The muscles at the bottom of the pelvis can't hold against the impact. It isn't something you have to accept.",
    action:"Start pelvic floor exercises. They work: in studies, about 3 in 4 women who did them leaked less or not at all. See a pelvic floor physical therapist, because many people do them wrong at first.",
    unordered:true,
    steps:[
      "How: squeeze as if you hold back pee and gas at the same time. Hold for a few seconds, then let go fully. Keep breathing. Do it several times a day, for at least 3 months.",
      "Don't practice while you pee.",
      "Until it is better: run on flatter ground, take shorter runs, and wear a pad. You don't have to stop running.",
      "Don't drink less to stay dry. It makes your pee stronger, and that irritates the bladder.",
      "See a doctor: you feel a bulge, you leak poop, it burns, or you see blood.",
      "Go to an emergency department now: the leaking is new, and your back hurts, a leg is weak, or you are numb between the legs."
    ],
    go:[
      {label:"It is new, and I have back pain or numbness", id:"out_back_danger"},
      {label:"It burns when I pee", id:"out_uti"},
      {label:"I gave birth in the last year", id:"out_postpartum_run"}
    ],
    strength:"Good for women with this kind of leaking: 31 trials (2018), read as a summary. They weren't done with runners. The 3 in 4 comes from 3 of the trials, with 242 women. Without the exercises it was about 1 in 10. The number for runners comes from an online survey (2021), so it may be too high.",
    checked:"2026-12-29",
    source:{title:"Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women", host:"Cochrane Database of Systematic Reviews (2018), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/30288727/"},
    moreSources:[
      {title:"Do women runners report more pelvic floor symptoms than women in CrossFit?", host:"International Urogynecology Journal (2021), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/32955598/"}
    ],
    learn:[
      {name:"How to do pelvic floor exercises (3 minutes)", host:"NHS video", url:"https://www.youtube.com/watch?v=JFJtUtKQCuM"}
    ]
  },
  out_saddle_numb:{
    severity:'low',
    band:"Get off the saddle",
    title:"Numb between the legs after a long bike ride",
    symptoms:"The genitals or the skin between your legs feel numb or tingle, during a ride or after it. Your back doesn't hurt, your legs are strong, and you can pee as usual.",
    body:"The saddle presses on nerves and blood vessels. Mostly the feeling comes back soon after you stop. If you ride on again and again, it can take longer to come back.",
    action:"Get off the bike, or stand up on the pedals, until the feeling is normal again. Then change something before the next long ride.",
    unordered:true,
    steps:[
      "Go to an emergency department now: back pain, a weak leg, or trouble with pee or poop comes with it. That isn't from the saddle.",
      "Stand up on the pedals about every 10 minutes on long rides.",
      "Try a saddle without a nose. It is the best tested. The bike can feel less steady with it, so practice first.",
      "A bike shop can check the height and the tilt of the saddle.",
      "See a doctor: it is still numb the next day, it comes back on each ride, or you have trouble with erections or sex."
    ],
    go:[
      {label:"I also have back pain, a weak leg, or trouble with pee or poop", id:"out_back_danger"},
      {label:"A testicle hurts", id:"out_testicle"}
    ],
    strength:"Limited. One review of studies (2021), only in men. Saddles without a nose are the best tested. The 10 minutes are a common suggestion, and hardly tested. The bike shop check and the next day are our own advice.",
    checked:"2026-12-29",
    source:{title:"Strategies for Reducing the Impact of Cycling on the Perineum in Healthy Males: Systematic Review and Meta-analysis", host:"Sports Medicine (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7846539"}
  }
});

Object.assign(NODES, {
  back_root:{
    text:"Do you have any of these? Even one, even if it is mild or comes and goes.",
    list:["Numb or tingling between the legs, or around the genitals or the bottom","Can't pee, don't feel that you need to, or leak pee or poop","Both legs hurt, tingle, or are weak","One leg is getting weaker, or the foot drags"],
    opts:[
      {label:"Yes, at least one", next:'out_back_danger'},
      {label:"No, but I have chest pressure, trouble breathing, or a cold sweat, now or whenever I work hard", next:'out_chest_cardiac'},
      {label:"No, but the pain came suddenly and is very bad (it may feel like ripping), or I feel faint", next:'out_aorta'},
      {label:"No, but I fell hard or was hit today", next:'back_fall'},
      {label:"No, but I fell hard or was hit in the last weeks, and the pain is new or getting worse", next:'late_root'},
      {label:"None of those", next:'back_kind'}
    ]
  },
  back_fall:{
    text:"Does it hurt a lot, does it hurt in the middle of the spine when you press on it, or did you fall from higher than you stand?",
    opts:[
      {label:"Yes, or I'm not sure", next:'out_back_fall'},
      {label:"No, it is only sore, and I can walk almost like normal", next:'out_back_sore'}
    ]
  },
  back_kind:{
    text:"Pick the first line that fits.",
    opts:[
      {label:"It hurts more when I breathe in", next:'out_lung_clot'},
      {label:"I'm pregnant, or could be, or I gave birth in the last year", next:'preg_root'},
      {label:"A fever, chills, or sweats at night, or I feel ill. Or I had an infected wound or blister in the last weeks", next:'out_back_fever'},
      {label:"Strong pain on one side, under the ribs, that comes in waves. Or it burns when I pee", next:'out_kidney'},
      {label:"Brown pee, or muscles that hurt far more than normal soreness, or are swollen or weak, after a hard effort", next:'rhabdomyolysis'},
      {label:"Low back or buttock, and it has come back or got worse with runs for a week or more. Or I'm a teenager, and it hurts when I do sport", next:'out_back_bone'},
      {label:"Just sore or stiff, for example after a long run or lifting. Or the pain runs down one leg", next:'out_back_sore'},
      {label:"Something else, or I'm not sure", next:'out_uncertain_pain'}
    ]
  },
  belly_root:{
    text:"Pick the first line that fits.",
    opts:[
      {label:"Chest pressure, trouble breathing, or a cold sweat, now or whenever I work hard", next:'out_chest_cardiac'},
      {label:"The pain came suddenly and is very bad (it may feel like ripping), or I feel faint", next:'belly_sudden'},
      {label:"I was hit, or fell hard, today or in the last weeks, and the pain is new or getting worse", next:'out_hit_later'},
      {label:"I'm pregnant, or my last period was late, missed, or strange (also with birth control), or I gave birth in the last year", next:'preg_root'},
      {label:"A testicle or the groin hurts too", next:'belly_groin'},
      {label:"I threw up blood, or there is blood in my poop, or it is black", next:'out_gut_bleed'},
      {label:"I need to pee, but I can't", next:'out_cant_pee'},
      {label:"A sharp pain under the ribs that comes when I run, and goes when I stop", next:'side-stitch'},
      {label:"Period cramps", next:'period_pain'},
      {label:"Strong pain that doesn't stop when I rest, or keeps getting worse", next:'out_belly_bad'},
      {label:"Fever or diarrhea, days or weeks after I was in a lake, a river, or mud, and the pain is mild", next:'out_swim_ill'},
      {label:"It moved low to the right, or hurts more when I walk or cough. Or a fever, a hard or swollen belly, or I can't poop or fart", next:'out_belly_bad'},
      {label:"Strong pain in my side or back that comes in waves", next:'out_kidney'},
      {label:"It burns when I pee, or I need to go all the time", next:'uti_root'},
      {label:"I feel sick, throw up, or have diarrhea, and the pain is mild", next:'out_vomiting'},
      {label:"None of those, or I'm not sure", next:'out_uncertain_pain'}
    ]
  },
  belly_sudden:{
    text:"Could you be pregnant? It counts if your last period was late, missed, or strange, and also with birth control.",
    opts:[
      {label:"Yes, or I'm not sure", next:'out_preg_danger'},
      {label:"No", next:'out_aorta'}
    ]
  },
  belly_groin:{
    text:"Which one fits best?",
    opts:[
      {label:"A testicle hurts, or is swollen or sore to touch", next:'out_testicle'},
      {label:"The groin or the front of the hip hurts when I run or stand on that leg", next:'out_hip_bone'},
      {label:"Strong pain that doesn't stop when I rest, a fever, it hurts more when I walk or cough, or a lump in the groin that hurts", next:'out_belly_bad'},
      {label:"None of those", next:'out_uncertain_pain'}
    ]
  },
  preg_root:{
    text:"Do you have any of these, now or today?",
    list:["Strong belly pain, belly pain on one side, or pain under the ribs that doesn't go away","Pain in the tip of the shoulder","Bleeding that soaks a pad, any bleeding after about week 20, or water leaking","Fainted, feel faint, or feel dizzy again and again","You fell on your belly, or something hit it","Trouble breathing, pain when you breathe in, chest pain, or a racing heart","A very bad headache, trouble seeing, a seizure, or a very puffy face or hands","A fever of 100.4°F (38°C) or more","One leg or arm is swollen and sore","The baby moves less, or tightenings come again and again before week 37","Can't keep any fluids down","Thoughts of hurting yourself or the baby"],
    opts:[
      {label:"Yes, at least one", next:'out_preg_danger'},
      {label:"No, but I'm hot, weak, or very thirsty", next:'out_heat_exhaustion'},
      {label:"No, but my low back or buttock hurts", next:'out_preg_back'},
      {label:"No, but I have light bleeding, mild pain, or something else that isn't right", next:'out_preg_call'},
      {label:"I feel fine. How do I run while pregnant?", next:'out_preg_run'},
      {label:"I gave birth. When can I run again?", next:'out_postpartum_run'}
    ]
  },
  period_root:{
    text:"What is the problem? Pick the first line that fits.",
    opts:[
      {label:"Suddenly ill with a fever, while using a tampon or a cup. Maybe a rash or throwing up too", next:'out_tss'},
      {label:"I bleed or have pain, and I'm pregnant, or could be, or gave birth in the last year", next:'preg_root'},
      {label:"I bleed a lot, or between periods", next:'out_period_heavy'},
      {label:"Pain", next:'period_pain'},
      {label:"My period is late, or has stopped", next:'out_period_late'},
      {label:"Can I run or race on my period?", next:'out_period_cramps'},
      {label:"I leak pee, or something feels heavy down there", next:'leak_root'}
    ]
  },
  period_pain:{
    text:"Does it feel like the cramps you know?",
    opts:[
      {label:"No. It is sudden, very strong, or only on one side", next:'out_belly_bad'},
      {label:"No, and my last period was late, missed, or strange", next:'preg_root'},
      {label:"Yes, it is like my normal cramps", next:'out_period_cramps'},
      {label:"Yes, but they are very bad every month", next:'out_period_cramps'}
    ]
  },
  pee_color:{
    text:"Which one fits best?",
    opts:[
      {label:"It looks brown, or like tea or cola", next:'rhabdomyolysis'},
      {label:"It is red or pink, and I was hit or fell on my side, back, or belly", next:'out_hit_later'},
      {label:"It is red or pink, and it came after an effort that was very long, very hot, or much harder than I'm used to. Or my muscles hurt a lot", next:'rhabdomyolysis'},
      {label:"It is red or pink, and none of that. My muscles feel normal", next:'out_pee_blood'}
    ]
  },
  uti_root:{
    text:"Do you have any of these?",
    list:["A fever, chills, or you feel ill","Pain in your side or back, under the ribs","Throwing up"],
    opts:[
      {label:"Yes, at least one", next:'out_kidney'},
      {label:"No, only the trouble with peeing", next:'out_uti'}
    ]
  }
});

// People also start from these older questions.
{
  const before = (node, target, label, next) => {
    const at = NODES[node].opts.findIndex(o => o.next === target);
    NODES[node].opts.splice(at < 0 ? NODES[node].opts.length : at, 0, {label, next});
  };
  const lead = (node, label, next) => { NODES[node].opts.find(o => o.label === label).next = next; };
  lead('loc_root', "Back", 'back_root');
  lead('loc_root', "Stomach or abdomen", 'belly_root');
  before('loc_root', 'q_generic', "Genitals", 'genital_root');
  lead('g_root', "Strong belly pain is the main problem", 'belly_root');
  // Above the line about altitude: strong belly pain isn't altitude sickness.
  {
    const o = NODES.g_root.opts, belly = o.splice(o.findIndex(x => x.next === 'belly_root'), 1)[0];
    o.splice(o.findIndex(x => x.next === 'alt_root'), 0, belly);
  }
  before('g_root', 'belly_root', "Suddenly ill with a fever, while using a tampon or a cup", 'out_tss');
  before('g_root', 'out_anaphylaxis', "I'm pregnant, or I could be, or I gave birth in the last year", 'preg_root');
  ['q2', 'q_eac'].forEach(q => {
    before(q, 'a_root', "I'm pregnant, or I could be, or I gave birth in the last year", 'preg_root');
    before(q, 'alt_root', "I also have strong belly pain, or sudden back pain", 'belly_root');
  });
  before('alt_root', 'out_alt_mild', "No, but I have strong belly pain", 'out_belly_bad');
  before('p_hip', 'q_generic', "In the buttock or low in the back, and it comes back or gets worse when I run", 'out_back_bone');
  NODES.p_hip.opts.unshift({label:"A testicle hurts too, or I feel sick, or the pain is in the low belly", next:'belly_groin'});
  lead('bl_root', "My pee is red, brown, or like cola", 'pee_color');
  before('bl_root', 'pee_color', "The vagina", 'period_root');
  NODES.t_root.text = "What is wrong? Pick the first line that fits.";
  NODES.t_root.opts[0].label = "My pee is, or was, brown, or the color of tea or cola";
  NODES.t_root.opts.unshift({label:"I need to pee, but I can't", next:'out_cant_pee'});
  NODES.t_root.opts.splice(2, 0, {label:"My pee is, or was, red or pink", next:'pee_color'});
  NODES.t_root.opts.find(o => o.label.startsWith("After a long effort")).label = "After a long effort, I haven't peed for 12 hours, or my body is swelling";
  NODES.t_root.opts.push(
    {label:"It burns when I pee, or I need to go all the time", next:'uti_root'},
    {label:"Strong pain in my side or back, or a fever", next:'out_kidney'},
    {label:"I leak pee or poop", next:'leak_root'},
    {label:"I can't poop or fart, and my belly hurts or is swollen", next:'out_belly_bad'},
    {label:"Something else", next:'out_uncertain'}
  );
}
Object.assign(NODES, {
  genital_root:{
    text:"What is the problem? Pick the first line that fits.",
    opts:[
      {label:"I'm numb there, and my back hurts, a leg is weak, or I have trouble with pee or poop", next:'out_back_danger'},
      {label:"Sudden or strong pain in a testicle, or it swelled up quickly", next:'out_testicle'},
      {label:"I need to pee, but I can't", next:'out_cant_pee'},
      {label:"It burns when I pee", next:'uti_root'},
      {label:"Bleeding from the vagina, or a period problem", next:'period_root'},
      {label:"Rubbed raw or sore skin", next:'q_friction'},
      {label:"Numb after a long bike ride, and nothing else", next:'out_saddle_numb'},
      {label:"A mild ache or a lump, for days, or something else", next:'out_genital_mild'}
    ]
  },
  leak_root:{
    text:"Do you also have new back pain, a weak or numb leg, or numbness between the legs?",
    opts:[
      {label:"Yes", next:'out_back_danger'},
      {label:"No", next:'out_leak'}
    ]
  }
});
OUTCOMES['side-stitch'].go.find(g => g.id === 'out_uncertain_pain').id = 'belly_root';
OUTCOMES['side-stitch'].go.find(g => g.id === 'out_lung_clot').label = "It hurts more when I breathe in, and it doesn't fade after I stop";
OUTCOMES.out_vomiting.go.find(g => g.id === 'out_uncertain_pain').id = 'belly_root';
OUTCOMES.out_uncertain_pain.go.push({label:"Back pain with numbness, a weak leg, or trouble with pee or poop", id:"out_back_danger"}, {label:"Strong belly pain that doesn't stop", id:"out_belly_bad"});
OUTCOMES.out_alt_mild.steps.unshift("Strong belly pain isn't altitude sickness. Go down, and get help today. Tap that button.");
OUTCOMES.out_alt_mild.go.push({label:"Strong belly pain", id:"belly_root"});
OUTCOMES.out_eac.steps.push("You could be pregnant, or you have belly pain or heavy bleeding: don't call this harmless. Tap that button.");
OUTCOMES.out_hip_bone.steps.push("You have testicles, and the pain came suddenly or doesn't stop when you rest: check them. If one is sore or swollen, go to an emergency department now.");
OUTCOMES.out_hip_bone.go = [{label:"A testicle hurts", id:"out_testicle"}, {label:"Strong belly pain that doesn't stop", id:"out_belly_bad"}];
OUTCOMES.out_eac.go = [{label:"I'm pregnant, or I could be", id:"preg_root"}, {label:"I have belly pain", id:"belly_root"}];
OUTCOMES.out_heat_exhaustion.steps.push("Pregnant: get checked today, even if you feel better. Go now if you bleed, your belly hurts or gets tight, or the baby moves less.");
OUTCOMES.out_heat_exhaustion.go.push({label:"I'm pregnant, or I could be", id:"preg_root"});
OUTCOMES.out_vomiting.go.push({label:"A testicle or the groin hurts", id:"out_testicle"}, {label:"I use a tampon or a cup, and I have a fever", id:"out_tss"}, {label:"I'm pregnant, or I could be", id:"preg_root"});
OUTCOMES.out_dehydration.steps.forEach(x => { if (x.when === "Pee is brown, red, or like cola:") x.when = "Pee is brown or like cola, or it turned red after a very long or hard effort:"; });
OUTCOMES.rhabdomyolysis.go = [
  {label:"I need to pee, but I can't", id:"out_cant_pee"},
  {label:"Red or pink pee after a normal run, and my muscles feel fine", id:"out_pee_blood"}
];
DECISION_TREES.splice(DECISION_TREES.findIndex(t => t.id === 'headache'), 0,
  { id:'back', title:"Back pain", blurb:"Most of it gets better by itself. A few signs mean that you need help today.", root:'back_root' },
  { id:'belly', title:"Belly, groin, or testicle pain", blurb:"From a side stitch to pain that can't wait.", root:'belly_root' },
  { id:'pregnant', title:"Pregnant, could be, or gave birth in the last year", blurb:"Danger signs, light bleeding, and running before and after the birth.", root:'preg_root' },
  { id:'period', title:"Periods and bleeding", blurb:"Heavy, painful, late, or stopped. And racing on your period.", root:'period_root' }
);
Object.assign(DECISION_TREES.find(t => t.id === 'toilet'), {title:"Pee or poop problems", blurb:"Dark, red, burning, leaking, or nothing comes. These can matter even if you feel fine."});
DIRECT_INDEX.push('out_aorta','out_back_danger','out_back_fall','out_back_fever','out_back_bone','out_back_sore','out_belly_bad','out_preg_danger','out_preg_call','out_preg_run','out_preg_back','out_postpartum_run',
  'out_period_heavy','out_period_cramps','out_period_late','out_tss','out_cant_pee','out_kidney','out_uti','out_pee_blood','out_testicle','out_genital_mild','out_leak','out_saddle_numb');

// Thigh, and the top, middle, and outer edge of the foot.
Object.assign(OUTCOMES, {
  out_thigh_bone:{
    severity:'mid', band:'Stop running today', title:"Deep thigh pain that comes with running: possible stress fracture",
    symptoms:"A deep ache in one thigh. It can be in the front, on the inside, or just above the knee. It comes when you run or put weight on that leg, and gets worse from run to run. It is hard to point to one spot. Pressing on the thigh often doesn't hurt. It can ache at night.",
    body:"The thigh bone can have a small crack from more load than it can repair. It is often taken for a pulled muscle, a hip problem, or IT band pain, and often found months later. If you keep running on it, the bone can break all the way through. That has happened in the middle of a marathon.",
    action:"Did you feel a crack, or can't you stand on it? Take no more steps, and call 911 or send for help. If not: stop running today, also in the middle of a race. If it hurts to walk, take the weight off that leg and get medical care today. If walking doesn't hurt, see a doctor in the next day or two. Ask: \"Could this be a stress fracture of the thigh bone?\"",
    unordered:true,
    steps:[
      "Don't limp to the finish. Pain that makes you limp is a reason to stop.",
      "A child or a teenager with thigh, knee, hip, or groin pain and a limp, with or without a fall: take the weight off that leg, and get medical care today. The top of the thigh bone can slip out of place. Ask for an X-ray of the hip. If they can't stand on it, call 911.",
      "Ask about an MRI. X-rays of these cracks usually look normal at first. Show where it hurts, from the hip to the knee: one runner's scan of the hip was normal, because the crack was lower down.",
      "Don't hop on it to test it. Being able to hop doesn't rule it out either.",
      "Tell the doctor about a jump in training, missed periods, an earlier stress fracture, or not eating enough for your training.",
      "A crack in the long, straight part of the bone usually heals without surgery if the bone hasn't moved. That takes about 2 to 3 months, sometimes longer. A crack near the hip can need surgery soon. Go back to running only when a doctor says so."
    ],
    go:[
      {label:"I can't stand on it, or the thigh looks bent", id:"out_cant_use"},
      {label:"It hurts in the groin or the hip", id:"out_hip_bone"},
      {label:"One leg is swollen, warm, or throbbing", id:"out_leg_clot"},
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"}
    ],
    prevention:"Add distance and hills step by step, and eat enough for your training.",
    strength:"Moderate. A 2015 review of stress fractures in runners, one case report, and one hospital's news story. How fast to see a doctor and not hopping on it are our own careful rules.",
    checked:"2026-12-30",
    source:{title:"Diagnosis, treatment, and rehabilitation of stress fractures in the lower extremity in runners", host:"Open Access Journal of Sports Medicine (2015)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4384749"},
    moreSources:[
      {title:"Mid-Third Femoral Stress Fracture With Hip Pain", host:"Journal of the American Board of Family Practice (2001)", url:"https://www.jabfm.org/content/14/1/64.full.pdf"},
      {title:"Getting back in the race after in-marathon femur fracture", host:"University of Alabama at Birmingham (2022)", url:"https://www.residency.peds.uab.edu/news/health-medicine/getting-back-in-the-race-after-in-marathon-femur-fracture"},
      {title:"Stress Fractures", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/sports-injuries/stress-fractures"},
      {title:"Slipped Capital Femoral Epiphysis", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/"}
    ]
  },
  out_ham_torn:{
    severity:'mid', band:'See a doctor in the next day or two', title:"Back of the thigh, with a pop, a big bruise, or a weak leg: the hamstring may be torn off the bone",
    symptoms:"It came in one moment: a sprint, a slip with one leg shooting forward, or a split. You may have felt a pop or a snap high at the back of the thigh, near the bone you sit on. Now it hurts to sit or walk. The leg feels weak when you bend the knee. A bruise may spread down to the knee or the calf over the next days.",
    body:"This can be more than a pulled muscle. The tendon can tear away from the bone. It can feel like a pulled muscle at first. When surgery is needed, it works better in the first weeks than months later. So being checked early matters, even if it hurts less each day.",
    action:"Stop, and don't stretch it. See a sports or bone doctor in the next day or two. Say: \"I felt a pop at the back of my thigh. Could the tendon be torn off the bone?\" Ask about an MRI.",
    unordered:true,
    steps:[
      "Go to an emergency department now: the thigh gets tight and hurts more and more, the foot is numb, you can't pull the foot up toward you, or you can't put weight on the leg.",
      "Teenagers: a piece of bone can pull off with the tendon. Ask for an X-ray too.",
      "Until you are seen: rest it, and use crutches if walking hurts. Put a cold pack in a cloth on it for up to 20 minutes, a few times a day.",
      "First 3 days: no heat, no massage, no alcohol, and no stretching.",
      "You are far out: take short, flat steps, and don't lengthen your stride. If you can't walk without strong pain, call for help."
    ],
    go:[
      {label:"The thigh is tight, and hurts more and more", id:"out_compartment"},
      {label:"I can't put weight on it", id:"out_cant_use"},
      {label:"It only pulled a little, and I can walk", id:"out_thigh_strain"}
    ],
    strength:"Moderate. A 2024 review by surgeons, and orthopedic surgeons' patient advice. That early surgery works better comes from comparing groups of patients, not from trials. Smaller tears often heal without surgery. How fast to see a doctor, the emergency signs, the line for teenagers, and how to walk out are common practice or our own rules.",
    checked:"2026-12-30",
    source:{title:"Management of Proximal Hamstring Injuries: Non-operative and Operative Treatment", host:"Current Reviews in Musculoskeletal Medicine (2024)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11335994/"},
    moreSources:[
      {title:"Hamstring Muscle Injuries", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/hamstring-muscle-injuries/"},
      {title:"Hamstring injury (muscle strain)", host:"nidirect, Northern Ireland (2024)", url:"https://nidirect.gov.uk/conditions/hamstring-injury-muscle-strain"},
      {title:"Thigh Injury (Hamstrings)", host:"Northern Care Alliance, NHS (2023)", url:"https://northerncarealliance.nhs.uk/patient-information/patient-leaflets/emergency-and-urgent-care-thigh-injury-hamstrings"}
    ]
  },
  out_front_torn:{
    severity:'mid', band:'See a doctor in the next day or two', title:"Front or inside of the thigh, with a pop, a big bruise, or a weak leg: a bad muscle tear",
    symptoms:"It came in one moment: a sprint, a kick, or a slip. You felt a pop or a snap in the front or the inside of the thigh. Now there is a big bruise, a dip in the muscle, or the leg is weak when you lift the knee or straighten it.",
    body:"Most torn thigh muscles heal without surgery. But a tendon that is torn right through may need it, and that is easier soon after the injury.",
    action:"Stop running. See a sports or bone doctor in the next day or two, and ask about an ultrasound or an MRI.",
    unordered:true,
    steps:[
      "Go to an emergency department now: the thigh gets tight or numb and hurts more and more, or you can't put weight on the leg.",
      "First 3 days: rest, a cold pack in a cloth for up to 20 minutes a few times a day, and a light wrap. No heat, no massage, no alcohol, and no stretching."
    ],
    go:[
      {label:"I can't straighten my knee, or lift the leg", id:"out_quad_torn"},
      {label:"The thigh is tight, and hurts more and more", id:"out_compartment"},
      {label:"It hurt for days before, or I felt a crack while running", id:"out_thigh_bone"}
    ],
    strength:"Moderate. A 2022 guide written for soccer players, and NHS advice for the first days. How fast to see a doctor is our own rule.",
    checked:"2026-12-30",
    source:{title:"Management of anterior thigh injuries in soccer players: practical guide", host:"BMC Sports Science, Medicine and Rehabilitation (2022)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8932115/"},
    moreSources:[{title:"Thigh Injury (Hamstrings)", host:"Northern Care Alliance, NHS (2023)", url:"https://northerncarealliance.nhs.uk/patient-information/patient-leaflets/emergency-and-urgent-care-thigh-injury-hamstrings"}]
  },
  out_quad_torn:{
    severity:'mid', band:'Get medical care today', title:"You can't straighten your knee: a tendon at the knee may be torn",
    symptoms:"It came in one moment: a fall, a stumble, a hard landing, or a pop at the front of the knee. Now you can't straighten the knee by yourself, or lift the leg off the ground with the knee straight. The knee gives way. There may be a dip just above or below the kneecap.",
    body:"The strong tendon that joins your thigh muscle to the kneecap, or the one below the kneecap, may be torn. Most complete tears need surgery. It works better soon after the injury. Waiting more than a month can make the repair harder. The kneecap may also be broken, or something may be stuck in the joint.",
    action:"Stop. Don't try to run or hike on it: the knee can give way and drop you. Get medical care today. Say: \"I can't straighten my knee.\"",
    unordered:true,
    steps:[
      "Test it once, gently: sit with the leg out in front of you, and try to lift the heel with the knee straight.",
      "Keep the leg straight on the way. A pack frame, a trekking pole, or a rolled jacket tied along the leg can hold it. Don't tie it tight.",
      "You are far out, or on steep ground: don't walk down alone. Call for help.",
      "Go to an emergency department now: the foot is numb, cold, or a strange color, or bone shows.",
      "Tell the doctor about steroids, some antibiotics (fluoroquinolones), diabetes, or kidney disease. They can weaken tendons."
    ],
    go:[
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"I can't put weight on it, or it looks bent", id:"out_cant_use"}
    ],
    strength:"Good. Orthopedic surgeons' patient advice for the tendon above the kneecap, and a 2022 guide for the one below. The broken kneecap, the emergency signs, and splinting the leg with what you carry are common medical knowledge.",
    checked:"2026-12-30",
    source:{title:"Quadriceps Tendon Tear", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/quadriceps-tendon-tear/"},
    moreSources:[{title:"Management of anterior thigh injuries in soccer players: practical guide", host:"BMC Sports Science, Medicine and Rehabilitation (2022)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8932115/"}]
  },
  out_thigh_strain:{
    severity:'low', band:'Stop running for now', title:"Pulled thigh muscle that you can still walk on",
    symptoms:"A sudden pull or sharp pain in the back or the front of the thigh, while you ran, slipped, or jumped. It hurts when you stretch or use that muscle. You can walk, and the leg isn't clearly weak.",
    body:"Some of the muscle fibers are torn. This is called a strain. A mild one takes about 10 days to 3 weeks. A bad one can take months. It comes back easily if you run too early.",
    action:"Stop running. Walk slowly with short steps if it doesn't get worse. Rest it for 2 to 3 days, and then start moving it gently.",
    steps:[
      "First 2 to 3 days: rest. Put a cold pack in a cloth on it for up to 20 minutes, every 2 to 3 hours. Wrap it lightly, and raise the leg.",
      "First 3 days: no heat, no massage, no alcohol, and no stretching.",
      "When you can walk with no pain: start gentle stretches and easy strength exercises. They must not hurt.",
      "When it is as strong as the other leg and nothing hurts: start with short, slow runs. Add speed and downhills last. Many people need up to 8 weeks before they can run hard.",
      "It comes back each time you run, or it hurts in the groin: stop running, and see a doctor in the next day or two.",
      "See a doctor: it isn't clearly better after 2 weeks."
    ],
    go:[
      {label:"Back of the thigh: a pop, a big bruise, or a weak leg", id:"out_ham_torn"},
      {label:"I can't straighten my knee", id:"out_quad_torn"},
      {label:"It hurt for days before, or comes back with each run", id:"out_thigh_bone"},
      {label:"The thigh is tight, and hurts more and more", id:"out_compartment"},
      {label:"It is swollen, warm, or throbbing days later", id:"out_leg_clot"}
    ],
    prevention:"Warm up before fast running, and keep the front and back of your thighs strong.",
    learn:[{name:"Thigh injury (hamstrings): exercises, step by step", host:"Northern Care Alliance, NHS (2023)", url:"https://northerncarealliance.nhs.uk/patient-information/patient-leaflets/emergency-and-urgent-care-thigh-injury-hamstrings"}],
    strength:"Good for the first days and for the times (orthopedic surgeons and the NHS). The 2 weeks and the order of speed and downhills are our own rules.",
    checked:"2026-12-30",
    source:{title:"Muscle Strains in the Thigh", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/muscle-strains-in-the-thigh"},
    moreSources:[
      {title:"Hamstring injury (muscle strain)", host:"nidirect, Northern Ireland (2024)", url:"https://nidirect.gov.uk/conditions/hamstring-injury-muscle-strain"},
      {title:"Sprains and strains", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sprains-and-strains/"}
    ]
  },
  out_thigh_bruise:{
    severity:'low', band:'Watch it for the next day', title:"Something hit your thigh: deep bruise, or \"dead leg\"",
    symptoms:"A fall, a rock, a handlebar, or a kick hit the thigh. It is sore, stiff, and swollen, and may turn blue. You can walk, maybe with a limp.",
    body:"The muscle was crushed against the bone and is bleeding inside. Most heal by themselves in days to weeks. Rarely, the bleeding builds up so much pressure that the muscle loses its blood supply. That can start many hours after the hit, after you walked home.",
    action:"Stop. Sit with the knee bent as far as it goes without strong pain, and put a cold pack in a cloth on the thigh for up to 20 minutes. Check it again and again until the next day.",
    steps:[
      "Go to an emergency department now, day or night: the pain keeps growing, painkillers don't help, the thigh feels hard, it is numb, or you can bend the knee less and less.",
      "First day: rest with the knee bent, use cold packs several times, and wrap it lightly.",
      "No massage, no heat, and no hard stretching in the first days. They can make the bleeding or the healing worse. Don't take aspirin, ibuprofen, or naproxen on the first day without asking a doctor or a pharmacist.",
      "From the second day: bend and straighten the knee gently, as far as it doesn't hurt.",
      "See a doctor: you can't bend the knee halfway, a big lump doesn't shrink in a few days, or it still hurts after 2 weeks. You take a blood thinner: see a doctor today.",
      "Run again when you can bend the knee all the way and nothing hurts."
    ],
    go:[
      {label:"The thigh is tight or hard, and hurts more and more", id:"out_compartment"},
      {label:"I can't put weight on it", id:"out_cant_use"},
      {label:"A vehicle hit me", id:"out_road_me"},
      {label:"I hit my head, belly, or back too", id:"h_root"}
    ],
    strength:"Good for the first aid and the danger signs (orthopedic surgeons). The slow start of the pressure comes from one case report in a ball sport. The lines on blood thinners and painkillers are common medical advice, and the 2 weeks are our own rule.",
    checked:"2026-12-30",
    source:{title:"Muscle Contusion (Bruise)", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/muscle-contusion-bruise/"},
    moreSources:[
      {title:"Acute Compartment Syndrome of the Thigh After Contusion in a Football Player", host:"Cureus (2024)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10916738/"},
      {title:"Management of anterior thigh injuries in soccer players: practical guide", host:"BMC Sports Science, Medicine and Rehabilitation (2022)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8932115/"},
      {title:"Thigh Injury (Hamstrings)", host:"Northern Care Alliance, NHS (2023)", url:"https://northerncarealliance.nhs.uk/patient-information/patient-leaflets/emergency-and-urgent-care-thigh-injury-hamstrings"}
    ]
  },
  out_sit_bone:{
    severity:'low', title:"Pain high at the back of the thigh, worse when you sit",
    symptoms:"A deep ache at the bone you sit on, at the top of the back of the thigh. It is worse when you sit or drive, or after you run. It came slowly. There was no pop.",
    body:"The tendon that joins the hamstring to the sitting bone is overloaded. This is common in distance runners. It gets better slowly, with less load and then strength work.",
    action:"Run less, and leave out speed work and hills for now. Don't force stretches. See a physical therapist for strength exercises.",
    unordered:true,
    steps:[
      "Sit on something soft, and stand up often.",
      "Go to an emergency department now: numb between the legs, trouble with pee or poop, or both legs weak or numb.",
      "See a doctor: the pain or tingling runs down the leg, it wakes you at night, it hurts to stand or walk on that leg, or it isn't better after a few weeks."
    ],
    go:[
      {label:"It started with a pop, or there is a big bruise", id:"out_ham_torn"},
      {label:"Deep in the buttock, and worse with each run", id:"out_back_bone"},
      {label:"It runs down the leg, with tingling or back pain", id:"out_back_sore"},
      {label:"Numb between the legs, or trouble with pee or poop", id:"out_back_danger"}
    ],
    prevention:"Add speed and hills slowly, and keep the back of your thighs strong.",
    strength:"Moderate. An NHS physiotherapy page, a 2024 review, and a 2023 review (summary read) that found only 13 studies. It supports strength work as part of a mix, but not one best plan. Less speed and hills, the soft seat, and not forcing stretches are common advice.",
    checked:"2026-12-30",
    source:{title:"Proximal Hamstring Tendinopathy", host:"Calderdale and Huddersfield NHS Foundation Trust", url:"https://www.cht.nhs.uk/services/clinical-services/physiotherapy-outpatients/hip/proximal-hamstring-tendinopathy"},
    moreSources:[
      {title:"Management of Proximal Hamstring Injuries: Non-operative and Operative Treatment", host:"Current Reviews in Musculoskeletal Medicine (2024)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11335994/"},
      {title:"Comparison of Conservative Interventions for Proximal Hamstring Tendinopathy: A Systematic Review and Recommendations for Rehabilitation", host:"Sports (2023), summary read", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10053564/"},
      {title:"Sciatica", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sciatica/"}
    ]
  },
  out_foot_middle:{
    severity:'mid', band:'Stop running until a doctor has checked it', title:"Ache in the middle or top of the foot when you run: possible stress fracture",
    symptoms:"A vague ache on top of the middle of the foot, in front of the ankle. It can spread along the arch. At first it comes when you run and goes away when you rest. Later it starts sooner, and can also hurt when you walk or at night. There is often no swelling and no bruise. Pressing on the top of the foot, just in front of the ankle, may hurt.",
    body:"The navicular, a bone in the middle of the foot, can have a small crack. It gets little blood, so it heals badly. Because rest takes the pain away so quickly, people keep running. On average, it is found many months late. A sore tendon can feel the same, so a doctor has to check.",
    action:"Stop running and jumping today, even if it feels fine after a day of rest. See a sports or foot doctor within a few days. Ask: \"Could this be a stress fracture of the navicular?\"",
    unordered:true,
    steps:[
      "Ask about an MRI or a CT scan. An X-ray misses about 2 out of 3 of these cracks. A normal X-ray doesn't mean that you can run.",
      "It hurts to walk, or it throbs at night: keep weight off that foot, and get medical care today.",
      "Don't hop on it to test it.",
      "It often needs 6 to 8 weeks with no weight on the foot, in a cast or boot. Some people need surgery. Only resting from sport isn't enough.",
      "Tell the doctor if you changed to carbon-plate shoes, trained much more, or missed periods."
    ],
    go:[
      {label:"I twisted it, or fell", id:"out_foot_twist"},
      {label:"One sore spot, closer to the toes or on the outer edge", id:"out_foot_long_bone"},
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"}
    ],
    prevention:"Add distance and speed slowly. Get used to carbon-plate shoes step by step.",
    strength:"Good that it is often missed, that X-rays miss it, and that it needs weight off the foot (reviews from 2003, 2021, and 2025, and foot surgeons). The link with carbon-plate shoes is weak: 5 athletes in one report. Going the same day for pain at night, and not hopping, are our own careful rules.",
    checked:"2026-12-30",
    source:{title:"Navicular Stress Fractures: A Narrative Review of Pathoanatomy, Diagnostic Pitfalls, and Management", host:"Cureus (2025)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12710796/"},
    moreSources:[
      {title:"Navicular Stress Fracture", host:"American Orthopaedic Foot & Ankle Society", url:"https://footcaremd.org/conditions-treatments/midfoot/navicular-stress-fractures"},
      {title:"Return to sport following navicular stress fracture: a systematic review and meta-analysis of three hundred and fifteen fractures", host:"International Orthopaedics (2021), summary read", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8514373/"},
      {title:"Tarsal Navicular Stress Fractures", host:"American Family Physician (2003)", url:"https://www.aafp.org/pubs/afp/issues/2003/0101/p85.html"},
      {title:"Bone Stress Injuries in Runners Using Carbon Fiber Plate Footwear", host:"Sports Medicine (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10356879/"}
    ]
  },
  out_foot_long_bone:{
    severity:'mid', band:'Stop running until a doctor has checked it', title:"Sore on top of the foot behind the toes, or on the outer edge: possible stress fracture",
    symptoms:"One spot hurts on top of the foot, behind the toes, or on the outer edge. The top of the foot may be swollen. It gets worse when you run or walk, and better when you rest. It came with more running, a long race, or new shoes.",
    body:"The long bones between the middle of the foot and the toes can crack from too much load. Most heal well if you stop in time. The outer edge of the foot is different: that bone heals badly, and can need surgery.",
    action:"Stop running today. On the outer edge of the foot, or if it hurts to walk: take the weight off it, and get medical care today or tomorrow. Otherwise, see a doctor within a few days.",
    unordered:true,
    steps:[
      "Wear a shoe with a stiff sole until you are seen. Use crutches if walking hurts.",
      "Put a cold pack in a cloth on it for up to 20 minutes, a few times a day.",
      "A first X-ray can look normal. If it still hurts, ask for an MRI, or for another X-ray in 2 to 3 weeks.",
      "Many people wear a boot for up to 6 weeks. Healing takes 4 to 12 weeks, or longer.",
      "Don't hop on it to test it.",
      "Missed periods, or a second stress fracture: you may not be eating enough. Tell the doctor."
    ],
    go:[
      {label:"I twisted it, fell, or something fell on it", id:"out_foot_twist"},
      {label:"It hurts in the middle, in front of the ankle", id:"out_foot_middle"},
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"}
    ],
    prevention:"Add distance slowly, and change to new kinds of shoes step by step.",
    strength:"Good. A family doctors' review (2011), a review on runners (2015), orthopedic surgeons, and a hospital's advice (2024). \"Today or tomorrow\" for the outer edge is our own rule.",
    checked:"2026-12-30",
    source:{title:"Stress Fractures: Diagnosis, Treatment, and Prevention", host:"American Family Physician (2011)", url:"https://www.aafp.org/pubs/afp/issues/2011/0101/p39.html"},
    moreSources:[
      {title:"Stress Fractures", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/sports-injuries/stress-fractures"},
      {title:"Metatarsal fractures and stress fractures", host:"Cambridge University Hospitals, NHS (2024)", url:"https://www.cuh.nhs.uk/patient-information/metatarsal-fractures-and-stress-fractures/"},
      {title:"Diagnosis, treatment, and rehabilitation of stress fractures in the lower extremity in runners", host:"Open Access Journal of Sports Medicine (2015)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4384749"},
      {title:"First Metatarsal Bilateral Stress Fracture: A Case Report", host:"Journal of Orthopaedic Case Reports (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10152933/"}
    ]
  },
  out_foot_twist:{
    severity:'mid', band:"Don't walk it off. Get it checked", title:"Twisted or hit the middle of the foot: this may not be a simple sprain",
    symptoms:"You twisted the foot, tripped, missed a step, or something fell on it. Now the top or the middle of the foot hurts and swells. It hurts to stand, or to push off with the toes. A bruise on the bottom of the foot is an important sign.",
    body:"The strong bands and small bones in the middle of the foot may be torn or broken. The medical name is a Lisfranc injury. Or the bone on the outer edge of the foot may be broken, which is common when a foot rolls. A Lisfranc injury is often taken for a sprain, and the first X-ray can look normal. If you keep walking on it, the arch can fall and the joints can wear out.",
    action:"Stop, and take the weight off that foot. Get medical care today if you can't take more than a few steps, the bottom of the foot is bruised, the pain is strong, or it hurts when you press on the bone at the outer edge or on top of the middle. Otherwise, see a doctor if it isn't clearly better in 1 to 2 days. Don't run on it before then.",
    unordered:true,
    steps:[
      "Go to an emergency department now: the foot has changed shape, bone shows, the toes are numb, cold, or a strange color, or the foot gets tight and hurts more and more.",
      "Look at the bottom of the foot today and tomorrow. A bruise there needs a doctor, even if you can walk.",
      "Ask: \"Could this be a Lisfranc injury? Can I have an X-ray while I stand on it?\" That is how it shows best.",
      "The X-ray was normal, but you still can't put weight on it, or the bottom is bruised: go back today. It only still hurts or swells after 5 to 10 days: go back too. Ask for an X-ray while you stand, or a scan.",
      "Until you are seen: rest, raise the foot, and put a cold pack in a cloth on it for up to 20 minutes at a time.",
      "You are far out: keep the shoe on, and tie it firmly but not tightly. Use poles or a stick, and lean on others. If each step hurts more, stop and call for help."
    ],
    go:[
      {label:"The foot looks bent, or I can't put weight on it", id:"out_cant_use"},
      {label:"The foot is tight, and hurts more and more", id:"out_compartment"},
      {label:"It only hurts at the ankle", id:"out_ankle_sprain"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Good. Orthopedic surgeons, foot surgeons, and a family doctors' review (1998): up to 1 in 5 is missed on the first X-rays. Pressing on the bone and how to walk out are common practice.",
    checked:"2026-12-30",
    source:{title:"Lisfranc (Midfoot) Injury", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/lisfranc-midfoot-injury"},
    moreSources:[
      {title:"Lisfranc Injury", host:"American Orthopaedic Foot & Ankle Society", url:"https://footcaremd.org/conditions-treatments/midfoot/lisfranc-injury"},
      {title:"Lisfranc Injury of the Foot: A Commonly Missed Diagnosis", host:"American Family Physician (1998)", url:"https://www.aafp.org/pubs/afp/issues/1998/0701/p118.html"},
      {title:"Sprains and strains", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/sprains-and-strains/"},
      {title:"Muscle Contusion (Bruise)", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/muscle-contusion-bruise/"}
    ]
  },
  out_foot_laces:{
    severity:'low', band:'Loosen your laces first', title:"Sore along the top of the foot, under the laces",
    symptoms:"An ache along the top of the foot or the front of the ankle, not in one small spot. It is worse in tight shoes and when you pull your toes up. The top of the foot may be a little swollen.",
    body:"The tendons that lift your toes are irritated. Tight laces, shoes that don't fit, or a sudden jump in running can do it.",
    action:"Loosen the laces over the sore part now. Run less until it settles. If one spot on the bone hurts, or it hurts more with each run, stop running and see a doctor: a stress fracture can feel like this.",
    unordered:true,
    steps:[
      "Skip the lace holes over the sore spot: run the lace straight up the side there, and cross it again above.",
      "Your foot swells on a long day. Stop and loosen the laces again.",
      "At home: a cold pack in a cloth for 10 to 20 minutes, a few times a day.",
      "It should feel better within a few days of rest. All of it can take weeks to a few months, sometimes longer.",
      "Go to an emergency department now: the pain is extreme, the swelling keeps growing, you can't move the foot, or the foot is tight, numb, or a strange color, and loosening the shoe doesn't help.",
      "See a doctor: no better after a few days of rest, it hurts to walk or jump, or it came after an antibiotic (some can weaken tendons)."
    ],
    go:[
      {label:"One small spot hurts most", id:"out_foot_long_bone"},
      {label:"A deep ache in the middle that comes back with each run", id:"out_foot_middle"},
      {label:"Hot, red, and swollen, or I have a fever", id:"out_skin_hot"},
      {label:"The foot is tight and numb, and hurts more and more", id:"out_compartment"}
    ],
    prevention:"Shoes with enough room over the foot. Lace them firmly, not tightly.",
    learn:[{name:"Extensor tendinopathy: exercise videos, early to late stage", host:"NHS Lanarkshire (2023)", url:"https://www.nhslanarkshire.scot.nhs.uk/services/physiotherapy-msk/extensor-tendinopathy/"}],
    strength:"Moderate. Hospital and NHS advice. We found no study on lacing for this (Dec 30, 2026). Skipping holes, the antibiotic line, and \"loosening the shoe doesn't help\" are common medical knowledge.",
    checked:"2026-12-30",
    source:{title:"Extensor Tendonitis", host:"Cleveland Clinic (2022)", url:"https://my.clevelandclinic.org/health/diseases/23126-extensor-tendinitis"},
    moreSources:[{title:"Extensor Tendinopathy", host:"NHS Lanarkshire (2023)", url:"https://www.nhslanarkshire.scot.nhs.uk/services/physiotherapy-msk/extensor-tendinopathy/"}]
  },
  out_knee_hurt:{
    severity:'mid', band:'Get medical care today', title:"Knee that twisted, popped, swelled, locks, or gives way",
    symptoms:"You twisted the knee, fell on it, or felt a pop. Or it is very swollen, it locks, or it gives way when you stand.",
    body:"A band in the knee, the cushion inside it, or a bone may be hurt. An app can't tell which. A knee that gives way can drop you on rough ground.",
    action:"Stop running. Get medical care today. Until then, stay off it as much as you can, and put a cold pack in a cloth on it for up to 20 minutes, every 2 to 3 hours.",
    unordered:true,
    steps:[
      "You can't put weight on it, or it looks bent: don't walk. Call for help.",
      "Go to an emergency department now: the foot is numb, cold, or a strange color.",
      "You are far out: walk only if the knee holds you. Use poles, take short steps, and don't go alone. If it gives way, stop and call for help."
    ],
    go:[
      {label:"I can't put weight on it, or it looks bent", id:"out_cant_use"},
      {label:"I can't straighten it or lift the leg", id:"out_quad_torn"},
      {label:"It is hot, or I have a fever", id:"out_skin_hot"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Good for when to get help (NHS). The foot signs and how to walk out are common first aid practice.",
    checked:"2026-12-30",
    source:{title:"Knee pain", host:"NHS (2023)", url:"https://www.nhs.uk/symptoms/knee-pain/"}
  },
  out_skin_hot:{
    severity:'mid', band:'See a doctor today', title:"Hot, swollen skin or a hot, swollen joint: possible infection",
    symptoms:"The skin is hot, painful, and swollen. It looks red, or darker than the skin around it. It may spread. It can start at a blister, a cut, or a bite, or with no wound at all. Or one joint is suddenly hot, swollen, and very painful to move.",
    body:"Germs can get in through a small break in the skin. The infection can spread quickly. Early antibiotics can stop it from getting serious. A hot, swollen joint, red or not, can be an infection inside the joint. It can also be gout. Only a doctor can tell them apart.",
    action:"See a doctor today, or go to urgent care. Don't run on it. Call 911 or go to an emergency department now if you see one of the danger signs below.",
    unordered:true,
    steps:[
      {when:"Go now:", do:"you are shivering, have a high fever, or feel very hot or cold."},
      {when:"Go now:", do:"passed out, confused, faint, or dizzy, or the heart or the breathing is fast."},
      {when:"Go now:", do:"skin that is pale, cold, and clammy, or has purple patches."},
      {when:"Go now:", do:"pain that is far worse than the skin looks, or redness that spreads while you watch over a few hours."},
      {when:"Go now:", do:"one hot, swollen joint that you can't move or stand on."},
      {when:"Today:", do:"the whole calf or leg is swollen: also ask the doctor about a blood clot."}
    ],
    go:[
      {label:"One leg is swollen or sore, and the skin isn't hot and red", id:"out_leg_clot"},
      {label:"A bite or a sting", id:"bite_root"},
      {label:"Only a scrape or a cut", id:"out_trail_skin"}
    ],
    prevention:"Clean and cover blisters and cuts, also small ones.",
    strength:"Good. NHS advice on skin and joint infections. Pain far worse than the skin looks, and redness that spreads within hours, are standard warning signs that aren't on those pages. For a joint that you can't move, we send you faster than the NHS does.",
    checked:"2026-12-30",
    source:{title:"Cellulitis", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/cellulitis/"},
    moreSources:[{title:"Septic arthritis", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/septic-arthritis/"}]
  }
});
Object.assign(NODES, {
  thigh_root:{
    text:"Look for the first five before you pick a muscle problem. Pick the first line that fits.",
    opts:[
      {label:"It started with a sudden sharp pain, and I see one or two small holes, a sting, or a bite. Also if I thought it was a thorn", next:'bite_root'},
      {label:"I can't put weight on it, or it looks bent or shorter", next:'out_cant_use'},
      {label:"It is tight, hard, or numb, and the pain keeps growing for hours. Also after a hit that didn't seem bad", next:'out_compartment'},
      {label:"One leg is swollen, warm, throbbing, or a different color, with no hit and no pop. Also if I think I pulled a muscle but can't remember when", next:'out_leg_clot'},
      {label:"Dark pee after a hard effort. Or very bad muscle pain with swelling or real weakness, and no single moment of injury", next:'rhabdomyolysis'},
      {label:"None of those. It started in one moment: a pull, a pop, a slip, a fall, or a hit", next:'thigh_sudden'},
      {label:"None of those. It came slowly, or it comes when I run", next:'thigh_slow'},
      {label:"It is on the skin", next:'sk_root'}
    ]
  },
  thigh_sudden:{
    text:"What happened? Pick the first line that fits.",
    opts:[
      {label:"It has hurt for more than a week, or it hurt there before and is now much worse. Or I felt a crack while running", next:'out_thigh_bone'},
      {label:"I can't straighten my knee, or lift the leg with the knee straight", next:'out_quad_torn'},
      {label:"Back of the thigh or the buttock: a pop or a snap, a big bruise, a weak leg, or I can hardly walk", next:'out_ham_torn'},
      {label:"Something hit it, or I fell on it", next:'out_thigh_bruise'},
      {label:"It cramped hard, and the cramp lets go", next:'out_eamc'},
      {label:"Front or inside of the thigh: a pop or a snap, a big bruise, or a weak leg", next:'out_front_torn'},
      {label:"It pulled. I can walk, and the leg isn't weak", next:'out_thigh_strain'},
      {label:"I'm not sure", next:'out_uncertain_pain'}
    ]
  },
  thigh_slow:{
    text:"Which one is closest?",
    opts:[
      {label:"Numb, tingling, or burning, or my back hurts too", next:'back_root'},
      {label:"Both thighs are sore and stiff, a day or two after a hard run. Also if very sore, with normal pee and no swelling", next:'doms'},
      {label:"High at the back, at the bone I sit on. Worse when I sit", next:'out_sit_bone'},
      {label:"In the groin or the front of the hip", next:'out_hip_bone'},
      {label:"One thigh. It aches when I run or put weight on it: in the front, the inside, or just above the knee. Also if I'm not sure of the spot", next:'out_thigh_bone'},
      {label:"Something else, or I'm not sure", next:'out_uncertain_pain'}
    ]
  },
  foot_top:{
    text:"Pick the first line that fits. This is for the top, the middle, the arch, and the outer edge of the foot.",
    opts:[
      {label:"It started with a sudden sharp pain, and I see one or two small holes, a sting, or a bite. Also if I thought it was a thorn", next:'bite_root'},
      {label:"The foot is tight or numb, and hurts more and more, also with the shoe off", next:'out_compartment'},
      {label:"I twisted it, tripped, missed a step, or something fell on it. Or the bottom of the foot is bruised", next:'foot_hurt'},
      {label:"It is hot, red or darker, and swollen, or I have a fever", next:'out_skin_hot'},
      {label:"Sore behind the toes on top, or on the outer edge, in one foot or both. Worse when I walk or run", next:'out_foot_long_bone'},
      {label:"A deep ache in the middle or the arch, not just under the laces, that comes with running. Later it can also hurt when I walk, or at night", next:'out_foot_middle'},
      {label:"Sore along the top, under the laces. Worse in tight shoes, and easier when I loosen them", next:'out_foot_laces'},
      {label:"Something else, or I'm not sure", next:'out_uncertain_pain'}
    ]
  },
  foot_hurt:{
    text:"Which one fits now?",
    opts:[
      {label:"It looks bent, bone shows, or the toes are numb, cold, or a strange color", next:'out_cant_use'},
      {label:"It only hurts at the ankle, and I can stand on it", next:'out_ankle_sprain'},
      {label:"It hurts in the foot itself: the top, the middle, or the outer edge. Also if I can't stand on it, and also if I can walk", next:'out_foot_twist'}
    ]
  },
  foot_arch:{
    text:"Which one is closest?",
    opts:[
      {label:"The arch or the heel hurts most with the first steps after resting, and eases when I walk", next:'plantar-fasciitis'},
      {label:"It aches when I run. Or it started with a twist, or there is a bruise", next:'foot_top'},
      {label:"Something else, or I'm not sure", next:'out_uncertain_pain'}
    ]
  }
});
// Older questions and pages lead here too.
{
  const before = (node, target, label, next) => {
    const at = NODES[node].opts.findIndex(o => o.next === target);
    NODES[node].opts.splice(at < 0 ? NODES[node].opts.length : at, 0, {label, next});
  };
  const lead = (node, label, next, newLabel) => { const o = NODES[node].opts.find(x => x.label === label); o.next = next; if (newLabel) o.label = newLabel; };
  lead('loc_root', "Thigh", 'thigh_root');
  lead('p_foot_top', "Top of the foot", 'foot_top', "Top, middle, or outer edge of the foot");
  lead('p_foot', "Top of the foot, or the toes", 'p_foot_top', "Top, middle, outer edge, or toes");
  NODES.p_foot.text = "Which part of the foot?";
  lead('p_foot_bottom', "Arch", 'foot_arch');
  before('p_foot_bottom', 'p_foot_heel', "The bottom is bruised after a twist or a fall", 'out_foot_twist');
  before('p_foot', 'p_foot_bottom', "Hot, red or darker, and swollen, or I have a fever", 'out_skin_hot');
  before('p_hip', 'q_generic', "The outside of the hip. It comes when I run and gets worse from run to run, or it hurts to stand on that leg", 'out_hip_bone');
  before('p_hip', 'q_generic', "The bone I sit on hurts, mostly when I sit", 'out_sit_bone');
  before('p_hip', 'out_back_bone', "A sudden pop or snap in the buttock or the back of the thigh", 'out_ham_torn');
  lead('p_hip', "The outside of the hip, the buttock, or a muscle I can press on. I can stand on that leg", 'q_generic', "Only sore when I press on it: the outside of the hip, the buttock, or a muscle. I can stand on that leg");
  NODES.p_knee.text = "Pick the first line that fits.";
  before('p_knee', 'it-band', "Just above the knee or deep in the thigh bone, and worse when I run or walk", 'thigh_root');
  before('p_knee', 'it-band', "I can't straighten it, after a fall, a pop, or a stumble", 'out_quad_torn');
  before('p_knee', 'it-band', "The knee is hot and swollen, red or not, or I have a fever", 'out_skin_hot');
  before('p_knee', 'it-band', "Behind the knee or the calf: swollen, warm, or sore", 'p_calf');
  before('p_knee', 'it-band', "It twisted, popped, or is very swollen. Or it locks or gives way", 'out_knee_hurt');
  before('p_foot_ball', 'bruised-ball-of-foot', "It hurts on top too, it is swollen, or it hurts more with each run", 'out_foot_long_bone');
  before('p_calf', 'out_eamc', "The skin is hot, red or darker, and swollen, or I have a fever", 'out_skin_hot');
  before('sk_root', 'q_friction', "Hot, red or darker, painful, and swollen, or it spreads", 'out_skin_hot');
  // A snake bite can feel like a thorn, so ask first wherever the leg hurts.
  ['p_calf', 'p_shin', 'q_ankle'].forEach(n => NODES[n].opts.unshift({label:"It started with a sudden sharp pain, and I see one or two small holes, a sting, or a bite. Also if I thought it was a thorn", next:'bite_root'}));
  // A clot can feel like a cramp or a pulled muscle.
  const clot = "A cramp in one leg that has lasted more than a day, or comes with swelling or warmth in that leg. Also if I think I pulled a muscle";
  lead('p_calf', "One calf is swollen, warm, or sore to touch, and I didn't pull a muscle", 'out_leg_clot', "One calf is swollen or warm, or has been sore for days and the other isn't. Also if I think I pulled a muscle but can't remember when");
  before('p_calf', 'out_eamc', clot, 'out_leg_clot');
  { const o = NODES.c1.opts; o.unshift(o.splice(o.findIndex(x => x.next === 'c_redirect'), 1)[0]); }
  before('c1', 'out_eamc', clot, 'out_leg_clot');
  lead('c1', "One or a few muscles cramp, and the rest of me feels normal", 'out_eamc', "One or a few muscles cramp during or right after a hard effort, and the rest of me feels normal");
  before('c1', 'zz', "Something else, or I'm not sure", 'out_uncertain_pain');
  before('numb_root', 'out_uncertain_pain', "No, but my back hurts too, or I'm numb between the legs", 'back_root');
}
OUTCOMES.out_compartment.symptoms = "The pain is much worse than normal soreness, and it keeps growing for hours. The leg feels tight, full, or hard. It is mostly the lower leg. It can also be the thigh or the foot, above all after a hit. It hurts a lot when someone moves your foot, toes, or knee. The skin or the foot may tingle, burn, or feel numb. Painkillers don't help.";
OUTCOMES.out_compartment.moreSources.push({title:"Acute Compartment Syndrome of the Thigh After Contusion in a Football Player", host:"Cureus (2024)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10916738/"}, {title:"Muscle Contusion (Bruise)", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/muscle-contusion-bruise/"});
OUTCOMES.out_leg_clot.symptoms = "One calf, thigh, or whole leg is swollen, warm, throbbing, or sore to touch. The skin may look red, blue, or darker, and the veins may be swollen. The other leg feels normal. It can also feel like a cramp or a pulled muscle that lasts for days and doesn't get better.";
OUTCOMES.out_leg_clot.moreSources = [{title:"DVT (deep vein thrombosis)", host:"NHS (2026)", url:"https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/"}, {title:"Athletes and Blood Clots", host:"National Blood Clot Alliance (2026)", url:"https://www.stoptheclot.org/news/athletes-and-blood-clots.htm"}];
OUTCOMES.out_leg_clot.steps.unshift("Go to an emergency department now, or call 911: the leg is pale, blue, cold, or numb, or the pain is severe.");
OUTCOMES.out_leg_clot.strength += " The line on a pale, blue, cold, or numb leg is standard medical advice.";
OUTCOMES.out_leg_clot.go.push({label:"The leg is tight or numb, and hurts more and more", id:"out_compartment"}, {label:"It came with a pull, a pop, or a hit to the thigh", id:"thigh_root"}, {label:"One patch of skin is hot and painful, or I have a fever", id:"out_skin_hot"});
OUTCOMES.out_hip_bone.symptoms = "Pain deep in the groin, the front or the outside of the hip, or the front of the upper thigh. It gets worse when you run or put weight on that leg, and it eases when you rest.";
OUTCOMES.out_hip_bone.steps.unshift("A child or a teenager with thigh, knee, hip, or groin pain and a limp, with or without a fall: take the weight off that leg, and get medical care today. The top of the thigh bone can slip out of place. Ask for an X-ray of the hip. If they can't stand on it, call 911.", "You felt a crack or a pop, and now it hurts to walk: don't walk to the finish. Take no more steps, and call 911 or send for help.");
OUTCOMES.out_hip_bone.strength += " The one week for the outside of the hip, calling 911 when you can't stand on it, and the line on fever are our own careful rules.";
OUTCOMES.out_hip_bone.moreSources.push({title:"A completed stress fracture in a marathon runner: Case report", host:"HCPLive (undated)", url:"https://hcplive.com/view/completed-stress-fracture-marathon-runner-case-report"}, {title:"Slipped Capital Femoral Epiphysis", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/"});
OUTCOMES.out_hip_bone.steps.push("Being able to hop on it doesn't rule it out. Don't test it.");
OUTCOMES.out_hip_bone.go.unshift({label:"It is lower, in the thigh", id:"out_thigh_bone"}, {label:"No phone signal: how to get help", id:"out_get_help"});
OUTCOMES.out_cant_use.title = "Can't use the arm or leg: possible broken bone";
OUTCOMES.out_cant_use.steps.unshift("It is the thigh or the hip, and you can't stand on it: don't try to walk out. Call 911 or send for help.");
OUTCOMES.out_hip_bone.action = OUTCOMES.out_hip_bone.action.replace("and see a doctor in the next day or two.", "and see a doctor in the next day or two. If it hurts to walk, or hurts at rest, get medical care today.");
OUTCOMES.out_hip_bone.title = "Pain in the groin, or the front or outside of the hip: possible stress fracture";
OUTCOMES.out_hip_bone.action = OUTCOMES.out_hip_bone.action.replace("take no more steps on it. Get help to leave the course, and go to an emergency department today.", "take no more steps on it, and call 911 or send for help.");
OUTCOMES.out_hip_bone.steps.push("Only the outside of the hip hurts, and you can walk and stand on that leg with no pain: it is more often a sore tendon. Stop running, and see a doctor within a week.", "You also have a fever: go to an emergency department now. The hip joint may be infected.");
OUTCOMES.out_cant_use.body += " A bone can also break in the middle of a run, with no fall.";
OUTCOMES.out_uncertain_pain.stepsTitle = "Call 911 or go to an emergency department now for any of these";
OUTCOMES.out_uncertain_pain.action += " If it comes back when you run, don't run until a doctor has checked it.";
OUTCOMES.out_uncertain_pain.go.push({label:"It hurts on or near a bone, and comes back when I run", id:"stress-fracture"}, {label:"One leg is swollen or warm, or sore for days", id:"out_leg_clot"});
OUTCOMES['stress-fracture'].go.push({label:"It is in the thigh", id:"out_thigh_bone"}, {label:"It is in the middle or on top of the foot", id:"foot_top"});
OUTCOMES['runners-knee'].steps.unshift("A child or a teenager with knee, thigh, hip, or groin pain and a limp: take the weight off that leg, and get medical care today. The top of the thigh bone can slip out of place, and it can hurt only in the knee.");
OUTCOMES['runners-knee'].moreSources.push({title:"Slipped Capital Femoral Epiphysis", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/"});
OUTCOMES['it-band'].moreSources.push({title:"Slipped Capital Femoral Epiphysis", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/"});
OUTCOMES.out_thigh_strain.steps.push("A child or a teenager with knee, thigh, hip, or groin pain and a limp: take the weight off that leg, and get medical care today. The top of the thigh bone can slip out of place, and it can hurt only in the knee.");
OUTCOMES.out_thigh_bruise.steps.push("A child or a teenager with knee, thigh, hip, or groin pain and a limp: take the weight off that leg, and get medical care today. The top of the thigh bone can slip out of place, and it can hurt only in the knee.");
[OUTCOMES.out_thigh_strain, OUTCOMES.out_thigh_bruise].forEach(o => o.moreSources.push({title:"Slipped Capital Femoral Epiphysis", host:"American Academy of Orthopaedic Surgeons", url:"https://www.orthoinfo.org/diseases--conditions/slipped-capital-femoral-epiphysis-scfe/"}));
OUTCOMES['it-band'].steps.unshift("A child or a teenager with knee, thigh, hip, or groin pain and a limp: take the weight off that leg, and get medical care today. The top of the thigh bone can slip out of place, and it can hurt only in the knee.", "Stop running if it hurts to walk, if a sharp pain came during a run and grows, or if the pain is deep, just above the knee, or on the thigh bone. That can be a stress fracture.");
OUTCOMES['it-band'].go = [...(OUTCOMES['it-band'].go || []), {label:"Deep pain above the knee, or it hurts to walk", id:"out_thigh_bone"}];
OUTCOMES.out_ankle_sprain.go = [{label:"The middle, top, or outer edge of the foot hurts too", id:"out_foot_twist"}];
OUTCOMES.doms.go.push({label:"Only one thigh hurts, and it comes back when I run", id:"out_thigh_bone"});
OUTCOMES.out_eamc.steps.unshift("A cramp in one leg that lasts more than a day, or that leg is swollen or warm: this can be a blood clot. Don't rub it. See a doctor today.");
OUTCOMES.out_eamc.steps = OUTCOMES.out_eamc.steps.map(x => x === "When it lets go, rest a little and rub the muscle. Then start again slowly." ? "When it lets go completely, and the leg isn't swollen or warm: rest a little, and rub the muscle gently. Then start again slowly." : x);
OUTCOMES.out_eamc.moreSources = [{title:"Athletes and Blood Clots", host:"National Blood Clot Alliance (2026)", url:"https://www.stoptheclot.org/news/athletes-and-blood-clots.htm"}];
OUTCOMES.out_eamc.go = [{label:"It has lasted more than a day, or that leg is swollen or warm", id:"out_leg_clot"}, {label:"One thigh keeps hurting", id:"thigh_root"}];
OUTCOMES['plantar-fasciitis'].steps.push("It hurts at rest or at night, not only with the first steps: get medical care today. It can be a stress fracture of the heel.");
OUTCOMES['plantar-fasciitis'].go.push({label:"An ache in the arch or the middle when I run", id:"out_foot_middle"});
OUTCOMES.blisters.go = [...(OUTCOMES.blisters.go || []), {label:"Hot, red, and swollen around it, or a fever", id:"out_skin_hot"}];
OUTCOMES.out_gut_bleed.band = "Get medical care today. You threw up blood: call 911";
DECISION_TREES.splice(DECISION_TREES.findIndex(t => t.id === 'headache'), 0,
  { id:'thigh', title:"Thigh pain", blurb:"A pull, a bruise, or something that needs a doctor.", root:'thigh_root' },
  { id:'foot-top', title:"Top, middle, or outer edge of the foot hurts", blurb:"From tight laces to a bone that needs rest now.", root:'foot_top' }
);
DIRECT_INDEX.push('out_thigh_bone','out_ham_torn','out_front_torn','out_quad_torn','out_knee_hurt','out_thigh_strain','out_thigh_bruise','out_sit_bone','out_foot_middle','out_foot_long_bone','out_foot_twist','out_foot_laces','out_skin_hot');

// Only this file's trees exist at this point, because it loads first. Every other file names its category itself.
DECISION_TREES.forEach(t => { t.category = 'physical'; });

// Ids defined in this file (used by contribute.html to link each item to its home file).
// Worked out here because this file loads first. The other files list their ids by hand: add a new id there too, or
// the contribute page shows it under Physical & Medical and links to the wrong file.
const PHYSICAL_IDS = new Set([...Object.keys(OUTCOMES), ...Object.keys(NODES)]);
