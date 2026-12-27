/* Mental & Psychological content.
   Every outcome cites a source. Keep ids stable when editing.
   To suggest a change, open contribute.html. */

Object.assign(OUTCOMES, {
  out_hallucinations:{
    sports:["ultra", "trail-run", "sky", "skimo", "mountaineering"],
    severity:'mid', band:"Common in long races", title:"Seeing things that aren't there after nights without sleep",
    body:"Your brain needs sleep. In a study of 1,154 finishers of 2 mountain races on Réunion Island (69 and 103 miles), 34 percent saw things that weren't there. After 3 nights it was 42 percent. About 1 in 7 fell because they were so tired.",
    action:"Stop at the next safe place, and lie down for 20 to 30 minutes. Set an alarm, and tell someone. Eat, and drink if you are thirsty. Don't go on alone on steep or rocky ground while you see things.",
    unordered:true,
    steps:[
      "Do you know your name, where you are, and what day it is? Do you know that the things aren't real? If not, this is an emergency.",
      "Cold or wet: keep warm while you rest.",
      "Tell your crew, your pacer, or the aid station what you see.",
      "Don't drive home. Sleep first, or let someone else drive."
    ],
    go:[
      {label:"Confused, or can't tell what is real", id:"out_emergency"},
      {label:"Cold, shivering, or clumsy", id:"out_cold"},
      {label:"High in the mountains", id:"out_alt_down"}
    ],
    prevention:"Sleep more in the nights before the race. Plan short naps in races with more than one night.",
    strength:"Good for how common it is. Most runners in the study took naps, usually under 30 minutes, but it didn't test if naps stop this. Only finishers who answered were counted.",
    checked:"2026-12-27",
    source:{title:"Sleep and Ultramarathon: Exploring Patterns, Strategies, and Repercussions of 1,154 Mountain Ultramarathons Finishers", host:"Sports Medicine - Open (2024)", url:"https://doi.org/10.1186/s40798-024-00704-w"}
  },
  out_crisis:{
    severity:'high', band:"Get support now", title:"Please reach out to someone now",
    body:"Thinking about hurting yourself, or not wanting to be alive, is a reason to get support right away. You don't have to be in danger, and no problem is too small. You can also reach out because you worry about someone else.",
    action:"Call or text 988 (US). It is free, day and night. If you or someone else is in danger right now, call 911. Outside the US, use your local emergency number.",
    unordered:true,
    steps:[
      "Tell someone near you what is going on, and ask them to stay with you.",
      "You can also chat at 988lifeline.org.",
      "On a trail or in a race: go to a person, an aid station, or a road. Don't stay alone."
    ],
    strength:"Strong. SAMHSA and the 988 Lifeline. The line about a trail or a race is our own advice.",
    checked:"2026-12-27",
    source:{title:"988 Frequently Asked Questions", host:"SAMHSA", url:"https://www.samhsa.gov/mental-health/988/faqs"},
    moreSources:[
      {title:"Get Help", host:"988 Suicide & Crisis Lifeline", url:"https://988lifeline.org/get-help/"}
    ]
  },
  out_pre_reappraise:{
    prerace:true,
    severity:'low', title:"Nerves that can work for you",
    body:"A fast heart and butterflies are your body getting ready. Seeing nerves as helpful can make you do a little better: a 2024 review of trials found a small gain, mostly in tests and speeches, not in running.",
    action:"Say it to yourself: \"My body is getting ready.\" Pick one thing that you control in the first hour, such as eating on time. Then do the warm-up that you always do.",
    strength:"Weak to moderate. Worth a try, but not a guarantee.",
    checked:"2026-12-27",
    source:{title:"Effectiveness of stress arousal reappraisal and stress-is-enhancing mindset interventions on task performance outcomes: a meta-analysis of randomized controlled trials", host:"Scientific Reports (2024), summary read", url:"https://doi.org/10.1038/s41598-024-58408-w"},
    moreSources:[
      {title:"Interpretation of competitive anxiety symptoms and goal attainment expectancies (summary)", host:"Coach Science, San Diego State University", url:"https://coachsci.sdsu.edu/csa/vol93/jones.htm"}
    ]
  },
  out_pre_persistent:{
    prerace:true,
    severity:'mid', band:"Get professional support", title:"Race worry that gets into your daily life",
    body:"Worry that keeps you from sleeping, eating, training, or things you like is more than race nerves. It is common, also among top athletes, and it can be treated.",
    action:"Talk with your doctor, a therapist, or a sport psychologist. You don't need to wait until it gets worse.",
    unordered:true,
    steps:[
      "Write down what you notice: sleep, eating, a racing heart, or things that you avoid. Take it with you.",
      "Thoughts of hurting yourself: call or text 988 (US) now."
    ],
    strength:"Good. The NHS and an international expert group.",
    checked:"2026-12-27",
    source:{title:"Get help with anxiety, fear or panic", host:"NHS", url:"https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/"},
    moreSources:[
      {title:"Mental health in elite athletes: International Olympic Committee consensus statement", host:"British Journal of Sports Medicine (2019), summary read", url:"https://doi.org/10.1136/bjsports-2019-100715"},
      {title:"988 Frequently Asked Questions", host:"SAMHSA", url:"https://www.samhsa.gov/mental-health/988/faqs"}
    ]
  },
  out_mental_uncertain:{
    severity:'mid', band:"Talk to someone", title:"Not a clear match",
    body:"You don't have to know what it is to ask for help. People reach out because of stress, worry, loneliness, or problems with other people.",
    action:"Talk with someone you trust today. Make an appointment with a doctor or a sport psychologist, and tell them what you notice. If you feel unsafe, or think about hurting yourself, call or text 988 (US) now.",
    strength:"Good. SAMHSA and the NHS.",
    checked:"2026-12-27",
    source:{title:"988 Frequently Asked Questions", host:"SAMHSA", url:"https://www.samhsa.gov/mental-health/988/faqs"},
    moreSources:[
      {title:"Get help with low mood, sadness or depression", host:"NHS", url:"https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/low-mood-sadness-depression/"}
    ]
  },
  out_mid_focus:{
    severity:'mid', title:"Shift your focus to something you can control",
    body:"Brick and colleagues (2016) describe how attention shapes effort and pacing in endurance events. Focusing on a self-regulation cue, like technique, cadence, or relaxing, can help pacing, often without making it feel harder. A heavy focus on bodily sensations can make effort feel harder. Distraction can lower perceived effort, but in a self-paced race it can lead to a slower pace than you'd choose.",
    steps:[
      "Pick one cue for the next 10 minutes: a cadence count, relaxed shoulders, or a breathing rhythm.",
      "Eat on schedule. Drink if you're thirsty.",
      "After 10 minutes, check how you feel.",
      "If it's getting worse rather than easier, use the physical tree."
    ],
    action:"Pick one cue for the next 10 minutes, such as a cadence count, relaxed shoulders, or a breathing rhythm. Eat on schedule, and drink if you're thirsty. Reassess after 10 minutes. If it's getting worse rather than easier, check the physical tree before you push on.",
    strength:"Moderate. It is an expert article, not a trial. The 10 minutes are our own advice.",
    checked:"2026-12-27",
    source:{title:"Thinking and Action: A Cognitive Perspective on Self-Regulation during Endurance Performance", host:"Frontiers in Physiology (2016)", url:"https://www.frontiersin.org/articles/10.3389/fphys.2016.00159/full"},
    go:[
      {label:"Thoughts of hurting myself, or of not wanting to be alive", id:"out_crisis"},
      {label:"My body feels wrong, not only tired", id:"out_uncertain"}
    ]
  },
  out_mid_check_basics:{
    severity:'mid', title:"The urge to quit may be a pacing, heat, or fueling problem",
    body:"A study of 23,996 runners in the Two Oceans ultramarathon (SAFER XXI, Sewry and colleagues, 2022) linked not finishing to racing slower than in training, heat on race day, older age, being a woman, and less training and racing experience. That shows who didn't finish, not why. Heat, food, and pace are the things that you can change now.",
    action:"Check your pace against your plan, your fueling and fluids over the last hour, and how hot you're getting. Adjust those first. If the symptoms are physical, use the physical tree instead of pushing on.",
    strength:"Weak for what to do. Checking food and fluids is our own advice, not from the study.",
    checked:"2026-12-27",
    source:{title:"Risk factors for not finishing an ultramarathon: 4-year study in 23,996 race starters (SAFER XXI)", host:"Journal of Sports Medicine and Physical Fitness (2022), University of Pretoria repository", url:"https://repository.up.ac.za/handle/2263/91710"}
  },
  out_dnf_pause:{
    severity:'mid', title:"Pause before you decide to quit",
    body:"Research on how to decide whether to quit mid-race is thin. The SAFER XXI study describes who doesn't finish, not what to do in the moment, so the advice here is a practical rule rather than a proven one.",
    action:"If it's safe to stop moving, take 5 to 10 minutes. Eat, drink, and check your body. Ask: is this a safety problem, or a discomfort problem? If you are confused, faint, or have chest pain, or you can't keep fluids down or hardly pee, stop and get help. If not, pick the next checkpoint and reach it before you decide again.",
    strength:"Weak. This is a practical rule, not a proven one.",
    checked:"2026-12-27",
    source:{title:"Risk factors for not finishing an ultramarathon: 4-year study in 23,996 race starters (SAFER XXI)", host:"Journal of Sports Medicine and Physical Fitness (2022), University of Pretoria repository", url:"https://repository.up.ac.za/handle/2263/91710"}
  },
  out_motivation_autonomy:{
    severity:'low', title:"Motivation dip: reconnect with why you train",
    body:"Self-determination theory holds that motivation tends to last when it feels self-chosen and when it supports three needs: feeling in control, feeling capable, and feeling connected to others. A slump can mean that one of those is missing, such as training that feels imposed or no one to share it with.",
    steps:[
      "Choose one session this week that you design yourself.",
      "Set a goal you can control.",
      "Train with someone, or tell someone your plan."
    ],
    action:"This week, choose one session you design yourself with a goal you control. Train with someone, or tell someone your plan. If the dip lasts more than about two weeks, or affects sleep or mood, use the next path on this page.",
    strength:"Good for the theory. The steps are our own way to use it.",
    checked:"2026-12-27",
    source:{title:"Self-determination theory", host:"Newcastle University Theory Library", url:"https://open.ncl.ac.uk/theories/20/self-determination-theory/"}
  },
  out_persistent_low_mood:{
    severity:'mid', band:"Get professional support", title:"Low mood that lasts needs a doctor",
    body:"Feeling low, or not enjoying things, most of the day, nearly every day, for 2 weeks or more can be depression. It is an illness, and it can be treated. A thyroid problem, some medicines, or not eating enough can feel the same, so a doctor should check.",
    action:"Make an appointment with your doctor or a mental health professional, and say how long it has been going on. You don't have to wait 2 weeks if you struggle to cope. If you think about hurting yourself, call or text 988 (US) now.",
    go:[
      {label:"I may not be eating enough for my training", id:"out_reds_suspected"}
    ],
    strength:"Strong. The National Institute of Mental Health and the NHS.",
    checked:"2026-12-27",
    source:{title:"Depression", host:"National Institute of Mental Health", url:"https://www.nimh.nih.gov/health/publications/depression"},
    moreSources:[
      {title:"Get help with low mood, sadness or depression", host:"NHS", url:"https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/low-mood-sadness-depression/"},
      {title:"988 Frequently Asked Questions", host:"SAMHSA", url:"https://www.samhsa.gov/mental-health/988/faqs"}
    ]
  },
  out_overtraining:{
    severity:'mid', title:"Possible overtraining or too little recovery",
    body:"Heavy legs, getting slower, and not recovering can mean that you train more than your body can repair. A short dip after hard weeks usually goes away with rest. A longer one needs a doctor. There is no single test for overtraining. Many cases that look like it are really too little food.",
    action:"Stop hard training for 1 to 2 weeks. Sleep and eat more. If you aren't clearly better, see a sports doctor, and take notes on your training, sleep, food, and mood.",
    unordered:true,
    steps:[
      "Ask the doctor to check for too little food, low iron, and illness first.",
      "See a doctor today: a fever, a racing heart while you rest, or weight loss that you can't explain. Chest pain or fainting: call 911.",
      "Low mood for 2 weeks or more: tell the doctor that too."
    ],
    go:[
      {label:"Missed periods, stress fractures, often ill, or I may eat too little", id:"out_reds_suspected"},
      {label:"Chest pain, fainting, or a very slow pulse", id:"out_reds_urgent"},
      {label:"Low mood for 2 weeks or more", id:"out_persistent_low_mood"}
    ],
    strength:"Good. Expert groups (2013 and 2023). The 1 to 2 weeks are our own advice.",
    checked:"2026-12-27",
    source:{title:"Prevention, diagnosis, and treatment of the overtraining syndrome: joint consensus statement of ECSS and ACSM", host:"Medicine & Science in Sports & Exercise (2013), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/23247672/"},
    moreSources:[
      {title:"2023 International Olympic Committee's (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs)", host:"British Journal of Sports Medicine (2023)", url:"https://bjsm.bmj.com/content/57/17/1073"}
    ]
  },
  out_self_talk:{
    severity:'low', title:"Change what you say to yourself",
    body:"Talking to yourself in a helpful way makes athletes a bit better in many sports (a review of 32 studies). In a trial with 29 runners in a 60-mile race it didn't make them faster, but most found it helpful, and still used it 6 months later.",
    action:"Swap \"I can't\" for a short line that you believe, such as \"easy legs\", \"quick feet\", or \"next aid station\". Practice it in training.",
    steps:[
      "Notice when you say something harsh to yourself.",
      "Say what you would say to a friend.",
      "Harsh thoughts all day, not only on runs: talk to someone. Thoughts of hurting yourself: call or text 988 (US) now."
    ],
    strength:"Moderate for sport in general. Weak for ultras: one small trial.",
    checked:"2026-12-27",
    source:{title:"Effects of a Motivational Self-Talk Intervention for Endurance Athletes Completing an Ultramarathon", host:"The Sport Psychologist (2018), summary read", url:"https://marjon.repository.guildhe.ac.uk/id/eprint/15958/"},
    moreSources:[
      {title:"Self-Talk and Sports Performance: A Meta-Analysis", host:"University of Thessaly repository (2011), summary read", url:"https://ir.lib.uth.gr/xmlui/handle/11615/28461"}
    ]
  }
});

Object.assign(NODES, {
  mp_root:{
    text:"Which fits better right now?",
    opts:[
      {label:"Butterflies and jittery energy. I can still eat, sleep, and train", next:'out_pre_reappraise'},
      {label:"Dread that's affecting my sleep, eating, training, or my willingness to race", next:'out_pre_persistent'},
      {label:"Something else, or not sure", next:'out_mental_uncertain'}
    ]
  },
  mm_safety:{
    text:"First: are you having thoughts of hurting yourself, or of not wanting to be alive?",
    opts:[
      {label:"Yes, or I'm not sure", next:'out_crisis'},
      {label:"No", next:'mm_physical'}
    ]
  },
  mm_physical:{
    text:"Is there confusion, slurred speech, or chest pressure or tightness right now?",
    opts:[
      {label:"Confusion, slurred speech, or acting strangely", next:'out_emergency'},
      {label:"Chest pressure, squeezing, or tightness", next:'out_chest_cardiac'},
      {label:"Neither", next:'mm_driver'}
    ]
  },
  mm_driver:{
    text:"What's driving the urge to quit most?",
    opts:[
      {label:"Dark or hopeless thoughts", next:'out_crisis'},
      {label:"It hurts, it is boring, or I feel down, but I could keep moving", next:'out_mid_focus'},
      {label:"Pace, heat, or fueling feels off", next:'out_mid_check_basics'},
      {label:"I'm not sure, I just want out", next:'out_dnf_pause'}
    ]
  },
  mv_root:{
    text:"How long has this been going on?",
    opts:[
      {label:"A week or so, around a hard block or a rough patch", next:'out_motivation_autonomy'},
      {label:"More than two weeks, or it's affecting my sleep, mood, or performance", next:'mv_bigger'}
    ]
  },
  mv_bigger:{
    text:"What's the main thing you notice?",
    opts:[
      {label:"Flat mood, losing interest in most things, or feeling hopeless", next:'out_persistent_low_mood'},
      {label:"Heavy legs, poor performance, and not recovering", next:'out_overtraining'},
      {label:"Neither, or not sure", next:'out_mental_uncertain'}
    ]
  },
  mt_root:{
    text:"Which sounds closer?",
    opts:[
      {label:"I tell myself I'm not good enough or that I'll fail", next:'out_self_talk'},
      {label:"I don't have a cue to focus on when things get hard", next:'out_self_talk'}
    ]
  }
});

NODES.mh_root = {
  text:"What's happening?",
  opts:[
    {label:"I'm seeing things that aren't there (shapes, animals, small figures) after a night without sleep", next:'out_hallucinations'},
    {label:"I'm confused, can't tell what's real, or I'm talking nonsense", next:'out_emergency'}
  ]
};

DECISION_TREES.push(
  { id:'mental-hallucinations', sports:['ultra','trail-run','sky','skimo','mountaineering'], category:'mental', title:"Seeing things during a long race or after no sleep", blurb:"Seeing things at night in an ultra is common. Confusion is not, and needs help.", root:'mh_root' },
  { id:'mental-pre', category:'mental', title:"Nerves before a race or big effort", blurb:"Pre-race nerves are normal. This helps you tell the useful kind from the kind that needs support.", root:'mp_root' },
  { id:'mental-mid', category:'mental', title:"Want to quit or feel low mid-race", blurb:"Start with safety. Then work out whether this is a discomfort problem, a pacing or fueling problem, or something that needs more help.", root:'mm_safety' },
  { id:'mental-motivation', category:'mental', title:"Lost motivation or dreading training", blurb:"A slump is common. Low mood that lasts, or heavy fatigue that won't lift, needs a different response.", root:'mv_root' },
  { id:'mental-selftalk', category:'mental', title:"Harsh self-talk or no focus cue", blurb:"What you tell yourself during a hard effort can help you get through it.", root:'mt_root' }
);

const MENTAL_DIRECT = ['out_hallucinations','out_pre_reappraise','out_mid_focus','out_dnf_pause','out_self_talk','out_overtraining','out_persistent_low_mood','out_crisis'];

const MENTAL_IDS = new Set(['mh_root', 'out_hallucinations', 'mm_driver', 'mm_physical', 'mm_safety', 'mp_root', 'mt_root', 'mv_bigger', 'mv_root', 'out_crisis', 'out_dnf_pause', 'out_mental_uncertain', 'out_mid_check_basics', 'out_mid_focus', 'out_motivation_autonomy', 'out_overtraining', 'out_persistent_low_mood', 'out_pre_persistent', 'out_pre_reappraise', 'out_self_talk']);
