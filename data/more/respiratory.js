/* MhnD MedHub — Respiratory: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('respiratory', {

    'lung-anatomy': {
      flashcards: [
        { type: 'Question', front: 'How many lobes and bronchopulmonary segments does the left lung have?', back: '**Two lobes** (upper and lower) and usually **8–10 segments**. The **lingula** of the left upper lobe is the equivalent of the right middle lobe.' },
        { type: 'Question', front: 'Type I pneumocytes: what proportion of the alveolar surface do they cover, and what is their role?', back: 'About **95%** of the alveolar surface. They are thin squamous cells that form the **gas-exchange barrier**. They cannot divide; **type II cells** are the progenitors that replace them after injury.' },
        { type: 'Question', front: 'Club (Clara) cells — where are they and what do they do?', back: 'Non-ciliated cells in the **terminal bronchioles**. They secrete a surfactant-like protein (CC16), **detoxify** inhaled toxins via cytochrome P450 and act as progenitor cells for bronchiolar epithelium.' },
        { type: 'Question', front: 'What are the surface markings of the pleural reflections (mid-clavicular, mid-axillary and paravertebral lines)?', back: 'The pleura reaches ribs **8 – 10 – 12**. The lungs lie two ribs higher: **6 – 8 – 10**. This is why a pleural tap is done below the lung but above the pleural reflection.' },
        { type: 'Question', front: 'Where should a chest drain or needle for pleural aspiration be inserted relative to the rib, and why?', back: 'Just **above the upper border of the rib below**. The intercostal **vein, artery and nerve (VAN)** run in the costal groove along the lower border of each rib.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 4-year-old boy chokes on a peanut while running. On examination he has decreased breath sounds and a monophonic wheeze over the right lower chest. He was upright at the time of aspiration.',
          ask: 'Into which segment did the foreign body most likely lodge?',
          options: ['Apical segment of the right upper lobe', 'Posterior basal segment of the right lower lobe', 'Lingula of the left upper lobe', 'Medial segment of the right middle lobe', 'Superior segment of the left lower lobe'],
          answer: 1,
          explanation: 'The **right main bronchus** is wider, shorter and more vertical. In the **upright** position, aspirated material falls to the **posterior basal segment of the right lower lobe**. When **supine**, it goes to the superior segment of the right lower lobe or the posterior segment of the right upper lobe.'
        },
        {
          type: 'recall',
          question: 'Which cell lines the respiratory bronchioles and protects the epithelium by detoxifying inhaled substances through cytochrome P450?',
          options: ['Goblet cell', 'Type I pneumocyte', 'Club (Clara) cell', 'Alveolar macrophage', 'Neuroendocrine (Kulchitsky) cell'],
          answer: 2,
          explanation: '**Club cells** are non-ciliated, dome-shaped cells of the terminal and respiratory bronchioles. They secrete club-cell secretory protein, metabolise toxins with **CYP450** and act as **stem cells** for the bronchiolar epithelium. Goblet cells stop at the bronchi.'
        },
        {
          type: 'vignette',
          question: 'A resident performs a pleural tap in the 7th intercostal space at the mid-axillary line. Shortly afterwards the patient develops hypotension and a falling haemoglobin. The needle was inserted along the inferior border of the 7th rib.',
          ask: 'Which structure was most likely injured?',
          options: ['Internal thoracic artery', 'Intercostal artery in the costal groove', 'Phrenic nerve', 'Azygos vein', 'Long thoracic nerve'],
          answer: 1,
          explanation: 'The **intercostal neurovascular bundle** (vein, artery, nerve from top to bottom) runs in the **costal groove on the inferior border** of each rib. Needles must pass **just above the superior border of the rib below**. Injury to the intercostal artery causes haemothorax.'
        },
        {
          type: 'recall',
          question: 'Surfactant reduces surface tension in the alveoli. Which phospholipid is its main component?',
          options: ['Phosphatidylserine', 'Sphingomyelin', 'Dipalmitoylphosphatidylcholine (lecithin)', 'Phosphatidylinositol', 'Cardiolipin'],
          answer: 2,
          explanation: 'Surfactant is mainly **dipalmitoylphosphatidylcholine (DPPC, lecithin)**, made by type II pneumocytes from about **26 weeks** of gestation. A **lecithin:sphingomyelin ratio > 2** in amniotic fluid indicates fetal lung maturity.'
        },
        {
          type: 'vignette',
          question: 'A baby born at 29 weeks develops grunting, nasal flaring and intercostal recession within hours of birth. The chest X-ray shows a diffuse "ground-glass" appearance with air bronchograms.',
          ask: 'Which antenatal intervention would most likely have reduced the risk of this condition?',
          options: ['Maternal magnesium sulfate', 'Maternal corticosteroids (betamethasone)', 'Maternal insulin therapy', 'Prophylactic antibiotics', 'Maternal thyroxine'],
          answer: 1,
          explanation: 'This is **neonatal respiratory distress syndrome** from **surfactant deficiency**. Antenatal **corticosteroids** given to mothers at risk of preterm birth (24–34 weeks) speed up type II pneumocyte maturation and surfactant production. Maternal diabetes (high fetal insulin) **delays** surfactant production.'
        }
      ]
    },

    'lung-innervation': {
      flashcards: [
        { type: 'Question', front: 'Where are the respiratory centres in the brainstem, and what does each do?', back: '**Medulla**: dorsal respiratory group (inspiration) and ventral group (forced breathing). **Pons**: pneumotaxic centre (limits inspiration, raises rate) and apneustic centre (prolongs inspiration).' },
        { type: 'Question', front: 'Peripheral chemoreceptors: where are they and what do they respond to?', back: '**Carotid bodies** (via CN IX) and **aortic bodies** (via CN X). They respond mainly to **↓ PaO₂** (below ~60 mmHg), as well as ↑ PaCO₂ and ↓ pH. They are the only sensors of hypoxaemia.' },
        { type: 'Question', front: 'Why can high-flow oxygen raise PaCO₂ in some COPD patients?', back: 'Mainly through **loss of hypoxic pulmonary vasoconstriction** (worse V/Q matching) and the **Haldane effect** (oxygenated Hb carries less CO₂). Loss of "hypoxic drive" contributes less. Target SpO₂ **88–92%**.' },
        { type: 'Question', front: 'Which autonomic receptor mediates bronchodilation, and which drugs use it?', back: '**β2-adrenergic receptors** on airway smooth muscle (via ↑ cAMP). They are activated by salbutamol (SABA) and salmeterol/formoterol (LABA). Non-selective β-blockers can cause bronchospasm.' },
        { type: 'Question', front: 'Which nerve supplies the diaphragm, and what does unilateral palsy look like on CXR?', back: 'The **phrenic nerve (C3–C5)**. Palsy gives a **raised hemidiaphragm** and paradoxical upward movement on sniffing (sniff test). Common causes: mediastinal tumour, cardiac surgery, trauma.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old man with a large mediastinal mass on CT complains of breathlessness when lying flat. Fluoroscopy shows the right hemidiaphragm moving upward when he sniffs.',
          ask: 'Compression of which nerve roots best explains this finding?',
          options: ['C1–C2', 'C3–C5', 'C5–T1', 'T1–T6', 'T7–T11'],
          answer: 1,
          explanation: 'The **phrenic nerve (C3, C4, C5 — "keeps the diaphragm alive")** is the only motor supply to the diaphragm. Paralysis causes a raised hemidiaphragm and **paradoxical movement** on the sniff test. Mediastinal tumours often compress it.'
        },
        {
          type: 'recall',
          question: 'A climber reaches 4,500 m. Which receptor is mainly responsible for the immediate increase in ventilation?',
          options: ['Central chemoreceptors in the medulla', 'Carotid body chemoreceptors', 'Pulmonary stretch receptors', 'J receptors', 'Baroreceptors of the aortic arch'],
          answer: 1,
          explanation: 'At altitude the stimulus is **hypoxaemia**. Only **peripheral chemoreceptors**, mainly the **carotid bodies**, sense low PaO₂. Central chemoreceptors respond to CSF [H⁺] from CO₂ and are actually damped by the hypocapnia that follows hyperventilation.'
        },
        {
          type: 'vignette',
          question: 'A 68-year-old woman with COPD arrives breathless with SpO₂ 82%. The paramedics give 15 L/min oxygen through a non-rebreather mask. One hour later she is drowsy; ABG shows pH 7.21 and PaCO₂ 78 mmHg (10.4 kPa).',
          ask: 'What is the most appropriate immediate change to her oxygen therapy?',
          options: ['Stop all oxygen', 'Continue 15 L/min and give naloxone', 'Switch to a 24–28% Venturi mask targeting SpO₂ 88–92%', 'Increase to 100% via CPAP', 'Give doxapram and keep the non-rebreather'],
          answer: 2,
          explanation: 'Uncontrolled high-flow O₂ in CO₂ retainers worsens hypercapnia (loss of hypoxic vasoconstriction, Haldane effect). Use **controlled oxygen** with a **Venturi mask** targeting **88–92%**. Stopping oxygen abruptly is dangerous. If acidosis persists, start **NIV**.'
        },
        {
          type: 'recall',
          question: 'Which brainstem region acts as the pneumotaxic centre, limiting the duration of inspiration?',
          options: ['Dorsal respiratory group of the medulla', 'Ventral respiratory group of the medulla', 'Upper pons', 'Lower pons', 'Midbrain tectum'],
          answer: 2,
          explanation: 'The **pneumotaxic centre** in the **upper pons** switches off inspiration, so it shortens breaths and raises the rate. The **apneustic centre** in the lower pons prolongs inspiration. The basic rhythm comes from the medulla (pre-Bötzinger complex).'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old man with hypertension starts a new tablet. Two weeks later he has a severe asthma attack, although his asthma had been well controlled for years.',
          ask: 'Which drug was most likely started?',
          options: ['Amlodipine', 'Propranolol', 'Ramipril', 'Indapamide', 'Doxazosin'],
          answer: 1,
          explanation: 'Non-selective **β-blockers** such as **propranolol** block bronchial **β2** receptors and can trigger severe **bronchospasm** in asthma. They are contraindicated. ACE inhibitors cause a dry cough (bradykinin), not bronchospasm.'
        }
      ]
    },

    'asthma': {
      flashcards: [
        { type: 'Question', front: 'What is the GINA (2024) preferred reliever for adults and adolescents?', back: '**Low-dose ICS–formoterol** used as needed (Track 1), which can also serve as maintenance-and-reliever therapy (**MART**). SABA-only treatment is no longer recommended because of the risk of severe attacks.' },
        { type: 'Question', front: 'What are the features of a life-threatening asthma attack?', back: '**SpO₂ < 92%**, PEF < 33%, **silent chest**, cyanosis, poor respiratory effort, exhaustion, confusion, arrhythmia, hypotension and a **"normal" or rising PaCO₂**.' },
        { type: 'Question', front: 'Exercise-induced bronchoconstriction: mechanism and prevention?', back: 'Airway **cooling and drying** during exercise releases mediators. Prevent with **ICS–formoterol or a SABA** 10–15 min before exercise, plus warm-up. Frequent symptoms mean controller therapy is needed.' },
        { type: 'Question', front: 'Allergic bronchopulmonary aspergillosis (ABPA): who gets it and what are the findings?', back: 'Patients with **asthma or cystic fibrosis**. Findings: worsening wheeze, **eosinophilia**, very high **total IgE**, positive Aspergillus IgE/precipitins and **central bronchiectasis** with mucus plugs. Treat with steroids ± itraconazole.' },
        { type: 'Question', front: 'Which biologics target type-2 (eosinophilic) severe asthma?', back: '**Omalizumab** (anti-IgE), **mepolizumab / reslizumab** (anti-IL-5), **benralizumab** (anti-IL-5Rα), **dupilumab** (anti-IL-4Rα) and **tezepelumab** (anti-TSLP).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 31-year-old man is brought in with an acute asthma attack. He can speak only in single words. PEF is 30% of predicted, SpO₂ 90% on air and the chest is quiet on auscultation.',
          ask: 'After oxygen and nebulised salbutamol with ipratropium, what is the most appropriate next drug?',
          options: ['Oral montelukast', 'Intravenous magnesium sulfate', 'Inhaled fluticasone', 'Oral theophylline', 'Subcutaneous omalizumab'],
          answer: 1,
          explanation: 'He has **life-threatening asthma** (PEF < 33%, SpO₂ < 92%, silent chest). Give O₂, back-to-back **nebulised SABA + ipratropium**, **systemic steroids**, and add **IV magnesium sulfate (1.2–2 g over 20 min)**. Call ICU early. Montelukast and inhaled steroids have no role in the acute rescue.'
        },
        {
          type: 'recall',
          question: 'Montelukast improves asthma by which mechanism?',
          options: ['Inhibition of 5-lipoxygenase', 'Antagonism of the cysteinyl leukotriene (CysLT1) receptor', 'Inhibition of phosphodiesterase', 'Stabilisation of mast cell membranes', 'Blockade of muscarinic M3 receptors'],
          answer: 1,
          explanation: '**Montelukast** and zafirlukast block the **CysLT1 receptor** for LTC4/LTD4/LTE4. **Zileuton** inhibits 5-lipoxygenase. Leukotriene antagonists help especially in **aspirin-exacerbated** and exercise-induced asthma. Montelukast carries a warning about neuropsychiatric effects.'
        },
        {
          type: 'vignette',
          question: 'A 30-year-old man with long-standing asthma has worsening wheeze and brown mucus plugs. Blood eosinophils are 1.8 × 10⁹/L and total IgE is 2,400 IU/mL. CT shows central (proximal) bronchiectasis.',
          ask: 'What is the most likely diagnosis?',
          options: ['Eosinophilic granulomatosis with polyangiitis', 'Allergic bronchopulmonary aspergillosis', 'Chronic eosinophilic pneumonia', 'Löffler syndrome', 'Hypersensitivity pneumonitis'],
          answer: 1,
          explanation: '**ABPA**: asthma (or CF) + eosinophilia + very high IgE + **central bronchiectasis** + brown mucus plugs, from a hypersensitivity reaction to **Aspergillus fumigatus**. Treat with **oral corticosteroids**, often with **itraconazole**. EGPA would add vasculitis (neuropathy, purpura, p-ANCA).'
        },
        {
          type: 'recall',
          question: 'Which side effect is most typical of high-dose inhaled corticosteroids?',
          options: ['Oral candidiasis and dysphonia', 'Tremor and tachycardia', 'Dry mouth and urinary retention', 'Hypokalaemia and arrhythmia', 'Seizures at toxic levels'],
          answer: 0,
          explanation: 'ICS deposit in the oropharynx, causing **oral thrush** and **hoarseness**. Rinsing the mouth and using a **spacer** reduce this. Tremor/tachycardia/hypokalaemia are β2-agonist effects; dry mouth is anticholinergic; seizures occur with theophylline toxicity.'
        },
        {
          type: 'vignette',
          question: 'A 19-year-old athlete coughs and wheezes 10 minutes after starting to run in cold weather. Spirometry at rest is normal. Symptoms resolve within an hour. She has no other symptoms.',
          ask: 'What is the most appropriate management?',
          options: ['Daily high-dose ICS–LABA', 'As-needed low-dose ICS–formoterol before exercise', 'Oral prednisolone before training', 'Regular oral theophylline', 'Avoid all exercise'],
          answer: 1,
          explanation: '**Exercise-induced bronchoconstriction** with normal resting lung function. GINA recommends **ICS–formoterol (or SABA) taken 10–15 minutes before exercise**, plus a proper warm-up. She should keep exercising. Daily controller therapy is added only if she has other asthma symptoms.'
        }
      ]
    },

    'pneumonia': {
      flashcards: [
        { type: 'Question', front: 'What is the most common cause of community-acquired pneumonia in adults?', back: '***Streptococcus pneumoniae*** — a Gram-positive, lancet-shaped diplococcus. It typically causes lobar pneumonia with **rust-coloured sputum** and responds to amoxicillin.' },
        { type: 'Question', front: 'Which organisms cause "atypical" pneumonia, and why don\'t β-lactams work?', back: '***Mycoplasma***, ***Chlamydophila pneumoniae*** and ***Legionella***. Mycoplasma has **no cell wall**, and Chlamydophila/Legionella are **intracellular**. Use a **macrolide, doxycycline or fluoroquinolone**.' },
        { type: 'Question', front: 'Hospital-acquired pneumonia: definition and key organisms?', back: 'Pneumonia beginning **≥ 48 h after admission**. Key organisms: ***Pseudomonas aeruginosa***, **MRSA**, *Klebsiella*, *E. coli*, *Acinetobacter*. Empirical cover is broader (e.g. piperacillin–tazobactam ± vancomycin).' },
        { type: 'Question', front: 'Aspiration pneumonia: which lung segments, and which organisms?', back: '**Supine**: posterior segment of the right upper lobe and superior segment of the right lower lobe. **Upright**: basal segments of the right lower lobe. Organisms: oral **anaerobes** (*Bacteroides*, *Fusobacterium*, *Peptostreptococcus*) — risk of lung abscess.' },
        { type: 'Question', front: 'Pneumocystis jirovecii pneumonia: who gets it, and what is the treatment?', back: 'HIV with **CD4 < 200/mm³** or immunosuppression. Dry cough, exertional desaturation, bilateral ground-glass. Treat with **co-trimoxazole**, adding **steroids if PaO₂ < 70 mmHg**. Prophylaxis with co-trimoxazole when CD4 < 200.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 22-year-old university student has had a week of headache, sore throat, low-grade fever and a dry cough. CXR shows patchy bilateral interstitial infiltrates that look worse than his mild symptoms. Cold agglutinins are positive.',
          ask: 'Which antibiotic is most appropriate?',
          options: ['Amoxicillin', 'Ceftriaxone', 'Azithromycin', 'Vancomycin', 'Metronidazole'],
          answer: 2,
          explanation: '***Mycoplasma pneumoniae*** ("walking pneumonia") in a young adult: gradual onset, dry cough, X-ray worse than the clinical picture, **cold agglutinins** (IgM → haemolysis). It has **no cell wall**, so β-lactams are useless. Use a **macrolide** (azithromycin) or doxycycline.'
        },
        {
          type: 'recall',
          question: 'Which organism is the most common cause of ventilator-associated pneumonia and requires antipseudomonal cover?',
          options: ['Streptococcus pneumoniae', 'Haemophilus influenzae', 'Pseudomonas aeruginosa', 'Mycoplasma pneumoniae', 'Moraxella catarrhalis'],
          answer: 2,
          explanation: '***Pseudomonas aeruginosa*** (Gram-negative, oxidase-positive, grape-like odour, blue-green pigment) is a leading cause of **hospital- and ventilator-associated pneumonia**, and of pneumonia in **cystic fibrosis**. Cover with piperacillin–tazobactam, cefepime, ceftazidime, meropenem or ciprofloxacin.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old man with alcohol use disorder had a seizure two weeks ago. He now has a fever, weight loss and foul-smelling sputum. CXR shows a cavity with an air–fluid level in the superior segment of the right lower lobe.',
          ask: 'Which antibiotic is most appropriate?',
          options: ['Clarithromycin', 'Ampicillin–sulbactam', 'Gentamicin', 'Co-trimoxazole', 'Isoniazid'],
          answer: 1,
          explanation: 'This is a **lung abscess** after **aspiration** (alcohol, seizure). The organisms are **oral anaerobes** plus streptococci. Treat with **ampicillin–sulbactam** (or amoxicillin–clavulanate) or **clindamycin**. Aminoglycosides have no anaerobic activity.'
        },
        {
          type: 'recall',
          question: 'In a patient with HIV, CD4 count 90/mm³, dry cough and bilateral ground-glass opacities, PaO₂ is 62 mmHg. What should be added to co-trimoxazole?',
          options: ['Fluconazole', 'Oral prednisolone', 'Azithromycin', 'Ganciclovir', 'Nothing — co-trimoxazole alone is enough'],
          answer: 1,
          explanation: 'In **Pneumocystis pneumonia**, adding **corticosteroids** when **PaO₂ < 70 mmHg** (or A–a gradient > 35) lowers mortality by dampening the inflammation that follows organism death. Start them within 72 hours of treatment.'
        },
        {
          type: 'vignette',
          question: 'A 7-year-old boy recovering from influenza develops a high fever and rapidly worsening breathlessness. CXR shows multiple thin-walled cavities (pneumatoceles) in both lungs.',
          ask: 'Which organism is most likely responsible?',
          options: ['Streptococcus pneumoniae', 'Staphylococcus aureus', 'Mycoplasma pneumoniae', 'Respiratory syncytial virus', 'Bordetella pertussis'],
          answer: 1,
          explanation: '***Staphylococcus aureus*** is a classic **post-influenza** pneumonia. It causes necrotising pneumonia with **pneumatoceles**, abscesses and empyema. Panton–Valentine leukocidin-producing strains are especially severe. Cover MRSA if suspected (vancomycin or linezolid).'
        }
      ]
    },

    'copd': {
      flashcards: [
        { type: 'Question', front: 'Which treatments have been shown to reduce mortality in COPD?', back: '**Smoking cessation**, **long-term oxygen therapy** (≥ 15 h/day when indicated), **NIV** for chronic hypercapnia, lung-volume reduction in selected patients, and (in trials) **triple inhaled therapy**.' },
        { type: 'Question', front: 'What is the GOLD (2024) initial pharmacological therapy for group E (frequent exacerbations)?', back: '**LABA + LAMA**. Add an **ICS** if blood **eosinophils ≥ 300 cells/µL**. ICS alone are not recommended in COPD (they increase pneumonia risk).' },
        { type: 'Question', front: '"Pink puffer" vs "blue bloater"?', back: '**Pink puffer** — emphysema: thin, pursed-lip breathing, near-normal PaO₂, hyperinflation. **Blue bloater** — chronic bronchitis: cyanosis, hypoxaemia, hypercapnia, oedema from **cor pulmonale**.' },
        { type: 'Question', front: 'Treatment of an acute exacerbation of COPD?', back: 'Controlled O₂ (88–92%), **nebulised bronchodilators** (SABA + SAMA), **oral prednisolone 30–40 mg for 5 days**, **antibiotics** if sputum is purulent, and **NIV** if pH < 7.35 with PaCO₂ > 45 mmHg despite treatment.' },
        { type: 'Question', front: 'What is the DLCO pattern in emphysema compared with chronic bronchitis and asthma?', back: '**Emphysema: DLCO reduced** (alveolar wall destruction). **Chronic bronchitis and asthma: DLCO normal** (asthma may even be raised). A low DLCO in an obstructive pattern points to emphysema.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 66-year-old ex-smoker with COPD (FEV₁ 42% predicted) had two hospital admissions for exacerbations last year. He is using tiotropium alone. Blood eosinophils are 420 cells/µL.',
          ask: 'What is the most appropriate change to his inhaled therapy?',
          options: ['Switch to ICS monotherapy', 'Add a LABA and an ICS (triple therapy)', 'Add oral theophylline only', 'Add montelukast', 'Stop tiotropium and use salbutamol as needed'],
          answer: 1,
          explanation: 'He has frequent exacerbations and **eosinophils ≥ 300/µL**, which predict benefit from ICS. GOLD recommends escalation to **LAMA + LABA + ICS** (triple therapy), which reduces exacerbations and, in trials, mortality. ICS alone should never be used in COPD.'
        },
        {
          type: 'recall',
          question: 'Which finding on pulmonary function testing best distinguishes emphysema from chronic asthma?',
          options: ['Reduced FEV₁/FVC ratio', 'Increased total lung capacity', 'Reduced DLCO', 'Increased residual volume', 'Reduced peak expiratory flow'],
          answer: 2,
          explanation: 'Both conditions can be obstructive with hyperinflation (↑ TLC, ↑ RV). **Emphysema destroys alveolar walls and capillaries**, so **DLCO falls**. In asthma, DLCO is **normal or increased**. Reversibility also favours asthma.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old woman with severe COPD has ankle swelling, a raised JVP and a parasternal heave. ECG shows right axis deviation and tall P waves in lead II. Her PaO₂ on air is 7.0 kPa (52 mmHg).',
          ask: 'What is the main mechanism of her right-heart problem?',
          options: ['Left ventricular failure transmitting pressure backwards', 'Hypoxic pulmonary vasoconstriction causing pulmonary hypertension', 'Tricuspid valve endocarditis', 'Constrictive pericarditis', 'Pulmonary embolism'],
          answer: 1,
          explanation: 'This is **cor pulmonale**: chronic **hypoxaemia** causes **pulmonary vasoconstriction** and vascular remodelling, leading to **pulmonary hypertension** and **right ventricular hypertrophy/failure** (P pulmonale, RAD, oedema). **Long-term oxygen** is the key treatment.'
        },
        {
          type: 'recall',
          question: 'During an acute COPD exacerbation, what is the recommended course of oral prednisolone?',
          options: ['5 mg daily for 6 months', '30–40 mg daily for 5 days', '60 mg daily for 4 weeks then taper', '1 g IV methylprednisolone for 3 days', 'Prednisolone is not recommended'],
          answer: 1,
          explanation: 'GOLD recommends **prednisolone 30–40 mg once daily for 5 days**. Short courses work as well as longer ones (REDUCE trial) and have fewer side effects. They speed recovery, improve FEV₁ and reduce treatment failure.'
        },
        {
          type: 'vignette',
          question: 'A 58-year-old smoker with COPD asks how to improve his breathlessness and exercise tolerance. He is on optimal inhaled therapy, has stopped smoking and has had his vaccinations.',
          ask: 'Which intervention would most improve his symptoms and quality of life?',
          options: ['Long-term oxygen therapy', 'Pulmonary rehabilitation', 'Daily low-dose oral prednisolone', 'Prophylactic oral antibiotics in all patients', 'Mucolytics for everyone'],
          answer: 1,
          explanation: '**Pulmonary rehabilitation** (supervised exercise, education, breathing techniques) is one of the most effective treatments for **breathlessness, exercise capacity and quality of life**, and it reduces readmissions. LTOT is only for those meeting hypoxaemia criteria. Long-term oral steroids are harmful.'
        }
      ]
    },

    'pulmonary-embolism': {
      flashcards: [
        { type: 'Question', front: 'PERC rule: what is it for and what are its criteria?', back: 'Rules out PE **without a D-dimer** when pre-test probability is low and **all 8** are absent: age ≥ 50, HR ≥ 100, SpO₂ < 95%, haemoptysis, oestrogen use, prior DVT/PE, unilateral leg swelling, surgery/trauma in the last 4 weeks.' },
        { type: 'Question', front: 'What are the classic CXR signs of pulmonary embolism?', back: 'The CXR is usually **normal**. Classic signs: **Westermark sign** (oligaemia beyond the clot), **Hampton hump** (wedge-shaped pleural-based infarct) and **Fleischner sign** (enlarged pulmonary artery).' },
        { type: 'Question', front: 'How long should anticoagulation continue after a PE?', back: '**Provoked** (transient risk factor, e.g. surgery): **3 months**. **Unprovoked** or persistent risk (e.g. active cancer): consider **indefinite** treatment if bleeding risk is acceptable.' },
        { type: 'Question', front: 'When is CT pulmonary angiography contraindicated, and what is the alternative?', back: 'Severe **contrast allergy** or **renal impairment**. Use a **V/Q scan**, which is also preferred in **pregnancy** when the CXR is normal (lower breast radiation dose).' },
        { type: 'Question', front: 'Which ECG finding is classic but uncommon in PE?', back: '**S1Q3T3**: deep S wave in lead I, Q wave and inverted T wave in lead III. It reflects acute **right-heart strain**. Other signs: RBBB, right axis deviation, T-wave inversion V1–V4.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 32-year-old woman develops sudden pleuritic chest pain on day 3 after a caesarean section. HR 118/min, SpO₂ 91%. She is 3 days postpartum and breastfeeding. Her creatinine is normal.',
          ask: 'Which imaging test is most appropriate to confirm PE?',
          options: ['D-dimer alone', 'CT pulmonary angiography', 'Chest ultrasound', 'Coronary angiography', 'Abdominal ultrasound'],
          answer: 1,
          explanation: 'Clinical probability is **high** (postoperative, tachycardic, hypoxic), so a D-dimer is pointless — it is raised after surgery and postpartum anyway. Confirm with **CTPA**. Breastfeeding does not need to stop after iodinated contrast. Start anticoagulation while waiting if the scan is delayed.'
        },
        {
          type: 'recall',
          question: 'Which anticoagulant is contraindicated for long-term treatment of PE in a patient with antiphospholipid syndrome?',
          options: ['Warfarin', 'Low-molecular-weight heparin', 'Rivaroxaban', 'Unfractionated heparin', 'Fondaparinux'],
          answer: 2,
          explanation: '**DOACs** such as **rivaroxaban** increase arterial thrombosis in **antiphospholipid syndrome** (especially triple-positive). **Warfarin** (INR 2–3) is the recommended long-term anticoagulant. DOACs are also avoided in pregnancy and severe renal failure.'
        },
        {
          type: 'vignette',
          question: 'A 45-year-old man is diagnosed with PE two weeks after a knee arthroscopy. He has no other risk factors. He is stable and starts apixaban.',
          ask: 'How long should anticoagulation continue?',
          options: ['4 weeks', '3 months', '12 months', 'Lifelong', 'Until the D-dimer is normal'],
          answer: 1,
          explanation: 'A PE **provoked by a transient major risk factor** (surgery) needs **3 months** of anticoagulation. Unprovoked PE or a persistent risk factor (e.g. cancer) warrants consideration of **extended** therapy.'
        },
        {
          type: 'recall',
          question: 'Which CXR sign describes a wedge-shaped, pleural-based opacity from pulmonary infarction?',
          options: ['Westermark sign', 'Hampton hump', 'Fleischner sign', 'Kerley B lines', 'Deep sulcus sign'],
          answer: 1,
          explanation: 'A **Hampton hump** is a **peripheral wedge-shaped opacity** from infarction. **Westermark** = regional oligaemia. **Fleischner** = enlarged pulmonary artery. Kerley B lines suggest interstitial oedema; the deep sulcus sign suggests pneumothorax on a supine film.'
        },
        {
          type: 'vignette',
          question: 'A 60-year-old woman with confirmed PE has BP 124/78 mmHg. Echo shows right ventricular dilatation and troponin is raised. She has no contraindication to anticoagulation.',
          ask: 'What is the most appropriate management?',
          options: ['Immediate systemic thrombolysis', 'Anticoagulation with close monitoring; rescue reperfusion if she deteriorates', 'IVC filter only', 'Discharge on a DOAC', 'Surgical embolectomy now'],
          answer: 1,
          explanation: 'This is **intermediate-high risk** (normotensive but with RV dysfunction and a raised troponin). Routine thrombolysis increases major bleeding without a mortality benefit (PEITHO). Give **anticoagulation**, monitor in HDU and keep **rescue thrombolysis** ready if she becomes unstable.'
        }
      ]
    },

    'lung-cancer': {
      flashcards: [
        { type: 'Question', front: 'Which lung cancer is the most common overall, and where does it arise?', back: '**Adenocarcinoma** — the most common type in both smokers and non-smokers. It arises **peripherally** and is associated with **EGFR, ALK, ROS1 and KRAS** mutations.' },
        { type: 'Question', front: 'Superior vena cava obstruction: features and causes?', back: '**Facial swelling and plethora**, distended neck/chest veins, arm oedema and breathlessness, worse lying flat (Pemberton sign). Most often from **small-cell** or other lung cancer, or lymphoma. Treat with steroids, **stenting** and radiotherapy/chemo.' },
        { type: 'Question', front: 'Which diseases are caused by asbestos exposure?', back: '**Pleural plaques** (benign, most common), diffuse pleural thickening, benign effusion, **asbestosis** (lower-lobe fibrosis), **mesothelioma** and **lung cancer** (risk multiplied by smoking). Latency for mesothelioma is **20–40 years**.' },
        { type: 'Question', front: 'Carcinoid tumour of the lung: typical patient and presentation?', back: 'Younger, often **non-smokers**. A **central endobronchial mass** causing wheeze, recurrent pneumonia or haemoptysis. Carcinoid syndrome is rare unless there are liver metastases. Stains for chromogranin/synaptophysin.' },
        { type: 'Question', front: 'Which lung cancer types are classically central vs peripheral?', back: '**Central**: squamous cell and small-cell ("**S**quamous and **S**mall are **S**entral"). **Peripheral**: adenocarcinoma and large-cell carcinoma.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 68-year-old retired shipyard worker has progressive breathlessness and dull chest pain. CXR shows a unilateral pleural effusion with irregular nodular pleural thickening encasing the right lung. He has never smoked.',
          ask: 'What is the most likely diagnosis?',
          options: ['Bronchial adenocarcinoma', 'Malignant pleural mesothelioma', 'Tuberculous pleurisy', 'Benign asbestos-related pleural plaques', 'Parapneumonic effusion'],
          answer: 1,
          explanation: '**Asbestos** exposure (shipyards, insulation, construction) decades earlier, with an effusion and **nodular pleural thickening encasing the lung**, suggests **malignant mesothelioma**. Diagnose with pleural biopsy (thoracoscopy). Pleural plaques are benign and do not cause effusions or pain.'
        },
        {
          type: 'recall',
          question: 'Which lung cancer is most commonly associated with cavitation on imaging?',
          options: ['Adenocarcinoma', 'Small-cell carcinoma', 'Squamous cell carcinoma', 'Carcinoid tumour', 'Large-cell carcinoma'],
          answer: 2,
          explanation: '**Squamous cell carcinoma** is central, linked to smoking, and is the type that most often **cavitates**. It also causes **hypercalcaemia (PTHrP)**. Keratin pearls and intercellular bridges are seen on histology.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old smoker has facial swelling, a red face and distended veins over his upper chest, worse when bending forward. He has dyspnoea and a fixed mass in the right upper mediastinum.',
          ask: 'What is the most likely diagnosis?',
          options: ['Pancoast syndrome', 'Superior vena cava syndrome', 'Cardiac tamponade', 'Horner syndrome', 'Carcinoid syndrome'],
          answer: 1,
          explanation: '**SVC obstruction** from a mediastinal mass, most often **lung cancer (especially small-cell)** or lymphoma. It causes facial/arm swelling, dilated collateral veins and a positive **Pemberton sign**. Management: dexamethasone, endovascular **stenting**, then tumour-specific therapy.'
        },
        {
          type: 'recall',
          question: 'A smoker with lung adenocarcinoma has finger clubbing and painful, swollen wrists and ankles. X-rays show periosteal new bone along the distal radius and tibia. What is the diagnosis?',
          options: ['Rheumatoid arthritis', 'Hypertrophic pulmonary osteoarthropathy', 'Bone metastases', 'Gout', 'Reactive arthritis'],
          answer: 1,
          explanation: '**Hypertrophic pulmonary osteoarthropathy** = clubbing + painful **periostitis** of long bones (symmetrical new bone formation), most often with **non-small-cell lung cancer** (especially adenocarcinoma). It may improve after tumour resection.'
        },
        {
          type: 'vignette',
          question: 'A 28-year-old non-smoker has recurrent right lower lobe pneumonia and occasional haemoptysis. Bronchoscopy shows a smooth, red, vascular mass inside the bronchus intermedius. Biopsy stains for chromogranin A.',
          ask: 'What is the most likely diagnosis?',
          options: ['Small-cell carcinoma', 'Bronchial carcinoid tumour', 'Hamartoma', 'Squamous cell carcinoma', 'Mesothelioma'],
          answer: 1,
          explanation: 'A **bronchial carcinoid** is a low-grade **neuroendocrine** tumour (chromogranin/synaptophysin +) in younger non-smokers. It is a central, vascular endobronchial mass that causes **obstruction** (recurrent pneumonia) and haemoptysis. Treatment is **surgical resection**, and the prognosis is excellent.'
        }
      ]
    },

    'respiratory-examination': {
      flashcards: [
        { type: 'Question', front: 'Pneumothorax: examination findings?', back: 'Reduced expansion, **hyper-resonant percussion**, **reduced breath sounds** and reduced vocal resonance on the affected side. In tension pneumothorax: **trachea deviated away**, hypotension, distended neck veins.' },
        { type: 'Question', front: 'Causes of finger clubbing in respiratory disease?', back: '**Lung cancer** (especially non-small cell), **bronchiectasis**, **cystic fibrosis**, lung abscess/empyema, **idiopathic pulmonary fibrosis** and asbestosis. Uncomplicated COPD does **not** cause clubbing.' },
        { type: 'Question', front: 'How do you read a CXR systematically?', back: 'Check details and quality (**RIPE**: rotation, inspiration, projection, exposure), then **ABCDE**: Airway, Breathing (lungs/pleura), Cardiac (size, borders), Diaphragm, Everything else (bones, soft tissue, lines/tubes).' },
        { type: 'Question', front: 'Flow–volume loop: what does fixed upper airway obstruction look like?', back: 'Flattening of **both** inspiratory and expiratory limbs (a "box" shape), e.g. tracheal stenosis. Variable extrathoracic obstruction flattens the inspiratory limb; variable intrathoracic flattens the expiratory limb.' },
        { type: 'Question', front: 'What does a transudate vs exudate mean in a pleural effusion (Light criteria)?', back: '**Exudate** if any of: pleural/serum **protein > 0.5**, pleural/serum **LDH > 0.6**, or pleural LDH > ⅔ the upper limit of normal serum LDH. Transudate: heart failure, cirrhosis, nephrotic. Exudate: infection, cancer, PE.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A tall, thin 21-year-old man has sudden left-sided chest pain and breathlessness. On examination the left chest has reduced expansion, hyper-resonant percussion and absent breath sounds. The trachea is central and BP is normal.',
          ask: 'What is the most likely diagnosis?',
          options: ['Left lower lobe pneumonia', 'Primary spontaneous pneumothorax', 'Massive pleural effusion', 'Left lung collapse', 'Tension pneumothorax'],
          answer: 1,
          explanation: 'Hyper-resonance with absent breath sounds = **air in the pleural space**. A tall thin young man suggests **primary spontaneous pneumothorax** (ruptured apical blebs). A central trachea and normal BP argue against tension. Effusion and collapse are both dull to percussion.'
        },
        {
          type: 'recall',
          question: 'Which pleural fluid finding classifies an effusion as an exudate according to Light criteria?',
          options: ['Pleural fluid protein / serum protein = 0.3', 'Pleural fluid LDH / serum LDH = 0.7', 'Pleural fluid glucose = 5 mmol/L', 'Pleural fluid pH = 7.45', 'Pleural fluid protein = 20 g/L with serum protein 70 g/L'],
          answer: 1,
          explanation: 'Light criteria call an effusion an **exudate** if pleural/serum **LDH > 0.6**, pleural/serum **protein > 0.5**, or pleural LDH > ⅔ of the upper limit of normal for serum LDH. A ratio of 0.7 meets the LDH criterion.'
        },
        {
          type: 'vignette',
          question: 'A 62-year-old man has a 6-month history of cough and weight loss. Examination shows finger clubbing, a dull left base with reduced breath sounds, and the trachea pulled to the left.',
          ask: 'What is the most likely cause?',
          options: ['Left pleural effusion', 'Collapse of the left lower lobe from an obstructing tumour', 'Left pneumothorax', 'Left lower lobe consolidation', 'Right pleural effusion'],
          answer: 1,
          explanation: 'Dullness with the **trachea pulled towards** the abnormal side = **volume loss (collapse)**. With clubbing and weight loss, a **bronchial carcinoma** obstructing the bronchus is the likely cause. A large effusion pushes the trachea **away**; consolidation doesn\'t move it.'
        },
        {
          type: 'recall',
          question: 'On a PA chest X-ray, a "sail sign" behind the heart most likely indicates collapse of which lobe?',
          options: ['Right upper lobe', 'Right middle lobe', 'Left upper lobe', 'Left lower lobe', 'Right lower lobe'],
          answer: 3,
          explanation: '**Left lower lobe collapse** produces a triangular density behind the heart (**sail sign**) with loss of the medial left hemidiaphragm outline. **Left upper lobe** collapse gives a veil-like haze; **right upper lobe** collapse gives the "Golden S" sign if caused by a hilar mass.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old man with progressive inspiratory and expiratory stridor had a prolonged intubation 6 months ago. Spirometry shows flattening of both the inspiratory and expiratory limbs of the flow–volume loop.',
          ask: 'What is the most likely diagnosis?',
          options: ['Asthma', 'Vocal cord paralysis', 'Fixed tracheal stenosis', 'Emphysema', 'Interstitial lung disease'],
          answer: 2,
          explanation: 'Flattening of **both limbs** = **fixed upper airway obstruction**, here post-intubation **tracheal stenosis**. Variable extrathoracic lesions (vocal cord palsy) flatten only the inspiratory limb. Asthma/COPD give a "scooped" expiratory curve.'
        }
      ]
    }

  });
})();
