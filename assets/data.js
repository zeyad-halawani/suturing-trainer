/* Clinical teaching content (English). UI labels are translated via i18n. */
(function(){
const A = window.APP = window.APP || {};
A.DATA = {};

A.DATA.modules = [
  {id:'home', tab:'tabHome', hash:'home'},
  {id:'cases', tab:'tabCases', hash:'cases'},
  {id:'instruments', tab:'tabInst', hash:'instruments'},
  {id:'knots', tab:'tabKnots', hash:'knots'},
  {id:'stitches', tab:'tabStitch', hash:'stitches'},
  {id:'wound', tab:'tabWound', hash:'wound'},
  {id:'checklists', tab:'tabCheck', hash:'checklists'},
  {id:'practice', tab:'tabPractice', hash:'practice'},
  {id:'quiz', tab:'tabQuiz', hash:'quiz'},
  {id:'about', tab:'tabAbout', hash:'about'}
];

A.DATA.instruments = [
  {id:'holder', title:'Needle holder (needle driver)',
   points:[
    'Common patterns: Mayo-Hegar (general skin work); Olsen-Hegar (jaws plus built-in suture scissors — convenient but easier to cut the suture by accident); Castroviejo (fine, typically spring-handled, for eyelids and delicate work).',
    'Grasp the needle about one-third of the way from the swage (the end that holds the suture), not at the tip and not on the swage itself. The needle should sit in the jaws so the tip points in the intended direction of travel.',
    'A common grip is to place the thumb and ring finger in the rings, index finger supporting the shaft, and to close the ratchet just enough to hold the needle securely. Palming the instrument is used by some operators for tighter turns — learn both under supervision.',
    'Drive the needle with a pronation/supination arc that follows the needle curve. Pushing the needle in a straight line bends or breaks it and tears tissue.',
    'Do not use the needle holder as a pair of pliers on skin or as a substitute for scissors (except the dedicated scissors on an Olsen-Hegar, used deliberately).'
   ]},
  {id:'forceps', title:'Forceps (tissue forceps)',
   points:[
    'Toothed Adson forceps are commonly used for skin: the teeth give a secure hold with less crush than a tight smooth pinch. Smooth (non-toothed) forceps are preferred for delicate or friable tissue and for handling suture, not for gripping skin under tension.',
    'Hold like a pencil, not in a fist. Stabilise the skin edge while the needle enters and exits; follow the needle out rather than stabbing blindly.',
    'Lift, do not crush. Repeated clamping of the same dermal edge macerates tissue and impairs healing.',
    'Skin hooks or a fine hook can retract an edge when even forceps pressure is too much (eyelid, flap, or thin skin).'
   ]},
  {id:'scissors', title:'Scissors',
   points:[
    'Suture (stitch-cutting) scissors or Iris scissors are used to cut suture. Mayo scissors are for heavier tissue. Metzenbaum scissors are for soft-tissue dissection — they are not the usual tool for cutting suture.',
    'When cutting suture after a knot, use a controlled slide-down-and-cut so that tails are a consistent length (often about 3-5 mm for skin nylon; follow local teaching and material). Leave a slightly longer tail on a monofilament knot if the material is springy and may unravel.',
    'When removing sutures, lift the knot with forceps and cut close to the skin under the knot so that the least length of contaminated suture is pulled through the track.',
    'Tips stay in view. Palming the ring handles improves control for many operators once the basic grip is secure.'
   ]}
];

A.DATA.materials = {
  intro:'Suture choice is a balance of tensile strength, handling, tissue reactivity, infection risk, and how long support is needed. Brand names below are examples of common materials, not product endorsements. Always check the package and local formulary.',
  groups:[
    {id:'abs-braid', title:'Absorbable, braided',
     items:[
      {name:'Polyglactin 910 (e.g. Vicryl)', note:'Braided, coated. Holds strength for around 2-3 weeks and is typically absorbed over about 8-10 weeks (exact profiles are product-specific). Common for deep dermal and mucosal approximation. Braided materials can wick fluid; handle with care in contaminated fields.'},
      {name:'Polyglycolic acid (historically e.g. Dexon)', note:'Braided absorbable; similar teaching role to polyglactin. Check the specific product chart for strength-loss and absorption times.'}
     ]},
    {id:'abs-mono', title:'Absorbable, monofilament',
     items:[
      {name:'Poliglecaprone 25 (e.g. Monocryl)', note:'Smooth monofilament, low reactivity, comfortable for subcuticular and some dermal work. Loses strength relatively quickly (often largely gone by about 2-3 weeks — confirm on the package insert).'},
      {name:'Polydioxanone (e.g. PDS)', note:'Monofilament with longer strength retention (often many weeks). Used when longer support is wanted (fascia in some settings, some deeper closures). Stiffer handling than poliglecaprone.'},
      {name:'Plain or chromic surgical gut', note:'Natural absorbable. Chromic is treated to last longer than plain gut. More tissue reactivity than modern synthetics. Still used in some mucosal and paediatric settings; follow local practice.'}
     ]},
    {id:'non-mono', title:'Non-absorbable, monofilament',
     items:[
      {name:'Nylon (e.g. Ethilon)', note:'Workhorse skin suture. Memory (springiness) means extra throws are often used so the knot does not loosen. Relatively low reactivity.'},
      {name:'Polypropylene (e.g. Prolene)', note:'Very low reactivity, slippery, also has memory. Useful where a permanent monofilament is wanted, including some subcuticular work.'}
     ]},
    {id:'non-braid', title:'Non-absorbable, braided',
     items:[
      {name:'Silk', note:'Excellent handling and knot security, but more inflammatory and can harbour bacteria. Largely replaced for skin by monofilament synthetics; still seen for some mucosal or temporary uses depending on setting.'},
      {name:'Polyester', note:'Strong braided non-absorbable; more a surgical than a typical walk-in laceration material.'}
     ]}
  ],
  sizeIntro:'USP sizes: a larger number after the hyphen means a thinner suture (5-0 is thinner than 3-0). The ranges below are typical starting points from standard procedure texts, not rigid rules. Choose by skin thickness, tension, and cosmetic need, and follow your supervisor and local protocol.',
  sizes:[
    {site:'Eyelid, fine facial skin', size:'6-0 or 7-0 nylon (or equivalent monofilament)', note:'Delicate skin; early removal.'},
    {site:'Face (other)', size:'5-0 or 6-0 nylon', note:'Cosmesis is a priority; small, evenly spaced bites.'},
    {site:'Neck', size:'5-0 (sometimes 4-0)', note:'Balance of cosmetics and tension.'},
    {site:'Scalp', size:'3-0 or 4-0 nylon, or staples', note:'Thick skin, bleeds freely; hair-parting and haemostasis matter.'},
    {site:'Trunk', size:'3-0 or 4-0', note:'Deeper dermal absorbable often used to take tension off the skin suture.'},
    {site:'Upper extremity', size:'4-0 (5-0 on the dorsum of the hand)', note:'Watch tendon function and bite injuries.'},
    {site:'Hand, fingers (skin)', size:'5-0 (sometimes 4-0)', note:'Refer if tendon, nerve, joint or nail-bed injury is suspected.'},
    {site:'Lower extremity', size:'3-0 or 4-0', note:'Higher tension; often longer support and later removal.'},
    {site:'Palms, soles, over joints', size:'3-0 or 4-0', note:'Thick skin and motion; delayed removal is typical.'},
    {site:'Oral mucosa', size:'4-0 or 5-0 absorbable', note:'Patients will not usually return for removal of rapidly absorbing suture.'},
    {site:'Deep dermis', size:'3-0 to 5-0 absorbable (often polyglactin or poliglecaprone)', note:'Buried knots; take tension off the epidermis.'}
  ],
  needles:[
    {name:'Reverse cutting', text:'The cutting edge is on the outer (convex) curvature. This is the usual skin needle: it cuts a path through dermis but is less likely to cut out toward the wound edge than a conventional cutting needle.'},
    {name:'Conventional cutting', text:'The cutting edge is on the inner (concave) curvature. Theoretically higher risk of cutting out toward the wound. Less often chosen for skin than reverse cutting.'},
    {name:'Taper (round-bodied)', text:'Spreads rather than cuts tissue. Used for fascia, muscle, subcutaneous soft tissue, vessels and bowel — not for intact epidermis, which it does not pierce easily.'},
    {name:'Curve and size', text:'A 3/8-circle needle is common for skin. A 1/2-circle is useful in deeper or more confined spaces. Match needle size to the suture and the site; a needle that is too large leaves an oversized hole.'}
  ],
  removalIntro:'Typical textbook ranges for uncomplicated, non-infected wounds in healthy patients. Tension, site, age, medications (for example corticosteroids), diabetes, and how the wound looks on the day all modify timing. Some operators remove facial sutures earlier and support the wound with adhesive strips. Follow local protocol.',
  removal:[
    {site:'Eyelid', days:'About 3 days (often 3-5)'},
    {site:'Face', days:'About 3-5 days'},
    {site:'Neck', days:'About 5-7 days'},
    {site:'Scalp', days:'About 7-10 days'},
    {site:'Trunk, upper extremity', days:'About 7-10 days'},
    {site:'Lower extremity', days:'About 10-14 days'},
    {site:'Over joints, back, palms, soles', days:'About 10-14 days (sometimes 14)'},
    {site:'Mucosa (absorbable)', days:'Usually left to dissolve; review if they persist or irritate'}
  ],
  sources:'Ranges synthesised from standard procedure references such as Roberts and Hedges Clinical Procedures in Emergency Medicine and Pfenninger and Fowler Procedures for Primary Care. Individual editions differ slightly; treat these as typical ranges, not a local policy.'
};

A.DATA.knots = [
  {id:'instrument', title:'Instrument tie (square knot)', titleAr:'الربط بالآلة (عقدة مربعة)',
   blurb:'The everyday skin-suture knot. Two opposite throws make a square (reef) knot; a granny knot (throws in the same direction) slips.',
   anim:'instrumentTie',
   steps:[
    {title:'Set up', titleAr:'التحضير', text:'The suture has been passed. Keep a short working end and a long end (still attached to the needle, or already cut if you prefer). Needle holder in the dominant hand; long strand in the other.'},
    {title:'Place the holder', titleAr:'وضع حامل الإبرة', text:'Lay the needle holder across the wound, above the short end. The first wrap will go around the closed jaws.'},
    {title:'Wrap once', titleAr:'لفة واحدة', text:'Wrap the long strand once around the needle holder (twice for a surgeon knot — see that module). Be consistent so the next throw can be reversed.'},
    {title:'Grasp the short end', titleAr:'امسك الطرف القصير', text:'Open the jaws, grasp the tip of the short end, and pull it through the loop.'},
    {title:'Lay the first throw', titleAr:'وضع الرمية الأولى', text:'Pull the hands in opposite directions, down toward the tissue, so the throw lies flat. Do not pull up into an air knot away from the skin. Equal tension: approximate, do not strangle.'},
    {title:'Reverse the wrap', titleAr:'اعكس اتجاه اللف', text:'For a square knot the second wrap must go in the opposite direction to the first. If both wraps go the same way you will throw a granny knot, which slips.'},
    {title:'Second throw', titleAr:'الرمية الثانية', text:'Grasp the short end again, pull through, and cinch the square knot down onto the first throw.'},
    {title:'Extra throws and cut', titleAr:'رميات إضافية والقص', text:'Add a third (and for monofilament often a fourth) throw for security, still alternating direction. Cut tails to a consistent length. Check that the knot sits to one side of the wound, not on the incision line.'}
   ],
   pitfalls:['Granny knot (same-direction throws) — slips under load.','Air knot — throw locked before it reaches the tissue; edges still gape. Cut and start again.','Uneven tension or lifting up while tightening.','Cutting tails too short on a springy monofilament.']
  },
  {id:'surgeons', title:'Surgeon knot (instrument)', titleAr:'عقدة الجراح (بالآلة)',
   blurb:'The first throw is a double wrap. Friction helps the first throw hold while you place the second, which is useful under slight tension. It is still finished with opposite (square) throws.',
   anim:'surgeonsTie',
   steps:[
    {title:'Set up as for an instrument tie', titleAr:'التحضير كما في الربط بالآلة', text:'Short and long ends identified; needle holder across the wound.'},
    {title:'Double wrap', titleAr:'لفة مزدوجة', text:'Wrap the long strand twice around the needle holder. This is the defining first throw of a surgeon knot (Ashley 461).'},
    {title:'Grasp and pull through', titleAr:'امسك واسحب', text:'Grasp the short end and pull it through both loops. Lay this double throw flat down to the tissue. The extra friction should hold approximation better than a single throw.'},
    {title:'Opposite single throw', titleAr:'رمية مفردة معاكسة', text:'The next throw is a single wrap in the opposite direction, to lock a square configuration — not another double wrap in the same direction.'},
    {title:'Further square throws', titleAr:'رميات مربعة إضافية', text:'Add further alternating single throws as you would for a square knot, then cut tails.'}
   ],
   pitfalls:['Finishing with same-direction throws (granny on top of a surgeon first throw).','Relying on the double throw alone without a proper locking throw.','Using a surgeon knot to force together edges that need a deep dermal stitch or undermining instead.']
  },
  {id:'twohand', title:'Two-hand square knot', titleAr:'العقدة المربعة باليدين',
   blurb:'The foundation hand-tie. Right-over-left, then left-over-right (or the reverse) so the knot is square. Used for ligatures and when an instrument tie is awkward.',
   anim:'twoHand',
   steps:[
    {title:'Hold the ends', titleAr:'امسك الطرفين', text:'One end in each hand. Keep some tension on both strands so the wound or vessel does not gape.'},
    {title:'First half-knot', titleAr:'نصف العقدة الأولى', text:'Cross the ends (for example right over left) and wrap to form a half-knot. Tighten down to the tissue with opposite, equal pull, hands moving apart parallel to the wound.'},
    {title:'Second half-knot, opposite way', titleAr:'النصف الثاني بالاتجاه المعاكس', text:'Now left over right (the opposite cross to the first). Tighten again with opposite pull. The completed knot should sit flat, with both standing parts exiting on the same side of their throw (a square look).'},
    {title:'Additional throws', titleAr:'رميات إضافية', text:'Repeat opposite throws for security. Watch the knot: if it twists into a granny, start that throw again.'}
   ],
   pitfalls:['Hands moving in the same direction, producing a slip or granny.','Crossing the wrists inconsistently.','Cinching in the air rather than down at the tissue.']
  },
  {id:'onehand', title:'One-hand square knot', titleAr:'العقدة المربعة بيد واحدة',
   blurb:'One hand forms the loops while the other maintains tension. Faster once learned; easier to throw a granny if direction is not reversed.',
   anim:'oneHand',
   steps:[
    {title:'Park one end', titleAr:'ثبت طرفا', text:'The held strand stays under steady tension in one hand. The working hand will throw loops around that strand.'},
    {title:'Hook and roll the first throw', titleAr:'اصنع الرمية الأولى', text:'With the index or middle finger, hook the working end around the held strand and roll it through to make a half-knot. Lay it down to the tissue.'},
    {title:'Reverse for the second throw', titleAr:'اعكس للرمية الثانية', text:'The second throw must be formed in the opposite direction (a different finger hook, or push versus pull, depending on the school you were taught).'},
    {title:'Cinch square and repeat', titleAr:'شد بشكل مربع وكرر', text:'Tighten with opposite pull. Add throws, still reversing. Practise slowly until the reversal is automatic.'}
   ],
   pitfalls:['Repeating the same one-hand flick, which produces a chain of half-hitches or a granny.','Losing the held-strand tension so the first throw loosens.']
  },
  {id:'slip', title:'Sliding (slip) knot', titleAr:'عقدة منزلقة',
   blurb:'Half-hitches that can be slid down to the tissue and then locked. Useful when you need to seat a knot in a deeper field. Illustrated with a public-domain step sequence by Werneuchen.',
   anim:'slipFrames',
   steps:[
    {title:'Form the first hitch', titleAr:'كون الحلقة الأولى', text:'Wrap the working (blue) end around the standing (red) part to start a slidable hitch.'},
    {title:'Add a second hitch', titleAr:'اضف نصف عقدة ثانية', text:'A second wrap on the same standing part lets the knot slide as a unit when you push it down.'},
    {title:'Slide to the tissue', titleAr:'ازلق نحو النسيج', text:'Advance the knot down the standing part toward the wound, keeping control of both ends.'},
    {title:'Approximate the edges', titleAr:'قارب حواف الجرح', text:'Slide until the edges meet under controlled tension — not blanched, not gaping.'},
    {title:'Lock the knot', titleAr:'اقفل العقدة', text:'Pull the ends in opposite directions (or add an opposite square throw) so the hitch converts to a locked knot and will not slip back.'}
   ],
   pitfalls:['Leaving a slip knot unlocked — it can loosen.','Over-tightening while sliding, which strangulates skin or a vessel.']
  }
];

A.DATA.knotGallery = [
  {file:'chirurgenknoten-01.svg', title:'Square (reef) knot', good:true, cap:'A square (Kreuzknoten) knot laid down to the tissue. This is the intended finished form of ordinary instrument and hand ties — throws in opposite directions. Public domain, Werneuchen, Wikimedia Commons.'},
  {file:'chirurgenknoten-04.svg', title:'First half of a surgeon knot', good:true, cap:'The first (double-wrap) throw of a surgeon knot, which adds friction to hold approximation. Public domain, Werneuchen, Wikimedia Commons.'},
  {file:'chirurgenknoten-07.svg', title:'Surgeon knot', good:true, cap:'Completed surgeon knot (double first throw plus opposite throw). Public domain, Werneuchen, Wikimedia Commons.'},
  {file:'chirurgenknoten-11.svg', title:'Surgeon knot plus an extra square throw', good:true, cap:'Surgeon knot secured with an additional square throw. Public domain, Werneuchen, Wikimedia Commons.'},
  {file:'chirurgenknoten-02.svg', title:'Air knot (pitfall)', good:false, cap:'Luftknoten: the knot is already locked but the edges still gape. It will not cinch further — cut it out and start again. Public domain, Werneuchen, Wikimedia Commons.'},
  {file:'chirurgenknoten-12.svg', title:'Granny knot (pitfall)', good:false, cap:'Altweiberknoten (granny): throws in the same direction. This configuration slips under load. Public domain, Werneuchen, Wikimedia Commons.'}
];

A.DATA.eversionFrames = [
  {file:'rueckstichnaht-02.svg', title:'Everted edges (desired for skin)', good:true, cap:'Slight eversion of skin edges so that, as the wound settles, the scar lies flat. Public domain, Werneuchen (ausgestulpte Wundnaht).'},
  {file:'rueckstichnaht-05.svg', title:'Inverted edges (pitfall)', good:false, cap:'Inverted (eingestulpte) closure buries epidermis and heals with a depressed scar. Public domain, Werneuchen.'},
  {file:'rueckstichnaht-03.svg', title:'Knot off the wound line', good:true, cap:'Knot sits to the side, not directly on the incision. Public domain, Werneuchen.'},
  {file:'rueckstichnaht-04.svg', title:'Knot on the wound line (less ideal)', good:false, cap:'Knot lying directly over the wound. Public domain, Werneuchen.'},
  {file:'rueckstichnaht-01.svg', title:'Vertical mattress, cross-section', good:true, cap:'Vertical mattress (vertikale Ruckstichnaht, Donati-type) in cross-section: far-far deep, near-near shallow, which everts. Public domain, Werneuchen.'},
  {file:'rueckstichnaht-06.svg', title:'Horizontal mattress, surface', good:true, cap:'Horizontal mattress (horizontale Ruckstichnaht) from the surface. Public domain, Werneuchen.'},
  {file:'rueckstichnaht-07.svg', title:'Vertical mattress, surface', good:true, cap:'Vertical mattress from the surface; note the far and near entry points. Public domain, Werneuchen.'}
];

A.DATA.slipFrames = [
  {file:'rutschknoten-01.svg', title:'First hitch', cap:'Working end wraps the standing part. Public domain, Werneuchen, Wikimedia Commons.'},
  {file:'rutschknoten-02.svg', title:'Second hitch', cap:'A second wrap lets the knot slide as a unit.'},
  {file:'rutschknoten-03.svg', title:'Ready to slide', cap:'The hitch stack can now be advanced down the standing part.'},
  {file:'rutschknoten-04.svg', title:'Seat against the tissue', cap:'Slide until the edges approximate under controlled tension (arrows).'},
  {file:'rutschknoten-05.svg', title:'Lock', cap:'Pull the ends apart (or add an opposite throw) to lock so the knot will not slip.'}
];

A.DATA.stitches = [
  {id:'simple', title:'Simple interrupted', titleAr:'غرزة بسيطة متقطعة',
   blurb:'The workhorse of skin closure. Each stitch is independent, so one failure does not open the whole wound.',
   anim:'simple', diagram:'Simple-interrupted-suture.svg',
   diagramCredit:'Diagram: Olek Remesz (Orem), Wikimedia Commons, CC BY-SA 2.5. Used unchanged.',
   diagramPage:'https://commons.wikimedia.org/wiki/File:Simple_interrupted_suture.svg',
   icon:'Simpleintterupted.svg',
   indications:['Most simple lacerations and planned skin incisions with modest tension.','When individual stitch removal or replacement may be needed (infection risk, staged removal).'],
   steps:[
    {title:'Enter at 90 degrees', titleAr:'أدخل بزاوية قائمة', text:'With the needle loaded correctly, enter the skin at about 90 degrees, a few millimetres from the edge (often roughly equal to the bite depth, scaled to the site).'},
    {title:'Follow the curve', titleAr:'اتبع تقوس الإبرة', text:'Supinate the driver so the needle follows its arc through dermis (a slightly wider deep bite helps evert). Exit the opposite side at a matching distance and depth.'},
    {title:'Instrument tie', titleAr:'اربط بالآلة', text:'Tie a square (or surgeon) knot to one side of the wound. Approximate; do not blanch the skin.'},
    {title:'Even spacing', titleAr:'تباعد متساو', text:'Place further stitches with even spacing, matching depth and distance from the edge. Align landmarks (vermillion, eyebrow, lid margin, crease) with the first key stitch.'}
   ],
   pitfalls:['Unequal bites, which step or invert the edge.','Too tight (strangulation, railroad-track marks).','Too few deep dermal sutures when the skin is under tension.','Knot left sitting on the wound line.']
  },
  {id:'vertical', title:'Vertical mattress', titleAr:'غرزة مرتبة عمودية',
   blurb:'Far-far, then near-near. The deep far bites take tension; the shallow near bites evert the edges. Also called a Donati stitch.',
   anim:'vertical', diagram:'Vertical-mattress-suture.svg',
   diagramCredit:'Diagram: Olek Remesz (Orem), Wikimedia Commons, CC BY-SA 2.5. Used unchanged.',
   diagramPage:'https://commons.wikimedia.org/wiki/File:Vertical_mattress_suture.svg',
   icon:'Vertical-mattress.svg',
   indications:['Wounds that tend to invert (lax or thicker skin, some pretibial and posterior neck wounds).','When eversion and some tension relief are both wanted and a simple stitch is not enough.'],
   steps:[
    {title:'Far-far (deep)', titleAr:'بعيد-بعيد (عميق)', text:'Enter farther from the wound edge and take a deeper bite, exit farther on the other side, following the needle curve.'},
    {title:'Near-near (shallow)', titleAr:'قريب-قريب (سطحي)', text:'Turn the needle around and take a small, more superficial bite close to each edge (near the exit, then near the original entry).'},
    {title:'Tie with eversion', titleAr:'اربط مع إخراج الحواف', text:'Tie so the edges evert slightly. Do not over-tighten the near bites, which can strangulate a ridge of dermis.'}
   ],
   pitfalls:['Near bites that are too tight (necrosis of the everted ridge).','Far bites that are too close, so it behaves like a poorly planned simple stitch.','Leaving the mattress in too long on the face (track marks).']
  },
  {id:'horizontal', title:'Horizontal mattress', titleAr:'غرزة مرتبة أفقية',
   blurb:'A stitch that runs a box across the wound. Spreads tension along the edge and everts. Useful under tension, but can impair edge blood flow if cranked down.',
   anim:'horizontal', diagram:'Horizontal-mattress-suture.svg',
   diagramCredit:'Diagram: Olek Remesz (Orem), Wikimedia Commons, CC BY-SA 2.5. Used unchanged.',
   diagramPage:'https://commons.wikimedia.org/wiki/File:Horizontal_mattress_suture.svg',
   icon:'Horizontal-mattress.svg',
   indications:['Wounds under tension (scalp, some pretibial and trunk wounds) when deep sutures or undermining are not enough.','Fragile or thin edges where a broader hold is kinder than a tight simple stitch.','As a corner or flap-holding stitch in some designs (see corner stitch).'],
   steps:[
    {title:'First pass', titleAr:'العبور الأول', text:'Enter on one side, cross the wound, and exit the other side at an equal distance from the edge.'},
    {title:'Step along the wound', titleAr:'انتقل على طول الجرح', text:'Re-enter on that same side a short step along the wound (same distance from the edge), cross back, and exit beside the original entry.'},
    {title:'Tie the box', titleAr:'اربط الصندوق', text:'Tie so a rectangular loop sits on the surface. The tension should be shared; the edge should blanch only minimally or not at all.'}
   ],
   pitfalls:['Over-tightening, which can make a strip of edge ischaemic.','Asymmetric corners of the box, twisting the wound.','Leaving it in too long on cosmetic skin.']
  },
  {id:'running', title:'Running (continuous) suture', titleAr:'غرزة مستمرة',
   blurb:'A series of simple bites with one strand. Faster, uses less material, and spreads tension — but if the strand breaks or is cut, more of the wound may open.',
   anim:'running', diagram:'Continous-Horizontal-mattress-suture.svg',
   diagramCredit:'Related diagram (continuous horizontal mattress): Uwe Gille, elements from Olek Remesz, Wikimedia Commons, CC BY-SA 4.0. Used unchanged. A simple running suture looks like a series of loops rather than mattress boxes.',
   diagramPage:'https://commons.wikimedia.org/wiki/File:Continous-Horizontal_mattress_suture.svg',
   indications:['Long, relatively straight wounds of even tension in a clean field (for example a planned linear incision).','When speed matters and the wound is not high-risk for infection or piecemeal removal.'],
   steps:[
    {title:'Anchor', titleAr:'تثبيت البداية', text:'Start with a simple interrupted knot at one end, but do not cut the long strand.'},
    {title:'Even running bites', titleAr:'عضات مستمرة متساوية', text:'Place evenly spaced, equal-depth bites along the wound, keeping steady gentle tension — not a purse-string unless that is the intended design.'},
    {title:'End knot', titleAr:'عقدة النهاية', text:'At the far end, leave a loop as a “short end” and tie the working strand to that loop with a square knot (or use a recognised ending technique you have been taught).'}
   ],
   pitfalls:['Purse-stringing (shortening the wound) from too much tension on each throw.','Uneven spacing or depth, which wrinkles the edge.','Using a running suture in a dirty wound where you may want to open one segment later.']
  },
  {id:'subcuticular', title:'Subcuticular (intradermal) running', titleAr:'غرزة تحت البشرة',
   blurb:'Horizontal bites in the dermis, just below the epidermis, alternating sides. Excellent cosmetics when tension has already been taken by deep sutures.',
   anim:'subcuticular', diagram:'Subcuticular-suture.svg',
   diagramCredit:'Diagram: Olek Remesz (Orem), Wikimedia Commons, CC BY-SA 2.5. Used unchanged.',
   diagramPage:'https://commons.wikimedia.org/wiki/File:Subcuticular_suture.svg',
   indications:['Clean, linear wounds, especially on the face or other cosmetic sites, after deep dermal approximation.','When an absorbable subcuticular or a later-to-be-removed monofilament subcuticular is planned.'],
   steps:[
    {title:'Take tension off first', titleAr:'أزل الشد أولا', text:'Place buried deep dermal sutures so the subcuticular layer is not doing heavy mechanical work.'},
    {title:'Dermal bites, alternating sides', titleAr:'عضات أدمية بالتناوب', text:'Enter the dermis at one end (often from a small entry or from within the wound). Take horizontal bites of dermis, staying below the epidermis, alternating left and right, keeping the needle parallel to the skin surface.'},
    {title:'Even, slight eversion', titleAr:'إخراج خفيف منتظم', text:'Gentle traction should bring the epidermal edges together like a zip. Avoid coming out through the epidermis mid-run (except at planned exit points).'},
    {title:'Finish and hide or secure the ends', titleAr:'أنهِ وثبّت الأطراف', text:'Ends may be buried (absorbable) or brought out and secured with a knot, beads, or adhesive strips (non-absorbable to be removed). Follow the method you were taught.'}
   ],
   pitfalls:['Using subcuticular suture as the only layer on a tense wound.','Bites that are too superficial (track visible) or too deep (dead space, poor edge match).','Uneven bite length, which puckers the scar.']
  },
  {id:'dermal', title:'Deep dermal (buried) suture', titleAr:'غرزة أدمية عميقة مدفونة',
   blurb:'An inverted interrupted stitch in the dermis whose knot is buried in the depth, not under the epidermis. It takes tension off the skin closure.',
   anim:'dermal',
   indications:['Almost any wound with dermal thickness and more than trivial tension, especially trunk, extremities, and deeper facial wounds.','To close dead space in a layered closure (with judgement — large spaces may need other strategies).'],
   steps:[
    {title:'Start deep, exit superficial in the dermis', titleAr:'ابدأ عميقا واخرج سطحيا في الأدمة', text:'On the first side, the needle enters in the depth of the dermis (or just below) and exits more superficially in the dermis, still not piercing epidermis.'},
    {title:'Mirror on the other side', titleAr:'اعكس على الجانب الآخر', text:'On the opposite side, enter superficially in the dermis and exit deep. This inverts the knot so it sits in the depth when tied.'},
    {title:'Bury the knot', titleAr:'ادفن العقدة', text:'Tie a secure square or surgeon knot with short tails. The knot should disappear into the depth as the dermal edges meet. Then close the skin with simple, mattress, or subcuticular sutures as planned.'}
   ],
   pitfalls:['Leaving the knot immediately under the epidermis (spitting suture later).','Asymmetric bites and a stepped dermal edge.','Too tight a deep layer, which can invert the skin or necrose fat.']
  },
  {id:'corner', title:'Corner (half-buried horizontal mattress) stitch', titleAr:'غرزة الزاوية',
   blurb:'Used for a V, T, or Y junction, or a flap tip, so the tip is not punctured with a through-and-through stitch that could necrose.',
   anim:'corner',
   indications:['Flap tips and wound corners (V-Y, T-shaped lacerations, flap repairs) where a suture through the tip would compromise blood supply.'],
   steps:[
    {title:'Enter on the non-flap side', titleAr:'ادخل من الجانب غير الطرفي', text:'Start in the skin of the non-flap (or “main”) edge, opposite the tip.'},
    {title:'Half-buried bite through the tip dermis', titleAr:'عضة نصف مدفونة في طرف الشريحة', text:'Pass a horizontal intradermal bite through the dermis of the flap tip — the suture should not come out through the epidermis of the tip.'},
    {title:'Exit the opposite main edge and tie', titleAr:'اخرج من الحافة المقابلة واربط', text:'Exit the other main-side skin and tie a horizontal-mattress-style knot on the non-flap side, seating the tip gently into the corner without blanching it.'}
   ],
   pitfalls:['A through-and-through stitch in the tip, which can necrose the corner.','Too much tension, which still blanches the tip even with a half-buried bite.','Poor alignment of the key landmark before placing the corner stitch.']
  }
];

A.DATA.wound = {
  intro:'Work through the fields, then read the educational summary. This is a teaching aid for family-medicine residents, not a protocol and not a substitute for examination by a responsible clinician.',
  fields:[
    {id:'mech', label:'Mechanism', type:'choice', options:[
      {v:'incised', t:'Incised / sharp (knife, glass, clean surgical)'},
      {v:'laceration', t:'Blunt laceration (split skin)'},
      {v:'puncture', t:'Puncture'},
      {v:'bite_human', t:'Human bite (including clenched-fist “fight bite”)'},
      {v:'bite_animal', t:'Animal bite (dog, cat, other)'},
      {v:'crush', t:'Crush or avulsion / flap'},
      {v:'other', t:'Other / mixed'}
    ]},
    {id:'hours', label:'Time since injury (hours)', type:'number', min:0, max:168, step:1, value:2},
    {id:'cont', label:'Contamination', type:'choice', options:[
      {v:'clean', t:'Clean (minimal debris)'},
      {v:'dirty', t:'Dirty (soil, stool, heavily soiled, saliva in wound)'},
      {v:'foreign', t:'Gross debris or likely retained matter'}
    ]},
    {id:'loc', label:'Location', type:'choice', options:[
      {v:'face', t:'Face'},
      {v:'scalp', t:'Scalp'},
      {v:'neck', t:'Neck'},
      {v:'trunk', t:'Trunk'},
      {v:'ue', t:'Upper extremity (not hand)'},
      {v:'hand', t:'Hand or fingers'},
      {v:'le', t:'Lower extremity (not foot)'},
      {v:'foot', t:'Foot or toes'},
      {v:'joint', t:'Over a joint'},
      {v:'mucosa', t:'Mucosa (oral or other)'},
      {v:'genital', t:'Genital or perineal'},
      {v:'eyelid', t:'Eyelid or lacrimal area'},
      {v:'earlip', t:'Ear cartilage or lip with tissue loss'}
    ]},
    {id:'depth', label:'Depth', type:'choice', options:[
      {v:'epidermis', t:'Epidermis / superficial dermis (may not need sutures)'},
      {v:'dermis', t:'Dermis, closable in clinic'},
      {v:'subq', t:'Into fat / subcutaneous'},
      {v:'deep', t:'Suspect muscle, fascia, bone, or joint'}
    ]},
    {id:'tnv', label:'Tendon, nerve, vessel check', type:'choice', options:[
      {v:'intact', t:'Examined — intact'},
      {v:'deficit', t:'Deficit or doubt (motor, sensory, pulse, expanding haematoma, arterial bleed)'},
      {v:'notexam', t:'Not yet examined'}
    ]},
    {id:'fb', label:'Foreign body', type:'choice', options:[
      {v:'none', t:'None visible or suspected'},
      {v:'suspected', t:'Suspected (mechanism, sensation, glass, tooth, gravel)'},
      {v:'seen', t:'Seen and not yet fully removed'}
    ]},
    {id:'tet', label:'Tetanus immunisation status', type:'choice', options:[
      {v:'u5', t:'Complete primary series, last dose less than 5 years ago'},
      {v:'u10', t:'Complete series, last dose 5 to 10 years ago'},
      {v:'over10', t:'Complete series, last dose more than 10 years ago'},
      {v:'unknown', t:'Unknown, incomplete series, or never immunised'}
    ]}
  ]
};

A.DATA.checklists = [
  {id:'consent', title:'Consent and preparation (OSCE)', titleAr:'الموافقة والتحضير',
   items:[
    {id:'id', t:'Confirm identity, allergy (especially local anaesthetic and latex), and anticoagulation or bleeding history.'},
    {id:'story', t:'Take a focused history: mechanism, time, contamination, tetanus status, handedness if a limb, and tetanus-prone features.'},
    {id:'exam', t:'Examine and record distal neurovascular and tendon function BEFORE anaesthesia when the site allows.'},
    {id:'explain', t:'Explain the procedure, benefits, risks (infection, scar, numbness, need for revision, anaesthetic reactions), and alternatives (including delayed closure or referral).'},
    {id:'consent', t:'Obtain consent according to local policy and document it.'},
    {id:'setup', t:'Position, light, irrigation, instruments, suture, dressing, sharps dish, assistant if needed. Wash hands; don PPE.'},
    {id:'photo', t:'Consider a photograph if policy allows, for the record and for teaching.'}
   ]},
  {id:'la', title:'Local anaesthesia', titleAr:'التخدير الموضعي',
   note:'Use the calculator in this module for an educational maximum-dose check, then follow your formulary.',
   items:[
    {id:'choose', t:'Choose an appropriate agent and whether adrenaline is suitable for this site and this patient (see calculator notes).'},
    {id:'max', t:'Calculate a maximum dose from weight and concentration; draw up only what you need, labelled.'},
    {id:'clean', t:'Clean the skin for injection. Warn the patient about sting and pressure.'},
    {id:'aspirate', t:'Infiltrate slowly through the wound edge or as a field / digital block as indicated; aspirate when teaching and anatomy require it; never inject into an artery or a pulsatile swelling.'},
    {id:'wait', t:'Wait for anaesthesia (and for adrenaline blanch if used) before instrumenting. Test gently.'},
    {id:'toxic', t:'Know early signs of local-anaesthetic systemic toxicity (peri-oral tingling, tinnitus, metallic taste, agitation, seizure, arrhythmia) and where lipid emulsion and help are.'}
   ]},
  {id:'irrigate', title:'Irrigation and wound preparation', titleAr:'الري وتهيئة الجرح',
   items:[
    {id:'look', t:'Inspect the depths with good light and gentle retraction. Look for foreign body, dirt, and involvement of deeper structures.'},
    {id:'fb', t:'Remove visible foreign material. If glass, metal or a deep puncture is a concern, consider imaging per local practice before closing.'},
    {id:'irrigate', t:'Irrigate copiously with potable water or sterile saline. Dilution matters more than exotic antiseptics. Avoid routine instillation of full-strength iodine or hydrogen peroxide into tissue.'},
    {id:'debride', t:'Conservatively debride clearly non-viable tissue and very irregular, crushed edges if you are trained to do so; otherwise refer.'},
    {id:'clip', t:'Clip (do not shave widely) hair if it interferes; never shave an eyebrow (it may not grow back in the same line).'},
    {id:'prep', t:'Prep the surrounding skin; keep irrigant and antiseptic out of the eye and out of the open wound unless that is your local prep method.'},
    {id:'drape', t:'Drape to keep a clean field.'}
   ]},
  {id:'closure', title:'Closure', titleAr:'الإغلاق',
   items:[
    {id:'decision', t:'Re-state the closure plan: primary, delayed, secondary, or stop and refer. Do not close an unexamined depth or an unresolved fight bite.'},
    {id:'layer', t:'Close in layers if needed: deep dermal absorbable to take tension and close dead space, then skin.'},
    {id:'key', t:'Place a key stitch first to align landmarks (vermillion border, eyebrow, lid margin, alar rim, skin crease).'},
    {id:'bites', t:'Equal bites, equal depth, slight eversion, even spacing. Knots off the wound line. Approximate, do not strangle.'},
    {id:'count', t:'Account for needles and blades. Safe sharps handling throughout.'},
    {id:'haemo', t:'Check haemostasis. A small ooze may stop with pressure and dressing; ongoing arterial bleed is not “finished”.'}
   ]},
  {id:'dress', title:'Dressing and aftercare advice', titleAr:'الضماد وإرشادات ما بعد الإجراء',
   items:[
    {id:'dress', t:'Apply a suitable non-adherent dressing. Some clean facial wounds are left open or lightly covered — follow local practice.'},
    {id:'keep', t:'Advise how long to keep the dressing dry, when showering is reasonable, and not to soak (bath, pool, sea) until you say so.'},
    {id:'signs', t:'Give verbal and written (or photographed) advice on spreading redness, fever, increasing pain, discharge, wound opening, and numbness or colour change of a digit.'},
    {id:'remove', t:'Tell the patient when and where sutures (or staples) should be reviewed or removed, using a site-appropriate interval.'},
    {id:'scar', t:'Mention scar care in broad terms (sun protection, that scars mature over months) without promising a particular cosmetic result.'},
    {id:'work', t:'Advise on work, sport, and wound protection (splint a wound over a joint if indicated).'},
    {id:'analgesia', t:'Simple analgesia advice; avoid recommending aspirin solely for pain if bleeding is a concern, unless that is their usual indicated therapy.'}
   ]},
  {id:'document', title:'Documentation', titleAr:'التوثيق',
   items:[
    {id:'desc', t:'Record mechanism, time, site (ideally laterality and diagram or photo), size, depth, contamination, and neurovascular/tendon findings before and after.'},
    {id:'proc', t:'Record anaesthetic (agent, concentration, with/without adrenaline, volume, and lot if required), irrigation, debridement, suture type and size, stitch type and number, and dressing.'},
    {id:'tet', t:'Record tetanus decision and any vaccine or immunoglobulin given (batch numbers per policy).'},
    {id:'plan', t:'Record aftercare, removal date, safety-net advice, and who will follow up.'},
    {id:'sharps', t:'Dispose of sharps in a sharps container; document any injury per policy.'}
   ]},
  {id:'iandd', title:'Abscess incision and drainage (basics)', titleAr:'شق وتصريف الخراج',
   items:[
    {id:'diag', t:'Confirm a drainable collection (fluctuance; consider ultrasound if the team uses it). Think about deep-space, perianal, breast, and facial-danger infections that may need specialist care.'},
    {id:'consentab', t:'Consent for I&D: pain, scar, incomplete drainage, recurrence, packing if used, further procedures.'},
    {id:'anaesth', t:'Anaesthetise: field infiltration in the skin over the dome, or a recognised block; consider systemic analgesia. The inflamed dermis is difficult to anaesthetise fully — say so honestly.'},
    {id:'incise', t:'Incise along skin lines over the point of maximal fluctuance, long enough to drain (a tiny stab often fails). Send pus for culture when the patient is systemically unwell, immunocompromised, not responding, or per local MRSA/policy rules — not necessarily for every simple abscess.'},
    {id:'locs', t:'Gently break loculations with a haemostat; do not blindly plunge in the neck, groin, or near vessels.'},
    {id:'irrigab', t:'Irrigate the cavity. Packing is not automatically required for a simple, adequately drained abscess in a healthy patient; practices differ — follow current local and ID guidance.'},
    {id:'abx', t:'Antibiotics are not automatic after adequate drainage of a simple abscess. Consider them if there is substantial surrounding cellulitis, systemic features, immunosuppression, location on the face, or other guideline-based indications.'},
    {id:'afterab', t:'Dress, safety-net, and arrange review. Advise on recurrence and when to return.'}
   ]},
  {id:'cyst', title:'Sebaceous (epidermoid) cyst excision — basics', titleAr:'استئصال كيسة زهمية (أساسيات)',
   items:[
    {id:'select', t:'Confirm a mobile epidermoid/sebaceous cyst, not an inflamed abscess (if acutely infected, drainage and delayed elective excision is often wiser). Know nearby nerves and, on the face, cosmetic lines. Refer if uncertain, very large, or in a high-risk site.'},
    {id:'consentc', t:'Consent: scar, recurrence, infection, cyst rupture, punctum inclusion, numbness, and that histology may be sent per policy.'},
    {id:'ellip', t:'After anaesthesia, plan a small ellipse including the punctum, along skin lines, only as wide as needed to deliver the cyst.'},
    {id:'dissect', t:'Dissect around the capsule, trying to keep it intact. If it ruptures, remove the wall thoroughly to reduce recurrence.'},
    {id:'dead', t:'Haemostasis, close dead space if needed, skin closure, dressing, aftercare and suture-removal plan. Send the specimen if that is local practice.'}
   ]},
  {id:'toenail', title:'Ingrown toenail — wedge / partial nail avulsion (checklist level)', titleAr:'ظفر ناشب — استئصال وتدي (مستوى القائمة)',
   items:[
    {id:'selectt', t:'Confirm the diagnosis and laterality. Consider vascular status, diabetes, and infection. Recurrence risk and alternatives (conservative care, complete avulsion, phenolisation of the germinal matrix) should be discussed.'},
    {id:'consentt', t:'Consent: pain, recurrence, infection, nail deformity, and (if used) phenol precautions.'},
    {id:'block', t:'Perform a ring/digital block with plain lidocaine unless local policy endorses a low-dose adrenaline mix; historically adrenaline was avoided in digits — modern evidence is more reassuring, but follow NGHA / local protocol. Wait until the toe is numb.'},
    {id:'prep', t:'Prep, drape, and use a tourniquet only if you have been taught a safe method and time limit; exsanguinate gently.'},
    {id:'wedge', t:'Elevate the ingrown lateral nail edge, cut a longitudinal strip (often about one-fifth of the nail) back to and including the nail under the fold, and remove the spicule completely. Curette granulation tissue in the nail fold.'},
    {id:'matrix', t:'If a matrixectomy (for example with phenol) is planned, only do the steps you are privileged and trained to do, with correct timing, irrigation, and protection of surrounding skin.'},
    {id:'aftert', t:'Release any tourniquet, confirm perfusion, dress with petroleum and a supportive dressing, advise elevation, analgesia, shoe choice, and a review. Safety-net infection and ischaemia.'}
   ]}
];

A.DATA.la = {
  intro:'Educational maximum-dose calculator for lidocaine (lignocaine) used as local infiltration. It is not a prescription, not a dosing device, and not validated for a named patient. Always check the product information you have in hand and your hospital protocol.',
  concs:[
    {id:'0.5', label:'0.5% (5 mg/mL)', mgPerMl:5},
    {id:'1', label:'1% (10 mg/mL)', mgPerMl:10},
    {id:'2', label:'2% (20 mg/mL)', mgPerMl:20}
  ],
  notes:[
    'Two commonly cited educational conventions are offered. US package-insert style figures often quoted in emergency and procedure texts are about 4.5 mg/kg of lidocaine without adrenaline (many sources also quote a 300 mg adult cap) and about 7 mg/kg with adrenaline (many sources quote a 500 mg adult cap). British National Formulary-style figures often taught are 3 mg/kg without adrenaline and 7 mg/kg with adrenaline. These are not identical; your formulary wins.',
    'Adrenaline prolongs the block and reduces bleeding and peak blood levels, which is why a higher lidocaine cap is often allowed. Avoid accidental intravascular injection. Discuss with a supervisor before using adrenaline in end-arterial or long-standing ischaemic digits, in patients with relevant vascular disease, or where local policy forbids it.',
    'Reduce doses in frail or very young patients, in significant liver disease, and when several areas are anaesthetised. Mixes with other amide anaesthetics are additive. This calculator does not include bupivacaine, prilocaine, EMLA, or topical agents.',
    'Lidocaine systemic toxicity is a recognised emergency. Know the local pathway (stop injection, ABC, benzodiazepines for seizures, lipid emulsion).'
  ],
  refs:'Dose figures cited as commonly taught from lidocaine prescribing information (US FDA-style labelling) and from commonly taught BNF maxima. Confirm against the vial in your trolley and NGHA or MOH guidance.'
};

A.DATA.quiz = [
  {id:'q1',
   q:'A 24-year-old has a clean, linear cheek laceration from a kitchen knife 4 hours ago. Edges are viable, neurovascular exam is normal, and the wound is 2.5 cm. The most appropriate educational plan is:',
   opts:[
    'Leave it open for delayed primary closure in 4-5 days because “all face wounds wait 24 hours”.',
    'Primary closure after irrigation, typically with fine monofilament (about 5-0 or 6-0), and early suture removal.',
    'Horizontal mattress with 3-0 silk, removed at 14 days.',
    'Immediate specialist referral solely because the wound is on the face.'
   ],
   a:1,
   exp:'Clean facial wounds are usually considered for prompt primary closure because the face is well vascularised; many texts also allow a longer “window” on the face than on the limb. Fine monofilament and early removal (about 3-5 days) are standard teaching. Referral is for complex structures (lid margin, lacrimal canaliculus, substantial tissue loss), not for every simple cheek cut. Delayed closure is for selected contaminated or late wounds, not a default on the face.'
  },
  {id:'q2',
   q:'You throw two instrument-tie half-knots in the SAME direction and the knot slides when you test it. The problem is most likely:',
   opts:['An air knot','A square (reef) knot','A granny knot','A properly locked surgeon knot'],
   a:2,
   exp:'Throws in the same direction produce a granny knot, which slips under load. A square knot reverses direction on the second throw. An air knot is locked away from the tissue so the edges still gape. A surgeon knot starts with a double wrap but is still finished with an opposite throw.'
  },
  {id:'q3',
   q:'Which needle is the usual choice for percutaneous skin closure?',
   opts:['Taper (round-bodied)','Reverse cutting','Blunt liver needle','Conventional cutting, because the inner edge is safer'],
   a:1,
   exp:'Reverse-cutting needles (cutting edge on the convex outer curvature) are the usual skin needles. Taper needles are for soft tissue, fascia and viscera, not intact epidermis. Conventional cutting (edge on the concave inner curvature) is more likely to cut out toward the wound edge.'
  },
  {id:'q4',
   q:'A healthy 70 kg adult needs infiltration with 1% lidocaine WITHOUT adrenaline. Using the commonly taught US package-insert style maximum of 4.5 mg/kg (and a 300 mg cap), the educational maximum volume is closest to:',
   opts:['7 mL','15 mL','30 mL','70 mL'],
   a:2,
   exp:'1% lidocaine is 10 mg/mL. 4.5 mg/kg × 70 kg = 315 mg, then the commonly quoted 300 mg cap applies, so 300 mg / 10 mg/mL = 30 mL. BNF-style teaching of 3 mg/kg would be lower (21 mL). Always use your local formulary; this question checks arithmetic, not a prescription.'
  },
  {id:'q5',
   q:'Vertical mattress stitches are chosen primarily because they:',
   opts:['Are the fastest stitch in a long clean incision','Ever the edges (far-far deep, near-near shallow) and help wounds that tend to invert','Are the least likely stitch to leave track marks if left for 14 days on the face','Replace the need to examine tendon function in a pretibial wound'],
   a:1,
   exp:'The Donati (vertical mattress) pattern’s far deep bites take some tension and the near shallow bites evert. They can leave more track marks if left too long on cosmetic skin. They do not replace a proper examination, and they are not the fastest pattern (a running suture is faster).'
  },
  {id:'q6',
   q:'A clenched-fist injury over the third MCP joint after a punch to the mouth (“fight bite”) should raise which educational priority?',
   opts:['Close primarily in the family-medicine clinic with a running subcuticular suture','Treat as a high-risk human bite over a joint: careful exploration by someone experienced, and a low threshold for specialist care, irrigation, and antibiotics — do not just close and forget','Assume it is a simple skin nick if the patient can flex the finger a little','Soak in hydrogen peroxide and review in two weeks for suture removal'],
   a:1,
   exp:'Fight bites can penetrate the extensor hood and joint when the fist was clenched, then look deceptively small once the hand is opened. They are infection-prone human bites over a joint. Primary cosmetic closure in clinic without proper exploration is the wrong lesson. Refer or manage with experienced supervision.'
  },
  {id:'q7',
   q:'Typical textbook timing for removing uncomplicated facial skin sutures in a healthy adult is about:',
   opts:['1-2 days','3-5 days','10-14 days','Leave nylon on the face until it dissolves'],
   a:1,
   exp:'Face: about 3-5 days is the usual range in procedure texts (eyelid often around 3 days). Limbs and joints are longer (often 10-14 days). Nylon is non-absorbable and must be removed.'
  },
  {id:'q8',
   q:'CDC-style tetanus teaching for a dirty wound in a person who completed a primary series and whose last tetanus-containing vaccine was 7 years ago:',
   opts:['No booster is due because 10 years have not passed','Give a tetanus booster (Td or Tdap as indicated); TIG is not routinely added when the series is complete','Always give tetanus immunoglobulin (TIG) plus vaccine','Vaccine is unnecessary if the wound is irrigated well'],
   a:1,
   exp:'For wounds other than clean minor ones, a booster is recommended if it has been 5 or more years since the last dose (not 10). TIG is for people with unknown or incomplete primary series (and selected other high-risk situations), not routinely for those who completed the series. Irrigation does not replace immunisation decisions. Follow current CDC/ACIP or local MOH schedules.'
  },
  {id:'q9',
   q:'A buried deep dermal suture is placed so that the knot:',
   opts:['Sits on the epidermis to make removal easy','Is inverted and buried in the depth of the dermis, taking tension off the skin closure','Must be non-absorbable nylon and removed at 3 days','Replaces irrigation of a contaminated wound'],
   a:1,
   exp:'The bite sequence (deep-to-superficial on one side, superficial-to-deep on the other) inverts the knot into the depth. Absorbable material is usual. A knot left immediately under the epidermis may “spit”. Deep sutures do not replace washout.'
  },
  {id:'q10',
   q:'The corner (half-buried horizontal mattress) stitch is used for a flap tip mainly to:',
   opts:['Increase tension on the tip so it will not retract','Avoid a through-and-through puncture of the tip that could necrose it, while still seating the tip in the corner','Guarantee that antibiotics are unnecessary','Replace a neurovascular exam of the flap'],
   a:1,
   exp:'A half-buried dermal bite through the tip avoids a cutaneous puncture in poorly perfused corner skin. The knot sits on the non-flap side. Tension must still be gentle; the stitch does not replace examination or antibiotic judgement.'
  },
  {id:'q11',
   q:'Which statement about wound irrigation is the best educational summary?',
   opts:['A few drops of full-strength hydrogen peroxide are better than a large volume of potable water','Copious irrigation with potable water or saline is the priority; routine tissue instillation of full-strength antiseptics can be tissue-toxic','Sterile saline under pressure is mandatory for every facial scratch','If you plan antibiotics, irrigation can be skipped'],
   a:1,
   exp:'“The solution to pollution is dilution.” Clean tap water is acceptable for many lacerations in standard teaching. Full-strength peroxide or iodine instilled into tissue is discouraged. Antibiotics do not replace washout.'
  },
  {id:'q12',
   q:'For a simple interrupted stitch, a useful spacing and bite rule of thumb is:',
   opts:['Put stitches as close as possible, with bites of any depth on each side','Aim for even spacing and symmetric bites (distance from the edge often similar to bite depth, scaled to the site), with slight eversion and no skin blanching','Always place stitches 2 cm apart regardless of site','The knot should sit directly on the wound to compress it'],
   a:1,
   exp:'Equal, symmetric bites and even spacing are the core of a tidy, well-perfused closure. There is no single millimetre number for every site. Knots usually sit off the wound line.'
  },
  {id:'q13',
   q:'A 3 cm, fluctuant, uncomplicated back abscess in a healthy adult, no significant cellulitis or systemic features. After adequate incision and drainage, antibiotics are:',
   opts:['Always required for 14 days','Often not required solely because drainage was performed; add them if there is substantial cellulitis, systemic illness, immunosuppression, or other guideline-based reasons','Replaced by packing the cavity tightly for three weeks','A reason to close the abscess cavity primarily with a subcuticular suture in clinic'],
   a:1,
   exp:'Adequate drainage is the key treatment of a simple abscess. Antibiotics are selective, not automatic. Tight prolonged packing is not a modern default for every abscess. Primary closure of a fresh abscess cavity is not routine clinic teaching.'
  },
  {id:'q14',
   q:'You plan a digital block for partial nail avulsion. The most defensible educational statement about adrenaline is:',
   opts:['Adrenaline is absolutely contraindicated in every toe, worldwide, with no exceptions','Traditional teaching avoided adrenaline in digits; later evidence is more reassuring about low-dose adrenaline in healthy digits, but you should follow local NGHA or hospital policy and ask a supervisor','2% lidocaine with adrenaline has no maximum dose in a toe','Adrenaline replaces the need to check perfusion after the procedure'],
   a:1,
   exp:'The old absolute ban has been challenged by evidence, but practice and policies still vary. This trainer does not override local protocol. Perfusion must be checked after any tourniquet or block. There is always a dose limit.'
  },
  {id:'q15',
   q:'A subcuticular running suture is most appropriate when:',
   opts:['The wound is tense and has no deep dermal sutures, so the subcuticular layer can do all the mechanical work','The wound is clean and linear, tension has already been taken by deep sutures, and cosmetics matter','The wound is a dirty farm injury 20 hours old on the shin','You have not examined the flexor tendons of a palmar wound'],
   a:1,
   exp:'Subcuticular closure shines on clean, linear, already-approximated wounds. It is a poor sole layer under tension, a poor choice in many dirty or late limb wounds, and never a reason to skip a tendon exam.'
  }
];

A.DATA.cases = [
  {id:'c1', title:'Kitchen knife, cheek, 4 hours',
   stem:'Healthy adult. 2 cm linear incised wound on the cheek, 4 hours old, clean, viable edges, facial nerve branches look intact, no intra-oral communication.',
   opts:['Primary closure in clinic after irrigation and anaesthesia','Delayed primary closure in 4-5 days, left open today','Secondary intention only','Urgent transfer solely for any facial wound'],
   a:0,
   exp:'Clean, early, straightforward facial lacerations are classic primary-closure cases for a trained family-medicine resident, with fine suture and early removal. Transfer if lid margin, lacrimal system, duct, or nerve injury, or if you are not comfortable with the cosmetics.'},
  {id:'c2', title:'Pretibial flap, late, dirty',
   stem:'68-year-old on aspirin. 12 hours after a garden fall: pretibial flap, soil in the wound, thin skin, edges dusky.',
   opts:['Tight primary closure with a running 2-0 silk','Irrigation, conservative management or specialist input; delayed or special pretibial techniques rather than a tight primary clinic suture','Ignore tetanus because it is “only a graze”','Horizontal mattress pulled until the flap is blanched white'],
   a:1,
   exp:'Pretibial flaps in older, thin, anticoagulated skin do badly if forced together. Think irrigation, tetanus, dressings or specialist plastic/elderly-skin pathways, not a strangulating suture.'},
  {id:'c3', title:'Cat bite, hand, 3 hours',
   stem:'Cat bite puncture over the dorsum of the hand, 3 hours ago. Mild swelling, tendon function currently intact, no fluctuance yet.',
   opts:['Close the punctures tightly and review in 2 weeks','Do not routinely close cat-bite punctures on the hand; irrigate, assess deep structures, tetanus, antibiotics as indicated, and early review or referral','Pack each puncture with a long ribbon of gauze and send home without advice','Assume cats never inoculate Pasteurella'],
   a:1,
   exp:'Cat punctures are deep and infection-prone, especially on the hand. Primary closure of punctures is generally avoided. Early review is essential because infection can declare quickly.'},
  {id:'c4', title:'Fight bite, MCP',
   stem:'20-year-old, small wound over the 4th MCP after punching someone in the teeth last night. The wound looks minor with the hand open.',
   opts:['Steri-Strips only, no further thought','Treat as a human bite over a joint: exploration by someone experienced, low threshold to refer, do not simply close and discharge','Subcuticular absorbable and sports tomorrow','Digital block and I&D of the joint in the clinic without training'],
   a:1,
   exp:'Clenched-fist injuries can enter the joint when the fist is closed. They need experienced assessment, not cosmetic primary closure and discharge.'},
  {id:'c5', title:'Scalp, 2 hours, bleeding',
   stem:'Clean 4 cm scalp laceration, 2 hours old, galea not obviously gaping, bleeding controlled with pressure, no suspicion of an open skull fracture, neuro exam normal.',
   opts:['Primary closure (sutures or staples) after irrigation and a check of the depth is reasonable teaching','Always leave scalp wounds open for 48 hours','Close without looking under the hair and without irrigation','Refer every scalp wound for CT before any closure'],
   a:0,
   exp:'Many isolated scalp lacerations are closed primarily after you have inspected the depth and irrigated. Imaging follows head-injury rules, not a blanket policy before every stitch.'},
  {id:'c6', title:'Eyelid margin',
   stem:'Through-and-through laceration of the lower lid that crosses the lid margin, 3 hours old, eye itself looks uninjured at a first look.',
   opts:['Simple interrupted 3-0 in the clinic and discharge','Referral (ophthalmology / plastics) for lid-margin repair; do not improvise a margin suture if you are not trained','Glue the lashes together','Vertical mattress through the tarsal plate as a first unsupervised attempt'],
   a:1,
   exp:'Lid-margin and lacrimal injuries are referral injuries for most family-medicine settings. A poorly placed margin stitch causes notching and can harm the eye.'},
  {id:'c7', title:'Lip, through-and-through, vermillion aligned?',
   stem:'Through-and-through lip wound crossing the vermillion border, 5 hours, clean, teeth intact, no broken fragments in the wound. You can clearly see the border landmark.',
   opts:['If trained: layered closure with a key stitch exactly at the vermillion border after irrigation; refer if tissue loss or you cannot align it','Always leave lip wounds to granulate','Use only a surface skin stitch and ignore the mucosa and muscle','Place the first stitch 1 cm away from the vermillion so the landmark can “find itself”'],
   a:0,
   exp:'A key stitch at the vermillion is the classic teaching when the operator is competent. Tissue loss, dental injury, or lack of confidence are reasons to refer. Mucosa and muscle are not ignored.'},
  {id:'c8', title:'Dirty sole puncture, 20 hours',
   stem:'Puncture through a shoe into the sole, 20 hours ago, now increasingly painful, no foreign body seen, tetanus overdue (last dose 16 years ago, series complete).',
   opts:['Primary suture of the puncture tract','Do not suture a dirty puncture tract closed; irrigate as able, weigh imaging if a foreign body is likely, update tetanus (dirty wound, last dose >5-10 years), safety-net or refer if deep infection is a concern','Glue the puncture and start football this evening','Give TIG routinely because the series was complete'],
   a:1,
   exp:'Dirty punctures are not closed primarily. Tetanus booster is indicated; TIG is not routine after a complete primary series. Deep plantar infections (including through-shoe punctures) may need experienced review.'}
];

A.DATA.rubrics = {
  instrument:[
    'Needle held one-third from the swage, driven on its curve',
    'First throw laid down to the tissue (no air knot)',
    'Second throw reversed (square, not granny)',
    'Even, non-blanching tension',
    'Knot off the wound line; tails a consistent length'
  ],
  surgeons:[
    'First throw is a genuine double wrap',
    'First throw holds approximation while the locking throw is placed',
    'Locking throw is in the opposite direction',
    'No tissue strangulation'
  ],
  twohand:[
    'Opposite-direction half-knots',
    'Hands pull apart, parallel to the wound, down at the tissue',
    'Finished knot looks square',
    'Steady rhythm without losing tension'
  ],
  simple:[
    'Entry and exit distances match',
    'Equal depth; slight eversion',
    'Even spacing along the wound',
    'Knots to the side; no blanching'
  ],
  vertical:[
    'Far-far is genuinely farther and deeper',
    'Near-near is shallow and close to the edge',
    'Eversion without a strangulated ridge',
    'Symmetric on both sides'
  ],
  subcuticular:[
    'Deep tension already taken (or the pad task assumed it)',
    'Bites stay in dermis, horizontal, alternating sides',
    'No accidental epidermal poke mid-run',
    'Edges zip together without a purse-string wrinkle'
  ]
};

A.DATA.sources = [
  {source:'Werneuchen — Chirurgenknoten, Ruckstichnaht and Rutschknoten SVG series',
   url:'https://commons.wikimedia.org/wiki/Category:SVG_suture',
   licence:'Public domain (as marked on Wikimedia Commons)',
   commercial:'Yes',
   use:'Reused as local SVG frames: knot comparison gallery (square vs surgeon vs granny vs air knot), slip-knot stepped animation, and mattress / eversion teaching frames. Credit given in the app and in assets/diagrams/LICENSE.txt.'},
  {source:'Olek Remesz (Orem) — simple interrupted, vertical mattress, horizontal mattress, subcuticular diagrams',
   url:'https://commons.wikimedia.org/wiki/File:Simple_interrupted_suture.svg',
   licence:'CC BY-SA 2.5 (also 2.0 and 1.0 as marked)',
   commercial:'Yes, with attribution. Adaptations of these files must be ShareAlike.',
   use:'Bundled unchanged as static “classic diagram” figures beside original animations. Captions name the author, licence and file page.'},
  {source:'Wolfmankurd — small schematic stitch icons',
   url:'https://commons.wikimedia.org/wiki/File:Simpleintterupted.svg',
   licence:'CC BY-SA 3.0',
   commercial:'Yes, with attribution and ShareAlike for adaptations of these files',
   use:'Bundled unchanged as small list icons for three stitch types.'},
  {source:'Uwe Gille (elements from Olek Remesz) — continuous horizontal mattress diagram',
   url:'https://commons.wikimedia.org/wiki/File:Continous-Horizontal_mattress_suture.svg',
   licence:'CC BY-SA 4.0 (and earlier SA versions as marked)',
   commercial:'Yes, with attribution and ShareAlike for adaptations of this file',
   use:'Bundled unchanged as a related static diagram on the running-suture page (the page also explains how a simple running suture differs).'},
  {source:'CDC / ACIP tetanus wound-management recommendations',
   url:'https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html',
   licence:'United States government work (public domain)',
   commercial:'Yes',
   use:'Educational tetanus branch in the wound-assessment tool (clean minor vs other wounds; 5- vs 10-year booster intervals; TIG when the series is unknown or incomplete). Summarised, not copied as a table facsimile. Confirm against the current CDC or Saudi MOH schedule.'},
  {source:'Lidocaine (lignocaine) dosing figures as commonly taught from US-style prescribing information',
   url:'https://www.accessdata.fda.gov/',
   licence:'US labelling is government-authored or quoted as facts; this app does not reproduce a full label',
   commercial:'Yes, for cited factual maxima',
   use:'Educational calculator defaults: about 4.5 mg/kg without adrenaline (often with a 300 mg cap) and about 7 mg/kg with adrenaline (often with a 500 mg cap). Users are told to check the vial and local policy.'},
  {source:'British National Formulary lidocaine maxima (commonly taught 3 mg/kg without and 7 mg/kg with adrenaline)',
   url:'https://bnf.nice.org.uk/',
   licence:'Copyright of BMJ/NICE/BNF — no BNF text was copied',
   commercial:'No reuse of BNF wording or tables',
   use:'Inspiration only: an optional comparator mode in the calculator. No BNF sentences, tables or unique wording were reused.'},
  {source:'Roberts and Hedges, Clinical Procedures in Emergency Medicine; Pfenninger and Fowler, Procedures for Primary Care',
   url:'(print textbooks)',
   licence:'All rights reserved',
   commercial:'No',
   use:'Cited as standard references for typical suture sizes, removal intervals, stitch indications and procedure steps. No textbook prose or figures were copied.'},
  {source:'Queen’s University “Basic Suturing and Wound Management” self-directed module',
   url:'https://elentra.healthsci.queensu.ca/assets/modules/basic_suturing/',
   licence:'No open licence found (credits name the authors; all rights reserved assumed)',
   commercial:'No',
   use:'Inspiration only for the scope of a basic module (materials, anaesthesia, tetanus, simple and mattress stitches, aftercare, self-test). No text or images reused.'},
  {source:'University of Washington Basic Technical Skills Curriculum (Wright, Jenson, Kim, Horvath)',
   url:'https://sites.uw.edu/uwgensurgtechskills/basic-technical-skills-curriculum/',
   licence:'No Creative Commons licence found on the curriculum pages',
   commercial:'No',
   use:'Inspiration only: accuracy before speed, distributed short practice sessions, and a simple self-assessment idea. No UW videos, PDFs or wording reused.'},
  {source:'University of Bristol Veterinary School clinical skills booklets (sutures and knots)',
   url:'https://www.bristol.ac.uk/vet-school/research/veterinary-education/clinical-skills-booklets/sutures/',
   licence:'CC BY-NC-ND 4.0 (as stated on the booklets)',
   commercial:'No (NonCommercial, NoDerivatives)',
   use:'Not reused. Consulted only as an example of how instrument, one-hand and two-hand ties are taught in steps. No PDF, figure or text included.'},
  {source:'OER Commons, “Suture Patterns (Veterinary)” by Laura Hunter',
   url:'https://www.oercommons.org/courseware/lesson/136801',
   licence:'CC BY',
   commercial:'Yes, with credit',
   use:'Consulted as an openly licensed lesson on instrument handling and basic patterns. No lesson files or images were downloaded or bundled; teaching overlaps only at the level of widely shared clinical practice.'},
  {source:'Animated Knots by Grog (surgical tie animations)',
   url:'https://www.animatedknots.com/surgical-knots',
   licence:'All rights reserved (no open-source licence identified)',
   commercial:'No',
   use:'Inspiration only for play / pause / speed / step controls on a knot animation. No frames, code or captions were copied.'},
  {source:'ExperimentalSurgery / Knot-Tying-Trainer-Prototype (Unity XR)',
   url:'https://github.com/ExperimentalSurgery/Knot-Tying-Trainer-Prototype',
   licence:'GPL-3.0',
   commercial:'Only if a derivative were also GPL-3.0; this trainer is a different stack and does not include that code',
   use:'Not reused (Unity / C# / headset). Conceptual inspiration: step-wise visual instructions while the learner practises with real thread.'},
  {source:'Miyahara et al., web application that scores suture bite, pitch and angle, Ann Vasc Dis 2020',
   url:'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7140167/',
   licence:'CC BY-NC-SA 4.0',
   commercial:'No',
   use:'Not reused. Their scoring code and formula were not copied. A spacing-and-tension coach in this app uses original, simple educational rules (even spacing, symmetric bites, a tension slider) that reflect standard bedside teaching, not that paper’s algorithm.'},
  {source:'IDSA skin and soft-tissue infection guidelines (Stevens et al., Clin Infect Dis 2014) — animal and human bite sections',
   url:'https://academic.oup.com/cid/article/59/2/e10/2895845',
   licence:'Copyright IDSA / Oxford University Press — no tables or unique wording copied',
   commercial:'No reuse of guideline text or tables',
   use:'Educational summary only of commonly taught pre-emptive antibiotic considerations for mammalian bites (especially hand, moderate/severe, and higher-risk hosts) and amoxicillin-clavulanate as a frequently cited first-line oral option. Local NGHA/MOH policy overrides. No IDSA table or paragraph was reproduced.'},
  {source:'POCUS Simulator v3 by Dr Zeyad Halawani (style reference requested by the author)',
   url:'https://zeyad-halawani.github.io/pocus-simulator/',
   licence:'The author’s own educational project (style matched by request; no POCUS code or images copied)',
   commercial:'Not applicable as a third-party asset',
   use:'Visual language (navy / teal / coral / amber, Lexend + DM Sans, tab header, language toggle with RTL, splash, disclaimer, localStorage). Original HTML, CSS and JS were written for this trainer.'},
  {source:'Google Fonts: Lexend and DM Sans',
   url:'https://fonts.google.com/',
   licence:'SIL Open Font License 1.1',
   commercial:'Yes',
   use:'Bundled as local woff2 files (same family already used in the author’s POCUS simulator) so the trainer works on file:// with no CDN.'},
  {source:'Google Fonts: Noto Sans Arabic (if a subset file is present under assets/fonts)',
   url:'https://fonts.google.com/noto/specimen/Noto+Sans+Arabic',
   licence:'SIL Open Font License 1.1',
   commercial:'Yes',
   use:'Optional subset for Arabic UI glyphs, bundled locally.'}
];

A.DATA.about = {
  audience:'Family medicine residents and medical students, written for the teaching context of Dr Zeyad Halawani, Saudi Board of Family Medicine, NGHA Medina. It is a v2 offline skills trainer, not a credential and not an official NGHA protocol.',
  limits:[
    'Educational only — not for clinical use, not a medical device, not a substitute for a supervising clinician.',
    'Suture-removal days, “golden period” for closure, and lidocaine maxima vary between textbooks, the BNF, US labelling, and local policy. Where figures are given, the source convention is named.',
    'Tetanus advice follows CDC/ACIP teaching (clean minor wounds: booster if ≥10 years; other wounds: if ≥5 years; TIG if the primary series is incomplete or unknown). It is not a patient-specific order.',
    'Bite-antibiotic considerations are an educational summary of IDSA SSTI 2014 themes (especially hand bites, moderate/severe wounds, and higher-risk hosts; amoxicillin-clavulanate is a commonly taught first-line oral option). No IDSA table was copied. Local NGHA/MOH policy overrides.',
    'Antibiotic choices are discussed at the level of considerations, not as a regional empiric regimen (local microbiology and NGHA / MOH guidance apply).',
    'Animations are richer in v2 (curved needle path with supination, distinct one-hand vs two-hand ties, left-handed mirror, granny-slip and equipment labs) but remain schematic. They cannot replace supervised practice on a pad and then on patients.',
    'Clinic cases are typical Saudi primary-care / ER presentations written for teaching. They are not real patients and do not cover every variant.',
    'Digit adrenaline, abscess packing, and some referral thresholds remain areas of evolving evidence and local variation; the checklists say so.',
    'There are no paid courses, unlocks, or certificates.'
  ],
  privacy:'Progress (checklist ticks, quiz results, spaced-repetition schedules, practice times, case scores, language, handedness) is stored only in this browser’s localStorage under keys starting with sutureTrainer. Nothing is uploaded. If storage is blocked (some file:// or private-browsing settings), the app still runs and tells you that saving failed.',
  howto:'Open index.html from the folder (double-click, or drag it into a browser). After that it works offline. On a phone, copy the whole folder (or unzip the zip) and open index.html in the mobile browser. A language button (ع / EN) switches UI labels and RTL. Case titles and stems have Arabic versions; longer teaching notes and exam details may stay in English. Step cards have Arabic headings.'
};

A.DATA.features = [
  {id:'coach', title:'Bite and spacing coach', titleAr:'مدرب المسافات والشد',
   text:'Place stitches on a practice wound, then adjust a tension slider. The overlay comments on even spacing, symmetric bites, and too-loose vs too-tight tension. Original educational rules — not a published scoring algorithm and not a clinical measurement.'},
  {id:'timer', title:'Timed practice with camera self-review', titleAr:'تدريب موقوت ومراجعة بالكاميرا',
   text:'Practise a knot or stitch against a timer, then score yourself with a short rubric. You are prompted to record the attempt with the phone’s ordinary camera app (this works even when the trainer is opened as a file) and watch it back against the rubric. Accuracy before speed.'},
  {id:'game', title:'Wound-closure decision game', titleAr:'لعبة قرار إغلاق الجرح',
   text:'Short cases. Choose primary closure, delayed closure, secondary intention, or referral, then read why.'},
  {id:'cards', title:'Audio-free EN/AR step cards', titleAr:'بطاقات خطوات بدون صوت',
   text:'Large, swipeable step cards for bench use beside a pad: Arabic and English titles, English clinical text, no sound required.'},
  {id:'srs', title:'Spaced-repetition quiz', titleAr:'اختبار بتكرار متباعد',
   text:'Case-based MCQs with explanations. After each item you can mark Again / Hard / Good (a light SM-2 style schedule stored locally) and see what is due for review on the home page.'}
];

})();
