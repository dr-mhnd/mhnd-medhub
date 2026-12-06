/* MhnD MedHub — Cardiovascular System (heart & vessels) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'cardiovascular',
    name: 'Cardiovascular System',
    organ: 'Heart & Vessels',
    icon: 'heart',
    description: 'Cardiac anatomy, the cardiac cycle, acute coronary syndromes, heart failure, AF and the ECG.',
    tags: ['heart', 'cardiac', 'cardiology', 'vessels', 'blood pressure', 'coronary', 'ecg', 'murmur'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'heart-anatomy',
            title: 'Heart Anatomy & Coronary Circulation',
            subtitle: 'Chambers, valves, coronary arteries and the conduction system',
            keywords: ['chambers', 'valves', 'coronary arteries', 'lad', 'rca', 'circumflex', 'papillary muscle', 'sa node', 'av node', 'pericardium', 'dominance'],
            summary: {
              overview: 'The heart is a four-chambered muscular pump. The **right heart** sends blood through the low-pressure pulmonary circulation, and the **left heart** sends it through the high-pressure systemic circulation. Knowing which **coronary artery** supplies which territory lets you predict the ECG changes, complications and arrhythmias of a myocardial infarction.',
              sections: [
                {
                  heading: 'Chambers & relations',
                  points: [
                    'The **right ventricle** is the most **anterior** chamber and forms most of the sternocostal surface.',
                    'The **left atrium** is the most **posterior** chamber. When enlarged (e.g. mitral stenosis), it can compress the **oesophagus** (dysphagia) or the **left recurrent laryngeal nerve** (hoarseness).',
                    'The **left ventricle** forms the apex (normally 5th left intercostal space, midclavicular line). Its wall is about 3× thicker than the RV.',
                    'Right atrium: **SA node** near the SVC opening, **fossa ovalis** (remnant of the foramen ovale) and the coronary sinus opening.'
                  ]
                },
                {
                  heading: 'Valves',
                  points: [
                    '**Atrioventricular:** tricuspid (right) and **mitral** (left, two cusps). Chordae tendineae and **papillary muscles** stop the cusps everting during systole.',
                    '**Semilunar:** pulmonary and aortic. The aortic sinuses give rise to the coronary arteries.',
                    'Auscultation areas: **aortic** 2nd right ICS · **pulmonary** 2nd left ICS · **tricuspid** left lower sternal border · **mitral** apex.',
                    'The **posteromedial papillary muscle** has a single blood supply (PDA), so it ruptures more often after an inferior MI.'
                  ]
                },
                {
                  heading: 'Coronary arteries',
                  points: [
                    '**Left main → LAD:** anterior LV wall, apex and **anterior 2/3 of the septum**. It is the most commonly occluded artery in MI.',
                    '**Left main → circumflex (LCx):** lateral and posterior LV walls.',
                    '**RCA:** RV, the **SA node (~60%)** and the **AV node** (via the PDA in right-dominant hearts), plus the inferior LV.',
                    '**Dominance** is defined by the artery that gives off the **PDA**: right-dominant in ~70–80% of people.',
                    'LV perfusion happens mainly during **diastole**, so tachycardia (which shortens diastole) reduces myocardial supply.'
                  ]
                },
                {
                  heading: 'Conduction system & pericardium',
                  points: [
                    '**SA node** (60–100/min) → atria → **AV node** (physiological delay) → bundle of His → right and left bundle branches → Purkinje fibres.',
                    'Escape rhythms: AV junction **40–60/min**; ventricles **20–40/min**.',
                    '**Pericardium:** fibrous + serous (parietal and visceral) layers. The parietal layer is supplied by the **phrenic nerve**, so pericarditis pain can be referred to the shoulder.'
                  ]
                }
              ],
              pearls: [
                '**Inferior MI + bradycardia or AV block** → think **RCA** occlusion (AV-nodal branch).',
                'Venous blood from the myocardium drains mainly into the **coronary sinus**, which opens into the right atrium.',
                'Transoesophageal echo gives an excellent view of the **left atrium** because the LA sits directly in front of the oesophagus.'
              ],
              redFlags: [
                'A new murmur with sudden pulmonary oedema a few days after MI → **papillary muscle rupture** or **ventricular septal rupture** — surgical emergency.',
                'Hypotension, raised JVP and muffled heart sounds → **cardiac tamponade** — urgent echo and pericardiocentesis.'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Gray\'s Anatomy for Students', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Which coronary artery supplies the anterior two-thirds of the interventricular septum?', back: 'The **left anterior descending (LAD)** artery. It is the most commonly occluded artery in MI.' },
              { type: 'Question', front: 'What determines coronary "dominance"?', back: 'The artery that gives off the **posterior descending artery (PDA)**. The heart is **right-dominant** (from the RCA) in ~70–80% of people.' },
              { type: 'Question', front: 'Which is the most posterior chamber of the heart, and why does that matter?', back: 'The **left atrium**. When enlarged it can compress the **oesophagus** (dysphagia) and the **left recurrent laryngeal nerve** (hoarseness).' },
              { type: 'Question', front: 'Why does the posteromedial papillary muscle rupture more often than the anterolateral one?', back: 'It has a **single blood supply** (the PDA, usually from the RCA). The anterolateral muscle has a dual supply (LAD + LCx).' },
              { type: 'Question', front: 'During which phase of the cardiac cycle does the left ventricle receive most of its coronary blood flow?', back: 'During **diastole**, when the myocardium relaxes and stops compressing the intramural vessels.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'Four days after an inferior STEMI, a 63-year-old man suddenly develops severe dyspnoea and pulmonary oedema. A new loud holosystolic murmur is heard at the apex, radiating to the axilla.',
                ask: 'Which structure has most likely ruptured?',
                options: ['Interventricular septum', 'Posteromedial papillary muscle', 'Anterolateral papillary muscle', 'Left ventricular free wall', 'Aortic valve cusp'],
                answer: 1,
                explanation: 'Acute **mitral regurgitation** (apical holosystolic murmur radiating to the axilla, flash pulmonary oedema) 2–7 days after an **inferior** MI suggests rupture of the **posteromedial papillary muscle**. It depends on one artery, the PDA (usually from the RCA). Septal rupture gives a harsh murmur at the left sternal border with an O₂ step-up in the RV. Free-wall rupture causes tamponade.'
              },
              {
                type: 'recall',
                question: 'Which coronary artery is most commonly occluded in myocardial infarction?',
                options: ['Right coronary artery', 'Left circumflex artery', 'Left anterior descending artery', 'Posterior descending artery', 'Left main coronary artery'],
                answer: 2,
                explanation: 'The **LAD** is the most frequently occluded coronary artery. It supplies the anterior LV wall, apex and anterior septum, so its occlusion gives ST elevation in **V1–V4**. The RCA is the second most common.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old woman with long-standing rheumatic mitral stenosis develops progressive difficulty swallowing solids and a hoarse voice. Endoscopy shows no intrinsic oesophageal lesion.',
                ask: 'Enlargement of which cardiac chamber best explains both symptoms?',
                options: ['Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle', 'Coronary sinus'],
                answer: 2,
                explanation: 'Mitral stenosis raises left atrial pressure, so the **left atrium dilates**. As the most posterior chamber, it compresses the **oesophagus** (dysphagia) and can stretch the **left recurrent laryngeal nerve** (hoarseness — Ortner syndrome).'
              },
              {
                type: 'vignette',
                question: 'A 68-year-old man with an inferior STEMI (ST elevation in II, III and aVF) develops a heart rate of 38/min. The ECG shows complete heart block.',
                ask: 'Occlusion of which artery most likely explains the conduction disturbance?',
                options: ['Left anterior descending artery', 'Left circumflex artery', 'Right coronary artery', 'First diagonal branch', 'Left main coronary artery'],
                answer: 2,
                explanation: 'In most people (right-dominant), the **RCA** supplies the inferior wall and the **AV node** (via the AV-nodal branch near the PDA origin). RCA occlusion therefore causes **inferior MI with bradycardia and AV block**. This block is often transient and may respond to atropine or temporary pacing.'
              },
              {
                type: 'recall',
                question: 'Why can tachycardia provoke angina in a patient with coronary artery disease, even without a change in blood pressure?',
                options: ['It increases diastolic time and LV wall tension', 'It shortens diastole, when most LV coronary flow occurs, while raising oxygen demand', 'It dilates the coronary arteries excessively', 'It increases coronary flow during systole only', 'It reduces myocardial oxygen demand'],
                answer: 1,
                explanation: 'LV myocardium is perfused mainly in **diastole**. A faster heart rate **shortens diastole** much more than systole, which **reduces supply**, while **oxygen demand rises**. This is one reason **β-blockers** relieve angina: they slow the heart and lengthen diastolic filling time.'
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
            id: 'cardiac-cycle',
            title: 'Cardiac Cycle & Haemodynamics',
            subtitle: 'Cardiac output, Frank–Starling, pressure–volume loops, JVP and heart sounds',
            keywords: ['cardiac output', 'stroke volume', 'ejection fraction', 'preload', 'afterload', 'contractility', 'frank-starling', 'pressure volume loop', 'jvp', 'baroreceptor', 's1', 's2', 'splitting'],
            summary: {
              overview: 'Cardiac output depends on **heart rate** and **stroke volume**. Stroke volume in turn depends on **preload, afterload and contractility**. The cardiac cycle links electrical events to pressure changes, valve movements, heart sounds and the jugular venous waveform, and these links are tested repeatedly in exams.',
              sections: [
                {
                  heading: 'Key equations',
                  points: [
                    '**CO = HR × SV** (≈ 5 L/min at rest). **SV = EDV − ESV**.',
                    '**Ejection fraction = SV / EDV** (normal ≈ 55–70%). It is the standard index of contractility.',
                    '**MAP = CO × TPR** ≈ DBP + ⅓ (SBP − DBP).',
                    '**Laplace:** wall stress ∝ (pressure × radius) / wall thickness — the reason a dilated ventricle has a higher afterload.'
                  ]
                },
                {
                  heading: 'Determinants of stroke volume',
                  points: [
                    '**Preload** (end-diastolic volume): ↑ with venous return and volume; ↓ with venodilators (nitrates) and haemorrhage.',
                    '**Frank–Starling:** greater stretch of the sarcomeres → stronger contraction → ↑ SV, until the curve flattens in heart failure.',
                    '**Afterload** (aortic pressure / wall stress): ↑ in hypertension and aortic stenosis → ↓ SV.',
                    '**Contractility (inotropy):** ↑ with sympathetic β1 stimulation, catecholamines and digoxin; ↓ with β-blockers, non-DHP CCBs, acidosis and ischaemia.'
                  ]
                },
                {
                  heading: 'Phases, heart sounds & JVP',
                  points: [
                    '**S1** = mitral/tricuspid closure → **isovolumetric contraction** → ejection → **S2** = aortic/pulmonary closure → isovolumetric relaxation → filling.',
                    '**S3:** rapid early filling into a volume-overloaded ventricle (HF; can be normal in the young and in pregnancy). **S4:** atrial contraction against a **stiff** ventricle (LVH) — **never present in AF**.',
                    'S2 splitting: physiological on **inspiration**; **paradoxical** (on expiration) in **LBBB** or severe AS; **fixed** in **ASD**.',
                    'JVP: **a** wave = atrial contraction (absent in AF; **cannon a waves** in complete heart block); **v** wave = atrial filling (large in tricuspid regurgitation); **x** and **y** descents.'
                  ]
                },
                {
                  heading: 'Neural control & the baroreflex',
                  points: [
                    'Sympathetic **β1** → ↑ HR, ↑ contractility, ↑ AV conduction. Vagal **M2** → ↓ HR and ↓ AV conduction.',
                    '**Baroreceptors:** carotid sinus (**CN IX**) and aortic arch (**CN X**).',
                    '↓ BP → ↓ baroreceptor firing → ↑ sympathetic, ↓ vagal outflow → ↑ HR, contractility and vasoconstriction.',
                    'Carotid sinus massage ↑ firing → ↑ vagal tone → slows AV conduction (can terminate some SVTs).'
                  ]
                }
              ],
              pearls: [
                'Pressure–volume loop: **↑ preload** widens the loop to the right (↑ SV); **↑ afterload** makes it taller and narrower (↓ SV, ↑ ESV); **↑ contractility** lowers ESV and increases SV.',
                'Inspiration ↓ intrathoracic pressure → ↑ venous return to the right heart → **right-sided murmurs get louder** (Carvallo sign).',
                'Kussmaul sign (JVP rises on inspiration) → constrictive pericarditis, restrictive cardiomyopathy or RV infarction.'
              ],
              redFlags: [
                '**Pulsus paradoxus** (> 10 mmHg fall in SBP on inspiration) with hypotension and raised JVP → **cardiac tamponade**.',
                '**Cannon a waves** with bradycardia → AV dissociation / **complete heart block**; prepare for pacing.'
              ],
              sources: ['Guyton & Hall — Textbook of Medical Physiology', 'Costanzo — Physiology', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'How do you calculate stroke volume and ejection fraction?', back: '**SV = EDV − ESV**. **EF = SV / EDV** (normal ≈ 55–70%).' },
              { type: 'Term', front: 'Frank–Starling law', back: 'The more the ventricle is filled (↑ preload / sarcomere stretch), the stronger it contracts → **↑ stroke volume**, within physiological limits.' },
              { type: 'Question', front: 'Which JVP wave disappears in atrial fibrillation, and why?', back: 'The **a wave**. It reflects atrial contraction, which is lost in AF.' },
              { type: 'Question', front: 'What is the difference between an S3 and an S4?', back: '**S3:** early diastolic, rapid filling of a **volume-overloaded** ventricle (HF). **S4:** late diastolic, atrial kick into a **stiff** ventricle (LVH) — absent in AF.' },
              { type: 'Question', front: 'Paradoxical vs fixed splitting of S2 — causes?', back: '**Paradoxical** (aortic valve closes late): **LBBB**, severe aortic stenosis. **Fixed**: **atrial septal defect**.' }
            ],
            mcqs: [
              {
                type: 'recall',
                question: 'A patient\'s echocardiogram shows an end-diastolic volume of 140 mL and an end-systolic volume of 70 mL. Heart rate is 80/min.',
                ask: 'What is the ejection fraction?',
                options: ['30%', '40%', '50%', '60%', '70%'],
                answer: 2,
                explanation: 'SV = EDV − ESV = 140 − 70 = **70 mL**. **EF = SV / EDV = 70 / 140 = 50%**. Cardiac output would be 70 mL × 80 = 5.6 L/min. An EF of 50% sits at the lower end of normal (≥ 50% = preserved).'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man loses 1.5 L of blood after a motorcycle accident. His BP falls and his heart rate rises to 125/min.',
                ask: 'Which change in the baroreceptor reflex explains the tachycardia?',
                options: ['Increased firing of carotid sinus baroreceptors', 'Decreased firing of carotid sinus baroreceptors, reducing vagal and increasing sympathetic output', 'Increased vagal stimulation of the SA node', 'Activation of central chemoreceptors by hypoxia', 'Release of atrial natriuretic peptide'],
                answer: 1,
                explanation: 'A fall in arterial pressure **reduces stretch** of the carotid sinus and aortic arch, so their firing **decreases**. The brainstem responds by **withdrawing vagal tone and increasing sympathetic outflow** → tachycardia, ↑ contractility and vasoconstriction. ANP is released by atrial *stretch* (volume overload) and would fall, not rise.'
              },
              {
                type: 'vignette',
                question: 'A 74-year-old woman has a heart rate of 36/min. Examination of the neck shows intermittent, very large "cannon" a waves in the jugular venous pulse.',
                ask: 'Which rhythm is most likely?',
                options: ['Atrial fibrillation', 'Sinus bradycardia', 'Complete (third-degree) heart block', 'First-degree AV block', 'Atrial flutter with 2:1 block'],
                answer: 2,
                explanation: '**Cannon a waves** occur when the right atrium contracts against a **closed tricuspid valve**. This happens intermittently with **AV dissociation**, as in **complete heart block** (or ventricular tachycardia). In AF there are **no a waves** at all. Sinus bradycardia and first-degree block keep normal AV synchrony.'
              },
              {
                type: 'recall',
                question: 'Which condition causes paradoxical (reversed) splitting of the second heart sound?',
                options: ['Right bundle branch block', 'Atrial septal defect', 'Left bundle branch block', 'Pulmonary stenosis', 'Normal inspiration'],
                answer: 2,
                explanation: 'In **LBBB** (or severe aortic stenosis) the **aortic component (A2) is delayed** until after P2. The split therefore widens on **expiration** and narrows on inspiration (paradoxical). RBBB and pulmonary stenosis delay P2 and widen normal splitting. ASD causes **fixed** splitting.'
              },
              {
                type: 'vignette',
                question: 'A patient in cardiogenic shock is started on a dobutamine infusion, a β1-agonist with positive inotropic effects.',
                ask: 'How does the left-ventricular pressure–volume loop change?',
                options: ['End-systolic volume increases and stroke volume falls', 'End-systolic volume decreases and stroke volume increases', 'End-diastolic volume increases with no change in stroke volume', 'The loop becomes taller and narrower', 'The loop does not change'],
                answer: 1,
                explanation: '↑ **Contractility** shifts the end-systolic pressure–volume relationship upward and to the left. The ventricle empties more completely, so **ESV falls and SV (loop width) increases**. A taller, narrower loop with ↑ ESV is the pattern of **increased afterload**. Increased preload widens the loop by moving EDV to the right.'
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
            id: 'acute-coronary-syndrome',
            title: 'Acute Coronary Syndrome',
            subtitle: 'Unstable angina, NSTEMI and STEMI — ECG territories, troponin and reperfusion',
            keywords: ['acs', 'mi', 'myocardial infarction', 'stemi', 'nstemi', 'unstable angina', 'troponin', 'pci', 'thrombolysis', 'chest pain', 'dressler', 'rv infarct'],
            summary: {
              overview: 'Acute coronary syndrome (ACS) usually starts with **rupture or erosion of an atherosclerotic plaque** and thrombus formation. **STEMI** (complete occlusion) needs **immediate reperfusion**. **NSTEMI** has a raised troponin without ST elevation, and **unstable angina** has ischaemic pain with a normal troponin.',
              sections: [
                {
                  heading: 'Diagnosis',
                  points: [
                    'Typical pain: central **pressure/tightness** > 20 min, radiating to the arm, jaw or neck, with sweating, nausea and dyspnoea. Elderly, diabetic and female patients may present atypically.',
                    '**STEMI:** new ST elevation at the J point in **≥ 2 contiguous leads** (≥ 1 mm; in V2–V3 ≥ 2 mm in men ≥ 40 y, ≥ 2.5 mm in men < 40 y, ≥ 1.5 mm in women), or a posterior MI equivalent.',
                    '**High-sensitivity troponin:** rises within hours and stays raised for **7–10 days**; use 0/1-h or 0/2-h rapid algorithms.',
                    'Get an ECG **within 10 minutes** of arrival and repeat it if pain continues.'
                  ]
                },
                {
                  heading: 'ECG territories',
                  points: [
                    '**Anterior / septal (V1–V4):** LAD. **Lateral (I, aVL, V5–V6):** LCx or diagonal branches.',
                    '**Inferior (II, III, aVF):** RCA in ~80%. Check **V4R** for **RV infarction**.',
                    '**Posterior:** ST depression with tall R waves in **V1–V3** → confirm with ST elevation in V7–V9.',
                    'Reciprocal ST depression supports a true STEMI.'
                  ]
                },
                {
                  heading: 'Immediate management',
                  points: [
                    '**Aspirin** loading dose + a **P2Y12 inhibitor** (ticagrelor or prasugrel; clopidogrel if bleeding risk is high) + anticoagulation (heparin).',
                    'Oxygen **only if SpO₂ < 90%**. Nitrates and opioids for pain — **avoid nitrates** in hypotension, RV infarction or after recent PDE-5 inhibitor use.',
                    '**STEMI → primary PCI** if it can be done **within 120 min** of diagnosis; otherwise **fibrinolysis** (within 12 h of symptom onset), then transfer.',
                    '**NSTEMI:** risk-stratify (GRACE). **Immediate (< 2 h)** angiography if unstable, refractory pain or arrhythmias; **early (< 24 h)** if high risk.'
                  ]
                },
                {
                  heading: 'Complications & secondary prevention',
                  points: [
                    '**0–24 h:** ventricular arrhythmias (VF — leading cause of early death), acute heart failure, cardiogenic shock.',
                    '**1–3 days:** fibrinous pericarditis. **3–14 days:** **papillary muscle rupture**, **ventricular septal rupture**, **free-wall rupture** (tamponade).',
                    '**Weeks–months:** LV aneurysm (persistent ST elevation, mural thrombus) and **Dressler syndrome** (autoimmune pericarditis).',
                    'Secondary prevention: **DAPT for 12 months**, high-intensity **statin**, **β-blocker**, **ACE inhibitor**, cardiac rehabilitation, smoking cessation.'
                  ]
                }
              ],
              pearls: [
                '**RV infarction:** hypotension + raised JVP + clear lungs → give **IV fluids** and **avoid nitrates/diuretics**, because the RV is preload-dependent.',
                'Troponin can also rise in PE, myocarditis, sepsis, renal failure and tachyarrhythmias — interpret it with the clinical picture.',
                'New LBBB alone is no longer automatically a STEMI equivalent — use Sgarbossa criteria and clinical judgment.'
              ],
              redFlags: [
                'Ongoing ischaemic pain with **haemodynamic instability, arrhythmias or acute heart failure** → immediate catheter lab.',
                'Tearing pain radiating to the back with unequal arm pulses → exclude **aortic dissection** before giving antithrombotics.',
                'Sudden hypotension with a new murmur days after MI → mechanical complication — urgent echo and surgery.'
              ],
              sources: ['ESC Guidelines for the Management of Acute Coronary Syndromes (2023)', 'ACC/AHA Guidelines for STEMI and NSTE-ACS', 'Fourth Universal Definition of Myocardial Infarction (2018)']
            },
            flashcards: [
              { type: 'Question', front: 'Which leads and artery correspond to an inferior MI?', back: '**II, III, aVF** → usually the **right coronary artery** (~80%); otherwise the LCx.' },
              { type: 'Clinical prompt', front: 'Inferior STEMI with BP 82/50, raised JVP and clear lung fields. What do you suspect and what do you avoid?', back: '**RV infarction** → give **IV fluids**; **avoid nitrates and diuretics** (preload-dependent RV). Confirm with ST elevation in **V4R**.' },
              { type: 'Question', front: 'What is the target reperfusion strategy for STEMI?', back: '**Primary PCI** if it can be done **within 120 min** of diagnosis; otherwise **fibrinolysis** within 12 h of symptom onset, then transfer.' },
              { type: 'Question', front: 'Mechanical complications after MI usually occur when?', back: 'Around **3–14 days**: papillary muscle rupture, ventricular septal rupture and free-wall rupture (when the necrotic myocardium is softest).' },
              { type: 'Term', front: 'Dressler syndrome', back: '**Autoimmune pericarditis** weeks after MI or cardiac surgery: fever, pleuritic chest pain and a pericardial rub. Treat with aspirin/NSAIDs ± colchicine.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 61-year-old man has 1 hour of crushing chest pain. ECG: ST elevation in II, III and aVF, with ST elevation in V4R. BP 84/52 mmHg, HR 58/min, JVP raised, lungs clear.',
                ask: 'Besides urgent reperfusion, what is the most appropriate immediate step for his blood pressure?',
                options: ['Sublingual glyceryl trinitrate', 'IV furosemide', 'IV fluid bolus', 'IV metoprolol', 'IV morphine at high dose'],
                answer: 2,
                explanation: 'This is an **inferior STEMI with RV involvement**. The ischaemic RV depends on **preload**, so hypotension is treated with **cautious IV fluids**. **Nitrates, diuretics and high-dose opioids** (venodilation) can cause profound hypotension. β-blockers are contraindicated with hypotension and bradycardia.'
              },
              {
                type: 'recall',
                question: 'An ECG shows ST elevation in leads V1–V4 with reciprocal ST depression in the inferior leads.',
                ask: 'Which artery is most likely occluded?',
                options: ['Right coronary artery', 'Left circumflex artery', 'Left anterior descending artery', 'Posterior descending artery', 'Obtuse marginal artery'],
                answer: 2,
                explanation: 'ST elevation in **V1–V4** = **anteroseptal** infarction → **LAD** occlusion. Lateral changes (I, aVL, V5–V6) suggest LCx or diagonal disease. Inferior changes (II, III, aVF) suggest the RCA.'
              },
              {
                type: 'vignette',
                question: 'Five days after an anterior STEMI, a 70-year-old woman develops sudden hypotension and breathlessness. A new harsh holosystolic murmur with a thrill is heard at the left lower sternal border. Right-heart catheterisation shows a step-up in oxygen saturation from the right atrium to the right ventricle.',
                ask: 'What is the most likely diagnosis?',
                options: ['Papillary muscle rupture', 'Ventricular septal rupture', 'Left ventricular free-wall rupture', 'Dressler syndrome', 'Left ventricular aneurysm'],
                answer: 1,
                explanation: 'A harsh holosystolic murmur at the **left sternal border** with a thrill, and an **O₂ step-up in the RV** (left-to-right shunt), indicates **ventricular septal rupture**. It usually occurs 3–5 days after an anterior (LAD) MI. Papillary muscle rupture causes an apical MR murmur without a step-up. Free-wall rupture causes tamponade.'
              },
              {
                type: 'vignette',
                question: 'A 55-year-old man arrives at a rural hospital without a catheter lab 2 hours after the onset of chest pain. ECG shows an anterior STEMI. The nearest PCI centre is 3 hours away. He has no contraindications to thrombolysis.',
                ask: 'What is the best reperfusion strategy?',
                options: ['Transfer for primary PCI regardless of delay', 'Give fibrinolysis now, then transfer to a PCI centre', 'Treat medically and arrange elective angiography', 'Wait for troponin results before deciding', 'Give fibrinolysis only if pain persists after 12 hours'],
                answer: 1,
                explanation: 'Primary PCI is preferred only if it can be delivered **within 120 minutes** of STEMI diagnosis. When that is not possible, give **fibrinolysis** (ideally within 10 min of diagnosis, and within 12 h of symptom onset). Then transfer for angiography (rescue PCI if reperfusion fails, otherwise routine within 2–24 h). Never wait for troponin to treat a STEMI.'
              },
              {
                type: 'vignette',
                question: 'Three weeks after an MI, a 64-year-old man presents with fever and pleuritic chest pain that improves when he sits forward. A pericardial friction rub is heard. ESR is raised.',
                ask: 'What is the most likely diagnosis?',
                options: ['Reinfarction', 'Dressler (post-MI) syndrome', 'Left ventricular free-wall rupture', 'Infective endocarditis', 'Aortic dissection'],
                answer: 1,
                explanation: '**Dressler syndrome** is an **autoimmune pericarditis** that occurs **weeks** after MI. It is thought to be due to antibodies against exposed myocardial antigens. Typical features are fever, pleuritic pain relieved by sitting forward, a rub, and raised inflammatory markers. Treat with **high-dose aspirin** ± colchicine. Early (1–3 days) post-MI pericarditis is fibrinous and caused by transmural necrosis.'
              }
            ]
          },
          {
            id: 'heart-failure',
            title: 'Heart Failure',
            subtitle: 'HFrEF vs HFpEF, BNP, the four pillars of therapy and acute pulmonary oedema',
            keywords: ['hfref', 'hfpef', 'ejection fraction', 'bnp', 'nt-probnp', 'sglt2', 'arni', 'sacubitril', 'spironolactone', 'beta blocker', 'pulmonary oedema', 'nyha', 'crt', 'icd', 'furosemide'],
            summary: {
              overview: 'Heart failure is a clinical syndrome of **breathlessness, fatigue and fluid retention** caused by a structural or functional cardiac abnormality. It is classified by **ejection fraction**, because proven prognostic therapy exists mainly for **HFrEF**.',
              sections: [
                {
                  heading: 'Classification & causes',
                  points: [
                    '**HFrEF:** EF **≤ 40%** · **HFmrEF:** 41–49% · **HFpEF:** EF **≥ 50%** with evidence of raised filling pressures.',
                    'HFrEF causes: **ischaemic heart disease** (most common), dilated cardiomyopathy, valvular disease, alcohol, chemotherapy, tachycardia.',
                    'HFpEF: older patients with **hypertension, obesity, diabetes, AF, CKD**; stiff, hypertrophied ventricle.',
                    '**NYHA class:** I no limitation · II slight · III marked (symptoms with less than ordinary activity) · IV symptoms at rest.'
                  ]
                },
                {
                  heading: 'Clinical features & investigations',
                  points: [
                    'Symptoms: exertional dyspnoea, **orthopnoea**, **paroxysmal nocturnal dyspnoea**, fatigue, ankle swelling.',
                    'Signs: **raised JVP**, **S3 gallop**, bibasal crackles, displaced apex, pitting oedema, hepatomegaly.',
                    '**NT-proBNP/BNP** (released by ventricular myocytes in response to **wall stretch**): a normal level makes HF unlikely.',
                    '**Echocardiography** confirms the diagnosis and measures EF. CXR: **cardiomegaly, upper-lobe diversion, Kerley B lines, bat-wing oedema, effusions**.'
                  ]
                },
                {
                  heading: 'Chronic HFrEF — the four pillars',
                  points: [
                    '**ACE inhibitor / ARB, or ARNI** (sacubitril/valsartan — superior to enalapril).',
                    '**Evidence-based β-blocker:** bisoprolol, carvedilol or metoprolol succinate — start low and titrate up.',
                    '**Mineralocorticoid receptor antagonist:** spironolactone or eplerenone (monitor K⁺ and creatinine).',
                    '**SGLT2 inhibitor:** dapagliflozin or empagliflozin — benefit is independent of diabetes.',
                    '**Loop diuretics** relieve congestion but **do not reduce mortality**. Devices: **ICD** if EF ≤ 35% despite ≥ 3 months of therapy; **CRT** if EF ≤ 35% with LBBB and QRS ≥ 150 ms.'
                  ]
                },
                {
                  heading: 'HFpEF & acute heart failure',
                  points: [
                    'HFpEF: **diuretics** for congestion, **SGLT2 inhibitors** (fewer HF hospitalisations) and treatment of hypertension, AF and obesity.',
                    '**Acute pulmonary oedema:** sit the patient up, give oxygen if hypoxic, **IV loop diuretic**, **nitrates** if SBP is adequate, and **CPAP/NIV** for respiratory distress.',
                    'Cardiogenic shock → inotropes/vasopressors, treat the cause (e.g. urgent PCI), consider mechanical support.',
                    'Look for precipitants: ischaemia, arrhythmia (AF), infection, uncontrolled hypertension, non-adherence, NSAIDs, excess salt or fluid.'
                  ]
                }
              ],
              pearls: [
                'Drugs to **avoid in HFrEF:** NSAIDs, **non-dihydropyridine CCBs** (verapamil, diltiazem), thiazolidinediones and class I antiarrhythmics.',
                '**Hydralazine + isosorbide dinitrate** reduces mortality in self-identified Black patients with HFrEF, and is an option when ACEi/ARB/ARNI cannot be used.',
                'A small rise in creatinine (< 30%) after starting an ACEi/ARNI is expected — do not stop the drug unnecessarily.'
              ],
              redFlags: [
                'SpO₂ < 90%, respiratory distress or confusion in acute HF → CPAP / NIV and senior review.',
                'SBP < 90 mmHg with cold peripheries, oliguria or rising lactate → **cardiogenic shock**.',
                'Potassium > 6.0 mmol/L on an MRA + ACEi → stop the drugs and treat **hyperkalaemia**.'
              ],
              sources: ['ESC Guidelines for Heart Failure (2021, 2023 focused update)', 'AHA/ACC/HFSA Guideline for the Management of Heart Failure (2022)', 'NICE NG106 — Chronic heart failure in adults']
            },
            flashcards: [
              { type: 'Question', front: 'How is heart failure classified by ejection fraction?', back: '**HFrEF** ≤ 40% · **HFmrEF** 41–49% · **HFpEF** ≥ 50%.' },
              { type: 'Question', front: 'What are the four pillars of HFrEF therapy?', back: '**ACEi/ARB or ARNI** + **β-blocker** + **MRA** (spironolactone/eplerenone) + **SGLT2 inhibitor** (dapagliflozin/empagliflozin).' },
              { type: 'Term', front: 'BNP / NT-proBNP', back: 'Released by **ventricular myocytes** in response to **wall stretch / volume overload**. A normal level largely excludes heart failure.' },
              { type: 'Question', front: 'Classic chest X-ray signs of heart failure?', back: '**A**lveolar (bat-wing) oedema · Kerley **B** lines · **C**ardiomegaly · upper-lobe **D**iversion · pleural **E**ffusions.' },
              { type: 'Question', front: 'Which commonly used drugs should be avoided in HFrEF?', back: '**NSAIDs**, **verapamil/diltiazem** (negative inotropes), **thiazolidinediones** (fluid retention) and most class I antiarrhythmics.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 66-year-old man with ischaemic cardiomyopathy (EF 30%) still has NYHA class II symptoms. He takes ramipril, bisoprolol and spironolactone at target doses. HR 62/min in sinus rhythm, BP 118/72 mmHg, K⁺ 4.6 mmol/L, eGFR 58.',
                ask: 'Which addition is most likely to reduce his mortality and hospitalisations?',
                options: ['Digoxin', 'Dapagliflozin', 'Amlodipine', 'Verapamil', 'Ivabradine'],
                answer: 1,
                explanation: '**SGLT2 inhibitors** (dapagliflozin, empagliflozin) are the fourth pillar of HFrEF therapy. They reduce cardiovascular death and HF hospitalisation **with or without diabetes**. Digoxin only reduces hospitalisations. Amlodipine is neutral. **Verapamil is harmful** in HFrEF. Ivabradine requires a sinus rate **≥ 70/min**.'
              },
              {
                type: 'recall',
                question: 'Which heart failure drug improves symptoms of congestion but has NOT been shown to reduce mortality?',
                options: ['Bisoprolol', 'Sacubitril/valsartan', 'Furosemide', 'Spironolactone', 'Empagliflozin'],
                answer: 2,
                explanation: '**Loop diuretics** (furosemide) relieve breathlessness and oedema by reducing preload, but they have **no proven mortality benefit**. β-blockers, ARNI, MRAs and SGLT2 inhibitors all reduce mortality in HFrEF.'
              },
              {
                type: 'vignette',
                question: 'A 74-year-old woman is brought in at 3 a.m. with severe breathlessness and pink frothy sputum. BP 176/98 mmHg, HR 112/min, SpO₂ 85% on air, widespread crackles. She is alert.',
                ask: 'What is the most appropriate initial management?',
                options: ['IV fluid bolus of 500 mL', 'Sit upright, oxygen, IV furosemide and IV/sublingual nitrate, with CPAP if still hypoxic', 'IV metoprolol to control the heart rate', 'Oral bisoprolol and ramipril', 'Immediate thrombolysis'],
                answer: 1,
                explanation: 'This is **acute cardiogenic pulmonary oedema** with high blood pressure. Management: position upright, **oxygen**, **IV loop diuretic**, **nitrates** (reduce preload and afterload; BP allows) and **CPAP/NIV** for persistent hypoxia or distress. Fluids worsen oedema. IV β-blockers can precipitate shock in acute HF. Oral prognostic drugs are started once she is stable.'
              },
              {
                type: 'vignette',
                question: 'A 62-year-old man with non-ischaemic dilated cardiomyopathy has EF 28% and NYHA class III symptoms despite 4 months of optimal medical therapy. He is in sinus rhythm with left bundle branch block, QRS duration 162 ms.',
                ask: 'Which device therapy is most appropriate?',
                options: ['Single-chamber pacemaker', 'Cardiac resynchronisation therapy (CRT-D)', 'Implantable loop recorder', 'No device; increase the diuretic dose', 'Left ventricular assist device as first step'],
                answer: 1,
                explanation: 'With **EF ≤ 35%, LBBB and QRS ≥ 150 ms** despite optimal therapy, **cardiac resynchronisation therapy** (biventricular pacing) re-coordinates contraction, improves symptoms and reduces mortality. A defibrillator component (**CRT-D**) also protects against sudden arrhythmic death. LVADs are reserved for advanced, refractory HF.'
              },
              {
                type: 'recall',
                question: 'What is the main physiological stimulus for the release of B-type natriuretic peptide (BNP)?',
                options: ['Hypoglycaemia', 'Ventricular wall stretch from volume or pressure overload', 'Increased sympathetic tone to the kidney', 'Low plasma sodium', 'Angiotensin II acting on the adrenal cortex'],
                answer: 1,
                explanation: 'BNP is secreted mainly by **ventricular myocytes** in response to **increased wall stretch** (raised filling pressure or volume). It causes natriuresis, vasodilation and inhibition of RAAS. Levels rise in HF and fall with treatment. Obesity lowers BNP, while renal failure and age raise it.'
              }
            ]
          },
          {
            id: 'atrial-fibrillation',
            title: 'Atrial Fibrillation',
            subtitle: 'Stroke prevention, rate vs rhythm control and emergency cardioversion',
            keywords: ['af', 'arrhythmia', 'irregularly irregular', 'cha2ds2-vasc', 'anticoagulation', 'doac', 'warfarin', 'cardioversion', 'rate control', 'ablation', 'wpw', 'palpitations'],
            summary: {
              overview: 'Atrial fibrillation (AF) is the **most common sustained arrhythmia**. Disorganised atrial activity (often triggered from the **pulmonary veins**) produces an **irregularly irregular** ventricular response. Management rests on three questions: **Is the patient stable? What is the stroke risk? Rate or rhythm control?**',
              sections: [
                {
                  heading: 'Recognition & causes',
                  points: [
                    'ECG: **no P waves**, fibrillatory baseline, **irregularly irregular** narrow QRS complexes.',
                    'Symptoms: palpitations, breathlessness, fatigue, dizziness — or none (found incidentally or after a stroke).',
                    'Causes: hypertension, heart failure, valvular disease (esp. mitral), ischaemia, **thyrotoxicosis**, **alcohol** ("holiday heart"), sepsis, PE, OSA, obesity.',
                    'Types: **paroxysmal** (stops within 7 days), **persistent** (> 7 days), **long-standing persistent** (> 12 months), **permanent** (rhythm control abandoned).'
                  ]
                },
                {
                  heading: 'Stroke prevention',
                  points: [
                    '**CHA₂DS₂-VASc:** CHF 1 · Hypertension 1 · **A**ge ≥ 75 **2** · Diabetes 1 · **S**troke/TIA **2** · Vascular disease 1 · Age 65–74 1 · Sex category (female) 1.',
                    'Anticoagulate if score **≥ 2 in men or ≥ 3 in women**; consider at 1 (men) / 2 (women). (ESC 2024 uses CHA₂DS₂-VA, without sex.)',
                    '**DOACs** (apixaban, rivaroxaban, edoxaban, dabigatran) are preferred over warfarin.',
                    '**Warfarin** is required with a **mechanical valve** or **moderate–severe mitral stenosis**. Use HAS-BLED to fix modifiable bleeding risks, not to withhold anticoagulation.'
                  ]
                },
                {
                  heading: 'Rate vs rhythm control',
                  points: [
                    '**Rate control:** β-blocker or non-DHP CCB (diltiazem/verapamil — **avoid in HFrEF**); digoxin for sedentary or HF patients. Lenient target resting HR < 110/min.',
                    '**Rhythm control:** for symptomatic patients, early AF, HF or younger patients — electrical or pharmacological cardioversion, antiarrhythmics, **catheter ablation** (pulmonary vein isolation).',
                    'Antiarrhythmics: **flecainide** if no structural heart disease ("pill in the pocket"); **amiodarone** if structural disease or HF.',
                    'Elective cardioversion when AF lasts **> 48 h** (or the onset is unknown) → **≥ 3 weeks of anticoagulation** first, or a TOE to exclude LA thrombus; continue anticoagulation **≥ 4 weeks** afterwards.'
                  ]
                }
              ],
              pearls: [
                'Always check **TSH**, electrolytes and an echo in new AF.',
                '**AF with WPW** (very fast, irregular, wide QRS) → **avoid AV-nodal blockers** (adenosine, β-blockers, CCBs, digoxin); use **procainamide** or DC cardioversion.',
                'Atrial flutter: saw-tooth waves, often regular at **150/min** (2:1 block) — anticoagulate the same way as AF.'
              ],
              redFlags: [
                'AF with **shock, syncope, myocardial ischaemia or acute heart failure** → immediate **synchronised DC cardioversion**.',
                'New focal neurological deficit in a patient with AF → treat as **acute stroke** (stroke pathway, imaging).',
                'Heart rate > 150/min with an irregular broad-complex tachycardia → think **pre-excited AF**.'
              ],
              sources: ['ESC Guidelines for the Management of Atrial Fibrillation (2024)', 'ACC/AHA/ACCP/HRS Guideline for Atrial Fibrillation (2023)', 'NICE NG196 — Atrial fibrillation']
            },
            flashcards: [
              { type: 'Question', front: 'ECG features of atrial fibrillation?', back: '**Absent P waves**, chaotic fibrillatory baseline, **irregularly irregular** R–R intervals with (usually) narrow QRS.' },
              { type: 'Question', front: 'Components of CHA₂DS₂-VASc?', back: '**C**HF 1 · **H**TN 1 · **A**ge ≥ 75 **2** · **D**iabetes 1 · **S**troke/TIA **2** · **V**ascular disease 1 · **A**ge 65–74 1 · **S**ex category female 1.' },
              { type: 'Question', front: 'When must warfarin be used instead of a DOAC in AF?', back: 'With a **mechanical heart valve** or **moderate–severe mitral stenosis**.' },
              { type: 'Clinical prompt', front: 'Irregular broad-complex tachycardia at 240/min in a young man with known WPW. Which drugs do you avoid?', back: '**AV-nodal blockers** (adenosine, β-blockers, verapamil/diltiazem, digoxin) — they can speed conduction down the accessory pathway → VF. Use **procainamide** or DC cardioversion.' },
              { type: 'Question', front: 'AF present for 5 days and you plan elective cardioversion. What first?', back: '**Therapeutic anticoagulation for ≥ 3 weeks** (or TOE to exclude LA thrombus), then cardiovert, then continue anticoagulation for **≥ 4 weeks**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 72-year-old woman with hypertension is found to have AF. She has no history of heart failure, diabetes, stroke or vascular disease.',
                ask: 'What is her CHA₂DS₂-VASc score?',
                options: ['1', '2', '3', '4', '5'],
                answer: 2,
                explanation: 'Hypertension **1** + age 65–74 **1** + female sex **1** = **3**. In women a score **≥ 3** is a clear indication for oral anticoagulation, preferably a **DOAC**. (Under the ESC 2024 CHA₂DS₂-VA score, which drops sex, she would score 2 — still an indication.)'
              },
              {
                type: 'vignette',
                question: 'A 67-year-old man presents with palpitations and chest pain. ECG shows AF at 168/min. BP 74/42 mmHg, he is clammy and confused.',
                ask: 'What is the most appropriate immediate treatment?',
                options: ['IV metoprolol', 'Oral flecainide', 'Synchronised DC cardioversion', 'Start a DOAC and reassess in 3 weeks', 'IV digoxin'],
                answer: 2,
                explanation: 'AF with **adverse features** (shock, hypotension, altered consciousness, ischaemia) needs **immediate synchronised DC cardioversion** (with sedation and heparin), whatever the duration. Rate-controlling drugs could worsen hypotension, and drug cardioversion is too slow and unreliable.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old woman with a mechanical mitral valve replacement develops persistent atrial fibrillation.',
                ask: 'Which anticoagulant is most appropriate?',
                options: ['Apixaban', 'Rivaroxaban', 'Warfarin', 'Aspirin plus clopidogrel', 'Dabigatran'],
                answer: 2,
                explanation: 'Patients with **mechanical heart valves** must receive a **vitamin K antagonist (warfarin)**. **Dabigatran was harmful** in this group (RE-ALIGN: more thrombosis and bleeding), and the other DOACs are not approved. Warfarin is also preferred in moderate–severe mitral stenosis.'
              },
              {
                type: 'vignette',
                question: 'A 24-year-old man with a history of a "delta wave" on a previous ECG presents with palpitations. ECG: irregular, broad-complex tachycardia at 250/min with varying QRS morphology. BP 112/70 mmHg.',
                ask: 'Which drug is most appropriate?',
                options: ['Adenosine', 'Verapamil', 'Digoxin', 'Procainamide', 'Metoprolol'],
                answer: 3,
                explanation: 'This is **pre-excited AF in Wolff–Parkinson–White syndrome**. **AV-nodal blockers** (adenosine, verapamil, digoxin, β-blockers) increase conduction down the accessory pathway and can trigger **VF**. In a stable patient, use **procainamide** (or ibutilide), and DC cardioversion if unstable. Catheter ablation of the pathway is definitive.'
              },
              {
                type: 'vignette',
                question: 'A 63-year-old man has been in AF for about 5 days. He is haemodynamically stable with a controlled ventricular rate. He wants rhythm control and has not been taking an anticoagulant.',
                ask: 'What is the most appropriate approach?',
                options: ['Immediate electrical cardioversion without anticoagulation', 'Start anticoagulation, then cardiovert after 3 weeks of therapeutic anticoagulation or once TOE excludes left-atrial thrombus', 'Give flecainide now to restore sinus rhythm', 'Rate control only; rhythm control is contraindicated', 'Aspirin and cardiovert after 1 week'],
                answer: 1,
                explanation: 'AF lasting **> 48 hours** carries a risk of **left-atrial appendage thrombus**, and cardioversion (electrical or pharmacological) can dislodge it. Give **therapeutic anticoagulation for ≥ 3 weeks** first, or perform a **TOE** to exclude thrombus. After cardioversion, continue anticoagulation for **≥ 4 weeks**, and long-term according to CHA₂DS₂-VASc.'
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
            id: 'ecg-and-heart-sounds',
            title: 'ECG Interpretation & Heart Murmurs',
            subtitle: 'A systematic ECG read, heart blocks, electrolytes and the classic murmurs',
            keywords: ['ecg', 'ekg', 'axis', 'heart block', 'mobitz', 'wenckebach', 'hyperkalaemia', 'qt', 'murmur', 'aortic stenosis', 'mitral regurgitation', 'aortic regurgitation', 'mitral stenosis', 'hocm', 'auscultation'],
            summary: {
              overview: 'A **systematic ECG read** (rate, rhythm, axis, intervals, morphology) avoids missed diagnoses. At the bedside, the **timing, site, radiation and response to manoeuvres** of a murmur identify most valve lesions before echocardiography confirms them.',
              sections: [
                {
                  heading: 'Systematic ECG',
                  points: [
                    '**Rate:** 300 ÷ large squares between R waves (regular rhythm) or QRS count × 6 on a 10-s strip.',
                    '**Axis:** lead I and aVF both positive = normal. I positive + aVF negative → check II: negative = **left axis deviation**.',
                    '**Intervals:** PR 120–200 ms · QRS < 120 ms · QTc < 450 ms (men) / < 460 ms (women).',
                    '**Electrolytes:** **hyperkalaemia** → peaked T, flat P, wide QRS, sine wave; hypokalaemia → flat T, **U waves**; hypocalcaemia → long QT; hypercalcaemia → short QT.'
                  ]
                },
                {
                  heading: 'AV blocks',
                  points: [
                    '**1st degree:** fixed PR > 200 ms, every P conducted — benign.',
                    '**2nd degree Mobitz I (Wenckebach):** PR **progressively lengthens** until a beat drops — usually AV node, often benign.',
                    '**2nd degree Mobitz II:** **constant PR** with sudden dropped beats — infranodal, risk of complete block → **pacemaker**.',
                    '**3rd degree (complete):** P waves and QRS complexes **independent** (AV dissociation), slow escape → **pacemaker**.'
                  ]
                },
                {
                  heading: 'Classic murmurs',
                  points: [
                    '**Aortic stenosis:** ejection systolic **crescendo–decrescendo** at the 2nd right ICS → **carotids**; slow-rising pulse, soft S2. Triad: **angina, syncope, dyspnoea**.',
                    '**Mitral regurgitation:** **pansystolic** at the apex → **axilla**.',
                    '**Aortic regurgitation:** **early diastolic** decrescendo at the left sternal edge (sitting forward, in expiration); **collapsing pulse**, wide pulse pressure.',
                    '**Mitral stenosis:** **mid-diastolic rumble** at the apex with an **opening snap** and loud S1 (rheumatic heart disease).',
                    '**Mitral valve prolapse:** mid-systolic click ± late systolic murmur.'
                  ]
                },
                {
                  heading: 'Dynamic manoeuvres',
                  points: [
                    '**Inspiration** → ↑ right-sided murmurs. **Expiration** → ↑ left-sided murmurs.',
                    '**Valsalva / standing** (↓ preload) → most murmurs soften, but **HOCM gets louder** and the MVP click comes earlier.',
                    '**Squatting / passive leg raise** (↑ preload) → most murmurs louder, **HOCM softer**.',
                    '**Handgrip** (↑ afterload) → ↑ MR, AR and VSD murmurs; ↓ AS and HOCM.'
                  ]
                }
              ],
              table: {
                title: 'Systolic vs diastolic murmurs at a glance',
                headers: ['Lesion', 'Timing', 'Best heard', 'Radiation / clue'],
                rows: [
                  ['Aortic stenosis', 'Ejection systolic', '2nd right ICS', 'Carotids; slow-rising pulse'],
                  ['Mitral regurgitation', 'Pansystolic', 'Apex', 'Axilla'],
                  ['HOCM', 'Ejection systolic', 'Left sternal edge', '↑ with Valsalva / standing'],
                  ['Aortic regurgitation', 'Early diastolic', 'Left sternal edge', 'Collapsing pulse'],
                  ['Mitral stenosis', 'Mid-diastolic', 'Apex (left lateral)', 'Opening snap, loud S1']
                ]
              },
              pearls: [
                'An S4 can **never** occur in AF — it needs a coordinated atrial contraction.',
                'Severe AS: a **soft or absent S2** and a late-peaking murmur matter more than the loudness of the murmur.',
                'In hyperkalaemia, **IV calcium** protects the myocardium within minutes but does not lower potassium.'
              ],
              redFlags: [
                '**Mobitz II or complete heart block** with syncope → admit, monitor, transcutaneous pacing if unstable.',
                'Exertional **syncope** with an ejection systolic murmur → severe AS or HOCM — avoid strenuous exertion and get an urgent echo.',
                'Hyperkalaemia with **ECG changes** → IV calcium immediately, then insulin–dextrose.'
              ],
              sources: ['Hampton — The ECG Made Easy', 'Macleod\'s Clinical Examination', 'ESC/EACTS Guidelines for Valvular Heart Disease (2021)']
            },
            flashcards: [
              { type: 'Question', front: 'Mobitz I vs Mobitz II — how do you tell them apart and why does it matter?', back: '**Mobitz I:** PR progressively lengthens before a dropped beat — AV node, usually benign. **Mobitz II:** constant PR with sudden drops — infranodal, high risk of complete block → **pacemaker**.' },
              { type: 'Question', front: 'ECG changes of hyperkalaemia (in order)?', back: '**Peaked T waves** → flattened/absent P, prolonged PR → **widened QRS** → sine-wave pattern → VF/asystole.' },
              { type: 'Clinical prompt', front: 'Ejection systolic murmur at the right 2nd ICS radiating to the carotids with a slow-rising pulse.', back: '**Aortic stenosis.** Classic symptoms: **angina, exertional syncope, dyspnoea**. A soft S2 indicates severity.' },
              { type: 'Question', front: 'Which murmur gets LOUDER with Valsalva or standing?', back: '**Hypertrophic obstructive cardiomyopathy** (less preload → more outflow obstruction). Mitral valve prolapse also gets longer.' },
              { type: 'Question', front: 'Which extra heart sound is impossible in atrial fibrillation?', back: '**S4** — it needs effective atrial contraction against a stiff ventricle.' }
            ],
            mcqs: [
              {
                type: 'recall',
                question: 'A rhythm strip shows the PR interval getting progressively longer over three beats, followed by a P wave not followed by a QRS complex. The cycle then repeats.',
                ask: 'What is the rhythm?',
                options: ['First-degree AV block', 'Second-degree AV block, Mobitz type I (Wenckebach)', 'Second-degree AV block, Mobitz type II', 'Third-degree AV block', 'Sinus arrhythmia'],
                answer: 1,
                explanation: 'Progressive PR prolongation with a dropped beat is **Mobitz I (Wenckebach)**. It usually reflects AV-nodal disease (e.g. inferior MI, high vagal tone, drugs) and is often benign. In **Mobitz II** the PR stays **constant** before the dropped beat; it is infranodal and needs a pacemaker.'
              },
              {
                type: 'vignette',
                question: 'A 68-year-old man on haemodialysis misses two sessions. K⁺ is 7.2 mmol/L. ECG shows peaked T waves and a QRS duration of 150 ms.',
                ask: 'What is the most appropriate first treatment?',
                options: ['Oral calcium resonium (potassium binder)', 'IV calcium gluconate', 'IV furosemide', 'Nebulised salbutamol alone', 'Emergency haemodialysis before any drug therapy'],
                answer: 1,
                explanation: 'Severe hyperkalaemia with **ECG changes** (broad QRS) needs **IV calcium gluconate (or chloride) first**. It stabilises the cardiac membrane within minutes. Then shift K⁺ into cells (**insulin + dextrose**, salbutamol) and remove it (dialysis, binders). Binders act too slowly to be first-line here.'
              },
              {
                type: 'vignette',
                question: 'A 78-year-old man has two episodes of syncope while climbing stairs. There is a harsh ejection systolic murmur at the right upper sternal border radiating to both carotids, a slow-rising carotid pulse and a soft second heart sound.',
                ask: 'What is the most likely diagnosis?',
                options: ['Mitral regurgitation', 'Aortic stenosis', 'Aortic regurgitation', 'Mitral stenosis', 'Ventricular septal defect'],
                answer: 1,
                explanation: '**Aortic stenosis**: ejection systolic murmur at the aortic area radiating to the carotids, **slow-rising (parvus et tardus) pulse** and **soft S2**. Exertional syncope, angina and dyspnoea signal **severe** disease with poor prognosis, so assess urgently for **valve replacement** (SAVR/TAVI).'
              },
              {
                type: 'vignette',
                question: 'A 19-year-old athlete has a systolic murmur at the left sternal edge. The murmur becomes louder when he stands up from squatting and during the Valsalva manoeuvre. His father died suddenly at age 40.',
                ask: 'What is the most likely diagnosis?',
                options: ['Aortic stenosis', 'Hypertrophic obstructive cardiomyopathy', 'Innocent flow murmur', 'Mitral regurgitation', 'Ventricular septal defect'],
                answer: 1,
                explanation: '**HOCM** is the classic murmur that **increases when preload falls** (Valsalva, standing): a smaller LV cavity worsens the dynamic LVOT obstruction. Squatting and handgrip make it softer. A family history of sudden death and the athletic context fit. Most other murmurs, including AS, get **softer** with Valsalva.'
              },
              {
                type: 'recall',
                question: 'On an ECG, the QRS complex is positive in lead I and negative in both aVF and lead II.',
                ask: 'What is the cardiac axis?',
                options: ['Normal axis', 'Left axis deviation', 'Right axis deviation', 'Extreme (north-west) axis', 'Cannot be determined from these leads'],
                answer: 1,
                explanation: 'Lead I positive with aVF negative places the axis between 0° and −90°. Because **lead II is also negative**, the axis is beyond −30° → **left axis deviation** (e.g. left anterior fascicular block, inferior MI, LVH). If lead II were positive, the axis would still be normal (0° to −30°).'
              }
            ]
          }
        ]
      }
    ]
  });
})();
