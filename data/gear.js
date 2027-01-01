/* Gear & Logistics content.
   Every outcome cites a source. Keep ids stable when editing.
   To suggest a change, open contribute.html. */

const GEAR_IDS = new Set(['start-bike','sbb_root','out_sb_bike','out_sb_run','out_sb_plan','out_sb_essentials','sb_root','start-backcountry','out_blue_bag_where','out_water_treat','out_filter_sawyer','out_filter_platypus','out_filter_general','out_catholes','out_waste_bag','gs_root','gear-sanitation','river_root','out_river','out_emergency_water','out_overdue','av_root','out_avalanche_avoid','out_avalanche_buried','gear-storm','gear-river','gear-avalanche','out_get_help','out_lost','out_cold','out_fuel_plan','out_fuel_ultra','out_pacing_early','out_exit_plan','gl_root','gc_root','gf_root','gp_root','gx_root']);

Object.assign(OUTCOMES, {
  out_fuel_ultra:{
    sports:['ultra','trail-run'],
    severity:'low', title:"Long race: eat carbohydrate every hour, not just when you're hungry",
    body:"The ISSN position stand on ultramarathon nutrition (2019) recommends 150 to 400 calories per hour during racing, with 30 to 50 grams of carbohydrate per hour, from a variety of calorie-dense foods. A 2019 review by Costa and colleagues suggests about 90 grams of carbohydrate per hour for runs of 3 hours or more, but notes that this may not be tolerable during a race for everyone. Newer research suggests trained athletes can tolerate more, up to about 120 grams per hour, and that gut training is what makes higher intakes possible. Start low and build up.",
    action:"Set a schedule for eating, not a feel-based one. Start near the low end of the range for your effort and build up only if your stomach handles it. Practice the amount and the foods you plan to use on your long training runs, so race day has no surprises.",
    source:{title:"International Society of Sports Nutrition Position Stand: nutritional considerations for single-stage ultra-marathon training and racing", host:"Journal of the International Society of Sports Nutrition (2019), doi:10.1186/s12970-019-0312-9", url:"https://doi.org/10.1186/s12970-019-0312-9"}
  },
  out_river:{
    severity:'high', band:"Don't cross if you aren't sure", title:"Water across your way: when not to cross",
    symptoms:"The water is above your knees, it is fast, brown, or very cold, you hear rocks rolling, or you already tried and had to turn back.",
    body:"Fast water knocks people down at knee height, and cold water can take your muscle control within 10 minutes. Rivers rise after rain and on warm days when snow melts.",
    action:"Don't cross if the water is too high, too fast, or too cold. If you tried and turned back, don't try again now. Go back, take another way, or wait. It is better to miss a cutoff, or to spend a night out, than to be swept away. This is true even if a friend on the other side needs help.",
    unordered:true,
    steps:[
      "Trapped by water, or someone was swept away: call 911 now. Don't go in after them.",
      "Test the speed: throw in a stick, and walk beside it. If you can't keep up at a walk, don't cross.",
      "Water often drops overnight. Early morning is the best time for streams fed by snow or ice. After rain, wait until the level goes down.",
      "Never cross above rapids, a waterfall, or trees lying in the water.",
      "If you do cross: choose a straight, wide, shallow place. Undo the hip and chest straps of your pack. Keep your shoes on. Face upstream, use a pole, and cross at a slight angle downstream. Keep two points on the ground.",
      "Agree first who turns back and when. Anyone can say no for the whole group.",
      "If you fall in: get out of your pack at once. Float on your back with your feet pointing downstream, and work toward the bank. Don't try to stand up in fast water."
    ],
    strength:"Good. National Park Service advice for Alaska rivers. The lines about brown water, fallen trees, agreeing as a group, not trying again, and not standing up are common advice. Floating with your feet downstream comes from Yosemite National Park, and not going in after someone from the Red Cross.",
    checked:"2026-12-27",
    source:{title:"Safe River Crossings", host:"National Park Service (2024)", url:"https://home.nps.gov/articles/safe-river-crossings.htm"},
    moreSources:[{title:"Public Information Statement: cold water", host:"National Weather Service, Gray, Maine (2019)", url:"https://www.weather.gov/gyx/HazardOfColdWaterActivities"},{title:"Water Safety", host:"Yosemite National Park, National Park Service (2023)", url:"https://www.nps.gov/yose/planyourvisit/watersafety.htm"},{title:"Water Safety", host:"American Red Cross", url:"https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/water-safety.html"}],
    go:[
      {label:"Someone was swept away, or I'm trapped", id:"out_emergency_water"}
    ]
  },
  out_overdue:{
    severity:'high', band:"Don't wait", title:"Someone hasn't come back: when and how to call 911",
    symptoms:"A runner or hiker is late, doesn't answer, and you are worried. Above all if it's dark or cold, if they have no phone, or if they are ill or alone.",
    body:"You don't have to wait 24 hours. Searchers would rather be called too early than too late. A person who is hurt or lost gets cold quickly at night.",
    action:"Take five minutes to call and text them, call anyone who was with them, and check any shared location. Then call 911 now if it's dark or soon will be, the weather is bad, they are ill, hurt, or a child, or they are two hours or more late. Calling from somewhere else? Ask for the sheriff or police of the county where they went. You don't have to be sure.",
    unordered:true,
    steps:[
      "Only a little late, in daylight, with no other worry: check for the car at the trailhead, and set a time to call. Make it at least two hours before dark.",
      "Have this ready: name, age, health problems, medicines, and how much experience they have.",
      "Where they planned to go, where they parked, and when they left. Car model, color, and plate.",
      "What they wear and carry: colors, shoes, light, phone, food, and warm clothes. Find a recent photo.",
      "If you go to the trailhead, look for the car and tell 911 what you see. Don't start your own search or touch anything unless 911 tells you to.",
      "Keep your phone free and charged. If they come back, call 911 again and say so."
    ],
    prevention:"Before every run alone, tell someone your route, your car, and a time. Agree: \"If you haven't heard from me by then, call 911.\"",
    strength:"Good. Advice from public safety offices and a trail association. One sheriff's page sends adults who aren't at risk to a non-emergency number. Someone overdue outdoors may be in danger, so we say 911. Two hours late, and two hours before dark, are our own rules. We found no study on how long to wait (Dec 27, 2026).",
    checked:"2026-12-27",
    source:{title:"Wilderness Search & Rescue", host:"North Carolina Department of Public Safety", url:"https://www.ncdps.gov/our-organization/emergency-management/em-operations/em-resources/search-rescue/wilderness-search"},
    moreSources:[{title:"Missing Persons", host:"Larimer County Sheriff, Colorado", url:"https://larimer.gov/sheriff/services/information/missing-persons"},{title:"Help Search and Rescue Help You", host:"Washington Trails Association (2015)", url:"https://www.wta.org/go-outside/trail-smarts/search-and-rescue/help-search-and-rescue-help-you"}]
  },
  out_avalanche_avoid:{
    sports:['ultra','trail-run','hiking','sky','skimo','mountaineering','climbing','trekking','snowshoe'],
    severity:'high', band:'Turn around', title:"Steep snow above or below you: when to turn around",
    symptoms:"New avalanches nearby. Cracks that shoot across the snow. A \"whumpf\" sound, or snow that drops under you. A lot of new snow, rain on snow, strong wind, or fast warming.",
    body:"Any one of these means that the snow can slide today. Avalanches start on slopes steeper than about 30 degrees. They can also hit you on flat ground below such a slope. Trees don't make a slope safe.",
    action:"See even one of these signs, or the forecast says High or Extreme: stay off every slope steeper than 30 degrees, and don't walk or stop below one. Turn around. If the way back goes under a steep slope, take another way over gentle ground.",
    unordered:true,
    steps:[
      "Before you go, read the avalanche forecast for your area at avalanche.org.",
      "High means that people are very likely to set off an avalanche. In 2021, four skiers died in Utah in a place that seemed safer because it was less steep.",
      "Considerable is dangerous too. Without avalanche training, stay off steep snow on those days as well.",
      "Measure the slope with a phone app or an inclinometer. Not sure, or close to 30 degrees? Treat it as too steep.",
      "Everyone in the group can say no, and no one has to explain it.",
      "No beacon, probe, shovel, and training in the group: stay out of avalanche terrain."
    ],
    strength:"Strong. Avalanche.org and Ready.gov agree on the signs and the 30 degrees. The advice for Considerable days is our own cautious rule.",
    checked:"2026-12-27",
    source:{title:"Recognize Red Flags", host:"Avalanche.org", url:"https://avalanche.org/avalanche-tutorial/red-flags.php"},
    moreSources:[{title:"Identify Terrain", host:"Avalanche.org", url:"https://avalanche.org/avalanche-tutorial/avalanche-terrain.php"},{title:"High Danger (Level 4)", host:"Avalanche.org", url:"https://avalanche.org/avalanche-encyclopedia/human/resources/north-american-public-avalanche-danger-scale/high-danger-level-4/"},{title:"Be Prepared for an Avalanche", host:"Ready.gov (2021)", url:"https://www.ready.gov/sites/default/files/2021-01/ready_avalanche_info-sheet.pdf"},{title:"Slab Triggered While Skinning - Perceived 'Safer' Area", host:"American Alpine Club accident report", url:"https://americanalpineclub.org/publications/accidents/slab-triggered-while-skinning-perceived-safer-area/"}]
  },
  out_avalanche_buried:{
    sports:['ultra','trail-run','hiking','sky','skimo','mountaineering','climbing','trekking','snowshoe'],
    severity:'high', band:'Search now', title:"Someone is buried by an avalanche: search now",
    body:"Most people who are buried have less than 15 minutes of air. You are their best chance, because rescue teams take longer than that.",
    action:"Check that no more snow is coming. Then start to search at once. If there are enough of you, one person calls 911 or sends an SOS while the others search. If you are alone, a call must not slow down the search.",
    steps:[
      "Everyone with a beacon: switch it from send to search now, also people who only stand and watch.",
      "Look at the last place where you saw them. Search downhill from there.",
      "A hand or a foot: dig there at once. A pole, a glove, or a pack: leave it as a marker, and search around it and below it.",
      "Follow the beacon signal, then probe until you hit something. Leave the probe in.",
      "No beacon signal: push probes, poles, or branches in around anything you found, then where snow piled up: above trees and rocks, in dips, and at the bottom. No shovel: use hands, a pack, or a board.",
      "Dig fast, starting downhill of the probe, in toward the person.",
      "Free the head and chest first. Clear snow out of the mouth and nose.",
      "Not breathing normally: start CPR, with rescue breaths if you know how.",
      "Breathing: keep them flat and warm, and use the page called \"Dangerously cold\". Go to the next person if more are missing.",
      "Not responding but breathing, or throwing up: roll them gently onto their side, still lying level.",
      "Keep phones about 30 feet (10 m) away from a beacon that is searching.",
      "No phone signal: use the page called \"Hurt, ill, or can't go on\"."
    ],
    strength:"Strong for searching at once. Sources differ on when to call: Ready.gov says call first, and wilderness doctors say that the call must not slow down the search. Where to push probes in comes from Avalanche.org. Using poles, branches, or hands is common advice for people without the gear.",
    checked:"2026-12-27",
    source:{title:"Companion Rescue", host:"Avalanche.org (2022)", url:"https://avalanche.org/avalanche-encyclopedia/human/companion-rescue/"},
    moreSources:[{title:"Spot Probing", host:"Avalanche.org", url:"https://avalanche.org/avalanche-encyclopedia/human/companion-rescue/probing/spot-probing/"},{title:"Avalanche accident: companion rescue (2026)", host:"WSL Institute for Snow and Avalanche Research SLF, Switzerland", url:"https://www.slf.ch/fileadmin/user_upload/SLF/Lawinen/Lawinenkunde_und_Praevention/KAT/2026_KAT_Merkblatt_Lawinenunfall_EN.pdf"},{title:"What Is New in Altitude- and Cold-Related Illnesses of Travel: Appraisal and Summary of the Updated Guidelines from the Wilderness Medical Society", host:"International Journal of Environmental Research and Public Health (2025)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11855094/"},{title:"Be Prepared for an Avalanche", host:"Ready.gov (2021)", url:"https://www.ready.gov/sites/default/files/2021-01/ready_avalanche_info-sheet.pdf"}],
    learn:[{name:"Find an avalanche safety class", host:"Avalanche.org", url:"https://avalanche.org/"},{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_emergency_water:{
    severity:'high', band:'Call 911 now', title:"Someone was swept away, or you are trapped by water",
    symptoms:"A person is in fast water, or you can't get out because water is on both sides.",
    body:"People who go in to help often drown too. Cold water can take a person's muscle control within 10 minutes.",
    action:"Call 911 now, and say exactly where you are. Don't go in after them.",
    unordered:true,
    steps:[
      "Reach with a pole or a branch, or throw a rope or anything that floats. Lie down when you reach out. Never tie the rope to yourself.",
      "One person moves downstream on safe ground and keeps the swimmer in sight. Another stands still and points at them.",
      "Shout to them: \"Get out of your pack. On your back, feet first.\"",
      "Out of the water and not breathing normally: start CPR. If you were trained, begin with 2 rescue breaths. If not, push hard and fast in the center of the chest. Alone, and nobody has called yet: give 2 minutes of care first, then call 911.",
      "Out of the water and breathing: get them out of the wind, and wrap them up over their wet clothes. Take wet clothes off only inside a warm place. Confused or very sleepy: use the page called \"Dangerously cold\".",
      "Coughing or short of breath after being under water: they need a hospital, even if they feel better.",
      "Trapped between rivers: go to the highest dry ground. Stay warm and wait. Water often drops overnight, but it can still rise first. Watch it, and move higher if it does.",
      "No phone signal: use the page called \"Hurt, ill, or can't go on\"."
    ],
    strength:"Standard water rescue rules: reach or throw, don't go. The Red Cross and the National Park Service give the parts about not going in and floating on your back. The rest is common rescue advice.",
    checked:"2026-12-27",
    source:{title:"Water Safety", host:"American Red Cross", url:"https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/water-safety.html"},
    moreSources:[{title:"CPR with rescue breaths vital to resuscitation after drowning", host:"American Heart Association (2024)", url:"https://www.heart.org/en/news/2024/11/12/cpr-with-rescue-breaths-vital-to-resuscitation-after-drowning"},{title:"Public Information Statement: cold water", host:"National Weather Service, Gray, Maine (2019)", url:"https://www.weather.gov/gyx/HazardOfColdWaterActivities"},{title:"Water Safety", host:"Yosemite National Park, National Park Service (2023)", url:"https://www.nps.gov/yose/planyourvisit/watersafety.htm"}],
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_lost:{
    sports:['ultra','trail-run','hiking','sky','skimo','mountaineering','trekking'],
    severity:'mid', band:'Stop and reset', title:"Lost or off course: stop, stay calm, and think",
    body:"You can get lost even on a marked course. Hurrying on can make it worse. Searchers find you faster if you stay in one place.",
    action:"Stop. Drink, eat, and look around before you move. Go back only as far as the last marker you're sure of. If it's getting dark, or you are hurt, very tired, or not sure of the way, stay where you are and call 911 now. Don't wait until your phone or your light is empty.",
    unordered:true,
    steps:[
      "After dark, stay put until daylight. Moving in the dark, you can fall or get more lost.",
      "Get out of the wind. Put on every layer. Sit on your pack or on branches, not on the ground.",
      "No signal: try to call 911 anyway, because any phone company's network must carry the call. If the call fails, try a text to 911. Not every place takes texts.",
      "Save your battery: screen dark, other apps closed. Don't switch the phone off if you have called for help. Answer every call, also from numbers you don't know.",
      "Make yourself easy to see and hear: bright clothes, a flashing light, and shouts or a whistle when you hear someone.",
      "Tense and relax your muscles to stay warm. Stumbling, mumbling, or very sleepy: use the page called \"Dangerously cold\"."
    ],
    prevention:"Tell someone your route and when you'll be back. Carry a light, a warm layer, and a charged phone, also on a short run.",
    strength:"Good for staying put (US Forest Service) and for what to do while you wait (Washington Trails Association). Calling without your own signal comes from the FCC. The battery tips are common rescue advice.",
    checked:"2026-12-27",
    moreSources:[{title:"If You Get Lost", host:"US Forest Service", url:"https://www.fs.usda.gov/visit/know-before-you-go/if-you-get-lost"},{title:"Help Search and Rescue Help You", host:"Washington Trails Association (2015)", url:"https://www.wta.org/go-outside/trail-smarts/search-and-rescue/help-search-and-rescue-help-you"},{title:"Text to 911: What You Need to Know", host:"Federal Communications Commission", url:"https://www.fcc.gov/consumers/guides/what-you-need-know-about-text-911"},{title:"Wireless 911 Service", host:"Federal Communications Commission", url:"https://www.fcc.gov/consumers/guides/wireless-911-service"}],
    source:{title:"Navigating adversity: non-completion and evacuation of trail runners at the 2022 Magoebaskloof Forest Marathon", host:"South African Journal of Sports Medicine (2026), University of Pretoria repository", url:"https://repository.up.ac.za/items/5e82369c-58b4-48a2-879c-2f28fa7e0aa1"},
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"I'm hurt, ill, or can't go on", id:"out_get_help"}
    ]
  },
  out_cold:{
    severity:'mid', band:'Act now, while you still can', title:"Getting cold or wet: get out of the wind, layer up, and go down",
    body:"Wet clothes and wind can make you dangerously cold in a short time, even in summer. The first signs are shivering, clumsy hands, and getting quiet or grumpy. Stumbling or mumbling means that the cold has reached your brain. That is already an emergency. In a review of trail running deaths in news reports (2025), cold weather was the most common outside cause.",
    action:"Get out of the wind now. Put on every dry layer you have, with something waterproof on top. Eat. If you still walk and talk normally and you know the way, keep moving, away from high or open ground, to the nearest shelter, aid station, or road. If you stumble, mumble, aren't sure of the way, or can't get warm, stop and call 911 now. Don't wait until you feel worse.",
    unordered:true,
    steps:[
      "You were under water, and you cough or are short of breath? Get to a hospital, even if you feel better.",
      "Wet and cold, with no rain or wind layer, and high ground ahead: don't go up. Turn back or go down.",
      "Tell someone near you. Watch each other's speech, hands, and walking. Cold makes it hard to notice your own signs.",
      "If you have to stop, sit on your pack, not on the ground, and huddle with others.",
      "Send for help early, and give your location. Rescue can take hours.",
      "Alone, and you can't go on: call 911 now and give your location. Sit on your pack, out of the wind, with every layer on and your head covered.",
      "Confused, very sleepy, stumbling, mumbling, or no longer shivering: this is now an emergency. Use the page called \"Dangerously cold\"."
    ],
    prevention:"Carry a waterproof layer and a warm layer in the mountains, even when the race doesn't require them.",
    strength:"Good for warming up (Wilderness Medical Society). Turning back early is our own rule. It comes from accident reports, not from a study.",
    checked:"2026-12-27",
    source:{title:"Accidental Hypothermia: Guidelines from the Wilderness Medical Society", host:"American Family Physician (2020)", url:"https://www.aafp.org/pubs/afp/issues/2020/1101/p571.html"},
    moreSources:[
      {title:"Trail Running Safety: A Review of Serious Adverse Events Reported in Online News Articles", host:"Wilderness & Environmental Medicine (2025)", url:"https://repository.up.ac.za/server/api/core/bitstreams/55430fce-09b0-4fba-b86d-6b3e0fef1d94/content"}
    ],
    learn:[{name:"How To Avoid, Recognize and Treat Hypothermia", host:"Washington Trails Association", url:"https://www.wta.org/go-outside/trail-smarts/how-to/how-to-avoid-prevent-and-recognize-hypothermia"}],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"Skin is white, hard, or numb", id:"out_frostbite"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  },
  out_fuel_plan:{
    prerace:true,
    severity:'low', title:"Eat on a schedule. Drink when you're thirsty.",
    body:"Eating by the clock helps on long days: the ISSN position stand on ultramarathon nutrition (2019) suggests 150 to 400 calories an hour. Drinking is different, and experts don't fully agree. The international group on low blood sodium (2015) says drinking when you feel thirsty is the safest plan, because drinking more than you lose can be dangerous. The ISSN suggests 450 to 750 ml an hour while racing. The ACSM (2007) says needs differ from person to person, and to avoid losing more than about 2% of your body weight. All of them warn about blood salt going out of balance.",
    steps:[
      "Set a time to eat, such as every 30 minutes, and practice it in training.",
      "Carry fluid, and know where you can refill it.",
      "Drink when you feel thirsty. Stop when you don't. Don't force it.",
      "Weigh yourself before and after a long training run. If you weigh more afterward, you drank too much."
    ],
    action:"Write down when you will eat and what. Carry fluid, and drink when you feel thirsty. Don't force yourself to finish a set amount. Test the plan on long training runs.",
    strength:"Good for eating on a schedule. Experts disagree on how much to drink, so both views are here.",
    checked:"2026-12-27",
    source:{title:"Statement of the 3rd International Exercise-Associated Hyponatremia Consensus Development Conference", host:"British Journal of Sports Medicine (2015)", url:"https://bjsm.bmj.com/content/49/22/1432"},
    moreSources:[
      {title:"ISSN Position Stand: nutritional considerations for single-stage ultra-marathon training and racing", host:"Journal of the International Society of Sports Nutrition (2019), summary read", url:"https://doi.org/10.1186/s12970-019-0312-9"},
      {title:"ACSM position stand: Exercise and fluid replacement", host:"American College of Sports Medicine (2007), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/17277604/"}
    ],
    learn:[
      {name:"The basics on hyponatremia, by a doctor who studied Western States runners", host:"UltraRunning Magazine (2014)", url:"https://ultrarunning.com/featured/the-basics-on-hyponatremia/"}
    ]
  },
  out_pacing_early:{
    prerace:true,
    severity:'low', title:"Went out too fast? Plan a slowdown on purpose",
    body:"In a study of the 100 km Lauf Biel (2000 to 2009), the top ten male finishers slowed over the first two segments and held most of their pace later (Knechtle and colleagues, 2015). That's one race, men only, and descriptive, but it suggests planning an early slowdown rather than racing the first hours by feel.",
    action:"Slow down on purpose now, not later. Check your effort for the next hour. Eat on your schedule, even if you aren't hungry. Drink when you feel thirsty. Pick your next checkpoint and aim to hold effort until you reach it.",
    source:{title:"Pacing strategy in male elite and age-group 100 km ultra-marathoners", host:"Open Access Journal of Sports Medicine (2015) / PMC", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4376307"}
  },
  out_get_help:{
    severity:'high', band:'Call for help now', title:"Hurt, ill, or can't go on: how to get help, also with no signal",
    symptoms:"You can't walk out, or it isn't safe to try. You may be alone.",
    body:"Help can take hours outdoors. The earlier you call, the better, even if you aren't sure that it's bad enough. The two things that matter most are staying warm and being easy to find.",
    action:"Call 911 now, and say where you are first. No signal: try 911 anyway, because any phone company's network must carry the call. If the call fails, try a text to 911, or the satellite SOS on your phone, watch, or tracker.",
    unordered:true,
    steps:[
      "Bleeding a lot: press hard with a clean cloth, and don't let go. If an arm or leg still bleeds heavily, use a tourniquet if there is one, 2 to 3 inches from the wound, on the side toward the body, not on a joint. Don't loosen it.",
      "Cold or wet, but you walk and talk normally and know the way? Keep moving down, out of the wind, toward people. Ill high in the mountains? Go down.",
      "Tell them: your location (from a map app, a mile marker, or the last aid station), what happened, how many people, and what you wear.",
      "The line drops: call again. They may not be able to call you back.",
      "Nothing works: leave the text sending, and try again from a more open or higher spot close by, if that is safe.",
      "With others: one person stays with the hurt person. One or two go for help, with the location and the problem written down.",
      "Alone, and you can't walk safely or don't know the way: stay in one place. If nobody knows where you are and no call went through, be as easy to see and hear as you can, near a trail or an open place if one is close.",
      "Get out of the wind. Put on every layer, and cover your head. Sit on your pack or on branches, not on the ground. Eat something if you can.",
      "Be easy to find: bright clothes, a light, a whistle or shouts. Three of anything, again and again, means that you need help.",
      "Save your battery: screen dark, other apps closed.",
      "In a race: ask every runner who passes to tell the next aid station your number and where you are."
    ],
    prevention:"Carry a warm layer, a light, a whistle, and a charged phone. Where there is no signal, a satellite device is the most reliable way to call. Before a race, look for the emergency number on your bib or in the runner guide, and save it in your phone.",
    strength:"Good. The FCC on calling without your own signal, and rescue groups and the National Park Service on waiting for help. The bleeding line comes from the Red Cross. The lines about moving on when cold, trying a more open spot, races, and the battery are common advice.",
    checked:"2026-12-27",
    source:{title:"Help Search and Rescue Help You", host:"Washington Trails Association (2015)", url:"https://www.wta.org/go-outside/trail-smarts/search-and-rescue/help-search-and-rescue-help-you"},
    moreSources:[{title:"How to Apply a Tourniquet", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet"},{title:"Wireless 911 Service", host:"Federal Communications Commission", url:"https://www.fcc.gov/consumers/guides/wireless-911-service"},{title:"Text to 911: What You Need to Know", host:"Federal Communications Commission", url:"https://www.fcc.gov/consumers/guides/what-you-need-know-about-text-911"},{title:"Wilderness Safety", host:"Yosemite National Park, National Park Service", url:"https://www.nps.gov/yose/planyourvisit/wilderness_safety.htm"}],
    go:[
      {label:"Bleeding a lot", id:"out_bleeding"},
      {label:"Lost", id:"out_lost"},
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"}
    ]
  },
  out_exit_plan:{
    sports:['ultra','trail-run','road-run','tri','road-bike','gravel','mtb','sky','skimo'],
    prerace:true,
    severity:'low', title:"Stopping early: how to leave the course safely",
    body:"In the same 2022 South African marathon, most runners who didn't finish (63% of those surveyed) hiked back to the nearest aid station, and 19% were then taken out by shuttle (Maleka and colleagues, 2026). Knowing your exit points ahead of time makes a stop safer.",
    action:"Stopping now: go to the nearest aid station or road, and tell race staff that you are out, so that nobody searches for you. Hurt, ill, cold, or can't go on: call for help now, at the race's number or 911. For next time: before race day, save the race's emergency number in your phone. It is often on the bib or in the runner guide. Mark the aid stations and the nearest road or exit on your route. Tell your crew or a friend your exit plan and check-in times. If you want to stop, head to the nearest aid station rather than pushing further along the course.",
    source:{title:"Navigating adversity: non-completion and evacuation of trail runners at the 2022 Magoebaskloof Forest Marathon", host:"South African Journal of Sports Medicine (2026), University of Pretoria repository", url:"https://repository.up.ac.za/items/5e82369c-58b4-48a2-879c-2f28fa7e0aa1"},
    go:[
      {label:"I'm hurt, ill, cold, or can't go on", id:"out_get_help"}
    ]
  }
});

Object.assign(NODES, {
  gl_root:{
    text:"What is happening?",
    opts:[
      {label:"I'm lost, or not sure where I am", next:'out_lost'},
      {label:"Someone I'm waiting for hasn't come back", next:'out_overdue'},
      {label:"I'm hurt, ill, cold, or can't go on", next:'out_get_help'},
      {label:"I feel OK, but I need to stop or leave the course", next:'out_exit_plan'}
    ]
  },
  river_root:{
    text:"What is happening?",
    opts:[
      {label:"Someone was swept away, or we are trapped by water", next:'out_emergency_water'},
      {label:"I want to cross, or I tried and turned back", next:'out_river'}
    ]
  },
  av_root:{
    text:"What is happening?",
    opts:[
      {label:"Someone is buried or missing in the snow", next:'out_avalanche_buried'},
      {label:"I'm going onto steep snow, or below it", next:'out_avalanche_avoid'}
    ]
  },
  gc_root:{
    text:"Are you (or they) confused, very sleepy, stumbling, mumbling, or not able to walk? Or has the shivering stopped while still cold?",
    opts:[
      {label:"Yes", next:'out_hypothermia'},
      {label:"No, but some skin is white, gray, hard, or numb", next:'out_frostbite'},
      {label:"No, but my feet have been wet for hours", next:'out_wet_feet'},
      {label:"No. Cold, wet, shivering, or clumsy hands, but thinking clearly and able to walk", next:'out_cold'}
    ]
  },
  gf_root:{
    text:"Which sounds closer?",
    opts:[
      {label:"Confused, very drowsy, or acting strangely", next:'out_emergency'},
      {label:"I drank a lot (it counts even if I still feel thirsty), and I feel sick, shaky, dizzy, bloated, or puffy", next:'out_hyponatremia'},
      {label:"Hot and flushed, sweating heavily, but thinking clearly", next:'out_heat_exhaustion'},
      {label:"Very thirsty, with a dry mouth and dark yellow pee, and not puffy", next:'out_dehydration'},
      {label:"Sick to my stomach, throwing up, or diarrhea", next:'g_root'},
      {label:"I haven't been eating regularly", next:'out_fuel_plan'}
    ]
  },
  gp_root:{
    text:"Where are you in the race?",
    opts:[
      {label:"Early, and I went out too fast", next:'out_pacing_early'},
      {label:"Late, and I've slowed a lot", next:'out_fuel_plan'}
    ]
  }
});

// First-ultra branch on the fueling tree
NODES.gf_root.opts.push({label:"I'm planning my first long race and want to know how much to eat", next:'out_fuel_ultra'});

DECISION_TREES.push(
  { id:'gear-lost', category:'gear', title:"Lost, someone is overdue, or you need to stop", blurb:"For the person out there, and for the person waiting at home.", root:'gl_root' },
  { id:'gear-storm', category:'gear', title:"Thunder or lightning", blurb:"What to do now, and what to do if someone is hit.", root:'storm_root' },
  { id:'gear-river', category:'gear', title:"A river or stream blocks the way", blurb:"When not to cross, and what to do instead.", root:'river_root' },
  { id:'gear-avalanche', sports:['ultra','trail-run','hiking','sky','skimo','mountaineering','climbing','trekking','snowshoe'], category:'gear', title:"Steep snow or an avalanche", blurb:"When to turn around, and what to do if someone is buried.", root:'av_root' },
  { id:'gear-cold', category:'gear', title:"Getting cold or wet", blurb:"Cold can turn dangerous quickly, especially after you stop moving.", root:'gc_root' },
  { id:'gear-fuel', category:'gear', title:"Fueling, fluids, or heat", blurb:"Most long-day problems start with what's going in, or how hot you're getting.", root:'gf_root' },
  { id:'gear-pacing', category:'gear', title:"Pacing: went out too fast, or slowing late", blurb:"Plan the pace and the fuel together.", root:'gp_root' }
);

Object.assign(OUTCOMES, {
  out_catholes:{
    severity:'low', band:'Dig it right', title:"Going to the bathroom on the trail: the cat hole",
    body:"Leave No Trace guidance is to dig a cat hole 6 to 8 inches deep and 4 to 6 inches wide, at least 200 feet (about 70 to 80 adult paces) from water, trails, and camp. Cover it with natural material when you finish. Bury toilet paper deep in the hole or pack it out. Menstrual products and wipes should be packed out.",
    steps:[
      "Carry a small trowel and hand sanitizer.",
      "Walk at least 200 feet (about 70 to 80 adult paces) from water, trails, and camp. Avoid sandy washes and low spots where runoff collects.",
      "Dig a hole 6 to 8 inches deep and 4 to 6 inches wide.",
      "Go in the hole.",
      "Put toilet paper in the hole and cover it with soil. Pack out toilet paper if you don't bury it.",
      "Cover the hole with natural material when you finish.",
      "Pack out menstrual products and wipes. Clean your hands with sanitizer."
    ],
    action:"Carry a small trowel and hand sanitizer that doesn't need rinsing. Walk at least 200 feet away from water, trails, and camp, and avoid sandy washes and low spots where runoff collects. Dig the hole, go, cover it, and sanitize your hands. Pack out what you don't bury.",
    source:{title:"Principle 3: Dispose of Waste Properly", host:"Leave No Trace Center for Outdoor Ethics", url:"https://lnt.org/learn/principle-3"}
  },
  out_waste_bag:{
    severity:'mid', band:'Check the rules first', title:"I have to carry my poop out: how to use a pack-out (blue) bag",
    body:"Some places require you to pack out solid human waste. Zion National Park requires carrying it out from all canyons, including the Narrows, and offers disposal bags at its bookstore and through local outfitters. Leave No Trace also notes that land managers may require pack-out in fragile settings, such as narrow canyons.",
    steps:[
      "Check the rules for the park or area before you go, including whether you have to carry waste out.",
      "Get the bags before you leave. Ask the permit office or bookstore where to buy them.",
      "Open the outer bag and pull out the inner liner. Take out the hand sanitizer and toilet paper.",
      "Sit over the bag and hold the plastic bag around your hips so it catches the waste.",
      "When you're done, use the cinch loop on the inner pouch to seal and tie it off.",
      "Run your fingers along the zip seal on the outer bag to close it.",
      "Check that the seal has no openings or leaks before you store the bag.",
      "On a multi-day trip, keep the used bag in the bottom of your pack, away from food.",
      "Carry out all solid human waste, toilet paper, and feminine hygiene products.",
      "Dispose of the bag only where the land manager says to."
    ],
    action:"Carry one bag per person per night when the area requires it. Seal it, check it, and carry it out. Ask the park where to dispose of it.",
    links:[{name:"How to use a WAG bag", url:"https://thedyrt.com/magazine/gear/wag-bag-camping-waste/", note:"step-by-step use and disposal"}],
    source:{title:"Zion National Park: Carry Out Solid Human Waste (park staff statements)", host:"National Parks Traveler (2025)", url:"https://www.nationalparkstraveler.org/node/20195"}
  }
});

Object.assign(NODES, {
  gs_root:{
    text:"What do you need?",
    opts:[
      {label:"I need to poop", next:'out_catholes'},
      {label:"Do I have to carry my poop out?", next:'out_waste_bag'}
    ]
  }
});

DECISION_TREES.push(
  { id:'gear-sanitation', category:'gear', title:"Sanitation: bathroom, waste, and water", blurb:"Where to go, how to pack out waste, and how to treat water and keep a filter flowing.", root:'gs_root' }
);

Object.assign(OUTCOMES, {
  out_blue_bag_where:{
    severity:'low', band:'Check before you go', title:"Which parks require you to carry waste out",
    body:"More parks and wilderness areas now require you to carry out solid human waste. Zion requires it in all canyons, including the Narrows. Guadalupe Mountains requires a toilet bag system for overnight wilderness permits. Rio Grande Wild and Scenic River requires commercial and private river parties to pack out waste on overnight trips. Rules change, so check each land manager's current rules before you go.",
    action:"Look up the park or wilderness before you leave. Ask the permit office or bookstore about bags. The Rio Grande page was last updated in 2013, and one Guadalupe page still has older burial advice, so confirm both with the park before relying on them.",
    source:{title:"Zion National Park: Carry Out Solid Human Waste (park staff statements)", host:"National Parks Traveler (2025)", url:"https://www.nationalparkstraveler.org/node/20195"},
    links:[
      {name:"Guadalupe Mountains National Park", url:"https://home.nps.gov/thingstodo/gumo_human_waste_wilderness.htm", note:"overnight wilderness permits"},
      {name:"Rio Grande Wild and Scenic River", url:"https://www.nps.gov/rigr/planyourvisit/humanwaste.htm", note:"commercial and private river parties on overnight trips"},
      {name:"Zion National Park (via National Parks Traveler)", url:"https://www.nationalparkstraveler.org/node/20195", note:"all canyons, including the Narrows"}
    ]
  },
  out_water_treat:{
    severity:'low', band:'Treat before you drink', title:"Treating water: boil, filter, or disinfect",
    body:"The CDC says boiling is the most reliable method: boil for 1 minute, or 3 minutes above 6,500 feet. A filter rated 0.3 micron or smaller stops bacteria, and a cyst-certified filter also stops Giardia and Cryptosporidium. Filters do not remove viruses. Chlorine and iodine are only somewhat effective against Giardia and are not effective against Cryptosporidium. Chlorine dioxide is effective against Giardia. UV works only in clear water.",
    steps:[
      "If the water is cloudy, filter it first.",
      "To boil, bring water to a rolling boil. Keep it boiling for 1 minute, or 3 minutes above 6,500 feet.",
      "To filter, use a filter rated 0.3 micron or smaller. Choose a cyst-certified filter if you need to stop Giardia and Cryptosporidium.",
      "To use a chemical, follow the product label exactly, including the wait time.",
      "Remember that filters do not remove viruses. Boiling is the most reliable method."
    ],
    action:"If the water is cloudy, filter it first, then treat it. If you rely on a filter alone, it won't stop viruses. If you use a chemical, follow the label exactly, including the wait time. For dosing and warnings on chemical treatments, see the CDC travel guidance and the product label.",
    source:{title:"Backcountry Water Treatment", host:"Centers for Disease Control and Prevention (CDC)", url:"https://www.cdc.gov/healthywater/pdf/drinking/Backcountry_Water_Treatment-508.pdf"}
  },
  out_filter_sawyer:{
    severity:'low', band:'Clean it and backflush', title:"Sawyer filter is slow: backflush until it runs clear",
    body:"Water flows through a filter by passing through thousands of tiny hollow fibers. Over time, dirt builds up inside them and the flow slows. Backflushing means pushing clean water backward through the filter, the opposite way water normally flows, to push the dirt out. Keep backflushing until the water coming out the dirty end runs clear. Sawyer recommends backflushing when the flow slows down.",
    steps:[
      "Get the Sawyer syringe and some clean water. Use water you have already treated.",
      "Fill the syringe with clean water.",
      "Attach the syringe to the clean end of the filter. The clean end is the end you drink from.",
      "Push the plunger firmly. The water goes backward through the filter and comes out the dirty end. Aim the dirty end at the ground, away from any stream or lake.",
      "Refill the syringe and push again. Keep going until the water coming out runs clear and flows easily.",
      "If it is still slow, soak the filter in hot water, no hotter than you can comfortably keep your finger in, for 2 hours. Then backflush again until it runs clear.",
      "If your water is mineral-rich, soak the filter in vinegar for 30 minutes, then backflush with hot water until it runs clear."
    ],
    diagram:'<svg viewBox="0 0 440 170" role="img" aria-label="Backflush diagram: push clean water into the clean end of the filter, opposite the normal flow"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs><rect x="30" y="50" width="70" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="75" text-anchor="middle" font-size="12" fill="currentColor">Syringe or bottle</text><text x="65" y="110" text-anchor="middle" font-size="12" fill="currentColor">Clean water</text><rect x="150" y="40" width="120" height="60" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="210" y="75" text-anchor="middle" font-size="13" fill="currentColor">Filter</text><text x="330" y="75" text-anchor="middle" font-size="12" fill="currentColor">Dirty end</text><line x1="104" y1="70" x2="146" y2="70" stroke="currentColor" stroke-width="2.5" marker-end="url(#ah)"/><text x="125" y="62" text-anchor="middle" font-size="11" fill="currentColor">Push</text><line x1="300" y1="130" x2="160" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ah)"/><text x="230" y="152" text-anchor="middle" font-size="11" fill="currentColor">Normal flow: dirty in, clean out</text></svg>',
    action:"Fill the Sawyer syringe with clean water, attach it to the clean end, and push. Keep backflushing until the water runs clear.",
    source:{title:"5 Sawyer Squeeze Hacks for Hikers", host:"Sawyer (manufacturer blog)", url:"https://www.sawyer.com/blog/5-sawyer-squeeze-hacks-for-hikers"}
  },
  out_filter_platypus:{
    severity:'low', band:'Clean it and backflush', title:"Platypus filter is slow: backflush until it runs clear",
    body:"Water flows through a filter by passing through thousands of tiny hollow fibers. Over time, dirt builds up inside them and the flow slows. Platypus says clean water passed in the clean side and out the dirty side rinses the particles out of the fibers. Keep backflushing until the water runs clear. Platypus recommends backflushing after every 10 liters you filter.",
    steps:[
      "Get a clean bottle and some clean water. Use water you have already treated.",
      "Fill the bottle with clean water.",
      "Attach the bottle to the clean end of the filter, using the fitting that came with your filter. Your Platypus instructions show which fitting to use.",
      "Squeeze the bottle to push the water backward through the filter and out the dirty end. Do this away from any stream or lake.",
      "Refill the bottle and keep going until the water coming out runs clear and flows easily.",
      "If it is still slow, check your Platypus instructions. You can also call Cascade Designs at 1-800-531-9531."
    ],
    diagram:'<svg viewBox="0 0 440 170" role="img" aria-label="Backflush diagram: push clean water into the clean end of the filter, opposite the normal flow"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs><rect x="30" y="50" width="70" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="75" text-anchor="middle" font-size="12" fill="currentColor">Syringe or bottle</text><text x="65" y="110" text-anchor="middle" font-size="12" fill="currentColor">Clean water</text><rect x="150" y="40" width="120" height="60" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="210" y="75" text-anchor="middle" font-size="13" fill="currentColor">Filter</text><text x="330" y="75" text-anchor="middle" font-size="12" fill="currentColor">Dirty end</text><line x1="104" y1="70" x2="146" y2="70" stroke="currentColor" stroke-width="2.5" marker-end="url(#ah)"/><text x="125" y="62" text-anchor="middle" font-size="11" fill="currentColor">Push</text><line x1="300" y1="130" x2="160" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ah)"/><text x="230" y="152" text-anchor="middle" font-size="11" fill="currentColor">Normal flow: dirty in, clean out</text></svg>',
    action:"Fill a clean bottle with treated water, attach it to the clean end of the filter, and squeeze. Keep going until the water runs clear.",
    source:{title:"Platypus Frequently Asked Questions", host:"Cascade Designs (Platypus maker)", url:"https://cascadedesigns.com/pages/faq-platypus"}
  },
  out_filter_general:{
    severity:'low', band:'Clean it and backflush', title:"Filter is slow: backflush until it runs clear",
    body:"A filter slows down when dirt builds up inside its tiny hollow fibers. Backflushing means pushing clean water backward through the filter, the opposite way water normally flows, to push the dirt out. Keep backflushing until the water runs clear.",
    steps:[
      "Look at the brand name on your filter. If it says Sawyer or Platypus, use that page instead.",
      "Get clean water that you have already treated, and a syringe or clean bottle that fits the clean end of the filter.",
      "Attach it to the clean end of the filter, which is the end you drink from.",
      "Push the water backward through the filter, out the dirty end. Do this away from any stream or lake.",
      "Keep going until the water coming out runs clear and flows easily.",
      "If it is still slow, check your filter's manual."
    ],
    diagram:'<svg viewBox="0 0 440 170" role="img" aria-label="Backflush diagram: push clean water into the clean end of the filter, opposite the normal flow"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs><rect x="30" y="50" width="70" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="75" text-anchor="middle" font-size="12" fill="currentColor">Syringe or bottle</text><text x="65" y="110" text-anchor="middle" font-size="12" fill="currentColor">Clean water</text><rect x="150" y="40" width="120" height="60" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="210" y="75" text-anchor="middle" font-size="13" fill="currentColor">Filter</text><text x="330" y="75" text-anchor="middle" font-size="12" fill="currentColor">Dirty end</text><line x1="104" y1="70" x2="146" y2="70" stroke="currentColor" stroke-width="2.5" marker-end="url(#ah)"/><text x="125" y="62" text-anchor="middle" font-size="11" fill="currentColor">Push</text><line x1="300" y1="130" x2="160" y2="130" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ah)"/><text x="230" y="152" text-anchor="middle" font-size="11" fill="currentColor">Normal flow: dirty in, clean out</text></svg>',
    action:"Check the brand on your filter. Then push clean water backward through it until it runs clear.",
    source:{title:"Sawyer Filter Backwashing Tips and Tricks", host:"Sawyer (manufacturer resource)", url:"https://www.sawyer.com/resources/backwashing-tips-and-tricks"}
  }
});

Object.assign(NODES, {
  fs_root:{
    text:"Which water filter do you have?",
    opts:[
      {label:"Sawyer", next:'out_filter_sawyer'},
      {label:"Platypus", next:'out_filter_platypus'},
      {label:"I'm not sure", next:'out_filter_general'}
    ]
  }
});

Object.assign(OUTCOMES, {
  out_sb_plan:{
    severity:'low', band:'Start here', title:"Before you go: plan, tell someone, and know your route",
    body:"Backcountry means you are far from help, so the planning you do at home matters most. The National Park Service says to tell someone where you are going and when to expect you back. Know how to use your map and compass or GPS before you go, and bring a paper map as a backup. Prepare for sudden changes in weather.",
    steps:[
      "Tell a trusted person where you are going, which trail or area, and when you expect to be back. Tell them when to call for help if you don't return.",
      "Learn to read a topographic map and use a compass or GPS before you leave home.",
      "Carry a paper map as a backup, even if you use a phone or GPS.",
      "Check the weather for the area, and plan for it to change quickly.",
      "Check the area's rules before you go. Some parks require permits or have fire restrictions."
    ],
    action:"Write down your route and return time, leave a copy with someone, and practice using your map before you go.",
    source:{title:"The Ten Essentials", host:"U.S. National Park Service", url:"https://www.nps.gov/articles/10essentials.htm"}
  },
  out_sb_essentials:{
    severity:'low', band:'Pack these', title:"What to pack: the Ten Essentials",
    body:"The National Park Service recommends carrying these ten categories of gear on every trip, whether it's a short walk or an overnight. They are navigation, sun protection, extra clothing, illumination, first-aid supplies, fire, a repair kit and tools, extra food, water and treatment, and emergency shelter. One difference: the Park Service says to drink before you feel thirsty. For long, hard efforts, an international group of experts on low blood sodium says to drink when you feel thirsty, because drinking too much can be dangerous. This page follows the second advice.",
    moreSources:[{title:"Statement of the 3rd International Exercise-Associated Hyponatremia Consensus Development Conference", host:"British Journal of Sports Medicine (2015)", url:"https://bjsm.bmj.com/content/49/22/1432"}],
    steps:[
      "Navigation: a map, a compass, and a GPS. Bring a paper map as a backup.",
      "Sun protection: sunglasses, sunscreen, and a hat.",
      "Extra clothing: a jacket, hat, gloves, and a rain shell. Choose bright colors so rescuers can spot you.",
      "Illumination: a headlamp or flashlight, and spare batteries. A headlamp keeps your hands free.",
      "First-aid supplies: a kit for your trip, with any regular medications you take.",
      "Fire: matches or a lighter, plus fire starters. Know the area's fire rules.",
      "Repair kit and tools: duct tape, a knife, a multi-tool, and scissors.",
      "Nutrition: an extra day's worth of mostly no-cook, energy-rich food.",
      "Hydration: water, and supplies to treat water. Drink as soon as you feel thirsty. Don't force down more than you want.",
      "Emergency shelter: a tent, space blanket, tarp, or bivy."
    ],
    action:"Check your pack against this list before you leave home, then again before you start hiking.",
    source:{title:"The Ten Essentials", host:"U.S. National Park Service", url:"https://www.nps.gov/articles/10essentials.htm"}
  }
});

Object.assign(NODES, {
  sb_root:{
    text:"What do you need to know before a trail or backcountry trip?",
    opts:[
      {label:"I'm going where there is steep snow", next:'out_avalanche_avoid'},
      {label:"I have to cross a river", next:'out_river'},
      {label:"How do I plan my trip?", next:'out_sb_plan'},
      {label:"What should I pack?", next:'out_sb_essentials'},
      {label:"I need clean water", next:'out_water_treat'},
      {label:"I need to poop", next:'out_catholes'}
    ]
  }
});

Object.assign(OUTCOMES, {
  out_sb_run:{
    severity:'low', band:'Start here', title:"Running on a backcountry trail",
    body:"When you run in the backcountry, cell service, water, and help can all be far away. The National Park Service's guidance for backcountry travel applies to runners as well as hikers. Plan for the worst case, and carry what you need to wait for help if you have to.",
    steps:[
      "Tell someone where you're going and when to expect you back.",
      "Know how to use your map and compass or GPS before you start. Carry a paper map as a backup.",
      "Check the weather, and plan for it to change suddenly.",
      "Carry the Ten Essentials, including extra clothing in bright colors so rescuers can spot you.",
      "Carry water and a way to treat it, and know where you can find water along the route.",
      "Carry an extra day's worth of mostly no-cook, energy-rich food."
    ],
    action:"Tell someone your route and return time, carry the Ten Essentials, and check the weather before you start.",
    source:{title:"The Ten Essentials", host:"U.S. National Park Service", url:"https://www.nps.gov/articles/10essentials.htm"}
  }
});

NODES.sb_root.opts.splice(0,0,{label:"I'm going to run on a backcountry trail", next:'out_sb_run'});

Object.assign(OUTCOMES, {
  out_sb_bike:{
    severity:'low', band:'Start here', title:"Riding a bike in the backcountry",
    body:"On a bike in the backcountry you can cover miles quickly, and a mechanical problem or a crash can leave you far from help. The National Park Service's backcountry guidance applies to riders as well as hikers. Plan for a flat, a broken part, or a change in the weather.",
    steps:[
      "Tell someone your route, where you're starting, and when to expect you back.",
      "Know how to use your map and compass or GPS before you start. Carry a paper map as a backup.",
      "Check the weather, and plan for it to change suddenly.",
      "Carry the Ten Essentials, plus the tools your bike needs to fix a flat or a broken part.",
      "Carry water and a way to treat it, and know where you can find water along the route.",
      "Carry extra food, more than you think you'll need."
    ],
    action:"Tell someone your route and return time, carry the Ten Essentials and your bike tools, and check the weather before you ride.",
    source:{title:"The Ten Essentials", host:"U.S. National Park Service", url:"https://www.nps.gov/articles/10essentials.htm"}
  }
});

Object.assign(NODES, {
  sbb_root:{
    text:"What do you need to know before a bike trip in the backcountry?",
    opts:[
      {label:"I'm going to ride a bike in the backcountry", next:'out_sb_bike'},
      {label:"I need clean water", next:'out_water_treat'},
      {label:"I need to poop", next:'out_catholes'}
    ]
  }
});

DECISION_TREES.push(
  { id:'start-bike', sports:['mtb','gravel','bikepacking'], category:'gear', title:"Start here: bike trips in the backcountry", blurb:"The basics for planning, packing, and fixing a bike in remote terrain.", root:'sbb_root' }
);

DECISION_TREES.push(
  { id:'start-backcountry', sports:['trail-run','hiking','mtb','gravel','bikepacking','trekking','sky','skimo','mountaineering','climbing','snowshoe'], category:'gear', title:"Start here: trails and backcountry", blurb:"The basics for planning and packing before you head out.", root:'sb_root' }
);


NODES.gs_root.opts = [
  {label:"I need to poop", next:'pn_root'},
  {label:"I need clean water", next:'pw_root'}
];
Object.assign(NODES, {
  pn_root:{
    text:"Can you dig a hole here?",
    opts:[
      {label:"Yes, I can dig a hole", next:'out_catholes'},
      {label:"No, I have to carry it out", next:'out_waste_bag'},
      {label:"Which parks make me carry it out?", next:'out_blue_bag_where'}
    ]
  },
  pw_root:{
    text:"What do you need with water?",
    opts:[
      {label:"Make it safe to drink", next:'out_water_treat'},
      {label:"My filter is slow", next:'fs_root'}
    ]
  }
});

const GEAR_DIRECT = ['out_get_help','out_lost','out_overdue','out_cold','out_river','out_emergency_water','out_avalanche_avoid','out_avalanche_buried','out_fuel_plan','out_fuel_ultra','out_pacing_early','out_exit_plan'];

// Large animals and traffic (batch 4). Kept together here, so this part can be added or taken out on its own.
Object.assign(OUTCOMES, {
  out_bear:{
    severity:'high', band:"Stop. Don't run", title:"A bear is near you: don't run, and get your spray ready",
    symptoms:"You see a bear, or you hear one in the brush. It may stand up, blow air loudly, or run at you and stop.",
    body:"Most bears want to be left alone. A bear can run at you and stop before it touches you. Running can make it chase you, and you can't outrun it. What you do if it touches you depends on the kind of bear. Color doesn't tell you: a black bear can be brown. A grizzly has a hump over its shoulders.",
    action:"Stop. Don't run, and don't climb a tree. Take out your bear spray. Talk in a calm, low voice, and slowly raise your arms. If the bear stays where it is, move away slowly and sideways, and keep it in sight, but don't stare into its eyes. If it follows you, stop and stand still.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"It runs at you, and you have spray:", do:"take off the safety clip and spray toward its face, so that it runs into the cloud. Start when it is about 50 to 60 feet away (three to four car lengths), or 30 to 40 feet if it comes slowly. Then leave."},
      {when:"It runs at you, and you have no spray:", do:"stand still. Many bears stop. When it stops, back away slowly."},
      {when:"A black bear attacks:", do:"don't play dead. Get into a car or building if one is right there. If not, fight back. Hit its face with anything you have."},
      {when:"A grizzly (brown bear) touches you:", do:"play dead. Not before: many bears stop first. Keep your pack on. Lie flat on your belly, hands locked behind your neck, legs spread. Stay still until you are sure it has left. If it doesn't stop, fight back."},
      {when:"Any bear that followed you for a while and then attacks, or attacks at night or in your tent:", do:"don't play dead. Fight back."},
      {when:"You don't know which bear attacks you:", do:"where only black bears live, which is most of the US, fight back. Where grizzlies live too, and you surprised it: play dead first, and fight back if it doesn't stop."},
      {when:"It hasn't seen you:", do:"go back or around it, quietly and quickly, without running."},
      {when:"You see a cub:", do:"the mother is close. Never get between them. Go back the way you came."},
      {when:"You move away:", do:"look where you put your feet. Don't turn your back."},
      {when:"It touched you:", do:"when it has left, go away from it. Then read the page called \"A large animal hurt someone\"."}
    ],
    prevention:"Find out before you go which bears live there. In the US, grizzlies live in Alaska and in parts of Montana, Wyoming, Idaho, and Washington. Stay at least 100 yards (a football field) away. In bear country, run with others, make noise where you can't see far or near loud water, and don't wear earbuds. Carry bear spray on your chest or hip, not inside your pack, and practice taking it out and taking off the safety clip. Keep dogs on a leash.",
    strength:"Good. This is what the National Park Service teaches. It rests on expert experience and reports of attacks, not on trials. Park pages give slightly different spray distances, so read the label on your can. An older park page (2016) tells people to play dead with any bear that surprises you. The newer pages say never to do that with a black bear, so we follow those. Watching your feet, making noise, no earbuds, and what to do when you don't know which bear it is are common advice or our own rules.",
    checked:"2026-12-27",
    source:{title:"Staying Safe Around Bears", host:"National Park Service (2025)", url:"https://www.nps.gov/subjects/bears/safety.htm"},
    moreSources:[
      {title:"Bear Attacks", host:"National Park Service (2025)", url:"https://www.nps.gov/articles/bearattacks.htm"},
      {title:"Bear Encounters", host:"Grand Teton National Park, National Park Service (2016)", url:"https://www.nps.gov/grte/planyourvisit/bear_encounters.htm"},
      {title:"Bear Spray", host:"Denali National Park, National Park Service (2025)", url:"https://www.nps.gov/dena/planyourvisit/bear-spray.htm"},
      {title:"Bear spray", host:"Parks Canada (2024)", url:"https://www.parks.canada.ca/pn-np/mtn/ours-bears/securite-safety/gaz-spray"},
      {title:"Grizzly Bear (how to tell, and where they live)", host:"US Fish and Wildlife Service", url:"https://www.fws.gov/species/grizzly-bear-ursus-arctos-horribilis"},
      {title:"Bears in Montana (color doesn't tell you)", host:"Montana Fish, Wildlife & Parks", url:"https://fwp.mt.gov/conservation/wildlife-management/bear/all-about-bears"}
    ],
    learn:[{name:"How to use bear spray, shown in 1 minute", host:"Yellowstone National Park video", url:"https://www.youtube.com/watch?v=iCqOcZx2gYs"}]
  },
  out_cougar:{
    severity:'high', band:"Stop. Don't run", title:"A mountain lion, wolf, or coyote is near you: face it, look big, and don't run",
    symptoms:"You see one, or it follows you. You may only hear something behind you.",
    body:"Attacks are rare. Running can make these animals chase you. A person who bends down looks more like prey. A mountain lion is also called a cougar or puma.",
    action:"Stop, turn around, and face it. Don't run, and don't bend down. Look it in the eyes. Raise your arms, open your jacket, and shout in a loud, firm voice. Leave it a way to escape.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"A child is with you:", do:"pick them up now, without bending over or turning your back."},
      {when:"It comes closer:", do:"throw what you can reach without bending down: a bottle, a pole, stones from a bank."},
      {when:"It attacks:", do:"fight back with anything: a pole, a rock, a jacket, your bare hands. Stay on your feet if you can, and protect your neck."},
      {when:"It leaves:", do:"go toward people, facing the place where you last saw it. Don't start running."},
      {when:"A coyote:", do:"do the same. Make noise, and move toward people. Pick up a small dog."},
      {when:"You can't tell if it is a coyote or a dog:", do:"stop, face it, and don't run. Put something between you and it. Back away slowly. If it keeps coming, shout and throw things."},
      {when:"It touched you:", do:"read the page called \"A large animal hurt someone\"."},
      {when:"You are safe:", do:"tell the park or the state wildlife office, so that others are warned."}
    ],
    prevention:"Don't run alone where mountain lions live. Keep children close to you.",
    strength:"Good for facing it and fighting back: this is what the National Park Service teaches, and Arizona's wildlife office says the same for coyotes. For wolves, the park page only says to stand your ground, so the rest is our own rule. A study of US attacks from 1924 to 2018 counted 11 deaths in 71 attacks. That count can't show which defense works best. Walking on without running, protecting the neck, and what to do if you can't tell a coyote from a dog are our own rules.",
    checked:"2026-12-27",
    source:{title:"Mountain Lion Safety", host:"National Park Service (2020)", url:"https://www.nps.gov/articles/mountain-lion-safety.htm"},
    moreSources:[
      {title:"Cougar (Puma concolor) Injury in the United States (summary read)", host:"Wilderness & Environmental Medicine (2019)", url:"https://doi.org/10.1016/j.wem.2019.04.002"},
      {title:"Safety in Yellowstone (wolves and cougars)", host:"Yellowstone National Park, National Park Service (2026)", url:"https://home.nps.gov/yell/planyourvisit/safety.htm"},
      {title:"Living with Coyotes", host:"Arizona Game and Fish Department", url:"https://www.azgfd.com/wildlife-conservation/living-with-wildlife/living-with-coyotes/"}
    ]
  },
  out_moose:{
    severity:'high', band:'Move away now', title:"A moose, bison, or elk is near you: move away now, and run if it charges",
    symptoms:"It stops eating and stares at you. Its ears lie back, or the hair on its back stands up. It shakes its head, scrapes the ground with a foot, or raises its tail.",
    body:"These animals look calm, and they attack when you are too close. A bison can run three times faster than you. A mother with a calf, and a male elk in fall, are the most dangerous. A dog can set off an attack. This is not like a bear or a mountain lion: here, you run if it charges.",
    action:"Walk away slowly now, back the way you came. Don't step closer to look, take a photo, or get your dog. If it charges, run. Get behind something solid, like a big tree, a rock, or a car.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"It charged once and stopped:", do:"it can charge again. Everyone leaves now, and keeps going until it is out of sight."},
      {when:"It keeps coming after you:", do:"keep something solid between you and it, and move around it as the animal moves. Climb onto a car or a high rock if you can. Shout to warn others."},
      {when:"It knocks you down:", do:"curl up in a ball, protect your head with your arms, and keep still. Get up when it has moved away."},
      {when:"It stands on the trail:", do:"wait far away, go around it with a lot of space, or turn back. Don't try to scare it away."},
      {when:"You see a calf:", do:"the mother is close. Go back the way you came."},
      {when:"Your dog is loose:", do:"back away yourself, and call the dog from there."},
      {when:"It touched you:", do:"read the page called \"A large animal hurt someone\", even if you feel OK."}
    ],
    prevention:"Stay at least 25 yards (two bus lengths) away. More is better: Parks Canada says 100 meters for bison. Keep dogs on a short leash. Look up often near willows and water, where moose eat, and make noise where you can't see far. If one hasn't seen you, leave quietly.",
    strength:"Good. Advice from the National Park Service. In a study of 25 people hurt by bison in Yellowstone, 20 had walked up to the animal and 5 didn't back off when it came to them. Curling up is Park Service advice for moose. For bison and elk, it is our own rule. So are calling a dog from farther away, and keeping something solid between you when the animal keeps coming.",
    checked:"2026-12-27",
    source:{title:"Moose Safety", host:"National Park Service (2020)", url:"https://www.nps.gov/kova/planyourvisit/moose-safety.htm"},
    moreSources:[
      {title:"Safety in Yellowstone (bison and elk)", host:"Yellowstone National Park, National Park Service (2026)", url:"https://home.nps.gov/yell/planyourvisit/safety.htm"},
      {title:"Elk rut advice", host:"Yellowstone National Park, National Park Service (2023)", url:"https://www.nps.gov/yell/learn/news/230906-2.htm"},
      {title:"Bison safety (warning signs)", host:"Elk Island National Park, Parks Canada", url:"https://pc.gc.ca/pn-np/ab/elkisland/securite-safety/bison"},
      {title:"Risk-enhancing behaviors associated with human injuries from bison encounters at Yellowstone National Park, 2000-2015 (summary read)", host:"One Health (2018)", url:"https://doi.org/10.1016/j.onehlt.2018.05.003"}
    ]
  },
  out_dog:{
    severity:'mid', band:"Stop. Don't run", title:"A dog runs at you: stop, stand still, and don't look it in the eyes",
    symptoms:"A loose dog barks, growls, or runs toward you.",
    body:"Many dogs chase what runs. A person who stands still and quiet is less interesting to a dog, and most dogs then go away.",
    action:"Stop running. Stand still and quiet, with your arms close to your body. Don't shout, and don't look it in the eyes. Watch it from the side. When it loses interest, back away slowly until you are out of its sight.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"It is about to bite:", do:"put something between you and the dog: a bottle, a jacket, a pack, or a bike."},
      {when:"You fall, or it knocks you down:", do:"curl up in a ball. Make fists, and cover your neck and face with your arms."},
      {when:"More than one dog, or it doesn't stop:", do:"get behind something solid first, like a car, a fence, or a door. Or climb onto a car. Then call for help. If you can't, keep your back to a wall or a car, and hold your pack or jacket out in front."},
      {when:"It bit you:", do:"get away, press on any bleeding, and wash the wound with soap and water for 15 minutes. Get medical care today. Call 911 if it bleeds a lot, if there are many bites, or if a bite is deep on the face, neck, or hand. Then read the page called \"A large animal hurt someone\"."},
      {when:"You can't tell if it is a coyote or a dog:", do:"stop, face it, and don't run. Put something between you and it. Back away slowly. If it keeps coming, shout and throw things."},
      {when:"You are safe:", do:"call animal control or the police. Tell them where it was and what the dog looked like."}
    ],
    prevention:"If you often meet loose dogs, take another way, or carry something that you can hold between you and a dog. Take out your earbuds where dogs live.",
    strength:"Fair. City animal control offices and the US Postal Service, whose carriers meet many dogs, agree on standing still. We found no study that tests it for runners. The lines about more than one dog, about not knowing if it is a coyote, and what to carry are our own.",
    checked:"2026-12-27",
    source:{title:"Bite Prevention and Safety", host:"City of Charlotte Animal Care and Control", url:"https://www.charlottenc.gov/cmpd/Animal-Care-and-Control/Resources/Pet-Safety-and-Wellness/Bite-Prevention-and-Safety"},
    moreSources:[
      {title:"USPS steps on how to avoid being bitten", host:"Universal Postal Union (2020)", url:"https://upu.int/en/news/2020/12/usps-steps-on-how-to-avoid-being-bitten"},
      {title:"Avoid Being Attacked by a Dog", host:"City of Somerville Animal Control", url:"https://www.somervillema.gov/departments/animal-control/avoid-being-attacked-by-a-dog"},
      {title:"Rabies Prevention and Control", host:"CDC (2025)", url:"https://www.cdc.gov/rabies/prevention/index.html"}
    ]
  },
  out_animal_attack:{
    severity:'high', band:'Get emergency help now', title:"A large animal hurt someone: get away, stop the bleeding, and call 911",
    symptoms:"A bear, mountain lion, moose, bison, elk, or a big dog bit, clawed, kicked, stepped on, or stabbed someone with its horns.",
    body:"The skin may show only a small mark while something inside bleeds or is broken. You can feel almost normal at first, because of the shock. Bites and claws also bring germs and sometimes rabies.",
    action:"Is it attacking you right now? Read the first line. When it has left or let go, move away from it if you can. Then press hard on heavy bleeding with a clean cloth, and don't let go. Call 911 now, unless it is only a small bite or scratch (last line). Say where you are, which animal it was, and that it may still be there. Don't drive yourself.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"It is attacking you now:", do:"a grizzly: play dead. A moose, bison, or elk: curl up and protect your head. A black bear, mountain lion, or coyote: fight back. A dog: put something between you, and if you fall, curl up and cover your neck."},
      {when:"A mountain lion, coyote, or dog is still attacking someone:", do:"help them now. Hit it with poles, rocks, a pack, or a bike, and shout. Use bear spray if you have it."},
      {when:"A bear is still attacking someone:", do:"use bear spray on the bear. Shout together from farther away. Don't run in without spray."},
      {when:"A moose, bison, or elk is still there:", do:"stay back and quiet until it has left. Then go to the person."},
      {when:"An arm or leg still bleeds heavily:", do:"use a tourniquet (a tight band that stops bleeding) if there is one, 2 to 3 inches from the wound, on the side toward the body, not on a joint. Don't loosen it."},
      {when:"Something is stuck in the wound:", do:"don't pull it out. Press around it."},
      {when:"Hit on the head or neck, passed out, or knocked hard to the ground:", do:"keep still, if the animal is gone. Read the page called \"Hit to the head with a danger sign\"."},
      {when:"Hurt in the belly, chest, or back:", do:"stop and lie down. No food or drink. This needs a hospital, even with no wound."},
      {when:"Alone, with no phone signal:", do:"try 911 anyway, then a text to 911 or a satellite SOS. If nothing works and you can walk, walk slowly to people or to your car, away from where the animal went. Try 911 again on the way, and wait for help there. Stop if you get dizzy, in a place where people can see you."},
      {when:"No call works, and nobody comes to your car:", do:"driving is the last choice. Don't drive if you are dizzy, bleed a lot, or hit your head. Drive slowly to the first people you find, and call from there."},
      {when:"You can't walk:", do:"use the page called \"Hurt, ill, or can't go on\"."},
      {when:"Bear spray in your eyes:", do:"rinse them with a lot of clean water. Don't rub."},
      {when:"You feel OK and walked out by yourself:", do:"get checked at a hospital today anyway."},
      {when:"Only a small bite or scratch:", do:"wash it with soap and water for 15 minutes. Get medical care today, and ask about rabies shots."}
    ],
    strength:"Strong for pressing on the bleeding and washing the wound (a US government first aid course, the Red Cross, and the CDC). Good for hidden bleeding after a hard blow. We found no official rule for how to help someone during an attack, so those lines are our own. So are the line about spray in your eyes, getting everyone checked the same day and the lines about driving.",
    checked:"2026-12-27",
    source:{title:"You Are the Help Until Help Arrives", host:"Ready.gov, FEMA (2020)", url:"https://www.ready.gov/sites/default/files/2020-07/until-help-arrives-web-tutorial.pdf"},
    moreSources:[
      {title:"Rabies Prevention and Control", host:"CDC (2025)", url:"https://www.cdc.gov/rabies/prevention/index.html"},
      {title:"Internal Bleeding", host:"Cleveland Clinic (2025)", url:"https://my.clevelandclinic.org/health/symptoms/internal-bleeding"},
      {title:"How to Apply a Tourniquet", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet"},
      {title:"First aid on the road (objects stuck in a wound)", host:"The Highway Code, UK government", url:"https://www.gov.uk/guidance/the-highway-code/annex-7-first-aid-on-the-road"}
    ]
  },
  out_road_help:{
    severity:'high', band:'Call 911 now', title:"Someone was hit by a vehicle: make it safe, call 911, and keep them still",
    symptoms:"A runner, walker, or rider was hit by a car, truck, or bike, or crashed hard.",
    body:"The next car is the biggest danger. A person hit by a vehicle can have a broken neck or bleed inside, even if they talk and want to get up.",
    action:"Look for traffic before you step onto the road. Send people both ways to warn drivers, and ask a driver to park well before the place, with hazard lights on. Call 911 and put the phone on speaker. Tell the person to keep still, and don't help them stand up.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Not responding, and not breathing normally (gasping doesn't count):", do:"start CPR. Push hard and fast in the center of the chest."},
      {when:"Bleeding a lot:", do:"press hard with a clean cloth, and don't let go. If something is stuck in the wound, press around it."},
      {when:"An arm or leg still bleeds heavily:", do:"use a tourniquet (a tight band that stops bleeding) if there is one, 2 to 3 inches from the wound, on the side toward the body, not on a joint. Don't loosen it."},
      {when:"Awake, but it is hard to breathe:", do:"tell 911 now. Let them stay in the position that makes breathing easiest."},
      {when:"Not responding, but breathing:", do:"watch every breath. If they throw up, breathe noisily, or you must leave them, roll them onto their side, with the head, neck, and back in one line."},
      {when:"Traffic, fire, or water puts them in danger, and you can't stop it:", do:"move them just far enough, with the head, neck, and back in one line if you can."},
      {when:"Wearing a helmet:", do:"leave it on, unless they can't breathe with it on."},
      {when:"They want to get up or finish the run:", do:"ask them to wait for the ambulance. Feeling OK now doesn't mean that nothing is broken or bleeding."},
      {when:"While you wait:", do:"keep them warm, also from below if you can do that without moving them. No food or drink. Talk to them."},
      {when:"There was a group:", do:"look around for others who were thrown off the road."},
      {when:"The driver leaves:", do:"stay with the hurt person. Tell 911 the color, the kind of car, and any part of the plate."},
      {when:"No phone signal:", do:"use the page called \"Hurt, ill, or can't go on\"."}
    ],
    strength:"Good. The UK Highway Code, St John Ambulance, and a US government first aid course agree on safety, calling, and bleeding. They differ on when to roll a breathing person onto the side. We say to wait if the neck may be broken, unless the breathing is in danger. The lines about the speaker, waiting for the ambulance, and the driver are common advice.",
    checked:"2026-12-27",
    source:{title:"First aid on the road", host:"The Highway Code, UK government", url:"https://www.gov.uk/guidance/the-highway-code/annex-7-first-aid-on-the-road"},
    moreSources:[
      {title:"You Are the Help Until Help Arrives", host:"Ready.gov, FEMA (2020)", url:"https://www.ready.gov/sites/default/files/2020-07/until-help-arrives-web-tutorial.pdf"},
      {title:"How to Apply a Tourniquet", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet"},
      {title:"How to Manage a Traffic Accident", host:"St John Ambulance, UK", url:"https://www.sja.org.uk/first-aid-advice/traffic-collision/"}
    ],
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}]
  },
  out_road_me:{
    severity:'high', band:"Stop. Don't run on", title:"I was hit by a vehicle, or crashed hard: stay down, call 911, and get checked",
    symptoms:"You were hit or thrown to the ground. You may feel OK, want to get up, or want to finish your run.",
    body:"Shock can hide pain for a while. A blow to the belly, chest, or head can do harm that you can't see or feel yet.",
    action:"Don't jump up. If a car can hit you, get off the road first. Then stay down and call 911, or ask someone to call. Don't finish the run, and don't drive yourself. Go to an emergency department today, even if you feel OK.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Your neck or back hurts, or an arm or leg is numb or weak:", do:"don't move, unless you are in danger. Wait for the ambulance."},
      {when:"Bleeding a lot:", do:"press hard with a clean cloth, and don't let go."},
      {when:"You hit your head or passed out:", do:"tell the ambulance crew, even if it was only a moment."},
      {when:"The driver says sorry, or you feel bad for them:", do:"you still need to be checked. Get their name, phone number, and plate, or ask someone to do it."},
      {when:"The driver leaves:", do:"tell 911 the color, the kind of car, and any part of the plate."},
      {when:"You go home later:", do:"have someone stay with you for the first 24 hours. For the next weeks, belly pain, pain in the left shoulder, feeling faint, or a headache that gets worse means 911."},
      {when:"No phone signal:", do:"use the page called \"Hurt, ill, or can't go on\"."}
    ],
    strength:"Good for hidden injuries: Mayo Clinic says that a spleen can tear days or weeks after an injury. Going to an emergency department after every hit by a vehicle is our own cautious rule. The lines about the driver are common advice.",
    checked:"2026-12-27",
    source:{title:"Ruptured spleen", host:"Mayo Clinic", url:"https://www.mayoclinic.org/diseases-conditions/ruptured-spleen/symptoms-causes/syc-20352317"},
    moreSources:[
      {title:"Blunt Force Trauma", host:"Cleveland Clinic (2025)", url:"https://my.clevelandclinic.org/health/diseases/blunt-force-trauma"},
      {title:"Head injury and concussion", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/head-injury-and-concussion/"},
      {title:"Symptoms of Mild TBI and Concussion", host:"CDC (2025)", url:"https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/"}
    ]
  },
  out_hit_recheck:{
    severity:'mid', band:'Get it checked today', title:"Hit or fell hard lately, and something still hurts: get it checked today",
    symptoms:"New or growing pain, swelling, or stiffness, for example in an arm, a leg, a hip, a shoulder, or a foot, days or weeks after a crash or a fall. Your belly, chest, back, neck, and head feel normal.",
    body:"A small break is easy to miss on the first day. It can hurt more when you start to use the arm or leg again.",
    action:"Stop running, and rest the part that hurts. See a doctor or go to urgent care today. Say when you were hit. If you had an X-ray, ask if it should be done again.",
    stepsTitle:"Call 911 instead if",
    steps:[
      {when:"Shape or skin:", do:"it looks bent, bone shows, or it bleeds a lot."},
      {when:"Feeling:", do:"the fingers or toes are numb, or a strange color."},
      {when:"Somewhere else hurts too:", do:"belly, chest, left shoulder, neck, or back pain, a headache that gets worse, feeling faint, a weak or numb arm or leg, trouble holding pee or poop, or trouble breathing."}
    ],
    strength:"Good for the 911 signs (Mayo Clinic). Being seen the same day, and asking about a second X-ray, are common advice.",
    checked:"2026-12-27",
    source:{title:"Fractures (broken bones): First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-fractures/basics/art-20056641"}
  },
  out_hit_later:{
    severity:'high', band:'Call 911 now', title:"Hit or fell hard, today or weeks ago, and now it gets worse: call 911",
    symptoms:"Belly pain, pain in the left shoulder, feeling faint, pale and sweaty, a fast heartbeat, a headache that gets worse, confusion, trouble breathing, a weak or numb arm or leg, red pee, or trouble holding pee or poop. It starts hours, days, or weeks after a crash, a kick, or a hard fall.",
    body:"Something inside may be bleeding, or a nerve may be pressed. The spleen, an organ under your left ribs, can tear days or weeks after a blow. This can happen even if a hospital checked you and sent you home.",
    action:"Call 911 now. Say \"I was hit\", the day it happened, and what you feel. Lie down. Don't drive yourself, and don't wait until tomorrow.",
    steps:[
      "Don't eat or drink.",
      "Tell them if you take blood thinners.",
      "Tell them that you were checked before, and that it is worse now. Ask to be checked again."
    ],
    strength:"Good. Mayo Clinic says that a torn spleen is an emergency and can come late. In one report (2023), a man hit by a car had a normal scan on the first day and a bleeding spleen on day 8. This is rare. Lying down, not eating or drinking, and the signs of a pressed nerve are common advice.",
    checked:"2026-12-27",
    source:{title:"Ruptured spleen", host:"Mayo Clinic", url:"https://www.mayoclinic.org/diseases-conditions/ruptured-spleen/symptoms-causes/syc-20352317"},
    moreSources:[
      {title:"Delayed splenic rupture presenting 8 days following blunt abdominal trauma due to a motor vehicle accident", host:"International Journal of Surgery Case Reports (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10362288/"},
      {title:"Internal Bleeding", host:"Cleveland Clinic (2025)", url:"https://my.clevelandclinic.org/health/symptoms/internal-bleeding"},
      {title:"Symptoms of Mild TBI and Concussion (headache that gets worse)", host:"CDC (2025)", url:"https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/"}
    ]
  },
  out_road_safe:{
    severity:'low', band:'Before you go', title:"Running on a road: face the traffic, and be easy to see",
    body:"In 2024, 7,080 people on foot were killed by vehicles in the US. A study of country roads in Finland (2013) found 77% fewer injury crashes among people who walked facing traffic than among those who walked with it.",
    action:"Run on the sidewalk if there is one. If not, run on the side where cars come toward you, as far from them as you can. Cross at a corner or a crosswalk.",
    stepsTitle:"What to know and do",
    steps:[
      {when:"Crossing:", do:"wait until the car has stopped completely, even if you have the walk signal. Look at the driver."},
      {when:"In the dark:", do:"run in daylight if you can. If not, wear a light and reflective bands on your ankles, knees, and wrists. Bands that move help drivers see that you are a person."},
      {when:"By day:", do:"wear bright yellow, orange, or red."},
      {when:"A blind curve or the top of a hill:", do:"a driver can't see you there. Slow down and step off the road if a car comes."},
      {when:"In a group:", do:"run one behind the other when a car comes. Warm up and wait away from the road."},
      {when:"Your ears:", do:"keep them free, so that you hear cars."}
    ],
    strength:"Mixed. Facing traffic is US government advice, and one study supports it. Lights and bright colors help drivers see people sooner in tests, but a review (2006) found no study that shows fewer crashes. The lines on curves and groups are common advice.",
    checked:"2026-12-27",
    source:{title:"Pedestrian Safety", host:"National Highway Traffic Safety Administration", url:"https://www.nhtsa.gov/road-safety/pedestrian-safety/topic"},
    moreSources:[
      {title:"Does facing traffic improve pedestrian safety? (summary read)", host:"Accident Analysis & Prevention (2013)", url:"https://doi.org/10.1016/j.aap.2012.09.023"},
      {title:"Interventions for increasing pedestrian and cyclist visibility for the prevention of death and injuries (summary read)", host:"Cochrane Database of Systematic Reviews (2006)", url:"https://doi.org/10.1002/14651858.CD003438.pub2"},
      {title:"Pedestrian Safety Among High School Runners: A Case Series", host:"Sports Health (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10467471/"}
    ]
  }
});

Object.assign(NODES, {
  wild_root:{
    text:"What is happening?",
    opts:[
      {label:"An animal hurt someone, or is attacking someone now", next:'out_animal_attack'},
      {label:"A bear is near", next:'out_bear'},
      {label:"A moose, bison, elk, or another big animal with hooves is near", next:'out_moose'},
      {label:"A mountain lion, wolf, or coyote is near. Or something follows me, and I can't see what it is", next:'out_cougar'},
      {label:"A dog runs at me", next:'out_dog'}
    ]
  },
  late_root:{
    text:"You were hit, or fell hard, some time ago. Do you have any of these now?",
    list:[
      "Pain in the belly, chest, back, neck, or left shoulder",
      "A headache that gets worse",
      "Feeling faint, pale, or sweaty, or a fast heartbeat",
      "Confused, very sleepy, or throwing up",
      "Trouble breathing",
      "A weak or numb arm or leg",
      "Can't pee, or can't hold pee or poop"
    ],
    opts:[
      {label:"Yes, at least one", next:'out_hit_later'},
      {label:"No, but my head hurts or I feel foggy, and it isn't getting worse", next:'out_concussion'},
      {label:"No, but something else hurts, or I'm not sure", next:'out_hit_recheck'}
    ]
  },
  road_root:{
    text:"What is happening?",
    opts:[
      {label:"Someone else was hit, or crashed", next:'out_road_help'},
      {label:"I was hit by a vehicle, or I crashed hard, just now or earlier today, even if I feel OK", next:'out_road_me'},
      {label:"I only fell lightly, and no vehicle hit me", next:'h_root'},
      {label:"It happened hours, days, or weeks ago, and now I feel worse or have new pain", next:'late_root'},
      {label:"Nothing happened. How do I run safely on a road?", next:'out_road_safe'}
    ]
  }
});

// The same questions also open from the bite topic, the fall topic, and the pain topic, because people start there too.
NODES.bite_root.opts.unshift({label:"A bear, moose, mountain lion, big dog, or another large animal attacked: it badly bit, kicked, or trampled someone", next:'out_animal_attack'});
NODES.loc_root_after_fall.opts.unshift({label:"I was hit by a vehicle", next:'out_road_me'});
// Hit by a vehicle: today, not "in the next day or two" as that page says for a lighter hit to the head.
OUTCOMES.out_concussion.steps.unshift("A vehicle hit you, or you crashed or fell hard: go to an emergency department today, even if you feel OK.");
['q_upper', 'q_chest'].forEach(q => NODES[q].opts.unshift({label:"First: were you hit, or did you fall hard, in the last weeks, and is this pain new or getting worse? Then tap here", next:'late_root'}));

// On the medical list they go right after "Hit your head", because people look for them there.
['physical', 'gear'].forEach(category => DECISION_TREES.splice(category === 'physical' ? DECISION_TREES.findIndex(t => t.id === 'head') + 1 : DECISION_TREES.length, 0,
  { id:category + '-wildlife', category, title:"A bear, moose, mountain lion, or loose dog", blurb:"What to do when it is near you, and what to do if it hurt someone. Read it before you go.", root:'wild_root' },
  { id:category + '-road', category, title:"Hit by a vehicle, or running on a road", blurb:"For the person who was hit, for the person who helps, and for new pain days later.", root:'road_root' }
));
const BATCH4_PAGES = ['out_bear','out_cougar','out_moose','out_dog','out_animal_attack','out_road_help','out_road_me','out_hit_later','out_hit_recheck','out_road_safe'];
DIRECT_INDEX.push(...BATCH4_PAGES);
GEAR_DIRECT.push(...BATCH4_PAGES);
// contribute.html uses this list to link each page to this file.
[...BATCH4_PAGES, 'wild_root', 'road_root', 'late_root', 'gear-wildlife', 'gear-road', 'physical-wildlife', 'physical-road'].forEach(id => GEAR_IDS.add(id));

// Open water, and broken gear or a dead light (batch 5). Kept together here, so this part can be added or taken out on its own.
Object.assign(OUTCOMES, {
  out_water_someone:{
    severity:'high', band:"Call 911 now. Don't go in", title:"Someone is in trouble in the water: call, reach, or throw, and don't go in",
    symptoms:"They don't move forward. They are upright in the water but can't swim or tread water. Or they lie still, face down. They may make no sound: a drowning person often can't shout or wave.",
    body:"People who go in to help often drown too. You help most from land, a dock, or a boat.",
    action:"Shout for a lifeguard. Call 911, or have someone call, and say exactly where you are. Point at the person, and never look away. Shout: \"Float on your back!\" Then reach or throw.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"They are close:", do:"lie down, and reach out with a pole, a branch, a paddle, or a jacket. If they pull you in, let go."},
      {when:"They are too far to reach:", do:"throw something that floats: a ring, a cooler, a ball, a dry bag, or an empty bottle with the cap on. If you have a rope, throw it past them. Hold it in your hands, and never tie it to yourself."},
      {when:"A current pulls them out from a beach:", do:"shout to them to float, then to swim along the beach, not straight back."},
      {when:"They fell through ice:", do:"don't walk to the hole. Stay on land, and throw a rope or something that floats. Shout to them to turn back the way they came, put their arms on the ice, and kick."},
      {when:"In a race:", do:"wave and shout to the nearest kayak or boat. Tell them the swim cap color and the last place you saw the person."},
      {when:"They went under, and you can't see them:", do:"keep looking at that exact place, and line it up with something on the far shore. Tell the rescuers."},
      {when:"They are out of the water:", do:"read the page called \"Pulled out of the water\"."},
      {when:"No phone signal:", do:"use the page called \"Hurt, ill, or can't go on\". Send one person for help, and keep one here."}
    ],
    go:[
      {label:"They are out of the water now", id:"out_drowned"},
      {label:"Fast river: swept away or trapped", id:"out_emergency_water"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    strength:"Good. The Red Cross, the National Weather Service, and fire services agree: reach or throw, don't go. Not hearing a call for help, staying off the ice, lining up the last place you saw them, and the lines on races are common rescue advice.",
    checked:"2026-12-28",
    source:{title:"Water Safety", host:"American Red Cross", url:"https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/water-safety.html"},
    moreSources:[
      {title:"Dangerous Currents (many people have died trying to rescue someone)", host:"National Weather Service", url:"https://www.weather.gov/safety/dangerous-currents"},
      {title:"What to do in a water emergency", host:"Cheshire Fire and Rescue Service, UK", url:"https://www.cheshirefire.gov.uk/your-safety/water-safety/what-to-do-in-a-water-emergency/"},
      {title:"What if you fall in? (ice)", host:"Minnesota Department of Natural Resources", url:"https://dnr.state.mn.us/safety/ice/survival.html"}
    ]
  },
  out_drowned:{
    severity:'high', band:'Call 911 now', title:"Pulled out of the water: check the breathing, and give breaths if you can",
    symptoms:"Someone was under water, or swallowed or breathed in water. They may not respond, or they may cough and say that they are fine.",
    body:"A drowning person needs air first. That is why rescue breaths matter more here than in other emergencies. Water in the lungs can also make breathing worse over the next few hours.",
    action:"Awake and talking? Go to the lines below that start with \"Awake\". If not: have someone call 911 and look for an AED, the machine that can restart a heart. Lay the person on their back on firm ground. Are they breathing normally? Gasping doesn't count. If not, start CPR now: 2 breaths first, then 30 pushes, again and again.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Not breathing normally, and you can give breaths:", do:"tilt the head back, lift the chin, pinch the nose, and blow into the mouth until the chest rises. Give 2 breaths. Then push hard and fast 30 times in the center of the chest. Repeat."},
      {when:"Not breathing normally, and you can't or don't want to give breaths:", do:"push hard and fast in the center of the chest, and don't stop. Breaths matter most here, so if anyone nearby can give them, ask them to."},
      {when:"Alone, and nobody has called:", do:"put the phone on speaker and do both. If you can't, give 2 minutes of CPR first, and then call."},
      {when:"An AED is there:", do:"start with breaths and pushes. Then dry the chest, and do what the machine says."},
      {when:"They throw up:", do:"roll them onto their side, clear the mouth, roll them back, and go on. This is common."},
      {when:"Never:", do:"push on the belly to get water out. It doesn't help, and it can make them throw up."},
      {when:"Not responding, but breathing normally:", do:"roll them onto their side. Watch every breath. Did they dive, or did a wave throw them? Keep the head, neck, and back in one line if you can, but breathing comes first."},
      {when:"Awake, but coughing a lot, breathing fast, confused, or very sleepy:", do:"call 911. Let them sit up."},
      {when:"Awake, with only a small cough:", do:"they need a hospital or a doctor now, even if they feel better. Someone stays with them. They don't go back in the water, and they don't finish the race."},
      {when:"Awake, with no cough and normal breathing:", do:"stay with them for the next 6 hours. If a cough, trouble breathing, confusion, or sleepiness starts, call 911."},
      {when:"Cold:", do:"get them out of the wind, and wrap them up. Not breathing normally: start breaths and pushes at once, even if they look dead, and don't spend a minute checking. Keep going until help comes."}
    ],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"No phone signal: how to get help", id:"out_get_help"},
      {label:"Short of breath from swimming, and never under water", id:"out_swim_breath"}
    ],
    strength:"Strong agreement that breaths matter after drowning (American Heart Association and American Academy of Pediatrics, 2024). The heart association says that pushes alone are reasonable if you can't give breaths. A wilderness medicine group (2024) says that pushes alone probably help little here, so give breaths if you can. The 6 hours come from the same group. UK groups teach 5 first breaths, and we use the US number, 2. Sending everyone with a cough to be checked is our own cautious rule. Drying the chest and the line about the neck are common advice.",
    checked:"2026-12-28",
    source:{title:"CPR with rescue breaths vital to resuscitation after drowning, new guidelines say", host:"American Heart Association (2024)", url:"https://www.heart.org/en/news/2024/11/12/cpr-with-rescue-breaths-vital-to-resuscitation-after-drowning"},
    moreSources:[
      {title:"CPR Start Sequence for Drowning", host:"American Red Cross guidelines (2023)", url:"https://guidelines.redcross.org/guidelines-database/drowning-process-resuscitation/"},
      {title:"2024 Drowning Summary", host:"Wilderness Medical Society", url:"https://wms.imiscloud.com/magazine/1503/2024-Drowning-Summary/default.aspx"},
      {title:"Debunking the Existence of Dry or Delayed/Secondary Drowning (what to watch for afterward)", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/articles/is-dry-drowning-real"},
      {title:"Water Safety (alone: 2 minutes of care first)", host:"American Red Cross", url:"https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/water-safety.html"},
      {title:"Drowning", host:"St John Ambulance, UK", url:"https://www.sja.org.uk/first-aid-advice/drowning/"}
    ],
    learn:[{name:"Hands-only CPR: how to push, shown in 90 seconds (for drowning, add the breaths)", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}]
  },
  out_water_me:{
    severity:'high', band:"Float first. Don't swim yet", title:"I'm in trouble in the water: float on your back, then call for help",
    symptoms:"You can't get your breath, you panic, you are too tired, a muscle cramps, or a current pulls you away. Read this page before you swim, because you can't read it in the water. The one thing to remember: float first.",
    body:"Cold water makes you gasp and breathe fast. You can't stop that by trying hard, but it gets weaker after a few minutes. Swimming hard in those minutes can make you drown. Floating keeps your mouth above the water until it passes.",
    action:"Stop swimming. Lean back until your ears are in the water. Stretch out your arms and legs, and move your hands gently. Breathe out slowly. When you can breathe again, raise one arm and shout for help. Swim only when you are calm.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"You have a tow float, a wetsuit, or a life jacket:", do:"lie back and let it carry you. Hold the tow float on your chest."},
      {when:"A kayak, a buoy, or a boat is near:", do:"raise one arm and shout. Hold on to it. You may rest there. Ask what the rule is before a race: in most races, holding on isn't cheating if you don't move forward."},
      {when:"A current pulls you away from the beach:", do:"it won't pull you under. Don't swim straight back against it. Float, or swim along the beach until the pull stops. Then swim to shore at an angle. Can you stand? Then walk."},
      {when:"You can't get out of the current:", do:"float, face the shore, wave, and shout."},
      {when:"A muscle cramps:", do:"float on your back. Stretch it slowly. Swim on with the other limbs, toward land."},
      {when:"Your wetsuit feels too tight to breathe:", do:"float, and pull the neck away from your throat. If it doesn't get better at once, get out."},
      {when:"You cough, hear crackling in your chest, or get more and more short of breath:", do:"this can be fluid in your lungs. Stop swimming. Float on your back, raise one arm, and shout. Let someone bring you in. Can you stand? Then walk out."},
      {when:"Pressure in your chest, or you feel that you may pass out:", do:"raise your arm and shout now. This can be your heart."},
      {when:"River:", do:"on your back, feet first and up, so that you see and push off rocks. Don't stand up in fast water: a foot can get stuck."},
      {when:"You are out:", do:"stay out today, even if you feel OK. Get dry and warm. If you breathed in water and still cough, get to a hospital."}
    ],
    go:[
      {label:"Short of breath or coughing from swimming", id:"out_swim_breath"},
      {label:"Fell into cold water or through ice", id:"out_ice"},
      {label:"I'm out, and I breathed in water", id:"out_drowned"},
      {label:"Pressure in the chest", id:"out_chest_cardiac"}
    ],
    prevention:"Practice floating in a pool until it is easy. In open water, go in slowly.",
    strength:"Good. The UK lifeboat service teaches floating first, and the National Weather Service teaches floating or swimming along the beach. The lifeboat service says that the gasping passes in less than a minute. The National Weather Service says 2 to 3 minutes or more. The lines about cramps, standing up in a river, the wetsuit, and holding on in a race are common advice.",
    checked:"2026-12-28",
    source:{title:"Float to Live", host:"Royal National Lifeboat Institution, UK", url:"https://rnli.org/safety/float"},
    moreSources:[
      {title:"Rip current safety", host:"National Weather Service", url:"https://www.weather.gov/news/232606-ripcurrent-safety"},
      {title:"Surviving a rip current", host:"National Weather Service", url:"https://www.weather.gov/safety/ripcurrent-surviving"},
      {title:"Cold Water Hazards and Safety", host:"National Weather Service", url:"https://www.weather.gov/safety/coldwater"},
      {title:"Water Safety (rivers)", host:"Yosemite National Park, National Park Service (2023)", url:"https://www.nps.gov/yose/planyourvisit/watersafety.htm"}
    ],
    learn:[{name:"How to float in water, shown in 35 seconds", host:"Royal National Lifeboat Institution video", url:"https://www.youtube.com/watch?v=XiN5hvoouMk"}]
  },
  out_ice:{
    severity:'high', band:'Get out now', title:"Fell into cold water or through ice: breathe, kick, and roll away",
    symptoms:"You broke through ice, or fell into very cold water. You gasp, and you can't slow your breathing.",
    body:"The gasping comes first, and it gets weaker after a few minutes. Your hands and arms work at first, and they get weaker minute by minute. So get out while they still work. Passing out from cold usually takes half an hour or more, but your arms and legs can fail long before that, and then you can drown. So first get your breath, and then get out at once.",
    action:"Keep your mouth above the water, and hold on to the edge until you can control your breathing. Turn back the way you came, because that ice held you. Put your arms flat on the ice. Kick hard until your body lies flat in the water. Then kick and pull yourself onto the ice, like a seal. Don't stand up. Roll away from the hole.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Clothes and pack:", do:"keep your clothes on: they hold some air and warmth. If your pack pulls you down, let it go."},
      {when:"Your arms slip on the ice:", do:"use anything sharp: spikes, a pole tip, keys. Let the water run out of your clothes, and try again."},
      {when:"The edge breaks:", do:"keep going, the way you came, until it holds you."},
      {when:"You can't get out:", do:"stop trying before you are worn out. Put your arms on the ice and keep them still, so that they may freeze to it and hold you. Shout. Keep your legs together."},
      {when:"Water, no ice, and land is close:", do:"swim there as soon as you can breathe. If it is far, hold on to anything that floats, and pull your knees up."},
      {when:"You are out, and shelter is minutes away:", do:"go there now. Take off all the wet clothes inside, get dry, and put on dry things."},
      {when:"You are out, and shelter is far:", do:"get out of the wind, and call 911. If you think clearly and have dry clothes, change now, while your hands work. If you have none, wring out what you can, put it back on with a waterproof layer on top, and move toward shelter. Confused, very sleepy, or stumbling: don't undress outside. Wrap up over the wet clothes, and stay put."},
      {when:"Shoes and gloves freeze:", do:"keep moving your toes and fingers. If a part turns white, hard, or numb, it is frostbite."},
      {when:"Someone else is out of the water:", do:"call 911. Lay them down, move them gently, and wrap them up over their wet clothes. Take those off only inside a warm place. Don't let them walk if they are confused, very sleepy, or stumbling. No hot shower."},
      {when:"Under water, and still coughing:", do:"get to a hospital, even if you feel better."}
    ],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"Skin is white, hard, or numb", id:"out_frostbite"},
      {label:"Was under water", id:"out_drowned"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    prevention:"No ice is safe for sure. Ice over moving water, near inlets, and under snow is weaker. Go around it, or cross one at a time, with your pack straps open. Wear ice picks around your neck. Keep dry clothes in a waterproof bag.",
    strength:"Good for getting out of the hole (Minnesota Department of Natural Resources) and for warming up (National Weather Service). Many groups teach \"1 minute, 10 minutes, 1 hour\" for these stages. The National Center for Cold Water Safety calls those times inaccurate and misleading: you can lose control of your breathing for much longer than 1 minute, and strength fades little by little. So we don't use them as a clock. Letting the pack go, freezing your arms to the ice, wringing out clothes and moving, and how to choose ice are common rescue advice.",
    checked:"2026-12-28",
    source:{title:"What if you fall in?", host:"Minnesota Department of Natural Resources", url:"https://dnr.state.mn.us/safety/ice/survival.html"},
    moreSources:[
      {title:"Cold Water Hazards and Safety", host:"National Weather Service", url:"https://www.weather.gov/safety/coldwater"},
      {title:"Cold water dangers (stages and times)", host:"Minnesota Department of Natural Resources", url:"https://dnr.state.mn.us/safety/boatwater/cold-water.html"},
      {title:"The 1-10-1 myth", host:"National Center for Cold Water Safety", url:"https://www.coldwatersafety.org/1-10-1-myth"}
    ]
  },
  out_swim_breath:{
    severity:'high', band:'Stop, and get out of the water', title:"Short of breath or coughing from a swim: stop, get out, and get checked today",
    symptoms:"You are much more short of breath than your effort explains. You cough, or your chest crackles, whistles, or feels tight. You may cough up pink or bloody spit. It can start minutes into a swim, or show up hours later on the bike or the run.",
    body:"Swimming can push fluid from your blood into your lungs, even if you didn't breathe in any water. It happens to fit, healthy people, and more often in cold water or a tight wetsuit. It is easy to take it for nerves, asthma, or a bad day. It can kill if you go on. The medical name is swimming-induced pulmonary edema.",
    action:"In the water: stop, roll onto your back, raise one arm, and shout for help. Don't try to finish the swim. On land: stop, sit up, and open your wetsuit. Your race is over today, even if you feel better on land. Get to the medical tent or a hospital now.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Call 911: breathing.", do:"You can't say a full sentence, or it gets worse while you rest."},
      {when:"Call 911: spit.", do:"It is pink, bloody, or full of foam."},
      {when:"Call 911: color or mind.", do:"Lips or face look blue or gray, or you are confused or feel faint."},
      {when:"Call 911: chest.", do:"Pressure, squeezing, or tightness that doesn't go away at once when you stop. The heart can cause this too."},
      {when:"What to say:", do:"\"I got short of breath while swimming. I may have fluid in my lungs.\" Ask for oxygen, and ask them to measure the oxygen in your blood."},
      {when:"You have asthma:", do:"use your own inhaler, the way it was prescribed. If it doesn't help fast, don't wait: this may not be asthma."},
      {when:"You feel better:", do:"it may not be over. Don't go back to the race. In one triathlon, over three years, three athletes felt better on the bike climb and worse on the way down."},
      {when:"It went away by itself:", do:"still go to the medical tent or a hospital now. Don't swim again until a doctor has tested your heart and lungs. It comes back in about 1 of 8 to 1 of 5 people, maybe more."}
    ],
    go:[
      {label:"Pressure in the chest", id:"out_chest_cardiac"},
      {label:"I was under water, or breathed in water", id:"out_drowned"},
      {label:"Sharp pain when I breathe in, or one leg is swollen", id:"out_lung_clot"},
      {label:"Hives, a swollen face, or it started after a sting or a food", id:"out_anaphylaxis"}
    ],
    prevention:"Never swim alone, above all if you had this before. Doctors who treat it advise a long, easy warm-up in the water, an easy start, a wetsuit that isn't tight, and not drinking a lot before the start.",
    strength:"Good for the signs and for getting out (two reviews, 2018 and 2026). They rest mostly on case reports, not trials. It comes back in 13 to 22 of 100 people in most reports, and in more in some small groups. The advice on preventing it is expert opinion. One specialist says that you may slow down and rest at a kayak if the signs are mild. We say to stop, because it can get worse fast in the water.",
    checked:"2026-12-28",
    source:{title:"Swimming-induced pulmonary edema: current perspectives", host:"Open Access Journal of Sports Medicine (2018)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6067793/"},
    moreSources:[
      {title:"Swimming-Induced Pulmonary Edema", host:"JACC: Case Reports (2022)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9481897/"},
      {title:"Late-Presenting Swimming-Induced Pulmonary Edema: A Case Report Series from the Norseman Xtreme Triathlon", host:"Sports (2019)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6628402/"},
      {title:"Swimming-Induced Pulmonary Edema: A Scoping Review (summary read)", host:"Wilderness & Environmental Medicine (2026)", url:"https://doi.org/10.1177/10806032251414379"}
    ]
  },
  out_swim_cold:{
    severity:'mid', band:'Get dry and dressed now', title:"Cold after a swim: get dry and dressed now, before you feel worse",
    symptoms:"You are out of the water, and you shiver, or your hands are clumsy. Or you still feel fine after a cold swim.",
    body:"Your body goes on cooling after you get out. Many people feel good at first, and get much colder after they are out. Those first minutes are the time to get dry.",
    action:"Get out of the wind. Take off everything wet. Dry off, and put on dry layers: top first, then a hat, then the rest. Sit down somewhere warm, and drink something warm and sweet. Shivering is good. Let it happen.",
    unordered:true,
    steps:[
      "Clumsy hands: ask someone to help you with zips and buttons.",
      "No hot shower or bath until you are warm again. It can make you pass out.",
      "Don't drive until you have stopped shivering and your hands work normally.",
      "Going on in a race: you must be able to talk clearly, hold the brake, and get warmer in the first minutes. If not, stop.",
      "Someone stays with you until you are warm.",
      "Confused, very sleepy, stumbling, slurring words, or the shivering stops and you are still cold: this is an emergency. Lie down, and have someone call 911. Alone: call 911 yourself, now.",
      "No dry clothes, or far from shelter: use the page called \"Fell into cold water or through ice\"."
    ],
    go:[
      {label:"Confused, very sleepy, or stumbling from cold", id:"out_hypothermia"},
      {label:"No dry clothes, or far from shelter", id:"out_ice"},
      {label:"Short of breath or coughing from the swim", id:"out_swim_breath"},
      {label:"Skin is white, hard, or numb", id:"out_frostbite"}
    ],
    prevention:"Lay out your dry clothes in order before you go in. Get out before you are cold, not when you are cold.",
    strength:"Fair. That the body goes on cooling, and drying off first, are advice from the National Weather Service and US Masters Swimming. The order of clothes, driving, and going on in a race are common advice or our own rules.",
    checked:"2026-12-28",
    source:{title:"Cold Water Hazards and Safety", host:"National Weather Service", url:"https://www.weather.gov/safety/coldwater"},
    moreSources:[
      {title:"Is It Safe to Swim in Cold Water?", host:"US Masters Swimming", url:"https://www.usms.org/fitness-and-training/articles-and-videos/articles/is-it-safe-to-swim-in-cold-water"}
    ]
  },
  out_sea_sting:{
    severity:'mid', band:'Get out of the water', title:"Stung in the sea: jellyfish, stingray, or sea urchin",
    symptoms:"Burning lines or welts from a jellyfish. Or a sudden bad pain in the foot or leg, with a cut or a hole, from a stingray or an urchin.",
    body:"Most stings hurt a lot and get better. The danger is a strong reaction, a sting deep in the body, or panic in the water. Heat helps the pain of most of these stings.",
    action:"Get out of the water now, and don't rub. Jellyfish: lift off what sticks to the skin, but not with bare hands. Use a glove, a stick, or the edge of a card. Then put the part in hot water, as hot as you can stand without burning (no hotter than 113°F, or 45°C), for at least 20 minutes.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Call 911:", do:"trouble breathing, a swollen face, chest pain, throwing up, feeling faint, bleeding that doesn't stop, a sting on the neck or face, or a sting over a large part of the body. Also if you don't know what stung you."},
      {when:"A stingray's spine is stuck in you, anywhere:", do:"don't pull it out. Press around it. Chest, belly, or neck: call 911 now. Arm or leg: go to an emergency department now."},
      {when:"Stingray, or a deep urchin wound:", do:"press on it if it bleeds. Rinse it, and use the hot water. Then get medical care today, because pieces can stay inside and get infected. Ask if you need a tetanus shot."},
      {when:"Testing the water:", do:"have someone who wasn't stung feel it first. Numb skin can burn."},
      {when:"No hot water:", do:"use a heat pack or a warm stone, wrapped in a thin cloth."},
      {when:"Nothing to lift them off with:", do:"rinse with sea water."},
      {when:"Vinegar:", do:"it is for box jellyfish. Ask a lifeguard which kind lives here. Never use pee."},
      {when:"The next days:", do:"spreading redness, more swelling, pus, or a fever means a doctor today."}
    ],
    go:[
      {label:"Trouble breathing, a swollen face, hives in other places, or dizziness", id:"out_anaphylaxis"},
      {label:"Bleeding a lot", id:"out_bleeding"}
    ],
    prevention:"Ask the lifeguard before you swim. In shallow, sandy water, slide your feet along the bottom, so that stingrays move away.",
    strength:"Good for hot water (American Red Cross). Advice on vinegar differs by the kind of jellyfish and the place. The highest temperature comes from MedlinePlus. We found no source that says what to do with a stingray's spine that is stuck, so that line follows first aid rules for any object stuck in a wound. Going to a doctor the same day for a stingray wound and sliding your feet are common advice.",
    checked:"2026-12-28",
    source:{title:"Jellyfish Stings", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/learn-first-aid/jellyfish-stings"},
    moreSources:[
      {title:"Marine animal stings or bites", host:"MedlinePlus, National Library of Medicine (2025)", url:"https://medlineplus.gov/ency/article/000032.htm"}
    ]
  },
  out_swim_ill:{
    severity:'mid', band:'See a doctor today', title:"Sick days or weeks after a swim, a river, or a muddy race",
    symptoms:"Fever, chills, bad headache, sore muscles, red eyes, throwing up, or diarrhea, from a day to a month after you were in a lake, a river, mud, or flood water. Or a cut that got red and swollen after it was in water.",
    body:"It can look like the flu. Germs from animals can live in fresh water and mud. In a jungle race in 2000, 80 of the 189 athletes who were asked got sick this way, about two weeks after the start. After two triathlons in 1998, dozens of athletes got sick, and 21 went to a hospital. Early treatment helps, but only if the doctor knows about the water.",
    action:"See a doctor today. Say: \"I was in a lake, a river, or mud on this date, and now I have a fever.\" Ask about leptospirosis, because many doctors rarely see it. If you have diarrhea, ask for a test of your poop. Don't train.",
    stepsTitle:"Go to an emergency department now if",
    steps:[
      {when:"A wound:", do:"it gets red, swollen, warm, or very painful after it was in sea water or brackish water (salt and fresh mixed), or it changes color. One rare germ in salt water can kill within a day or two. Don't wait."},
      {when:"Head or neck:", do:"a stiff neck, or a very bad headache with fever. Confusion or a seizure: call 911."},
      {when:"Skin or eyes:", do:"they turn yellow."},
      {when:"Pee:", do:"you pee very little."},
      {when:"Poop:", do:"it is bloody or black."},
      {when:"Breathing:", do:"it is hard to breathe, or you cough up blood. Call 911."}
    ],
    go:[
      {label:"A bad headache, a stiff neck, or confusion", id:"out_headache_danger"},
      {label:"Throwing up or diarrhea, and no swim or mud", id:"out_vomiting"}
    ],
    prevention:"Don't swim with open cuts. Try not to swallow the water. Stay out for a few days after heavy rain, and out of water that looks like paint, has green scum, or smells bad. Rinse off with clean water soon after. If you feel sick after water like that, call Poison Control: 1-800-222-1222 (US). In a mud race, keep your mouth closed in the mud, and wash your hands before you eat.",
    strength:"Good. CDC pages, and three outbreaks that CDC reported. Some people who catch leptospirosis have no symptoms. How to act in a mud race is common advice. Which waters are safe after rain, and for how long, depends on the place: the few days are common advice.",
    checked:"2026-12-28",
    source:{title:"Clinical Overview of Leptospirosis", host:"CDC (2026)", url:"https://www.cdc.gov/leptospirosis/hcp/clinical-overview/"},
    moreSources:[
      {title:"Leptospirosis in \"Eco-Challenge\" Athletes, Malaysian Borneo, 2000", host:"Emerging Infectious Diseases, CDC (2003)", url:"https://wwwnc.cdc.gov/eid/article/9/6/02-0751"},
      {title:"Outbreak of Acute Febrile Illness Among Athletes Participating in Triathlons, Wisconsin and Illinois, 1998", host:"CDC, Morbidity and Mortality Weekly Report (1998)", url:"https://www.cdc.gov/mmwr/preview/mmwrhtml/00054153.htm"},
      {title:"Outbreak of Campylobacteriosis Associated with a Long-Distance Obstacle Adventure Race, Nevada, October 2012", host:"CDC, Morbidity and Mortality Weekly Report (2014)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4584888/"},
      {title:"About Vibrio Infection (wounds and salt water)", host:"CDC", url:"https://www.cdc.gov/vibrio/about/"},
      {title:"Preventing Illnesses Caused by Harmful Algal Blooms", host:"CDC", url:"https://www.cdc.gov/harmful-algal-blooms/prevention/index.html"}
    ]
  },
  out_swim_safe:{
    severity:'low', band:'Before you go', title:"Before you swim in open water: a buddy, a float, and a slow start",
    body:"Most sudden deaths and cardiac arrests in US triathlons happen in the swim: 90 of the 120 that weren't crashes, from 1985 to 2016. Almost half of the people examined after death had a heart or blood vessel problem, often one without known signs.",
    action:"Never swim alone. Wear a bright cap and a tow float. Go in slowly, and wait until you breathe normally before you swim. Swim along the shore, where you can stand, not away from it.",
    stepsTitle:"What to know and do",
    steps:[
      {when:"See a doctor first:", do:"if you ever had chest pressure, passed out, or got unusually short of breath with effort, or if you are over 40 and new to hard training."},
      {when:"Cold water:", do:"at 50 to 60°F (10 to 15°C) the shock can be as strong as in near-freezing water, and gasping can start in water as warm as 77°F (25°C). Get used to it over several short swims, in the wetsuit you will race in."},
      {when:"The wetsuit:", do:"it must let you take a full breath. Try it in open water before race day."},
      {when:"Warm up:", do:"in the water if it is allowed. If not, splash your face and neck, and start slowly."},
      {when:"A crowded start frightens you:", do:"start at the back or the side."},
      {when:"Look for the exits:", do:"know where the kayaks and the buoys are, where you can get out, and which way a current pulls."},
      {when:"Never:", do:"hold your breath on purpose for long, dive into water you don't know, or swim after alcohol."},
      {when:"Thunder:", do:"get out at once."},
      {when:"Tell someone on land:", do:"where you go in, where you get out, and when they should call for help."}
    ],
    go:[
      {label:"What to do if I get into trouble in the water", id:"out_water_me"},
      {label:"Thunder or lightning", id:"out_lightning"}
    ],
    strength:"Good for the deaths (a study of US triathlons, 2017). The advice comes from the UK lifeboat service and the National Weather Service. Seeing a doctor first if you are over 40, starting at the back, splashing your face, several short swims, alcohol, and thunder are common advice.",
    checked:"2026-12-28",
    source:{title:"Open water swimming safety", host:"Royal National Lifeboat Institution, UK", url:"https://rnli.org/safety/choose-your-activity/open-water-swimming"},
    moreSources:[
      {title:"Death and Cardiac Arrest in U.S. Triathlon Participants, 1985 to 2016: A Case Series (summary read)", host:"Annals of Internal Medicine (2017)", url:"https://doi.org/10.7326/M17-0847"},
      {title:"Cold Water Hazards and Safety", host:"National Weather Service", url:"https://www.weather.gov/safety/coldwater"}
    ],
    learn:[{name:"How to float in water, shown in 35 seconds", host:"Royal National Lifeboat Institution video", url:"https://www.youtube.com/watch?v=XiN5hvoouMk"}]
  },
  out_light_dead:{
    severity:'mid', band:'Stop before you walk on', title:"No light, and it is dark or getting dark: stop, and decide while you can still see",
    symptoms:"Your headlamp died, or you lost it, or you never packed one.",
    body:"Rescue teams are called out again and again for people who are not hurt, only stuck in the dark. In the dark you can lose the trail in a few steps, or fall. Your phone can light the way, but then it may be empty when you need to call.",
    action:"Stop. Put on a warm layer. Look at your phone's battery. Then answer one question: can you clearly see and follow the trail, with no drops, and are you sure of the way? If not, stay where you are and call 911 now, while you still have battery. In a race with others behind you, wait for the next runner, and go with them.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"The light just died:", do:"sit down before you open it. Change the battery by the light of your phone. Warm the old battery in your armpit for a few minutes: a cold battery can give a little more. Try the lowest setting, or the red light."},
      {when:"It isn't dark yet:", do:"turn back or take the shortest way out now. Don't go on to the top."},
      {when:"With others who have a light:", do:"stay close together. One light in front, one at the back. Walk at the speed of the slowest person."},
      {when:"The trail is wide and clear, and you know it:", do:"walk, don't run. Use the phone's light on low, and stop if the battery goes below about one third. Turn on airplane mode while you walk."},
      {when:"Steep ground, cliffs, water, snow, or you can't find the trail:", do:"stay put. Don't feel your way down."},
      {when:"You wait:", do:"get out of the wind. Put on every layer, and sit on your pack. After you call 911, keep airplane mode OFF, so that they can call you back."},
      {when:"No signal:", do:"try 911 anyway, then a text to 911, or satellite SOS. Then wait for daylight. Give a signal again and again: 3 flashes or shouts, then a minute's pause."},
      {when:"In a race:", do:"wait for the next runner, and go with them to the next aid station. Tell the staff that you have no light."}
    ],
    go:[
      {label:"Lost, or not sure where I am", id:"out_lost"},
      {label:"Hurt, cold, or can't go on", id:"out_get_help"},
      {label:"Getting cold or wet", id:"out_cold"}
    ],
    prevention:"Pack a headlamp on every trail run and hike, even at noon, and a second small one or a spare battery. Check the charge the day before. Know when the sun sets, and set a time to turn back.",
    strength:"Good for staying put after dark when you aren't sure of the way (US Forest Service). The rest comes from what rescue teams report, not from studies. The one third is our own limit. Warming a battery and giving 3 signals are common advice.",
    checked:"2026-12-28",
    source:{title:"If You Get Lost", host:"US Forest Service", url:"https://www.fs.usda.gov/visit/know-before-you-go/if-you-get-lost"},
    moreSources:[
      {title:"Winter hiking tips from Mountain Rescue: staying safe in the dark", host:"Ordnance Survey, UK", url:"https://osmaps.com/discover/guides/winter-hiking-tips-from-mountain-rescue/"},
      {title:"Unprepared hikers rescued on Falling Waters Trail", host:"New Hampshire Fish and Game (2023)", url:"https://nhfishgame.com/2023/10/05/unprepared-hikers-rescued-on-falling-waters-trail/"},
      {title:"How to Save Phone Battery Life in the Backcountry", host:"REI", url:"https://www.rei.com/learn/expert-advice/how-to-save-phone-battery.html"}
    ]
  },
  out_phone_dead:{
    severity:'mid', band:'Stop and check where you are', title:"Phone, watch, or GPS is dead or almost dead",
    symptoms:"The screen is black, or the battery is almost empty, and you used it to find the way or to call for help.",
    body:"Cold can switch a phone off even when the battery isn't empty. It may start again when it is warm.",
    action:"Stop. Do you know exactly where you are and which way to go? If yes, go back the way you came, or out by the shortest way you know. If not, use the last battery to call 911 or to send your location, before it is empty.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"It is cold, and the phone went off:", do:"put it inside your clothes, against your body, for 10 to 15 minutes. Then try again. Keep it there."},
      {when:"A little battery is left:", do:"write down or remember your location and the way out. Turn on low power mode, dim the screen, and close other apps. Use airplane mode when you don't need to call."},
      {when:"You may need help soon:", do:"call now, not at 2%. Say where you are first, and that your phone is almost empty. Say where you will stay."},
      {when:"The watch or GPS is dead, and you don't know the way:", do:"don't guess. Go back only to the last sign or marker you are sure of."},
      {when:"Others are near:", do:"ask to call, to look at a map, or to walk out with them."},
      {when:"Nobody, no phone, and not sure of the way:", do:"stay in one place. Make yourself easy to see and hear."},
      {when:"Someone expects you:", do:"they may call for help when you are late. That is good. Stay on the route you told them about."}
    ],
    go:[
      {label:"Lost, or not sure where I am", id:"out_lost"},
      {label:"Hurt, ill, or can't go on", id:"out_get_help"},
      {label:"Getting cold or wet", id:"out_cold"},
      {label:"It is dark, and I have no light", id:"out_light_dead"}
    ],
    prevention:"Start with a full battery. Save the map on the phone before you go, and carry a paper map. Bring a small power bank and its cable on long days. In the cold, keep the phone close to your body.",
    strength:"Fair. The battery tips come from an outdoor store's guide, and staying in one place comes from the US Forest Service. Warming a phone that went off, the 10 to 15 minutes, and calling early are common advice.",
    checked:"2026-12-28",
    source:{title:"How to Save Phone Battery Life in the Backcountry", host:"REI", url:"https://www.rei.com/learn/expert-advice/how-to-save-phone-battery.html"},
    moreSources:[
      {title:"If You Get Lost", host:"US Forest Service", url:"https://www.fs.usda.gov/visit/know-before-you-go/if-you-get-lost"}
    ]
  },
  out_shoe_broken:{
    severity:'mid', band:'Fix it, or stop and call', title:"A shoe came apart, froze, or got lost",
    symptoms:"The sole hangs loose or fell off, a lace snapped, a shoe is gone, or your shoes froze hard.",
    body:"A loose sole can make you fall. Fix it at the first sign, because a small gap opens fast. Old shoes can come apart suddenly, even if they look good.",
    action:"Stop and sit down. Lost or frozen shoe? See the lines below. Loose sole: clean and dry the shoe, push the sole back on, and wrap it tightly, all the way around the shoe. Then take the shortest safe way out.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Dark, cold, or steep, and you can't walk safely:", do:"stop and call 911 now. Tell them your shoe size: a team can bring shoes."},
      {when:"The sole is loose:", do:"wrap tape around the shoe and the sole, two or three times, at the toe and in the middle. No tape: use a spare lace, cord, a strap, or a strip of cloth. If you have foot spikes (microspikes), put them on: they hold the sole."},
      {when:"The sole fell off:", do:"keep it, and tie it back on. If it is gone, put the insole back in, and wrap the shoe with cord or cloth. Tape alone is slippery."},
      {when:"The side is torn, or the tape keeps coming off:", do:"tie cord, a strap, or a spare lace around the shoe and under the arch, and put strong tape over it. If you fall, or it comes off again, walk to the next aid station or road, and stop there unless you get other shoes."},
      {when:"It gets slippery:", do:"tape has no grip on wet rock, ice, or snow. Go slowly, and use poles. Look at the wrap every 10 minutes."},
      {when:"A lace snapped:", do:"tie the ends together, or use only the holes that are left. Cord works too."},
      {when:"A shoe is gone:", do:"put on every sock you have, then a bag or a piece of clothing, and tie it on. Walk only if the ground lets you."},
      {when:"Shoes are frozen:", do:"your toes are in danger. Can you feel them? If they are numb, white, or hard, read the frostbite page. If you can feel them, keep moving toward warmth. Don't take the shoes off outside, because you may not get them on again."},
      {when:"In a race:", do:"ask runners for tape, and the next aid station for tape or spare shoes."}
    ],
    go:[
      {label:"Toes are numb, white, or hard", id:"out_frostbite"},
      {label:"Can't walk out: how to get help", id:"out_get_help"},
      {label:"It is dark, and I have no light", id:"out_light_dead"}
    ],
    prevention:"Before a long day, bend each shoe and look for a gap between the sole and the rest. Don't take shoes that lay unused for years. Carry a few feet of strong tape, wrapped around a pole or a bottle, and a spare lace.",
    strength:"Common practice from outdoor magazines, not studies. Telling them your shoe size is our own tip. It comes from a real rescue, where a team brought spare shoes to a walker whose boot came apart.",
    checked:"2026-12-28",
    source:{title:"How to Fix Hiking Boots and Shoes", host:"Backpacker", url:"https://www.backpacker.com/skills/how-to-repair-hiking-boots/?scope=anon"},
    moreSources:[
      {title:"Broken boot prompts call to mountain rescue for Scafell Pike walkers", host:"grough (2021)", url:"https://www.grough.co.uk/magazine/2021/10/14/broken-boot-prompts-call-to-mountain-rescue-for-scafell-pike-walkers"}
    ]
  },
  out_gear_fix:{
    severity:'low', band:'Fix it, then decide', title:"A pole, pack, jacket, or bottle broke",
    body:"Most broken gear can be held together for a few hours with tape, cord, and a safety pin. The question that matters is a different one: is it still safe to go on without it?",
    action:"Stop somewhere out of the wind. First decide: go on, turn back, or call. Turn back if the broken thing kept you warm, dry, upright, or supplied with water, and the way ahead is longer, higher, or colder than the way back.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"A pole snapped:", do:"lay a stick or a tent stake along the break, and wrap it tightly with tape. Don't put your full weight on it. On steep ground, use one good pole and go slowly."},
      {when:"A pack strap or buckle broke:", do:"tie the strap with cord or a lace. Move weight out of the pack, or carry it in front."},
      {when:"The zip on your rain jacket broke:", do:"close it with safety pins or tape, or tie a cord around your waist. Put your pack on over it."},
      {when:"The jacket is ripped:", do:"a repair patch is best. If you have none, dry it, and tape it on both sides. Strong tape can damage a waterproof jacket, but today being dry matters more. A trash bag or foil blanket under it keeps the wind out."},
      {when:"A bottle or water bag leaks:", do:"drink what you need, and pour the rest into something else. Dry it before you tape it. The tape may hold for a while."},
      {when:"Foot spikes broke, and there is ice:", do:"turn back before the steep part. If you are on it, don't go on. Stay, and call for help."},
      {when:"The water filter is slow or stopped:", do:"tap the button below."}
    ],
    go:[
      {label:"Getting cold or wet", id:"out_cold"},
      {label:"I have no water left", id:"out_no_water"},
      {label:"My water filter is slow or stopped", id:"out_filter_general"},
      {label:"Stopping early: how to leave safely", id:"out_exit_plan"}
    ],
    prevention:"A small kit weighs almost nothing: a few feet of strong tape, 10 feet of thin cord, two safety pins, and two zip ties. Try each repair once at home.",
    strength:"Mostly common practice. A Norwegian hiking association and an outdoor store give some of the repairs. When to turn back is our own rule.",
    checked:"2026-12-28",
    source:{title:"How to repair hiking equipment and clothing on a hike", host:"Norwegian Trekking Association", url:"https://www.dnt.no/en/Trips/Tips-and-tricks/articles/Always-fix-everything/"},
    moreSources:[
      {title:"8 Duct Tape Hacks for the Outdoors", host:"REI", url:"https://www.rei.com/blog/camp/8-duct-tape-hacks-for-the-outdoors"}
    ]
  },
  out_no_water:{
    severity:'high', band:'Act now, while you think clearly', title:"No water left: get into the shade, and choose the shortest way to water or help",
    symptoms:"Your bottles are empty or almost empty, or the spring or tap you counted on is dry.",
    body:"In the heat, this can turn into an emergency within hours. Working hard in the sun uses up water much faster than resting in the shade. Saving your last water doesn't help you: water works in your body, not in the bottle.",
    action:"Stop, and get into the shade. Drink what is left when you are thirsty. Then choose: is there sure water, a road, or people that you can reach soon and easily? If yes, go there slowly. If not, stay in the shade and call 911 now.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"Call 911 now:", do:"confused, stumbling, throwing up, fainted, or very hot. If someone is confused in the heat, call, and start cooling them at once. Read the page called \"Heat stroke\"."},
      {when:"It is hot, and no water or help is close by:", do:"wait in the shade until late in the day, if you are safe there. Walk when it is cooler only if you couldn't reach 911, and you have a light and know the way. If you reached 911, stay where you are unless they tell you to move."},
      {when:"Going down is easier than coming back up:", do:"in a canyon, every step down has to be climbed again. Go down only if you are sure there is water."},
      {when:"You are pregnant:", do:"don't wait to see if it gets better. Call 911 now if no water or help is close by. Get checked today, also if you feel fine later."},
      {when:"Others pass by:", do:"ask for water, and tell them what is wrong. People share."},
      {when:"You find water, and you can treat it:", do:"treat it, and drink."},
      {when:"You find water, and you can't treat it:", do:"cool yourself with it: wet your shirt, hat, and neck. If help is far and you are in danger from the heat, drink it. Most germs make you sick later, and a doctor can usually treat that. Never drink sea water, water with green scum or a chemical smell, or water near a mine or a warning sign."},
      {when:"You drank a lot today, and your hands or face are puffy:", do:"you don't need more water. Read the page about low blood sodium."},
      {when:"You wait for help:", do:"stay in the shade near the trail. Put something bright where people can see it. Sit on your pack, not on hot ground. Keep your clothes on, and loosen them."},
      {when:"No signal:", do:"try 911 anyway, then a text to 911 or satellite SOS. With others: send one or two who are strong, with the location written down, when it is cooler. Someone is confused or passed out: don't wait. Send now, by the safest way, and keep cooling them."}
    ],
    go:[
      {label:"Confused, stumbling, or passed out in the heat", id:"out_heat_stroke"},
      {label:"Hot and weak, but thinking clearly", id:"out_heat_exhaustion"},
      {label:"I'm puffy, or I drank a lot", id:"out_hyponatremia"},
      {label:"How to treat water", id:"out_water_treat"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ],
    prevention:"Turn back when half of your water is gone. Ask a ranger which springs and taps are running today. Don't count on a spring because it is on the map. In summer, start before dawn, and be done by 10 AM.",
    strength:"Good for not saving your water and for resting in the shade (National Park Service and Phoenix Fire Department). Drinking untreated water in danger is our own rule, and not everyone agrees: Colorado's wildlife office says never to drink it. We think that heat kills faster than a stomach germ. Saguaro National Park says to drink before you are thirsty. We say to drink when you are thirsty, because drinking far too much is dangerous too. How to choose between waiting and walking is common advice. The line for pregnancy is our own careful rule.",
    checked:"2026-12-28",
    source:{title:"Survive the Sun", host:"Tumacácori National Historical Park, National Park Service", url:"https://www.nps.gov/tuma/planyourvisit/survive-the-sun.htm"},
    moreSources:[
      {title:"Desert Survival", host:"Phoenix Fire Department", url:"https://phoenix.gov/fire/safety-information/outdoor/desert-survival"},
      {title:"Hiking Safety Information (turn back at half)", host:"Saguaro National Park, National Park Service", url:"https://home.nps.gov/sagu/planyourvisit/hiking-safety-information.htm"},
      {title:"Out of Water on the East Rim Trail", host:"Zion National Park, National Park Service (2016)", url:"https://www.nps.gov/zion/blogs/out-of-water-on-the-east-rim-trail.htm"},
      {title:"Survival: Water (never drink it untreated)", host:"Colorado Parks and Wildlife", url:"https://cpw.state.co.us/learn/Pages/SurvivalWater.aspx"}
    ]
  }
});

Object.assign(NODES, {
  water_root:{
    text:"What is happening?",
    opts:[
      {label:"Someone in the water is in trouble", next:'out_water_someone'},
      {label:"Someone was pulled out, or was under water", next:'out_drowned'},
      {label:"I'm in the water and in trouble, or I want to know what to do then", next:'out_water_me'},
      {label:"I fell into cold water, or through ice", next:'out_ice'},
      {label:"Swept away by a river, or trapped by one", next:'out_emergency_water'},
      {label:"I feel bad during or after a swim", next:'water_after'},
      {label:"I'm planning a swim", next:'out_swim_safe'}
    ]
  },
  water_after:{
    text:"What is the main problem? Pick the first line that fits.",
    opts:[
      {label:"Confused, very sleepy, stumbling, or cold but no longer shivering", next:'out_hypothermia'},
      {label:"I was under water, or breathed in water", next:'out_drowned'},
      {label:"Pressure or squeezing in the chest, or I may pass out", next:'out_chest_cardiac'},
      {label:"Short of breath, coughing, or a crackling chest, even hours after the swim", next:'out_swim_breath'},
      {label:"Something stung me", next:'sea_root'},
      {label:"Cold or shivering, and thinking clearly", next:'out_swim_cold'},
      {label:"A fever, diarrhea, throwing up, or a red, swollen cut, hours to weeks later", next:'out_swim_ill'},
      {label:"Something else", next:'q1'}
    ]
  },
  sea_root:{
    text:"Do you have any of these?",
    list:["Trouble breathing, or a tight throat","A swollen face, lips, or tongue","Hives in other places","Dizziness, or passing out","Throwing up, or belly cramps"],
    opts:[
      {label:"Yes, at least one", next:'out_anaphylaxis'},
      {label:"No, only pain, marks, or a wound where it stung me", next:'out_sea_sting'}
    ]
  },
  broken_root:{
    text:"What broke, died, or ran out?",
    opts:[
      {label:"My light, and it is dark or will be soon", next:'out_light_dead'},
      {label:"My water: none left, or the spring is dry", next:'out_no_water'},
      {label:"My phone, watch, or GPS", next:'out_phone_dead'},
      {label:"My shoe or lace", next:'out_shoe_broken'},
      {label:"My pole, pack, jacket, bottle, or foot spikes", next:'out_gear_fix'},
      {label:"I'm cold because something broke or got wet", next:'gc_root'},
      {label:"My water filter is slow or stopped", next:'fs_root'},
      {label:"Something else, or I can't go on", next:'out_get_help'}
    ]
  }
});

// People also start from these older questions.
const addBefore = (node, target, label, next) => {
  const at = NODES[node].opts.findIndex(o => o.next === target);
  NODES[node].opts.splice(at < 0 ? NODES[node].opts.length : at, 0, {label, next});
};
addBefore('b_kind', 'out_effort_warning', "It started during a swim, or in the hours after one", 'out_swim_breath');
addBefore('bite_root', 'out_tick', "A jellyfish, a stingray, or something else in the sea", 'sea_root');
// The hurt line comes first, so that someone hurt in the dark doesn't stop at the line about the light.
NODES.gl_root.opts.unshift(...NODES.gl_root.opts.splice(NODES.gl_root.opts.findIndex(o => o.next === 'out_get_help'), 1));
NODES.gl_root.text = "What is happening? Pick the first line that fits.";
addBefore('gl_root', 'out_overdue', "It is dark, or will be soon, and I have no light", 'out_light_dead');
addBefore('gf_root', 'out_heat_exhaustion', "I have no water left", 'out_no_water');
addBefore('gc_root', 'out_cold', "No, but I fell into cold water outdoors", 'out_ice');
addBefore('gc_root', 'out_cold', "No, but I just finished a swim, and dry clothes are here", 'out_swim_cold');
addBefore('g_root', 'out_hyponatremia', "Fever or diarrhea, days or weeks after I was in a lake, a river, or mud", 'out_swim_ill');
['out_vomiting', 'out_gut_bleed', 'out_headache_danger'].forEach(id => (OUTCOMES[id].go = OUTCOMES[id].go || []).push({label:"I was in a lake, a river, or mud in the last weeks", id:"out_swim_ill"}));
['out_heat_exhaustion', 'out_dehydration'].forEach(id => (OUTCOMES[id].go = OUTCOMES[id].go || []).push({label:"I have no water left", id:"out_no_water"}));
OUTCOMES.out_hypothermia.steps.push("Was under water, and not breathing normally: don't spend a minute checking. Start CPR at once, with 2 breaths first if you can.");
addBefore('gs_root', 'pw_root', "I have no water left", 'out_no_water');
// Someone who was under water needs breaths, so these buttons go to the page that says so.
OUTCOMES.out_emergency.go.forEach(g => { if (g.id === 'out_emergency_water') g.id = 'out_drowned'; });
// One wording for the breaths on both pages.
OUTCOMES.out_emergency_water.steps = OUTCOMES.out_emergency_water.steps.map(t => t.startsWith("Out of the water and not breathing normally") ? "Out of the water and not breathing normally: start CPR, with 2 rescue breaths first if you can give them. Then push hard and fast in the center of the chest. Alone, and nobody has called yet: give 2 minutes of care first, then call 911." : t);
OUTCOMES.out_emergency_water.go.unshift({label:"Out of the water: what to do now", id:"out_drowned"});

['physical', 'gear'].forEach(category => DECISION_TREES.splice(category === 'physical' ? DECISION_TREES.findIndex(t => t.id === 'altitude') : DECISION_TREES.findIndex(t => t.id === 'gear-avalanche'), 0,
  { id:category + '-water', category, title:"Swimming, open water, or a fall into water", blurb:"Someone in trouble, a fall through ice, or feeling bad after a swim. Read it before you go in.", root:'water_root' }
));
DECISION_TREES.splice(DECISION_TREES.findIndex(t => t.id === 'gear-storm'), 0,
  { id:'gear-broken', category:'gear', title:"Dead light, no water, or broken gear", blurb:"Light, water, phone, shoes, poles: how to fix it, and when to turn back.", root:'broken_root' }
);
const BATCH5_WATER = ['out_water_someone','out_drowned','out_water_me','out_ice','out_swim_breath','out_swim_cold','out_sea_sting','out_swim_ill','out_swim_safe'];
const BATCH5_GEAR = ['out_light_dead','out_no_water','out_phone_dead','out_shoe_broken','out_gear_fix'];
DIRECT_INDEX.push(...BATCH5_WATER);
GEAR_DIRECT.push(...BATCH5_WATER, ...BATCH5_GEAR);
[...BATCH5_WATER, ...BATCH5_GEAR, 'water_root', 'water_after', 'sea_root', 'broken_root', 'physical-water', 'gear-water', 'gear-broken'].forEach(id => GEAR_IDS.add(id));

// Cattle, and riding a bike: brakes, falls, and staying safe (batch 8). Kept together here, so this part can be taken out on its own.
Object.assign(OUTCOMES, {
  out_cattle:{
    severity:'high', band:"Don't run. Let your dog go", title:"Cows or a bull come at you: don't run, let go of your dog, and get behind something solid",
    symptoms:"They walk or run toward you, follow you, or stand around you. One lowers its head and stares at you, scrapes the ground with a foot, or stands sideways to you to look big.",
    body:"Cows are heavy, and they can knock you down and step on you. They mostly attack to protect a calf, or because of a dog. To a cow, a dog is a danger like a wolf. Running can make the herd run too. Many cattle only come to look, and stop before they reach you.",
    action:"Don't run. Walk away, quickly and quietly, to the nearest fence, gate, wall, big tree, or car, and get behind it. Keep the animals in sight, and don't turn your back on one that is close. If you have a dog, let go of the leash first, or unclip it from your belt. Don't hold the dog, and don't pick it up.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"A bull:", do:"face it, and back away slowly until you are behind something solid. Don't turn your back, unless it is about to hit you and that solid thing is a few steps away."},
      {when:"They follow you:", do:"keep walking. Don't run, don't shout, and don't wave things around."},
      {when:"One is about to hit you:", do:"get behind the solid thing now, as fast as you can, if it is only a few steps away. If nothing is close, turn to face the animal, hold your arms out wide, and shout in a firm voice. Then back away."},
      {when:"They stand around you:", do:"stay on your feet. Face the closest one. Move slowly, step by step, toward the edge of the field or the biggest gap. Don't go between a cow and a calf."},
      {when:"It knocks you down:", do:"roll or crawl under a fence or behind a tree if you can reach it. If not, curl up, and protect your head and neck with your arms. Get up and leave when they move away. They can come back."},
      {when:"Your dog ran off:", do:"don't go back for it. It can usually outrun the cows. Call it when you are behind the fence."},
      {when:"You are on a bike:", do:"if the road is clear and you are already faster than they are, ride on. If not, get off, keep the bike between you and them, and walk away."},
      {when:"Someone else is on the ground, and cows are around them:", do:"call 911. Don't run into the herd. Make a lot of noise from behind a fence, or with a car horn, to drive the cows off. Go to the person when the cows have left."},
      {when:"One touched you, or knocked you down:", do:"tap the first button below, even if you feel OK."}
    ],
    prevention:"Go around a herd, not through it. Look for calves before you enter a field. Tap the button below to see how to pass cattle.",
    strength:"Fair. Letting the dog go is what the British safety authority, farmers, walking groups, and Austria's ministry all say. Farmers and walking groups say not to run, and a livestock scientist says it about bulls. No study has tested what works best, and a 2016 review found that guides differ. Wide arms come from two walking websites in that review, and only one of them says to shout. The lowered head, the scraping, and standing sideways come from livestock experts at three US universities. The last two are about bulls. The lines on moving fast for the last few steps, being knocked down, the bike, and helping someone else are our own rules.",
    checked:"2027-01-01",
    source:{title:"Livestock and rights of way: reducing the risk", host:"National Farmers' Union, UK", url:"https://www.nfuonline.com/business/farm-safety/livestock-and-rights-of-way--reducing-the-risk/"},
    moreSources:[
      {title:"How to walk through a field of animals", host:"Ramblers, UK", url:"https://www.ramblers.org.uk/advice/safety/walking-near-livestock.aspx"},
      {title:"Mind the Cows: Ten Rules for a Safe and Enjoyable Holiday Around Cattle", host:"Austrian Federal Ministry of Agriculture and Forestry (2025)", url:"https://www.bmluk.gv.at/dam/jcr:e4a9fb8c-96a8-489c-8b44-ea2d4cf21daf/Folder_Sichere%20Almen_EN_2026_BF.pdf"},
      {title:"News release on cattle and public access", host:"Health and Safety Executive, UK", url:"https://press.hse.gov.uk/?p=5955"},
      {title:"Are cattle dangerous to walkers? A scoping review", host:"Injury Prevention (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5256230/"},
      {title:"Preventing Bull Accidents", host:"Temple Grandin, Colorado State University (2006)", url:"https://grandin.com/behaviour/principles/preventing.bull.accidents.html"},
      {title:"Handling bulls safely (warning signs)", host:"University of Minnesota Extension (2026)", url:"https://extension.umn.edu/livestock-operations/handling-bulls-safely"},
      {title:"Cow Handling (warning signs)", host:"University of Wisconsin Extension", url:"https://farms.extension.wisc.edu/forward-farm-safety-toolbox/cow-handling"}
    ],
    learn:[{name:"Stay safe around cows, shown in 1 minute", host:"National Farmers' Union video", url:"https://www.youtube.com/watch?v=H16xI3Pbz7o"}],
    go:[{label:"A cow or a bull hurt me or someone else", id:"out_animal_attack"},{label:"They are calm, and I need to get past", id:"out_cattle_pass"}]
  },
  out_cattle_pass:{
    severity:'low', band:'Stop running, and look first', title:"Cattle on your way: walk around them with a lot of space",
    symptoms:"Cows, calves, or a bull are on the trail or in the field that you want to cross. They are calm.",
    body:"Most cattle leave people alone. The danger is higher with calves, and with a dog. In a 2016 review of 54 attacks on walkers in UK news reports, about two out of three involved a dog, and about one in four people died.",
    action:"Stop running, or get off your bike. Look for calves. Then walk around the whole herd, as far away as you can. If you can't get around them, or there are calves and you have a dog, turn back or take another way.",
    stepsTitle:"What to know and do",
    steps:[
      {when:"They block the trail:", do:"wait well away from them, or leave the trail and go around. If you must go closer, go slowly and talk in a normal voice, so that you don't surprise them. Give them time to walk off. Don't push or chase them."},
      {when:"A bull:", do:"don't go into the field. Take another way."},
      {when:"Calves:", do:"never go between a calf and a cow. A calf that lies alone has its mother close by. Don't touch it."},
      {when:"Your dog:", do:"short leash, close to you. If cattle come at you, let go of the leash at once."},
      {when:"On a run or in a race:", do:"walk until you are well past them. Lost minutes are better than a hoof. Warn the runners behind you, and tell the next aid station."},
      {when:"On a bike:", do:"push it past them. Keep it between you and the herd."},
      {when:"Before you go in:", do:"look where the nearest fence, gate, or tree is. Know where you would go."},
      {when:"Gates:", do:"close small gates for walkers behind you. Leave big gates for cars the way you found them."},
      {when:"Signs say that cattle have been aggressive, or you see them chase someone:", do:"don't go in. Tell the park."}
    ],
    strength:"Good for space, calves, and dogs: parks, farmers, and walking groups in three countries agree, and attack reports show the same pattern. How many people pass cattle safely isn't known, so nobody can say how big the risk is. Staying out when there is a bull, walking until you are past them, keeping the bike between you, and looking for a fence first are our own rules.",
    checked:"2027-01-01",
    source:{title:"What To Do Around Cattle", host:"East Bay Regional Park District, California", url:"https://ebparks.org/natural-resources/grazing/safety"},
    moreSources:[
      {title:"What to do if you encounter sheep or cattle on Idaho's public lands", host:"Bureau of Land Management (2021)", url:"https://blm.gov/blog/2021-06-15/what-do-if-you-encounter-sheep-or-cattle-idahos-public-lands"},
      {title:"Livestock and rights of way: reducing the risk", host:"National Farmers' Union, UK", url:"https://www.nfuonline.com/business/farm-safety/livestock-and-rights-of-way--reducing-the-risk/"},
      {title:"Mind the Cows: Ten Rules for a Safe and Enjoyable Holiday Around Cattle", host:"Austrian Federal Ministry of Agriculture and Forestry (2025)", url:"https://www.bmluk.gv.at/dam/jcr:e4a9fb8c-96a8-489c-8b44-ea2d4cf21daf/Folder_Sichere%20Almen_EN_2026_BF.pdf"},
      {title:"Are cattle dangerous to walkers? A scoping review", host:"Injury Prevention (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5256230/"}
    ],
    learn:[{name:"Stay safe around cows, shown in 1 minute", host:"National Farmers' Union video", url:"https://www.youtube.com/watch?v=H16xI3Pbz7o"}],
    go:[{label:"They come toward me or follow me", id:"out_cattle"}]
  },
  out_bike_brakes:{
    severity:'high', band:'Stop now, while you still can', title:"Your bike's brakes are weak or don't work: stop, and don't ride down",
    symptoms:"You pull the levers, and the bike hardly slows. Or the levers touch the handlebar, feel soft, or the brakes got weaker on this descent.",
    body:"Brakes that felt weak once can fail on the next steep part, where you need them most. In one accident report (2011), a mechanic adjusted the brakes and said that they were fine. They worked at first, and then failed on the steep descent. Long braking can also make them so hot that they lose power.",
    action:"You are still slow: stop now, and get off. You are going fast: move your weight back, and squeeze both levers harder and harder. If a lever goes all the way in and nothing happens, pump it fast. Shout to warn people. Steer early to where the bike slows down: uphill, or onto flat, open grass.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"You can't slow down:", do:"sit up tall, so that the wind slows you, and keep both hands on the bar. Don't wait for the next curve. Leave the road while you can still choose a soft, open place, away from cars, walls, trees, and drops. Move your weight back and low just before you leave the road."},
      {when:"Long braking made them hot, and they came back after a rest:", do:"don't trust them on the steep part. Wait until they are cool. Don't touch the disc or the rim: it can burn you. Then go down slowly, with stops, only if they are strong again. If they aren't, walk."},
      {when:"They still feel weak, or you don't know why:", do:"walk down, or get a ride. Do this even if someone looks at the bike and says that it is fine. Brakes that work on flat ground can still fail on a steep road."},
      {when:"Rim brakes in the rain:", do:"they take much longer to stop you. Brake early and lightly to wipe the rims dry, and go slower."},
      {when:"In a race:", do:"get off the course, and warn the riders behind you. Ask for the bike mechanic."},
      {when:"You crashed:", do:"tap the first button below."}
    ],
    prevention:"Before every ride: squeeze each lever hard. It must not touch the handlebar. Push the bike forward with the brake on: the wheel must not turn. Look at the pads: replace them when they are thin or worn unevenly. A bike you rented or flew with: test it on flat ground first, and try a small hill before a big one.",
    strength:"Good for the check before a ride (US government). Limited for the heat: a cycling magazine warns that dragging the brakes can make them fade. We found no official advice on what to do when brakes fail at speed (Jan 1, 2027). Sitting up as an air brake comes from the cycling magazine. The other lines on that, and the line on walking down, are our own rules, based on one accident report and common advice.",
    checked:"2027-01-01",
    source:{title:"The ABC Quick Check", host:"National Highway Traffic Safety Administration", url:"https://www.nhtsa.gov/sites/nhtsa.gov/files/7505-06-abcquickcheck.pdf"},
    moreSources:[
      {title:"Seven Smart Routes to Bicycle Safety (for Adults)", host:"National Highway Traffic Safety Administration (2012)", url:"https://www.nhtsa.gov/sites/nhtsa.gov/files/bikesafetyforadults.pdf"},
      {title:"Pennsylvania Bicycle Driver's Manual (rim brakes in the rain)", host:"Pennsylvania Department of Transportation (2018)", url:"https://www.bikemap.pitt.edu/sites/default/files/pub_380.pdf"},
      {title:"How to descend safely on a road bike (hot brakes)", host:"BikeRadar (2016, changed 2019)", url:"https://www.bikeradar.com/advice/fitness-and-training/how-to-descend-safely-on-a-road-bike/"},
      {title:"Biking to Disaster (accident report)", host:"Divers Alert Network (2011)", url:"https://dan.org/?p=24032"}
    ],
    go:[{label:"I crashed", id:"bike_root"},{label:"How to ride downhill", id:"out_bike_downhill"}]
  },
  out_bike_broken:{
    severity:'low', band:'Stop, and look before you fix', title:"Flat tire, broken chain, or another broken bike part: fix it, or walk",
    symptoms:"You are not hurt. The bike has a flat, the chain broke, a spoke or a wheel is damaged, or the gears don't work.",
    body:"Most breakdowns can be fixed on the road with a few small tools, or well enough to get home. A few can't, and riding on can throw you off the bike.",
    action:"Get well off the road or the trail first. Then find the line that matches. If you can't fix it, walk the bike or call someone for a ride, before it gets dark or cold.",
    stepsTitle:"Find the line that matches",
    steps:[
      {when:"The frame, the fork, or the handlebar is cracked or bent:", do:"don't ride it, not even slowly. Call for a ride, or walk."},
      {when:"A flat:", do:"put in the spare tube. First feel along the inside of the tire, carefully, for the thorn or the glass, and take it out."},
      {when:"The tire has a cut:", do:"put a tire boot (a strong patch) inside the tire behind the cut. With no boot, try a strong piece of plastic. Ride slowly home, not fast downhill."},
      {when:"The chain broke:", do:"take out the broken link with a chain tool, and join the chain again. It is shorter now, so don't use the biggest ring in front together with the biggest one at the back. Put on a new chain before the next ride."},
      {when:"The shifting part at the back is bent or broken:", do:"with a chain tool, you can shorten the chain so that it runs on one gear. If it touches the spokes, stop: it can lock the wheel."},
      {when:"A spoke broke:", do:"tie or tape it to the next spoke. Check that the wheel turns and doesn't rub on the brake. Ride slowly."},
      {when:"The wheel is bent and rubs or wobbles badly:", do:"don't ride on it. Walk."},
      {when:"No tools:", do:"ask other riders. In a race, tell the next aid station or the mechanic."},
      {when:"Far from help, or it is getting dark, cold, or very hot:", do:"tap the last button below."}
    ],
    prevention:"Carry a spare tube, tire levers, a pump, a patch kit, and a small tool with a chain breaker. Practice a flat and a chain at home.",
    strength:"Good for the repairs, and for not riding a damaged frame or fork: a bike tool maker. A national cycling group adds what to carry and learn. Not riding with a damaged handlebar or a bent wheel, the plastic behind a cut, getting off the road, the gear that touches the spokes, riding slowly after a fix, and when to call for help are common advice or our own rules.",
    checked:"2027-01-01",
    source:{title:"Repairing On-The-Ride", host:"Park Tool (2012)", url:"https://www.parktool.com/en-us/blog/calvins-corner/repairing-on-the-ride"},
    moreSources:[
      {title:"Basic Bike Malfunctions (And How to Deal With Them)", host:"Adventure Cycling Association (2026)", url:"https://www.adventurecycling.org/blog/basic-bike-malfunctions-and-how-to-deal-with-them/"},
      {title:"Pennsylvania Bicycle Driver's Manual (what to carry)", host:"Pennsylvania Department of Transportation (2018)", url:"https://www.bikemap.pitt.edu/sites/default/files/pub_380.pdf"}
    ],
    learn:[{name:"How to fix a flat tire, shown in 6 minutes", host:"Park Tool video", url:"https://www.youtube.com/watch?v=58STtUM-Wow"}],
    go:[{label:"The brakes are weak, or don't work", id:"out_bike_brakes"},{label:"I can't go on, or I need help", id:"out_get_help"}]
  },
  out_bike_ride_on:{
    severity:'low', band:'Check yourself, then the bike', title:"You fell off your bike, and you feel OK: check before you ride on",
    symptoms:"You can stand, walk, and think clearly. Your head, neck, chest, and belly were not hit and don't hurt. You have scrapes or bruises.",
    body:"Right after a fall you may not feel how badly you are hurt. A bike that looks fine can have a loose wheel, a bent bar, or a broken brake.",
    action:"Get off the road or the trail. Sit down for 10 minutes before you decide. Then check yourself, and after that the bike. If one thing on either list is wrong, don't ride on.",
    stepsTitle:"Check these in order",
    steps:[
      {when:"Your head:", do:"a dent, a crack, or fresh scratches on the helmet mean that your head was hit. Then don't ride on today. Tap the button below."},
      {when:"Your neck:", do:"it hurts, or an arm or a leg is numb or weak: keep still, and call 911."},
      {when:"Your belly and chest:", do:"the end of the handlebar can hurt you inside, with only a small mark on the skin. Pain there means: don't ride, and call 911."},
      {when:"Your arms and shoulders:", do:"can you lift both arms, and squeeze both hands hard? If not, don't ride. Something may be broken: tap the button below."},
      {when:"Wheels:", do:"lift and spin each one. It must turn freely and sit tight. Close the quick release."},
      {when:"Brakes:", do:"squeeze each lever hard. It must not touch the handlebar, and the wheel must stop."},
      {when:"Handlebar, frame, and fork:", do:"straight and tight, with no crack. Carbon that was hit hard: don't ride it until a shop has looked at it."},
      {when:"First minutes:", do:"ride slowly on flat ground. Stop if you feel sick, dizzy, or foggy, or if something rubs or rattles."},
      {when:"Scrapes:", do:"rinse out the dirt with a lot of clean water, and cover them."},
      {when:"Later today or in the next days:", do:"a headache that gets worse, throwing up, confusion, feeling faint, trouble breathing, or pain in the belly or the left shoulder means 911."}
    ],
    prevention:"Replace the helmet after any hit, even if you see no damage. A bike helmet is made for one crash.",
    strength:"Good for replacing the helmet (US Consumer Product Safety Commission), for the bike check (US traffic safety agency), and for the signs of a head injury (CDC). The handlebar line comes from a 2020 review about children. We found less on adults, and use the same rule for everyone. The 10 minutes, the neck and arm tests, rinsing scrapes, and the line on carbon are common advice or our own rules.",
    checked:"2027-01-01",
    source:{title:"Which Helmet for Which Activity?", host:"US Consumer Product Safety Commission (2022)", url:"https://www.cpsc.gov/s3fs-public/349-WhichHelmetBrochure_5-13-22_WEB_508.pdf"},
    moreSources:[
      {title:"The ABC Quick Check", host:"National Highway Traffic Safety Administration", url:"https://www.nhtsa.gov/sites/nhtsa.gov/files/7505-06-abcquickcheck.pdf"},
      {title:"Symptoms of Mild TBI and Concussion", host:"CDC (2025)", url:"https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/"},
      {title:"CT Findings of Pediatric Handlebar Injuries (summary read)", host:"RadioGraphics (2020)", url:"https://doi.org/10.1148/rg.2020190126"},
      {title:"Ruptured spleen (pain in the left shoulder)", host:"Mayo Clinic", url:"https://www.mayoclinic.org/diseases-conditions/ruptured-spleen/symptoms-causes/syc-20352317"}
    ],
    go:[{label:"My head was hit, or the helmet is damaged", id:"h_root"},{label:"My belly, chest, neck, or back hurts", id:"out_road_me"},{label:"I can't use an arm or a hand", id:"out_cant_use"},{label:"A cut or a scrape", id:"out_trail_skin"},{label:"It still hurts days later", id:"out_hit_recheck"}]
  },
  out_bike_safe:{
    severity:'low', band:'Before you go', title:"Riding a bike on a road: ride with the traffic, be seen, and stay away from car doors",
    body:"In 2024, 1,103 cyclists were killed in traffic crashes in the US. The two most common causes named in these crashes were riders who didn't yield and riders who weren't seen. This is the opposite of running: on a bike, you go in the same direction as the cars.",
    action:"Wear a helmet that fits. Ride in the same direction as traffic, in a straight line. Turn on a white front light and a red back light, by day too. Stay at least 3 feet (1 meter) away from parked cars.",
    stepsTitle:"What to know and do",
    steps:[
      {when:"Parked cars, and trucks that stop in the bike lane:", do:"a door can open in front of you. Look behind you, and pass more than a door's width away. If there is no room, slow down to walking speed or stop. Don't swerve into traffic at the last moment."},
      {when:"A car or truck next to you near a corner:", do:"it may turn across you. Don't pass on the inside. Stay behind it until it has turned or gone."},
      {when:"Big trucks and buses:", do:"the driver can't see you beside or close behind them. If you can't see the driver's face or mirrors, the driver can't see you."},
      {when:"Every crossing and driveway:", do:"look left, right, and left again. Be ready to brake, also when you have the right of way."},
      {when:"Narrow lanes and corners:", do:"ride in the middle of the lane, where drivers see you, if there is no room to pass you safely."},
      {when:"Rails in the road:", do:"cross them slowly, as straight across as you can. A wheel can drop into the gap. They are slippery when wet."},
      {when:"In a group:", do:"leave space to the wheel in front. Call out holes, stops, and cars."},
      {when:"Your ears:", do:"keep them free, so that you hear cars."},
      {when:"Alcohol:", do:"don't ride after drinking."}
    ],
    prevention:"Check tires, brakes, and chain before each ride. Carry your ID and a phone.",
    strength:"Good for helmets: in a 2017 review of 40 studies, riders who crashed with a helmet had about half the odds of a head injury, and about a third of the odds of a serious one. Fair for lights and bright clothes by day: in two Danish trials with thousands of riders, those with lights that were always on, or a yellow jacket, reported 47% and 38% fewer crashes with others that hurt them. The riders knew which group they were in. The direction, yielding, doors, trucks, and rails are official advice from the US and the UK. Group calls, slowing to walking speed next to a door, and carrying ID are common advice.",
    checked:"2027-01-01",
    source:{title:"Bicycle Safety", host:"National Highway Traffic Safety Administration", url:"https://www.nhtsa.gov/road-safety/bicycle-safety"},
    moreSources:[
      {title:"Seven Smart Routes to Bicycle Safety (for Adults)", host:"National Highway Traffic Safety Administration (2012)", url:"https://www.nhtsa.gov/sites/nhtsa.gov/files/bikesafetyforadults.pdf"},
      {title:"Rules for cyclists (59 to 82)", host:"The Highway Code, UK government", url:"https://www.gov.uk/guidance/the-highway-code/rules-for-cyclists-59-to-82"},
      {title:"Pennsylvania Bicycle Driver's Manual", host:"Pennsylvania Department of Transportation (2018)", url:"https://www.bikemap.pitt.edu/sites/default/files/pub_380.pdf"},
      {title:"Bicycle injuries and helmet use: a systematic review and meta-analysis (summary read)", host:"International Journal of Epidemiology (2017)", url:"https://doi.org/10.1093/ije/dyw153"},
      {title:"Randomized trials and self-reported accidents as a method to study safety-enhancing measures for cyclists: two case studies (summary read)", host:"Accident Analysis & Prevention (2018)", url:"https://doi.org/10.1016/j.aap.2017.07.019"}
    ],
    learn:[{name:"How to ride in traffic, turn, brake, and avoid a crash, with drawings", host:"Pennsylvania Bicycle Driver's Manual", url:"https://www.bikemap.pitt.edu/sites/default/files/pub_380.pdf"}],
    go:[{label:"How to ride downhill, on gravel, or in the wet", id:"out_bike_downhill"}]
  },
  out_bike_downhill:{
    severity:'low', band:'Before the descent', title:"Riding downhill, on gravel, or in the wet: slow down before you have to",
    body:"On a mountain bike, the most common bad fall is forward over the handlebar. In a study of 534 filmed crashes (2025), 55% were like this, often after a jump. Many of the riders hurt a shoulder or an arm.",
    action:"Test both brakes at the top. Slow down before each curve, while the bike is upright. Ride only as fast as you can stop within the part of the road or trail that you can see.",
    stepsTitle:"What to know and do",
    steps:[
      {when:"Braking:", do:"use both brakes, and squeeze harder little by little. Move your weight back and low. If you grab the front brake suddenly, you can go over the bar."},
      {when:"You are too fast in a curve:", do:"steer with the curve, and don't grab the brakes."},
      {when:"A long descent:", do:"don't drag the brakes all the way down. Brake firmly for a short time, and then let them go. Stop to let them cool if they get weaker."},
      {when:"Gravel, sand, or wet leaves:", do:"slow down before it. On it, don't brake hard, don't turn sharply, and hold the bar loosely but don't let go."},
      {when:"Rain:", do:"brake earlier, and leave more space. Painted lines, metal covers, and rails are slippery."},
      {when:"A jump, a drop, or a steep part that you don't know:", do:"stop and look at it first. Getting off and walking is a good choice."},
      {when:"Tired, cold, or shaking hands:", do:"stop, warm up, and eat before the descent. Cold hands brake badly."},
      {when:"The brakes feel weak:", do:"stop now, and tap the button below."}
    ],
    prevention:"Wear a helmet. Check brakes, tires, and wheels before the ride. Far from help, ride slower than you would close to home.",
    strength:"Mixed. The crash study counted videos that people put online, so it can't show how often each fall really happens. Braking advice comes from a US state manual, an outdoor shop, and a cycling magazine, not from trials. Slowing before curves, stopping within what you can see, cold hands, looking first, and riding slower far from help are common advice or our own rules.",
    checked:"2027-01-01",
    source:{title:"Injury Mechanisms in Mountain Biking: A Systematic Video Analysis of 534 Cases", host:"European Journal of Sport Science (2025)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12177224/"},
    moreSources:[
      {title:"Pennsylvania Bicycle Driver's Manual", host:"Pennsylvania Department of Transportation (2018)", url:"https://www.bikemap.pitt.edu/sites/default/files/pub_380.pdf"},
      {title:"How to Descend Hills on Your Bike", host:"REI", url:"https://www.rei.com/learn/expert-advice/ride-downhill.html"},
      {title:"How to descend safely on a road bike", host:"BikeRadar (2016, changed 2019)", url:"https://www.bikeradar.com/advice/fitness-and-training/how-to-descend-safely-on-a-road-bike/"}
    ],
    go:[{label:"My brakes are weak or don't work", id:"out_bike_brakes"}]
  }
});

Object.assign(NODES, {
  bike_root:{
    text:"What is happening? Pick the first line that fits.",
    opts:[
      {label:"Someone else was hit by a vehicle, fell hard, or is still down", next:'out_road_help'},
      {label:"I crashed or was hit, just now or earlier today. Or someone else fell, and is standing up again", next:'bike_fall'},
      {label:"My brakes are weak, or don't work", next:'out_bike_brakes'},
      {label:"A flat tire, a broken chain, or another broken part", next:'out_bike_broken'},
      {label:"I crashed days or weeks ago, and now I feel worse or have new pain", next:'late_root'},
      {label:"Nothing happened. How do I ride safely on a road?", next:'out_bike_safe'},
      {label:"Nothing happened. How do I ride safely downhill, on gravel, or in the wet?", next:'out_bike_downhill'}
    ]
  },
  bike_fall:{
    text:"Pick the first line that fits, for you or for the person who fell. Pick it even if you feel OK.",
    opts:[
      {label:"Bleeding a lot", next:'out_bleeding'},
      {label:"A car, a truck, or another vehicle hit me, or I hit it or its door", next:'out_road_me'},
      {label:"I fell fast or hard, I can't get up, or it is hard to breathe. Or my neck, back, chest, or belly hurts", next:'out_road_me'},
      {label:"My head was hit, the helmet is damaged, or I don't remember the fall", next:'h_root'},
      {label:"I can't use an arm or a leg, or I can't put weight on it", next:'out_cant_use'},
      {label:"Something else hurts", next:'loc_root_after_fall'},
      {label:"None of those. It was a slow fall, and I can walk. Can I ride on?", next:'out_bike_ride_on'}
    ]
  }
});

addBefore('wild_root', 'out_moose', "Cows or a bull come toward me, follow me, or stand around me", 'out_cattle');
addBefore('wild_root', 'out_moose', "Cows or a bull are on my way, and they are calm", 'out_cattle_pass');
addBefore('road_root', 'late_root', "I was on a bike, and it was a fall with no vehicle", 'bike_fall');
addBefore('broken_root', 'out_gear_fix', "My bike's brakes", 'out_bike_brakes');
addBefore('broken_root', 'out_gear_fix', "My bike: a flat tire, the chain, a wheel, or another part", 'out_bike_broken');
NODES.road_root.opts.push({label:"Nothing happened. How do I ride a bike safely?", next:'out_bike_safe'});

// Cattle on the page for someone who was hurt. The moose page says to run, and that is wrong for cattle.
{
  const a = OUTCOMES.out_animal_attack;
  a.symptoms = a.symptoms.replace("moose, bison, elk, or a big dog", "moose, bison, elk, cow, bull, or a big dog");
  const line = a.steps.find(s => s.when === "It is attacking you now:");
  line.do = line.do.replace("A moose, bison, or elk: curl up and protect your head.", "A moose, bison, or elk: curl up and protect your head. A cow or a bull: let go of your dog, and get behind a fence, a tree, or a car. If you are down, curl up and protect your head.");
  a.steps.splice(a.steps.findIndex(s => s.when === "A moose, bison, or elk is still there:") + 1, 0,
    {when:"Cows or a bull are still there:", do:"don't run into the herd. Make a lot of noise from behind a fence, or with a car horn, to drive them off. Go to the person when they have left."});
  a.steps.splice(a.steps.findIndex(s => s.when === "Hurt in the belly, chest, or back:"), 0,
    {when:"Not responding, but breathing:", do:"watch every breath. If they throw up, breathe noisily, or you must leave them, roll them onto their side, with the head, neck, and back in one line."},
    {when:"It is hard to breathe:", do:"tell 911 now. Stay in the position that makes breathing easiest."});
  OUTCOMES.out_road_me.steps.unshift({when:"It is hard to breathe:", do:"tell 911 now. Stay in the position that makes breathing easiest."});
  // The page had no line for someone who isn't breathing.
  a.steps.splice(1, 0, {when:"The animal has left, and the person isn't responding and isn't breathing normally (gasping doesn't count):", do:"call 911 and start CPR. Push hard and fast in the center of the chest."});
  a.go = [...(a.go || []), {label:"Cows or a bull come at me now", id:"out_cattle"}];
  const m = OUTCOMES.out_moose;
  m.go = [{label:"It is a cow or a bull: don't run", id:"out_cattle"}, ...(m.go || [])];
  // A rider who reads the dog page needs to know what to do with the bike.
  const d = OUTCOMES.out_dog;
  d.steps.unshift({when:"You are on a bike:", do:"slow down and stop, without swerving into traffic. Get off, and keep the bike between you and the dog. Say \"No!\" or \"Go home!\" in a firm voice. Then walk away slowly."});
  d.moreSources.push({title:"Dealing With Dogs", host:"Bicycle Alliance of Minnesota", url:"https://www.bikemn.org/mn-bicycling-handbook/dealing-with-dogs/"}, {title:"Wildlife Encounters While Biking", host:"REI", url:"https://www.rei.com/learn/expert-advice/wildlife.html"});
  d.strength += " For riders, an outdoor shop says to stop, use the bike as a barrier, and speak firmly. A state cycling group lists the same among other options, such as dog spray or a whistle. On foot, the city offices say to stay quiet.";
  // Not remembering the hit is a danger sign, and the list didn't have it.
  NODES.h_root.list.splice(1, 0, "Can't remember the hit or the fall");
  const h = OUTCOMES.out_head_danger;
  h.symptoms = h.symptoms.replace("Passed out, even for a moment.", "Passed out, even for a moment. Can't remember the hit or the fall.");
  h.strength += " Not remembering the hit comes from the UK's NICE guideline, which sends such people to an emergency department. Calling 911 for this sign alone is our own careful rule.";
  h.moreSources.push({title:"Head injury: assessment and early management (NG232)", host:"NICE, UK (2023)", url:"https://www.nice.org.uk/guidance/ng232/chapter/recommendations"});
}
(OUTCOMES.out_road_safe.go = OUTCOMES.out_road_safe.go || []).push({label:"I ride a bike", id:"out_bike_safe"});
(OUTCOMES.out_sb_bike.go = OUTCOMES.out_sb_bike.go || []).push({label:"How to ride downhill, on gravel, or in the wet", id:"out_bike_downhill"}, {label:"My brakes are weak, or don't work", id:"out_bike_brakes"}, {label:"I crashed", id:"bike_root"});

DECISION_TREES.forEach(t => {
  if (t.root === 'wild_root') t.title = "A bear, moose, mountain lion, cow, or loose dog";
  if (t.root === 'road_root') t.title = "Hit by a vehicle, or running on a road";
});
['physical', 'gear'].forEach(category => DECISION_TREES.splice(DECISION_TREES.findIndex(t => t.id === category + '-road') + 1, 0,
  { id:category + '-bike', category, title:"On a bike: a crash, weak brakes, or riding safely", blurb:"What to do after a fall, when the brakes fail, and how to stay away from the most common crashes.", root:'bike_root' }
));
const BATCH8_PAGES = ['out_cattle','out_cattle_pass','out_bike_brakes','out_bike_broken','out_bike_ride_on','out_bike_safe','out_bike_downhill'];
DIRECT_INDEX.push(...BATCH8_PAGES);
GEAR_DIRECT.push(...BATCH8_PAGES);
[...BATCH8_PAGES, 'bike_root', 'bike_fall', 'physical-bike', 'gear-bike'].forEach(id => GEAR_IDS.add(id));

// Some races have their own emergency number, mostly on the bib. One of these two lines shows under "Do this now"
// on every page where someone in a race may need to call for help, so that the advice is the same everywhere.
// Collapse, no normal breathing, or someone in the water: 911 stays first. Everything else: the race number comes first, because it reaches the
// medics on the course, and 911 is the second call (Jeff Cady's decision, January 1, 2027). Outside a race, the page's own advice holds: call 911.
const RACE_LINES = {
  collapse: "call 911 first here too. If a second person can call, have them call the emergency number on the bib as well. The race team knows the course, and can often reach you faster.",
  other: "if someone isn't awake, or isn't breathing normally, call 911 first, and have a second person call the race. For any other emergency, call the emergency number on your bib first. It reaches the medical team on the course. No number, or no answer right away? Call 911. If someone is with you, have them call 911 while you call the race."
};
['out_emergency','out_heat_stroke','out_breath_emergency','out_lightning_strike','out_water_someone','out_drowned'
].forEach(id => { OUTCOMES[id].raceLine = 'collapse'; });
['out_heat_exhaustion','out_hyponatremia','out_bleeding','out_chest_cardiac','out_lung_clot','out_faint_effort','out_uncertain',
 'out_anaphylaxis','out_stroke','out_headache_danger','out_eye_danger','out_head_danger','out_alt_down','out_hypothermia','out_cold','out_snake_bite',
 'out_back_fall','out_aorta','out_belly_bad','out_preg_danger','out_cant_use','out_hip_bone','out_thigh_bone','out_animal_attack','out_road_help','out_road_me',
 'out_get_help','out_exit_plan','out_lost','out_light_dead','out_no_water','out_swim_breath'
].forEach(id => { OUTCOMES[id].raceLine = 'other'; });
// So that nobody reads "first" as before the pen.
OUTCOMES.out_anaphylaxis.raceNote = "use the epinephrine pen before you call anyone. Then, ";
// The pages that people open first also show where the advice comes from. Races don't all say the same.
['out_emergency','out_get_help','out_exit_plan'].forEach(id => {
  const o = OUTCOMES[id];
  o.moreSources = [...(o.moreSources || []),
    {title:"FAQ: What do I do in a medical emergency on course?", host:"Aravaipa Running", url:"https://www.aravaiparunning.com/faq/"},
    {title:"An Insider's Guide to the Medical Operation at the TCS New York City Marathon", host:"New York Road Runners (2025)", url:"https://webassets.nyrr.org/nyrrwebsiteassets/AnInsidersGuidetotheMedicalOperationattheTCSNewYorkCityMarathon.pdf"},
    {title:"Emergency Plan", host:"Lumberjack 100", url:"https://www.lumberjack100.com/emergency-plan"}
  ];
  o.strength = (o.strength ? o.strength + ' ' : '') + "The race number comes from the races themselves, and they don't all agree. Aravaipa Running and the New York City Marathon say to call the race and not 911, because it is faster. Lumberjack 100 says 911 first. Calling 911 when nobody answers, having a second person call, and calling 911 first when someone isn't awake or breathing normally are our own careful rules. We found no study on it (Dec 30, 2026).";
});
