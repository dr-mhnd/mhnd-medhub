/* MhnD MedHub — Endocrine System (glands & hormones) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'endocrine',
    name: 'Endocrine System',
    organ: 'Glands & Hormones',
    icon: 'thyroid',
    description: 'Pituitary, thyroid and adrenal anatomy, hormone axes, diabetes and DKA, thyroid and adrenal disease, and dynamic tests.',
    tags: ['endocrine', 'hormones', 'thyroid', 'pituitary', 'adrenal', 'diabetes', 'insulin', 'cortisol', 'endocrinology'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'pituitary-thyroid-adrenal-anatomy',
            title: 'Pituitary, Thyroid & Adrenal Anatomy',
            subtitle: 'Relations that explain symptoms and surgical risks',
            keywords: ['pituitary', 'sella turcica', 'optic chiasm', 'bitemporal hemianopia', 'cavernous sinus', 'thyroid', 'recurrent laryngeal nerve', 'parathyroid', 'thyroglossal cyst', 'adrenal', 'cortex', 'medulla', 'zona glomerulosa', 'zona fasciculata', 'pheochromocytoma'],
            summary: {
              overview: 'Endocrine glands are small, but their **anatomical neighbours** decide how disease presents. Examples are a pituitary tumour pressing on the **optic chiasm**, thyroid surgery threatening the **recurrent laryngeal nerve** and **parathyroids**, and the layered adrenal gland making different hormones in each zone.',
              sections: [
                {
                  heading: 'Pituitary',
                  points: [
                    'Sits in the **sella turcica** of the sphenoid; **optic chiasm** above, **cavernous sinuses** laterally (CN III, IV, V1, V2, VI and the internal carotid artery).',
                    '**Anterior pituitary** (adenohypophysis, from Rathke pouch): GH, PRL, ACTH, TSH, FSH, LH — controlled by hypothalamic hormones via the **hypophyseal portal system**.',
                    '**Posterior pituitary** (neurohypophysis): **ADH and oxytocin**, made in the supraoptic/paraventricular nuclei and transported down axons.',
                    'Macroadenoma compressing the chiasm → **bitemporal hemianopia** (upper quadrants first). Lateral extension → cranial nerve palsies.'
                  ]
                },
                {
                  heading: 'Thyroid & parathyroids',
                  points: [
                    'Two lobes joined by the **isthmus** over tracheal rings 2–4; develops from the **foramen caecum** of the tongue and descends along the **thyroglossal duct**.',
                    'A **thyroglossal cyst** is midline and **moves up on tongue protrusion**.',
                    'Blood supply: **superior thyroid artery** (external carotid) — runs with the **external laryngeal nerve**; **inferior thyroid artery** (thyrocervical trunk) — related to the **recurrent laryngeal nerve**.',
                    'Four **parathyroid glands** on the posterior surface; superior from the 4th pharyngeal pouch, inferior from the **3rd** (with the thymus, so they may be ectopic in the mediastinum).'
                  ]
                },
                {
                  heading: 'Adrenal gland',
                  points: [
                    'Cortex zones (outer → inner) "**GFR — salt, sugar, sex**": **zona Glomerulosa** → **aldosterone**; **zona Fasciculata** → **cortisol**; **zona Reticularis** → **androgens**.',
                    '**Medulla** (neural crest): chromaffin cells → **adrenaline and noradrenaline** — tumour = **phaeochromocytoma**.',
                    'Venous drainage: **right adrenal vein → IVC** directly (short); **left → left renal vein**.'
                  ]
                }
              ],
              pearls: [
                'Unilateral **recurrent laryngeal nerve** injury → **hoarse voice**; bilateral → stridor and airway obstruction.',
                'Post-thyroidectomy **hypocalcaemia** (perioral tingling, Chvostek/Trousseau signs) → parathyroid injury.',
                'Pituitary apoplexy: sudden headache, visual loss and ophthalmoplegia from haemorrhage into an adenoma.'
              ],
              redFlags: [
                '**Thunderclap headache + visual loss + ophthalmoplegia** → **pituitary apoplexy** — IV hydrocortisone and urgent neurosurgical input.',
                'Stridor after thyroid surgery → neck haematoma or bilateral RLN palsy — **open the wound** at the bedside if haematoma.'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Greenspan\'s Basic and Clinical Endocrinology', 'Williams Textbook of Endocrinology']
            },
            flashcards: [
              { type: 'Question', front: 'Visual field defect from a pituitary macroadenoma?', back: '**Bitemporal hemianopia** (compression of the crossing nasal fibres at the **optic chiasm**), often starting in the **upper** quadrants.' },
              { type: 'Mnemonic', front: 'Adrenal cortex zones and products', back: '"**GFR – salt, sugar, sex**": **G**lomerulosa → aldosterone · **F**asciculata → cortisol · **R**eticularis → androgens.' },
              { type: 'Question', front: 'Which nerve runs with the inferior thyroid artery and what does injury cause?', back: '**Recurrent laryngeal nerve** → ipsilateral vocal cord palsy → **hoarseness** (bilateral → stridor).' },
              { type: 'Term', front: 'Thyroglossal cyst', back: 'Midline neck cyst from the thyroglossal duct remnant that **moves up on tongue protrusion** (and swallowing).' },
              { type: 'Question', front: 'What hormones come from the posterior pituitary?', back: '**ADH (vasopressin)** and **oxytocin** — made in the hypothalamus and stored/released from the posterior pituitary.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 48-year-old man keeps bumping into door frames. Visual field testing shows loss of the outer (temporal) half of the visual field in both eyes. He also has reduced libido.',
                ask: 'Where is the lesion?',
                options: ['Left optic nerve', 'Optic chiasm', 'Right optic tract', 'Lateral geniculate body', 'Occipital cortex'],
                answer: 1,
                explanation: '**Bitemporal hemianopia** results from compression of the **crossing nasal retinal fibres** at the **optic chiasm**, typically by a **pituitary macroadenoma**. The reduced libido suggests hypogonadism (from compression of gonadotrophs or hyperprolactinaemia). Arrange a pituitary MRI and a full pituitary hormone profile.'
              },
              {
                type: 'vignette',
                question: 'The day after total thyroidectomy, a 45-year-old woman has tingling around her mouth and fingers. Tapping over her facial nerve causes twitching of the upper lip.',
                ask: 'What is the most likely cause?',
                options: ['Recurrent laryngeal nerve injury', 'Hypocalcaemia from parathyroid injury or removal', 'Thyroid storm', 'Hypokalaemia', 'Hyperventilation only'],
                answer: 1,
                explanation: '**Chvostek sign** and perioral paraesthesia indicate **hypocalcaemia**, usually from accidental **parathyroid removal or devascularisation** during thyroidectomy. Check calcium and PTH; give **IV calcium gluconate** if severe or symptomatic, then oral calcium ± alfacalcidol.'
              },
              {
                type: 'recall',
                question: 'A 21-year-old has a painless midline neck swelling just below the hyoid bone.',
                ask: 'Which finding confirms it is a thyroglossal cyst?',
                options: ['It transilluminates brightly', 'It moves upward with tongue protrusion', 'It lies lateral to the sternocleidomastoid', 'It is pulsatile', 'It moves only when coughing'],
                answer: 1,
                explanation: 'A **thyroglossal cyst** is attached to the remnant of the thyroglossal duct (connected to the foramen caecum and hyoid), so it **rises on tongue protrusion** as well as on swallowing. Thyroid nodules move only with swallowing. Treatment is the **Sistrunk procedure**, which includes excision of the central hyoid.'
              },
              {
                type: 'recall',
                question: 'Which zone of the adrenal cortex is mainly controlled by the renin–angiotensin system rather than ACTH?',
                options: ['Zona fasciculata', 'Zona reticularis', 'Zona glomerulosa', 'Adrenal medulla', 'All zones equally'],
                answer: 2,
                explanation: 'The **zona glomerulosa** makes **aldosterone** under the control of **angiotensin II** and **potassium**. This is why **aldosterone is preserved** in secondary (pituitary) adrenal insufficiency, while it is lost in primary (Addison) disease. Fasciculata and reticularis are ACTH-dependent.'
              },
              {
                type: 'vignette',
                question: 'A 55-year-old woman with a known pituitary macroadenoma develops a sudden severe headache, vomiting, double vision and a drooping left eyelid. BP is 90/60 mmHg.',
                ask: 'What is the most urgent treatment?',
                options: ['Oral cabergoline', 'IV hydrocortisone', 'Lumbar puncture', 'IV levothyroxine', 'Oral desmopressin only'],
                answer: 1,
                explanation: 'This is **pituitary apoplexy** — haemorrhage or infarction of an adenoma causing a sudden headache, visual disturbance and **ophthalmoplegia** (cavernous sinus CN III involvement). Acute **ACTH deficiency** causes life-threatening adrenal crisis, so give **IV hydrocortisone** immediately, then urgent imaging and neurosurgical review.'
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
            id: 'hormone-axes-feedback',
            title: 'Hypothalamic–Pituitary Axes & Feedback',
            subtitle: 'Thyroid, adrenal, gonadal and growth axes; prolactin; reading paired hormone results',
            keywords: ['hypothalamus', 'feedback', 'tsh', 'trh', 'crh', 'acth', 'cortisol', 'gnrh', 'lh', 'fsh', 'prolactin', 'dopamine', 'gh', 'igf-1', 'primary vs secondary', 'insulin', 'glucagon', 'hyperprolactinaemia'],
            summary: {
              overview: 'Most endocrine glands are controlled by a **hypothalamus → pituitary → target gland** cascade with **negative feedback**. Interpreting the **trophic hormone together with the target hormone** shows whether a disorder is **primary** (gland), **secondary** (pituitary) or due to an autonomous source.',
              sections: [
                {
                  heading: 'The main axes',
                  points: [
                    '**Thyroid:** TRH → **TSH** → T4/T3 → negative feedback on both TRH and TSH.',
                    '**Adrenal:** CRH → **ACTH** → **cortisol** (diurnal — peak at ~08:00, nadir at midnight).',
                    '**Gonadal:** pulsatile GnRH → **LH/FSH** → testosterone/oestrogen; inhibin feeds back on FSH.',
                    '**Growth:** GHRH (+) / somatostatin (−) → **GH** → **IGF-1** (liver). GH is pulsatile, so **IGF-1** is the screening test for acromegaly.'
                  ]
                },
                {
                  heading: 'Reading paired results',
                  points: [
                    '**Primary failure:** target hormone ↓, trophic hormone ↑ (e.g. low T4 + **high TSH** = primary hypothyroidism).',
                    '**Secondary failure:** both ↓ or trophic "inappropriately normal" (e.g. low T4 + low/normal TSH = pituitary disease).',
                    '**Primary over-production:** target ↑, trophic **suppressed** (Graves: high T4, TSH < 0.01).',
                    '**Secondary over-production:** both ↑ (TSHoma, pituitary Cushing disease — ↑ ACTH + ↑ cortisol).'
                  ]
                },
                {
                  heading: 'Prolactin & pancreatic hormones',
                  points: [
                    'Prolactin is under **tonic inhibition by dopamine**. Causes of ↑ PRL: **prolactinoma**, **pregnancy**, drugs (**antipsychotics, metoclopramide**), hypothyroidism (↑ TRH), stalk compression ("**disconnection**").',
                    'High prolactin → **galactorrhoea, amenorrhoea, infertility, ↓ libido**. Prolactinoma is treated with **dopamine agonists** (cabergoline) — even macroadenomas shrink.',
                    '**Insulin** (β cells): ↑ glucose uptake (GLUT4 in muscle/fat), glycogenesis, lipogenesis; ↓ gluconeogenesis, lipolysis, ketogenesis; drives **K⁺ into cells**.',
                    '**Glucagon** (α cells) and counter-regulatory hormones (cortisol, GH, adrenaline) raise glucose.'
                  ]
                }
              ],
              pearls: [
                'In pituitary failure, the usual order of hormone loss is **GH → LH/FSH → TSH → ACTH** ("Go Look For The Adenoma"); replace cortisol **before** thyroxine.',
                'Very high prolactin (> 5000 mU/L) suggests a **prolactinoma**; mild elevation with a large mass suggests **stalk compression**.',
                'C-peptide is released in equal amounts with endogenous insulin — low C-peptide + high insulin → **exogenous insulin**.'
              ],
              redFlags: [
                'Starting **levothyroxine** in untreated hypopituitarism can precipitate **adrenal crisis** — give hydrocortisone first.',
                'Hypoglycaemia with high insulin and low C-peptide → **exogenous insulin** (factitious or malicious).'
              ],
              sources: ['Greenspan\'s Basic and Clinical Endocrinology', 'Guyton & Hall — Textbook of Medical Physiology', 'Society for Endocrinology — Clinical Practice Guidance']
            },
            flashcards: [
              { type: 'Question', front: 'Low free T4 with high TSH indicates?', back: '**Primary hypothyroidism** (thyroid failure, intact pituitary feedback).' },
              { type: 'Question', front: 'Low free T4 with low or normal TSH indicates?', back: '**Secondary (central) hypothyroidism** — pituitary or hypothalamic disease (or sick euthyroid).' },
              { type: 'Question', front: 'What hormone tonically inhibits prolactin release?', back: '**Dopamine** from the hypothalamus — so dopamine antagonists (antipsychotics, metoclopramide) raise prolactin.' },
              { type: 'Question', front: 'Best screening test for acromegaly?', back: '**IGF-1** (GH is pulsatile); confirm with an **OGTT** — GH fails to suppress.' },
              { type: 'Question', front: 'In hypopituitarism, which hormone must be replaced first?', back: '**Cortisol (hydrocortisone)** before thyroxine — thyroxine increases cortisol clearance and can precipitate adrenal crisis.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 30-year-old woman has amenorrhoea and galactorrhoea. Pregnancy test is negative. She takes risperidone for schizophrenia. Prolactin is 2,200 mU/L.',
                ask: 'What is the most likely cause of her hyperprolactinaemia?',
                options: ['Prolactinoma', 'Dopamine-receptor blockade by risperidone', 'Primary hyperthyroidism', 'Acromegaly', 'Cushing disease'],
                answer: 1,
                explanation: 'Prolactin is held down by **hypothalamic dopamine**. **Antipsychotics** such as risperidone block D2 receptors → **hyperprolactinaemia** (usually moderate). Consider switching to a prolactin-sparing antipsychotic (e.g. aripiprazole) with psychiatry. If prolactin stays high or very high, MRI the pituitary. Hypothyroidism (not hyperthyroidism) also raises prolactin.'
              },
              {
                type: 'vignette',
                question: 'A 52-year-old man has fatigue and cold intolerance. Free T4 is low and TSH is 0.8 mU/L (normal range). He has a known pituitary macroadenoma.',
                ask: 'What is the diagnosis?',
                options: ['Primary hypothyroidism', 'Secondary (central) hypothyroidism', 'Subclinical hypothyroidism', 'Graves disease', 'Normal thyroid function'],
                answer: 1,
                explanation: 'Low T4 should produce a **high TSH**. An "inappropriately normal" or low TSH means the pituitary is not responding → **central hypothyroidism**. TSH cannot be used to monitor treatment; adjust levothyroxine to **free T4**. Check the other pituitary axes, especially **cortisol**, before starting thyroxine.'
              },
              {
                type: 'vignette',
                question: 'A 46-year-old man has noticed his ring no longer fits, his shoes are tighter and he snores. He has coarse facial features and a prominent jaw.',
                ask: 'What is the best initial screening test?',
                options: ['Random growth hormone', 'Serum IGF-1', 'Serum prolactin', 'Morning cortisol', '24-hour urinary catecholamines'],
                answer: 1,
                explanation: 'These are features of **acromegaly**. GH is **pulsatile**, so a random level is unreliable. **IGF-1** reflects integrated GH secretion and is the screening test. Confirm with an **OGTT**: GH fails to suppress below ~1 µg/L. Then MRI the pituitary; treat with trans-sphenoidal surgery ± somatostatin analogues.'
              },
              {
                type: 'vignette',
                question: 'A 25-year-old woman is admitted with recurrent hypoglycaemia (glucose 1.8 mmol/L). At the time of hypoglycaemia, insulin is very high and C-peptide is undetectable. She works as a nurse.',
                ask: 'What is the most likely cause?',
                options: ['Insulinoma', 'Exogenous insulin administration', 'Sulfonylurea ingestion', 'Addison disease', 'Post-prandial (reactive) hypoglycaemia'],
                answer: 1,
                explanation: 'Endogenous insulin is cleaved from proinsulin together with **C-peptide** in equal amounts. **High insulin with suppressed C-peptide** means insulin is coming from **outside** the body (factitious or malicious injection). An **insulinoma** or **sulfonylureas** raise **both** insulin and C-peptide; a sulfonylurea screen distinguishes them.'
              },
              {
                type: 'recall',
                question: 'Which statement about insulin\'s effects is correct?',
                options: ['It increases hepatic gluconeogenesis', 'It shifts potassium into cells', 'It stimulates lipolysis', 'It promotes ketogenesis', 'It decreases GLUT4 translocation in muscle'],
                answer: 1,
                explanation: 'Insulin stimulates the **Na⁺/K⁺-ATPase**, driving **K⁺ into cells** — which is why insulin–glucose treats hyperkalaemia, and why K⁺ falls during DKA treatment. Insulin also ↑ GLUT4 translocation and glycogen/fat synthesis, and ↓ gluconeogenesis, lipolysis and **ketogenesis**.'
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
            id: 'diabetes-dka-hhs',
            title: 'Diabetes Mellitus, DKA & HHS',
            subtitle: 'Diagnosis, drug choices, and the two hyperglycaemic emergencies',
            keywords: ['diabetes', 'type 1', 'type 2', 'hba1c', 'dka', 'diabetic ketoacidosis', 'hhs', 'hyperosmolar', 'metformin', 'sglt2', 'glp-1', 'insulin', 'hypoglycaemia', 'ketones', 'fixed rate insulin', 'potassium', 'euglycaemic dka'],
            summary: {
              overview: 'Diabetes mellitus is chronic hyperglycaemia from **absolute (type 1)** or **relative (type 2)** insulin deficiency. Long-term control prevents micro- and macrovascular complications. The acute emergencies — **DKA** and **HHS** — follow strict protocols in which **fluids and potassium** matter as much as insulin.',
              sections: [
                {
                  heading: 'Diagnosis & type 2 treatment',
                  points: [
                    'Diagnosis: **HbA1c ≥ 48 mmol/mol (6.5%)**, **fasting glucose ≥ 7.0 mmol/L**, or **random/2-h OGTT ≥ 11.1 mmol/L** (with symptoms; otherwise repeat). Prediabetes: HbA1c 42–47.',
                    'Type 2: lifestyle + **metformin** first-line. Add an **SGLT2 inhibitor** if heart failure, CKD or established cardiovascular disease (or high risk); **GLP-1 receptor agonist** for ASCVD or obesity.',
                    'Other options: DPP-4 inhibitors, sulfonylureas (hypoglycaemia, weight gain), pioglitazone (fluid retention), insulin.',
                    'Complications: **retinopathy, nephropathy, neuropathy** (microvascular); **MI, stroke, PAD** (macrovascular); diabetic foot. Annual review of eyes, feet, ACR, lipids, BP.'
                  ]
                },
                {
                  heading: 'Diabetic ketoacidosis (DKA)',
                  points: [
                    'Diagnosis: **ketones ≥ 3.0 mmol/L** (or urine ++), **glucose > 11 mmol/L** (or known diabetes), **pH < 7.3 and/or HCO₃⁻ < 15**.',
                    'Mostly type 1 (new presentation, missed insulin, infection). Symptoms: abdominal pain, vomiting, **Kussmaul breathing**, ketotic breath, dehydration.',
                    '**Fluids first:** 0.9% saline (1 L over 1 h, then slower). **Fixed-rate IV insulin 0.1 units/kg/h**; **continue long-acting insulin**.',
                    '**Potassium:** add 40 mmol/L to fluids if K⁺ 3.5–5.5; **senior review if < 3.5** (insulin will drop it further). Add **10% glucose** when glucose < 14 mmol/L.'
                  ]
                },
                {
                  heading: 'Hyperosmolar hyperglycaemic state (HHS)',
                  points: [
                    'Older patients with type 2 diabetes; develops over **days**; marked dehydration, confusion.',
                    '**Glucose often > 30 mmol/L**, **osmolality > 320 mOsm/kg**, **no significant ketosis** (< 3.0) or acidosis.',
                    'Treat with **0.9% saline** first — aim for a **gradual** fall in osmolality and glucose. Insulin only if ketones are rising or glucose stops falling with fluids (0.05 units/kg/h).',
                    'High risk of **VTE** — give prophylactic LMWH.'
                  ]
                }
              ],
              table: {
                title: 'DKA vs HHS',
                headers: ['Feature', 'DKA', 'HHS'],
                rows: [
                  ['Typical patient', 'Type 1, younger', 'Type 2, older'],
                  ['Onset', 'Hours', 'Days'],
                  ['Glucose', '> 11 mmol/L', 'Usually > 30 mmol/L'],
                  ['Ketones', '≥ 3.0 mmol/L', '< 3.0 mmol/L'],
                  ['pH / HCO₃⁻', '< 7.3 / < 15', '> 7.3 / > 15'],
                  ['Osmolality', 'Variable', '> 320 mOsm/kg'],
                  ['Insulin', 'Fixed rate 0.1 u/kg/h from the start', 'Only if needed; 0.05 u/kg/h']
                ]
              },
              pearls: [
                '**SGLT2 inhibitors** can cause **euglycaemic DKA** — check ketones in unwell patients even if glucose is near-normal; stop them before surgery or acute illness.',
                'In DKA, measure **capillary ketones** hourly — resolution means ketones < 0.6 and pH > 7.3.',
                'Cerebral oedema (headache, confusion, bradycardia) is a feared complication of DKA treatment in children.'
              ],
              redFlags: [
                'K⁺ < 3.5 mmol/L in DKA → **senior review** — insulin will worsen hypokalaemia and cause arrhythmias.',
                'Reduced GCS, pH < 7.0, ketones > 6, or K⁺ < 3.5 at presentation → **HDU/ICU** level care.',
                'Hypoglycaemia (glucose < 4) with reduced consciousness → IV glucose or IM glucagon.'
              ],
              sources: ['JBDS-IP — The Management of Diabetic Ketoacidosis in Adults (2023)', 'JBDS-IP — Hyperosmolar Hyperglycaemic State in Adults (2022)', 'ADA Standards of Care in Diabetes (2025)', 'NICE NG28 — Type 2 diabetes in adults']
            },
            flashcards: [
              { type: 'Question', front: 'Diagnostic criteria for DKA?', back: '**Ketones ≥ 3.0 mmol/L**, **glucose > 11 mmol/L** (or known diabetes), and **pH < 7.3 and/or HCO₃⁻ < 15 mmol/L**.' },
              { type: 'Question', front: 'Fixed-rate insulin dose in DKA?', back: '**0.1 units/kg/hour** IV — and continue the patient\'s usual **long-acting** insulin.' },
              { type: 'Question', front: 'When is glucose added to the DKA regimen?', back: 'When blood glucose falls **below 14 mmol/L** — add **10% glucose** while continuing insulin to clear the ketones.' },
              { type: 'Question', front: 'Key differences between HHS and DKA?', back: '**HHS:** older, type 2, very high glucose (> 30), **osmolality > 320**, **no ketoacidosis**, develops over days.' },
              { type: 'Question', front: 'HbA1c threshold for diagnosing diabetes?', back: '**≥ 48 mmol/mol (6.5%)** — repeat if the patient has no symptoms.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 19-year-old with type 1 diabetes has vomiting, abdominal pain and deep sighing breaths. Glucose 28 mmol/L, ketones 5.2 mmol/L, pH 7.12, HCO₃⁻ 9, K⁺ 5.1 mmol/L.',
                ask: 'What is the correct initial management?',
                options: ['IV insulin bolus 10 units then stop', '0.9% saline, fixed-rate IV insulin 0.1 units/kg/h, potassium added to fluids, continue long-acting insulin', 'IV sodium bicarbonate', 'Subcutaneous rapid-acting insulin only and discharge', '5% dextrose as the first fluid'],
                answer: 1,
                explanation: 'This is **DKA**. Priorities: **IV 0.9% saline**, a **fixed-rate insulin infusion (0.1 u/kg/h)**, **potassium replacement** (40 mmol/L when K⁺ is 3.5–5.5, as insulin drives K⁺ into cells), continuing basal insulin, and treating the precipitant. Bicarbonate is not routinely given. Add 10% glucose once glucose < 14 mmol/L.'
              },
              {
                type: 'vignette',
                question: 'A 78-year-old woman with type 2 diabetes has been confused and drinking little for 5 days. Glucose 46 mmol/L, Na⁺ 150, urea 20 mmol/L, ketones 0.8 mmol/L, pH 7.36. Calculated osmolality 386 mOsm/kg.',
                ask: 'What is the first-line treatment?',
                options: ['Fixed-rate insulin 0.1 units/kg/h immediately', 'IV 0.9% sodium chloride', 'IV 3% hypertonic saline', 'Oral metformin', 'IV sodium bicarbonate'],
                answer: 1,
                explanation: 'This is **HHS** (very high glucose and osmolality, no ketoacidosis). **IV 0.9% saline** is first-line — fluids alone lower glucose substantially. Aim for a **gradual** fall in osmolality (3–8 mOsm/kg/h) to avoid cerebral oedema or osmotic demyelination. Insulin is added at **0.05 u/kg/h** only if ketones rise or glucose stops falling. Give VTE prophylaxis.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old man with type 2 diabetes (HbA1c 62 mmol/mol on metformin) has heart failure with reduced ejection fraction and eGFR 55.',
                ask: 'Which drug should be added next?',
                options: ['Gliclazide', 'Pioglitazone', 'An SGLT2 inhibitor (e.g. empagliflozin)', 'Saxagliptin', 'NPH insulin'],
                answer: 2,
                explanation: '**SGLT2 inhibitors** reduce **heart-failure hospitalisation**, cardiovascular death and **CKD progression**, independently of glucose lowering. They are recommended in type 2 diabetes with HF, CKD or ASCVD. **Pioglitazone** (fluid retention) and **saxagliptin** (HF hospitalisation signal) should be avoided in heart failure.'
              },
              {
                type: 'vignette',
                question: 'A 50-year-old woman on empagliflozin is admitted with vomiting after gastroenteritis. Glucose 9.5 mmol/L, ketones 4.6 mmol/L, pH 7.21, HCO₃⁻ 12.',
                ask: 'What is the diagnosis?',
                options: ['Gastroenteritis with mild dehydration only', 'Euglycaemic diabetic ketoacidosis', 'Hyperosmolar hyperglycaemic state', 'Lactic acidosis from metformin', 'Starvation ketosis requiring no treatment'],
                answer: 1,
                explanation: '**SGLT2 inhibitors** lower glucose by glycosuria, so **DKA can occur with near-normal glucose** (**euglycaemic DKA**), especially during acute illness, fasting or surgery. Ketonaemia ≥ 3 with acidosis confirms it. Stop the SGLT2 inhibitor and treat as DKA, giving **glucose with insulin** from the start.'
              },
              {
                type: 'recall',
                question: 'An asymptomatic 45-year-old man has an HbA1c of 50 mmol/mol on routine testing.',
                ask: 'What is the correct next step?',
                options: ['Diagnose type 2 diabetes immediately', 'Repeat the HbA1c (or another diagnostic test) to confirm', 'Reassure — this is prediabetes', 'Start insulin', 'Perform a C-peptide test only'],
                answer: 1,
                explanation: 'HbA1c **≥ 48 mmol/mol (6.5%)** is diagnostic, but in an **asymptomatic** person it must be **confirmed by a repeat** test. With classic symptoms (thirst, polyuria, weight loss), a single abnormal result is enough. HbA1c is unreliable in haemoglobinopathies, pregnancy, recent blood loss and suspected type 1 diabetes.'
              }
            ]
          },
          {
            id: 'thyroid-disorders',
            title: 'Hyperthyroidism & Hypothyroidism',
            subtitle: 'Graves, toxic nodules, thyroiditis, Hashimoto, thyroid storm and myxoedema coma',
            keywords: ['hyperthyroidism', 'thyrotoxicosis', 'graves disease', 'trab', 'thyroid eye disease', 'toxic multinodular goitre', 'thyroiditis', 'carbimazole', 'propylthiouracil', 'agranulocytosis', 'radioiodine', 'hypothyroidism', 'hashimoto', 'levothyroxine', 'thyroid storm', 'myxoedema coma', 'subclinical'],
            summary: {
              overview: 'Thyroid hormone sets the **metabolic rate** of nearly every tissue. **Graves disease** and **Hashimoto thyroiditis** — both autoimmune — cause most hyper- and hypothyroidism. TFTs make the diagnosis; **antibodies and uptake scans** find the cause, which decides treatment.',
              sections: [
                {
                  heading: 'Hyperthyroidism (thyrotoxicosis)',
                  points: [
                    'Symptoms: weight loss with ↑ appetite, heat intolerance, tremor, palpitations/**AF**, anxiety, diarrhoea, oligomenorrhoea. Labs: **low TSH, high free T4/T3**.',
                    '**Graves disease** (commonest): **TSH-receptor antibodies (TRAb)**; diffuse goitre, **eye disease** (proptosis, lid retraction), **pretibial myxoedema**, acropachy.',
                    '**Toxic multinodular goitre / toxic adenoma**: hot nodules on scan, older patients. **Thyroiditis** (subacute de Quervain — painful, post-viral; postpartum; amiodarone): **low uptake**, self-limiting.',
                    'Treat: **β-blocker** for symptoms; **carbimazole** (12–18 months titration or block-and-replace); **propylthiouracil** in the **1st trimester**; **radioiodine** (contraindicated in pregnancy, caution with active eye disease) or **thyroidectomy**.'
                  ]
                },
                {
                  heading: 'Hypothyroidism',
                  points: [
                    'Symptoms: fatigue, weight gain, cold intolerance, constipation, dry skin, hair loss, menorrhagia, bradycardia, slow-relaxing reflexes, carpal tunnel. Labs: **high TSH, low free T4**.',
                    'Causes: **Hashimoto thyroiditis** (**anti-TPO** antibodies), **iodine deficiency** (worldwide), post-radioiodine/surgery, drugs (**amiodarone, lithium**), central (pituitary).',
                    'Treat: **levothyroxine** — full dose (~1.6 µg/kg) in young patients; **start low (25 µg) in elderly or cardiac disease**. Recheck TSH **6–8 weeks** after each change.',
                    '**Subclinical hypothyroidism** (high TSH, normal T4): treat if TSH > 10, or consider if symptomatic, pregnant or planning pregnancy.'
                  ]
                },
                {
                  heading: 'Emergencies',
                  points: [
                    '**Thyroid storm:** fever, tachycardia/AF, agitation, delirium, vomiting, heart failure — after surgery, infection or iodine load. Treat: **propranolol**, **PTU** (or carbimazole), **Lugol iodine** (at least 1 hour **after** the thionamide), **hydrocortisone**, supportive care.',
                    '**Myxoedema coma:** hypothermia, bradycardia, hypoventilation, hyponatraemia, confusion — precipitated by infection or cold. Treat: **IV hydrocortisone** first, then **IV levothyroxine/liothyronine**, rewarming, ventilatory support.'
                  ]
                }
              ],
              pearls: [
                '**Carbimazole/PTU → agranulocytosis**: tell every patient to stop it and get an **urgent FBC** if they develop a **sore throat or fever**.',
                'Pregnancy increases levothyroxine requirement by ~25–30% — increase the dose as soon as pregnancy is confirmed.',
                'Separate levothyroxine from **iron, calcium and PPIs** (reduced absorption).'
              ],
              redFlags: [
                'Sore throat or fever on carbimazole → **agranulocytosis** — stop the drug, urgent FBC.',
                'Fever + delirium + tachyarrhythmia in thyrotoxicosis → **thyroid storm** — ICU.',
                'Hypothermia + reduced consciousness in a hypothyroid patient → **myxoedema coma**.'
              ],
              sources: ['NICE NG145 — Thyroid disease: assessment and management (2019)', 'ATA Guidelines for Hyperthyroidism and Other Causes of Thyrotoxicosis (2016)', 'ETA Guideline for the Management of Graves Hyperthyroidism (2018)']
            },
            flashcards: [
              { type: 'Question', front: 'Antibodies in Graves disease vs Hashimoto thyroiditis?', back: '**Graves:** **TSH-receptor antibodies (TRAb)**. **Hashimoto:** **anti-TPO** (and anti-thyroglobulin).' },
              { type: 'Question', front: 'Most serious side-effect of carbimazole?', back: '**Agranulocytosis** — stop and check FBC urgently with any sore throat, mouth ulcers or fever.' },
              { type: 'Question', front: 'Antithyroid drug of choice in the 1st trimester of pregnancy?', back: '**Propylthiouracil** (carbimazole is teratogenic in early pregnancy); switch to carbimazole after the 1st trimester (PTU hepatotoxicity).' },
              { type: 'Question', front: 'How to start levothyroxine in an elderly patient with ischaemic heart disease?', back: '**Start low (12.5–25 µg) and titrate slowly**, checking TSH every 6–8 weeks.' },
              { type: 'Question', front: 'Painful tender goitre after a viral illness with thyrotoxicosis and low uptake?', back: '**Subacute (de Quervain) thyroiditis** — NSAIDs/steroids and β-blockers; antithyroid drugs are not used.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 32-year-old woman has weight loss, palpitations, tremor and a diffuse smooth goitre with a bruit. Her eyes are prominent with lid retraction. TSH < 0.01 mU/L, free T4 48 pmol/L.',
                ask: 'Which test would best confirm the cause?',
                options: ['Anti-TPO antibodies', 'TSH-receptor antibodies (TRAb)', 'Thyroglobulin', 'Serum calcitonin', 'Fine-needle aspiration'],
                answer: 1,
                explanation: 'A diffuse goitre with a bruit and **thyroid eye disease** suggests **Graves disease**, caused by **stimulating TSH-receptor antibodies**. **TRAb** confirms it (high sensitivity and specificity). If TRAb is negative, a technetium uptake scan distinguishes Graves (diffuse ↑ uptake) from toxic nodules or thyroiditis (↓ uptake).'
              },
              {
                type: 'vignette',
                question: 'A 28-year-old woman started carbimazole 3 weeks ago for Graves disease. She now has a sore throat and a temperature of 38.5 °C.',
                ask: 'What is the most appropriate action?',
                options: ['Continue carbimazole and prescribe penicillin V', 'Stop carbimazole and check an urgent full blood count', 'Double the carbimazole dose', 'Switch to levothyroxine', 'Reassure — viral illness'],
                answer: 1,
                explanation: '**Agranulocytosis** is a rare but potentially fatal side-effect of thionamides, usually in the first 3 months. Any **sore throat, fever or mouth ulcers** → **stop the drug** and get an **urgent FBC**. If neutropenic, treat as neutropenic sepsis. PTU carries the same risk, so it is not a safe alternative; radioiodine or surgery is used instead.'
              },
              {
                type: 'vignette',
                question: 'A 41-year-old woman has a painful, tender thyroid and fever 2 weeks after a cold. TSH is suppressed, free T4 is high, ESR is 90 mm/h. Radioiodine uptake scan shows very low uptake.',
                ask: 'What is the appropriate treatment?',
                options: ['Carbimazole', 'Radioactive iodine', 'NSAIDs (or prednisolone if severe) and a β-blocker', 'Total thyroidectomy', 'Levothyroxine immediately'],
                answer: 2,
                explanation: '**Subacute (de Quervain) thyroiditis** releases preformed hormone from inflamed follicles — no new synthesis, so **uptake is low**. Treatment is symptomatic: **NSAIDs** (or prednisolone if severe) and **β-blockers**. **Antithyroid drugs do not help.** A hypothyroid phase may follow before recovery.'
              },
              {
                type: 'vignette',
                question: 'A 76-year-old woman with angina has fatigue and weight gain. TSH 38 mU/L, free T4 5 pmol/L (low). Anti-TPO is positive.',
                ask: 'How should levothyroxine be started?',
                options: ['Full replacement dose of 1.6 µg/kg immediately', 'Low dose (e.g. 25 µg daily) and titrate slowly', 'Liothyronine (T3) IV', 'No treatment — monitor only', 'Carbimazole'],
                answer: 1,
                explanation: 'This is **primary hypothyroidism (Hashimoto)**. In **elderly patients or those with ischaemic heart disease**, a full dose can provoke angina, MI or arrhythmia because myocardial oxygen demand rises suddenly. **Start low (12.5–25 µg)** and increase every 4–6 weeks, guided by TSH.'
              },
              {
                type: 'vignette',
                question: 'Two days after emergency surgery, a 35-year-old woman with untreated Graves disease develops a temperature of 40 °C, HR 170/min in AF, agitation, vomiting and confusion.',
                ask: 'Which combination is most appropriate?',
                options: ['Paracetamol and observation', 'Propranolol, propylthiouracil, then Lugol iodine 1 hour later, plus hydrocortisone', 'Radioiodine immediately', 'Lugol iodine alone before any thionamide', 'Levothyroxine and fluids'],
                answer: 1,
                explanation: '**Thyroid storm** (Burch–Wartofsky criteria): fever, tachyarrhythmia, CNS dysfunction and GI symptoms triggered by stress or surgery. Treat with a **β-blocker** (propranolol), a **thionamide** (PTU also blocks T4 → T3 conversion), **iodine given at least 1 hour after the thionamide** (otherwise it fuels hormone synthesis), **hydrocortisone**, cooling and ICU support.'
              }
            ]
          },
          {
            id: 'adrenal-disorders',
            title: 'Cushing Syndrome & Adrenal Insufficiency',
            subtitle: 'Cortisol excess and deficiency, primary hyperaldosteronism and phaeochromocytoma',
            keywords: ['cushing syndrome', 'cushing disease', 'dexamethasone suppression', 'ectopic acth', 'addison disease', 'adrenal insufficiency', 'adrenal crisis', 'synacthen', 'hydrocortisone', 'sick day rules', 'conn syndrome', 'hyperaldosteronism', 'aldosterone renin ratio', 'phaeochromocytoma', 'metanephrines'],
            summary: {
              overview: 'The adrenal glands make **cortisol, aldosterone and catecholamines**. Too much or too little of each causes characteristic syndromes. Some, like **adrenal crisis**, are acute emergencies; others, like **primary aldosteronism**, are common, underdiagnosed causes of **secondary hypertension**.',
              sections: [
                {
                  heading: 'Cushing syndrome (cortisol excess)',
                  points: [
                    'Features: central obesity, **proximal myopathy**, **purple striae**, easy bruising, moon face, buffalo hump, hypertension, diabetes, osteoporosis, depression, infections.',
                    'Commonest cause: **exogenous steroids**. Endogenous: **pituitary adenoma (Cushing disease, ~70%)**, ectopic ACTH (**small cell lung cancer**, carcinoid), adrenal adenoma/carcinoma.',
                    'Screening: **overnight 1 mg dexamethasone suppression test**, late-night salivary cortisol, 24-h urinary free cortisol.',
                    'Localise: **ACTH** — low → adrenal (CT adrenals); high → pituitary vs ectopic (**high-dose dexamethasone**, pituitary MRI, **inferior petrosal sinus sampling**). Ectopic ACTH often causes **hypokalaemic alkalosis**.'
                  ]
                },
                {
                  heading: 'Adrenal insufficiency',
                  points: [
                    '**Primary (Addison disease):** autoimmune (most common in the developed world), TB (worldwide), metastases, haemorrhage (Waterhouse–Friderichsen). Loss of cortisol **and aldosterone**.',
                    'Features: fatigue, weight loss, abdominal pain, postural hypotension; **hyperpigmentation** (↑ ACTH/MSH — buccal mucosa, palmar creases, scars); **hyponatraemia, hyperkalaemia**, hypoglycaemia.',
                    '**Secondary** (pituitary, or abrupt withdrawal of long-term steroids): **no hyperpigmentation** and no hyperkalaemia (aldosterone preserved).',
                    'Diagnosis: low 9 am cortisol → **short Synacthen test** (failure to rise above the threshold); ACTH high in primary. Treat: **hydrocortisone** (+ **fludrocortisone** in primary) and **sick-day rules**.'
                  ]
                },
                {
                  heading: 'Aldosterone & catecholamine excess',
                  points: [
                    '**Primary hyperaldosteronism (Conn):** hypertension ± **hypokalaemia**, metabolic alkalosis. Screen with the **aldosterone:renin ratio** (high aldosterone, suppressed renin). Bilateral hyperplasia → **spironolactone**; adenoma → adrenalectomy after **adrenal vein sampling**.',
                    '**Phaeochromocytoma:** episodic **headache, sweating, palpitations** with hypertension. Test **plasma free or urinary metanephrines**. Treat with **α-blockade first (phenoxybenzamine)**, then β-blockade, then surgery.',
                    '"Rule of 10s" (classic): ~10% bilateral, extra-adrenal, malignant, familial (MEN2, VHL, NF1) — the familial fraction is now known to be much higher.'
                  ]
                }
              ],
              pearls: [
                '**Sick-day rules:** double the glucocorticoid dose during febrile illness; use IM hydrocortisone if vomiting; carry a steroid emergency card.',
                'Never give a **β-blocker before an α-blocker** in phaeochromocytoma — unopposed α-stimulation causes a hypertensive crisis.',
                'Hyponatraemia + hyperkalaemia + hypotension = adrenal insufficiency until proven otherwise.'
              ],
              redFlags: [
                '**Adrenal crisis** (shock, vomiting, confusion, hyponatraemia, hyperkalaemia) → **IV hydrocortisone 100 mg immediately** + IV fluids — do not wait for test results.',
                'Severe hypertension with headache and sweating → phaeochromocytoma crisis.',
                'Rapid-onset Cushing with hypokalaemia and weight loss → ectopic ACTH (malignancy).'
              ],
              sources: ['Endocrine Society Clinical Practice Guideline: Diagnosis and Treatment of Primary Adrenal Insufficiency (2016)', 'Society for Endocrinology — Emergency management of acute adrenal insufficiency (2016)', 'Endocrine Society Guideline: Primary Aldosteronism (2025); Cushing Syndrome (2008/2015)']
            },
            flashcards: [
              { type: 'Question', front: 'Commonest cause of Cushing syndrome?', back: '**Exogenous (iatrogenic) glucocorticoids.** Commonest endogenous cause: **pituitary adenoma (Cushing disease)**.' },
              { type: 'Question', front: 'Electrolytes in primary adrenal insufficiency?', back: '**Hyponatraemia**, **hyperkalaemia** (aldosterone loss), ± hypoglycaemia and raised urea.' },
              { type: 'Question', front: 'Immediate treatment of adrenal crisis?', back: '**IV/IM hydrocortisone 100 mg** immediately + **IV 0.9% saline** — then 200 mg/24 h.' },
              { type: 'Question', front: 'Screening test for primary hyperaldosteronism?', back: '**Aldosterone:renin ratio** — high aldosterone with **suppressed renin**.' },
              { type: 'Question', front: 'Preoperative drug sequence in phaeochromocytoma?', back: '**α-blocker first (phenoxybenzamine)**, then **β-blocker** — never β first.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 34-year-old woman has fatigue, weight loss, salt craving and dizziness on standing. She has darkened palmar creases and buccal pigmentation. Na⁺ 127, K⁺ 5.8 mmol/L.',
                ask: 'What is the best confirmatory test?',
                options: ['Overnight dexamethasone suppression test', 'Short Synacthen (ACTH stimulation) test', 'Aldosterone:renin ratio', 'Plasma metanephrines', 'Insulin tolerance test as first-line'],
                answer: 1,
                explanation: '**Hyperpigmentation** (from high ACTH/POMC), **hyponatraemia and hyperkalaemia** suggest **primary adrenal insufficiency (Addison disease)**. The **short Synacthen test** shows cortisol failing to rise after synthetic ACTH. A raised plasma ACTH confirms a primary cause; check **21-hydroxylase antibodies** (autoimmune).'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old woman with known Addison disease is brought in with vomiting and diarrhoea for 24 hours. BP 78/40 mmHg, confused. Glucose 3.2 mmol/L.',
                ask: 'What is the most important immediate treatment?',
                options: ['Wait for a cortisol level before treating', 'IV hydrocortisone 100 mg plus IV 0.9% saline', 'Oral fludrocortisone', 'IV dexamethasone only after a Synacthen test', 'Increase oral hydrocortisone to triple dose'],
                answer: 1,
                explanation: '**Adrenal crisis** is life-threatening. Give **hydrocortisone 100 mg IV/IM immediately**, then 200 mg/24 h, together with **IV 0.9% saline** (± glucose). Never delay treatment for tests. At high doses, hydrocortisone also has mineralocorticoid action, so fludrocortisone is not needed acutely. She cannot absorb oral tablets because she is vomiting.'
              },
              {
                type: 'vignette',
                question: 'A 50-year-old man has weight gain, purple abdominal striae, proximal weakness and hypertension. Overnight 1 mg dexamethasone fails to suppress cortisol. Plasma ACTH is undetectable.',
                ask: 'Where is the lesion most likely to be?',
                options: ['Pituitary adenoma', 'Adrenal adenoma', 'Small cell lung cancer', 'Hypothalamus', 'Bronchial carcinoid'],
                answer: 1,
                explanation: 'Confirmed hypercortisolism with a **suppressed ACTH** means cortisol is being produced **autonomously by the adrenal** (adenoma or carcinoma), with negative feedback switching off pituitary ACTH. The next step is **CT of the adrenals**. A high ACTH would point to a pituitary or ectopic source.'
              },
              {
                type: 'vignette',
                question: 'A 42-year-old man has resistant hypertension on three drugs. K⁺ is 3.1 mmol/L without diuretics. Aldosterone is high and renin is suppressed.',
                ask: 'What is the most likely diagnosis?',
                options: ['Renal artery stenosis', 'Primary hyperaldosteronism', 'Cushing disease', 'Phaeochromocytoma', 'Liddle syndrome'],
                answer: 1,
                explanation: 'A **high aldosterone:renin ratio** with hypertension and **hypokalaemia** indicates **primary hyperaldosteronism**, the commonest endocrine cause of secondary hypertension. Renal artery stenosis causes **secondary** hyperaldosteronism (high renin and high aldosterone). Liddle syndrome has **low** aldosterone. Next: confirmatory testing, adrenal CT and **adrenal vein sampling**.'
              },
              {
                type: 'vignette',
                question: 'A 38-year-old woman has paroxysms of pounding headache, sweating and palpitations, with BP up to 220/120 mmHg during attacks. Plasma metanephrines are markedly raised and CT shows a 4-cm adrenal mass.',
                ask: 'What is the correct preoperative medication?',
                options: ['Propranolol alone', 'Phenoxybenzamine (α-blockade), followed by a β-blocker', 'Spironolactone', 'Hydrocortisone', 'Proceed to surgery without preparation'],
                answer: 1,
                explanation: '**Phaeochromocytoma** requires **α-blockade first** (phenoxybenzamine or doxazosin) for 10–14 days, with liberal salt and fluid intake to restore volume. A **β-blocker** is added afterwards to control tachycardia. Giving a β-blocker first leaves α-receptors unopposed → **hypertensive crisis**. Consider genetic testing (MEN2, VHL, SDH).'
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
            id: 'thyroid-function-dynamic-tests',
            title: 'Thyroid Function Tests & Dynamic Endocrine Tests',
            subtitle: 'TFT patterns, sick euthyroid, and when to suppress or stimulate',
            keywords: ['thyroid function tests', 'tft', 'tsh', 'free t4', 'free t3', 'subclinical hyperthyroidism', 'sick euthyroid', 'amiodarone', 'dynamic tests', 'synacthen', 'dexamethasone suppression', 'ogtt', 'water deprivation test', 'diabetes insipidus', 'insulin tolerance test', 'thyroid nodule'],
            summary: {
              overview: 'Endocrine testing follows one simple rule: **if you suspect deficiency, stimulate; if you suspect excess, suppress**. Combined with accurate reading of **TFT patterns**, this covers most endocrine diagnoses you will meet on the wards.',
              sections: [
                {
                  heading: 'TFT patterns',
                  points: [
                    '**↓ TSH, ↑ T4/T3:** primary hyperthyroidism. **↓ TSH, normal T4/T3:** **subclinical hyperthyroidism** (AF and osteoporosis risk in older adults).',
                    '**↑ TSH, ↓ T4:** primary hypothyroidism. **↑ TSH, normal T4:** **subclinical hypothyroidism**; also seen with poor compliance (T4 normalises just before tests).',
                    '**↓/normal TSH, ↓ T4:** **central hypothyroidism** or **non-thyroidal illness (sick euthyroid)** — repeat after recovery.',
                    '**↑ TSH, ↑ T4:** TSH-secreting adenoma or thyroid hormone resistance — or assay interference.',
                    '**Amiodarone** (iodine-rich) causes hypo- or hyperthyroidism; **lithium** causes hypothyroidism and goitre.'
                  ]
                },
                {
                  heading: 'Suppression tests (suspected excess)',
                  points: [
                    '**Overnight 1 mg dexamethasone suppression test:** normal 9 am cortisol < 50 nmol/L → excludes Cushing syndrome.',
                    '**OGTT with GH:** GH should fall below ~1 µg/L after 75 g glucose; failure → **acromegaly**.',
                    '**Saline infusion / captopril test:** aldosterone fails to suppress → **primary aldosteronism**.'
                  ]
                },
                {
                  heading: 'Stimulation tests (suspected deficiency)',
                  points: [
                    '**Short Synacthen test:** 250 µg tetracosactide; cortisol at 30 (± 60) min — a low peak → **adrenal insufficiency** (threshold depends on the assay, often ~430–450 nmol/L).',
                    '**Insulin tolerance test:** hypoglycaemia should raise **GH and cortisol** — gold standard for pituitary reserve (contraindicated in epilepsy and IHD).',
                    '**Water deprivation test:** polyuria — urine fails to concentrate → **diabetes insipidus** (now called arginine vasopressin deficiency/resistance). Response to **desmopressin** → **cranial**; no response → **nephrogenic**. Primary polydipsia concentrates normally.'
                  ]
                },
                {
                  heading: 'Thyroid nodules',
                  points: [
                    'Check **TSH**: low → **uptake scan** (hot nodules are rarely malignant). Normal/high → **ultrasound** with U-grading (U3–U5 → **FNA**, Thy/Bethesda classification).',
                    'Red flags: rapid growth, hard fixed nodule, **hoarseness**, cervical lymphadenopathy, previous neck irradiation, age < 20 or > 60.'
                  ]
                }
              ],
              pearls: [
                'Biotin supplements interfere with many immunoassays (TFTs, troponin) — stop for 2–3 days before testing.',
                'In acute illness, **don\'t** act on mildly abnormal TFTs — repeat after recovery.',
                'Normal cortisol varies with the time of day — always take a basal cortisol at **~9 am**.'
              ],
              redFlags: [
                'Thyroid nodule with **stridor, hoarseness or rapid growth** → urgent 2-week-wait referral (anaplastic carcinoma, lymphoma).',
                'Severe polyuria with hypernatraemia and no access to water → dangerous dehydration in DI.'
              ],
              sources: ['British Thyroid Association — UK Guidelines for the Use of Thyroid Function Tests', 'BTA Guidelines for the Management of Thyroid Cancer (2014)', 'Society for Endocrinology — Endocrine Dynamic Function Tests guidance']
            },
            flashcards: [
              { type: 'Question', front: 'Golden rule of dynamic endocrine testing?', back: '**Suspect excess → suppress** (e.g. dexamethasone, OGTT). **Suspect deficiency → stimulate** (e.g. Synacthen, insulin tolerance).' },
              { type: 'Question', front: 'Low TSH with normal free T4 and T3?', back: '**Subclinical hyperthyroidism** (or recovery/non-thyroidal illness) — risk of **AF and osteoporosis** in the elderly.' },
              { type: 'Question', front: 'How does the water deprivation test distinguish cranial from nephrogenic DI?', back: 'Both fail to concentrate urine. **Cranial:** urine concentrates after **desmopressin**. **Nephrogenic:** no response.' },
              { type: 'Question', front: 'What does a normal overnight dexamethasone suppression test show?', back: '9 am cortisol **< 50 nmol/L** after 1 mg dexamethasone at midnight → Cushing syndrome unlikely.' },
              { type: 'Question', front: 'First test for a thyroid nodule?', back: '**TSH**: if low → uptake scan; if normal/high → **ultrasound ± FNA**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 68-year-old man in ICU with severe pneumonia has TSH 0.2 mU/L (low), free T4 at the lower limit of normal and low free T3. He has no history of thyroid disease.',
                ask: 'What is the most appropriate management of his thyroid tests?',
                options: ['Start levothyroxine', 'Start carbimazole', 'Repeat thyroid function after recovery from the acute illness', 'Urgent pituitary MRI', 'Radioiodine uptake scan'],
                answer: 2,
                explanation: '**Non-thyroidal illness (sick euthyroid syndrome)**: in severe illness, peripheral T4 → T3 conversion falls (low T3) and TSH may fall too — partly from dopamine and steroids. It is an adaptive response that **should not be treated**. **Repeat TFTs** after recovery (~6 weeks).'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man has passed 8 litres of dilute urine a day since a head injury. On water deprivation, urine osmolality stays at 150 mOsm/kg and plasma osmolality rises to 305. After desmopressin, urine osmolality rises to 700 mOsm/kg.',
                ask: 'What is the diagnosis?',
                options: ['Primary polydipsia', 'Cranial diabetes insipidus (AVP deficiency)', 'Nephrogenic diabetes insipidus', 'Diabetes mellitus', 'SIADH'],
                answer: 1,
                explanation: 'Failure to concentrate urine despite water deprivation means no ADH effect. A **marked response to desmopressin** shows the kidneys can respond, so ADH production is lacking → **cranial DI** (here after head injury). In **nephrogenic DI** (e.g. lithium, hypercalcaemia) urine stays dilute after desmopressin. In primary polydipsia, urine concentrates with deprivation.'
              },
              {
                type: 'recall',
                question: 'A patient is suspected of having adrenal insufficiency.',
                ask: 'Which dynamic test is most appropriate for confirmation?',
                options: ['Low-dose dexamethasone suppression test', 'Short Synacthen test', 'Oral glucose tolerance test with GH', 'Water deprivation test', 'Saline infusion test'],
                answer: 1,
                explanation: 'Suspected **deficiency → stimulate**. The **short Synacthen test** gives synthetic ACTH and measures the cortisol response; an inadequate rise confirms adrenal insufficiency. Dexamethasone suppression is used for **excess** (Cushing). The insulin tolerance test is the gold standard for assessing the whole HPA axis but is more hazardous.'
              },
              {
                type: 'vignette',
                question: 'A 60-year-old man on amiodarone for 2 years has weight loss, tremor and worsening AF. TSH < 0.01, free T4 raised.',
                ask: 'What is the mechanism of his thyroid dysfunction?',
                options: ['Amiodarone has no thyroid effects', 'Iodine load (type 1) or destructive thyroiditis (type 2) from amiodarone', 'Amiodarone blocks TSH receptors', 'Pituitary TSH-secreting adenoma induced by amiodarone', 'Autoimmune Hashimoto thyroiditis'],
                answer: 1,
                explanation: 'Amiodarone is ~37% iodine by weight and is directly toxic to thyrocytes. **Type 1 AIT** — the iodine load drives excess synthesis in an abnormal gland (treat with thionamides). **Type 2 AIT** — destructive thyroiditis (treat with steroids). It can also cause **hypothyroidism** (Wolff–Chaikoff effect). Check TFTs before and every 6 months during treatment.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old woman has a 2-cm thyroid nodule. TSH is normal. Ultrasound shows a solid hypoechoic nodule with microcalcifications and irregular margins (U4).',
                ask: 'What is the next step?',
                options: ['Radioiodine uptake scan', 'Ultrasound-guided fine-needle aspiration cytology', 'Start levothyroxine to shrink the nodule', 'Reassure and discharge', 'Total thyroidectomy without cytology'],
                answer: 1,
                explanation: 'A **suspicious ultrasound appearance** (hypoechoic, **microcalcifications**, irregular margins, taller-than-wide) with normal TSH needs **US-guided FNA** for cytology (Thy/Bethesda category). These features suggest **papillary carcinoma**. Uptake scans are only for nodules with a **low TSH**. Levothyroxine suppression is no longer used.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
