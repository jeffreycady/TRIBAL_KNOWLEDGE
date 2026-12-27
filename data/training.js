/* Training content.
   Every outcome cites a source. Keep ids stable when editing.
   To suggest a change, open contribute.html. */

const TRAIN_IDS = new Set(['out_plateau_vary','out_taper','out_taper_feelings','out_strength_prevent','ts_root','out_sleep','out_reds_suspected','out_reds_urgent','tp_root','tt_root','tr_root']);

Object.assign(OUTCOMES, {
  out_plateau_vary:{
    severity:'low', title:"Stuck: ask a little more, step by step",
    body:"Everyone gets better more slowly over time. A 2026 review of strength training by the American College of Sports Medicine found that changing the plan around makes little difference by itself. Steadily asking a bit more does. That review isn't about running, so take it as a hint.",
    action:"First check that you sleep and eat enough. Then change one thing for 3 to 4 weeks: a little more distance, one more run, or one harder session. Measure it the same way each time.",
    go:[
      {label:"I'm also tired, often ill, or my periods stopped", id:"out_reds_suspected"},
      {label:"I'm tired, and rest doesn't help", id:"out_overtraining"}
    ],
    strength:"Weak for running. Changing one thing at a time, and the 3 to 4 weeks, are our own advice, so that you can see what worked.",
    checked:"2026-12-27",
    source:{title:"Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews (position stand)", host:"American College of Sports Medicine (2026)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/"}
  },
  out_taper:{
    prerace:true,
    severity:'low', title:"Taper: run less far, but keep some fast running",
    body:"Studies of tapering agree: cut how far you run, not how often or how fast. The best results came from about 2 weeks, with 41 to 60 percent less distance, cut more and more toward the race. A 2023 review of 14 studies in endurance athletes found the same. None of them looked at 100-mile races.",
    action:"Start about 2 weeks before the race. Run about as often as usual, but shorter each time. Keep a few short, faster stretches at your normal effort. Don't add anything new or harder.",
    steps:[
      "2 weeks before: run about a third less than usual.",
      "The last week: run about half of usual, or less.",
      "Keep the number of runs about the same, but make them shorter.",
      "Keep one or two short, faster sessions, with fewer repeats than usual.",
      "Keep your normal sleep and meals."
    ],
    strength:"Good for races up to a few hours. For ultras it is our best guess. The numbers for each week are our own way to reach the 41 to 60 percent.",
    checked:"2026-12-27",
    source:{title:"Effects of tapering on performance: a meta-analysis", host:"Medicine & Science in Sports & Exercise (2007), summary read", url:"https://pubmed.ncbi.nlm.nih.gov/17762369/"},
    moreSources:[
      {title:"Effects of tapering on performance in endurance athletes: a systematic review and meta-analysis", host:"PLoS One (2023), summary read", url:"https://doi.org/10.1371/journal.pone.0282838"}
    ]
  },
  out_sleep:{
    severity:'low', title:"Sleep is part of training",
    body:"A whole night without sleep makes you slower. What 1 to 3 short nights do isn't clear. People who often sleep less than 7 hours catch more colds. There is no one right number: you have slept enough when you feel rested.",
    action:"Go to bed and get up at the same times for the next 2 weeks. Protect the nights before hard training. See a doctor if you still sleep badly after a few weeks, or if your mood is low.",
    strength:"Moderate. An expert group's review. The regular times and the 2 weeks are common advice.",
    checked:"2026-12-27",
    source:{title:"Sleep and the athlete: narrative review and 2021 expert consensus recommendations", host:"British Journal of Sports Medicine (2021), summary read", url:"https://doi.org/10.1136/bjsports-2020-102025"}
  }
});

Object.assign(OUTCOMES, {
  out_strength_prevent:{
    severity:'low', title:"Strength training: worth doing, but not proven to prevent running injuries",
    body:"In soccer, strength exercises cut injuries by about two thirds. In runners, it isn't shown: a 2024 review of 9 trials with 1,904 runners found no clear drop in injuries, except perhaps when a coach or a physical therapist watches the exercises. Strength work does make you stronger, and it treats some problems, such as knee and Achilles pain.",
    action:"Do 2 short sessions a week for your legs, hips, and core. Start light. Ask a physical therapist or a coach to check how you do them.",
    strength:"Moderate that it doesn't clearly prevent injuries in runners. Most of the trials were of low quality. The 2 sessions are common advice.",
    checked:"2026-12-27",
    source:{title:"Do Exercise-Based Prevention Programs Reduce Injury in Endurance Runners? A Systematic Review and Meta-Analysis", host:"Sports Medicine (2024)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11127851/"},
    moreSources:[
      {title:"Strength training as superior, dose-dependent and safe prevention of acute and overuse sports injuries: a systematic review, qualitative analysis and meta-analysis", host:"British Journal of Sports Medicine (2018)", url:"https://doi.org/10.1136/bjsports-2018-099078"}
    ]
  },
  out_taper_feelings:{
    severity:'low', band:"Usually harmless, if you aren't ill", title:"Restless, tense, or flat in the last weeks before a race",
    body:"In most studies (85 percent), mood gets better or stays the same during a taper. Some people do get tense, and that may be nerves about the race. Feeling restless or flat for a few days doesn't mean that you have lost fitness. It hasn't been studied much.",
    action:"A fever, chest pain or tightness, trouble breathing, or a heart that races while you rest: don't train or race, and see a doctor first. If you have none of those, keep your routine: normal sleep, normal meals, and the short runs in your plan. Don't add training to get rid of the feeling.",
    unordered:true,
    steps:[
      "Low mood for 2 weeks or more isn't a taper feeling. The Mental & Psychological section can help."
    ],
    strength:"Weak. The review found 48 papers, mostly about men in swimming, cycling, and triathlon.",
    checked:"2026-12-27",
    source:{title:"The Psychology of Athletic Tapering in Sport: A Scoping Review", host:"Sports Medicine (2023)", url:"https://doi.org/10.1007/s40279-022-01798-6"},
    moreSources:[
      {title:"IOC consensus statement on acute respiratory illness in athletes, part 1", host:"British Journal of Sports Medicine (2022), copy at the Canadian Academy of Sport and Exercise Medicine", url:"https://www.casem-acmse.org/wp-content/uploads/2024/11/1066.full_.pdf"}
    ]
  },
  out_reds_suspected:{
    severity:'mid', band:"Talk to a doctor soon", title:"Possible REDs: not eating enough for the training you do",
    symptoms:"Periods stopped for 3 months, or are more than 35 days apart. In men: low sex drive, or fewer morning erections. A stress fracture. Often ill, always tired, sleeping badly, stomach trouble, low mood, or getting slower with no reason.",
    body:"REDs is short for Relative Energy Deficiency in Sport. Your body doesn't get enough energy for training and for staying healthy. It can harm bones, hormones, the heart, the gut, and mood. It happens to men too, and your weight can stay the same. Too few carbohydrates can make it worse, even if you eat a lot.",
    action:"Eat more, above all before, during, and after training. Don't add training. See a sports doctor or a sports dietitian soon, and say: \"I may not be eating enough for my training.\"",
    unordered:true,
    steps:[
      "It looks a lot like overtraining. Ask the doctor to check for too little food first.",
      "How much you may train while you recover is the doctor's decision. There is no fixed number of weeks.",
      "If food or weight takes up much of your thinking, tell the doctor that too. It is common, and there is help.",
      "Thoughts of hurting yourself: call or text 988 (US) now."
    ],
    go:[
      {label:"I faint, my chest hurts, or my pulse is very slow", id:"out_reds_urgent"},
      {label:"Pain in one spot on a bone", id:"stress-fracture"}
    ],
    strength:"Strong agreement among experts (2023). Not adding training before you are checked is our own careful advice.",
    checked:"2026-12-27",
    source:{title:"2023 International Olympic Committee's (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs)", host:"British Journal of Sports Medicine (2023)", url:"https://bjsm.bmj.com/content/57/17/1073"},
    moreSources:[
      {title:"IOC REDs Clinical Assessment Tool, version 2", host:"International Olympic Committee (2023)", url:"https://stillmed.olympics.com/media/Documents/Athletes/Medical-Scientific/Consensus-Statements/REDs/IOC-REDs-CAT-V2.pdf"}
    ]
  },
  out_reds_urgent:{
    severity:'high', band:"Seek medical care now", title:"Fainting, chest pain, or a very slow pulse, and not eating enough",
    symptoms:"Fainting or getting dizzy when you stand up. Chest pain. A pulse that is much slower than normal for you, or 40 or lower, and you feel weak or dizzy.",
    body:"When the body goes without enough energy for a long time, the pulse and the blood pressure can fall too low, and the salts in the blood can get out of balance. That can stop the heart.",
    action:"Stop training. Call 911 if you fainted, have chest pain, are confused, or have trouble breathing. Otherwise go to an emergency department today, and say: \"I think I'm not eating enough for my training.\" Go too if your pulse is 30 or lower while you rest, even if you feel fine. Don't drive yourself.",
    unordered:true,
    steps:[
      "Don't train or race again until a doctor says that you can.",
      "Thoughts of hurting yourself: call or text 988 (US) now."
    ],
    strength:"Strong. The International Olympic Committee's tool for doctors (2023) lists a pulse of 30 or lower in adults as an emergency. Fit runners can have a pulse in the 40s and be well. The line about fainting, chest pain, and trouble breathing is general emergency advice.",
    checked:"2026-12-27",
    source:{title:"IOC REDs Clinical Assessment Tool, version 2", host:"International Olympic Committee (2023)", url:"https://stillmed.olympics.com/media/Documents/Athletes/Medical-Scientific/Consensus-Statements/REDs/IOC-REDs-CAT-V2.pdf"},
    moreSources:[
      {title:"2023 International Olympic Committee's (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs)", host:"British Journal of Sports Medicine (2023)", url:"https://bjsm.bmj.com/content/57/17/1073"}
    ]
  }
});

Object.assign(NODES, {
  tp_root:{
    text:"How long have you been stuck?",
    opts:[
      {label:"A few weeks, same workouts, same results", next:'out_plateau_vary'},
      {label:"Months, and I'm also more tired than usual", next:'out_overtraining'}
    ]
  },
  tt_root:{
    text:"Which applies?",
    opts:[
      {label:"I'm in the last weeks before a race and not sure how much to cut", next:'out_taper'},
      {label:"I'm close to a race and my legs feel flat or heavy", next:'out_taper_feelings'}
    ]
  },
  tr_root:{
    text:"What's wearing you down most?",
    opts:[
      {label:"Poor sleep for a couple of weeks", next:'out_sleep'},
      {label:"Heavy legs and performance dropping off", next:'out_overtraining'}
    ]
  }
});

// Strength-for-injury-prevention tree
NODES.ts_root = {
  text:"What's going on?",
  opts:[
    {label:"I'm adding mileage or hills and want to stay healthy", next:'out_strength_prevent'},
    {label:"I'm not sure what strength work to do", next:'out_strength_prevent'}
  ]
};
DECISION_TREES.push({ id:'training-strength', category:'training', title:"Staying healthy as you build up", blurb:"Strength work makes you stronger. Whether it prevents running injuries isn't proven yet.", root:'ts_root' });

// Taper-period feelings branches
NODES.tt_root.opts.push({label:"Irritable, restless, or anxious about the race", next:'out_taper_feelings'});
NODES.tt_root.opts.push({label:"Feeling flat, or like I'm coming down with a cold", next:'out_taper_feelings'});

// REDs branches on the training trees
NODES.tr_root.opts.unshift({label:"Fainting, dizziness when standing, chest pain, or a very slow pulse", next:'out_reds_urgent'});
NODES.tr_root.opts.push({label:"Missed periods, bone or stress-injury pain, frequent illness, or unexplained weight loss", next:'out_reds_suspected'});
NODES.tp_root.opts.push({label:"Months of tiredness with missed periods, bone pain, or frequent illness", next:'out_reds_suspected'});

DECISION_TREES.push(
  { id:'training-plateau', category:'training', title:"Stuck, not improving", blurb:"A plateau usually means the training needs a change, not more of the same.", root:'tp_root' },
  { id:'training-taper', category:'training', title:"Race coming up: tapering", blurb:"How much to cut in the final weeks is one of the most useful decisions you'll make.", root:'tt_root' },
  { id:'training-recovery', category:'training', title:"Run-down, tired, or sleeping badly", blurb:"Tiredness is information. Work out whether it's sleep or training load.", root:'tr_root' }
);

const TRAIN_DIRECT = ['out_taper','out_taper_feelings','out_strength_prevent','out_plateau_vary','out_sleep','out_reds_suspected','out_reds_urgent'];
