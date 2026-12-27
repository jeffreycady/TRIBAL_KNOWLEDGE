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
    prevention:"Carry a warm layer, a light, a whistle, and a charged phone. Where there is no signal, a satellite device is the most reliable way to call.",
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
    action:"Stopping now: go to the nearest aid station or road, and tell race staff that you are out, so that nobody searches for you. Hurt, ill, cold, or can't go on: call 911. For next time: before race day, mark the aid stations and the nearest road or exit on your route. Tell your crew or a friend your exit plan and check-in times. If you want to stop, head to the nearest aid station rather than pushing further along the course.",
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
    severity:'high', band:'Call 911 now', title:"Hit or fell hard days or weeks ago, and now it gets worse: call 911",
    symptoms:"Belly pain, pain in the left shoulder, feeling faint, pale and sweaty, a fast heartbeat, a headache that gets worse, confusion, trouble breathing, a weak or numb arm or leg, or trouble holding pee or poop. It starts days or weeks after a crash, a kick, or a hard fall.",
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
