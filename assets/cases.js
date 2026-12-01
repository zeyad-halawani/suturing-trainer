/* v2 branching clinic cases. Clinical teaching in English; Arabic titles and key UI via i18n / titleAr. */
(function(){
const A = window.APP = window.APP || {};

A.CASES = [

{id:'knife-finger',
 title:'Kitchen-knife finger laceration',
 titleAr:'جرح إصبع بسكين المطبخ',
 setting:'Family medicine procedure room, NGHA Medina',
 badge:'PHC',
 patient:'32-year-old right-handed restaurant cook.',
 stem:'He was slicing vegetables 90 minutes ago and the knife slipped into the radial side of his left index finger, over the middle phalanx. He wrapped it in a clean cloth. He is otherwise well, no anticoagulants, last tetanus booster 7 years ago after a complete childhood series.',
 questions:[
  {id:'mech', q:'Exactly how did it happen, and was the knife clean?', a:'Clean kitchen knife, a single slice, no glass or machinery. Essential for contamination and foreign-body risk.', essential:true},
  {id:'time', q:'Time since injury, and any numbness or inability to bend the finger?', a:'90 minutes. He thinks he can bend it but it hurts, so you must still test formally — pain is not an exam.', essential:true},
  {id:'hand', q:'Handedness and work?', a:'Right-handed cook. The injury is on the left (non-dominant) index, but function still matters.', essential:true},
  {id:'tet', q:'Tetanus immunisation history?', a:'Complete primary series, last booster 7 years ago.', essential:true},
  {id:'meds', q:'Allergies, medicines, bleeding tendency?', a:'No allergy, no anticoagulants, no known bleeding disorder.', essential:true}
 ],
 exam:{
  type:'finger',
  intro:'The finger is your exam. Inspect the wound, then test perfusion, both digital nerves, FDS and FDP before any anaesthetic.',
  hotspots:[
    {id:'wound', label:'Wound', cx:210, cy:130, r:22, finding:'A 1.8 cm clean incised wound on the radial mid-phalanx of the left index, not obviously through to bone. No visible foreign body. The wound is still oozing slightly.'},
    {id:'nail', label:'Nail and pulp', cx:300, cy:128, r:16, finding:'Nail intact, pulp well perfused at a glance — still confirm capillary refill and two digital nerves formally.'}
  ],
  tests:[
    {id:'perf', kind:'perfusion', label:'Capillary refill and digital arteries', how:'Press the pulp, watch refill, compare to the other hand, feel for a digital pulse / warm pulp.', result:'Capillary refill is under 2 seconds. Pulp is warm and pink. No expanding haematoma.', essential:true, abnormal:false},
    {id:'sens', kind:'sensation', label:'Radial and ulnar digital nerve light touch', how:'With the patient’s eyes closed, touch the radial and ulnar sides of the pulp, proximal to the wound as well as distal.', result:'Light touch is intact on both sides of the index pulp, comparable to the middle finger.', essential:true, abnormal:false},
    {id:'fds', kind:'tendon', label:'FDS test (PIP flexion, other fingers held extended)', how:'Hold the other fingers extended so FDS of the index can be isolated; ask him to flex the PIP.', result:'PIP flexion is strong and intact. Pain at the wound but the tendon works.', essential:true, abnormal:false},
    {id:'fdp', kind:'tendon', label:'FDP test (DIP flexion with PIP held extended)', how:'Stabilise the middle phalanx and ask him to flex the tip.', result:'DIP flexion is intact against resistance. This tendon has not been divided.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'primary', why:'Clean, early, incised, tendons and nerves intact, finger wound can be closed in clinic after irrigation and a digital block, with a review plan.', options:[
    {v:'primary', t:'Primary closure in clinic after irrigation and a digital block'},
    {v:'delayed', t:'Leave open for delayed closure in 4–5 days, no further exam'},
    {v:'secondary', t:'Secondary intention only, no sutures'},
    {v:'refer', t:'Refer immediately to hand surgery without closing (tendons are untested or you suspect division)'}
  ]},
  tetanus:{correct:'none', why:'Complete series, last dose 7 years ago, this is a clean minor wound: a booster is not routinely due until 10 years (CDC-style teaching). Record the status.', options:[
    {v:'none', t:'No booster required today; document the history'},
    {v:'booster', t:'Give Td/Tdap today'},
    {v:'tig', t:'Give vaccine plus TIG'}
  ]},
  abx:{correct:'none', why:'A clean incised kitchen-knife wound that is irrigated and closed does not usually need prophylactic antibiotics in a healthy host.', options:[
    {v:'none', t:'No prophylactic antibiotic'},
    {v:'amoxclav', t:'Start amoxicillin-clavulanate for 7 days regardless'},
    {v:'topical', t:'A course of topical antibiotic is mandatory'}
  ]},
  suture:{correct:'5-0-nylon-simple', why:'Finger skin is typically 5-0 (sometimes 4-0) monofilament, simple interrupted, removed around 10–14 days. 3-0 silk is the wrong size and material for this site.', options:[
    {v:'5-0-nylon-simple', t:'5-0 nylon, simple interrupted'},
    {v:'3-0-silk-run', t:'3-0 silk, tight running suture'},
    {v:'6-0-subcut', t:'6-0 subcuticular only, no deep or skin inspection'}
  ]}
 },
 procedure:[
  {id:'irrig', prompt:'How will you clean the wound?', options:[
    {v:'copious', t:'Copious potable water or saline irrigation, inspect the depths', ok:true, fb:'Dilution and a look in the depths are the priority.'},
    {v:'perox', t:'A few drops of full-strength hydrogen peroxide instead of irrigation', ok:false, fb:'Peroxide is tissue-toxic and is not a substitute for volume.'},
    {v:'wipe', t:'A single alcohol wipe of the skin and close immediately', ok:false, fb:'The depths have not been irrigated or inspected.'}
  ]},
  {id:'la', prompt:'Anaesthesia plan for a 70 kg adult?', options:[
    {v:'ring', t:'Digital (ring) block with plain 1% lidocaine, a modest volume, wait until numb, then re-check perfusion', ok:true, fb:'A ring block is standard. Follow local policy on adrenaline in digits. Recheck the pulp after the block.'},
    {v:'last', t:'20 mL of 2% lidocaine into the finger because “fingers need a lot”', ok:false, fb:'That is 400 mg — over a usual adult cap — and a finger cannot safely take that volume. This is a LAST and compartment-risk error.', last:true},
    {v:'none', t:'Suture without anaesthetic to save time', ok:false, fb:'That is not acceptable care.'}
  ]},
  {id:'grasp', prompt:'Where do you grasp the needle in the driver?', options:[
    {v:'two3', t:'About one-third from the swage (two-thirds from the tip)', ok:true, fb:'The needle can then be driven on its curve.'},
    {v:'tip', t:'Right at the tip, for precision', ok:false, fb:'The needle will wobble or bend.'},
    {v:'swage', t:'On the swage, so it cannot slip', ok:false, fb:'You can damage the needle–suture junction.'}
  ]},
  {id:'throw', prompt:'First instrument-tie throws:', options:[
    {v:'square', t:'Opposite-direction throws, laid down to the skin, not blanched', ok:true, fb:'A square knot, approximate, do not strangle a finger.'},
    {v:'granny', t:'Two throws in the same direction, pulled up away from the skin', ok:false, fb:'A granny plus an air knot will slip and leave the edges gaping.', granny:true},
    {v:'cinch', t:'Cinch until the fingertip blanches so it cannot bleed', ok:false, fb:'Blanching is strangulation — a railroad-track scar and ischaemic edge.', tight:true}
  ]},
  {id:'sharps', prompt:'After cutting tails:', options:[
    {v:'dish', t:'Needle declared and placed in a sharps dish; count accounted for', ok:true, fb:'Safe sharps habits prevent a needle-stick to you or the nurse.'},
    {v:'recap', t:'Recap the needle with two hands and leave it on the drape', ok:false, fb:'Two-handed recapping and a lost needle on the drape are classic stick risks.', stick:true}
  ]}
 ],
 critical:[
  {when:'exam-miss', ids:['fdp','fds'], msg:'You did not formally test flexor tendons. A partial or complete division can be missed when pain limits motion, and late tendon repair is a worse outcome.'},
  {when:'exam-miss', ids:['sens','perf'], msg:'You did not record digital nerve or perfusion status before anaesthesia — a basic safety miss on a finger.'}
 ],
 goodIfClosed:'If the exam is complete and the wound is clean, a tidy 5-0 nylon closure, elevation, and a 10–14 day removal plan is appropriate teaching for this PHC case.'
},

{id:'child-forehead',
 title:'Child with a forehead laceration after a fall',
 titleAr:'طفل بجرح في الجبهة بعد سقوط',
 setting:'Paediatric cubicle, NGHA Medina emergency / urgent care',
 badge:'ER',
 patient:'4-year-old boy, otherwise well, with his mother.',
 stem:'He tripped in the living room about 3 hours ago and struck his forehead on the edge of a table. There was a brief cry, no reported loss of consciousness, no vomiting. A 1.4 cm linear laceration sits in the mid-forehead, not involving the eyebrow or hairline. Last tetanus (as part of routine Saudi childhood immunisation) was on schedule; mother thinks all preschool doses were given.',
 questions:[
  {id:'mech', q:'How exactly did he fall, who saw it, and was it a witnessed trip?', a:'Mother saw him trip on a toy and hit a table edge. The story is consistent. (Unexplained injury, delayed presentation, or a changing story would raise safeguarding questions.)', essential:true},
  {id:'head', q:'Loss of consciousness, vomiting, drowsiness, seizure, or a change in behaviour?', a:'None. He cried immediately and has been himself in the waiting room. Still do a brief neuro check.', essential:true},
  {id:'time', q:'Time, last food, allergies, and immunisations?', a:'3 hours, immunisations reported as up to date, no allergy.', essential:true},
  {id:'site', q:'Any concern that the wound enters the hairline, eyebrow, or eyelid?', a:'Mid-forehead only, eyebrow and lids clear. A lid-margin or eyebrow-through laceration would change the plan.', essential:true}
 ],
 exam:{
  type:'forehead',
  intro:'Examine the child from the room door first (behaviour), then the wound, then a brief neurological look. Do not skip a safeguarding-minded history just because the lac looks simple.',
  hotspots:[
    {id:'wound', label:'Forehead wound', cx:220, cy:110, r:20, finding:'A 1.4 cm clean linear laceration through dermis, edges viable, not into bone, not into eyebrow or lid. No foreign body seen.'},
    {id:'eyes', label:'Eyes and lids', cx:220, cy:155, r:22, finding:'Pupils equal, lids and extra-ocular movements look normal, no periorbital swelling.'},
    {id:'scalp', label:'Rest of scalp', cx:220, cy:60, r:20, finding:'No other haematoma or boggy swelling felt.'}
  ],
  tests:[
    {id:'beh', kind:'general', label:'Behaviour and brief neurological look', how:'Is he playing, tracking, moving all limbs, opening both eyes?', result:'Alert, upset only when approached with gloves, moving all four limbs, no focal sign.', essential:true, abnormal:false},
    {id:'depth', kind:'general', label:'Inspect wound depth and foreign body', how:'Good light, gentle pressure, look for dirt or a glass-like sparkle (there should be none from a table edge, but look).', result:'Clean incised dermal wound, no debris, no obvious galeal or bony issue.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'primary', why:'A clean, early, simple mid-forehead lac in a child is often closed (suture, or tissue adhesive if the wound meets local glue criteria: short, straight, not bleeding, not a high-tension edge). Referral is for lid margin, tissue loss, or a worried neuro exam.', options:[
    {v:'primary', t:'Primary closure in the department (suture or glue per local criteria and your skill)'},
    {v:'refer', t:'Refer to plastics solely because it is on the face'},
    {v:'delayed', t:'Leave open for 5 days “because all children’s wounds wait”'},
    {v:'secondary', t:'No closure, no dressing, send home without advice'}
  ]},
  tetanus:{correct:'none', why:'If routine preschool immunisation is complete, an additional tetanus shot is not usually required for this clean wound. If the record is genuinely unknown, treat as incomplete.', options:[
    {v:'none', t:'No extra tetanus dose if the childhood schedule is documented complete'},
    {v:'booster', t:'Give an extra Tdap now regardless'},
    {v:'tig', t:'TIG plus vaccine'}
  ]},
  abx:{correct:'none', why:'Clean facial lacerations that are irrigated and closed do not routinely need oral antibiotics.', options:[
    {v:'none', t:'No prophylactic antibiotic'},
    {v:'amoxclav', t:'Routine amoxicillin-clavulanate for 7 days'},
    {v:'topical', t:'Mandatory prolonged topical antibiotic instead of follow-up'}
  ]},
  suture:{correct:'6-0-nylon', why:'Fine monofilament (often 5-0 or 6-0) and early removal (about 3–5 days) are standard facial teaching. Glue is an alternative if local criteria are met. 3-0 silk for 14 days would mark the forehead.', options:[
    {v:'6-0-nylon', t:'5-0 or 6-0 nylon (or tissue adhesive if criteria met), early removal or glue aftercare'},
    {v:'3-0-silk', t:'3-0 silk, left 14 days “to be safe”'},
    {v:'staple', t:'A staple across the mid-forehead'}
  ]}
 },
 procedure:[
  {id:'comfort', prompt:'How will you get a still child and a still wound?', options:[
    {v:'prep', t:'Explain to mother and child, good positioning, topical or infiltrated anaesthetic, an assistant, and realistic expectation of crying', ok:true, fb:'Preparation matters as much as the stitch.'},
    {v:'hold', t:'Four adults pin him with no anaesthetic', ok:false, fb:'Restraint without anaesthesia is not a plan.'}
  ]},
  {id:'irrig', prompt:'Wound preparation:', options:[
    {v:'copious', t:'Irrigate, check there is no debris, drape carefully away from the eyes', ok:true, fb:'Keep irrigant out of the eyes.'},
    {v:'iodine', t:'Pour full-strength iodine into the open wound and the eye', ok:false, fb:'Caustic to the eye and unnecessarily harsh on tissue.'}
  ]},
  {id:'bites', prompt:'If you suture rather than glue:', options:[
    {v:'fine', t:'Small equal bites, 5-0 or 6-0, knots off the line, early removal, scar and infection advice in Arabic and English if possible', ok:true, fb:'Cosmesis and a clear aftercare plan for the family.'},
    {v:'tight', t:'Wide, tight 3-0 bites “so he cannot pick them”', ok:false, fb:'That will mark the forehead and is the wrong size.', tight:true}
  ]}
 ],
 critical:[
  {when:'exam-miss', ids:['beh'], msg:'You did not look at the child’s overall neurological state. A forehead lac can coexist with a head injury.'},
  {when:'decision', field:'closure', equals:'secondary', msg:'A simple, early, clean forehead lac is usually closed, not left to gape.'}
 ],
 goodIfClosed:'A calm, well-anaesthetised, fine-suture or appropriately chosen glue closure, with head-injury advice and early review, is good PHC/ER care.'
}


,
{id:'scalp-lac',
 title:'Bleeding scalp laceration',
 titleAr:'جرح فروة رأس نازف',
 setting:'NGHA Medina emergency department',
 badge:'ER',
 patient:'41-year-old man, slipped in the bathroom 2 hours ago.',
 stem:'He struck the right parietal scalp on the edge of the tub. Profuse bleeding settled with a towel. No loss of consciousness, no vomiting, he is on no anticoagulants. Last tetanus dose 12 years ago, series complete. The wound is under hair, about 4 cm.',
 questions:[
  {id:'head', q:'Head-injury features: LOC, amnesia, vomiting, anticoagulation, seizure?', a:'None. He is on no anticoagulant. Still apply your local head-injury imaging rules; not every scalp lac needs a CT.', essential:true},
  {id:'tet', q:'Tetanus status?', a:'Series complete, last dose 12 years ago.', essential:true},
  {id:'bleed', q:'Ongoing bleeding, and is he light-headed?', a:'Bleeding slowed with pressure. He is haemodynamically well in the cubicle.', essential:true}
 ],
 exam:{
  type:'scalp',
  intro:'Part the hair, inspect depth (galea, bone), check a brief neuro exam, then plan closure (sutures or staples).',
  hotspots:[
    {id:'wound', label:'Scalp wound', cx:250, cy:90, r:24, finding:'A 4 cm laceration through skin and galea, no depressed bony step-off felt, no foreign body. Brisk dermal bleeding that slows with pressure and a lidocaine-adrenaline infiltration once you are ready.'},
    {id:'bone', label:'Skull under the wound', cx:250, cy:115, r:16, finding:'No obvious open fracture or bony irregularity on gentle palpation in the depths. If you felt a depression or saw a fracture, you would stop and follow trauma imaging rules.'}
  ],
  tests:[
    {id:'neuro', kind:'general', label:'Brief neurological exam', how:'GCS/alertness, pupils, limbs, speech.', result:'Alert, oriented, no focal deficit.', essential:true, abnormal:false},
    {id:'depth', kind:'general', label:'Inspect depth, galea, and bone', how:'Good light, pressure control, look and palpate the depths.', result:'Galea is divided; skull feels smooth. The galea should be considered in closure so a wide gap does not form a haematoma.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'primary', why:'Many isolated scalp lacs are closed primarily after inspection and irrigation (sutures or staples). Imaging follows head-injury rules, not a blanket CT-before-every-stitch policy.', options:[
    {v:'primary', t:'Primary closure (sutures or staples) after inspection and irrigation'},
    {v:'refer', t:'CT and neurosurgery before any wound look, solely because it is a scalp lac'},
    {v:'delayed', t:'Leave the galea open and send him home bleeding'},
    {v:'secondary', t:'No closure'}
  ]},
  tetanus:{correct:'booster', why:'Last dose 12 years ago. For any wound, a booster is due at 10 years; this also meets the 5-year rule used for “other” wounds. Give Td or Tdap as indicated. TIG is not routine after a complete series.', options:[
    {v:'booster', t:'Give a tetanus booster (Td or Tdap as indicated)'},
    {v:'none', t:'No booster, because “scalp wounds are clean”'},
    {v:'tig', t:'Vaccine plus TIG routinely'}
  ]},
  abx:{correct:'none', why:'A clean scalp lac that is irrigated and closed does not automatically need antibiotics.', options:[
    {v:'none', t:'No routine prophylactic antibiotic'},
    {v:'amoxclav', t:'Automatic 7 days of amoxicillin-clavulanate'}
  ]},
  suture:{correct:'3-0-or-staples', why:'Scalp skin often takes 3-0 or 4-0 nylon, or staples. 6-0 is under-powered here; removal is often 7–10 days.', options:[
    {v:'3-0-or-staples', t:'3-0 or 4-0 nylon, or staples, with galeal consideration'},
    {v:'6-0-face', t:'6-0 nylon subcuticular only'},
    {v:'silk14', t:'2-0 silk left for 3 weeks'}
  ]}
 },
 procedure:[
  {id:'haemo', prompt:'First practical step?', options:[
    {v:'pressure', t:'Pressure, inspect, infiltrate (often with adrenaline unless contraindicated), irrigate, then close in layers as needed', ok:true, fb:'Hair, blood and a bouncing patient are why a plan matters.'},
    {v:'staple-blind', t:'Staple through the hair without looking in the depths', ok:false, fb:'You may staple over a foreign body or an open fracture.'}
  ]},
  {id:'sharps', prompt:'After staples or sutures:', options:[
    {v:'advice', t:'Head-injury advice, wound advice, removal date, and tetanus documented', ok:true, fb:'Document the booster batch if you gave one.'},
    {v:'home', t:'Send him home with the needle still in a kidney dish on his lap', ok:false, fb:'Sharps go in a sharps container.', stick:true}
  ]}
 ],
 critical:[
  {when:'exam-miss', ids:['neuro','depth'], msg:'A scalp lac is not “just skin” until you have looked at the depths and the patient.'}
 ],
 goodIfClosed:'A checked, irrigated, well-haemostatic scalp closure plus a tetanus booster is standard ER teaching for this isolated injury.'
},

{id:'dog-bite',
 title:'Dog bite of the forearm',
 titleAr:'عضّة كلب في الساعد',
 setting:'NGHA Medina emergency department',
 badge:'ER',
 patient:'24-year-old woman, bitten 3 hours ago by a neighbour’s dog.',
 stem:'A medium-sized pet dog, usually vaccinated, bit her left extensor forearm when she reached over a fence. There are two punctures and a 2 cm ragged tear. She is healthy, last tetanus 3 years ago, series complete. The dog is confined and can be observed. She is very worried about “rabies in the Kingdom”.',
 questions:[
  {id:'animal', q:'Whose dog, vaccination, provoked or unprovoked, can the animal be observed?', a:'Neighbour’s pet, reportedly vaccinated, provoked by a hand over the fence, animal is available for observation. This feeds both infection and rabies-risk decisions — do not invent a rabies plan; follow current Saudi MOH rabies guidance and local ID.', essential:true},
  {id:'site', q:'Hand, face, or tendon symptoms? Immunosuppression?', a:'Forearm only, she can extend her fingers and wrist, no immunosuppression.', essential:true},
  {id:'tet', q:'Tetanus status?', a:'Complete series, last dose 3 years ago.', essential:true}
 ],
 exam:{
  type:'bitearm',
  intro:'Examine punctures and the tear, test wrist and finger extensors, perfusion and sensation, look for joint or tendon involvement.',
  hotspots:[
    {id:'punctures', label:'Puncture wounds', cx:180, cy:130, r:18, finding:'Two deep punctures, slightly dirty, not freely communicating with a joint on inspection.'},
    {id:'tear', label:'Ragged tear', cx:240, cy:140, r:20, finding:'A 2 cm ragged, contaminated tear of skin and superficial fat. No obvious foreign body (tooth fragment still needs a look).'}
  ],
  tests:[
    {id:'ext', kind:'tendon', label:'Wrist and finger extension against resistance', how:'Test EDC, ECU/ECR, and the thumb extensors.', result:'Extensors are strong and intact. Pain is cutaneous, not a dropped finger.', essential:true, abnormal:false},
    {id:'sens', kind:'sensation', label:'Radial, median, ulnar sensation in the hand', how:'Light touch in three nerve territories.', result:'Sensation is intact.', essential:true, abnormal:false},
    {id:'perf', kind:'perfusion', label:'Hand perfusion', how:'Colour, warmth, capillary refill, radial pulse.', result:'Warm, well-perfused hand, intact radial pulse.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'delayed', why:'Dog-bite tears are irrigated thoroughly and often left open or only loosely approximated, especially when ragged or punctured. Tight primary cosmetic closure of a contaminated bite is the usual error. A very selected, thoroughly cleaned facial bite is a different discussion — this is a forearm tear.', options:[
    {v:'delayed', t:'Irrigate thoroughly, do not tight-close the punctures; delayed or loose approximation and early review'},
    {v:'primary', t:'Tight primary closure with a running subcuticular “so it looks neat”'},
    {v:'refer', t:'Immediate theatre for every dog bite, including this intact-tendon forearm wound'},
    {v:'secondary', t:'Ignore irrigation and send her home with a dry cloth only'}
  ]},
  tetanus:{correct:'none', why:'Complete series, last dose 3 years ago — even for a bite (“other wound”), a booster is not due until 5 years. Document. Rabies is a separate, MOH-guided decision based on the animal and the exposure.', options:[
    {v:'none', t:'No tetanus booster today; document. Follow MOH rabies risk assessment for the animal'},
    {v:'booster', t:'Tetanus booster is mandatory solely because 3 years have passed'},
    {v:'tig', t:'TIG plus vaccine routinely, series complete'}
  ]},
  abx:{correct:'amoxclav', why:'IDSA SSTI guidance supports pre-emptive antibiotics for moderate or severe mammalian bites, bites in higher-risk hosts, and many bites that involve the hand or deeper structures. A ragged, punctured forearm bite 3 hours ago is reasonably treated with prophylaxis. Amoxicillin-clavulanate is the usual first-line oral teaching choice (local formulary wins).', options:[
    {v:'amoxclav', t:'Oral amoxicillin-clavulanate (or local equivalent) and early review, after irrigation'},
    {v:'none', t:'No antibiotics and no review, because “it is only a dog”'},
    {v:'rifampin', t:'Rifampicin monotherapy as first-line bite prophylaxis'}
  ]}
 },
 procedure:[
  {id:'irrig', prompt:'The key procedure today is:', options:[
    {v:'wash', t:'Copious irrigation, gentle exploration, photographs or a diagram, delayed/loose plan, antibiotics, rabies pathway as indicated, 24–48 h review', ok:true, fb:'Washout and follow-up prevent more harm than a pretty suture line tonight.'},
    {v:'close', t:'Close the punctures tightly with 3-0 silk and no irrigation', ok:false, fb:'You have closed a contaminated puncture. This is how bite infections are created.', biteclose:true}
  ]}
 ],
 critical:[
  {when:'decision', field:'closure', equals:'primary', msg:'Tight primary closure of a contaminated dog-bite tear is a classic cause of a septic forearm.'},
  {when:'decision', field:'abx', equals:'none', msg:'Withholding both a review plan and antibiotics after a moderate punctured dog bite is hard to defend.'},
  {when:'exam-miss', ids:['ext'], msg:'You did not test the extensors under a bite on the extensor forearm.'}
 ],
 goodIfClosed:'Thorough washout, no tight closure of punctures, a documented tetanus and rabies-risk decision, IDSA-style prophylaxis, and early review are the teaching standard.'
},

{id:'cat-bite',
 title:'Cat bite of the hand',
 titleAr:'عضّة قط في اليد',
 setting:'NGHA Medina emergency department',
 badge:'ER',
 patient:'51-year-old man with a house cat. Type 2 diabetes, well controlled.',
 stem:'The cat bit the dorsum of his right hand, over the 3rd MCP area, 4 hours ago. Two small punctures look “minor”. He can still make a fist, but it is stiff. Last tetanus 6 years ago, series complete. He wants the holes “stitched so they do not get dirty”.',
 questions:[
  {id:'diab', q:'Diabetes, immunosuppression, and how deep did the cat’s teeth go (over a joint)?', a:'Type 2 diabetes. The punctures sit over an MCP joint — a high-risk combination with cat teeth (long, sharp, inoculate Pasteurella deeply).', essential:true},
  {id:'func', q:'Can he flex and extend each finger? Any rapidly spreading pain?', a:'He can flex, but you must examine formally. Rapidly worsening pain or pain out of proportion later would raise deep infection or a joint issue.', essential:true},
  {id:'tet', q:'Tetanus status?', a:'Complete series, last dose 6 years ago.', essential:true}
 ],
 exam:{
  type:'cathand',
  intro:'Tiny cat punctures over a joint are not minor. Test every tendon, look for a fight-bite-like joint risk, and do not close the punctures.',
  hotspots:[
    {id:'punct', label:'Punctures over 3rd MCP', cx:200, cy:120, r:18, finding:'Two pinpoint punctures over the 3rd MCP, slight swelling, no pus yet. The innocuous skin marks can hide a deep inoculation.'}
  ],
  tests:[
    {id:'edc', kind:'tendon', label:'Finger extension at the MCP (EDC)', how:'Extend the middle finger against resistance, compare to the neighbours.', result:'Extension is intact today, but the joint remains at risk if a tooth entered the capsule.', essential:true, abnormal:false},
    {id:'flex', kind:'tendon', label:'FDS and FDP of the middle finger', how:'Isolate PIP and DIP flexion.', result:'Flexion is intact.', essential:true, abnormal:false},
    {id:'perf', kind:'perfusion', label:'Radial pulse and capillary refill', how:'Pulse, colour, refill.', result:'Well perfused.', essential:true, abnormal:false},
    {id:'sens', kind:'sensation', label:'Sensation in the middle finger', how:'Light touch radial and ulnar sides.', result:'Sensation intact.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'delayed', why:'Do not primarily close cat-bite punctures, especially on the hand. Irrigate as able, consider specialist review when a joint may be involved, start prophylaxis, and review early (infections declare fast).', options:[
    {v:'delayed', t:'Do not close the punctures. Irrigate, consider hand-surgery advice if joint involvement is a concern, antibiotics, early review'},
    {v:'primary', t:'Close the punctures tightly “so they do not get dirty”, no follow-up'},
    {v:'secondary', t:'Ignore them completely, no irrigation, no advice'},
    {v:'refer', t:'Same-day hand surgery referral is also acceptable if you suspect joint penetration — choose this rather than closing'}
  ]},
  tetanus:{correct:'booster', why:'Last dose 6 years ago, and a bite is not a “clean minor” wound, so CDC-style teaching is a booster at 5 years. TIG is not routine after a complete series.', options:[
    {v:'booster', t:'Give a tetanus booster (Td or Tdap as indicated)'},
    {v:'none', t:'No booster (“it was only 6 years”) '},
    {v:'tig', t:'TIG plus vaccine, series complete'}
  ]},
  abx:{correct:'amoxclav', why:'Cat bites, hand bites, and a diabetic host are all reasons for pre-emptive antibiotics in IDSA-style teaching. Amoxicillin-clavulanate is the usual oral first line (check allergy and local policy). Early review is mandatory.', options:[
    {v:'amoxclav', t:'Amoxicillin-clavulanate (or local equivalent) and a review within 24 hours'},
    {v:'none', t:'No antibiotics'},
    {v:'fluclox', t:'A narrow staphylococcal agent alone, no gram-negative or Pasteurella cover'}
  ]}
 },
 procedure:[
  {id:'close', prompt:'He insists you stitch the holes.', options:[
    {v:'refuse', t:'Explain why punctures are left open, irrigate, dress, antibiotics, written safety-net in Arabic and English, early review', ok:true, fb:'A good explanation is part of the procedure.'},
    {v:'stitch', t:'Place two tight 4-0 sutures through the punctures to please him', ok:false, fb:'Closing a cat bite over an MCP in a diabetic is a serious error.', biteclose:true}
  ]}
 ],
 critical:[
  {when:'decision', field:'closure', equals:'primary', msg:'Closing a cat-bite puncture over an MCP joint is a high-risk error.'},
  {when:'decision', field:'abx', equals:'none', msg:'A diabetic with a cat bite to the hand needs pre-emptive antibiotics and early review in standard teaching.'}
 ],
 goodIfClosed:'Open management, washout, IDSA-style prophylaxis, tetanus booster, joint-risk awareness, and early review are the correct path. Same-day referral is also defensible if you suspect capsular penetration.'
},

{id:'glass-hand',
 title:'Glass laceration of the hand — tendon at risk',
 titleAr:'جرح زجاج في اليد — احتمال إصابة وتر',
 setting:'NGHA Medina emergency department',
 badge:'ER',
 patient:'29-year-old right-handed carpenter.',
 stem:'A glass shattered in the sink 2 hours ago. There is a 3 cm incised wound on the volar aspect of the right ring finger, just proximal to the PIP crease (Zone 2). He says “it feels weak”. Last tetanus 2 years ago, series complete. He wants it stitched quickly so he can work tomorrow.',
 questions:[
  {id:'mech', q:'Mechanism — glass, possible retained fragment, which hand is dominant?', a:'Broken glass, dominant hand, possible retained glass. Imaging is often indicated if a fragment may remain.', essential:true},
  {id:'func', q:'Exactly what can he not do? Numbness?', a:'He feels the tip is “weaker” when making a fist. That is a tendon clue until proven otherwise.', essential:true},
  {id:'tet', q:'Tetanus and last meal (if theatre is possible)?', a:'Tetanus up to date (2 years). He last ate 1 hour ago — relevant if you refer for repair.', essential:true}
 ],
 exam:{
  type:'glasshand',
  intro:'This is the case that punishes a skipped tendon exam. Test FDP and FDS of the ring finger, sensation, perfusion, and think about glass in the wound. Do not anaesthetise before a documented exam if you can help it.',
  hotspots:[
    {id:'wound', label:'Volar wound, Zone 2', cx:210, cy:140, r:22, finding:'A 3 cm incised glass wound just proximal to the ring-finger PIP crease, in flexor Zone 2. The wound looks deceptively tidy at the skin.'}
  ],
  tests:[
    {id:'fdp', kind:'tendon', label:'FDP of the ring finger (DIP flexion, PIP held)', how:'Stabilise the middle phalanx and ask him to flex the tip against resistance. Compare to the other hand.', result:'The DIP does not flex. That is a divided FDP until a surgeon proves otherwise.', essential:true, abnormal:true},
    {id:'fds', kind:'tendon', label:'FDS of the ring finger (PIP flexion, others held extended)', how:'Hold the other fingers extended and ask for PIP flexion.', result:'PIP flexion is weak and painful. FDS may be partially or completely injured as well — this is a hand-surgery case, not a walk-in suture.', essential:true, abnormal:true},
    {id:'sens', kind:'sensation', label:'Both digital nerves', how:'Eyes closed, radial and ulnar pulp.', result:'Slightly reduced light touch on the ulnar pulp. Document it before any block.', essential:true, abnormal:true},
    {id:'perf', kind:'perfusion', label:'Perfusion of the fingertip', how:'Colour, refill, pulp warmth.', result:'Still pink, refill under 2 seconds. Not a dysvascular finger, but the tendons are not intact.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'refer', why:'A Zone 2 flexor injury (FDP definitely, FDS possibly) plus a possible digital nerve injury belongs to hand surgery, not a clinic primary closure. Irrigate gently, dress, splint in a safe position as you have been taught, NPO if theatre is likely, and refer the same day.', options:[
    {v:'refer', t:'Do not close in clinic. Dress, safe splint, same-day hand-surgery referral (image if retained glass is likely)'},
    {v:'primary', t:'Close the skin neatly with 5-0 nylon and discharge to work tomorrow'},
    {v:'delayed', t:'Leave it open and review in two weeks with no referral'},
    {v:'secondary', t:'Glue the skin and start heavy lifting'}
  ]},
  tetanus:{correct:'none', why:'Last dose 2 years ago, series complete — no booster.', options:[
    {v:'none', t:'No tetanus booster required'},
    {v:'booster', t:'Booster today'},
    {v:'tig', t:'TIG plus vaccine'}
  ]},
  abx:{correct:'consider', why:'A clean glass cut does not automatically need antibiotics, but an open tendon injury is often given a dose as part of the hand-surgery pathway — follow the receiving team and local protocol rather than inventing a long community course and discharging.', options:[
    {v:'consider', t:'Discuss with the receiving hand team; do not discharge on oral antibiotics as the only plan'},
    {v:'none-home', t:'No referral, no antibiotics, home tonight'},
    {v:'weeks', t:'Six weeks of broad antibiotics instead of referral'}
  ]}
 },
 procedure:[
  {id:'plan', prompt:'While waiting for hand surgery you should:', options:[
    {v:'safe', t:'Gentle irrigation, a non-constricting dressing, a safe flexor-side splint if you are trained, analgesia, NPO as advised, document the neurovascular and tendon findings', ok:true, fb:'Your documented exam is a gift to the surgeon.'},
    {v:'close', t:'Close the skin so the tendon “cannot dry out” and send him to work', ok:false, fb:'Closing over an unfixed Zone 2 injury delays repair and can worsen the outcome.', missedTendon:true}
  ]}
 ],
 critical:[
  {when:'exam-miss', ids:['fdp','fds'], msg:'If you skip the flexor exam, you will stitch the skin over a divided tendon. That is a life-altering miss for a carpenter.'},
  {when:'decision', field:'closure', equals:'primary', msg:'Primary clinic closure and discharge of a Zone 2 flexor injury is a critical miss.'}
 ],
 goodIfClosed:'A careful exam that finds the FDP injury, a same-day referral, and a documented nerve status is excellent emergency care even though you did not suture.'
},

{id:'diabetic-foot',
 title:'Diabetic foot wound',
 titleAr:'جرح في قدم مريض سكري',
 setting:'Family medicine clinic, NGHA Medina',
 badge:'PHC',
 patient:'63-year-old man, type 2 diabetes, neuropathy, previous plantar callus.',
 stem:'He noticed a painless plantar wound under the right first metatarsal head “a few days ago”. There is slough, a surrounding callus, no obvious large abscess today. He wants it “stitched closed so it heals by Friday”. HbA1c was 9.2% last month. Pedal pulses are uncertain on a quick feel. Last tetanus 11 years ago.',
 questions:[
  {id:'neurovasc', q:'Duration, fever, discharge, footwear, claudication, rest pain, previous ulcers or amputations?', a:'Painless (neuropathy), no fever reported, tight dress shoes, no previous amputation. Vascular and infection history is essential.', essential:true},
  {id:'gly', q:'Recent glycaemia, renal function, and who usually follows his feet?', a:'HbA1c 9.2%, he has missed podiatry. This is a diabetic foot ulcer, not a simple laceration.', essential:true},
  {id:'tet', q:'Tetanus status?', a:'Last dose 11 years ago, series complete.', essential:true}
 ],
 exam:{
  type:'foot',
  intro:'Do not suture a neuropathic plantar ulcer. Probe, look for infection, check perfusion and sensation, and refer into a diabetic-foot pathway.',
  hotspots:[
    {id:'ulcer', label:'Plantar ulcer', cx:210, cy:170, r:22, finding:'A 1.5 cm plantar ulcer under the first metatarsal head, surrounded by callus, with slough in the base. This is not a fresh incised lac.'},
    {id:'toes', label:'Toes and spaces', cx:280, cy:150, r:18, finding:'No interdigital maceration today, nails thickened. Look between every toe as a habit.'}
  ],
  tests:[
    {id:'mono', kind:'sensation', label:'Protective sensation (monofilament or sharp/blunt as available)', how:'Test several plantar sites. He may not feel the wound — that is the disease.', result:'Absent protective sensation in the forefoot. He will not protect the wound with pain.', essential:true, abnormal:true},
    {id:'pulses', kind:'perfusion', label:'Dorsalis pedis and posterior tibial pulses, and foot warmth', how:'Palpate both pulses, look at colour and temperature, consider ABPI/referral if you cannot feel them.', result:'Dorsalis pedis is faint, posterior tibial is not clearly felt. Vascular assessment is incomplete until someone documents flow — do not stitch and hope.', essential:true, abnormal:true},
    {id:'probe', kind:'general', label:'Probe-to-bone / depth and look for pus', how:'A sterile probe in trained hands; look for tracking, pus, or bone contact (osteomyelitis concern).', result:'The probe goes deep into slough; bone is not clearly clicked today, but this is still not a closable lac. No large fluctuance now.', essential:true, abnormal:true}
  ]
 },
 decision:{
  closure:{correct:'refer', why:'Diabetic foot ulcers are not treated by primary suture. They need offloading, vascular and infection assessment, wound care, and a diabetic-foot or vascular/surgical pathway. Closing the skin over a neuropathic plantar ulcer is harmful.', options:[
    {v:'refer', t:'Do not suture. Offload, wound care, glycaemic and vascular review, diabetic-foot / specialist referral as per local pathway'},
    {v:'primary', t:'Excise the callus and close the plantar ulcer tightly with 3-0 nylon'},
    {v:'delayed', t:'Close it tomorrow after “one night of iodine soaks” only'},
    {v:'secondary', t:'Home with no offloading, no review, and a promise it will close itself by Friday'}
  ]},
  tetanus:{correct:'booster', why:'Last dose 11 years ago, and this is not a clean minor fresh lac — give a booster.', options:[
    {v:'booster', t:'Tetanus booster'},
    {v:'none', t:'No booster'},
    {v:'tig', t:'Routine TIG plus vaccine, series complete'}
  ]},
  abx:{correct:'if-infected', why:'Antibiotics treat infection, not the mere presence of an ulcer. If there is no clinical infection, antibiotics alone are not the treatment (offloading and care are). If cellulitis, osteomyelitis or systemic infection is suspected, follow local diabetic-foot infection guidance and refer. Do not invent a long “prophylactic” course as a substitute for a pathway.', options:[
    {v:'if-infected', t:'Antibiotics only if infection is present or suspected, with a specialist pathway — not instead of referral'},
    {v:'always', t:'A month of broad antibiotics and discharge, no referral'},
    {v:'none-close', t:'No antibiotics, close the ulcer, see him after Eid'}
  ]}
 },
 procedure:[
  {id:'plan', prompt:'Today’s procedure is wound care, not suture. You should:', options:[
    {v:'care', t:'Gentle clean, consider specialist debridement rather than aggressive clinic excavation if you are not trained, offloading advice, tetanus, urgent diabetic-foot referral, safety-net for spreading infection', ok:true, fb:'You have treated the disease, not just the hole.'},
    {v:'suture', t:'Infiltrate and close the plantar skin under tension', ok:false, fb:'The suture will cut out, the infection risk rises, and the neuropathy means he will walk on it.', wrongClose:true}
  ]}
 ],
 critical:[
  {when:'decision', field:'closure', equals:'primary', msg:'Suturing a neuropathic diabetic plantar ulcer is a critical management error.'},
  {when:'exam-miss', ids:['pulses','mono'], msg:'A diabetic foot without a vascular and sensory exam is an incomplete — and unsafe — assessment.'}
 ],
 goodIfClosed:'Recognising this as a diabetic foot ulcer, not a lac, and starting the right pathway is the win.'
},

{id:'back-abscess',
 title:'Back abscess',
 titleAr:'خراج في الظهر',
 setting:'Family medicine clinic, NGHA Medina',
 badge:'PHC',
 patient:'36-year-old man, otherwise healthy, 4 days of a painful swelling over the right scapular area.',
 stem:'A 3 cm red, fluctuant swelling, no fever, no significant cellulitis beyond the dome, no diabetes. He asks you to “just stitch it after you squeeze it”. Last tetanus 4 years ago.',
 questions:[
  {id:'sys', q:'Fever, chills, immunocompromise, MRSA history, other sites (axilla, groin, natal cleft)?', a:'No fever, no immunocompromise, a single simple abscess. Recurrence elsewhere might suggest hidradenitis — not this presentation.', essential:true},
  {id:'site', q:'Any chance this is a deep or unusual location (near the spine, breast, face)?', a:'Superficial, over the scapular area, clearly fluctuant. Not a danger-site abscess.', essential:true}
 ],
 exam:{
  type:'back',
  intro:'Confirm a drainable collection. Incise and drain; do not primarily close the abscess cavity.',
  hotspots:[
    {id:'dome', label:'Fluctuant dome', cx:220, cy:130, r:26, finding:'A 3 cm tender, fluctuant, pointing swelling in the skin/subcutis. Surrounding erythema is limited to the dome. No crepitus, no tracking to the axilla.'}
  ],
  tests:[
    {id:'fluct', kind:'general', label:'Confirm fluctuance and mark the incision line along skin lines', how:'Palpate with two fingers; mark; consider ultrasound if you use it in clinic and the diagnosis is in doubt.', result:'Clearly fluctuant. A simple I&D in clinic is reasonable if you are trained and equipped.', essential:true, abnormal:true},
    {id:'sys', kind:'general', label:'Look for systemic infection and other collections', how:'Pulse, temperature, other skin sites.', result:'Afebrile, well, single lesion.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'iandd', why:'The procedure is incision and drainage. The cavity is not closed with a pretty subcuticular suture.', options:[
    {v:'iandd', t:'Incise and drain, irrigate, dress; do not primarily close the cavity'},
    {v:'primary', t:'Drain then close the cavity primarily with a running subcuticular'},
    {v:'refer', t:'Refer every simple back abscess to theatre under general anaesthesia'},
    {v:'abx-only', t:'Antibiotics only, no drainage, because it is “only 3 cm”'}
  ]},
  tetanus:{correct:'none', why:'Last dose 4 years ago — no booster for this.', options:[
    {v:'none', t:'No tetanus booster'},
    {v:'booster', t:'Booster today'},
    {v:'tig', t:'TIG'}
  ]},
  abx:{correct:'none-if-simple', why:'After adequate drainage of a simple abscess in a healthy host with minimal cellulitis, antibiotics are often not required. Add them if there is substantial cellulitis, systemic features, immunosuppression, or other guideline-based reasons.', options:[
    {v:'none-if-simple', t:'No automatic antibiotic after adequate drainage of this simple abscess'},
    {v:'always', t:'Two weeks of broad antibiotics instead of drainage'},
    {v:'close-abx', t:'Close the cavity and cover with antibiotics'}
  ]}
 },
 procedure:[
  {id:'incise', prompt:'I&D steps:', options:[
    {v:'adeq', t:'Consent, anaesthesia (honest about residual pain), adequate incision along skin lines, break loculations gently, irrigate, dress, safety-net, culture if policy or complexity requires it', ok:true, fb:'Drainage is the treatment. Packing is not automatic for every simple abscess — follow current local guidance.'},
    {v:'stab', t:'A 2 mm stab, no anaesthesia, squeeze, close with 3-0 silk', ok:false, fb:'An inadequate incision and a primary closure of an abscess are both wrong.', wrongClose:true}
  ]}
 ],
 critical:[
  {when:'decision', field:'closure', equals:'primary', msg:'Primary closure of a fresh abscess cavity is the wrong operation in this clinic case.'},
  {when:'decision', field:'closure', equals:'abx-only', msg:'Antibiotics are not a substitute for draining a fluctuant abscess.'}
 ],
 goodIfClosed:'An adequate, kind I&D, no routine primary closure, selective antibiotics, and a review plan.'
},

{id:'ingrown-toenail',
 title:'Ingrown toenail',
 titleAr:'ظفر ناشب',
 setting:'Family medicine procedure room, NGHA Medina',
 badge:'PHC',
 patient:'19-year-old student, painful lateral ingrown left hallux for 3 weeks.',
 stem:'Recurrent spicule, mild granulation, no diabetes, pulses present, no spreading cellulitis or deep collection. He has tried soaks and a wide shoe. He wants a “cut and stitch today”. Last tetanus 8 years ago (school booster), series complete.',
 questions:[
  {id:'vasc', q:'Diabetes, neuropathy, ischaemia, or poor pulses in the foot?', a:'None. A vascular or diabetic toe would change both consent and whether you operate in clinic.', essential:true},
  {id:'inf', q:'Spreading cellulitis, pus under the nail fold, fever?', a:'Local granulation only, no spreading infection today. Acute severe infection may need delay or a different plan.', essential:true},
  {id:'prev', q:'Previous wedge, phenol, or complete avulsion?', a:'No previous surgery. Discuss recurrence and matrixectomy options you are privileged to perform.', essential:true}
 ],
 exam:{
  type:'toenail',
  intro:'Confirm laterality, perfusion, and that a partial wedge is appropriate. A digital block and a careful spicule removal are the procedure — this is not a skin laceration to stitch closed.',
  hotspots:[
    {id:'fold', label:'Lateral nail fold', cx:230, cy:140, r:20, finding:'A lateral ingrown spicule of the left hallux with mild granulation, no deep collection, skin otherwise viable.'}
  ],
  tests:[
    {id:'perf', kind:'perfusion', label:'Toe perfusion and capillary refill (and again after any block or tourniquet)', how:'Colour, refill, compare to the other hallux.', result:'Pink, refill under 2 seconds. You must check again after the block and any tourniquet.', essential:true, abnormal:false},
    {id:'sens', kind:'sensation', label:'Document baseline sensation of the toe', how:'Light touch before the block.', result:'Sensation intact before anaesthesia.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'wedge', why:'Partial nail avulsion / wedge, with or without a matrixectomy if you are trained and privileged, after a digital block. This is not closed like a simple skin lac. Conservative care is an alternative if the patient prefers, but he has already failed simple measures.', options:[
    {v:'wedge', t:'Digital block, partial nail avulsion (wedge), aftercare; matrixectomy only if trained and agreed'},
    {v:'primary', t:'Slice the toe skin and close with 3-0 nylon, leave the spicule'},
    {v:'refer', t:'Refer every simple ingrown toenail to a tertiary centre with no treatment today'},
    {v:'ignore', t:'Reassure and discharge to football in studs this evening'}
  ]},
  tetanus:{correct:'none', why:'Last dose 8 years ago. This is an elective soft-tissue procedure on a clean-ish chronic fold — a booster is not clearly mandated the way a 12-year interval on a dirty wound would be. Many clinicians would not boost today; if your local policy boosts at 10 years only, document the date.', options:[
    {v:'none', t:'No booster required today; document the date'},
    {v:'booster', t:'Mandatory TIG'},
    {v:'tig', t:'TIG plus vaccine'}
  ]},
  abx:{correct:'none', why:'No spreading infection — antibiotics are not a substitute for removing the spicule. If cellulitis were substantial, you would treat and may delay the elective wedge.', options:[
    {v:'none', t:'No automatic antibiotic for this local, non-spreading case'},
    {v:'always', t:'Two weeks of antibiotics instead of removing the spicule'}
  ]}
 },
 procedure:[
  {id:'block', prompt:'Digital block:', options:[
    {v:'plain', t:'Informed consent, ring block with plain lidocaine (adrenaline only if local NGHA policy allows), wait until numb, safe tourniquet if trained, with a time limit, check perfusion after', ok:true, fb:'Policy on adrenaline in digits varies — follow yours and re-check the toe.'},
    {v:'huge', t:'15 mL of 2% lidocaine with no weight check and no wait', ok:false, fb:'Excess volume in a digit plus no wait is unsafe.', last:true}
  ]},
  {id:'spicule', prompt:'The operation itself:', options:[
    {v:'complete', t:'Remove the lateral strip including the buried spicule, curette granulation, phenol matrixectomy only if you are trained, dress, confirm perfusion, aftercare and recurrence advice', ok:true, fb:'The hidden corner of nail is the part that must come out.'},
    {v:'skin-only', t:'Suture the nail fold over the spicule and send him to football', ok:false, fb:'The spicule remains. Recurrence and infection follow.', wrongClose:true}
  ]}
 ],
 critical:[
  {when:'exam-miss', ids:['perf'], msg:'Operating on a toe without documenting perfusion (and re-checking after a tourniquet) is unsafe.'}
 ],
 goodIfClosed:'A numb, well-perfused toe, a complete spicule removal, and honest aftercare.'
},

{id:'sebaceous-cyst',
 title:'Epidermoid (sebaceous) cyst',
 titleAr:'كيسة بشروية (زهمية)',
 setting:'Family medicine clinic, NGHA Medina',
 badge:'PHC',
 patient:'45-year-old woman, a mobile 1.5 cm lump on the upper back, a central punctum, not red today.',
 stem:'It has been present for months and occasionally discharges a thick white material. She wants it “cut out today and stitched”. No fever. Last tetanus 9 years ago.',
 questions:[
  {id:'inflam', q:'Is it currently red, painful, or frankly abscessed?', a:'Not inflamed today. If it were an acute abscess, drainage and delayed elective excision of the wall is often wiser than a messy excision in infected tissue.', essential:true},
  {id:'site', q:'Site, size, and nearby structures? Any suspicion this is not a cyst (lipoma, node, something on the face)?', a:'Upper back, 1.5 cm, mobile, punctum visible — a typical epidermoid cyst. Face or a poorly defined lesion would change consent and referral.', essential:true}
 ],
 exam:{
  type:'cyst',
  intro:'Confirm a mobile cyst with a punctum, not an inflamed abscess and not a suspicious mass. Plan an elective elliptical excision including the punctum.',
  hotspots:[
    {id:'lump', label:'Cyst and punctum', cx:220, cy:130, r:22, finding:'A 1.5 cm mobile subcutaneous cyst with a visible punctum, no fluctuance of pus, no surrounding cellulitis.'}
  ],
  tests:[
    {id:'mobile', kind:'general', label:'Examine mobility, punctum, and the skin lines', how:'Palpate, mark the ellipse along relaxed skin tension lines, including the punctum.', result:'Mobile, typical punctum, suitable for clinic excision if you are trained.', essential:true, abnormal:false},
    {id:'nodes', kind:'general', label:'Any regional lymphadenopathy or red flags for another diagnosis?', how:'A brief look at nearby nodes and the rest of the skin.', result:'No red flags today.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'excise', why:'Elective excision of the intact cyst including the punctum, then layered closure of a small ellipse, is appropriate. This is not an I&D of an abscess today.', options:[
    {v:'excise', t:'Elective elliptical excision including the punctum, try to keep the capsule intact, close in layers'},
    {v:'iandd', t:'Incise and drain it as an abscess and discharge with no plan for the wall'},
    {v:'primary', t:'Unroof only and close under high tension with 2-0 silk'},
    {v:'ignore', t:'Reassure with no procedure and no safety-net, although she wants it out and it is suitable'}
  ]},
  tetanus:{correct:'none', why:'Nine years, elective clean surgery — a booster is not clearly required today (10-year clean-wound convention). Document.', options:[
    {v:'none', t:'No booster today; document the date'},
    {v:'tig', t:'TIG routinely'}
  ]},
  abx:{correct:'none', why:'A clean elective excision does not need prophylactic antibiotics in a healthy host.', options:[
    {v:'none', t:'No prophylactic antibiotic'},
    {v:'always', t:'A week of antibiotics instead of removing the cyst'}
  ]},
  suture:{correct:'absorbable-plus-skin', why:'Often a small deep absorbable and 3-0 or 4-0 skin (or subcuticular) on the back, with a removal plan if non-absorbable skin suture is used (often 7–10 to 14 days on the back).', options:[
    {v:'absorbable-plus-skin', t:'Buried absorbable for the depth if needed, then 3-0 or 4-0 skin or subcuticular'},
    {v:'2-0-tight', t:'A single tight 2-0 silk through the punctum only'}
  ]}
 },
 procedure:[
  {id:'ellipse', prompt:'Intra-operative plan:', options:[
    {v:'intact', t:'Informed consent (scar, recurrence, infection, numbness), ellipse including punctum, dissect the capsule, if it ruptures remove wall thoroughly, haemostasis, layered closure, specimen if policy requires', ok:true, fb:'The punctum and the wall are the parts that prevent a quick recurrence.'},
    {v:'squeeze', t:'Squeeze out the keratin, leave the wall, no closure plan', ok:false, fb:'The wall remains; recurrence is likely.'}
  ]}
 ],
 critical:[],
 goodIfClosed:'A planned small ellipse, an intact (or fully removed) wall, and a tidy layered closure.'
},

{id:'skin-tear',
 title:'Elderly pretibial skin tear',
 titleAr:'تمزق جلد الساق لدى مسن',
 setting:'NGHA Medina emergency / urgent care',
 badge:'ER',
 patient:'82-year-old woman, on aspirin, thin pretibial skin, tripped on a rug 10 hours ago.',
 stem:'A 4 cm flap of paper-thin skin on the right shin, dusky at the tip, some soil from the floor, not a straight incised wound. She is embarrassed and asks you to “pull it tight and stitch it properly”. Last tetanus 15 years ago, series complete. No head injury.',
 questions:[
  {id:'bleed', q:'Anticoagulation or antiplatelet, and is the flap still viable?', a:'Aspirin. The flap tip looks dusky — tight sutures will finish it off. Ask about warfarin, DOACs, and other bleeding risk too.', essential:true},
  {id:'tet', q:'Tetanus and contamination (floor, garden)?', a:'Last dose 15 years ago. Some household soil. This is not a clean minor wound from a tetanus point of view.', essential:true},
  {id:'func', q:'Walking, home support, and other injuries (hip, head)?', a:'She walked in; no other injury apparent, but always look. Follow-up and dressing care are the real challenge.', essential:true}
 ],
 exam:{
  type:'pretibial',
  intro:'Pretibial skin tears in older, thin, antiplatelet patients are dressing and flap-preservation problems, not tight-suture problems.',
  hotspots:[
    {id:'flap', label:'Skin flap', cx:220, cy:140, r:28, finding:'A 4 cm pretibial flap, tip dusky, base still attached, wound edges not robust enough for tension-bearing nylon. Some floor debris in the wound.'}
  ],
  tests:[
    {id:'perf-flap', kind:'perfusion', label:'Look at flap colour and capillary refill in the tip', how:'Is the tip pink or purple/black? Tight sutures on a dusky flap cause necrosis.', result:'The tip is dusky. It may survive with gentle reposition and a dressing, not with a strangulating mattress.', essential:true, abnormal:true},
    {id:'neurovasc', kind:'perfusion', label:'Foot pulses and sensation (and the rest of the leg)', how:'Do not miss a vascular leg or another injury.', result:'Foot is warm, pulses present, no motor deficit.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'conservative', why:'Standard teaching is gentle irrigation, flap realignment without tension (adhesive strips, specialised dressings, or a very conservative suture technique in trained hands), tetanus, and often a wound or elderly-skin pathway. Tight primary closure is harmful.', options:[
    {v:'conservative', t:'Irrigate, realign the flap without tension (strips/dressing or specialist technique), tetanus, dressing clinic / specialist input as needed'},
    {v:'primary', t:'Tight vertical mattress 2-0 nylon until the flap is blanched white'},
    {v:'secondary', t:'Excise the whole flap in clinic and leave a large pretibial defect with no dressing plan'},
    {v:'refer', t:'Referral or specialist dressing input is reasonable if you are not equipped — better than tight nylon'}
  ]},
  tetanus:{correct:'booster', why:'Fifteen years since the last dose, and a soiled skin tear is not a clean minor wound. Give a booster. TIG is not routine after a complete series.', options:[
    {v:'booster', t:'Tetanus booster'},
    {v:'none', t:'No booster'},
    {v:'tig', t:'TIG plus vaccine, series complete'}
  ]},
  abx:{correct:'consider', why:'Not every skin tear needs antibiotics. Consider them if the wound is heavily soiled, already infected, or the host is high-risk — not as a substitute for a dressing plan. Follow local policy.', options:[
    {v:'consider', t:'Antibiotics only if additional infection risk or already infected; the dressing plan is the core'},
    {v:'none-tight', t:'No dressing plan, tight sutures, no review'},
    {v:'weeks', t:'Four weeks of broad antibiotics and tight 2-0 nylon'}
  ]}
 },
 procedure:[
  {id:'gentle', prompt:'Your hands-on plan:', options:[
    {v:'strips', t:'Gentle irrigate, unfold and float the flap back, adhesive strips or a recommended dressing, no blanching, leg elevation, dressing review, tetanus, safety-net', ok:true, fb:'You have given the flap a chance and the patient a plan.'},
    {v:'cinch', t:'Four tight horizontal mattress sutures, flap snow-white', ok:false, fb:'Blanched pretibial flaps necrose. You have created a larger defect.', tight:true}
  ]}
 ],
 critical:[
  {when:'decision', field:'closure', equals:'primary', msg:'Tight suture of a dusky pretibial flap in an 82-year-old is a classic harmful error.'}
 ],
 goodIfClosed:'Gentle, no-tension realignment, tetanus, and a dressing-and-review plan — with referral if your clinic cannot provide that care.'
},

{id:'lip-vermillion',
 title:'Lip laceration crossing the vermillion',
 titleAr:'جرح في الشفة يعبر الحد الأحمر',
 setting:'NGHA Medina emergency department',
 badge:'ER',
 patient:'22-year-old man, punch or fall onto the mouth 5 hours ago (he is consistent that he tripped; no other party injured).',
 stem:'A through-and-through laceration of the upper lip that crosses the vermillion border, 8 mm of step if left untended. Teeth feel intact to him. Last tetanus 4 years ago, series complete. He has a wedding this month and is anxious about the scar.',
 questions:[
  {id:'teeth', q:'Dental injury, loose teeth, malocclusion, intra-oral through-and-through, and tetanus?', a:'Look at the teeth and occlusion. A tooth fragment can hide in the lip. Tetanus: 4 years, series complete.', essential:true},
  {id:'mech', q:'Mechanism — is this an assault, and is there a “fight bite” on a knuckle as well?', a:'He reports a trip. Still examine the hands (a clenched-fist injury can coexist in a different story). No intra-oral broken tooth felt by him — you must look.', essential:true},
  {id:'cosmesis', q:'Tissue loss, and can you see both ends of the vermillion clearly?', a:'No tissue loss, landmarks visible. If the border is destroyed or you cannot align it, refer.', essential:true}
 ],
 exam:{
  type:'lip',
  intro:'The key stitch is the vermillion border. Also examine inside the mouth, the teeth, and the hands.',
  hotspots:[
    {id:'border', label:'Vermillion border', cx:220, cy:150, r:16, finding:'The border is cleanly divided and both ends are identifiable — a key stitch here will make or break the scar.'},
    {id:'mucosa', label:'Intra-oral side', cx:220, cy:175, r:16, finding:'The laceration is through-and-through into the vestibule. Check for a tooth fragment and irrigate both sides.'}
  ],
  tests:[
    {id:'teeth', kind:'general', label:'Inspect teeth, occlusion, and feel the wound for fragments', how:'Look, feel, consider dental referral if a tooth is broken or loose.', result:'Teeth appear intact, occlusion normal, no fragment felt — still irrigate carefully.', essential:true, abnormal:false},
    {id:'hands', kind:'general', label:'Inspect the knuckles (fight-bite check)', how:'A short look at the MCP skin, especially if the story could be a punch.', result:'No knuckle wound today.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'primary', why:'If you are trained: irrigate, anaesthetise, place a key stitch exactly at the vermillion, then layered closure (mucosa, muscle, skin) with fine suture. Refer if tissue loss, a non-alignable border, or you are not confident.', options:[
    {v:'primary', t:'Primary layered closure with a key stitch exactly at the vermillion, if you are trained'},
    {v:'refer', t:'Refer because you cannot confidently align the border (also acceptable — do not guess)'},
    {v:'secondary', t:'Leave the vermillion stepped to granulate'},
    {v:'delayed', t:'Glue the vermillion edge without irrigation or alignment'}
  ]},
  tetanus:{correct:'none', why:'Four years, complete series, relatively clean incised wound — no booster. If the wound were dirty and >5 years, you would boost.', options:[
    {v:'none', t:'No booster today'},
    {v:'booster', t:'Booster anyway'},
    {v:'tig', t:'TIG'}
  ]},
  abx:{correct:'consider', why:'Through-and-through oral wounds often receive antibiotic consideration in local protocols (oral flora). This is a maybe, not a substitute for washout and a key stitch. Follow NGHA policy.', options:[
    {v:'consider', t:'Follow local policy on short prophylaxis for through-and-through lip wounds; irrigation still comes first'},
    {v:'none-dirty', t:'No irrigation, no alignment, no follow-up'},
    {v:'weeks', t:'A month of intravenous antibiotics in clinic instead of closure'}
  ]},
  suture:{correct:'fine-key', why:'Fine absorbable on mucosa/muscle, 5-0 or 6-0 nylon or equivalent on skin, first stitch at the vermillion. 3-0 silk across the border is crude.', options:[
    {v:'fine-key', t:'Key stitch at the vermillion, then layered fine sutures'},
    {v:'3-0-skin-only', t:'A single 3-0 silk in the skin, ignore mucosa and muscle'}
  ]}
 },
 procedure:[
  {id:'key', prompt:'The first stitch:', options:[
    {v:'border', t:'After irrigation and anaesthesia, place the key stitch that exactly restores the vermillion line, then close layers, check from the front, give aftercare and an early review for a facial wound', ok:true, fb:'Get the border right first. Everything else is secondary.'},
    {v:'away', t:'Start 1 cm away from the border so it can “find itself”, with a tight blanching bite', ok:false, fb:'A stepped vermillion is very visible, and blanching harms the lip edge.', tight:true}
  ]}
 ],
 critical:[
  {when:'exam-miss', ids:['teeth'], msg:'A lip wound is not finished until the teeth and the inside of the mouth have been looked at.'},
  {when:'decision', field:'suture', equals:'3-0-skin-only', msg:'Ignoring the vermillion and the deep layers produces a poor, weak scar.'}
 ],
 goodIfClosed:'A perfectly aligned vermillion, a layered close, and honest scar advice before the wedding.'
},

{id:'lid-referral',
 title:'Lower-lid laceration crossing the lid margin',
 titleAr:'جرح في الجفن السفلي يعبر الحافة',
 setting:'NGHA Medina emergency department',
 badge:'ER',
 patient:'34-year-old woman, a dog jumped and scratched her left eye area 2 hours ago.',
 stem:'A through-and-through cut of the medial lower lid that clearly crosses the lid margin, close to the punctum. The globe looks white and she can see, but she is photophobic. Last tetanus 6 years ago. She asks you to “put one stitch in so it stops bleeding”.',
 questions:[
  {id:'eye', q:'Vision, diplopia, photophobia, a foreign body sensation, mechanism (claw vs bite)?', a:'Vision is subjectively normal, some photophobia. A claw can also abrade the cornea — the eye itself must be considered, and the lid margin plus the lacrimal punctum/canaliculi are specialist territory.', essential:true},
  {id:'animal', q:'The dog — pet, vaccination, provoked, observable? Tetanus?', a:'Family pet, available, vaccinated as reported. Tetanus last dose 6 years ago. Rabies risk follows MOH rules; the lid anatomy is still the reason to refer.', essential:true}
 ],
 exam:{
  type:'eyelid',
  intro:'Do not improvise a lid-margin or canalicular repair. Check vision, the globe, and then refer. A poorly placed stitch notches the lid and can harm the eye or the tear duct.',
  hotspots:[
    {id:'margin', label:'Lid margin and punctum', cx:200, cy:150, r:18, finding:'The cut crosses the margin of the medial lower lid, very close to the punctum. This is not a simple skin lac of the cheek.'},
    {id:'globe', label:'Globe', cx:220, cy:145, r:14, finding:'The globe is not obviously perforated on a first look, but she is photophobic. She needs an eye-trained exam (fluorescein, anterior chamber) — not a rushed skin stitch.'}
  ],
  tests:[
    {id:'vis', kind:'general', label:'Visual acuity (each eye) and a careful look at the globe', how:'Use a chart if you have one; ask about diplopia; do not force the lid if you suspect an open globe.', result:'Gross acuity seems preserved, but photophobia and a lid-margin cut mean this leaves your procedure room for ophthalmology / plastics with eye cover.', essential:true, abnormal:true},
    {id:'extra', kind:'general', label:'Extra-ocular movements and pupillary look if safe', how:'Gentle. Stop if this might be an open globe.', result:'Movements appear full; this still does not make you the lid surgeon tonight.', essential:true, abnormal:false}
  ]
 },
 decision:{
  closure:{correct:'refer', why:'Lid-margin and possible lacrimal-canaliculi injuries are referred. Shield the eye if a globe injury is possible, do not put a pressure dressing on a possible open globe, and do not place a “quick” margin stitch.', options:[
    {v:'refer', t:'Urgent ophthalmology / plastic referral. Do not close the margin in FM clinic. Protect the eye as indicated'},
    {v:'primary', t:'One tight 4-0 mattress through the margin and discharge'},
    {v:'delayed', t:'Glue the lashes together and review in a month'},
    {v:'secondary', t:'Leave it without referral or advice'}
  ]},
  tetanus:{correct:'booster', why:'Six years, and this is not a clean minor wound (animal claw, not a tidy incised paper cut). Booster at 5 years for “other” wounds. TIG not routine if the series is complete. Add a rabies-risk assessment as per MOH.', options:[
    {v:'booster', t:'Tetanus booster, plus MOH-guided rabies risk assessment'},
    {v:'none', t:'No booster and no referral'},
    {v:'tig', t:'TIG plus vaccine solely because the series is complete'}
  ]},
  abx:{correct:'with-team', why:'An animal claw near the eye will often receive antibiotics and specialist advice. Do not let a prescription replace the referral.', options:[
    {v:'with-team', t:'Antibiotics as agreed with the receiving eye/plastics team, after referral is arranged'},
    {v:'none-home', t:'No referral, no antibiotics, one stitch, home'},
    {v:'only-abx', t:'Antibiotics instead of seeing an eye surgeon'}
  ]}
 },
 procedure:[
  {id:'dont', prompt:'What is your procedure tonight?', options:[
    {v:'refer', t:'Protect the globe as indicated, control bleeding with gentle pressure on the skin (not on a suspected open globe), document vision, urgent referral, tetanus, animal-risk documentation — no margin suture', ok:true, fb:'Knowing when not to stitch is the skill.'},
    {v:'stitch', t:'A tight mattress through the lid margin and punctum, then discharge', ok:false, fb:'A notched lid, a damaged canaliculus, or a missed globe injury can follow.', wrongClose:true}
  ]}
 ],
 critical:[
  {when:'decision', field:'closure', equals:'primary', msg:'Closing a lid-margin / punctal injury in a family-medicine clinic is a critical miss.'},
  {when:'exam-miss', ids:['vis'], msg:'You did not document vision in an eyelid and possible globe injury.'}
 ],
 goodIfClosed:'A documented acuity, a protected eye, and a fast, appropriate referral.'
}

];
A.CASE_BY_ID = {};
A.CASES.forEach(function(c){ A.CASE_BY_ID[c.id]=c; });
})();

/* Optional Arabic stems / setting / teaching lines (key clinical text). */
(function(){
const A = window.APP = window.APP || {};
const ar = {
  'knife-finger': {
    patientAr:'طباخ، 32 سنة، أيمن، يعمل في مطعم.',
    settingAr:'غرفة الإجراءات، طب الأسرة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'قبل 90 دقيقة كان يقطع خضاراً وانزلقت السكين إلى الجانب الكعبري للسبابة اليسرى فوق السلامى الوسطى. لفّ الجرح بقماش نظيف. لا يتناول مضادات تخثر. آخر تعزيز للكزاز قبل 7 سنوات بعد سلسلة طفولة مكتملة.',
    teachingAr:'إذا اكتمل الفحص وكان الجرح نظيفاً، إغلاق أنيق بخيط نايلون 5-0 مع رفع اليد وإزالة القطب خلال 10–14 يوماً مناسب لهذا السياق في الرعاية الأولية.'
  },
  'child-forehead': {
    patientAr:'طفل 4 سنوات، سليم عموماً، مع والدته.',
    settingAr:'حجرة الأطفال، الطوارئ / الرعاية العاجلة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'تعثّر في غرفة الجلوس قبل نحو 3 ساعات واصطدمت جبهته بحافة طاولة. بكى ثم هدأ، دون فقدان وعي أو قيء. جرح خطي 1.4 سم في منتصف الجبهة، لا يصل إلى الحاجب أو منبت الشعر. آخر تطعيم كزاز ضمن جدول الطفولة.',
    teachingAr:'إغلاق هادئ بعد تخدير جيد بخيط رفيع أو لاصق مناسب، مع نصائح إصابة الرأس ومراجعة مبكرة، يمثل رعاية جيدة في هذا السياق.'
  },
  'scalp-lac': {
    patientAr:'رجل 41 سنة، انزلق في الحمّام قبل ساعتين.',
    settingAr:'قسم الطوارئ، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'اصطدم فروة الرأس الجدارية اليمنى بحافة الحوض. نزف غزير توقف بمنشفة. لا فقدان وعي ولا قيء، ولا مضادات تخثر. آخر جرعة كزاز قبل 12 سنة، والسلسلة مكتملة. الجرح تحت الشعر وطوله نحو 4 سم.',
    teachingAr:'فحص مكتمل، غسل، إغلاق جيد لفروة الرأس مع إيقاف النزف، وتعزيز كزاز، هو التعليم المعتاد لهذه الإصابة المعزولة.'
  },
  'dog-bite': {
    patientAr:'امرأة 24 سنة، عضّها كلب الجيران قبل 3 ساعات.',
    settingAr:'قسم الطوارئ، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'كلب أليف متوسط الحجم، عادةً مطعّم، عضّ ظاهر الساعد الأيسر عندما مدت يدها فوق السياج. يوجد ثقبان وتمزق مشرشر 2 سم. هي سليمة، آخر كزاز قبل 3 سنوات والسلسلة مكتملة. الكلب محجوز ويمكن مراقبته.',
    teachingAr:'غسل وافٍ، عدم الإغلاق المحكم للثقوب، توثيق قرار الكزاز وخطر الكلب، ووقاية بالمضاد وفق أسلوب IDSA، مع مراجعة مبكرة.'
  },
  'cat-bite': {
    patientAr:'رجل 51 سنة لديه قط منزلي. سكري نوع 2 مضبوط.',
    settingAr:'قسم الطوارئ، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'عضّه القط في ظاهر اليد اليمنى فوق مفصل سنعي سلامي للأصبع الثالث قبل 4 ساعات. ثقبان صغيران يبدوان «بسيطين». يستطيع قبض يده لكنها متصلبة. آخر كزاز قبل 6 سنوات، السلسلة مكتملة. يطلب خياطة الثقوب «كي لا تتسخ».',
    teachingAr:'إبقاء الجرح مفتوحاً، غسل، وقاية بالمضاد، تعزيز كزاز، الانتباه لخطر المفصل، ومراجعة مبكرة — أو التحويل في نفس اليوم إن لزم.'
  },
  'glass-hand': {
    patientAr:'نجّار 29 سنة، أيمن.',
    settingAr:'قسم الطوارئ، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'تكسّر زجاج في الحوض قبل ساعتين. جرح قطعي 3 سم في الوجه الراحي للبنصر الأيمن، proximal لطّية السلامى القريبة (المنطقة 2). يقول إن الحركة «ضعيفة». آخر كزاز قبل سنتين. يريد خياطة سريعة ليعود للعمل غداً.',
    teachingAr:'فحص دقيق يكشف إصابة الوتر العميق، وتحويل في نفس اليوم مع توثيق حالة الأعصاب، رعاية طارئة ممتازة حتى دون خياطة الجلد.'
  },
  'diabetic-foot': {
    patientAr:'رجل 63 سنة، سكري نوع 2، اعتلال أعصاب، وثفَن أخمصي سابق.',
    settingAr:'عيادة طب الأسرة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'لاحظ جرحاً أخمصياً غير مؤلم تحت رأس المشط الأول الأيمن «منذ أيام». يوجد تنخّر رخو وثفَن محيط، دون خراج كبير اليوم. يريد خياطته «كي يلتئم قبل الجمعة». السكر التراكمي 9.2% الشهر الماضي. النبضات pedis غير واضحة بفحص سريع.',
    teachingAr:'اعتبار هذا قرحة قدم سكرية لا جرحاً عادياً، وبدء المسار الصحيح، هو المكسب التعليمي.'
  },
  'back-abscess': {
    patientAr:'رجل 36 سنة، سليم عموماً، تورم مؤلم فوق لوح الكتف الأيمن منذ 4 أيام.',
    settingAr:'عيادة طب الأسرة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'تورم أحمر متموج قطره 3 سم، دون حمى ودون التهاب نسيج خلوي واسع، ولا سكري. يطلب «خياطته بعد العصر». آخر كزاز قبل 4 سنوات.',
    teachingAr:'شق وتصريف وافٍ ولطيف، دون إغلاق أولي روتيني، ومضاد انتقائي، وخطة مراجعة.'
  },
  'ingrown-toenail': {
    patientAr:'طالب 19 سنة، ظفر إبهام أيسر جانبي ناشب ومؤلم منذ 3 أسابيع.',
    settingAr:'غرفة الإجراءات، طب الأسرة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'شوكة متكررة مع تبارز خفيف، لا سكري، النبضات موجودة، دون التهاب منتشر أو تجمّع عميق. جرّب النقع وحذاءً واسعاً. يريد «قصاً وخياطة اليوم». آخر كزاز قبل 8 سنوات (تعزيز مدرسي)، السلسلة مكتملة.',
    teachingAr:'إصبع مخدّر جيد الإرواء، إزالة كاملة للشوكة، وإرشادات صادقة بعد الإجراء.'
  },
  'sebaceous-cyst': {
    patientAr:'امرأة 45 سنة، كتلة متحركة 1.5 سم في أعلى الظهر مع فوهة مركزية، غير محمرة اليوم.',
    settingAr:'عيادة طب الأسرة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'موجودة منذ أشهر وتفرز أحياناً مادة بيضاء كثيفة. تريد «استئصالها اليوم وخياطتها». لا حمى. آخر كزاز قبل 9 سنوات.',
    teachingAr:'قطع بيضوي صغير مخطط، جدار سليم أو مستأصل بالكامل، وإغلاق طبقي أنيق.'
  },
  'skin-tear': {
    patientAr:'امرأة 82 سنة، تتناول أسبرين، جلد الظنبوب رقيق، تعثرت في سجادة قبل 10 ساعات.',
    settingAr:'الطوارئ / الرعاية العاجلة، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'طية جلد رقيق جداً طولها 4 سم على الساق اليمنى، طرفها مُزرق، مع بعض التراب، وليست جرحاً قطعياً مستقيماً. تطلب «شده وخياطته بإحكام». آخر كزاز قبل 15 سنة، السلسلة مكتملة. لا إصابة رأس.',
    teachingAr:'إعادة محاذاة لطيفة دون شد، كزاز، وخطة ضماد ومراجعة — مع التحويل إن لم تتوفر هذه الرعاية في العيادة.'
  },
  'lip-vermillion': {
    patientAr:'شاب 22 سنة، سقوط على الفم قبل 5 ساعات (روايته متسقة؛ لا طرف آخر مصاب).',
    settingAr:'قسم الطوارئ، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'جرح نافذ في الشفة العليا يعبر الحد الأحمر، مع تفاوت 8 مم إن تُرك. الأسنان تبدو سليمة حسب إحساسه. آخر كزاز قبل 4 سنوات. لديه زفاف هذا الشهر ويقلق من الندبة.',
    teachingAr:'محاذاة دقيقة للحد الأحمر، إغلاق طبقي، ونصيحة صادقة عن الندبة قبل الزفاف.'
  },
  'lid-referral': {
    patientAr:'امرأة 34 سنة، قفز كلب وخدش محيط العين اليسرى قبل ساعتين.',
    settingAr:'قسم الطوارئ، الشؤون الصحية بالحرس الوطني – المدينة',
    stemAr:'جرح نافذ في الجفن السفلي الإنسي يعبر حافة الجفن قرب النقطة الدمعية. المقلة تبدو بيضاء وتبصر، لكنها تتحسس الضوء. آخر كزاز قبل 6 سنوات. تطلب «غرزة واحدة لإيقاف النزف».',
    teachingAr:'توثيق حدة الإبصار، حماية العين، وتحويل سريع ومناسب.'
  }
};
(A.CASES||[]).forEach(function(c){
  const x = ar[c.id];
  if(!x) return;
  Object.keys(x).forEach(function(k){ c[k]=x[k]; });
});
})();
