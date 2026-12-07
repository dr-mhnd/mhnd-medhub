/* MhnD MedHub — Renal: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('renal', {

    'kidney-nephron-anatomy': {
      flashcards: [
        { type: 'Question', front: 'Where does the left renal vein run, and what is the "nutcracker" phenomenon?', back: 'It passes **between the aorta and the SMA** to reach the IVC. Compression there (**nutcracker syndrome**) causes left flank pain, haematuria and a **left varicocele** (the left gonadal vein drains into the left renal vein).' },
        { type: 'Question', front: 'Where do potassium-sparing diuretics act?', back: 'On the **collecting duct**: **spironolactone/eplerenone** block the aldosterone receptor; **amiloride/triamterene** block the epithelial sodium channel (**ENaC**). Risk: **hyperkalaemia**.' },
        { type: 'Question', front: 'Where does acetazolamide act, and what are its uses?', back: '**Proximal tubule** — inhibits **carbonic anhydrase**, causing bicarbonate loss (**normal anion gap metabolic acidosis**). Uses: glaucoma, altitude sickness, idiopathic intracranial hypertension.' },
        { type: 'Question', front: 'Which part of the nephron is most vulnerable to ischaemia?', back: 'The **proximal tubule (S3 segment)** and the **thick ascending limb** in the outer medulla, because of high metabolic demand and relatively low oxygen supply. This is the site of ischaemic **acute tubular necrosis**.' },
        { type: 'Question', front: 'Horseshoe kidney: what stops its ascent?', back: 'The fused lower poles get caught under the **inferior mesenteric artery**. It is associated with **Turner syndrome** and trisomies, and increases the risk of stones, infection and obstruction.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 15-year-old girl with short stature, a webbed neck and widely spaced nipples has an abdominal ultrasound. Both kidneys are fused at their lower poles and lie lower than normal.',
          ask: 'Which structure prevented the ascent of the fused kidneys?',
          options: ['Superior mesenteric artery', 'Inferior mesenteric artery', 'Coeliac trunk', 'Renal arteries', 'Common iliac arteries'],
          answer: 1,
          explanation: 'A **horseshoe kidney** gets trapped beneath the **inferior mesenteric artery** during ascent. It is associated with **Turner syndrome** (45,X). Complications include PUJ obstruction, stones and infection.'
        },
        {
          type: 'recall',
          question: 'A patient on spironolactone and ramipril develops a potassium of 6.6 mmol/L. Where does spironolactone act?',
          options: ['Proximal convoluted tubule', 'Thick ascending limb', 'Distal convoluted tubule', 'Cortical collecting duct (principal cells)', 'Glomerulus'],
          answer: 3,
          explanation: '**Spironolactone** blocks **aldosterone receptors** in the **principal cells of the collecting duct**, reducing Na⁺ reabsorption and K⁺ secretion. Combined with an ACE inhibitor, it can cause dangerous **hyperkalaemia**.'
        },
        {
          type: 'vignette',
          question: 'A 22-year-old climber takes a drug to prevent acute mountain sickness. A week later his venous bicarbonate is 17 mmol/L with a normal anion gap.',
          ask: 'Which drug and nephron site explain this?',
          options: ['Furosemide — thick ascending limb', 'Acetazolamide — proximal tubule', 'Bendroflumethiazide — distal tubule', 'Amiloride — collecting duct', 'Mannitol — loop of Henle'],
          answer: 1,
          explanation: '**Acetazolamide** inhibits **carbonic anhydrase** in the **proximal tubule**, causing bicarbonaturia and a **normal anion gap metabolic acidosis**. The acidosis stimulates breathing, which helps acclimatisation at altitude.'
        },
        {
          type: 'recall',
          question: 'Why does a left-sided renal tumour sometimes cause a new left varicocele?',
          options: ['The left testicular artery arises from the left renal artery', 'The left testicular vein drains into the left renal vein', 'The left testicular vein drains into the IVC', 'The left ureter compresses the spermatic cord', 'Lymphatic spread to inguinal nodes'],
          answer: 1,
          explanation: 'The **left gonadal vein drains into the left renal vein**, while the right drains straight into the IVC. Tumour extension into the left renal vein obstructs the gonadal vein, causing a **left varicocele** that does not empty when lying down.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old man has a cardiac arrest with 25 minutes of low-flow circulation. Two days later his creatinine has tripled. Urine microscopy shows muddy brown granular casts.',
          ask: 'Which nephron segments were most damaged?',
          options: ['Glomerular podocytes', 'Proximal tubule (straight portion) and thick ascending limb', 'Collecting ducts in the papilla', 'Bowman capsule', 'Juxtaglomerular apparatus'],
          answer: 1,
          explanation: 'Ischaemic **acute tubular necrosis** mainly damages the **straight proximal tubule (S3)** and the **thick ascending limb** in the outer medulla, where oxygen demand is high and supply low. Shed tubular cells form **muddy brown casts**.'
        }
      ]
    },

    'gfr-raas-acid-base': {
      flashcards: [
        { type: 'Question', front: 'Causes of high anion gap metabolic acidosis? (MUDPILES)', back: '**M**ethanol, **U**raemia, **D**iabetic (and alcoholic/starvation) ketoacidosis, **P**aracetamol/propylene glycol, **I**ron/isoniazid, **L**actic acidosis, **E**thylene glycol, **S**alicylates.' },
        { type: 'Question', front: 'Causes of metabolic alkalosis?', back: '**Vomiting/NG suction**, **diuretics** (loop/thiazide), **hyperaldosteronism** (Conn), Cushing syndrome, Bartter/Gitelman, and excess alkali intake. Divide by urine chloride: low (vomiting) vs high (diuretics, mineralocorticoid excess).' },
        { type: 'Question', front: 'What is the osmolar gap, and when is it raised?', back: 'Measured minus calculated osmolality (2Na + urea + glucose). **> 10 mOsm/kg** suggests unmeasured osmoles — **methanol, ethylene glycol**, ethanol, mannitol.' },
        { type: 'Question', front: 'Renal tubular acidosis type 1 vs type 2 vs type 4?', back: '**Type 1 (distal)**: cannot secrete H⁺, urine pH > 5.5, **hypokalaemia**, **stones**. **Type 2 (proximal)**: bicarbonate wasting, hypokalaemia, Fanconi. **Type 4**: hypoaldosteronism, **hyperkalaemia**, often diabetes.' },
        { type: 'Question', front: 'How does the kidney compensate for a respiratory acidosis?', back: 'By **retaining bicarbonate** and excreting more H⁺ (as NH₄⁺). It takes **3–5 days** to be complete. Chronic compensation raises HCO₃⁻ by about **3.5 mmol/L per 10 mmHg** rise in PaCO₂.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 40-year-old man is brought in confused after drinking antifreeze. pH 7.12, HCO₃⁻ 8 mmol/L, anion gap 28 and osmolar gap 30. Urine microscopy shows envelope-shaped crystals.',
          ask: 'What is the specific antidote?',
          options: ['N-acetylcysteine', 'Fomepizole', 'Naloxone', 'Desferrioxamine', 'Flumazenil'],
          answer: 1,
          explanation: '**Ethylene glycol** poisoning: high anion gap acidosis, raised osmolar gap and **calcium oxalate crystals**. **Fomepizole** (or ethanol) inhibits **alcohol dehydrogenase**, stopping toxic metabolites forming. **Haemodialysis** for severe cases.'
        },
        {
          type: 'recall',
          question: 'Which acid–base disturbance does prolonged vomiting cause?',
          options: ['High anion gap metabolic acidosis', 'Hypochloraemic metabolic alkalosis', 'Respiratory acidosis', 'Normal anion gap metabolic acidosis', 'Respiratory alkalosis'],
          answer: 1,
          explanation: 'Loss of gastric **HCl** causes a **hypochloraemic metabolic alkalosis**. Volume depletion activates aldosterone, causing **hypokalaemia** and paradoxical aciduria. Treat with **0.9% saline and potassium**.'
        },
        {
          type: 'vignette',
          question: 'A 30-year-old woman with Sjögren syndrome has recurrent kidney stones. Bloods show K⁺ 2.9 mmol/L, Cl⁻ 115 mmol/L, HCO₃⁻ 15 mmol/L and a normal anion gap. Urine pH is 6.5 despite the acidosis.',
          ask: 'What is the most likely diagnosis?',
          options: ['Type 1 (distal) renal tubular acidosis', 'Type 2 (proximal) renal tubular acidosis', 'Type 4 renal tubular acidosis', 'Diabetic ketoacidosis', 'Lactic acidosis'],
          answer: 0,
          explanation: '**Distal (type 1) RTA**: failure of H⁺ secretion → **urine pH > 5.5** despite acidosis, **hypokalaemia** and **calcium phosphate stones/nephrocalcinosis**. It is associated with autoimmune disease (Sjögren, SLE). Treat with oral bicarbonate or citrate.'
        },
        {
          type: 'recall',
          question: 'An aspirin overdose typically causes which acid–base picture early on in an adult?',
          options: ['Pure metabolic alkalosis', 'Respiratory alkalosis followed by high anion gap metabolic acidosis', 'Respiratory acidosis only', 'Normal anion gap metabolic acidosis', 'Metabolic alkalosis with respiratory acidosis'],
          answer: 1,
          explanation: '**Salicylates** directly stimulate the respiratory centre (**respiratory alkalosis**) and then cause a **high anion gap metabolic acidosis** (uncoupling of oxidative phosphorylation). A mixed picture is typical. Treat with **IV sodium bicarbonate** (urinary alkalinisation) ± haemodialysis.'
        },
        {
          type: 'vignette',
          question: 'A 65-year-old man with type 2 diabetes and CKD stage 3 has a potassium of 6.0 mmol/L and a mild normal anion gap metabolic acidosis. He is not on any potassium-raising drugs. Renin and aldosterone are both low.',
          ask: 'What is the most likely diagnosis?',
          options: ['Type 1 renal tubular acidosis', 'Type 2 renal tubular acidosis', 'Type 4 renal tubular acidosis (hyporeninaemic hypoaldosteronism)', 'Conn syndrome', 'Bartter syndrome'],
          answer: 2,
          explanation: '**Type 4 RTA** is caused by low aldosterone or aldosterone resistance, typically **hyporeninaemic hypoaldosteronism in diabetic nephropathy**. It is the only RTA with **hyperkalaemia**. Treat with a low-potassium diet, loop diuretics or fludrocortisone.'
        }
      ]
    },

    'acute-kidney-injury': {
      flashcards: [
        { type: 'Question', front: 'Pre-renal, renal and post-renal AKI — examples?', back: '**Pre-renal**: dehydration, haemorrhage, sepsis, heart failure, drugs (ACEi, NSAIDs). **Renal**: ATN, glomerulonephritis, interstitial nephritis, rhabdomyolysis. **Post-renal**: prostatic obstruction, stones, tumours, blocked catheter.' },
        { type: 'Question', front: 'Rhabdomyolysis: lab findings and treatment?', back: 'Very high **CK** (> 5× ULN), **myoglobinuria** (dipstick blood +, no red cells on microscopy), hyperkalaemia, hyperphosphataemia, hypocalcaemia. Treat with **aggressive IV fluids** targeting urine output ~200–300 mL/h.' },
        { type: 'Question', front: 'Contrast-induced nephropathy: risk factors and prevention?', back: 'Risk: **CKD**, diabetes, dehydration, high contrast dose. Prevent with **IV isotonic fluid** before and after, the lowest contrast dose, and holding nephrotoxins. Creatinine peaks at **2–5 days**.' },
        { type: 'Question', front: 'What are the first steps in managing AKI?', back: 'Assess volume status and **fluid-resuscitate** if dry, check **potassium** and treat hyperkalaemia, review and **stop nephrotoxic drugs**, catheterise/bladder scan, dipstick the urine, and request a **renal ultrasound** within 24 h if obstruction is suspected.' },
        { type: 'Question', front: 'Which drugs are commonly "held" during an acute illness to prevent AKI? (sick day rules)', back: '**SADMANS**: **S**ulfonylureas, **A**CE inhibitors, **D**iuretics, **M**etformin, **A**RBs, **N**SAIDs, **S**GLT2 inhibitors.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 32-year-old man is found after lying on the floor for 18 hours following a drug overdose. His urine is dark brown. Dipstick is strongly positive for blood, but microscopy shows no red cells. CK is 85,000 U/L and K⁺ 6.1 mmol/L.',
          ask: 'What is the most important initial treatment?',
          options: ['IV furosemide', 'Aggressive IV crystalloid to maintain a high urine output', 'IV mannitol alone', 'Immediate kidney biopsy', 'Restrict fluids'],
          answer: 1,
          explanation: '**Rhabdomyolysis**: myoglobin gives a positive blood dipstick without red cells. Treat with **aggressive IV fluids** to flush myoglobin and prevent tubular injury, and **treat hyperkalaemia**. Dialysis is needed for refractory hyperkalaemia, acidosis or anuria.'
        },
        {
          type: 'recall',
          question: 'Which of the following is a post-renal cause of AKI?',
          options: ['Septic shock', 'Benign prostatic hyperplasia', 'Acute tubular necrosis', 'Gentamicin toxicity', 'Haemorrhage'],
          answer: 1,
          explanation: '**Benign prostatic hyperplasia** causes **bladder outlet obstruction** — a post-renal cause. Sepsis and haemorrhage are pre-renal; ATN and gentamicin toxicity are intrinsic renal causes.'
        },
        {
          type: 'vignette',
          question: 'A 68-year-old woman with diabetes and CKD stage 3b (eGFR 38) needs a contrast CT of her abdomen. She takes metformin, ramipril and furosemide.',
          ask: 'What is the most appropriate step to reduce her risk of contrast-associated AKI?',
          options: ['Give IV isotonic fluid before and after the scan', 'Give oral N-acetylcysteine only', 'Avoid all imaging', 'Start haemodialysis after the scan', 'Double her furosemide dose'],
          answer: 0,
          explanation: 'For high-risk patients, give **IV isotonic fluids** (0.9% saline or bicarbonate) before and after contrast, use the **lowest dose**, and consider withholding **metformin**, diuretics and other nephrotoxins temporarily. N-acetylcysteine has no proven benefit.'
        },
        {
          type: 'recall',
          question: 'Which drug is an important cause of intrinsic AKI through direct tubular toxicity?',
          options: ['Paracetamol at therapeutic dose', 'Gentamicin', 'Amlodipine', 'Omeprazole at standard dose for one week', 'Metoprolol'],
          answer: 1,
          explanation: '**Aminoglycosides** (gentamicin) are directly toxic to the **proximal tubule**, causing ATN, especially with high troughs or prolonged use. Monitor levels. Other tubular toxins: amphotericin, cisplatin, IV contrast.'
        },
        {
          type: 'vignette',
          question: 'A 78-year-old man has vomiting and diarrhoea for 3 days. He takes ramipril, furosemide, metformin and ibuprofen. Creatinine has risen from 95 to 210 µmol/L. He is clinically dehydrated.',
          ask: 'Besides IV fluids, what is the most appropriate step?',
          options: ['Continue all medications', 'Withhold ramipril, furosemide, metformin and ibuprofen', 'Add spironolactone', 'Start an ARB', 'Give IV gentamicin'],
          answer: 1,
          explanation: 'He has **pre-renal AKI**. Following **sick day rules**, stop **ACE inhibitors, diuretics, metformin and NSAIDs** while unwell. Restart once he is eating and drinking and renal function has recovered.'
        }
      ]
    },

    'chronic-kidney-disease': {
      flashcards: [
        { type: 'Question', front: 'Most common causes of CKD?', back: '**Diabetic nephropathy** (most common), **hypertension**, glomerulonephritis, **polycystic kidney disease**, renovascular disease, chronic pyelonephritis and obstructive uropathy.' },
        { type: 'Question', front: 'What BP target is recommended in CKD with albuminuria?', back: 'Generally **< 130/80 mmHg** (KDIGO suggests systolic < 120 mmHg where tolerated). Use an **ACE inhibitor or ARB** first-line when ACR is raised.' },
        { type: 'Question', front: 'What is the urine ACR, and what are the A categories?', back: 'The **albumin:creatinine ratio**. **A1**: < 3 mg/mmol. **A2**: 3–30. **A3**: > 30. Albuminuria predicts CKD progression and cardiovascular risk independently of eGFR.' },
        { type: 'Question', front: 'Autosomal dominant polycystic kidney disease: genes and extrarenal features?', back: '**PKD1** (chr 16, more severe) and **PKD2** (chr 4). Extra-renal: **liver cysts**, **berry aneurysms** (SAH), mitral valve prolapse, diverticulosis. **Tolvaptan** slows cyst growth.' },
        { type: 'Question', front: 'Which renal replacement options exist for end-stage kidney disease?', back: '**Haemodialysis** (via AV fistula preferred), **peritoneal dialysis**, and **kidney transplantation** (best survival and quality of life). Conservative care is an option for frail patients.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 38-year-old man has hypertension, bilateral flank masses and microscopic haematuria. His father had kidney failure and died of a brain haemorrhage. Ultrasound shows bilaterally enlarged kidneys with multiple cysts.',
          ask: 'Which extrarenal complication should he be counselled about?',
          options: ['Pulmonary fibrosis', 'Intracranial berry aneurysm', 'Optic neuritis', 'Pancreatic insufficiency', 'Retinal detachment'],
          answer: 1,
          explanation: '**ADPKD** is associated with **intracranial berry aneurysms** (subarachnoid haemorrhage), especially with a family history of SAH — screening with MR angiography may be offered. Other features: liver cysts, mitral valve prolapse, diverticulosis.'
        },
        {
          type: 'recall',
          question: 'What is the preferred vascular access for long-term haemodialysis?',
          options: ['Tunnelled central venous catheter', 'Arteriovenous fistula', 'Femoral line', 'Peripheral cannula', 'Peritoneal catheter'],
          answer: 1,
          explanation: 'An **arteriovenous fistula** (usually radiocephalic or brachiocephalic) has the **lowest infection and thrombosis rates** and the best long-term survival. It needs 6–8 weeks to mature, so it is created well before dialysis is needed.'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old woman with CKD G4 has fatigue. Hb is 92 g/L (normocytic), ferritin 45 µg/L and transferrin saturation 14%.',
          ask: 'What is the most appropriate first treatment?',
          options: ['Start erythropoietin immediately', 'Correct iron deficiency first', 'Blood transfusion', 'Oral folic acid only', 'No treatment'],
          answer: 1,
          explanation: '**Iron deficiency** must be corrected **before ESA therapy** — ESAs fail without adequate iron. In CKD, aim for ferritin > 100 µg/L and TSAT > 20%, often with **IV iron**. Start an ESA if anaemia persists.'
        },
        {
          type: 'recall',
          question: 'Which lab pattern is typical of CKD–mineral and bone disorder?',
          options: ['High calcium, low phosphate, low PTH', 'Low calcium, high phosphate, high PTH, low active vitamin D', 'Normal calcium, low phosphate, low PTH', 'High calcium, high phosphate, low PTH', 'Low calcium, low phosphate, low PTH'],
          answer: 1,
          explanation: 'In CKD, **phosphate is retained**, **1α-hydroxylation** of vitamin D falls, **calcium drops**, and **PTH rises** (secondary hyperparathyroidism). Treat with phosphate binders, active vitamin D (alfacalcidol) and calcimimetics.'
        },
        {
          type: 'vignette',
          question: 'A 57-year-old woman with type 2 diabetes has eGFR 52 and urine ACR 70 mg/mmol despite maximal losartan and dapagliflozin. BP is 128/78 mmHg and potassium is 4.4 mmol/L.',
          ask: 'Which additional drug has been shown to reduce kidney disease progression in this setting?',
          options: ['Finerenone', 'Amlodipine', 'Bisoprolol', 'Allopurinol', 'Doxazosin'],
          answer: 0,
          explanation: '**Finerenone**, a non-steroidal mineralocorticoid receptor antagonist, reduced CKD progression and cardiovascular events in diabetic kidney disease with albuminuria (**FIDELIO/FIGARO**). Monitor potassium closely.'
        }
      ]
    },

    'glomerular-disease': {
      flashcards: [
        { type: 'Question', front: 'Definition of nephritic syndrome?', back: '**Haematuria** (red cell casts), **hypertension**, **oliguria**, raised creatinine and mild-to-moderate proteinuria (< 3.5 g/day). Caused by **inflammation** of the glomerulus.' },
        { type: 'Question', front: 'Focal segmental glomerulosclerosis (FSGS): associations?', back: 'The commonest cause of nephrotic syndrome in **Black adults**. Secondary causes: **HIV**, heroin, obesity, sickle cell, reflux nephropathy. Steroid response is variable.' },
        { type: 'Question', front: 'Membranous nephropathy: associations?', back: 'Commonest primary nephrotic syndrome in **white adults**. Usually anti-**PLA2R**. Secondary causes: **solid tumours**, hepatitis B, SLE (class V), drugs (gold, penicillamine, NSAIDs).' },
        { type: 'Question', front: 'Rapidly progressive glomerulonephritis — the three immunofluorescence patterns?', back: '**Linear** IgG (anti-GBM disease). **Granular** immune complexes (SLE, post-infectious, IgA). **Pauci-immune** (ANCA vasculitis — GPA, MPA, EGPA). Biopsy shows **crescents**.' },
        { type: 'Question', front: 'Which complement level is low in post-streptococcal GN and lupus nephritis?', back: '**Low C3** in both (lupus also has low C4). Complement is **normal** in IgA nephropathy, anti-GBM disease and ANCA vasculitis.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 55-year-old man has haemoptysis, sinusitis with nasal crusting and rapidly rising creatinine. Urine shows red cell casts. c-ANCA (anti-PR3) is positive. Kidney biopsy shows crescents with minimal immune deposits.',
          ask: 'What is the most likely diagnosis?',
          options: ['Goodpasture syndrome', 'Granulomatosis with polyangiitis', 'IgA nephropathy', 'Lupus nephritis', 'Post-streptococcal glomerulonephritis'],
          answer: 1,
          explanation: '**Granulomatosis with polyangiitis** (formerly Wegener): upper airway (sinusitis, nasal crusting), lung (haemoptysis, nodules) and kidney (**pauci-immune crescentic GN**), with **c-ANCA/PR3**. Treat with steroids plus **rituximab or cyclophosphamide**.'
        },
        {
          type: 'recall',
          question: 'Which glomerular disease is associated with solid tumours (e.g. lung, colon) in older adults?',
          options: ['Minimal change disease', 'Membranous nephropathy', 'IgA nephropathy', 'Alport syndrome', 'Thin basement membrane disease'],
          answer: 1,
          explanation: '**Membranous nephropathy** may be secondary to **solid cancers**, particularly in older patients who are anti-PLA2R negative. Age-appropriate cancer screening is recommended. **Minimal change** can be associated with **Hodgkin lymphoma**.'
        },
        {
          type: 'vignette',
          question: 'A 34-year-old man with HIV that is poorly controlled develops heavy proteinuria (8 g/day) and rising creatinine. Biopsy shows collapsing glomerulosclerosis.',
          ask: 'What is the most likely diagnosis?',
          options: ['Minimal change disease', 'Collapsing focal segmental glomerulosclerosis (HIVAN)', 'Membranoproliferative GN', 'Diabetic nephropathy', 'Amyloidosis'],
          answer: 1,
          explanation: '**HIV-associated nephropathy** is a **collapsing variant of FSGS**, more common in people of African ancestry (APOL1). It presents with nephrotic-range proteinuria and progresses quickly. **Antiretroviral therapy** and ACE inhibitors slow it.'
        },
        {
          type: 'recall',
          question: 'Which of these glomerular diseases has a normal serum C3?',
          options: ['Post-streptococcal glomerulonephritis', 'Lupus nephritis', 'IgA nephropathy', 'Membranoproliferative glomerulonephritis', 'Cryoglobulinaemic GN'],
          answer: 2,
          explanation: 'Complement is **normal** in **IgA nephropathy**, anti-GBM and ANCA vasculitis. It is **low** in post-streptococcal GN, lupus nephritis, MPGN and cryoglobulinaemia (often linked to hepatitis C).'
        },
        {
          type: 'vignette',
          question: 'A 16-year-old boy has microscopic haematuria and mild sensorineural hearing loss. His maternal uncle needed dialysis at 30. Eye examination shows anterior lenticonus.',
          ask: 'What is the most likely diagnosis?',
          options: ['IgA nephropathy', 'Alport syndrome', 'Thin basement membrane disease', 'Fabry disease', 'ADPKD'],
          answer: 1,
          explanation: '**Alport syndrome**: a **type IV collagen** defect (usually X-linked, COL4A5) causing haematuria and progressive kidney failure, **sensorineural deafness** and **eye abnormalities** (anterior lenticonus). Biopsy shows a split, "basket-weave" GBM.'
        }
      ]
    },

    'urinalysis-electrolytes': {
      flashcards: [
        { type: 'Question', front: 'Causes of hypokalaemia?', back: '**GI losses** (vomiting, diarrhoea, laxatives), **diuretics** (loop/thiazide), **hyperaldosteronism**, Cushing syndrome, **insulin** or **β2-agonists** (shift into cells), refeeding, hypomagnesaemia, Bartter/Gitelman.' },
        { type: 'Question', front: 'ECG features of hypokalaemia?', back: '**Flattened/inverted T waves**, **prominent U waves**, ST depression and a prolonged QU interval. Risk of arrhythmias, especially with **digoxin**.' },
        { type: 'Question', front: 'Hypernatraemia: main cause and correction rate?', back: 'Usually **water deficit** (poor intake in the elderly, diabetes insipidus, osmotic diuresis). Correct slowly, no faster than **~10 mmol/L per 24 h** in chronic cases, to avoid **cerebral oedema**.' },
        { type: 'Question', front: 'Symptoms and ECG of hypercalcaemia?', back: '"**Bones, stones, groans, thrones and psychic moans**" — bone pain, renal stones, abdominal pain/constipation, polyuria, confusion/depression. ECG: **short QT**.' },
        { type: 'Question', front: 'Why must hypomagnesaemia be corrected in refractory hypokalaemia?', back: 'Low magnesium **increases renal potassium wasting** (via ROMK channels in the distal nephron). Potassium will not normalise until magnesium is replaced. Low Mg also causes hypocalcaemia by impairing PTH release.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old woman with breast cancer has confusion, constipation and polyuria. Corrected calcium is 3.6 mmol/L. She is clinically dehydrated.',
          ask: 'What is the most appropriate initial treatment?',
          options: ['IV furosemide alone', 'Aggressive IV 0.9% saline followed by IV bisphosphonate', 'Oral calcium-free diet only', 'IV calcium gluconate', 'Oral prednisolone'],
          answer: 1,
          explanation: 'Severe **hypercalcaemia of malignancy**: first **IV 0.9% saline** to restore volume and promote calcium excretion, then an IV **bisphosphonate** (zoledronic acid) or denosumab. Loop diuretics are only used once volume is restored and fluid overload is a concern.'
        },
        {
          type: 'recall',
          question: 'Which ECG change is characteristic of hypokalaemia?',
          options: ['Peaked T waves', 'Prominent U waves', 'Shortened QT interval', 'Sine wave pattern', 'Delta waves'],
          answer: 1,
          explanation: 'Hypokalaemia gives **flattened T waves**, **prominent U waves**, ST depression and a long QU interval. Peaked T waves and a sine-wave pattern are seen in **hyperkalaemia**; a short QT in hypercalcaemia.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old man with alcohol use disorder has a potassium of 2.8 mmol/L. Despite 3 days of IV potassium replacement, it stays at 3.0 mmol/L.',
          ask: 'Which other electrolyte should be checked and corrected?',
          options: ['Sodium', 'Magnesium', 'Chloride', 'Phosphate', 'Bicarbonate'],
          answer: 1,
          explanation: '**Hypomagnesaemia** is common in alcohol use, diuretic use and with PPIs. It increases **renal potassium wasting**, so hypokalaemia will be **refractory** until magnesium is replaced.'
        },
        {
          type: 'recall',
          question: 'What is the main risk of correcting chronic hypernatraemia too quickly?',
          options: ['Central pontine myelinolysis', 'Cerebral oedema', 'Hyperkalaemia', 'Pulmonary embolism', 'Acute tubular necrosis'],
          answer: 1,
          explanation: 'In chronic hypernatraemia, brain cells adapt by generating osmolytes. Rapid lowering of sodium makes water move into cells → **cerebral oedema** and seizures. (Over-rapid correction of **hyponatraemia** causes osmotic demyelination.)'
        },
        {
          type: 'vignette',
          question: 'A 25-year-old woman has a heavily positive urine dipstick for protein. Her 24-hour urine collection shows 4.2 g of protein. Serum albumin is 22 g/L and she has generalised oedema. Cholesterol is 9.5 mmol/L.',
          ask: 'What is the diagnosis?',
          options: ['Nephritic syndrome', 'Nephrotic syndrome', 'Orthostatic proteinuria', 'Acute tubular necrosis', 'Urinary tract infection'],
          answer: 1,
          explanation: '**Nephrotic syndrome**: proteinuria **> 3.5 g/24 h** (or PCR > 300 mg/mmol), **hypoalbuminaemia**, **oedema** and **hyperlipidaemia**. In young adults, biopsy is usually needed to determine the cause (minimal change, FSGS, membranous, lupus).'
        }
      ]
    }

  });
})();
