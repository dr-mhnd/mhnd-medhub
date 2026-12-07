/* MhnD MedHub — Endocrine: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('endocrine', {

    'pituitary-thyroid-adrenal-anatomy': {
      flashcards: [
        { type: 'Question', front: 'Which structures lie in the lateral wall of the cavernous sinus?', back: '**CN III, CN IV, CN V1 and CN V2** in the wall; **CN VI** and the **internal carotid artery** run through the sinus itself. A pituitary tumour extending laterally can cause ophthalmoplegia.' },
        { type: 'Question', front: 'Where do the parathyroid glands develop from?', back: '**Superior parathyroids**: **4th pharyngeal pouch**. **Inferior parathyroids**: **3rd pharyngeal pouch** (with the thymus) — they migrate further and can end up ectopic, e.g. in the mediastinum.' },
        { type: 'Question', front: 'What does the adrenal medulla secrete, and from which cells?', back: '**Chromaffin cells** (neural crest origin) secrete **adrenaline** (~80%) and noradrenaline. Adrenaline synthesis needs **PNMT**, induced by cortisol flowing from the cortex.' },
        { type: 'Question', front: 'Which nerve is at risk when ligating the superior thyroid artery?', back: 'The **external branch of the superior laryngeal nerve**, which supplies **cricothyroid**. Injury → loss of high-pitched voice and **voice fatigue** (important for singers).' },
        { type: 'Question', front: 'Pituitary apoplexy: features?', back: '**Sudden severe headache**, visual loss, ophthalmoplegia and reduced consciousness from **haemorrhage or infarction** of a pituitary adenoma. Give **IV hydrocortisone** urgently (risk of adrenal crisis).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 50-year-old man with a known pituitary macroadenoma develops a sudden thunderclap headache, vomiting and double vision. His BP is 85/50 mmHg and sodium is 128 mmol/L.',
          ask: 'What is the most urgent treatment?',
          options: ['IV mannitol', 'IV hydrocortisone', 'Oral cabergoline', 'Urgent levothyroxine', 'IV desmopressin'],
          answer: 1,
          explanation: '**Pituitary apoplexy** — haemorrhage into an adenoma — causes acute **ACTH deficiency** and **adrenal crisis** (hypotension, hyponatraemia). Give **IV hydrocortisone** first, then urgent MRI and neurosurgical review. Never start thyroxine before steroids.'
        },
        {
          type: 'recall',
          question: 'From which pharyngeal pouch do the inferior parathyroid glands develop?',
          options: ['First', 'Second', 'Third', 'Fourth', 'Fifth'],
          answer: 2,
          explanation: 'The **inferior parathyroids** come from the **3rd pouch** along with the **thymus**, so they migrate further and are more often **ectopic** (even in the anterior mediastinum). Superior parathyroids come from the 4th pouch.'
        },
        {
          type: 'vignette',
          question: 'A professional singer has a thyroidectomy. Afterwards her speaking voice is normal, but she cannot reach high notes and her voice tires quickly.',
          ask: 'Which nerve was most likely injured?',
          options: ['Recurrent laryngeal nerve', 'External branch of the superior laryngeal nerve', 'Internal branch of the superior laryngeal nerve', 'Hypoglossal nerve', 'Ansa cervicalis'],
          answer: 1,
          explanation: 'The **external laryngeal nerve** runs with the **superior thyroid artery** and supplies **cricothyroid**, which tenses the vocal cords for high pitch. Recurrent laryngeal nerve injury causes hoarseness; the internal branch is sensory.'
        },
        {
          type: 'recall',
          question: 'Which enzyme, induced by cortisol, converts noradrenaline to adrenaline in the adrenal medulla?',
          options: ['Tyrosine hydroxylase', 'DOPA decarboxylase', 'Dopamine β-hydroxylase', 'Phenylethanolamine N-methyltransferase (PNMT)', 'Catechol-O-methyltransferase (COMT)'],
          answer: 3,
          explanation: '**PNMT** methylates noradrenaline to adrenaline. High cortisol from the cortex (portal blood flow to the medulla) **induces PNMT**, which is why the adrenal medulla mainly secretes **adrenaline**. Extra-adrenal paragangliomas secrete mostly noradrenaline.'
        },
        {
          type: 'vignette',
          question: 'A 45-year-old woman with a large pituitary tumour develops double vision. Her right eye is turned down and out, with ptosis, and she has numbness over her forehead.',
          ask: 'Which structure has the tumour invaded?',
          options: ['Optic chiasm', 'Right cavernous sinus', 'Third ventricle', 'Sphenoid sinus', 'Right orbit apex only'],
          answer: 1,
          explanation: 'Lateral extension into the **cavernous sinus** affects **CN III** (down-and-out eye, ptosis), CN IV, **CN V1** (forehead numbness), V2 and CN VI. The optic chiasm lies above the pituitary and causes bitemporal hemianopia instead.'
        }
      ]
    },

    'hormone-axes-feedback': {
      flashcards: [
        { type: 'Question', front: 'Which hormones are secreted by the anterior pituitary? (FLAT PeG)', back: '**F**SH, **L**H, **A**CTH, **T**SH, **P**rolactin, **G**rowth hormone. Posterior pituitary: ADH and oxytocin.' },
        { type: 'Question', front: 'Which pituitary hormone is usually lost first in a growing pituitary tumour?', back: 'Usually **GH**, then **LH/FSH**, then **TSH**, and finally **ACTH**. Prolactin often **rises** (stalk compression removes dopamine inhibition).' },
        { type: 'Question', front: 'What is the "stalk effect"?', back: 'A non-functioning mass compresses the **pituitary stalk**, blocking **dopamine** delivery from the hypothalamus. Prolactin rises modestly (usually < 2,000 mU/L). A very high prolactin suggests a **prolactinoma**.' },
        { type: 'Question', front: 'Sheehan syndrome?', back: '**Postpartum pituitary infarction** after major haemorrhage. First sign: **failure of lactation**, then amenorrhoea, fatigue and hypotension. Replace cortisol first, then thyroxine and sex hormones.' },
        { type: 'Question', front: 'First-line treatment of a prolactinoma?', back: 'A **dopamine agonist** — **cabergoline** (preferred) or bromocriptine — even for macroadenomas with visual loss. Surgery is for resistance or intolerance.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 28-year-old woman had a postpartum haemorrhage requiring 8 units of blood. Six weeks later she has been unable to breastfeed, feels exhausted and has not had a period. BP 92/58 mmHg.',
          ask: 'What is the most likely diagnosis?',
          options: ['Postpartum thyroiditis', 'Sheehan syndrome', 'Lymphocytic hypophysitis', 'Prolactinoma', 'Postnatal depression'],
          answer: 1,
          explanation: '**Sheehan syndrome**: pituitary infarction after major **postpartum haemorrhage** (the gland enlarges in pregnancy and is vulnerable to hypotension). **Failure of lactation** (no prolactin) is often the first sign. Replace **hydrocortisone first**, then thyroxine.'
        },
        {
          type: 'recall',
          question: 'What is the first-line treatment of a macroprolactinoma causing a visual field defect?',
          options: ['Transsphenoidal surgery', 'Cabergoline', 'Radiotherapy', 'Octreotide', 'Observation'],
          answer: 1,
          explanation: 'Even with visual loss, **dopamine agonists** (**cabergoline**) are first-line; they shrink most prolactinomas within days to weeks. Surgery is reserved for intolerance, resistance or apoplexy.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old man has headaches and reduced libido. MRI shows a 2.5 cm pituitary mass compressing the stalk. Prolactin is 1,100 mU/L (mildly raised), IGF-1 normal, and morning cortisol and free T4 are low.',
          ask: 'What best explains the raised prolactin?',
          options: ['A prolactin-secreting macroadenoma', 'Stalk compression by a non-functioning adenoma reducing dopamine delivery', 'Primary hypothyroidism', 'Renal failure', 'Medication effect'],
          answer: 1,
          explanation: 'A large macroadenoma usually causes a **very high** prolactin (> 5,000 mU/L) if it is a prolactinoma. A **mild rise** with a large tumour suggests a **non-functioning adenoma** causing **stalk compression** ("stalk effect"). Hypopituitarism (low cortisol, T4) supports this.'
        },
        {
          type: 'recall',
          question: 'Which of these is secreted by the posterior pituitary?',
          options: ['Prolactin', 'Oxytocin', 'TSH', 'Growth hormone', 'ACTH'],
          answer: 1,
          explanation: 'The **posterior pituitary** stores and releases **ADH (vasopressin)** and **oxytocin**, which are made in the hypothalamic supraoptic and paraventricular nuclei. The others come from the anterior pituitary.'
        },
        {
          type: 'vignette',
          question: 'A 35-year-old woman with known adrenal insufficiency and hypothyroidism is admitted with vomiting and hypotension. She had stopped her hydrocortisone a week ago. Her levothyroxine dose was recently doubled.',
          ask: 'Why did doubling levothyroxine contribute to the crisis?',
          options: ['It inhibits ACTH release', 'It increases cortisol metabolism, unmasking cortisol deficiency', 'It causes hyperkalaemia', 'It blocks aldosterone', 'It reduces renin'],
          answer: 1,
          explanation: 'Thyroid hormone **increases cortisol clearance**. In untreated adrenal insufficiency, giving or increasing thyroxine can **precipitate an adrenal crisis**. Always replace **glucocorticoid before thyroxine**.'
        }
      ]
    },

    'diabetes-dka-hhs': {
      flashcards: [
        { type: 'Question', front: 'How does metformin work, and when should it be stopped?', back: 'It **reduces hepatic gluconeogenesis** and improves insulin sensitivity (AMPK). Stop if **eGFR < 30**, in acute illness/dehydration, sepsis and before iodinated contrast in AKI — risk of **lactic acidosis**.' },
        { type: 'Question', front: 'What are the signs of hypoglycaemia, and how is it treated?', back: 'Sweating, tremor, palpitations, hunger, confusion, seizures, coma. Conscious: **15–20 g fast-acting glucose**. Unconscious: **IV glucose** (e.g. 150–200 mL of 10%) or **IM glucagon 1 mg**.' },
        { type: 'Question', front: 'Which diabetes drugs cause weight loss?', back: '**GLP-1 receptor agonists** (semaglutide, liraglutide), **tirzepatide** (GLP-1/GIP), and **SGLT2 inhibitors**. Metformin is weight-neutral or modestly lowering. **Sulfonylureas, insulin and pioglitazone cause weight gain**.' },
        { type: 'Question', front: 'Why does hypokalaemia occur during DKA treatment?', back: '**Insulin drives potassium into cells**. Total-body potassium is depleted even when serum K⁺ is normal or high at presentation. Add potassium to fluids when K⁺ < 5.5 mmol/L.' },
        { type: 'Question', front: 'What is the dawn phenomenon vs the Somogyi effect?', back: '**Dawn**: early-morning hyperglycaemia from GH/cortisol surge. **Somogyi**: nocturnal **hypoglycaemia** followed by **rebound** hyperglycaemia. Check a 3 a.m. glucose to tell them apart.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 19-year-old man with type 1 diabetes is found confused and sweaty. His capillary glucose is 1.8 mmol/L. He cannot swallow safely, and IV access cannot be obtained.',
          ask: 'What is the most appropriate immediate treatment?',
          options: ['Oral glucose gel', 'IM glucagon 1 mg', 'Subcutaneous insulin', 'IV hydrocortisone', 'Wait for an IV line'],
          answer: 1,
          explanation: 'Severe hypoglycaemia with an unsafe swallow and no IV access: give **IM (or SC) glucagon 1 mg**, which mobilises liver glycogen. Then give oral carbohydrate once alert. Glucagon is less effective in alcohol-related or starvation hypoglycaemia (low glycogen).'
        },
        {
          type: 'recall',
          question: 'Which diabetes drug class most commonly causes hypoglycaemia?',
          options: ['Metformin', 'Sulfonylureas', 'SGLT2 inhibitors', 'DPP-4 inhibitors', 'GLP-1 receptor agonists'],
          answer: 1,
          explanation: '**Sulfonylureas** (gliclazide) close K-ATP channels and release insulin regardless of glucose, so they cause **hypoglycaemia** (especially in the elderly and in renal impairment) and weight gain. The others rarely cause hypoglycaemia alone.'
        },
        {
          type: 'vignette',
          question: 'A 24-year-old woman with DKA is treated with IV fluids and fixed-rate insulin. Initial K⁺ was 5.8 mmol/L. Four hours later K⁺ is 3.2 mmol/L and she has muscle weakness.',
          ask: 'Why has her potassium fallen?',
          options: ['Renal failure', 'Insulin shifting potassium into cells and dilution from fluids', 'Excessive potassium in fluids', 'Ongoing acidosis', 'Hyperaldosteronism'],
          answer: 1,
          explanation: 'DKA depletes total-body potassium, though serum levels may be high initially (acidosis and insulin deficiency shift K⁺ out of cells). **Insulin drives K⁺ back into cells**. Add **40 mmol/L KCl** to fluids when K⁺ is 3.5–5.5 and seek senior help if < 3.5.'
        },
        {
          type: 'recall',
          question: 'In a patient with type 2 diabetes and obesity, which drug class gives the greatest weight loss?',
          options: ['Sulfonylureas', 'Pioglitazone', 'GLP-1 receptor agonists (e.g. semaglutide)', 'Insulin', 'DPP-4 inhibitors'],
          answer: 2,
          explanation: '**GLP-1 receptor agonists** reduce appetite and slow gastric emptying, producing significant **weight loss**; semaglutide and liraglutide also reduce cardiovascular events. Tirzepatide (GLP-1/GIP) gives even more weight loss.'
        },
        {
          type: 'vignette',
          question: 'A 64-year-old man with type 2 diabetes on metformin presents with severe sepsis from pneumonia. Lactate is 7 mmol/L, pH 7.15 and eGFR has fallen to 22.',
          ask: 'What should be done with his metformin?',
          options: ['Continue at the same dose', 'Double the dose to control glucose', 'Stop metformin', 'Switch to a sulfonylurea at high dose', 'Give it intravenously'],
          answer: 2,
          explanation: 'Metformin should be **stopped** in acute illness with **AKI, sepsis or hypoxia** because of the risk of **metformin-associated lactic acidosis**. Use a **variable-rate insulin infusion** to control glucose while he is unwell.'
        }
      ]
    },

    'thyroid-disorders': {
      flashcards: [
        { type: 'Question', front: 'Features specific to Graves disease (not other causes of hyperthyroidism)?', back: '**Thyroid eye disease** (exophthalmos, lid retraction, ophthalmoplegia), **pretibial myxoedema** and **thyroid acropachy**. Caused by **TSH-receptor-stimulating antibodies**.' },
        { type: 'Question', front: 'Thyroid storm: triggers and features?', back: 'Triggers: infection, surgery, iodine, stopping antithyroid drugs. Features: **high fever**, tachycardia/AF, agitation, delirium, vomiting, heart failure. Burch–Wartofsky score aids diagnosis.' },
        { type: 'Question', front: 'Myxoedema coma: features and treatment?', back: 'Severe hypothyroidism with **hypothermia**, bradycardia, **hypoventilation**, hyponatraemia, hypoglycaemia and reduced consciousness. Treat with **IV hydrocortisone first**, then **IV levothyroxine (T4) or liothyronine (T3)**, warming and support.' },
        { type: 'Question', front: 'Radioiodine treatment: contraindications?', back: '**Pregnancy and breastfeeding** (avoid pregnancy for 6 months after), active or severe **thyroid eye disease** (may worsen — give steroid cover). Common long-term effect: **hypothyroidism**.' },
        { type: 'Question', front: 'Which thyroid cancer is most common, and how does it spread?', back: '**Papillary carcinoma** (~80%), with good prognosis. Spreads via **lymphatics**. Histology: **psammoma bodies**, "Orphan Annie" nuclei. Follicular spreads by blood; medullary secretes **calcitonin** (MEN2).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 75-year-old woman is found at home drowsy with a temperature of 33.8 °C, HR 44/min, puffy face and slow-relaxing reflexes. Sodium is 122 mmol/L. TSH is 85 mU/L and free T4 is undetectable.',
          ask: 'What is the most appropriate initial treatment?',
          options: ['Oral levothyroxine 25 µg daily', 'IV hydrocortisone, then IV thyroid hormone', 'Rapid active rewarming with no hormones', 'Hypertonic saline alone', 'Carbimazole'],
          answer: 1,
          explanation: '**Myxoedema coma** is an emergency. Give **IV hydrocortisone** first (possible coexisting adrenal insufficiency), then **IV levothyroxine or liothyronine**, with passive rewarming, ventilatory support and correction of hyponatraemia and hypoglycaemia.'
        },
        {
          type: 'recall',
          question: 'Which feature is found only in Graves disease, and not in toxic multinodular goitre?',
          options: ['Tremor', 'Weight loss', 'Pretibial myxoedema', 'Atrial fibrillation', 'Heat intolerance'],
          answer: 2,
          explanation: '**Pretibial myxoedema**, **thyroid eye disease** and acropachy are caused by the autoimmune process of **Graves disease**. Tremor, weight loss, AF and heat intolerance occur in any cause of thyrotoxicosis.'
        },
        {
          type: 'vignette',
          question: 'A 32-year-old woman has a painless thyroid nodule. FNA shows papillary features with psammoma bodies and nuclei with a ground-glass ("Orphan Annie") appearance. A lymph node in her neck is enlarged.',
          ask: 'What is the most likely diagnosis?',
          options: ['Follicular carcinoma', 'Papillary thyroid carcinoma', 'Medullary thyroid carcinoma', 'Anaplastic carcinoma', 'Thyroid lymphoma'],
          answer: 1,
          explanation: '**Papillary carcinoma** is the commonest thyroid cancer, often in younger women, with **lymphatic** spread. Histology: **psammoma bodies**, **Orphan Annie** nuclei, nuclear grooves. Prognosis is excellent with surgery ± radioiodine.'
        },
        {
          type: 'recall',
          question: 'Which tumour marker is used to monitor medullary thyroid carcinoma?',
          options: ['Thyroglobulin', 'Calcitonin', 'AFP', 'CA-125', 'Chromogranin A'],
          answer: 1,
          explanation: '**Medullary carcinoma** arises from **parafollicular C cells**, which secrete **calcitonin** (CEA also rises). It is associated with **MEN2** (RET mutation). **Thyroglobulin** is used to monitor papillary and follicular carcinoma after thyroidectomy.'
        },
        {
          type: 'vignette',
          question: 'A 40-year-old woman with Graves disease and moderately active thyroid eye disease (proptosis, red painful eyes) wants definitive treatment for hyperthyroidism. She smokes 20 cigarettes a day.',
          ask: 'Which statement about radioiodine is most accurate?',
          options: ['It has no effect on the eyes', 'It may worsen her eye disease, especially as she smokes; steroid cover or another option is needed', 'It always improves eye disease', 'It is the only option', 'It cures eye disease completely'],
          answer: 1,
          explanation: '**Radioiodine** can **worsen thyroid eye disease**, especially in **smokers** and with active disease. Options: **steroid prophylaxis** with radioiodine, **thyroidectomy**, or long-term antithyroid drugs. Advise her strongly to **stop smoking**.'
        }
      ]
    },

    'adrenal-disorders': {
      flashcards: [
        { type: 'Question', front: 'What are the clinical features of Cushing syndrome?', back: '**Central obesity**, moon face, buffalo hump, **purple striae**, thin skin and easy bruising, **proximal myopathy**, hypertension, hyperglycaemia, osteoporosis, depression and infections.' },
        { type: 'Question', front: 'How do you localise ACTH-dependent Cushing syndrome?', back: '**High-dose dexamethasone suppression**: pituitary (Cushing disease) usually suppresses; **ectopic ACTH** does not. **Inferior petrosal sinus sampling** with CRH confirms a pituitary source.' },
        { type: 'Question', front: 'Congenital adrenal hyperplasia (21-hydroxylase deficiency): features?', back: '↓ cortisol and aldosterone, ↑ androgens. Girls: **ambiguous genitalia**. Boys: **salt-wasting crisis** at 1–2 weeks (hyponatraemia, hyperkalaemia, hypotension). ↑ **17-hydroxyprogesterone**.' },
        { type: 'Question', front: 'Phaeochromocytoma "rule of 10s" and genetic associations?', back: 'Traditionally ~10% bilateral, extra-adrenal, malignant, familial (now known to be ~30–40% hereditary). Associations: **MEN2**, **von Hippel–Lindau**, **NF1**, SDH mutations. Test **plasma free metanephrines**.' },
        { type: 'Question', front: 'Steroid "sick day rules"?', back: 'For patients on long-term steroids: **double the dose** during fever or illness, use **IM/IV hydrocortisone** if vomiting, carry a **steroid card**, and have an emergency injection kit.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 2-week-old boy is admitted with vomiting, poor feeding and dehydration. Na⁺ 124 mmol/L, K⁺ 7.0 mmol/L and glucose 2.6 mmol/L. His genitalia look normal.',
          ask: 'Which test confirms the most likely diagnosis?',
          options: ['Serum cortisol only', 'Serum 17-hydroxyprogesterone', 'Urinary catecholamines', 'TSH', 'Karyotype only'],
          answer: 1,
          explanation: 'A **salt-wasting crisis** in a 1–2-week-old boy suggests **congenital adrenal hyperplasia (21-hydroxylase deficiency)**. Girls are usually diagnosed earlier from ambiguous genitalia. **17-OH progesterone** is markedly raised. Treat with **hydrocortisone, fludrocortisone and saline**.'
        },
        {
          type: 'recall',
          question: 'Which test best screens for a phaeochromocytoma?',
          options: ['Serum catecholamines at rest', 'Plasma free metanephrines (or 24-hour urinary metanephrines)', 'Serum cortisol', 'Aldosterone:renin ratio', 'CT abdomen first'],
          answer: 1,
          explanation: '**Plasma free metanephrines** (or 24-hour urinary fractionated metanephrines) are the most sensitive screening tests. Imaging (CT/MRI) is done **after** biochemical confirmation.'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old smoker has rapid weight loss, severe hypokalaemia (2.4 mmol/L), hypertension, proximal weakness and skin pigmentation. Cortisol is very high and not suppressed by high-dose dexamethasone. ACTH is very high.',
          ask: 'What is the most likely source?',
          options: ['Pituitary adenoma (Cushing disease)', 'Ectopic ACTH from small-cell lung cancer', 'Adrenal adenoma', 'Exogenous steroid use', 'Adrenal carcinoma'],
          answer: 1,
          explanation: '**Ectopic ACTH** (classically **small-cell lung cancer**): very high ACTH and cortisol, **no suppression** with high-dose dexamethasone, **severe hypokalaemia**, pigmentation and rapid weight loss rather than classic cushingoid features.'
        },
        {
          type: 'recall',
          question: 'A patient on long-term prednisolone 10 mg daily develops a fever with flu. What should they do with their steroid dose?',
          options: ['Stop it', 'Halve it', 'Double it while unwell', 'Keep it the same', 'Switch to dexamethasone'],
          answer: 2,
          explanation: '**Sick day rules**: **double** the glucocorticoid dose during febrile illness, and use injectable hydrocortisone if vomiting. Long-term steroid users have **adrenal suppression** and cannot mount a stress response.'
        },
        {
          type: 'vignette',
          question: 'A 38-year-old woman has paroxysmal headaches, sweating and palpitations with BP up to 220/120 mmHg. Plasma metanephrines are very high. She also has a thyroid nodule, and her calcitonin is raised.',
          ask: 'Which syndrome is most likely?',
          options: ['MEN1', 'MEN2A', 'Von Hippel–Lindau disease', 'Neurofibromatosis type 1', 'Carney complex'],
          answer: 1,
          explanation: '**Phaeochromocytoma** + **medullary thyroid carcinoma** (raised calcitonin) = **MEN2** (RET mutation). **MEN2A** also includes primary hyperparathyroidism; **MEN2B** adds mucosal neuromas and a marfanoid habitus. Treat the phaeochromocytoma first.'
        }
      ]
    },

    'thyroid-function-dynamic-tests': {
      flashcards: [
        { type: 'Question', front: 'What pattern does subclinical hypothyroidism show, and when is it treated?', back: '**Raised TSH** with **normal free T4**. Treat if TSH **> 10 mU/L**, in pregnancy or planning pregnancy, or with symptoms and positive TPO antibodies (trial of levothyroxine).' },
        { type: 'Question', front: 'How does pregnancy affect thyroid function tests?', back: '**hCG** stimulates TSH receptors in the first trimester, so TSH may fall. **Oestrogen** raises **thyroxine-binding globulin**, raising total T4 — use **free** T4. Levothyroxine needs rise by ~25–30% in pregnancy.' },
        { type: 'Question', front: 'Which test diagnoses acromegaly definitively?', back: 'Screen with **IGF-1**, then confirm with the **oral glucose tolerance test** — GH fails to suppress below 1 µg/L.' },
        { type: 'Question', front: 'What is the aldosterone:renin ratio, and what interferes with it?', back: 'Screening for **primary hyperaldosteronism** (high aldosterone, low renin → high ratio). β-blockers, ACEi/ARBs, diuretics and hypokalaemia affect it; correct K⁺ and adjust drugs where possible before testing.' },
        { type: 'Question', front: 'Late-night salivary cortisol — what is it used for?', back: 'A screening test for **Cushing syndrome**: cortisol should be lowest at midnight. Loss of this **diurnal rhythm** (raised late-night cortisol) suggests Cushing syndrome.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 50-year-old man has coarse facial features, enlarged hands and feet, sweating and new hypertension. His IGF-1 is raised.',
          ask: 'Which test confirms the diagnosis?',
          options: ['Random growth hormone level', 'Oral glucose tolerance test with GH measurement', 'Short Synacthen test', 'Insulin tolerance test', 'Dexamethasone suppression test'],
          answer: 1,
          explanation: 'In **acromegaly**, an **OGTT** fails to suppress GH (normally GH falls below ~1 µg/L after glucose). Random GH is unreliable because it is pulsatile. Then image the pituitary with MRI.'
        },
        {
          type: 'recall',
          question: 'A 30-year-old woman has TSH 7.2 mU/L with normal free T4 and positive TPO antibodies. She is planning pregnancy. What is the best management?',
          options: ['No treatment, recheck in 5 years', 'Start levothyroxine', 'Start carbimazole', 'Radioiodine', 'Thyroidectomy'],
          answer: 1,
          explanation: '**Subclinical hypothyroidism** in a woman **planning pregnancy** (especially with positive TPO antibodies) should be treated with **levothyroxine**, aiming for TSH < 2.5 mU/L. Untreated hypothyroidism is linked to miscarriage and impaired fetal neurodevelopment.'
        },
        {
          type: 'vignette',
          question: 'A 34-year-old woman at 9 weeks of pregnancy with hyperemesis has a TSH of 0.05 mU/L and a mildly raised free T4. She has no goitre or eye signs. TRAb is negative.',
          ask: 'What is the most likely explanation?',
          options: ['Graves disease', 'Gestational transient thyrotoxicosis from hCG stimulation', 'Toxic adenoma', 'Subacute thyroiditis', 'TSH-secreting pituitary adenoma'],
          answer: 1,
          explanation: '**hCG** shares structural similarity with TSH and stimulates the TSH receptor, peaking at 10–12 weeks, especially with **hyperemesis**. This **gestational transient thyrotoxicosis** is self-limiting and usually needs only supportive care. Negative TRAb argues against Graves.'
        },
        {
          type: 'recall',
          question: 'Which screening test is suitable for Cushing syndrome?',
          options: ['Random morning cortisol', 'Overnight dexamethasone suppression test, 24-h urinary free cortisol or late-night salivary cortisol', 'ACTH stimulation test', 'Serum ACTH alone', 'CT of the adrenals'],
          answer: 1,
          explanation: 'Screening tests for Cushing syndrome are the **1 mg overnight dexamethasone suppression test**, **24-hour urinary free cortisol** and **late-night salivary cortisol**. A random cortisol is unhelpful. ACTH levels are used afterwards to localise.'
        },
        {
          type: 'vignette',
          question: 'A 52-year-old man with resistant hypertension (on 3 drugs) has a potassium of 3.1 mmol/L. His GP wants to screen for primary hyperaldosteronism.',
          ask: 'Which step should be taken before measuring the aldosterone:renin ratio?',
          options: ['Give a potassium load to raise K⁺ above 6', 'Correct the hypokalaemia and, where safe, stop interfering drugs', 'Start spironolactone first', 'Measure only after an overnight fast with no other preparation', 'Give dexamethasone'],
          answer: 1,
          explanation: '**Hypokalaemia suppresses aldosterone** and can cause a false-negative ratio. Correct K⁺ first, and where safe stop drugs that interfere (spironolactone, diuretics, β-blockers, ACEi/ARB), switching to doxazosin or verapamil.'
        }
      ]
    }

  });
})();
