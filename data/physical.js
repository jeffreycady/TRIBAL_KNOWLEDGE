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
    body:"Confusion, slurred speech, strange behavior, or passing out during or after hard exercise can mean heat stroke, very low blood sodium, a heart problem, or another emergency. You can't tell which one just by looking, and you don't have to. Get help first.",
    action:"Call 911 or your local emergency number now. At a race, also send someone to the nearest aid station. Don't leave the person alone. Then read the lines below.",
    stepsTitle:"Find the line that matches",
    stepsTitle:"Read every line. Do the ones that match",
    steps:[
      {when:"Face in water, or something dangerous right there:", do:"get them just far enough away to be safe."},
      {when:"Not responding, and not breathing normally (gasping is not normal breathing):", do:"start CPR. Push hard and fast in the center of the chest. Send someone for an AED, the machine that can restart a heart, and use it as soon as it arrives."},
      {when:"Bleeding a lot:", do:"press hard on it with a clean cloth, and don't let go. If an arm or leg still bleeds heavily, use a tourniquet if there is one, 2 to 3 inches from the wound, on the side toward the body, not on a joint. Don't loosen it."},
      {when:"Fell hard, or hit the head:", do:"keep them still, in the position you found them. Don't carry them or help them walk. If they throw up or can't breathe freely, roll them onto their side, with the head, neck, and back kept in one line."},
      {when:"Not responding, but breathing normally, with no fall:", do:"roll them onto their side so they don't choke. Keep watching their breathing."},
      {when:"Hives, a swollen face or throat, or it started after a sting or a food:", do:"use their epinephrine pen now, if they have one."},
      {when:"Hit by lightning:", do:"they are safe to touch. Start with breathing and CPR."},
      {when:"One side of the face droops, one arm or leg is weak, or the words come out wrong:", do:"tell 911 \"possible stroke\", and the time it started."},
      {when:"Diabetes, or takes insulin:", do:"if they are awake and can swallow, give sugar now: juice, regular soda, a gel, or candy."},
      {when:"Cold from the weather (out in cold rain, snow, wind, or cold water, and the chest or belly feels cold):", do:"don't cool them, even if they were working hard. Keep them flat, wrap them up, and use the page called \"Dangerously cold\"."},
      {when:"High in the mountains now (above about 8,000 feet, or 2,500 m):", do:"the brain may be swelling. Start going down now, and use the page called \"Altitude illness: go down now\". On a warm day, or if the chest or belly feels hot, cool them too. If they are cold from the weather, wrap them up, keep them flat, and go down only if they can be carried."},
      {when:"Hot day or hard effort, and confused, acting strangely, or not responding:", do:"unless they are cold from the weather, treat it as heat stroke. Cool the whole body with cold water now, while you wait for help. Do this even on a cool day, and even if the skin feels cool and sweaty. Being wet from sweat, warm rain, or water poured on them doesn't mean that they are cold."},
      {when:"How to cool, with a tub or a tarp:", do:"cold water up to the neck. Hold up the edges of the tarp. Someone must hold the person's head above the water the whole time."},
      {when:"How to cool, without a tub, or if they don't respond:", do:"lay them on their side. Pour cold water over the whole body, or cover as much skin as you can with ice or cold wet cloths. Change the cloths often, and fan the skin. Keep going until they think clearly again or help takes over."},
      {when:"Drank a lot, looks puffy, or keeps throwing up:", do:"tell the medical team \"possible low blood sodium\"."},
      {when:"Went down early in a short, very hard effort, or carries sickle cell trait:", do:"tell the medical team \"possible sickling\"."},
      {when:"Food and drink:", do:"nothing by mouth for a person who is very sleepy or can't swallow. For a confused person, only sugar, and only if they have diabetes."},
      {when:"No phone signal:", do:"use the page called \"Hurt, ill, or can't go on\"."}
    ],
    strength:"Strong agreement among experts. It comes from national first aid guidelines (2024) and an expert group's advice for race medical teams (2021). Most studies on cooling are small.",
    checked:"2026-12-27",
    source:{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},
    moreSources:[
      {title:"Case report: two marathon runners with heat stroke on a cool day", host:"BMJ Case Reports (2016)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4746505/"},
      {title:"Prehospital management of exertional heat stroke at sports competitions", host:"International Olympic Committee expert group, British Journal of Sports Medicine (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8639927/"}
    ],
    learn:[
      {name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"},
      {name:"How to cool someone with heat stroke, with and without a tub", host:"Korey Stringer Institute", url:"https://koreystringer-institute.media.uconn.edu/wp-content/uploads/sites/3814/2024/08/ColdWaterImmersionGuide_ResourceUpdate_8.pdf"}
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
    learn:[{name:"How to cool someone with heat stroke, with and without a tub", host:"Korey Stringer Institute", url:"https://koreystringer-institute.media.uconn.edu/wp-content/uploads/sites/3814/2024/08/ColdWaterImmersionGuide_ResourceUpdate_8.pdf"}]
  },
  out_hyponatremia:{
    severity:'high', title:"Possible low blood sodium from drinking too much",
    symptoms:"You have been drinking a lot. You may not feel thirsty, but some people still do. You feel sick to your stomach, bloated, dizzy, or weak, or your head hurts. Your hands or feet are puffy, or your rings, watch, or shoes feel tight.",
    body:"You may have taken in more fluid than your body can get rid of. The extra fluid thins out the salt in your blood. The medical name is exercise-associated hyponatremia. Water can cause it. Sports drinks can cause it too, because they hold much less salt than your blood does. Drinking more makes it worse. In bad cases the brain swells, and people have died.",
    action:"Stop drinking. That means water, sports drinks, and every other fluid, except the small salty broth below. Stop moving and sit down. Tell the aid station or medical team: \"I may have low blood sodium from drinking too much.\" Call 911 now if there is confusion, vomiting, a very bad headache, trouble breathing, or a seizure, or if the person is hard to wake up.",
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
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}]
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
    learn:[{name:"Understanding your risk for blood clots with travel", host:"CDC (2024)", url:"https://www.cdc.gov/blood-clots/risk-factors/travel.html"}]
  },
  out_alt_down:{
    severity:'high', band:'Go down now, and call for help', title:"Altitude illness: go down now",
    symptoms:"In the lungs: out of breath while resting or much more easily than before, a cough, a gurgling chest, or pink, frothy spit. In the brain: confused, very sleepy, stumbling as if drunk, or trouble seeing. You may have only one of these.",
    body:"Thin air can make fluid collect in the lungs or make the brain swell. Both can kill, sometimes within a day. It can look like a chest infection, asthma, a migraine, or just being tired. It can start days after you arrive, and it can happen to people who had no trouble at altitude before.",
    action:"Go down now. Don't wait for morning, and don't go any higher. Call 911 or the local rescue number. Go down at least 3,300 feet (1,000 m), and keep going down if the signs aren't gone. If there is oxygen, use it.",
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
    moreSources:[{title:"Acute Altitude Illness: Updated Prevention and Treatment Guidelines from the Wilderness Medical Society", host:"American Family Physician (2020)", url:"https://www.aafp.org/afp/2020/0415/p505.html"}]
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
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}]
  },
  out_anaphylaxis:{
    severity:'high', band:'Get emergency help now', title:"Serious allergic reaction: use an epinephrine pen and call 911",
    symptoms:"Trouble breathing, a tight throat, a swollen face, lips, or tongue, belly cramps, throwing up, dizziness, or passing out. It comes with itching or hives, or it starts soon after a sting, a food, or a medicine. You may have no rash at all.",
    body:"The medical name is anaphylaxis. It can get worse within minutes. A sting, a food, or a medicine can set it off. Exercise can set it off too, sometimes only when you run within a few hours after eating a certain food, such as wheat or shellfish.",
    action:"Stop moving. If you have an epinephrine pen (such as an EpiPen), use it now. Then call 911, even if you start to feel better, because it can come back hours later.",
    steps:[
      "Lie on your back with your legs raised. If breathing is hard, sit up instead. If you are throwing up, lie on your side.",
      "Not sure if you should use the pen? Use it. An old pen is better than none.",
      "Could it be a snake or a scorpion? Tell 911, and read that page too.",
      "Look at the time when you use the pen, and tell the ambulance crew.",
      "If help is still on the way after 5 minutes, you aren't better, and you have a second pen, use it.",
      "If the person stops responding and isn't breathing normally, start CPR.",
      "Later: don't run again until an allergy doctor has seen you. After that, carry your pen on every run, and run with someone who knows how to use it."
    ],
    strength:"Strong. National first aid guidelines (2024) and the American Red Cross. That a rash can be missing comes from the World Allergy Organization's 2019 criteria, as reported in a 2021 review.",
    checked:"2026-12-27",
    source:{title:"Anaphylaxis Awareness and Response: What to Know and How to Help", host:"American Red Cross (2026)", url:"https://www.redcross.org/take-a-class/resources/articles/anaphylaxis-awareness-and-response"},
    moreSources:[{title:"Overview of Allergy and Anaphylaxis", host:"Emergency Medicine Clinics of North America (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8604419"},{title:"Anaphylaxis", host:"American College of Allergy, Asthma, and Immunology (2025)", url:"https://acaai.org/allergies/symptoms/anaphylaxis/"},{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},{title:"What Is Exercise-Induced Anaphylaxis?", host:"Cleveland Clinic (2022)", url:"https://health.clevelandclinic.org/exercise-induced-anaphylaxis"}]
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
    source:{title:"What Is Exercise-Induced Anaphylaxis?", host:"Cleveland Clinic (2022)", url:"https://health.clevelandclinic.org/exercise-induced-anaphylaxis"}
  },
  out_head_danger:{
    severity:'high', band:'Get emergency help now', title:"Hit to the head with a danger sign: call 911 and keep them still",
    symptoms:"Passed out, even for a moment. Very sleepy, or can't be woken up. Confused, or acting differently. Blood or clear fluid from the ear or nose. A headache that keeps getting worse. Throwing up more than once. Slurred speech, weakness, numbness, or a seizure. One pupil (the black part of the eye) bigger than the other. Neck pain.",
    body:"The brain may be bleeding or swelling, or the skull or neck may be broken. The person may say they are fine. Believe the signs, not what they say.",
    action:"Call 911 or your local emergency number now. Keep the person still, in the position you found them. Don't let them walk out, and don't carry them, unless the place itself is dangerous. Stay with them.",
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
    moreSources:[{title:"Head injury and concussion", host:"NHS (2025)", url:"https://www.nhs.uk/conditions/head-injury-and-concussion/"},{title:"Head, Neck, and Spinal Injury", host:"American Red Cross", url:"https://www.redcross.org/take-a-class/resources/learn-first-aid/head-neck-spinal-injury"}]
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
    moreSources:[{title:"Symptoms of Mild TBI and Concussion", host:"CDC (2025)", url:"https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/"}]
  },
  out_gut_bleed:{
    severity:'mid', band:'Get medical care today', title:"Blood in your poop during or after a run",
    symptoms:"Red or dark red blood in your poop, bloody diarrhea, or black, sticky poop.",
    body:"Hard running sends blood away from the gut, and that can hurt the gut lining. Painkillers such as ibuprofen make bleeding more likely. A tiny amount of hidden blood is common after long races. Blood that you can see is different. It needs a doctor, because it can also come from an illness that has nothing to do with running.",
    action:"Stop running. Get medical care today. Call 911 or go to an emergency department now if your poop is black and sticky, there is a lot of blood, it won't stop, you feel faint, or you have strong belly pain.",
    steps:[
      "Don't take ibuprofen, naproxen, or aspirin for pain. If a doctor prescribed one of them, call that doctor today.",
      "Take note of how much blood you saw, what color it was, and when it started.",
      "Don't run hard again until a doctor has found the cause."
    ],
    strength:"Good. One review of athletes (2023), built mostly on small studies, and NHS advice on when to get help.",
    checked:"2026-12-27",
    source:{title:"Gastrointestinal bleeding in athletes", host:"Annals of Gastroenterology (2023)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10152804/"},
    moreSources:[{title:"Bleeding from the bottom (rectal bleeding)", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/bleeding-from-the-bottom-rectal-bleeding/"}]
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
    moreSources:[{title:"Compartment Syndrome with Rhabdomyolysis in a Marathon Runner", host:"Clinical Practice and Cases in Emergency Medicine (2018)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6075483/"}]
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
    learn:[{name:"Understanding your risk for blood clots with travel", host:"CDC (2024)", url:"https://www.cdc.gov/blood-clots/risk-factors/travel.html"}]
  },
  out_faint_effort:{
    severity:'high', band:'Stop and get medical help now', title:"Passed out, or almost, while still moving. Get checked even if you feel fine now",
    symptoms:"You passed out, or came very close to it, during hard effort. Not after you stopped. You are awake now.",
    body:"Passing out after you stop is often harmless. Passing out while you are still moving is different. It can be the only warning of a heart problem. Sickle cell trait, which many people carry without knowing, can also make you slump to the ground, weak but still able to talk. That is an emergency too.",
    action:"Stop for the day. Get medical help now: the aid station, the race medical team, or 911. Don't run again until a doctor has checked your heart, even if you feel completely fine.",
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
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}]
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
    source:{title:"Fractures (broken bones): First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-fractures/basics/art-20056641"}
  },
  out_stroke:{
    severity:'high', band:'Call 911 now', title:"Face, arm, speech, or balance trouble: possible stroke",
    symptoms:"It starts suddenly. One side of the face droops. One arm or leg is weak or numb. Speech is slurred, or the person can't find or understand words. Sudden trouble seeing, sudden loss of balance, or a sudden, very bad headache.",
    body:"Blood may have stopped reaching a part of the brain, or a blood vessel in the brain may be bleeding. The best treatments only work in the first hours, so every minute counts. It can happen to fit people.",
    action:"Call 911 now, even if the signs are already gone. Look at the time, and remember when they started. Tell the ambulance crew that time.",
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
    moreSources:[{title:"Stroke: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-stroke/basics/ART-20056602"},{title:"What to do while you wait for an ambulance", host:"Stroke Foundation, Australia", url:"https://strokefoundation.org.au/About-Stroke/Learn/signs-of-stroke/What-to-do-while-you-wait-for-an-ambulance"},{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}]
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
    moreSources:[{title:"Lightning Safety", host:"Rocky Mountain National Park, National Park Service", url:"https://www.nps.gov/romo/planyourvisit/lightning-safety.htm"}]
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
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}]
  },
  out_snake_bite:{
    severity:'high', band:'Call 911 now', title:"Snake bite, or a sudden sharp pain with puncture marks",
    symptoms:"One or two small holes in the skin, with strong pain, swelling, or bruising. You may not see or hear the snake. Later: tingling in the face, hands, or feet, a metal or rubber taste, feeling sick, trouble seeing or breathing, or feeling faint. With a coral snake, signs can start hours later.",
    body:"Venom can spread before you feel ill. The treatment is antivenom, and only a hospital has it. The earlier you get it, the better.",
    action:"Move away from the snake. Call 911 now. Don't wait to see if it swells. Go to the hospital even if you have no pain or swelling, because it can start hours later. Sit or lie down, stay as calm and still as you can, and take off rings, your watch, and tight clothes near the bite.",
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
    moreSources:[{title:"Bites and stings", host:"National Capital Poison Center", url:"https://www.poison.org/poison-prevention-by-substances/bites-and-stings"}]
  },
  out_scorpion_spider:{
    severity:'mid', band:'Call Poison Control now', title:"Scorpion sting or spider bite",
    symptoms:"Scorpion: burning pain, often with little swelling, and tapping the spot hurts a lot. Spider: pain, redness, or a blister, sometimes with cramps, sweating, or feeling sick.",
    body:"Most of these hurt a lot and get better. A few are dangerous. The bark scorpion, which lives in the southwestern US, can kill, above all children. Black widow and brown recluse spiders can make you very ill or damage the skin.",
    action:"Call 911 now if a child was stung by a scorpion, or for trouble breathing or swallowing, stiff or jerking muscles, dizziness, confusion, slurred speech, drooling, or eyes that move around by themselves. Everyone else: call Poison Control now at 1-800-222-1222 (US). It's free, day and night.",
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
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"},{title:"Venomous Spiders at Work", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/outdoor-workers/about/venomous-spiders.html"},{title:"Insect bites and stings: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-insect-bites/basics/art-20056593"},{title:"Bites and stings", host:"National Capital Poison Center", url:"https://www.poison.org/poison-prevention-by-substances/bites-and-stings"}]
  },
  out_sting:{
    severity:'low', band:'Watch closely for an hour', title:"Bee, wasp, or hornet sting: sore and swollen only near the sting",
    symptoms:"Sharp, burning pain, a bump, and swelling around the sting. You breathe normally, and you don't feel faint or sick.",
    body:"This is usually not dangerous. The swelling can grow for a day or two. A serious allergic reaction can start within minutes, and usually starts within an hour, so that is the time to watch.",
    action:"Move away from the insects. Stop and stay with someone for an hour. Call 911, and use an epinephrine pen if you have one, if you get trouble breathing, a tight throat, a swollen face or tongue, hives in other places, dizziness, or throwing up. One of these is enough.",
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
    moreSources:[{title:"Insect bites and stings: First aid", host:"Mayo Clinic (2024)", url:"https://www.mayoclinic.org/first-aid/first-aid-insect-bites/basics/art-20056593"},{title:"Insects and Scorpions at Work", host:"CDC / NIOSH (2026)", url:"https://www.cdc.gov/niosh/outdoor-workers/about/insects-and-scorpions.html"}]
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
  out_hypothermia:{
    severity:'high', band:'Get emergency help now', title:"Dangerously cold: call for help, keep them flat, and wrap them up",
    symptoms:"Confused, very sleepy, stumbling, slurring words, or not able to walk. Shivering has slowed down or stopped, but the person is still cold.",
    body:"The body has become so cold that the brain and heart don't work normally. The medical name is hypothermia. When shivering stops in someone who is still cold, it's a bad sign. It doesn't mean they are warming up. Rough handling, or getting up to walk, can harm the heart.",
    action:"Call 911 or your local emergency number now, or send someone for help. Lay the person down flat, out of the wind. Move them gently. Don't let them stand or walk. Put clothing, packs, or a pad under them. Wrap the whole body, with the head and neck covered.",
    steps:[
      "Hot day, no cold water, rain, snow, or wind, and the chest and belly feel hot? Then it isn't cold. Call 911, don't wrap them, and cool the whole body.",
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
      "Confused, but awake and able to swallow: call 911, and give the sugar while you wait. Very sleepy, having a seizure, or not able to swallow: put nothing in the mouth, and call 911."
    ],
    strength:"Strong for people with diabetes. For runners without diabetes it is borrowed from that advice. We found no studies of them (Dec 27, 2026).",
    checked:"2026-12-27",
    source:{title:"Treatment of Low Blood Sugar (Hypoglycemia)", host:"CDC (2024)", url:"https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"},
    moreSources:[{title:"2024 American Heart Association and American Red Cross Guidelines for First Aid", host:"American Heart Association", url:"https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines"}]
  },
  out_uncertain:{
    severity:'mid', title:"Not a clear match. Treat this carefully.",
    body:"You feel unwell, and the answers don't point to one cause. Harmless and serious problems can feel the same in the first few minutes. A person should look at you, not only an app.",
    action:"Stop. Don't push through it. If you are high in the mountains, don't go higher, and go down if you feel worse. Go to an aid station or medical tent if there is one, or have someone stay with you. Check again in 15 minutes. If you aren't clearly better, get medical care today. Call 911 for confusion, passing out, chest pressure, trouble breathing, or throwing up again and again.",
    steps:[
      "It started after a sting, a food, or a medicine? It can be an allergic reaction, even with no itching. Use the page called \"Serious allergic reaction\"."
    ],
    strength:"Practical advice, based on heart doctors' guidance for race medical tents. The 15 minutes is our own limit.",
    checked:"2026-12-27",
    source:{title:"What to Watch for in the Medical Tents: Non-Cardiac Emergencies and Challenges Faced in Race Medicine", host:"American College of Cardiology (2021)", url:"https://www.acc.org/latest-in-cardiology/articles/2021/10/05/16/42/what-to-watch-for-in-the-medical-tents"}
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
    severity:'low', title:'Blisters',
    symptoms:"A painful, fluid-filled pocket under the skin — often preceded by a 'hot spot' (localized burning/rubbing sensation) before it fully forms.",
    body:"Repeated friction between skin and sock, shoe, pack strap, or clothing, worsened by moisture (sweat, wet trail crossings) and poor-fitting gear.",
    action:"Address hot spots the moment you notice them — don't wait for a full blister. Cover with tape (kinesiology tape or a purpose-made blister patch) before it worsens. If a blister has already formed and is painful, draining it with a sterilized needle and covering it is reasonable; leave the roof of skin in place rather than removing it, to reduce infection risk.",
    prevention:"Properly fitted shoes, socks, and gear (moisture-wicking, not cotton), anti-chafe balm on known hot-spot areas before you start, and addressing hot spots immediately rather than pushing through them.",
    source:{title:"13 Ultramarathon Race Day Ailments & Injuries", host:"Relentless Forward Commotion", url:"https://relentlessforwardcommotion.com/ultramarathon-race-day-ailments-injuries/"}
  },
  chafing:{
    severity:'low', title:'Chafing',
    symptoms:"Raw, burning, reddened skin, typically where skin rubs skin or fabric (inner thighs, underarms, sports bra line, waistband, nipples).",
    body:"Repetitive friction combined with sweat and salt residue, worsened over long durations and in hot/humid conditions.",
    action:"Clean and dry the area, apply a barrier balm or diaper-rash-style cream to reduce ongoing friction, and change out of damp clothing where possible. Cover raw areas to prevent further rubbing.",
    prevention:"Anti-chafe balm applied before starting at known friction points, well-fitted moisture-wicking clothing without rough seams, and lubricant reapplied on long efforts rather than applied once.",
    source:{title:"13 Ultramarathon Race Day Ailments & Injuries", host:"Relentless Forward Commotion", url:"https://relentlessforwardcommotion.com/ultramarathon-race-day-ailments-injuries/"}
  },
  'black-toenails':{
    severity:'low', title:'Black or Lost Toenails',
    symptoms:"Discoloration (dark red, purple, or black) under a toenail, sometimes with pain or pressure; occasionally the nail loosens and falls off entirely over following weeks.",
    body:"Repeated toe-to-shoe impact, especially on descents, causing bleeding under the nail (subungual hematoma). Undersized shoes or long toenails make it more likely.",
    action:"If painful from pressure buildup, this can be relieved by a medical professional draining the blood under the nail. Otherwise, leave it alone and let it grow out — it's not dangerous even if the nail eventually falls off.",
    prevention:"Shoes with real room in the toe box (a thumb's width beyond your longest toe), toenails trimmed short before long efforts, and downhill running form that reduces braking impact.",
    source:{title:"Most Common Running Injuries", host:"Marathon Handbook", url:"https://marathonhandbook.com/most-common-running-injuries/"}
  },
  'bruised-ball-of-foot':{
    severity:'low', title:'Bruised Ball of Foot (Stone Bruise)',
    symptoms:"Deep, bruise-like pain in the ball of the foot (sometimes the heel pad instead) — like there's a pebble stuck under your foot with every step. Can show up right after stepping on something hard, or build up gradually from repeated impact.",
    body:"Commonly called a 'stone bruise' — a deep contusion to the fat pad or bone at the ball of the foot, usually from impact with a rock, root, or hard ground, or from repeated pounding on hard surfaces over a long effort.",
    action:"Rest, ice, compression, and elevation. Avoid walking barefoot or in thin-soled shoes while it heals — cushioning matters here. It typically takes one to three weeks to resolve. If it's a specific pinpoint spot on the bone that keeps getting worse rather than better, treat it as a possible stress fracture instead.",
    prevention:"Well-cushioned shoes matched to the terrain, and picking your line on rocky or technical trail to avoid hard, direct impacts where you can.",
    source:{title:"What is Stone Bruise or Metatarsalgia and How to Treat it", host:"American Academy of Podiatric Sports Medicine", url:"http://www.aapsm.org/stone-bruise.html"}
  },
  'it-band':{
    severity:'low', title:"IT Band Syndrome",
    symptoms:"Sharp or aching pain on the outside of the knee, usually worsening with continued running, especially downhill.",
    body:"Irritation of the iliotibial band where it crosses the outside of the knee — strongly linked to weak hip/glute muscles rather than the band itself being 'tight.'",
    action:"Reduce mileage and downhill running in the short term. The evidence-backed fix is a glute-strengthening program (particularly hip abductors), not just stretching or foam rolling the IT band itself.",
    prevention:"An ongoing glute and hip-strength routine, and avoiding sudden jumps in downhill volume.",
    source:{title:"The Emerging Science of Road and Trail Running Injuries", host:"Outside / Trail Runner", url:"https://run.outsideonline.com/training/trail-running-injuries-science/"}
  },
  'plantar-fasciitis':{
    severity:'low', title:'Plantar Fasciitis',
    symptoms:"Pain at the bottom of the heel, classically worst with the first steps after rest (getting out of bed, standing after sitting), sometimes easing once warmed up.",
    body:"Repetitive microtrauma to the plantar fascia (the tissue connecting heel to toes) from rapid increases in mileage, elevation gain, or intensity, or from poorly fitting shoes.",
    action:"Because it can fade once warmed up, it's easy to run through — which prolongs it. Reduce load in the acute phase (first 2–6 weeks), and add calf and intrinsic foot strengthening. Persistent cases benefit from a physical therapist.",
    prevention:"Progress mileage and elevation gain gradually rather than in large jumps, and maintain calf/foot strength year-round.",
    source:{title:"Common Trail Running Injuries and How to Avoid Them", host:"CTS / Jason Koop", url:"https://trainright.com/trail-running-injuries-and-how-to-avoid-them/"}
  },
  'shin-splints':{
    severity:'low', title:'Shin Splints',
    symptoms:"Aching or sharp pain along the shin bone, usually during or after running, in a broad area rather than one pinpoint spot.",
    body:"Overuse of the muscles and tissue around the shin bone, most often from a rapid increase in volume, intensity, or running on hard/unfamiliar surfaces.",
    action:"Reduce mileage and impact in the short term, ice for symptom relief, and address underlying causes (footwear, surface, training load) rather than just resting and returning to the same jump in volume.",
    prevention:"Progress training load gradually, and avoid sudden surface changes (e.g., a big jump in road mileage if you're used to trail, or vice versa).",
    source:{title:"Most Common Running Injuries", host:"Marathon Handbook", url:"https://marathonhandbook.com/most-common-running-injuries/"}
  },
  achilles:{
    severity:'low', title:'Achilles Tendinitis',
    symptoms:"Pain, stiffness, or tenderness in the Achilles tendon (back of the ankle/lower calf), often worse in the morning or after sitting, and with uphill running.",
    body:"Overuse of the tendon from increased volume, hill work, or a sudden change in footwear (especially shoe drop). If this came from a sudden twist or roll rather than a gradual ache, it may be a sprain instead — rest, ice, and get it checked if you can't bear weight on it.",
    action:"Reduce hill volume and intensity while symptomatic. Eccentric calf-strengthening exercises (heel drops) are the evidence-backed rehab approach, progressing from double-leg to single-leg as tolerated.",
    prevention:"Build hill volume gradually, and maintain a consistent calf-strengthening routine rather than only reacting once pain starts.",
    source:{title:"Common Trail Running Injuries and How to Avoid Them", host:"CTS / Jason Koop", url:"https://trainright.com/trail-running-injuries-and-how-to-avoid-them/"}
  },
  'runners-knee':{
    severity:'low', title:"Runner's Knee (Patellofemoral Pain)",
    symptoms:"Dull, aching pain around or behind the kneecap, often worse going downhill, downstairs, or after sitting for a while with knees bent.",
    body:"Irritation where the kneecap tracks against the thigh bone, commonly linked to weak quads/hips or a sudden increase in training load.",
    action:"Reduce downhill and high-impact volume temporarily. Quad and hip strengthening is the primary evidence-backed fix, not just rest alone.",
    prevention:"Progressive strength training for quads and hips, and gradual increases in downhill-heavy training rather than sudden jumps.",
    source:{title:"6 Common Running Injuries (and What to Do About Them)", host:"UW Medicine", url:"https://rightasrain.uwmedicine.org/body/exercise/6-common-running-injuries"}
  },
  'stress-fracture':{
    severity:'mid', title:'Possible Stress Fracture',
    symptoms:"Localized, pinpoint bone pain that worsens with continued activity and doesn't ease with warming up — unlike most soft-tissue overuse injuries. May be tender to direct touch on the bone.",
    body:"Repeated bone loading beyond what the bone can adapt to, often from rapid mileage increases. Inadequate fueling for training load (relative energy deficiency) is a significant, often-overlooked risk factor.",
    action:"This genuinely needs professional evaluation and imaging, not just home management — running through a real stress fracture risks a full fracture. Stop and get it assessed rather than testing it with more running.",
    prevention:"Progressive mileage increases, and making sure you're eating enough to support your training load — chronic underfueling is a documented driver of bone stress injuries.",
    source:{title:"The Emerging Science of Road and Trail Running Injuries", host:"Outside / Trail Runner", url:"https://run.outsideonline.com/training/trail-running-injuries-science/"}
  },
  'side-stitch':{
    severity:'low', title:'Side Stitch',
    symptoms:"Sharp, cramping pain under the ribcage, usually on one side, brought on by running.",
    body:"Not fully settled in the research, but commonly linked to diaphragm irritation, running soon after eating, or shallow breathing patterns.",
    action:"Slow down, take deeper breaths, and try pressing into the area or bending forward slightly. It usually resolves within a few minutes without stopping entirely.",
    prevention:"Avoid large meals close to start time, and practice deeper diaphragmatic breathing during easy efforts.",
    source:{title:"Trail and Ultra Running Injuries and How to Heal Up!", host:"Run Infinite", url:"https://runinfinite.com/common-trail-and-ultra-running-injuries/"}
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
    severity:'low', title:'Likely Normal Muscle Soreness',
    symptoms:"General soreness and tightness in a muscle you worked hard, usually worst 24–48 hours after, without significant swelling, weakness, or dark urine.",
    body:"Delayed Onset Muscle Soreness (DOMS) is the normal, expected result of muscle fibers adapting to a hard effort. Uncomfortable, but not dangerous — the muscles are rebuilding stronger.",
    action:"Light movement, hydration, and time. It typically peaks around 24–48 hours and fades within a few days. If it's getting worse rather than better, is drastically more severe than past soreness, or you notice dark urine or real swelling, that's no longer just DOMS — treat it as possible rhabdomyolysis instead.",
    source:{title:"Signs and Symptoms of Rhabdomyolysis", host:"CDC", url:"https://www.cdc.gov/niosh/rhabdo/signs-symptoms/index.html"}
  },
  hot_spot_warning:{
    severity:'mid', title:'Possible Early Warning Sign',
    symptoms:"A hot, burning, or aching feeling under the skin — not a surface rub, and no fluid bubble — often before any sharp or specific pain has developed.",
    body:"A hot or burning feeling can be the first sign of a developing overuse injury — a muscle strain, tendon irritation, or early bone stress — before it becomes clearly painful. Catching it at this stage, before it turns into a defined injury, is worth taking seriously rather than pushing through.",
    action:"Ease off that area now rather than continuing to load it. Rest, ice if it helps, and watch it closely over the next day. If it develops into sharp, specific, or worsening pain, come back through and describe what it's turned into.",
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
    moreSources:[{title:"Stomach ache", host:"NHS (2026)", url:"https://www.nhs.uk/symptoms/stomach-ache/"},{title:"Slipped disc", host:"NHS (2024)", url:"https://www.nhs.uk/conditions/slipped-disc/"}]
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
    learn:[{name:"Hands-only CPR, shown in 90 seconds", host:"American Heart Association video", url:"https://www.youtube.com/watch?v=hblmFtbyYKQ"}]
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
      {label:"More than one place / all over", next:'q_generic'}
    ]
  },
  // A heart problem can be felt only in the arm, back, neck, jaw, or stomach, so ask before treating it as a muscle.
  q_upper:{
    text:"Do you also have any of these right now: pressure or tightness in your chest, more trouble breathing than your effort explains, a cold sweat, or feeling like you might pass out?",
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
      {label:"It started with a sudden sharp pain, and I see one or two small holes, a sting, or a bite", next:'bite_root'},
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
      {label:"No, my head hurts or I feel dizzy or sick", next:'q1'},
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
    text:"Are you shaky, and does this feel connected to not having fueled in a while?",
    opts:[
      {label:"Yes, and I'm behind on fueling", next:'out_hypoglycemia'},
      {label:"No clear connection to fueling", next:'out_uncertain'}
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
      {label:"There is blood in my poop, or my poop is black", next:'out_gut_bleed'}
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
  { id:'toilet', title:"Pee or poop looks wrong", blurb:"Dark pee, no pee, or blood. These matter even if you feel fine.", root:'t_root' },
  { id:'cramping', title:"Muscle cramping", blurb:"Usually simple, but worth a quick check to make sure it isn't part of something bigger.", root:'c1' }
];

// Same shared OUTCOMES data, reachable directly by name for anyone who
// already knows what it's called and just wants to jump straight there.
const DIRECT_INDEX = [
  'out_emergency','out_chest_cardiac','out_hypothermia','out_hyponatremia','out_heat_exhaustion',
  'out_anaphylaxis','out_head_danger','out_concussion','out_faint_effort','out_effort_warning','out_lung_clot','out_leg_clot',
  'out_alt_down','out_alt_mild','out_stroke','out_lightning','out_lightning_strike','out_snake_bite','out_scorpion_spider','out_sting','out_animal_bite','out_asthma','out_gut_bleed','out_hip_bone','out_compartment','out_ankle_sprain',
  'blisters','chafing','black-toenails','bruised-ball-of-foot','it-band','plantar-fasciitis',
  'shin-splints','achilles','runners-knee','stress-fracture','side-stitch',
  'rhabdomyolysis','doms','hot_spot_warning'
];


// Only this file's trees exist at this point, because it loads first. Every other file names its category itself.
DECISION_TREES.forEach(t => { t.category = 'physical'; });

// Ids defined in this file (used by contribute.html to link each item to its home file).
// Worked out here because this file loads first. The other files list their ids by hand: add a new id there too, or
// the contribute page shows it under Physical & Medical and links to the wrong file.
const PHYSICAL_IDS = new Set([...Object.keys(OUTCOMES), ...Object.keys(NODES)]);
