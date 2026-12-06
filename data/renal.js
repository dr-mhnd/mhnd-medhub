/* MhnD MedHub — Renal System (kidneys & urinary tract) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'renal',
    name: 'Renal System',
    organ: 'Kidneys & Urinary Tract',
    icon: 'kidney',
    description: 'Nephron anatomy, GFR, RAAS and acid–base, AKI, CKD, glomerular disease and electrolyte emergencies.',
    tags: ['kidney', 'renal', 'nephrology', 'urinary', 'nephron', 'electrolytes', 'acid-base', 'glomerulonephritis'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'kidney-nephron-anatomy',
            title: 'Kidney & Nephron Anatomy',
            subtitle: 'Relations, blood supply, nephron segments and the transporters diuretics target',
            keywords: ['kidney', 'nephron', 'glomerulus', 'proximal tubule', 'loop of henle', 'distal tubule', 'collecting duct', 'juxtaglomerular apparatus', 'macula densa', 'renal artery', 'ureter', 'diuretics', 'nkcc2', 'ureteric constriction'],
            summary: {
              overview: 'Each kidney contains about **1 million nephrons**. Every segment of the nephron has **specific transporters**, and knowing them explains how each **diuretic** works, why particular electrolyte disturbances occur, and where stones and other lesions arise along the urinary tract.',
              sections: [
                {
                  heading: 'Gross anatomy',
                  points: [
                    'Retroperitoneal, at **T12–L3**; the **right kidney sits lower** (because of the liver). The left renal vein passes **anterior to the aorta**, under the SMA ("nutcracker").',
                    'Hilum order (anterior → posterior): **vein, artery, pelvis**.',
                    'Ureter: crosses the pelvic brim at the iliac bifurcation; it passes **under the uterine artery / vas deferens** ("water under the bridge").',
                    'Three narrowings where stones lodge: **pelviureteric junction**, **pelvic brim**, **vesicoureteric junction** (narrowest).'
                  ]
                },
                {
                  heading: 'Nephron segments & diuretics',
                  points: [
                    '**Proximal tubule:** reabsorbs ~65% of Na⁺ and water, all glucose and amino acids, most HCO₃⁻ — **acetazolamide** (carbonic anhydrase) and **SGLT2 inhibitors** act here.',
                    '**Thick ascending limb:** **Na⁺–K⁺–2Cl⁻ (NKCC2)**, impermeable to water — **loop diuretics** (furosemide); generates the medullary gradient.',
                    '**Distal convoluted tubule:** **Na⁺–Cl⁻ cotransporter** — **thiazides**; Ca²⁺ reabsorption (PTH-regulated).',
                    '**Collecting duct:** principal cells — **ENaC** (aldosterone) — blocked by **amiloride**; **spironolactone** blocks the aldosterone receptor; **ADH** inserts **aquaporin-2**. Intercalated cells secrete H⁺ or HCO₃⁻.'
                  ]
                },
                {
                  heading: 'Blood supply & JGA',
                  points: [
                    'Renal artery → segmental → interlobar → arcuate → interlobular → **afferent arteriole** → glomerulus → **efferent arteriole** → peritubular capillaries / vasa recta.',
                    'Segmental arteries are **end arteries** → occlusion causes wedge-shaped infarcts.',
                    '**Juxtaglomerular apparatus:** granular cells of the afferent arteriole secrete **renin**; the **macula densa** senses NaCl delivery (tubuloglomerular feedback).',
                    'The **medulla** (especially the thick ascending limb) has low oxygen → vulnerable to ischaemic **acute tubular necrosis**.'
                  ]
                }
              ],
              pearls: [
                'Loops lose Ca²⁺ (**loops lose calcium**); thiazides retain Ca²⁺ — useful in recurrent calcium stones.',
                'Both loops and thiazides cause **hypokalaemia** and metabolic alkalosis; spironolactone/amiloride cause **hyperkalaemia**.',
                'Horseshoe kidney gets trapped under the **inferior mesenteric artery**.'
              ],
              redFlags: [
                'Obstructed + infected kidney (fever + stone + hydronephrosis) → **urological emergency** — urgent nephrostomy or stent.',
                'Sudden flank pain + haematuria in AF → consider **renal infarction**.'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Boron & Boulpaep — Medical Physiology', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Where do loop diuretics act, and on which transporter?', back: '**Thick ascending limb** of the loop of Henle — **Na⁺–K⁺–2Cl⁻ cotransporter (NKCC2)**.' },
              { type: 'Question', front: 'Where do thiazides act, and what is their effect on calcium?', back: '**Distal convoluted tubule** (Na⁺–Cl⁻ cotransporter); they **increase Ca²⁺ reabsorption** (↓ urinary calcium).' },
              { type: 'Question', front: 'Three sites where ureteric stones lodge?', back: '**Pelviureteric junction**, **pelvic brim** (crossing the iliac vessels), **vesicoureteric junction** (narrowest).' },
              { type: 'Term', front: 'Macula densa', back: 'Specialised cells of the distal tubule that sense **NaCl delivery** and regulate GFR (tubuloglomerular feedback) and **renin** release.' },
              { type: 'Question', front: 'Which nephron segment reabsorbs the most sodium?', back: '**Proximal convoluted tubule** (~65%), along with all filtered glucose and amino acids.' }
            ],
            mcqs: [
              {
                type: 'recall',
                question: 'A patient with heart failure is started on furosemide.',
                ask: 'Which transporter does this drug inhibit?',
                options: ['Na⁺–Cl⁻ cotransporter in the distal tubule', 'Na⁺–K⁺–2Cl⁻ cotransporter in the thick ascending limb', 'Epithelial sodium channel in the collecting duct', 'Carbonic anhydrase in the proximal tubule', 'Aquaporin-2 in the collecting duct'],
                answer: 1,
                explanation: '**Loop diuretics** (furosemide, bumetanide) block **NKCC2** in the **thick ascending limb**. Because this segment drives the medullary concentration gradient, they are the most potent diuretics. Side-effects: hypokalaemia, hypomagnesaemia, **hypocalcaemia/hypercalciuria**, metabolic alkalosis and ototoxicity.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old man has recurrent calcium oxalate stones with hypercalciuria on 24-hour urine collection.',
                ask: 'Which diuretic would reduce his urinary calcium excretion?',
                options: ['Furosemide', 'Acetazolamide', 'Indapamide (thiazide-like)', 'Mannitol', 'Bumetanide'],
                answer: 2,
                explanation: '**Thiazide and thiazide-like diuretics** (bendroflumethiazide, indapamide, chlorthalidone) **increase distal Ca²⁺ reabsorption**, which lowers urinary calcium and prevents recurrent calcium stones. Loop diuretics have the opposite effect and increase urinary calcium. Acetazolamide promotes calcium phosphate stones.'
              },
              {
                type: 'vignette',
                question: 'A 34-year-old man has severe loin-to-groin pain. CT KUB shows a 4-mm stone at the narrowest point of the ureter.',
                ask: 'Where is the stone most likely to be?',
                options: ['Renal calyx', 'Pelviureteric junction', 'Where the ureter crosses the pelvic brim', 'Vesicoureteric junction', 'Mid-urethra'],
                answer: 3,
                explanation: 'The **vesicoureteric junction (VUJ)**, where the ureter passes obliquely through the bladder wall, is the **narrowest** point and the commonest site of impaction. The other narrowings are the PUJ and the pelvic brim. Stones < 5 mm usually pass spontaneously; α-blockers can help distal stones of 5–10 mm.'
              },
              {
                type: 'recall',
                question: 'Which cells release renin in response to reduced renal perfusion?',
                options: ['Macula densa cells', 'Juxtaglomerular (granular) cells of the afferent arteriole', 'Mesangial cells', 'Podocytes', 'Principal cells of the collecting duct'],
                answer: 1,
                explanation: '**Juxtaglomerular (granular) cells** in the wall of the **afferent arteriole** secrete **renin** in response to ↓ perfusion pressure (baroreceptor), **β1 sympathetic** stimulation, and ↓ NaCl delivery sensed by the **macula densa**. The macula densa signals; it does not secrete renin.'
              },
              {
                type: 'vignette',
                question: 'During a hysterectomy, the surgeon ligates the uterine artery close to the cervix.',
                ask: 'Which structure runs directly beneath this artery and is at risk?',
                options: ['Internal iliac vein', 'Ureter', 'Obturator nerve', 'Round ligament', 'Femoral nerve'],
                answer: 1,
                explanation: 'The **ureter** passes **under the uterine artery** about 1.5–2 cm lateral to the cervix ("**water under the bridge**"). It is the classic site of iatrogenic ureteric injury during hysterectomy. The same relation exists with the **vas deferens** in men.'
              }
            ]
          }
        ]
      },

      /* ----------------------------- PHYSIOLOGY ---------------------------- */
      {
        id: 'physiology',
        topics: [
          {
            id: 'gfr-raas-acid-base',
            title: 'GFR, RAAS & Acid–Base Balance',
            subtitle: 'Filtration control, renin–angiotensin–aldosterone, ADH and blood-gas interpretation',
            keywords: ['gfr', 'egfr', 'creatinine', 'raas', 'renin', 'angiotensin', 'aldosterone', 'adh', 'vasopressin', 'acid-base', 'anion gap', 'metabolic acidosis', 'metabolic alkalosis', 'winter formula', 'abg', 'mudpiles'],
            summary: {
              overview: 'The kidney keeps the body\'s **volume, osmolality and pH** constant. **GFR** measures its filtering capacity. **RAAS and ADH** regulate sodium and water. Together with the lungs, the kidneys maintain **acid–base balance**, and an organised approach to the blood gas finds the cause.',
              sections: [
                {
                  heading: 'Glomerular filtration',
                  points: [
                    'Normal GFR ~**120 mL/min**. Determined by Starling forces across the glomerular capillary; **autoregulated** (myogenic + tubuloglomerular feedback) over a MAP of ~80–180 mmHg.',
                    '**Afferent dilation / efferent constriction** ↑ GFR. **NSAIDs** constrict the afferent (block prostaglandins); **ACE inhibitors/ARBs** dilate the efferent → both ↓ GFR in low-flow states.',
                    '**Creatinine** rises only after ~50% of GFR is lost and depends on muscle mass; **eGFR (CKD-EPI)** is used clinically.'
                  ]
                },
                {
                  heading: 'RAAS & ADH',
                  points: [
                    '↓ Renal perfusion → **renin** → angiotensinogen → **angiotensin I** → (ACE, lungs) → **angiotensin II**.',
                    'Angiotensin II: vasoconstriction, **efferent arteriole constriction** (preserves GFR), **aldosterone** release, thirst, ADH release.',
                    '**Aldosterone:** ↑ Na⁺ reabsorption via ENaC, ↑ K⁺ and H⁺ secretion in the collecting duct.',
                    '**ADH (vasopressin):** released for ↑ plasma osmolality (most sensitive) or major volume loss → **aquaporin-2** insertion → concentrated urine.'
                  ]
                },
                {
                  heading: 'Approach to the blood gas',
                  points: [
                    '1. **pH**: acidaemia (< 7.35) or alkalaemia (> 7.45). 2. Primary process: **PaCO₂** (respiratory) or **HCO₃⁻** (metabolic).',
                    '3. **Anion gap** = Na⁺ − (Cl⁻ + HCO₃⁻); normal ~**8–12 mmol/L** (correct for low albumin).',
                    '**High anion gap acidosis:** lactate, ketones (DKA), renal failure, toxins (methanol, ethylene glycol, salicylates) — "MUDPILES"/"GOLDMARK".',
                    '**Normal anion gap (hyperchloraemic):** **diarrhoea**, renal tubular acidosis, acetazolamide, large-volume saline. 4. Check compensation — **Winter formula**: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2) mmHg.'
                  ]
                },
                {
                  heading: 'Metabolic alkalosis',
                  points: [
                    '**Chloride-responsive** (urine Cl⁻ < 20): **vomiting**, NG suction, diuretics (after effect) → treat with saline + K⁺.',
                    '**Chloride-resistant:** **hyperaldosteronism** (Conn), Cushing, Bartter/Gitelman syndromes, ongoing diuretic use.'
                  ]
                }
              ],
              pearls: [
                'The "**triple whammy**" — ACE inhibitor/ARB + diuretic + NSAID — can precipitate AKI.',
                'A **creatinine rise of up to ~30%** after starting an ACE inhibitor is acceptable; a bigger rise suggests renal artery stenosis.',
                'Respiratory compensation for metabolic acidosis starts within minutes; renal compensation takes **days**.'
              ],
              redFlags: [
                'High anion gap acidosis with a raised **osmolar gap** → toxic alcohol (methanol/ethylene glycol) — fomepizole and dialysis.',
                'pH < 7.1 or severe hyperkalaemia with acidosis → consider urgent **dialysis**.'
              ],
              sources: ['Guyton & Hall — Textbook of Medical Physiology', 'KDIGO 2024 Clinical Practice Guideline for CKD', 'Oxford Handbook of Clinical Medicine (11th ed.)']
            },
            flashcards: [
              { type: 'Formula', front: 'Anion gap and its normal range', back: '**AG = Na⁺ − (Cl⁻ + HCO₃⁻)** ≈ **8–12 mmol/L** (lower if albumin is low).' },
              { type: 'Formula', front: 'Winter formula', back: 'Expected PaCO₂ in metabolic acidosis = **1.5 × HCO₃⁻ + 8 (± 2)** mmHg. Higher → concurrent respiratory acidosis.' },
              { type: 'Question', front: 'Causes of normal anion gap metabolic acidosis?', back: '**Diarrhoea**, **renal tubular acidosis**, acetazolamide, ureteric diversion, large-volume 0.9% saline, Addison disease.' },
              { type: 'Question', front: 'Effect of angiotensin II on glomerular arterioles?', back: 'Preferential **efferent arteriole constriction** → maintains GFR when perfusion is low (so ACE inhibitors can drop GFR).' },
              { type: 'Question', front: 'Main stimulus for ADH release?', back: '**↑ Plasma osmolality** (osmoreceptors, most sensitive); also a large **↓ in blood volume/pressure**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 24-year-old woman with type 1 diabetes has: pH 7.18, PaCO₂ 3.0 kPa (23 mmHg), HCO₃⁻ 9 mmol/L, Na⁺ 136, Cl⁻ 100 mmol/L.',
                ask: 'Which best describes this acid–base disturbance?',
                options: ['Normal anion gap metabolic acidosis', 'High anion gap metabolic acidosis with appropriate respiratory compensation', 'Mixed metabolic and respiratory acidosis', 'Primary respiratory alkalosis', 'Metabolic alkalosis'],
                answer: 1,
                explanation: 'Anion gap = 136 − (100 + 9) = **27** → **high anion gap metabolic acidosis** (here from **ketones/DKA**). Winter formula: expected PaCO₂ = 1.5 × 9 + 8 = **21.5 ± 2 mmHg**. The measured 23 mmHg is within range, so respiratory compensation is **appropriate**.'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man has had profuse watery diarrhoea for 4 days. Na⁺ 138, Cl⁻ 114, HCO₃⁻ 14 mmol/L; pH 7.28.',
                ask: 'What type of acid–base disorder is present?',
                options: ['High anion gap metabolic acidosis', 'Normal anion gap (hyperchloraemic) metabolic acidosis', 'Metabolic alkalosis', 'Respiratory acidosis', 'Respiratory alkalosis'],
                answer: 1,
                explanation: 'Anion gap = 138 − (114 + 14) = **10** → normal. The loss of **bicarbonate in diarrhoeal stool** is balanced by retention of chloride, producing a **hyperchloraemic (normal AG) metabolic acidosis**. Other causes include renal tubular acidosis and acetazolamide.'
              },
              {
                type: 'vignette',
                question: 'A 74-year-old man on ramipril and furosemide is prescribed ibuprofen for knee pain. A week later his creatinine has doubled.',
                ask: 'What is the main mechanism by which the NSAID reduced his GFR?',
                options: ['Efferent arteriolar dilation', 'Afferent arteriolar constriction from loss of prostaglandins', 'Direct tubular toxicity only', 'Ureteric obstruction', 'Increased renin release'],
                answer: 1,
                explanation: 'In low-flow states, **prostaglandins dilate the afferent arteriole** to maintain GFR. NSAIDs block them, causing **afferent constriction**. Combined with an **ACE inhibitor** (efferent dilation) and a **diuretic** (volume depletion), this is the "**triple whammy**" that precipitates AKI.'
              },
              {
                type: 'vignette',
                question: 'A 19-year-old woman has been vomiting repeatedly for 3 days. pH 7.52, HCO₃⁻ 36 mmol/L, K⁺ 2.9 mmol/L, urine chloride 8 mmol/L.',
                ask: 'What is the most appropriate treatment?',
                options: ['IV sodium bicarbonate', 'IV 0.9% saline with potassium chloride', 'Spironolactone', 'Acetazolamide as first-line', 'Furosemide'],
                answer: 1,
                explanation: 'Vomiting causes loss of HCl and volume → **chloride-responsive metabolic alkalosis** (low urine chloride < 20 mmol/L). Volume depletion activates aldosterone, which worsens K⁺ and H⁺ loss. **Saline plus potassium chloride** restores volume and chloride, allowing the kidney to excrete bicarbonate.'
              },
              {
                type: 'recall',
                question: 'Which hormone is the main regulator of sodium reabsorption in the collecting duct via the epithelial sodium channel (ENaC)?',
                options: ['ADH', 'Aldosterone', 'Atrial natriuretic peptide', 'Parathyroid hormone', 'Angiotensin I'],
                answer: 1,
                explanation: '**Aldosterone** acts on mineralocorticoid receptors in **principal cells** of the collecting duct, increasing **ENaC** and Na⁺/K⁺-ATPase activity: ↑ Na⁺ reabsorption, ↑ **K⁺ secretion** and ↑ H⁺ secretion. That is why hyperaldosteronism causes hypertension, hypokalaemia and metabolic alkalosis.'
              }
            ]
          }
        ]
      },

      /* ----------------------------- PATHOLOGY ----------------------------- */
      {
        id: 'pathology',
        topics: [
          {
            id: 'acute-kidney-injury',
            title: 'Acute Kidney Injury (AKI)',
            subtitle: 'KDIGO staging, pre-renal / intrinsic / post-renal causes and indications for dialysis',
            keywords: ['aki', 'acute kidney injury', 'kdigo', 'pre-renal', 'acute tubular necrosis', 'atn', 'post-renal', 'obstruction', 'muddy brown casts', 'rhabdomyolysis', 'contrast', 'nephrotoxic', 'dialysis indications', 'aeiou', 'urine sodium'],
            summary: {
              overview: 'AKI is a **rapid fall in kidney function**, defined by a rise in **creatinine** or a fall in **urine output**. It is common in hospital and independently increases mortality. Most cases are **pre-renal or ATN**; always exclude **obstruction**, and stop nephrotoxins.',
              sections: [
                {
                  heading: 'KDIGO definition & staging',
                  points: [
                    'AKI: creatinine ↑ **≥ 26.5 µmol/L (0.3 mg/dL) within 48 h**, OR **≥ 1.5× baseline** within 7 days, OR urine output **< 0.5 mL/kg/h for 6 h**.',
                    '**Stage 1:** 1.5–1.9× baseline. **Stage 2:** 2.0–2.9×; UO < 0.5 mL/kg/h for 12 h.',
                    '**Stage 3:** **≥ 3×**, creatinine ≥ 354 µmol/L (4.0 mg/dL), starting RRT, or UO < 0.3 mL/kg/h for 24 h / anuria for 12 h.'
                  ]
                },
                {
                  heading: 'Causes',
                  points: [
                    '**Pre-renal (~60–70%):** hypovolaemia, sepsis, heart failure, cirrhosis (hepatorenal), drugs (ACEi/ARB, NSAIDs). Urine Na⁺ < 20 mmol/L, **FENa < 1%**, bland sediment.',
                    '**Intrinsic:** **acute tubular necrosis** (prolonged ischaemia, aminoglycosides, contrast, **rhabdomyolysis**) — **muddy brown granular casts**, FENa > 2%.',
                    'Other intrinsic causes: **acute interstitial nephritis** (PPIs, penicillins, NSAIDs — rash, eosinophilia, white cell casts); **glomerulonephritis** (blood + protein, **red cell casts**); vascular (vasculitis, HUS/TTP).',
                    '**Post-renal:** prostatic enlargement, stones, pelvic malignancy, blocked catheter → **ultrasound within 24 h** (sooner if pyonephrosis is suspected).'
                  ]
                },
                {
                  heading: 'Management',
                  points: [
                    'Assess volume status; **fluid resuscitate** if hypovolaemic; treat sepsis.',
                    '**Stop/withhold nephrotoxins**: NSAIDs, aminoglycosides, ACEi/ARB, diuretics, **metformin** (lactic acidosis), adjust renally cleared drugs.',
                    'Monitor fluid balance, daily U&Es, **potassium**; urinalysis on every patient (blood/protein → consider GN).',
                    '**Emergency dialysis (AEIOU):** refractory **A**cidosis, **E**lectrolytes (K⁺ > 6.5 refractory), **I**ntoxication (lithium, methanol), fluid **O**verload resistant to diuretics, **U**raemia (pericarditis, encephalopathy).'
                  ]
                }
              ],
              pearls: [
                '**Rhabdomyolysis:** very high CK, dark urine, **dipstick positive for blood but no RBCs** on microscopy (myoglobin) → aggressive IV fluids.',
                'Bladder scan/catheter is a fast way to exclude bladder outlet obstruction.',
                'FENa is unreliable on diuretics — use **fractional excretion of urea** (< 35% = pre-renal).'
              ],
              redFlags: [
                'K⁺ ≥ 6.5 mmol/L or ECG changes → treat **hyperkalaemia** as an emergency.',
                'AKI + haematuria/proteinuria + systemic symptoms (rash, haemoptysis) → **rapidly progressive GN** — urgent nephrology.',
                'Anuria → think **complete obstruction** (or vascular catastrophe) — scan urgently.'
              ],
              sources: ['KDIGO Clinical Practice Guideline for Acute Kidney Injury (2012)', 'NICE NG148 — Acute kidney injury: prevention, detection and management', 'UK Renal Association AKI guideline']
            },
            flashcards: [
              { type: 'Question', front: 'KDIGO definition of AKI?', back: 'Creatinine ↑ **≥ 26.5 µmol/L (0.3 mg/dL) in 48 h**, or **≥ 1.5× baseline** in 7 days, or urine output **< 0.5 mL/kg/h for 6 h**.' },
              { type: 'Question', front: 'Urinary indices: pre-renal vs ATN?', back: '**Pre-renal:** urine Na⁺ < 20, **FENa < 1%**, high urine osmolality. **ATN:** urine Na⁺ > 40, **FENa > 2%**, muddy brown casts.' },
              { type: 'Mnemonic', front: 'Indications for emergency dialysis (AEIOU)', back: '**A**cidosis · **E**lectrolytes (refractory hyperkalaemia) · **I**ntoxication · fluid **O**verload · **U**raemia (pericarditis, encephalopathy).' },
              { type: 'Question', front: 'Which drugs should be withheld in AKI?', back: '**NSAIDs, aminoglycosides, ACEi/ARBs, diuretics, metformin** — and dose-adjust renally cleared drugs ("DAMN" + nephrotoxins).' },
              { type: 'Term', front: 'Acute interstitial nephritis', back: 'Drug-induced (PPIs, penicillins, NSAIDs) inflammation of the interstitium: **fever, rash, eosinophilia**, sterile pyuria, **white cell casts**. Stop the drug ± steroids.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 68-year-old man had baseline creatinine 90 µmol/L. Two days after an emergency laparotomy, it is 280 µmol/L. His urine output has been 0.4 mL/kg/h for the last 14 hours.',
                ask: 'What is his KDIGO AKI stage?',
                options: ['Not AKI', 'Stage 1', 'Stage 2', 'Stage 3', 'Cannot be staged without urine microscopy'],
                answer: 3,
                explanation: 'Creatinine 280/90 = **3.1× baseline** → **stage 3** (≥ 3×). Urine output alone (< 0.5 mL/kg/h for > 12 h) would give stage 2, but staging uses the **worse** of the two criteria.'
              },
              {
                type: 'vignette',
                question: 'An 80-year-old man has a rising creatinine and lower abdominal discomfort. He has not passed urine for 10 hours. Bladder scan shows 1,100 mL.',
                ask: 'What is the most appropriate immediate step?',
                options: ['IV fluid challenge', 'Urethral catheterisation', 'IV furosemide', 'Urgent haemodialysis', 'CT urogram'],
                answer: 1,
                explanation: 'This is **post-renal AKI from acute urinary retention** (usually prostatic obstruction). **Urethral catheterisation** relieves it immediately. Afterwards, monitor for **post-obstructive diuresis** and electrolyte disturbance. Furosemide would be harmful and useless before relieving the obstruction.'
              },
              {
                type: 'vignette',
                question: 'A 26-year-old man is found collapsed after a long seizure and lying on the floor for 18 hours. CK 85,000 U/L; urine is dark; dipstick strongly positive for blood, but microscopy shows no red cells. Creatinine is rising.',
                ask: 'What is the most important initial treatment?',
                options: ['Restrict fluids', 'Aggressive IV crystalloid to maintain high urine output', 'IV furosemide alone', 'Oral sodium bicarbonate only', 'Immediate kidney biopsy'],
                answer: 1,
                explanation: '**Rhabdomyolysis** releases **myoglobin**, which causes tubular obstruction and toxicity → **ATN**. The dipstick detects the haem in myoglobin, but microscopy shows **no RBCs**. Treatment is **aggressive IV crystalloid** (target urine output ~200–300 mL/h) plus monitoring and treatment of **hyperkalaemia**, which can be life-threatening.'
              },
              {
                type: 'vignette',
                question: 'A 55-year-old woman started omeprazole 3 weeks ago. She now has a fever, maculopapular rash and AKI. Urinalysis shows sterile pyuria and white cell casts; FBC shows eosinophilia.',
                ask: 'What is the most likely diagnosis?',
                options: ['Acute tubular necrosis', 'Acute interstitial nephritis', 'Post-streptococcal glomerulonephritis', 'Pre-renal AKI', 'Renal artery stenosis'],
                answer: 1,
                explanation: '**Fever + rash + eosinophilia + sterile pyuria/white cell casts** after starting a new drug is typical of **drug-induced acute interstitial nephritis**. PPIs, β-lactams and NSAIDs are common causes. **Stop the drug**; corticosteroids may speed recovery. Biopsy confirms it if uncertain.'
              },
              {
                type: 'recall',
                question: 'A patient with stage 3 AKI is being reviewed for renal replacement therapy.',
                ask: 'Which finding is NOT, on its own, an indication for emergency dialysis?',
                options: ['K⁺ 7.0 mmol/L refractory to medical treatment', 'Pulmonary oedema unresponsive to diuretics', 'Uraemic pericarditis', 'Severe metabolic acidosis (pH 7.05) despite treatment', 'A creatinine of 400 µmol/L in a stable, euvolaemic patient'],
                answer: 4,
                explanation: 'Dialysis is guided by **complications**, not a creatinine number: refractory **acidosis**, **hyperkalaemia**, **fluid overload**, **uraemic complications** (pericarditis, encephalopathy, bleeding) and **dialysable toxins** (AEIOU). A stable patient with a high creatinine alone does not need emergency dialysis.'
              }
            ]
          },
          {
            id: 'chronic-kidney-disease',
            title: 'Chronic Kidney Disease (CKD)',
            subtitle: 'G and A staging, slowing progression and managing complications',
            keywords: ['ckd', 'chronic kidney disease', 'egfr', 'acr', 'albuminuria', 'sglt2', 'ace inhibitor', 'renal anaemia', 'epo', 'ckd-mbd', 'secondary hyperparathyroidism', 'phosphate', 'renal replacement', 'diabetic nephropathy'],
            summary: {
              overview: 'CKD is abnormal kidney structure or function for **more than 3 months**. It is classified by **GFR (G1–G5)** and **albuminuria (A1–A3)**. The commonest causes are **diabetes and hypertension**. Management aims to **slow progression**, reduce **cardiovascular risk** and treat **complications**.',
              sections: [
                {
                  heading: 'Definition & staging',
                  points: [
                    '**eGFR < 60 mL/min/1.73 m²** or markers of damage (**ACR ≥ 3 mg/mmol**, haematuria, structural abnormality) for **> 3 months**.',
                    'G stages: **G1 ≥ 90**, **G2 60–89**, **G3a 45–59**, **G3b 30–44**, **G4 15–29**, **G5 < 15** (kidney failure).',
                    'A stages (ACR): **A1 < 3**, **A2 3–30**, **A3 > 30 mg/mmol**. Higher G and A both predict progression and CV events.',
                    'Causes: **diabetes**, **hypertension**, glomerulonephritis, polycystic kidney disease, renovascular disease, obstruction/reflux.'
                  ]
                },
                {
                  heading: 'Slowing progression',
                  points: [
                    '**ACE inhibitor or ARB** (maximum tolerated dose) if albuminuria — especially diabetes with ACR ≥ 3, or any CKD with ACR ≥ 30.',
                    '**SGLT2 inhibitor** (e.g. dapagliflozin, empagliflozin) for CKD with albuminuria or diabetes, if eGFR ≥ 20 — reduces progression and CV death.',
                    'BP target **systolic < 120–130 mmHg** where tolerated; **statin** for CV risk; avoid nephrotoxins; finerenone for diabetic CKD with albuminuria.'
                  ]
                },
                {
                  heading: 'Complications',
                  points: [
                    '**Renal anaemia** (↓ EPO; normocytic): correct iron first, then **erythropoiesis-stimulating agents**; target Hb ~100–120 g/L.',
                    '**CKD–mineral bone disorder:** ↓ calcitriol, ↑ phosphate → **secondary hyperparathyroidism** → renal osteodystrophy, vascular calcification. Treat with phosphate restriction/binders, vitamin D (alfacalcidol).',
                    '**Hyperkalaemia, metabolic acidosis** (consider oral sodium bicarbonate), **fluid overload**, hypertension.',
                    'Prepare for **renal replacement therapy** (haemodialysis, peritoneal dialysis, **transplant**) when eGFR approaches ~15; AV fistula needs months to mature.'
                  ]
                }
              ],
              pearls: [
                'Small kidneys on ultrasound suggest **chronic** disease; normal or large kidneys with CKD → diabetes, PKD, amyloid, HIV.',
                'An initial eGFR dip of up to ~30% after starting an **ACEi/ARB** or **SGLT2 inhibitor** is expected and haemodynamic.',
                'Cardiovascular disease, not kidney failure, is the main cause of death in CKD.'
              ],
              redFlags: [
                'Sustained eGFR fall **> 25% with a change in G category**, or ≥ 15 mL/min/year → refer to nephrology.',
                'CKD with **ACR > 70 mg/mmol** or haematuria + proteinuria → nephrology referral.',
                'Uraemic symptoms (pruritus, nausea, pericarditis, confusion) → plan dialysis.'
              ],
              sources: ['KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD', 'NICE NG203 — Chronic kidney disease: assessment and management', 'DAPA-CKD & EMPA-KIDNEY trials']
            },
            flashcards: [
              { type: 'Question', front: 'Definition of CKD?', back: '**eGFR < 60** or markers of kidney damage (e.g. **ACR ≥ 3 mg/mmol**) for **more than 3 months**.' },
              { type: 'Question', front: 'eGFR boundaries for G3a, G3b, G4 and G5?', back: '**G3a 45–59**, **G3b 30–44**, **G4 15–29**, **G5 < 15** mL/min/1.73 m².' },
              { type: 'Question', front: 'Two drug classes that slow CKD progression in albuminuric CKD?', back: '**ACE inhibitors/ARBs** and **SGLT2 inhibitors** (plus finerenone in diabetic CKD).' },
              { type: 'Term', front: 'Secondary hyperparathyroidism in CKD', back: '↓ Calcitriol + **↑ phosphate** + ↓ calcium → **↑ PTH** → renal bone disease. Treat with phosphate binders, low-phosphate diet, alfacalcidol ± cinacalcet.' },
              { type: 'Question', front: 'Why is anaemia common in CKD, and what is checked before EPO?', back: '**↓ Erythropoietin** production. Correct **iron deficiency** first (ferritin, TSAT), then give ESA.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 62-year-old man with type 2 diabetes has eGFR 48 mL/min/1.73 m² and urine ACR 45 mg/mmol on two occasions 3 months apart. He is on metformin and ramipril at the maximum dose. BP 132/80.',
                ask: 'Which additional drug most reduces his risk of CKD progression and cardiovascular death?',
                options: ['Gliclazide', 'SGLT2 inhibitor (e.g. dapagliflozin)', 'Adding an ARB to the ACE inhibitor', 'Allopurinol', 'Spironolactone'],
                answer: 1,
                explanation: '**SGLT2 inhibitors** reduce kidney failure, eGFR decline and **cardiovascular death** in CKD, with or without diabetes (DAPA-CKD, EMPA-KIDNEY, CREDENCE). They are recommended when eGFR ≥ 20. **Dual RAAS blockade** (ACEi + ARB) increases hyperkalaemia and AKI and is not recommended.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old woman with CKD G4 has Hb 92 g/L (normocytic), ferritin 60 µg/L and transferrin saturation 14%.',
                ask: 'What is the most appropriate next step?',
                options: ['Start an erythropoiesis-stimulating agent immediately', 'Correct iron deficiency (e.g. IV iron) before considering ESA', 'Transfuse to Hb 130 g/L', 'Start vitamin B12', 'No treatment needed'],
                answer: 1,
                explanation: 'Renal anaemia is mainly from **↓ EPO**, but **iron deficiency** is common and must be corrected first (ferritin < 100 µg/L or TSAT < 20% in CKD). **IV iron** is often used. ESAs are added if anaemia persists; aim for Hb ~100–120 g/L, since higher targets raise stroke and thrombosis risk.'
              },
              {
                type: 'vignette',
                question: 'A 60-year-old man on haemodialysis has bone pain and pruritus. Calcium 2.05 mmol/L (low), phosphate 2.4 mmol/L (high), PTH markedly raised.',
                ask: 'What is the underlying process?',
                options: ['Primary hyperparathyroidism', 'Secondary hyperparathyroidism from CKD–mineral bone disorder', 'Osteoporosis', 'Vitamin D toxicity', 'Multiple myeloma'],
                answer: 1,
                explanation: 'In CKD, **phosphate retention** and **↓ 1α-hydroxylation** (low calcitriol) lower calcium → **↑ PTH** = **secondary hyperparathyroidism**. Primary hyperparathyroidism causes **high** calcium and **low** phosphate. Treat with dietary phosphate restriction, **phosphate binders**, active vitamin D and calcimimetics (cinacalcet).'
              },
              {
                type: 'recall',
                question: 'A patient\'s eGFR is 38 mL/min/1.73 m² with ACR 12 mg/mmol, stable for over a year.',
                ask: 'How is this CKD classified?',
                options: ['G3a A1', 'G3b A2', 'G4 A2', 'G3b A3', 'G2 A2'],
                answer: 1,
                explanation: 'eGFR 30–44 = **G3b**; ACR 3–30 mg/mmol = **A2** (moderately increased albuminuria). CKD is classified by **both** GFR and albuminuria, because both independently predict progression and cardiovascular risk.'
              },
              {
                type: 'vignette',
                question: 'A 52-year-old man with CKD starts ramipril. Two weeks later his creatinine has risen from 150 to 175 µmol/L (17% rise). K⁺ is 5.2 mmol/L.',
                ask: 'What is the most appropriate action?',
                options: ['Stop ramipril permanently', 'Continue ramipril and recheck renal function', 'Double the dose of ramipril', 'Start dialysis', 'Switch to a combination of ACEi and ARB'],
                answer: 1,
                explanation: 'A creatinine rise of **< 30%** (or eGFR fall < 25%) after starting an ACE inhibitor is an **expected haemodynamic effect** (efferent dilation) and is not a reason to stop. **Continue and monitor**. Stop and investigate (e.g. renal artery stenosis) if the rise is ≥ 30% or K⁺ > 6.0 mmol/L.'
              }
            ]
          },
          {
            id: 'glomerular-disease',
            title: 'Nephrotic vs Nephritic Syndrome',
            subtitle: 'Glomerular disease patterns and the classic causes of each',
            keywords: ['nephrotic syndrome', 'nephritic syndrome', 'glomerulonephritis', 'minimal change', 'membranous', 'fsgs', 'iga nephropathy', 'post-streptococcal', 'anti-gbm', 'goodpasture', 'anca vasculitis', 'rpgn', 'red cell casts', 'proteinuria', 'pla2r'],
            summary: {
              overview: 'Glomerular disease presents along a spectrum. **Nephrotic syndrome** reflects **podocyte injury** → heavy proteinuria. **Nephritic syndrome** reflects **glomerular inflammation** → haematuria, hypertension and AKI. Age, timing and serology point to the cause; **biopsy** usually confirms it in adults.',
              sections: [
                {
                  heading: 'Nephrotic syndrome',
                  points: [
                    'Triad: **proteinuria > 3.5 g/day** (PCR > 300 mg/mmol), **hypoalbuminaemia**, **oedema** — plus hyperlipidaemia.',
                    'Complications: **thrombosis** (loss of antithrombin III; renal vein thrombosis), infection (loss of IgG), hyperlipidaemia, AKI.',
                    '**Minimal change disease:** most common in **children**; normal light microscopy, podocyte effacement on EM; **steroid-responsive**.',
                    '**Membranous nephropathy:** commonest primary cause in **adults** — **anti-PLA2R** antibodies; secondary to malignancy, SLE, hepatitis B, drugs. **FSGS** and **diabetic nephropathy** are other major causes.'
                  ]
                },
                {
                  heading: 'Nephritic syndrome',
                  points: [
                    '**Haematuria** (dysmorphic RBCs, **red cell casts**), **hypertension**, oliguria/AKI, oedema, mild-moderate proteinuria (< 3.5 g/day).',
                    '**IgA nephropathy:** commonest GN worldwide; visible haematuria **1–2 days after** an upper respiratory infection (synpharyngitic).',
                    '**Post-streptococcal GN:** **1–3 weeks after** streptococcal throat/skin infection; **low C3**, raised ASO/anti-DNase B; usually resolves in children.',
                    '**Rapidly progressive GN** (crescents): **anti-GBM** (Goodpasture — pulmonary haemorrhage), **ANCA vasculitis** (GPA: c-ANCA/PR3; MPA: p-ANCA/MPO), immune complex (lupus).'
                  ]
                }
              ],
              table: {
                title: 'Nephrotic vs nephritic',
                headers: ['Feature', 'Nephrotic', 'Nephritic'],
                rows: [
                  ['Proteinuria', '> 3.5 g/day', '< 3.5 g/day'],
                  ['Haematuria', 'Minimal', 'Prominent — red cell casts'],
                  ['Hypertension', 'Variable', 'Common'],
                  ['Oedema', 'Marked (low albumin)', 'Mild–moderate (salt retention)'],
                  ['Renal function', 'Often preserved', 'AKI, oliguria'],
                  ['Examples', 'Minimal change, membranous, FSGS, diabetes', 'IgA, post-strep, anti-GBM, ANCA, lupus']
                ]
              },
              pearls: [
                'Low complement: **post-streptococcal GN, lupus nephritis, membranoproliferative GN** (and cryoglobulinaemia). Normal complement: IgA, anti-GBM, ANCA.',
                'IgA nephropathy: haematuria **within days** of infection; post-strep GN: **weeks** later.',
                'In adults with membranous nephropathy, consider screening for **underlying cancer**.'
              ],
              redFlags: [
                '**Haemoptysis + AKI** (pulmonary–renal syndrome) → anti-GBM or ANCA vasculitis — emergency immunosuppression ± plasma exchange.',
                'Nephrotic patient with flank pain, haematuria or PE → **renal vein thrombosis**.',
                'Rapidly rising creatinine with active sediment → **RPGN** — urgent biopsy.'
              ],
              sources: ['KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases', 'Robbins & Cotran — Pathologic Basis of Disease', 'Oxford Handbook of Clinical Medicine (11th ed.)']
            },
            flashcards: [
              { type: 'Question', front: 'Definition of nephrotic syndrome?', back: '**Proteinuria > 3.5 g/day**, **hypoalbuminaemia**, **oedema** (± hyperlipidaemia, lipiduria).' },
              { type: 'Question', front: 'Commonest cause of nephrotic syndrome in children, and its treatment?', back: '**Minimal change disease** — normal light microscopy, foot-process effacement on EM; **responds to corticosteroids**.' },
              { type: 'Question', front: 'IgA nephropathy vs post-streptococcal GN timing?', back: '**IgA:** haematuria **1–2 days** after URTI, normal C3. **Post-strep:** **1–3 weeks** after infection, **low C3**.' },
              { type: 'Term', front: 'Anti-PLA2R antibody', back: 'Marker of **primary membranous nephropathy** — the commonest cause of nephrotic syndrome in adults.' },
              { type: 'Question', front: 'Why are nephrotic patients prone to thrombosis?', back: 'Urinary loss of **antithrombin III**, ↑ hepatic clotting factor synthesis, haemoconcentration → venous/renal vein thrombosis.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 4-year-old boy has periorbital and leg oedema. Urine dipstick: protein 4+, no blood. Albumin 15 g/L. BP and renal function are normal.',
                ask: 'What is the most likely diagnosis?',
                options: ['Post-streptococcal glomerulonephritis', 'Minimal change disease', 'IgA nephropathy', 'Membranous nephropathy', 'Alport syndrome'],
                answer: 1,
                explanation: 'Heavy proteinuria, **hypoalbuminaemia** and oedema without haematuria, hypertension or renal impairment in a young child is typical of **minimal change disease**. It is treated with **oral corticosteroids** without biopsy, because > 90% respond. Biopsy is reserved for steroid-resistant or atypical cases.'
              },
              {
                type: 'vignette',
                question: 'A 22-year-old man has visible haematuria that started the day after he developed a sore throat. BP 128/78; creatinine normal. Complement C3 is normal.',
                ask: 'What is the most likely diagnosis?',
                options: ['Post-streptococcal glomerulonephritis', 'IgA nephropathy', 'Minimal change disease', 'Anti-GBM disease', 'Bladder cancer'],
                answer: 1,
                explanation: '**Synpharyngitic haematuria** — appearing **1–2 days** after a mucosal infection — with normal complement is typical of **IgA nephropathy**, the commonest glomerulonephritis worldwide. **Post-streptococcal GN** appears **1–3 weeks** after infection and has **low C3**.'
              },
              {
                type: 'vignette',
                question: 'A 9-year-old girl has dark "cola-coloured" urine, periorbital oedema and BP 140/95 mmHg, 2 weeks after impetigo. C3 is low; anti-DNase B is raised.',
                ask: 'What is the most likely diagnosis?',
                options: ['IgA nephropathy', 'Post-streptococcal glomerulonephritis', 'Minimal change disease', 'Haemolytic uraemic syndrome', 'Henoch–Schönlein purpura'],
                answer: 1,
                explanation: '**Nephritic syndrome** (haematuria, hypertension, oedema) **1–3 weeks after** a streptococcal **skin or throat** infection, with **low C3** and positive streptococcal serology (ASO or **anti-DNase B**, which is better for skin infection), is **post-streptococcal GN**. Treatment is supportive (salt/fluid restriction, diuretics, antihypertensives); most children recover fully.'
              },
              {
                type: 'vignette',
                question: 'A 28-year-old man has haemoptysis and rapidly rising creatinine. Urine shows red cell casts. Renal biopsy shows crescents with linear IgG deposition along the glomerular basement membrane.',
                ask: 'What is the diagnosis?',
                options: ['Granulomatosis with polyangiitis', 'Anti-GBM disease (Goodpasture syndrome)', 'Lupus nephritis', 'IgA nephropathy', 'Post-streptococcal GN'],
                answer: 1,
                explanation: '**Linear IgG** deposition along the GBM is diagnostic of **anti-GBM disease**. Antibodies against **type IV collagen** (α3 chain) attack both glomerular and alveolar basement membranes → **pulmonary–renal syndrome**. Treat urgently with **plasma exchange**, corticosteroids and cyclophosphamide. ANCA vasculitis gives **pauci-immune** (no deposits) crescentic GN.'
              },
              {
                type: 'vignette',
                question: 'A 63-year-old man has nephrotic syndrome. Biopsy shows thickened capillary walls with subepithelial immune deposits ("spike and dome"). Serum anti-PLA2R antibodies are negative.',
                ask: 'What is the most important next step?',
                options: ['Reassure — it is primary disease', 'Screen for a secondary cause, especially malignancy', 'Start dialysis', 'Give antibiotics', 'Repeat biopsy immediately'],
                answer: 1,
                explanation: 'This is **membranous nephropathy**. **Anti-PLA2R-negative** disease, particularly in an older adult, raises suspicion of a **secondary cause**: **solid tumours** (lung, colon, prostate…), SLE, hepatitis B/C, drugs (NSAIDs, gold, penicillamine). Age-appropriate **cancer screening** is essential.'
              }
            ]
          }
        ]
      },

      /* ------------------------------ CLINICAL ----------------------------- */
      {
        id: 'clinical',
        topics: [
          {
            id: 'urinalysis-electrolytes',
            title: 'Urinalysis & Electrolyte Emergencies',
            subtitle: 'Dipstick and microscopy, hyperkalaemia and hyponatraemia',
            keywords: ['urinalysis', 'dipstick', 'urine microscopy', 'casts', 'hyperkalaemia', 'calcium gluconate', 'insulin dextrose', 'hyponatraemia', 'siadh', 'osmotic demyelination', 'hypertonic saline', 'peaked t waves', 'urine osmolality'],
            summary: {
              overview: 'Urinalysis is a cheap bedside test that can point straight to a renal diagnosis. **Hyperkalaemia** and **hyponatraemia** are the two electrolyte disorders most likely to kill — or be harmed by the wrong treatment — so a systematic approach is essential.',
              sections: [
                {
                  heading: 'Urinalysis',
                  points: [
                    '**Nitrites + leucocytes:** UTI (nitrites mean Gram-negative bacteria that reduce nitrate, e.g. *E. coli*).',
                    '**Blood + protein** → glomerular disease (check BP, ACR/PCR, renal function). **Blood alone** → stones, infection, **urological cancer** (visible haematuria in > 45 y → urgent referral).',
                    'Microscopy: **red cell casts** = glomerulonephritis; **white cell casts** = pyelonephritis/interstitial nephritis; **muddy brown granular casts** = ATN; **fatty casts/"Maltese cross"** = nephrotic syndrome.',
                    '**Sterile pyuria:** partially treated UTI, **renal TB**, interstitial nephritis, stones, chlamydia.'
                  ]
                },
                {
                  heading: 'Hyperkalaemia',
                  points: [
                    'Causes: AKI/CKD, drugs (**ACEi/ARB, spironolactone**, trimethoprim, NSAIDs), DKA, rhabdomyolysis, Addison disease. Exclude **haemolysed sample** (pseudohyperkalaemia).',
                    'ECG: **peaked T waves** → flattened P, prolonged PR → **wide QRS** → sine wave → VF/asystole.',
                    '**1. Stabilise the myocardium:** **IV calcium gluconate 10% 30 mL** (or chloride) if ECG changes — repeat if ECG changes persist.',
                    '**2. Shift K⁺ into cells:** **IV insulin + glucose** (10 units actrapid in 25 g glucose), **nebulised salbutamol**. **3. Remove K⁺:** potassium binders (Lokelma, patiromer), stop causative drugs, **dialysis** if refractory.'
                  ]
                },
                {
                  heading: 'Hyponatraemia',
                  points: [
                    'Step 1 — **serum osmolality** (exclude pseudo- and hyperglycaemic hyponatraemia). Step 2 — **urine osmolality** (< 100 = water excess: polydipsia, beer potomania). Step 3 — **urine Na⁺** + volume status.',
                    '**Hypovolaemic:** urine Na⁺ < 30 → GI loss; > 30 → diuretics (thiazides!), Addison. **Hypervolaemic:** heart failure, cirrhosis, nephrotic.',
                    '**Euvolaemic:** **SIADH** (urine osm > 100, urine Na⁺ > 30; causes — CNS, lung disease, SCLC, drugs like SSRIs/carbamazepine), hypothyroidism, adrenal insufficiency.',
                    '**Severe symptoms** (seizures, coma) → **150 mL 3% hypertonic saline** over 20 min, repeat until improving. Limit correction to **≤ 10 mmol/L in 24 h** to avoid **osmotic demyelination**.'
                  ]
                }
              ],
              pearls: [
                'Insulin–glucose lowers K⁺ by ~0.6–1.0 mmol/L in 30–60 min; monitor glucose for hypoglycaemia for hours afterwards.',
                'Calcium does **not** lower potassium — it only protects the heart.',
                'Thiazides cause hyponatraemia much more often than loop diuretics.'
              ],
              redFlags: [
                '**K⁺ ≥ 6.5 mmol/L or ECG changes** → emergency treatment and cardiac monitoring.',
                'Hyponatraemia with **seizures, reduced consciousness or vomiting** → hypertonic saline in a monitored setting.',
                'Rapid sodium correction followed by dysarthria, dysphagia or quadriparesis → **osmotic demyelination syndrome**.'
              ],
              sources: ['UK Kidney Association — Treatment of Acute Hyperkalaemia in Adults (2023)', 'European Clinical Practice Guideline on Hyponatraemia (2014)', 'NICE NG12 — Suspected cancer: recognition and referral']
            },
            flashcards: [
              { type: 'Question', front: 'Red cell casts vs white cell casts vs muddy brown casts?', back: '**Red cell casts:** glomerulonephritis. **White cell casts:** pyelonephritis / interstitial nephritis. **Muddy brown:** acute tubular necrosis.' },
              { type: 'Question', front: 'Three steps of hyperkalaemia treatment?', back: '1. **Stabilise the heart** — IV calcium gluconate. 2. **Shift K⁺** — insulin + glucose, salbutamol. 3. **Remove K⁺** — binders, stop drugs, dialysis.' },
              { type: 'Question', front: 'ECG progression in hyperkalaemia?', back: '**Peaked T waves** → loss of P waves / long PR → **broad QRS** → sine wave → VF or asystole.' },
              { type: 'Question', front: 'Maximum safe sodium correction rate in chronic hyponatraemia?', back: '**≤ 10 mmol/L in the first 24 h** (≤ 8 in high-risk patients) to avoid **osmotic demyelination syndrome**.' },
              { type: 'Question', front: 'Biochemistry of SIADH?', back: 'Low serum osmolality, **inappropriately concentrated urine (> 100 mOsm/kg)**, **urine Na⁺ > 30 mmol/L**, euvolaemia, normal thyroid and adrenal function.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 70-year-old man with CKD on ramipril and spironolactone has K⁺ 7.1 mmol/L. ECG shows peaked T waves and a broadened QRS.',
                ask: 'What is the first drug to give?',
                options: ['IV insulin with glucose', 'IV calcium gluconate 10%', 'Oral sodium zirconium cyclosilicate', 'IV furosemide', 'Nebulised salbutamol'],
                answer: 1,
                explanation: 'With **ECG changes**, the immediate priority is to **stabilise the cardiac membrane** with **IV calcium gluconate** (or chloride). It works within minutes but does **not** lower K⁺. Then give **insulin + glucose** (± salbutamol) to shift K⁺ into cells, stop the culprit drugs and remove K⁺ (binders, dialysis).'
              },
              {
                type: 'vignette',
                question: 'A 66-year-old smoker has Na⁺ 121 mmol/L. He is clinically euvolaemic. Serum osmolality 255 mOsm/kg, urine osmolality 480 mOsm/kg, urine Na⁺ 55 mmol/L. TSH and cortisol are normal. CXR shows a central hilar mass.',
                ask: 'What is the most likely cause?',
                options: ['Primary polydipsia', 'SIADH from small cell lung cancer', 'Hypovolaemia from vomiting', 'Thiazide diuretic', 'Heart failure'],
                answer: 1,
                explanation: '**Euvolaemic hypotonic hyponatraemia** with **inappropriately concentrated urine** and **high urine Na⁺**, after excluding hypothyroidism and adrenal insufficiency, is **SIADH**. A central mass in a smoker suggests **small cell lung cancer** producing ectopic ADH. Treat with fluid restriction, then tolvaptan/urea, and treat the cancer.'
              },
              {
                type: 'vignette',
                question: 'A 40-year-old woman with Na⁺ 112 mmol/L has a generalised seizure in the emergency department.',
                ask: 'What is the most appropriate immediate treatment?',
                options: ['Fluid restriction to 800 mL/day', 'IV bolus of 150 mL 3% hypertonic saline', 'IV 0.9% saline 1 L over 1 hour', 'Oral tolvaptan', 'IV 5% dextrose'],
                answer: 1,
                explanation: '**Severe symptomatic hyponatraemia** (seizures, coma) needs urgent **3% hypertonic saline** — **150 mL over 20 min**, repeated (up to 2–3 times) until symptoms settle or Na⁺ rises by ~5 mmol/L. After that, limit the total rise to **≤ 10 mmol/L in 24 h** to avoid osmotic demyelination.'
              },
              {
                type: 'vignette',
                question: 'A 35-year-old woman has dysuria and frequency. Urine dipstick shows leucocytes and nitrites, no blood or protein. She is not pregnant and has no fever or loin pain.',
                ask: 'What do the nitrites indicate?',
                options: ['Glomerular injury', 'Presence of Gram-negative bacteria that reduce nitrate', 'Renal tuberculosis', 'Contamination with vaginal secretions', 'Dehydration'],
                answer: 1,
                explanation: 'Nitrites are produced when **Gram-negative bacteria** (mainly **E. coli**) **reduce urinary nitrate** to nitrite. Together with leucocyte esterase in a symptomatic woman, this strongly supports **uncomplicated cystitis**. Treat with nitrofurantoin or trimethoprim according to local guidance. Note that some organisms (e.g. Enterococcus) do not produce nitrites.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old man notices painless visible haematuria on two occasions. Urine culture is negative. He is a smoker.',
                ask: 'What is the most appropriate next step?',
                options: ['Reassure and repeat the dipstick in 6 months', 'Urgent referral for cystoscopy and upper-tract imaging', 'Treat empirically with antibiotics', 'Renal biopsy', 'Check PSA only'],
                answer: 1,
                explanation: '**Unexplained visible haematuria** in an adult **aged 45 or over** (especially a smoker) requires an **urgent suspected-cancer referral**. The work-up is **cystoscopy** (bladder cancer) plus **CT urogram** (upper-tract tumours, renal cell carcinoma, stones). Painless haematuria is bladder cancer until proven otherwise.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
