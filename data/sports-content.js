/* Sport-specific content (road running, trail running).
   Each outcome cites its source. Keep ids stable when editing.
   To suggest a change, open contribute.html. */

// Loads after the four category files. Its trees name the category they belong under.
const SPORT_IDS = new Set(['out_load_ramp','out_trail_skin','rl_root','tk_root']);

Object.assign(OUTCOMES, {
  out_load_ramp:{
    severity:'low', band:'Common with fast ramp-ups', title:"Ramping up too fast: change one thing at a time",
    body:"Running injuries are often blamed on training changes, but the evidence is weak. A 2018 systematic review (Damsted and colleagues) found some studies where bigger, sudden jumps in distance, speed, or runs per week went with more injuries. Across the four studies it reviewed, the evidence was very limited and inconsistent.",
    steps:[
      "Look at what changed recently: distance, speed, or how often you run.",
      "Change only one of those at a time.",
      "Keep weekly increases modest.",
      "If a sore spot lasts more than a few days, cut back. If it gets worse while you run, stop running until it is checked.",
      "If it doesn't settle, see a clinician or physiotherapist.",
      "Don't only cut back, stop and get checked: it gets worse while you run, one spot on a bone hurts, it is in the groin, hip, thigh, or middle of the foot, it hurts to walk, or it hurts at night or at rest.",
      "Go to an emergency department now: back pain with numbness between the legs, a weak leg, or trouble with pee or poop. Also for a fever with strong back pain, or a hot, swollen joint that you can't move. Any other fever or hot joint: see a doctor today."
    ],
    go:[
      {label:"Where does it hurt?", id:"loc_root"},
      {label:"Back pain", id:"back_root"},
      {label:"One small spot on a bone", id:"stress-fracture"}
    ],
    action:"Change one thing at a time: distance, speed, or how often you run. Keep weekly increases modest. If a sore spot lasts more than a few days, cut back and see a clinician or physiotherapist. If it gets worse while you run, stop running until it is checked.",
    source:{title:"Is there evidence for an association between changes in training load and running-related injuries? A systematic review", host:"International Journal of Sports Physical Therapy (2018)", url:"https://doi.org/10.26603/ijspt20180931"}
  },
  out_trail_skin:{
    severity:'low', band:'Clean it and cover it', title:"Cuts, scrapes, or blisters from a trail fall or long run",
    body:"In a 2021 systematic review of trail runners (Viljoen and colleagues), skin injuries such as lacerations, abrasions, and blisters were the most common types reported. Injury rates varied widely across the studies, and much of the research covered skin and stomach problems.",
    steps:[
      "Bleeding a lot: before you rinse, press hard with a clean cloth, and don't let go. Call 911 if it won't stop. No phone signal: use the page called \"Hurt, ill, or can't go on\".",
      "Rinse the cut or scrape with clean water.",
      "Remove any grit or dirt.",
      "Cover it with a clean bandage.",
      "Change out wet socks.",
      "During long runs, check your feet for blister spots.",
      "If you see spreading redness, warmth, pus, or fever, see a doctor today."
    ],
    action:"Rinse cuts and scrapes with clean water, remove any grit, and cover them. Change wet socks, and check your feet during long runs for blister spots. If you see spreading redness, warmth, pus, or fever, see a doctor today.",
    source:{title:"Epidemiology of Injury and Illness Among Trail Runners: A Systematic Review", host:"Sports Medicine (2021)", url:"https://doi.org/10.1007/s40279-020-01418-1"},
    go:[
      {label:"It keeps bleeding", id:"out_bleeding"},
      {label:"Hot, red, and swollen, or I have a fever", id:"out_skin_hot"},
      {label:"A blister", id:"blisters"},
      {label:"No phone signal: how to get help", id:"out_get_help"}
    ]
  }
});

Object.assign(NODES, {
  rl_root:{
    text:"What changed recently?",
    opts:[
      {label:"One small spot on a bone hurts, and it gets worse", next:'stress-fracture'},
      {label:"I added distance, speed, or runs per week quickly", next:'out_load_ramp'},
      {label:"A sore spot won't go away, and I haven't changed much", next:'out_load_ramp'}
    ]
  },
  tk_root:{
    text:"What happened on the trail?",
    opts:[
      {label:"Something bit or stung me", next:'bite_root'},
      {label:"I hit my head, or I fell hard", next:'h_root'},
      {label:"It bleeds a lot", next:'out_bleeding'},
      {label:"I'm only scraped or cut", next:'out_trail_skin'},
      {label:"I got blisters on a long run", next:'blisters'}
    ]
  }
});

DECISION_TREES.push(
  { id:'running-load', category:'training', sports:['road-run','trail-run','ultra'], title:"Training more and something hurts", blurb:"Running injuries are often linked to changes in training. Change one thing at a time.", root:'rl_root' },
  { id:'trail-skin', category:'physical', sports:['trail-run','ultra'], title:"Cut, scraped, or blistered on the trail", blurb:"Skin injuries are the most common trail injury. Most are easy to manage if you clean and cover them.", root:'tk_root' }
);
