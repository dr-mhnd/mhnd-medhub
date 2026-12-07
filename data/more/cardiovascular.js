/* MhnD MedHub — Cardiovascular: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('cardiovascular', {

    'heart-anatomy': {
      flashcards: [
        { type: 'Question', front: 'Which artery usually supplies the SA node and the AV node?', back: '**SA node**: RCA in ~60%. **AV node**: the artery from the dominant side — **RCA in ~80%** (right-dominant). This is why inferior MI often causes bradycardia and AV block.' },
        { type: 'Question', front: 'Which structure forms most of the anterior (sternocostal) surface of the heart?', back: 'The **right ventricle**. It is the chamber most often injured in **penetrating chest trauma** to the left of the sternum.' },
        { type: 'Question', front: 'Where does the coronary sinus drain, and what does it collect?', back: 'It lies in the posterior **atrioventricular groove** and drains most cardiac venous blood (great, middle and small cardiac veins) into the **right atrium**.' },
        { type: 'Question', front: 'Which structures make up the right and left heart borders on a PA chest X-ray?', back: '**Right border**: right atrium (with SVC above). **Left border**: aortic knuckle, pulmonary trunk, **left atrial appendage** and **left ventricle**.' },
        { type: 'Question', front: 'Which layer of the pericardium is pain-sensitive, and which nerve carries that pain?', back: 'The **parietal pericardium**, via the **phrenic nerve (C3–C5)**. This is why pericarditis pain can be referred to the **trapezius ridge**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 25-year-old man is stabbed in the chest just left of the sternum in the 4th intercostal space. He is hypotensive with distended neck veins and muffled heart sounds.',
          ask: 'Which cardiac chamber was most likely penetrated?',
          options: ['Left atrium', 'Left ventricle', 'Right ventricle', 'Right atrium', 'Left atrial appendage'],
          answer: 2,
          explanation: 'The **right ventricle** forms most of the **anterior surface** of the heart, so it is the most likely chamber injured by a parasternal stab wound. Blood in the pericardium causes **tamponade** (Beck triad: hypotension, raised JVP, muffled heart sounds).'
        },
        {
          type: 'recall',
          question: 'Which coronary artery supplies the lateral wall of the left ventricle, seen in leads I, aVL, V5 and V6?',
          options: ['Right coronary artery', 'Left circumflex artery', 'Posterior descending artery', 'Acute marginal artery', 'Conus artery'],
          answer: 1,
          explanation: 'The **left circumflex** (with diagonal branches of the LAD) supplies the **lateral wall**. Lateral MI shows ST elevation in **I, aVL, V5–V6**. The RCA supplies the inferior wall (II, III, aVF) and the RV.'
        },
        {
          type: 'vignette',
          question: 'A 60-year-old woman has severe chest pain. ECG shows ST depression in V1–V3 with tall R waves. A posterior lead ECG (V7–V9) shows ST elevation.',
          ask: 'Which wall of the heart is infarcted?',
          options: ['Anterior wall', 'Septal wall', 'Posterior wall', 'Lateral wall', 'Right ventricle'],
          answer: 2,
          explanation: 'ST depression with tall R waves in **V1–V3** is the **mirror image** of a **posterior MI**. ST elevation in **V7–V9** confirms it. The posterior wall is usually supplied by the **PDA (RCA)** or the circumflex. Treat as STEMI.'
        },
        {
          type: 'recall',
          question: 'Where is the AV node located?',
          options: ['At the junction of the SVC and right atrium', 'In the interatrial septum near the opening of the coronary sinus (triangle of Koch)', 'At the apex of the left ventricle', 'In the left atrial appendage', 'Within the membranous ventricular septum'],
          answer: 1,
          explanation: 'The **AV node** lies in the **triangle of Koch** in the lower interatrial septum, near the **coronary sinus ostium** and the septal leaflet of the tricuspid valve. The SA node lies at the junction of the SVC and right atrium.'
        },
        {
          type: 'vignette',
          question: 'A 52-year-old man has a sharp chest pain that eases on leaning forward. He also feels pain at the top of his left shoulder. A pericardial friction rub is heard.',
          ask: 'Which nerve carries the referred shoulder pain?',
          options: ['Vagus nerve', 'Phrenic nerve', 'Intercostal nerve T4', 'Long thoracic nerve', 'Sympathetic cardiac nerves'],
          answer: 1,
          explanation: 'The **parietal pericardium** is innervated by the **phrenic nerve (C3–C5)**. Pain is referred to the **C3–C5 dermatomes** over the trapezius ridge. Pain eased by sitting forward with a rub is classic **pericarditis**.'
        }
      ]
    },

    'cardiac-cycle': {
      flashcards: [
        { type: 'Question', front: 'What is the formula for cardiac output and mean arterial pressure?', back: '**CO = HR × SV**. **MAP = CO × SVR** (≈ DBP + ⅓ pulse pressure). A falling CO is compensated by tachycardia and vasoconstriction.' },
        { type: 'Question', front: 'What determines stroke volume?', back: '**Preload** (end-diastolic volume), **afterload** (aortic pressure/wall stress) and **contractility**. SV rises with more preload and contractility, and falls with more afterload.' },
        { type: 'Question', front: 'Pulsus paradoxus: definition and causes?', back: 'A fall in systolic BP of **> 10 mmHg on inspiration**. Causes: **cardiac tamponade**, severe asthma/COPD, constrictive pericarditis (less common).' },
        { type: 'Question', front: 'Which events in the cardiac cycle produce S1 and S2?', back: '**S1**: closure of the **mitral and tricuspid** valves at the start of systole. **S2**: closure of the **aortic and pulmonary** valves at the end of systole. A2 normally precedes P2, and the gap widens on inspiration.' },
        { type: 'Question', front: 'What is the JVP "a" wave, and when does it become cannon-like?', back: 'The **a wave** = right atrial contraction. **Cannon a waves** occur when the atrium contracts against a **closed tricuspid valve** — complete heart block, ventricular tachycardia, junctional rhythms.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old woman has a cardiac output of 4.2 L/min and a heart rate of 70/min. After starting a β-blocker, her heart rate falls to 60/min while stroke volume stays the same.',
          ask: 'What is her new cardiac output?',
          options: ['3.0 L/min', '3.6 L/min', '4.2 L/min', '4.9 L/min', '6.0 L/min'],
          answer: 1,
          explanation: 'Initial **SV = CO / HR = 4,200 / 70 = 60 mL**. New **CO = 60 × 60 = 3,600 mL/min = 3.6 L/min**.'
        },
        {
          type: 'recall',
          question: 'Which change increases myocardial contractility (positive inotropy)?',
          options: ['Increased intracellular Ca²⁺ in myocytes', 'β1-receptor blockade', 'Acidosis', 'Hypoxia', 'Non-dihydropyridine calcium-channel blockers'],
          answer: 0,
          explanation: 'Contractility depends on **intracellular Ca²⁺**. Catecholamines (β1 → cAMP), **digoxin** (Na⁺/K⁺-ATPase inhibition → more Ca²⁺) and higher heart rate increase it. β-blockers, acidosis, hypoxia and verapamil/diltiazem reduce it.'
        },
        {
          type: 'vignette',
          question: 'A 34-year-old man has pleuritic chest pain for a week. He is now hypotensive and tachycardic with a raised JVP. His systolic BP falls by 18 mmHg on inspiration.',
          ask: 'What is the most appropriate next step?',
          options: ['IV furosemide', 'Urgent echocardiography and pericardiocentesis', 'IV nitrates', 'Start a β-blocker', 'Coronary angiography'],
          answer: 1,
          explanation: 'Hypotension, raised JVP and **pulsus paradoxus** (> 10 mmHg) suggest **cardiac tamponade**. Confirm with bedside **echo** and drain with **pericardiocentesis**. Diuretics, nitrates and β-blockers reduce preload or compensatory tachycardia and can cause collapse.'
        },
        {
          type: 'recall',
          question: 'During which phase of the cardiac cycle are all four heart valves closed while ventricular pressure rises?',
          options: ['Rapid ventricular filling', 'Isovolumetric contraction', 'Rapid ejection', 'Atrial systole', 'Reduced ejection'],
          answer: 1,
          explanation: '**Isovolumetric contraction** happens between **mitral closure (S1)** and **aortic opening**. Pressure rises with no change in volume. Isovolumetric relaxation happens between aortic closure (S2) and mitral opening.'
        },
        {
          type: 'vignette',
          question: 'A 68-year-old man with dizzy spells has a heart rate of 38/min. Examination of the neck shows intermittent large "cannon" waves in the JVP.',
          ask: 'What causes the cannon waves?',
          options: ['Tricuspid regurgitation', 'Right atrium contracting against a closed tricuspid valve', 'Constrictive pericarditis', 'Pulmonary hypertension', 'Right ventricular infarction'],
          answer: 1,
          explanation: 'In **complete heart block**, atria and ventricles beat independently. When the atrium contracts while the tricuspid valve is closed, blood is pushed back into the jugular veins as **cannon a waves**. Tricuspid regurgitation gives large **v waves** instead.'
        }
      ]
    },

    'acute-coronary-syndrome': {
      flashcards: [
        { type: 'Question', front: 'How do you distinguish unstable angina, NSTEMI and STEMI?', back: '**Unstable angina**: ischaemic pain, **normal troponin**. **NSTEMI**: **raised troponin** without persistent ST elevation. **STEMI**: raised troponin with **ST elevation** or new LBBB.' },
        { type: 'Question', front: 'Which medications are given in the acute management of ACS?', back: '**Aspirin** + a **P2Y12 inhibitor** (ticagrelor/prasugrel/clopidogrel), **anticoagulation** (heparin/fondaparinux), nitrates for pain, O₂ only if SpO₂ < 90%, and a high-intensity **statin**.' },
        { type: 'Question', front: 'Which drugs are given long term after an MI (secondary prevention)?', back: '**Dual antiplatelet therapy** (12 months), **high-intensity statin**, **ACE inhibitor**, **β-blocker**, and an **aldosterone antagonist** if EF ≤ 40% with HF or diabetes. Plus cardiac rehab and smoking cessation.' },
        { type: 'Question', front: 'What is the cardiac troponin time course after MI?', back: 'Rises **3–4 h** after onset, peaks at **24–48 h**, and stays raised for **7–10 days**. **CK-MB** normalises in 2–3 days, so it is useful for detecting **reinfarction**.' },
        { type: 'Question', front: 'Which arrhythmia causes most deaths in the first 24 hours after an MI?', back: '**Ventricular fibrillation** — the main cause of early sudden death. Defibrillation is the key treatment.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 58-year-old woman has 40 minutes of central chest pain. ECG shows ST depression in V4–V6. High-sensitivity troponin is raised at 0 h and higher at 1 h. She is pain-free on treatment and stable.',
          ask: 'What is the most likely diagnosis?',
          options: ['Stable angina', 'Unstable angina', 'NSTEMI', 'STEMI', 'Takotsubo cardiomyopathy'],
          answer: 2,
          explanation: 'Ischaemic pain with **rising troponin** but **no ST elevation** = **NSTEMI**. Unstable angina has normal troponin. Manage with antiplatelets, anticoagulation and **coronary angiography within 24–72 h** depending on GRACE risk.'
        },
        {
          type: 'recall',
          question: 'Which biomarker is most useful for detecting reinfarction 4 days after an MI?',
          options: ['Troponin I', 'CK-MB', 'Myoglobin', 'BNP', 'LDH'],
          answer: 1,
          explanation: '**CK-MB** returns to normal within **2–3 days**, so a new rise suggests **reinfarction**. Troponin stays raised for 7–10 days. (A rising pattern of high-sensitivity troponin can also be used.)'
        },
        {
          type: 'vignette',
          question: 'A 62-year-old man is 2 weeks after an anterior STEMI. ECG shows persistent ST elevation in V1–V4 with deep Q waves. Echo shows a thin, dyskinetic apex.',
          ask: 'What is the most likely diagnosis?',
          options: ['Reinfarction', 'Left ventricular aneurysm', 'Acute pericarditis', 'Free-wall rupture', 'Papillary muscle rupture'],
          answer: 1,
          explanation: '**Persistent ST elevation** weeks after an MI suggests a **left ventricular aneurysm**. It can cause **heart failure, VT and mural thrombus** (embolic stroke). Anticoagulation is considered if thrombus is present.'
        },
        {
          type: 'recall',
          question: 'In acute coronary syndrome, when should supplemental oxygen be given?',
          options: ['To all patients routinely', 'Only if SpO₂ is below 90%', 'Only if the patient has chest pain', 'Only during PCI', 'Never'],
          answer: 1,
          explanation: 'Routine oxygen does not help and may harm (DETO2X, AVOID trials). Give O₂ only if **SpO₂ < 90%** (ESC) or there are signs of hypoxaemia/heart failure.'
        },
        {
          type: 'vignette',
          question: 'A 66-year-old woman develops crushing chest pain 2 hours after her husband\'s funeral. ECG shows ST elevation in V2–V5. Angiography shows unobstructed coronary arteries, and the left ventriculogram shows apical ballooning.',
          ask: 'What is the most likely diagnosis?',
          options: ['Prinzmetal angina', 'Takotsubo (stress) cardiomyopathy', 'Spontaneous coronary artery dissection', 'Acute myocarditis', 'Aortic dissection'],
          answer: 1,
          explanation: '**Takotsubo cardiomyopathy**: an older woman after **emotional stress**, STEMI-like presentation, **normal coronaries**, and **apical ballooning**. It is linked to a catecholamine surge. Most recover in weeks with supportive heart failure treatment.'
        }
      ]
    },

    'heart-failure': {
      flashcards: [
        { type: 'Question', front: 'What is the NYHA functional classification?', back: '**I**: no limitation. **II**: slight limitation — ordinary activity causes symptoms. **III**: marked limitation — less than ordinary activity causes symptoms. **IV**: symptoms at rest.' },
        { type: 'Question', front: 'Signs of left vs right heart failure?', back: '**Left**: dyspnoea, orthopnoea, PND, basal crackles, S3. **Right**: raised JVP, **peripheral oedema**, hepatomegaly, ascites. The most common cause of right failure is left failure.' },
        { type: 'Question', front: 'How does sacubitril–valsartan work?', back: '**Sacubitril** inhibits **neprilysin**, raising natriuretic peptides (vasodilation, natriuresis). **Valsartan** blocks AT1. Do not combine with an ACE inhibitor — wait **36 h** to avoid angioedema.' },
        { type: 'Question', front: 'Which heart failure drug can cause hyperkalaemia and gynaecomastia?', back: '**Spironolactone** (aldosterone antagonist). Eplerenone causes less gynaecomastia. Monitor potassium and renal function, especially with ACE inhibitors/ARBs.' },
        { type: 'Question', front: 'What is the role of digoxin in heart failure?', back: 'It improves **symptoms** and **reduces hospitalisations**, but **not mortality**. Used in HFrEF with AF or persistent symptoms. Toxicity: nausea, **yellow vision**, arrhythmias, worse with **hypokalaemia**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old man with HFrEF (EF 30%) is on ramipril, bisoprolol and spironolactone. He remains symptomatic (NYHA II). BP 118/72 mmHg, K⁺ 4.6 mmol/L, eGFR 55.',
          ask: 'Which change is most likely to reduce his mortality further?',
          options: ['Add digoxin', 'Replace ramipril with sacubitril–valsartan after a 36-hour washout', 'Add amlodipine', 'Double the spironolactone dose', 'Add diltiazem'],
          answer: 1,
          explanation: 'Switching from an ACE inhibitor to **sacubitril–valsartan (ARNI)** lowered cardiovascular death and HF admissions by ~20% versus enalapril (**PARADIGM-HF**). A **36-hour washout** is needed to avoid angioedema. An SGLT2 inhibitor should also be added. Digoxin does not reduce mortality.'
        },
        {
          type: 'recall',
          question: 'Which symptom is most specific for left-sided heart failure?',
          options: ['Ankle oedema', 'Paroxysmal nocturnal dyspnoea', 'Fatigue', 'Weight gain', 'Nocturia'],
          answer: 1,
          explanation: '**Paroxysmal nocturnal dyspnoea** is the most specific symptom: redistribution of fluid while lying flat raises pulmonary venous pressure. Ankle oedema and fatigue are common but non-specific.'
        },
        {
          type: 'vignette',
          question: 'An 80-year-old woman with heart failure and AF is on digoxin. She was recently started on furosemide. She now reports nausea, anorexia and seeing yellow halos around lights. K⁺ is 2.9 mmol/L.',
          ask: 'Why did digoxin toxicity develop?',
          options: ['Furosemide-induced hyperkalaemia', 'Hypokalaemia increasing digoxin binding to Na⁺/K⁺-ATPase', 'Hypercalcaemia from the loop diuretic', 'Induction of digoxin metabolism', 'Hypermagnesaemia'],
          answer: 1,
          explanation: 'Digoxin competes with K⁺ for the **Na⁺/K⁺-ATPase**. **Hypokalaemia** from loop diuretics increases digoxin binding and toxicity. Also worsened by renal impairment, hypomagnesaemia, hypercalcaemia and drugs like amiodarone or verapamil. Severe toxicity → **digoxin-specific Fab fragments**.'
        },
        {
          type: 'recall',
          question: 'In HFrEF, which β-blockers have been shown to reduce mortality?',
          options: ['Atenolol, propranolol, sotalol', 'Bisoprolol, carvedilol, metoprolol succinate', 'Labetalol, nebivolol, esmolol', 'Timolol, pindolol, acebutolol', 'All β-blockers equally'],
          answer: 1,
          explanation: 'Evidence-based β-blockers in HFrEF are **bisoprolol, carvedilol and metoprolol succinate** (plus **nebivolol** in the elderly). Start low and titrate slowly. Atenolol has no mortality evidence in HF.'
        },
        {
          type: 'vignette',
          question: 'A 74-year-old woman with hypertension and type 2 diabetes has exertional breathlessness and ankle oedema. NT-proBNP is raised. Echo shows an EF of 60% with LV hypertrophy and diastolic dysfunction.',
          ask: 'Which drug class has been shown to reduce HF hospitalisation in her condition?',
          options: ['ACE inhibitors', 'SGLT2 inhibitors', 'Digoxin', 'Non-dihydropyridine calcium-channel blockers', 'Ivabradine'],
          answer: 1,
          explanation: 'This is **HFpEF**. **SGLT2 inhibitors** (empagliflozin — EMPEROR-Preserved; dapagliflozin — DELIVER) reduce the combined outcome of CV death and HF hospitalisation. Diuretics relieve congestion. Treat hypertension and AF.'
        }
      ]
    },

    'atrial-fibrillation': {
      flashcards: [
        { type: 'Question', front: 'Rate control vs rhythm control in AF — first-line drugs?', back: '**Rate control**: **β-blocker** or rate-limiting CCB (diltiazem/verapamil); digoxin if sedentary or HF. **Rhythm control**: cardioversion, **flecainide** (no structural heart disease) or **amiodarone**, or catheter ablation.' },
        { type: 'Question', front: 'HAS-BLED: what does it assess and what are the components?', back: 'Bleeding risk on anticoagulation: **H**ypertension, **A**bnormal renal/liver function, **S**troke, **B**leeding history, **L**abile INR, **E**lderly (> 65), **D**rugs/alcohol. Use it to fix modifiable risks, **not** to withhold anticoagulation.' },
        { type: 'Question', front: 'Atrial flutter: ECG features?', back: '**Saw-tooth flutter waves** (best seen in II, III, aVF), atrial rate ~**300/min**, often **2:1 block** giving a ventricular rate of **150/min**. **Cavotricuspid isthmus ablation** is curative.' },
        { type: 'Question', front: 'Which AF patients have a contraindication to flecainide?', back: 'Those with **structural heart disease** — coronary disease, prior MI, LV dysfunction or significant LVH. In these patients flecainide is **pro-arrhythmic** (CAST trial). Use amiodarone instead.' },
        { type: 'Question', front: 'What is the main source of thrombus in non-valvular AF, and what device can occlude it?', back: 'The **left atrial appendage**. A **percutaneous LAA occlusion device** (e.g. Watchman) is an option when long-term anticoagulation is contraindicated.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 72-year-old man has had persistent AF for 2 years. He has no symptoms and a resting heart rate of 112/min. He has hypertension and a normal echo.',
          ask: 'What is the most appropriate first-line drug for rate control?',
          options: ['Flecainide', 'Bisoprolol', 'Amiodarone', 'Digoxin', 'Dronedarone'],
          answer: 1,
          explanation: '**β-blockers** (e.g. **bisoprolol**) or a rate-limiting CCB are first-line for **rate control**. Digoxin is reserved for sedentary patients or as an add-on. Flecainide and amiodarone are rhythm-control drugs. He also needs anticoagulation (CHA₂DS₂-VASc ≥ 2).'
        },
        {
          type: 'recall',
          question: 'An ECG shows regular narrow-complex tachycardia at 150/min with saw-tooth waves in II, III and aVF. What is the rhythm?',
          options: ['Atrial fibrillation', 'Atrial flutter with 2:1 block', 'AV nodal re-entrant tachycardia', 'Sinus tachycardia', 'Multifocal atrial tachycardia'],
          answer: 1,
          explanation: '**Atrial flutter** has an atrial rate of about **300/min** with **saw-tooth F waves**. With **2:1 AV block** the ventricular rate is **150/min**. Stroke risk and anticoagulation follow the same rules as AF. Isthmus ablation is curative.'
        },
        {
          type: 'vignette',
          question: 'A 34-year-old woman with no heart disease has recurrent short episodes of palpitations from paroxysmal AF. Her echo is normal. She wants something to take when the episodes start.',
          ask: 'Which approach is most appropriate?',
          options: ['"Pill-in-the-pocket" flecainide with a β-blocker', 'Regular amiodarone', 'Digoxin as needed', 'Lifelong warfarin', 'Immediate AV node ablation'],
          answer: 0,
          explanation: 'In patients **without structural heart disease** and infrequent paroxysmal AF, **"pill-in-the-pocket" flecainide** (with a β-blocker or CCB to prevent fast conduction of flutter) is appropriate. Her CHA₂DS₂-VASc is 1 (female only), so anticoagulation is not needed.'
        },
        {
          type: 'recall',
          question: 'Which side effect is associated with long-term amiodarone use?',
          options: ['Gingival hyperplasia', 'Pulmonary fibrosis and thyroid dysfunction', 'Ototoxicity', 'Drug-induced lupus only', 'Hyperkalaemia'],
          answer: 1,
          explanation: '**Amiodarone** causes **pulmonary fibrosis**, **hypo/hyperthyroidism**, hepatotoxicity, **corneal deposits**, **blue-grey skin** and photosensitivity, and peripheral neuropathy. Check TFTs, LFTs and CXR before and during treatment.'
        },
        {
          type: 'vignette',
          question: 'An 81-year-old woman with AF (CHA₂DS₂-VASc 5) had a life-threatening intracranial haemorrhage on apixaban. She is not considered safe for any long-term anticoagulant.',
          ask: 'Which option best reduces her stroke risk?',
          options: ['Aspirin alone', 'Left atrial appendage occlusion', 'Rate control only', 'Low-dose warfarin with INR 1.5', 'Clopidogrel alone'],
          answer: 1,
          explanation: 'About **90%** of AF thrombi form in the **left atrial appendage**. **Percutaneous LAA occlusion** is an alternative when long-term anticoagulation is contraindicated. Aspirin alone gives little stroke protection and still causes bleeding.'
        }
      ]
    },

    'ecg-and-heart-sounds': {
      flashcards: [
        { type: 'Question', front: 'What does a normal PR interval, QRS duration and QTc look like?', back: '**PR**: 120–200 ms (3–5 small squares). **QRS**: < 120 ms (< 3 small squares). **QTc**: < 440 ms (men), < 460 ms (women). A QTc > 500 ms greatly raises torsades risk.' },
        { type: 'Question', front: 'Mitral regurgitation murmur?', back: '**Pansystolic** murmur at the **apex**, radiating to the **axilla**, often with a soft S1 and an S3. Causes: mitral prolapse, ischaemic papillary muscle dysfunction, rheumatic disease, LV dilatation.' },
        { type: 'Question', front: 'Mitral stenosis murmur and signs?', back: '**Mid-diastolic rumbling** murmur at the apex (best in left lateral position with the bell), with a **loud S1** and an **opening snap**. Malar flush, AF. Usually from **rheumatic fever**.' },
        { type: 'Question', front: 'Aortic regurgitation murmur and signs?', back: '**Early diastolic** decrescendo murmur at the **left sternal edge**, loudest sitting forward in expiration. **Wide pulse pressure**, collapsing (water-hammer) pulse, Corrigan and de Musset signs.' },
        { type: 'Question', front: 'ECG features of Wolff–Parkinson–White syndrome?', back: '**Short PR** (< 120 ms), **delta wave** (slurred QRS upstroke) and a **broad QRS**. It is caused by an accessory pathway (bundle of Kent). Avoid AV-nodal blockers in pre-excited AF.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 28-year-old woman originally from a rural area has breathlessness and palpitations. She has a malar flush, an irregularly irregular pulse, a loud S1, an opening snap and a low-pitched mid-diastolic murmur at the apex.',
          ask: 'What is the most likely diagnosis?',
          options: ['Aortic regurgitation', 'Mitral stenosis', 'Mitral regurgitation', 'Tricuspid regurgitation', 'Atrial septal defect'],
          answer: 1,
          explanation: '**Mitral stenosis**: loud S1, **opening snap** and **mid-diastolic rumble** at the apex. It is usually caused by **rheumatic heart disease**. The raised LA pressure causes AF and pulmonary hypertension.'
        },
        {
          type: 'recall',
          question: 'Which drug class is most often responsible for drug-induced QT prolongation?',
          options: ['Loop diuretics', 'Macrolides, antipsychotics and class III antiarrhythmics', 'ACE inhibitors', 'Statins', 'Proton pump inhibitors only'],
          answer: 1,
          explanation: 'Common QT-prolonging drugs: **macrolides** (clarithromycin), **fluoroquinolones**, **antipsychotics** (haloperidol), **antidepressants** (citalopram), **antiemetics** (ondansetron), **class IA/III antiarrhythmics** (sotalol, amiodarone), methadone. Hypokalaemia and hypomagnesaemia add to the risk.'
        },
        {
          type: 'vignette',
          question: 'A 22-year-old man has episodes of palpitations. His resting ECG shows a PR interval of 100 ms and a slurred upstroke of the QRS complex.',
          ask: 'What is the most likely diagnosis?',
          options: ['Lown–Ganong–Levine syndrome', 'Wolff–Parkinson–White syndrome', 'Brugada syndrome', 'Long QT syndrome', 'First-degree AV block'],
          answer: 1,
          explanation: '**Short PR** + **delta wave** = **WPW** pre-excitation via an accessory pathway (bundle of Kent). It causes AVRT. **Catheter ablation** of the pathway is curative. Avoid AV-nodal blockers in AF with pre-excitation.'
        },
        {
          type: 'recall',
          question: 'A collapsing pulse and an early diastolic murmur at the left sternal edge are most consistent with which lesion?',
          options: ['Aortic stenosis', 'Aortic regurgitation', 'Mitral stenosis', 'Pulmonary stenosis', 'Coarctation of the aorta'],
          answer: 1,
          explanation: '**Aortic regurgitation**: early diastolic decrescendo murmur at the left sternal edge, louder **sitting forward in expiration**, with a **wide pulse pressure** and **collapsing (water-hammer) pulse**. Causes include bicuspid valve, aortic root dilatation (Marfan) and endocarditis.'
        },
        {
          type: 'vignette',
          question: 'A 35-year-old man collapsed while at rest. ECG shows coved ST elevation of > 2 mm in V1–V2 followed by inverted T waves. His father died suddenly at 40.',
          ask: 'What is the most likely diagnosis?',
          options: ['Anterior STEMI', 'Brugada syndrome', 'Arrhythmogenic right ventricular cardiomyopathy', 'Pericarditis', 'Hypertrophic cardiomyopathy'],
          answer: 1,
          explanation: '**Brugada syndrome**: an inherited **sodium-channel (SCN5A)** disorder with **coved ST elevation in V1–V2** and a risk of sudden death from VF, often at rest or with fever. Treatment for survivors of cardiac arrest is an **ICD**.'
        }
      ]
    }

  });
})();
