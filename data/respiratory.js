/* MhnD MedHub — Respiratory System (lungs & airways) */
(function () {
  'use strict';

  /* =====================================================================
     RESPIRATORY SYSTEM — fully populated prototype
     ===================================================================== */
  const respiratory = {
    id: 'respiratory',
    name: 'Respiratory System',
    organ: 'Lungs & Airways',
    icon: 'lungs',
    description: 'Airways, lungs and pleura — from the bronchial tree to gas exchange, asthma and pneumonia.',
    tags: ['lungs', 'lung', 'airway', 'bronchi', 'pulmonary', 'chest', 'breathing', 'pulmonology'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'lung-anatomy',
            title: 'Lung Anatomy & Histology',
            subtitle: 'Lobes, bronchial tree, hilum, epithelium and dual blood supply',
            keywords: ['lobes', 'fissures', 'bronchial tree', 'hilum', 'pneumocytes', 'surfactant', 'bronchopulmonary segments', 'bronchial artery', 'carina', 'histology'],
            summary: {
              overview: 'The lungs are paired, cone-shaped organs within the pleural cavities. Air travels through a **conducting zone** (no gas exchange) into a **respiratory zone** where oxygen and carbon dioxide cross the thin blood–air barrier. Two separate circulations supply the lung: pulmonary (for gas exchange) and bronchial (to nourish the airways).',
              sections: [
                {
                  heading: 'Lobes & fissures',
                  points: [
                    '**Right lung:** 3 lobes (upper, middle, lower), 2 fissures (oblique + horizontal), 10 bronchopulmonary segments.',
                    '**Left lung:** 2 lobes (upper, lower), oblique fissure only; the **lingula** is the left-sided homologue of the right middle lobe.',
                    'Left lung has a **cardiac notch**; it typically has 8–10 segments because some segments fuse (apicoposterior, anteromedial).',
                    'Each **bronchopulmonary segment** has its own segmental bronchus and artery — the surgical unit of the lung.'
                  ]
                },
                {
                  heading: 'Bronchial tree',
                  points: [
                    'Trachea bifurcates at the **carina** at about **T4–T5** (level of the sternal angle).',
                    '**Right main bronchus** is wider, shorter and more vertical → most aspirated foreign bodies lodge on the right.',
                    '**Conducting zone:** trachea → bronchi → bronchioles → terminal bronchioles. Warms, humidifies and filters air; forms the **anatomic dead space (~150 mL)**.',
                    '**Respiratory zone:** respiratory bronchioles → alveolar ducts → alveoli. Gas exchange begins at the **respiratory bronchioles**.'
                  ]
                },
                {
                  heading: 'Histology',
                  points: [
                    'Pseudostratified ciliated columnar epithelium with goblet cells lines the airways down to the bronchi.',
                    '**Cartilage and goblet cells** extend only to the bronchi; bronchioles have neither — their patency depends on smooth muscle and radial traction.',
                    '**Club (Clara) cells** in bronchioles: secrete protective proteins, detoxify via cytochrome P450 and act as progenitor cells.',
                    '**Type I pneumocytes** cover ~95% of the alveolar surface and form the thin gas-exchange barrier.',
                    '**Type II pneumocytes** secrete **surfactant** (mainly dipalmitoylphosphatidylcholine) and regenerate type I cells after injury.',
                    '**Alveolar macrophages** clear particles and pathogens; with heart failure they contain haemosiderin ("heart failure cells").'
                  ]
                },
                {
                  heading: 'Hilum, blood supply & lymphatics',
                  points: [
                    '**RALS:** the pulmonary artery lies **R**ight **A**nterior and **L**eft **S**uperior to the main bronchus at the hilum.',
                    '**Pulmonary arteries** carry deoxygenated blood from the right ventricle for gas exchange; pulmonary veins return oxygenated blood to the left atrium.',
                    '**Bronchial arteries** (mostly from the descending thoracic aorta; the right one often via the 3rd posterior intercostal artery) nourish the airways and pleura.',
                    'Part of the bronchial venous blood drains into the pulmonary veins → a small **physiological shunt**.',
                    'Lymph drains to bronchopulmonary (hilar) → tracheobronchial → paratracheal nodes.'
                  ]
                }
              ],
              mnemonic: {
                title: 'Mnemonic — RALS',
                text: '**R**ight pulmonary artery is **A**nterior to its bronchus; **L**eft pulmonary artery is **S**uperior to its bronchus.'
              },
              pearls: [
                'Aspiration while **upright** → basal segments of the right lower lobe. While **supine** → superior segment of the right lower lobe or posterior segment of the right upper lobe.',
                'Surfactant lowers surface tension (Law of Laplace: P = 2T/r), preventing small alveoli from collapsing at end-expiration.',
                'Fetal lung maturity: a lecithin:sphingomyelin ratio **> 2.0** suggests adequate surfactant.',
                'Massive haemoptysis usually comes from the **bronchial** (systemic, high-pressure) circulation — the target of bronchial artery embolisation.'
              ],
              redFlags: [
                'Sudden choking followed by unilateral wheeze or reduced breath sounds in a child → suspect **foreign-body aspiration**; arrange urgent bronchoscopy.',
                'A preterm neonate with grunting, nasal flaring and retractions in the first hours of life → **neonatal respiratory distress syndrome** (surfactant deficiency).'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Junqueira — Basic Histology', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'How many lobes, fissures and segments does the right lung have?', back: '**3 lobes** (upper, middle, lower), **2 fissures** (oblique and horizontal) and **10 bronchopulmonary segments**.' },
              { type: 'Question', front: 'Why do aspirated foreign bodies most often enter the right main bronchus?', back: 'The right main bronchus is **wider, shorter and more vertical** than the left.' },
              { type: 'Term', front: 'Type II pneumocyte', back: 'Cuboidal alveolar cell that secretes **surfactant** (↓ surface tension, prevents alveolar collapse) and acts as the **progenitor** of type I and type II cells.' },
              { type: 'Question', front: 'Down to which airway level do cartilage and goblet cells extend?', back: 'Only to the **bronchi**. Bronchioles lack both cartilage and goblet cells.' },
              { type: 'Question', front: 'At the hilum, where does the pulmonary artery lie relative to the main bronchus?', back: '**RALS** — Right: **anterior**; Left: **superior**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 45-year-old man is brought to the emergency department after being found unconscious and lying on his back following heavy alcohol intake. He vomited while supine. Two days later he develops fever and a productive cough.',
                ask: 'Which lung segment is most likely involved?',
                options: ['Right middle lobe', 'Lingula of the left upper lobe', 'Superior segment of the right lower lobe', 'Anterior basal segment of the left lower lobe', 'Apical segment of the left upper lobe'],
                answer: 2,
                explanation: 'Aspiration in the **supine** position flows posteriorly into the **superior segment of the right lower lobe** (or the posterior segment of the right upper lobe). The right side is favoured because the right main bronchus is wider and more vertical. Upright aspiration instead favours the basal segments of the right lower lobe. The middle lobe and lingula are anterior structures and are not dependent when supine.'
              },
              {
                type: 'vignette',
                question: 'A boy born at 29 weeks of gestation develops tachypnoea, grunting, nasal flaring and subcostal retractions within hours of birth. Chest X-ray shows diffuse "ground-glass" opacities with air bronchograms.',
                ask: 'Deficient secretion from which cell type best explains this presentation?',
                options: ['Type I pneumocytes', 'Type II pneumocytes', 'Club (Clara) cells', 'Goblet cells', 'Alveolar macrophages'],
                answer: 1,
                explanation: 'This is **neonatal respiratory distress syndrome**, caused by **surfactant deficiency**. Surfactant (dipalmitoylphosphatidylcholine) is produced by **type II pneumocytes**, which mature late in gestation. Without it, alveolar surface tension rises and alveoli collapse at end-expiration. Type I cells handle gas exchange, club cells protect and detoxify the bronchioles, goblet cells make mucus, and macrophages clear debris.'
              },
              {
                type: 'recall',
                question: 'Gas exchange first becomes possible at which level of the airway?',
                options: ['Segmental bronchi', 'Terminal bronchioles', 'Respiratory bronchioles', 'Lobar bronchi', 'Trachea'],
                answer: 2,
                explanation: 'The **respiratory bronchioles** are the first part of the **respiratory zone** — alveoli bud from their walls, so limited gas exchange begins here. Everything up to and including the **terminal bronchioles** is the conducting zone and makes up the anatomic dead space (~150 mL).'
              },
              {
                type: 'recall',
                question: 'A patient with bronchiectasis has massive haemoptysis. Interventional radiology plans to embolise the vessel responsible.',
                ask: 'From which vessel do the left bronchial arteries usually arise?',
                options: ['Pulmonary trunk', 'Descending thoracic aorta', 'Internal thoracic artery', 'Subclavian artery', 'Left pulmonary artery'],
                answer: 1,
                explanation: 'The **bronchial arteries** are systemic vessels; the left bronchial arteries typically arise directly from the **descending thoracic aorta** (the right often from the 3rd posterior intercostal artery). Their systemic pressure explains why they are the usual source of massive haemoptysis. Pulmonary arteries carry deoxygenated, low-pressure blood for gas exchange.'
              },
              {
                type: 'recall',
                question: 'At approximately which vertebral level does the trachea bifurcate into the main bronchi?',
                options: ['C6', 'T1–T2', 'T4–T5', 'T8', 'T10'],
                answer: 2,
                explanation: 'The **carina** lies at about **T4–T5**, at the level of the **sternal angle** (angle of Louis) — a useful surface landmark that also marks the 2nd costal cartilage and the start/end of the aortic arch. (In living upright subjects it can sit slightly lower on deep inspiration.) C6 marks the start of the trachea; T8 is the IVC opening; T10 is the oesophageal hiatus.'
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
            id: 'lung-innervation',
            title: 'Lung Innervation & Control of Breathing',
            subtitle: 'Pulmonary plexus, autonomic tone, pleural sensation and chemoreceptors',
            keywords: ['vagus', 'sympathetic', 'parasympathetic', 'phrenic', 'pulmonary plexus', 'chemoreceptors', 'hering-breuer', 'j receptors', 'medulla', 'pons', 'innervation', 'autonomic'],
            summary: {
              overview: 'The lungs receive autonomic fibres through the **pulmonary plexus** at each hilum. The **vagus nerve** narrows the airways and increases secretions; **β2-adrenergic** stimulation (mostly by circulating adrenaline) opens them. Breathing itself is driven by the **brainstem**, fine-tuned by central and peripheral **chemoreceptors** and by vagal sensory feedback from the lung.',
              sections: [
                {
                  heading: 'Autonomic supply (pulmonary plexus)',
                  points: [
                    '**Parasympathetic — vagus (CN X):** acetylcholine on **M3** receptors → bronchoconstriction, ↑ mucus secretion, and mild pulmonary vasodilation.',
                    '**Sympathetic** — upper thoracic ganglia (≈ T1–T5): **β2** receptors → bronchodilation and ↓ secretions; **α1** → pulmonary vasoconstriction.',
                    'Direct sympathetic innervation of human airway smooth muscle is sparse — bronchodilation is driven mainly by **circulating adrenaline**.',
                    '**NANC system:** inhibitory fibres release **NO and VIP** (bronchodilation); sensory C-fibres release **substance P / neurokinins** (bronchoconstriction, oedema).'
                  ]
                },
                {
                  heading: 'Sensory receptors in the lung',
                  points: [
                    '**Slowly adapting stretch receptors** (airway smooth muscle) → **Hering–Breuer inflation reflex**: lung inflation inhibits inspiration via the vagus.',
                    '**Rapidly adapting irritant receptors** (epithelium) → cough, bronchoconstriction, mucus secretion in response to smoke, dust and cold air.',
                    '**J (juxtacapillary) receptors** in alveolar walls → stimulated by interstitial oedema / congestion → rapid shallow breathing and dyspnoea.'
                  ]
                },
                {
                  heading: 'Pleura & diaphragm',
                  points: [
                    '**Visceral pleura:** autonomic innervation only — **insensitive to pain**.',
                    '**Parietal pleura:** somatic and **pain-sensitive**. Costal and peripheral diaphragmatic parts → **intercostal nerves** (pain felt in the chest/abdominal wall).',
                    'Mediastinal and central diaphragmatic pleura → **phrenic nerve (C3–C5)** → pain **referred to the shoulder tip**.',
                    'The **phrenic nerve** is the sole motor supply of its hemidiaphragm — "C3, 4, 5 keeps the diaphragm alive".'
                  ]
                },
                {
                  heading: 'Central control & chemoreceptors',
                  points: [
                    '**Medulla:** dorsal respiratory group (inspiration rhythm) and ventral respiratory group (forced expiration).',
                    '**Pons:** pneumotaxic centre (upper pons) limits inspiration; apneustic centre (lower pons) prolongs it.',
                    '**Central chemoreceptors** (ventrolateral medulla) respond to **↑ PaCO₂** via ↑ [H⁺] in the CSF — the main minute-to-minute drive.',
                    '**Peripheral chemoreceptors:** **carotid bodies (CN IX)** and **aortic bodies (CN X)** respond to **↓ PaO₂ (< 60 mmHg)**, ↑ PaCO₂ and ↓ pH.'
                  ]
                }
              ],
              pearls: [
                '**Anticholinergic bronchodilators** (ipratropium, tiotropium) block M3 receptors — especially useful in COPD where vagal tone is a major reversible component.',
                '**Non-selective β-blockers** (e.g. propranolol) can provoke severe bronchospasm in asthma — avoid them.',
                'A newly **elevated hemidiaphragm** on chest X-ray may reflect phrenic nerve palsy — think of a mediastinal tumour, surgery or trauma.',
                'In chronic CO₂ retention, ventilation may rely more on the **hypoxic drive** — titrate oxygen to SpO₂ 88–92% in at-risk COPD patients.'
              ],
              redFlags: [
                'Pleuritic chest pain with **shoulder-tip pain** suggests diaphragmatic or mediastinal pleural irritation — consider pneumonia, PE, or subphrenic pathology.',
                'Hoarseness + elevated hemidiaphragm in a smoker → think **lung cancer invading the recurrent laryngeal and phrenic nerves**.'
              ],
              sources: ['Guyton & Hall — Textbook of Medical Physiology', 'West — Respiratory Physiology', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Which receptor mediates vagally induced bronchoconstriction?', back: 'The **M3 muscarinic** receptor on airway smooth muscle (also increases glandular mucus secretion).' },
              { type: 'Question', front: 'Which spinal roots form the phrenic nerve, and where is its pain referred?', back: '**C3–C5**. Irritation of the central diaphragm or mediastinal pleura is referred to the **shoulder tip** (C4 dermatome).' },
              { type: 'Term', front: 'Hering–Breuer inflation reflex', back: 'Lung inflation activates **slowly adapting stretch receptors** → vagal afferents → **inhibition of inspiration**, preventing over-inflation.' },
              { type: 'Term', front: 'J (juxtacapillary) receptors', back: 'Receptors in the alveolar walls stimulated by **pulmonary congestion / interstitial oedema** → rapid shallow breathing and the sensation of dyspnoea.' },
              { type: 'Question', front: 'Which pleura is sensitive to pain — visceral or parietal?', back: '**Parietal** pleura (somatic: intercostal and phrenic nerves). The visceral pleura has only autonomic supply and is **insensitive to pain**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 26-year-old woman with well-controlled asthma is started on a new medication for migraine prophylaxis. One week later she presents with wheeze and chest tightness.',
                ask: 'Which mechanism best explains her symptoms?',
                options: ['Stimulation of M3 receptors', 'Blockade of β2 receptors on bronchial smooth muscle', 'Activation of α1 receptors in the airways', 'Inhibition of 5-lipoxygenase', 'Increased production of surfactant'],
                answer: 1,
                explanation: '**Propranolol**, a common migraine prophylactic, is a **non-selective β-blocker**. Blocking **β2 receptors** removes adrenaline-mediated bronchodilation, unmasking vagal bronchoconstriction — dangerous in asthma. 5-lipoxygenase inhibition (zileuton) is a treatment for asthma; α1 receptors have little role in airway calibre.'
              },
              {
                type: 'recall',
                question: 'Under normal conditions, what is the primary stimulus for the central chemoreceptors?',
                options: ['Decreased arterial PO₂', 'Increased [H⁺] in the CSF caused by a rise in PaCO₂', 'Increased arterial HCO₃⁻', 'Decreased haemoglobin concentration', 'Lung inflation'],
                answer: 1,
                explanation: 'CO₂ crosses the blood–brain barrier freely and is converted to H⁺ in the poorly buffered CSF. **Central chemoreceptors** in the ventrolateral medulla sense this **↑ [H⁺]**, making PaCO₂ the dominant minute-to-minute driver of ventilation. They do **not** respond to hypoxaemia — that is the job of the peripheral (carotid/aortic) chemoreceptors. Anaemia does not lower PaO₂.'
              },
              {
                type: 'recall',
                question: 'Afferent signals from the carotid body chemoreceptors reach the brainstem through which nerve?',
                options: ['Vagus nerve (CN X)', 'Glossopharyngeal nerve (CN IX)', 'Phrenic nerve', 'Hypoglossal nerve (CN XII)', 'Accessory nerve (CN XI)'],
                answer: 1,
                explanation: 'The **carotid bodies** signal via the **glossopharyngeal nerve (CN IX)**, through the carotid sinus nerve. The **aortic bodies** signal via the **vagus (CN X)**. Both respond mainly to **PaO₂ < 60 mmHg**, and also to ↑ PaCO₂ and ↓ pH.'
              },
              {
                type: 'vignette',
                question: 'A 67-year-old man with COPD has persistent breathlessness despite a long-acting β2-agonist. His physician adds tiotropium.',
                ask: 'What is the mechanism of action of the added drug?',
                options: ['β2-adrenergic receptor agonist', 'Muscarinic (M3) receptor antagonist', 'Leukotriene receptor antagonist', 'Phosphodiesterase-4 inhibitor', 'Anti-IgE monoclonal antibody'],
                answer: 1,
                explanation: '**Tiotropium** is a long-acting **muscarinic antagonist (LAMA)**. It blocks **M3** receptors on airway smooth muscle, reducing the vagally mediated bronchoconstriction and mucus secretion that is prominent in COPD. Roflumilast is the PDE-4 inhibitor; montelukast the leukotriene antagonist; omalizumab the anti-IgE antibody.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old woman has right lower-lobe pneumonia that involves the central part of the diaphragmatic pleura. She complains of sharp pain at the tip of her right shoulder.',
                ask: 'Which nerve carries the pain sensation that is being referred?',
                options: ['Right intercostal nerves T6–T11', 'Right phrenic nerve', 'Right vagus nerve', 'Greater splanchnic nerve', 'Right long thoracic nerve'],
                answer: 1,
                explanation: 'The **central diaphragmatic and mediastinal pleura** are supplied by the **phrenic nerve (C3–C5)**. Pain is referred to the **C4 dermatome — the shoulder tip**. The **peripheral** diaphragmatic and costal pleura are supplied by **intercostal nerves**, giving local chest or abdominal wall pain. The visceral pleura and vagus carry no somatic pain.'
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
            id: 'asthma',
            title: 'Asthma',
            subtitle: 'Reversible airway obstruction driven by type 2 inflammation',
            keywords: ['wheeze', 'bronchospasm', 'ige', 'eosinophils', 'inhaler', 'ics', 'formoterol', 'salbutamol', 'albuterol', 'gina', 'airway hyperresponsiveness', 'status asthmaticus'],
            summary: {
              overview: 'Asthma is a **chronic inflammatory airway disease** with **variable, reversible airflow obstruction** and **bronchial hyperresponsiveness**. Most cases are driven by type 2 (Th2) inflammation. Patients present with episodic wheeze, cough, chest tightness and breathlessness that vary over time and in intensity.',
              sections: [
                {
                  heading: 'Pathophysiology',
                  points: [
                    'Allergen exposure → **Th2** response: **IL-4** (IgE class switching), **IL-5** (eosinophils), **IL-13** (mucus, hyperresponsiveness).',
                    '**Early phase (minutes):** IgE-coated mast cells degranulate → histamine, **leukotrienes C4/D4/E4**, prostaglandin D2 → bronchoconstriction and oedema.',
                    '**Late phase (4–8 h):** eosinophils, Th2 cells and basophils sustain inflammation and hyperresponsiveness.',
                    '**Remodelling:** smooth-muscle hypertrophy, goblet-cell hyperplasia, subepithelial fibrosis and mucus plugging.',
                    'Sputum: **Curschmann spirals** (shed epithelium in mucus) and **Charcot–Leyden crystals** (eosinophil galectin-10).'
                  ]
                },
                {
                  heading: 'Clinical features',
                  points: [
                    'Episodic **wheeze, cough, chest tightness, dyspnoea** — often worse **at night / early morning**.',
                    'Triggers: allergens, viral infections, exercise, cold air, smoke, NSAIDs, β-blockers.',
                    'Exam: polyphonic **expiratory wheeze**, prolonged expiration; in severe attacks — tachycardia, pulsus paradoxus, accessory muscle use.',
                    'Associated atopy: allergic rhinitis, eczema, family history.'
                  ]
                },
                {
                  heading: 'Diagnosis',
                  points: [
                    '**Spirometry:** obstructive pattern — **FEV1/FVC reduced** (< 0.7 or below the lower limit of normal).',
                    '**Bronchodilator reversibility:** ↑ FEV1 **≥ 12% and ≥ 200 mL** from baseline.',
                    'Peak-flow variability, **FeNO** (type 2 inflammation) and blood eosinophils support the diagnosis.',
                    'If spirometry is normal but suspicion is high → **bronchial challenge (methacholine)**; a negative test makes asthma unlikely.'
                  ]
                },
                {
                  heading: 'Management (GINA)',
                  points: [
                    '**SABA-only treatment is no longer recommended** in adults/adolescents — every patient should receive an inhaled corticosteroid (ICS).',
                    'Preferred reliever: **as-needed low-dose ICS–formoterol** (Steps 1–2); maintenance-and-reliever therapy (**MART**) at Steps 3–5.',
                    'Add-ons: LAMA, leukotriene receptor antagonist (montelukast); severe type 2 asthma → **biologics** (anti-IgE omalizumab, anti-IL-5 mepolizumab, anti-IL-4Rα dupilumab, anti-TSLP tezepelumab).',
                    '**Acute exacerbation:** O₂ to SpO₂ 93–95%, repeated **SABA ± ipratropium**, **systemic corticosteroids** early, **IV magnesium sulfate** for severe attacks; escalate to ICU if no response.',
                    'Always check **inhaler technique, adherence and triggers** before stepping up.'
                  ]
                }
              ],
              pearls: [
                '**Aspirin-exacerbated respiratory disease (Samter triad):** asthma + nasal polyps + NSAID sensitivity — COX inhibition shunts arachidonic acid towards leukotrienes.',
                'A **normal or rising PaCO₂** during an attack means the patient is tiring — a pre-terminal sign, not reassurance.',
                'Not all that wheezes is asthma: consider COPD, heart failure, vocal-cord dysfunction, foreign body and anaphylaxis.',
                'Montelukast blocks the **CysLT1 receptor**; zileuton inhibits **5-lipoxygenase**.'
              ],
              redFlags: [
                '**Life-threatening attack:** PEF < 33% of best, SpO₂ < 92%, **silent chest**, cyanosis, poor respiratory effort.',
                'Exhaustion, confusion or drowsiness, arrhythmia or hypotension.',
                '**Normal or raised PaCO₂**, or acidosis, in an acute attack → call ICU / anaesthesia early.',
                'Previous near-fatal asthma, ICU admission, or frequent SABA use (> 1 canister per month).'
              ],
              sources: ['GINA — Global Strategy for Asthma Management and Prevention (2024)', 'BTS/SIGN British Guideline on the Management of Asthma', 'Robbins & Cotran — Pathologic Basis of Disease']
            },
            flashcards: [
              { type: 'Term', front: 'Curschmann spirals & Charcot–Leyden crystals', back: '**Curschmann spirals:** whorled mucus plugs containing shed epithelium. **Charcot–Leyden crystals:** crystalloid made of **eosinophil** galectin-10 (lysophospholipase). Both are seen in asthmatic sputum.' },
              { type: 'Question', front: 'What spirometric change confirms bronchodilator reversibility in adults?', back: 'An increase in FEV1 of **≥ 12% and ≥ 200 mL** from baseline after a bronchodilator.' },
              { type: 'Clinical prompt', front: 'During a severe asthma attack, the ABG shows a PaCO₂ of 44 mmHg (5.9 kPa). What does this mean?', back: 'A **"normal" PaCO₂** in a hyperventilating asthmatic indicates **respiratory muscle fatigue** and impending respiratory failure → life-threatening; escalate to ICU.' },
              { type: 'Term', front: 'Samter triad (AERD)', back: '**Asthma + nasal polyps + aspirin/NSAID sensitivity.** COX inhibition shunts arachidonic acid down the **lipoxygenase** pathway → excess cysteinyl leukotrienes → bronchospasm.' },
              { type: 'Question', front: 'Name the three key Th2 cytokines in asthma and their main effects.', back: '**IL-4:** IgE class switching. **IL-5:** eosinophil recruitment & activation. **IL-13:** mucus production and airway hyperresponsiveness.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 24-year-old woman presents with an acute asthma attack. She is speaking in short phrases. Observations: RR 28/min, HR 118/min, SpO₂ 94% on air. Peak flow is 45% of her best. Arterial blood gas: pH 7.39, PaCO₂ 44 mmHg (5.9 kPa), PaO₂ 72 mmHg.',
                ask: 'Which finding is the most worrying sign of a life-threatening attack?',
                options: ['Respiratory rate of 28/min', 'Heart rate of 118/min', 'Peak flow 45% of best', 'PaCO₂ of 44 mmHg', 'SpO₂ of 94%'],
                answer: 3,
                explanation: 'In acute asthma, patients normally **hyperventilate**, so PaCO₂ should be **low**. A **"normal" PaCO₂ (≈ 35–45 mmHg / 4.6–6.0 kPa)** signals **respiratory muscle fatigue** — a **life-threatening** feature that needs urgent senior and ICU involvement. RR ≥ 25, HR ≥ 110 and PEF 33–50% define a **severe** (not life-threatening) attack, and SpO₂ of 94% is above the 92% life-threatening threshold.'
              },
              {
                type: 'vignette',
                question: 'A 19-year-old man reports recurrent episodes of wheeze and night-time cough, especially in spring. Spirometry: FEV1/FVC 0.64. Fifteen minutes after inhaled salbutamol (albuterol), FEV1 increases by 18% (320 mL).',
                ask: 'What is the most likely diagnosis?',
                options: ['Chronic obstructive pulmonary disease', 'Asthma', 'Idiopathic pulmonary fibrosis', 'Bronchiectasis', 'Vocal cord dysfunction'],
                answer: 1,
                explanation: 'Young age, atopic seasonal pattern, nocturnal symptoms and an **obstructive pattern** with **significant reversibility (≥ 12% and ≥ 200 mL)** are classic for **asthma**. COPD shows largely **fixed** obstruction in older smokers. Pulmonary fibrosis is **restrictive** (FEV1/FVC normal or high). Vocal cord dysfunction gives a flattened inspiratory loop with normal spirometry between episodes.'
              },
              {
                type: 'vignette',
                question: 'A 38-year-old woman with asthma and recurrent nasal polyps takes ibuprofen for a headache. Within an hour she develops severe wheeze, rhinorrhoea and facial flushing.',
                ask: 'What is the underlying mechanism of this reaction?',
                options: ['IgE-mediated mast cell degranulation against ibuprofen', 'COX inhibition shunting arachidonic acid towards leukotriene production', 'Direct β2-receptor blockade', 'Complement activation by immune complexes', 'Increased vagal tone from gastric irritation'],
                answer: 1,
                explanation: 'This is **aspirin-exacerbated respiratory disease (Samter triad)**. NSAIDs inhibit **cyclo-oxygenase**, so arachidonic acid is shunted to the **5-lipoxygenase** pathway → excess **cysteinyl leukotrienes** (C4, D4, E4) → bronchospasm. It is **pseudo-allergic**, not IgE-mediated. Leukotriene modifiers (montelukast, zileuton) can help; NSAIDs should be avoided.'
              },
              {
                type: 'vignette',
                question: 'A 31-year-old man has severe allergic asthma with raised total IgE and positive skin-prick tests despite high-dose ICS–LABA. He is started on omalizumab.',
                ask: 'How does this drug work?',
                options: ['Blocks the IL-5 receptor on eosinophils', 'Binds free IgE and prevents it attaching to FcεRI on mast cells and basophils', 'Antagonises the CysLT1 leukotriene receptor', 'Inhibits phosphodiesterase-4', 'Blocks the IL-4 receptor α-subunit'],
                answer: 1,
                explanation: '**Omalizumab** is a humanised monoclonal antibody that binds the Fc region of **free IgE**, preventing it from binding the high-affinity **FcεRI** receptor on mast cells and basophils — dampening the allergic cascade. Mepolizumab/benralizumab target IL-5 / its receptor, dupilumab blocks IL-4Rα, montelukast blocks CysLT1 and roflumilast inhibits PDE-4.'
              },
              {
                type: 'recall',
                question: 'Microscopy of sputum from a patient during an asthma exacerbation shows bipyramidal crystalloid structures.',
                ask: 'From which cell type are these crystals derived?',
                options: ['Neutrophils', 'Eosinophils', 'Mast cells', 'Type II pneumocytes', 'Alveolar macrophages'],
                answer: 1,
                explanation: 'These are **Charcot–Leyden crystals**, formed from **galectin-10** released by **eosinophils** — a marker of eosinophilic (type 2) inflammation. Curschmann spirals, by contrast, are spiral mucus casts containing shed epithelial cells.'
              }
            ]
          },
          {
            id: 'pneumonia',
            title: 'Pneumonia',
            subtitle: 'Infection of the lung parenchyma — organisms, severity and treatment',
            keywords: ['cap', 'community acquired', 'hospital acquired', 'consolidation', 'curb-65', 'streptococcus pneumoniae', 'mycoplasma', 'legionella', 'klebsiella', 'staphylococcus', 'antibiotics', 'lobar', 'atypical'],
            summary: {
              overview: 'Pneumonia is an **acute infection of the lung parenchyma** that fills alveoli with inflammatory exudate. It is classified by setting — **community-acquired (CAP)**, **hospital-acquired (HAP, ≥ 48 h after admission)** and **ventilator-associated (VAP, ≥ 48 h after intubation)** — because the setting predicts the likely organisms and the right antibiotics.',
              sections: [
                {
                  heading: 'Patterns & pathology',
                  points: [
                    '**Lobar pneumonia** (classically *S. pneumoniae*): congestion (days 1–2) → **red hepatisation** (2–4) → **grey hepatisation** (4–8) → resolution.',
                    '**Bronchopneumonia:** patchy, centred on bronchioles — *S. aureus*, *H. influenzae*, *Klebsiella*, *E. coli*.',
                    '**Interstitial ("atypical"):** diffuse interstitial infiltrates — *Mycoplasma*, *Chlamydophila*, *Legionella*, viruses.',
                    '**Aspiration pneumonia:** dependent segments, often anaerobes; risk factors — reduced consciousness, dysphagia, alcohol.'
                  ]
                },
                {
                  heading: 'Organisms & clues',
                  points: [
                    '***S. pneumoniae*** — most common cause of CAP; rust-coloured sputum, lobar consolidation.',
                    '***Mycoplasma*** — young adults in close quarters; dry cough, headache, **cold agglutinins** (IgM → haemolysis); CXR looks worse than the patient.',
                    '***Legionella*** — water systems; high fever, **diarrhoea, hyponatraemia**, confusion; **urinary antigen** test.',
                    '***Klebsiella*** — alcohol use, diabetes, aspiration; **"currant-jelly" sputum**, upper-lobe cavitation.',
                    '***S. aureus*** — **after influenza**; necrotising, cavitating pneumonia. ***Pseudomonas*** — cystic fibrosis, ventilated / hospitalised patients.',
                    '***Pneumocystis jirovecii*** — HIV with **CD4 < 200**; bilateral ground-glass, ↑ LDH, exertional desaturation.'
                  ]
                },
                {
                  heading: 'Clinical features & diagnosis',
                  points: [
                    'Fever, rigors, **productive cough**, dyspnoea, **pleuritic chest pain**; elderly patients may present only with confusion or falls.',
                    'Signs of consolidation: **dull percussion, ↑ tactile fremitus, bronchial breath sounds, egophony**, crackles.',
                    '**Chest X-ray** confirms new consolidation (± air bronchograms). Bloods: FBC, CRP, U&E, LFTs.',
                    'In moderate–severe disease: **blood and sputum cultures**, pneumococcal and Legionella **urinary antigens**, viral PCR.'
                  ]
                },
                {
                  heading: 'Severity & management',
                  points: [
                    '**CURB-65** (1 point each): **C**onfusion, **U**rea > 7 mmol/L (BUN > 19 mg/dL), **R**R ≥ 30, **B**P systolic < 90 or diastolic ≤ 60, age ≥ **65**.',
                    'Score **0–1** → usually home treatment; **2** → consider hospital; **3–5** → severe, admit and consider ICU (especially 4–5).',
                    '**Outpatient, no comorbidities (IDSA/ATS):** amoxicillin, or doxycycline, or a macrolide where pneumococcal resistance is low.',
                    '**Inpatient, non-severe:** β-lactam + macrolide, or a respiratory fluoroquinolone. **Severe:** β-lactam + macrolide (or + fluoroquinolone).',
                    'Treat for **at least 5 days** and until clinically stable; always follow **local antibiograms and guidelines**.'
                  ]
                }
              ],
              table: {
                title: 'Typical vs atypical pneumonia',
                headers: ['Feature', 'Typical (e.g. S. pneumoniae)', 'Atypical (e.g. Mycoplasma)'],
                rows: [
                  ['Onset', 'Abrupt, high fever, rigors', 'Gradual, low-grade fever'],
                  ['Cough', 'Productive, purulent / rusty', 'Dry, persistent'],
                  ['Extrapulmonary', 'Uncommon', 'Headache, myalgia, rash, haemolysis'],
                  ['Chest X-ray', 'Lobar consolidation', 'Patchy / interstitial; often worse than exam'],
                  ['First-line drug', 'β-lactam (e.g. amoxicillin)', 'Macrolide or doxycycline (no cell wall)']
                ]
              },
              pearls: [
                '*Mycoplasma* has **no cell wall**, so β-lactams are ineffective — use a macrolide or doxycycline.',
                'Pleural effusion with **pH < 7.2**, low glucose, or frank pus → **empyema / complicated effusion** → needs chest drain.',
                'Radiographic resolution lags clinical improvement by **6 weeks or more**; re-image smokers and older patients to exclude an underlying tumour.',
                'Hyponatraemia + diarrhoea + high fever in a patient with pneumonia → test for **Legionella**.'
              ],
              redFlags: [
                '**CURB-65 ≥ 3**, RR ≥ 30, SpO₂ < 92% or new oxygen requirement.',
                '**Hypotension, confusion, lactate > 2 mmol/L** → sepsis / septic shock — start the sepsis pathway.',
                'Multilobar infiltrates, rising PaCO₂ or worsening hypoxaemia → consider ICU / ventilatory support.',
                'Failure to improve after 48–72 h → reassess for empyema, abscess, resistant organism or alternative diagnosis.'
              ],
              sources: ['IDSA/ATS — Diagnosis and Treatment of Adults with Community-acquired Pneumonia (2019)', 'NICE NG138/NG250 — Pneumonia', 'Robbins & Cotran — Pathologic Basis of Disease']
            },
            flashcards: [
              { type: 'Question', front: 'List the components of the CURB-65 score.', back: '**C**onfusion · **U**rea > 7 mmol/L (BUN > 19 mg/dL) · **R**espiratory rate ≥ 30 · **B**P systolic < 90 or diastolic ≤ 60 mmHg · Age ≥ **65**. One point each.' },
              { type: 'Question', front: 'What are the four classic stages of lobar pneumonia?', back: '**Congestion** (days 1–2) → **red hepatisation** (RBCs, neutrophils, fibrin; days 2–4) → **grey hepatisation** (RBC breakdown; days 4–8) → **resolution**.' },
              { type: 'Clinical prompt', front: 'An alcoholic man with diabetes has upper-lobe pneumonia and "currant-jelly" sputum. Likely organism?', back: '***Klebsiella pneumoniae*** — a Gram-negative encapsulated rod; prone to cavitation and abscess formation.' },
              { type: 'Question', front: 'What are the classic examination findings of lobar consolidation?', back: '**Dull** percussion, **increased** tactile fremitus and vocal resonance, **bronchial** breath sounds, egophony / whispered pectoriloquy, and crackles.' },
              { type: 'Clinical prompt', front: 'Pneumonia + high fever + diarrhoea + hyponatraemia after a hotel stay. Organism and test?', back: '***Legionella pneumophila*** — diagnose with the **urinary antigen** test (serogroup 1); treat with a fluoroquinolone or azithromycin.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 72-year-old man is brought in with 3 days of fever and productive cough. He is newly confused. Observations: RR 32/min, BP 96/58 mmHg, HR 112/min. Serum urea is 9.4 mmol/L (BUN 26 mg/dL). CXR shows right lower-lobe consolidation.',
                ask: 'What is his CURB-65 score?',
                options: ['2', '3', '4', '5', '1'],
                answer: 3,
                explanation: 'He scores **5/5**: **C**onfusion (1), **U**rea > 7 mmol/L (1), **R**R ≥ 30 (1), **B**P diastolic ≤ 60 mmHg (1 — systolic need not be < 90), age ≥ **65** (1). A score of 4–5 indicates **severe pneumonia** with high mortality — admit, start IV antibiotics promptly and involve critical care.'
              },
              {
                type: 'vignette',
                question: 'A 20-year-old university student has a 10-day history of headache, sore throat, low-grade fever and a persistent dry cough. He looks well. CXR shows bilateral patchy interstitial infiltrates. A cold agglutinin test is positive.',
                ask: 'Why would amoxicillin be ineffective for this infection?',
                options: ['The organism produces β-lactamase', 'The organism lacks a cell wall', 'The organism is an obligate intracellular virus', 'The organism has an altered penicillin-binding protein', 'Amoxicillin does not penetrate lung tissue'],
                answer: 1,
                explanation: 'This is ***Mycoplasma pneumoniae*** ("walking pneumonia") — young adult, gradual onset, dry cough, CXR worse than the clinical picture, **cold agglutinins** (IgM). *Mycoplasma* has **no peptidoglycan cell wall** (its membrane contains sterols), so β-lactams, which target cell-wall synthesis, are ineffective. Treat with a **macrolide** (azithromycin) or **doxycycline**.'
              },
              {
                type: 'vignette',
                question: 'A 61-year-old smoker returns from a cruise with high fever, confusion, watery diarrhoea and a cough. Sodium is 127 mmol/L and ALT is mildly raised. CXR shows patchy left lower-lobe consolidation. Gram stain of sputum shows many neutrophils but few organisms.',
                ask: 'Which test is most useful to confirm the likely diagnosis rapidly?',
                options: ['Cold agglutinin titre', 'Urinary antigen test', 'Ziehl–Neelsen stain of sputum', 'Silver stain of bronchoalveolar lavage', 'Throat swab culture on blood agar'],
                answer: 1,
                explanation: 'High fever, **GI symptoms, hyponatraemia, deranged LFTs** and exposure to water systems (cruise ships, hotels, air-conditioning) suggest ***Legionella pneumophila***. It stains poorly on Gram stain; the **urinary antigen test** (serogroup 1) gives a rapid diagnosis. Culture requires **buffered charcoal yeast extract** agar. Treat with a **fluoroquinolone or azithromycin**.'
              },
              {
                type: 'vignette',
                question: 'A 34-year-old woman is recovering from influenza when she suddenly deteriorates with high fever, haemoptysis and hypoxia. CT shows multiple cavitating lesions. Sputum Gram stain shows Gram-positive cocci in clusters.',
                ask: 'Which organism is most likely?',
                options: ['Streptococcus pneumoniae', 'Staphylococcus aureus', 'Haemophilus influenzae', 'Klebsiella pneumoniae', 'Mycoplasma pneumoniae'],
                answer: 1,
                explanation: '**Post-influenza** necrotising, **cavitating** pneumonia with **Gram-positive cocci in clusters** is classic for ***Staphylococcus aureus*** (including PVL-producing MRSA strains). *S. pneumoniae* forms lancet-shaped diplococci (pairs); *H. influenzae* and *Klebsiella* are Gram-negative; *Mycoplasma* does not Gram stain.'
              },
              {
                type: 'vignette',
                question: 'A 50-year-old man has right lower-lobe pneumonia confirmed on chest X-ray.',
                ask: 'Which combination of findings is expected on examination over the affected area?',
                options: ['Hyper-resonant percussion, decreased fremitus, absent breath sounds', 'Stony-dull percussion, decreased fremitus, decreased breath sounds', 'Dull percussion, increased tactile fremitus, bronchial breath sounds', 'Resonant percussion, normal fremitus, vesicular breath sounds', 'Dull percussion, decreased fremitus, tracheal deviation towards the lesion'],
                answer: 2,
                explanation: 'In **consolidation**, solid tissue transmits sound better than air: **dull percussion, increased tactile fremitus, bronchial breath sounds** (plus egophony and crackles). Hyper-resonance with absent sounds = **pneumothorax**; stony dullness with ↓ fremitus = **pleural effusion**; dullness with ↓ fremitus and the trachea pulled **towards** the lesion = **lobar collapse**.'
              }
            ]
          },
          {
            id: 'copd',
            title: 'Chronic Obstructive Pulmonary Disease (COPD)',
            subtitle: 'Persistent airflow limitation from emphysema and chronic bronchitis',
            keywords: ['copd', 'emphysema', 'chronic bronchitis', 'gold', 'smoking', 'alpha-1 antitrypsin', 'ltot', 'niv', 'lama', 'laba', 'exacerbation', 'cor pulmonale'],
            summary: {
              overview: 'COPD is a common, preventable lung condition with **persistent, usually progressive airflow obstruction** caused by airway disease (chronic bronchitis, bronchiolitis) and/or alveolar destruction (**emphysema**). Tobacco smoke is the main cause worldwide, followed by biomass fuel and occupational exposures. Diagnosis needs **spirometry**.',
              sections: [
                {
                  heading: 'Pathophysiology',
                  points: [
                    '**Protease–antiprotease imbalance:** neutrophil elastase and macrophage proteases destroy alveolar walls; oxidants inactivate α1-antitrypsin.',
                    '**Centriacinar emphysema:** smoking, worst in the **upper lobes**. **Panacinar emphysema:** **α1-antitrypsin deficiency**, worst in the **lower lobes**.',
                    '**Chronic bronchitis:** productive cough for **≥ 3 months in each of 2 consecutive years**; mucous-gland hyperplasia (**Reid index > 0.4**).',
                    'Loss of elastic recoil → small-airway collapse on expiration → **air trapping and hyperinflation**.'
                  ]
                },
                {
                  heading: 'Clinical features',
                  points: [
                    'Progressive exertional dyspnoea, chronic cough ± sputum, wheeze, recurrent chest infections.',
                    'Signs: **barrel chest**, pursed-lip breathing, accessory-muscle use, hyper-resonance, quiet breath sounds with prolonged expiration.',
                    'Late: **cor pulmonale** (raised JVP, peripheral oedema), hypercapnia, weight loss.',
                    '**Clubbing is not caused by COPD** — look for lung cancer, bronchiectasis or ILD.'
                  ]
                },
                {
                  heading: 'Diagnosis & assessment (GOLD)',
                  points: [
                    '**Post-bronchodilator FEV1/FVC < 0.70** confirms persistent airflow obstruction.',
                    'Severity by FEV1 % predicted: **GOLD 1** ≥ 80% · **GOLD 2** 50–79% · **GOLD 3** 30–49% · **GOLD 4** < 30%.',
                    'Symptoms (mMRC / CAT) + exacerbation history → groups **A, B, E** (E = ≥ 2 moderate exacerbations or ≥ 1 hospitalisation per year).',
                    'DLCO ↓ in emphysema; CXR: hyperinflation, flat diaphragms. Check **α1-antitrypsin** in young or non-smoking patients.'
                  ]
                },
                {
                  heading: 'Management',
                  points: [
                    '**Smoking cessation** is the most effective way to slow FEV1 decline. Also vaccines (influenza, pneumococcal, COVID-19, RSV) and **pulmonary rehabilitation**.',
                    'Inhalers: group A — a bronchodilator; groups B and E — **LABA + LAMA**; add **ICS** if exacerbations and blood eosinophils **≥ 300/µL**.',
                    '**Long-term oxygen (≥ 15 h/day)** improves survival if PaO₂ ≤ 55 mmHg (7.3 kPa) or SpO₂ ≤ 88%, or PaO₂ 55–60 mmHg with cor pulmonale, polycythaemia or pulmonary hypertension.',
                    '**Exacerbation:** SABA ± SAMA, **prednisolone 40 mg for 5 days**, antibiotics if sputum is purulent, target SpO₂ **88–92%**.',
                    '**NIV (BiPAP)** for acute hypercapnic respiratory failure: pH < 7.35 with PaCO₂ > 45 mmHg despite medical therapy.'
                  ]
                }
              ],
              pearls: [
                'Too much oxygen in hypercapnic COPD raises PaCO₂ mainly by **worsening V/Q mismatch** (loss of hypoxic vasoconstriction) and the **Haldane effect** — not only by "loss of hypoxic drive".',
                'Only **smoking cessation** and **LTOT** (in hypoxaemic patients) are proven to improve survival.',
                'Emphysema at a young age, lower-lobe predominance or unexplained liver disease → test for **α1-antitrypsin deficiency**.'
              ],
              redFlags: [
                'Drowsiness, confusion or a flapping tremor during an exacerbation → **CO₂ narcosis**; check an ABG and consider NIV.',
                'pH < 7.25 or failure of NIV → consider **intubation / ICU**.',
                'Sudden worsening dyspnoea with pleuritic pain → exclude **pneumothorax** (bullae) and **PE**.'
              ],
              sources: ['GOLD — Global Strategy for the Diagnosis, Management and Prevention of COPD (2024–2025)', 'NICE NG115 — COPD in over 16s', 'Robbins & Cotran — Pathologic Basis of Disease']
            },
            flashcards: [
              { type: 'Term', front: 'Chronic bronchitis (clinical definition)', back: 'A productive cough on most days for **≥ 3 months in each of 2 consecutive years**, with other causes excluded.' },
              { type: 'Question', front: 'Emphysema pattern: smoking vs α1-antitrypsin deficiency?', back: 'Smoking → **centriacinar**, **upper lobes**. α1-antitrypsin deficiency → **panacinar**, **lower lobes** (± liver disease).' },
              { type: 'Question', front: 'When is long-term oxygen therapy indicated in COPD?', back: 'Stable patient with **PaO₂ ≤ 55 mmHg (7.3 kPa) or SpO₂ ≤ 88%**, or **PaO₂ 55–60 mmHg** with cor pulmonale, polycythaemia or pulmonary hypertension. Use ≥ 15 h/day.' },
              { type: 'Question', front: 'Which spirometric result confirms COPD?', back: 'A **post-bronchodilator FEV1/FVC < 0.70**. FEV1 % predicted then grades severity (GOLD 1–4).' },
              { type: 'Clinical prompt', front: 'COPD exacerbation: pH 7.29, PaCO₂ 64 mmHg after nebulisers and steroids. Next step?', back: '**Non-invasive ventilation (BiPAP)** for acute hypercapnic respiratory failure. Target SpO₂ 88–92%.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 69-year-old man with COPD stopped smoking 6 years ago. He is clinically stable on LABA + LAMA. On two readings 3 weeks apart, his resting PaO₂ on room air is 52 mmHg (6.9 kPa).',
                ask: 'Which intervention is most likely to improve his survival?',
                options: ['Adding an inhaled corticosteroid', 'Long-term oxygen therapy for at least 15 hours a day', 'Oral theophylline', 'Daily prophylactic amoxicillin', 'Short-burst oxygen during exertion only'],
                answer: 1,
                explanation: 'In stable COPD with **chronic hypoxaemia (PaO₂ ≤ 55 mmHg)**, **long-term oxygen therapy ≥ 15 h/day** reduces mortality. Apart from smoking cessation, which he has already done, it is the only intervention proven to do so. ICS, theophylline and antibiotics may reduce symptoms or exacerbations but do not improve survival. Short-burst oxygen has no survival benefit.'
              },
              {
                type: 'vignette',
                question: 'A 38-year-old woman who has never smoked has progressive dyspnoea. CT shows emphysema mainly in the lower lobes. Her ALT is mildly raised.',
                ask: 'What is the most likely underlying cause?',
                options: ['Centriacinar emphysema due to passive smoking', 'α1-antitrypsin deficiency', 'Cystic fibrosis', 'Bronchiolitis obliterans', 'Asthma with airway remodelling'],
                answer: 1,
                explanation: 'Early-onset **panacinar emphysema with lower-lobe predominance** in a non-smoker, together with liver involvement, is classic for **α1-antitrypsin deficiency**. Misfolded protein (e.g. PiZZ) builds up in hepatocytes, and the lack of circulating antiprotease lets elastase destroy the alveoli. Smoking-related emphysema is centriacinar and affects the upper lobes.'
              },
              {
                type: 'vignette',
                question: 'A 72-year-old woman with a COPD exacerbation has received nebulised salbutamol and ipratropium, oral prednisolone and controlled oxygen for 1 hour. Repeat ABG: pH 7.28, PaCO₂ 66 mmHg, PaO₂ 58 mmHg. She is alert and can protect her airway.',
                ask: 'What is the most appropriate next step?',
                options: ['Increase oxygen to 15 L/min via a non-rebreather mask', 'Start non-invasive ventilation (BiPAP)', 'Give IV sodium bicarbonate', 'Start IV aminophylline as first-line', 'Immediate endotracheal intubation'],
                answer: 1,
                explanation: '**Acute hypercapnic respiratory failure** (pH < 7.35, PaCO₂ > 45 mmHg) that persists despite optimal medical therapy is the key indication for **NIV**. NIV lowers intubation rates and mortality. High-flow oxygen would worsen hypercapnia, and bicarbonate does not treat the cause. Intubation is kept for patients who fail NIV or cannot protect their airway.'
              },
              {
                type: 'recall',
                question: 'A patient\'s post-bronchodilator spirometry shows FEV1/FVC 0.58 and FEV1 45% of predicted.',
                ask: 'What is the GOLD spirometric grade?',
                options: ['GOLD 1 (mild)', 'GOLD 2 (moderate)', 'GOLD 3 (severe)', 'GOLD 4 (very severe)', 'Not COPD — the ratio is normal'],
                answer: 2,
                explanation: 'FEV1/FVC < 0.70 confirms obstruction. The grade then depends on FEV1 % predicted: GOLD 1 ≥ 80%, GOLD 2 50–79%, **GOLD 3 30–49%**, GOLD 4 < 30%. With FEV1 at 45%, this is **GOLD 3 (severe)**.'
              },
              {
                type: 'vignette',
                question: 'A patient with severe COPD is given 15 L/min oxygen in the ambulance. On arrival he is drowsy and his PaCO₂ has risen from 55 to 80 mmHg.',
                ask: 'Which mechanism contributes most to the rise in PaCO₂?',
                options: ['Direct toxicity of oxygen to the respiratory centre', 'Release of hypoxic pulmonary vasoconstriction, worsening V/Q mismatch', 'Increased CO₂ production from oxygen metabolism', 'Oxygen-induced bronchoconstriction', 'Reduced cardiac output'],
                answer: 1,
                explanation: 'High FiO₂ reverses **hypoxic pulmonary vasoconstriction**, so blood flows to poorly ventilated units. This **worsens V/Q mismatch** and increases dead space. Together with the **Haldane effect** (oxygenated Hb releases CO₂), it is the main cause of the rise in PaCO₂. Loss of hypoxic drive plays a smaller role. This is why oxygen is titrated to SpO₂ **88–92%** in at-risk patients.'
              }
            ]
          },
          {
            id: 'pulmonary-embolism',
            title: 'Pulmonary Embolism',
            subtitle: 'Venous thromboembolism to the pulmonary arteries — risk scores, imaging and treatment',
            keywords: ['pe', 'dvt', 'thromboembolism', 'vte', 'wells', 'd-dimer', 'ctpa', 'anticoagulation', 'thrombolysis', 'virchow', 's1q3t3', 'perc'],
            summary: {
              overview: 'Pulmonary embolism (PE) happens when a thrombus, usually from a **deep vein of the leg or pelvis**, lodges in the pulmonary arteries. Presentations range from silent to sudden death. The diagnostic pathway is driven by **pre-test probability**, and treatment by **haemodynamic stability**.',
              sections: [
                {
                  heading: 'Risk factors & pathophysiology',
                  points: [
                    '**Virchow triad:** venous **stasis** (immobility, surgery, long travel), **endothelial injury** (trauma, surgery) and **hypercoagulability** (cancer, pregnancy, oestrogen, thrombophilia).',
                    'Obstruction → ↑ dead space and **V/Q mismatch** → hypoxaemia; vasoconstriction ↑ pulmonary vascular resistance → **right-ventricular strain**.',
                    'Large PE → RV dilatation, reduced LV filling → **hypotension and obstructive shock**.'
                  ]
                },
                {
                  heading: 'Clinical features',
                  points: [
                    'Sudden **dyspnoea**, **pleuritic chest pain**, haemoptysis, syncope; signs of DVT (unilateral calf swelling).',
                    'Signs: **tachycardia**, tachypnoea, hypoxaemia, low-grade fever; ↑ JVP and hypotension in massive PE.',
                    'ECG: **sinus tachycardia** is commonest; **S1Q3T3**, new RBBB or right-axis deviation suggest RV strain but are uncommon.',
                    'ABG: hypoxaemia, **hypocapnia (respiratory alkalosis)**, ↑ A–a gradient. CXR often **normal** (Westermark sign, Hampton hump are rare).'
                  ]
                },
                {
                  heading: 'Diagnostic pathway',
                  points: [
                    '**Two-level Wells score:** clinical DVT signs 3 · PE most likely diagnosis 3 · HR > 100 1.5 · immobilisation/surgery in last 4 weeks 1.5 · previous VTE 1.5 · haemoptysis 1 · active cancer 1.',
                    '**Wells ≤ 4 (PE unlikely)** → **D-dimer** (age-adjusted after 50: age × 10 µg/L). Negative → PE excluded; positive → CTPA.',
                    '**Wells > 4 (PE likely)** → **CTPA** directly; give anticoagulation while waiting if there is no contraindication.',
                    'Very low suspicion → the **PERC rule** can avoid testing. Contrast allergy / renal failure → **V/Q scan**. Unstable patient → bedside **echocardiography** (RV dilatation).'
                  ]
                },
                {
                  heading: 'Management',
                  points: [
                    'Stable PE: anticoagulate — **DOAC** (apixaban, rivaroxaban) for most patients; **LMWH** in pregnancy; DOAC or LMWH in cancer-associated VTE.',
                    'Duration: **3 months** if provoked by a transient major risk factor; consider **extended** therapy if unprovoked or the risk persists.',
                    '**High-risk (massive) PE** — SBP < 90 mmHg for ≥ 15 min or shock → **systemic thrombolysis** (e.g. alteplase) unless contraindicated; surgical or catheter embolectomy if not possible.',
                    '**IVC filter** only if anticoagulation is absolutely contraindicated.'
                  ]
                }
              ],
              pearls: [
                'Warfarin is **teratogenic** and DOACs are not recommended in pregnancy → use **LMWH**.',
                'A negative D-dimer is only useful when pre-test probability is **low**. Never use D-dimer to rule out PE in a high-probability patient.',
                'The most common ECG finding in PE is simple **sinus tachycardia**, not S1Q3T3.'
              ],
              redFlags: [
                '**Hypotension, syncope or cardiac arrest** with suspected PE → high-risk PE: resuscitate, perform bedside echo and consider immediate thrombolysis.',
                'Raised troponin / BNP with RV dysfunction on imaging in a normotensive patient → **intermediate-high risk**; monitor closely for decompensation.',
                'Pleuritic pain with hypoxia after surgery, long-haul travel or postpartum — do not dismiss it as a musculoskeletal pain.'
              ],
              sources: ['ESC Guidelines for Acute Pulmonary Embolism (2019)', 'NICE NG158 — Venous thromboembolic diseases', 'ACCP/CHEST — Antithrombotic Therapy for VTE Disease']
            },
            flashcards: [
              { type: 'Term', front: 'Virchow triad', back: '**Stasis** of blood flow + **endothelial injury** + **hypercoagulability** — the three factors that promote venous thrombosis.' },
              { type: 'Question', front: 'Two-level Wells score for PE: which score means "PE likely", and what is the next test?', back: '**Wells > 4** → PE likely → go straight to **CTPA**. Wells ≤ 4 → D-dimer first.' },
              { type: 'Question', front: 'What is the most common ECG finding in PE?', back: '**Sinus tachycardia.** S1Q3T3, new RBBB and right-axis deviation reflect RV strain but are uncommon.' },
              { type: 'Clinical prompt', front: 'Confirmed PE with BP 78/50 mmHg and a dilated RV on echo. Treatment?', back: '**High-risk (massive) PE** → **systemic thrombolysis** (e.g. alteplase) unless contraindicated; embolectomy is the alternative.' },
              { type: 'Question', front: 'Which anticoagulant is used for PE in pregnancy?', back: '**Low-molecular-weight heparin.** Warfarin is teratogenic and DOACs are not recommended in pregnancy.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 67-year-old woman is 5 days after a total hip replacement. She develops sudden breathlessness and pleuritic chest pain. HR 112/min, RR 26/min, SpO₂ 89% on air, BP 128/76 mmHg. Her left calf is swollen and tender. No other diagnosis seems more likely.',
                ask: 'What is the most appropriate next step in diagnosis?',
                options: ['D-dimer and CTPA only if positive', 'CT pulmonary angiography', 'Chest X-ray and await results before deciding', 'Echocardiography to look for RV strain', 'Exercise stress test'],
                answer: 1,
                explanation: 'Her Wells score is high: DVT signs 3 + PE most likely 3 + HR > 100 1.5 + recent surgery 1.5 = **9**, so **PE is likely**. Go directly to **CTPA**, and start anticoagulation while waiting if there is no contraindication. D-dimer is only useful to *exclude* PE when the probability is low, and it is almost always raised after surgery anyway.'
              },
              {
                type: 'vignette',
                question: 'A 31-year-old woman who is 24 weeks pregnant is diagnosed with a pulmonary embolism. She is haemodynamically stable.',
                ask: 'Which treatment is most appropriate?',
                options: ['Warfarin', 'Apixaban', 'Low-molecular-weight heparin', 'Systemic thrombolysis', 'Aspirin'],
                answer: 2,
                explanation: '**LMWH** (e.g. enoxaparin) does not cross the placenta and is the treatment of choice for VTE in pregnancy. Continue it for the rest of pregnancy and at least 6 weeks postpartum, for a minimum total of 3 months. **Warfarin is teratogenic** (embryopathy). DOACs cross the placenta and are not recommended. Thrombolysis is only for high-risk, unstable PE.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old man collapses with sudden dyspnoea. BP 76/48 mmHg despite 1 L of fluid, HR 128/min, SpO₂ 84%. Bedside echo shows a dilated, hypokinetic right ventricle. CTPA confirms a saddle embolus. He has no bleeding risk factors.',
                ask: 'What is the most appropriate treatment?',
                options: ['Subcutaneous LMWH alone', 'Oral rivaroxaban', 'Systemic thrombolysis with alteplase', 'IVC filter placement', 'Diuretics to reduce RV preload'],
                answer: 2,
                explanation: 'This is **high-risk (massive) PE**: sustained hypotension with RV failure. Without contraindications, **systemic thrombolysis** is indicated to rapidly reduce clot burden and RV afterload. Anticoagulation alone is too slow for shock. An IVC filter does not treat the existing clot. Diuretics are harmful because the failing RV depends on preload.'
              },
              {
                type: 'recall',
                question: 'In an acute, haemodynamically stable pulmonary embolism, which arterial blood gas pattern is most typical?',
                options: ['↓ PaO₂, ↑ PaCO₂, respiratory acidosis', '↓ PaO₂, ↓ PaCO₂, respiratory alkalosis with ↑ A–a gradient', 'Normal PaO₂, ↑ PaCO₂, metabolic alkalosis', '↑ PaO₂, ↓ PaCO₂, normal A–a gradient', 'Normal ABG with metabolic acidosis'],
                answer: 1,
                explanation: 'PE causes **V/Q mismatch → hypoxaemia** with an **increased A–a gradient**. Hypoxia and stimulation of lung receptors cause hyperventilation → **low PaCO₂ and respiratory alkalosis**. Hypercapnia or lactic acidosis appear only with massive PE, shock or exhaustion.'
              },
              {
                type: 'vignette',
                question: 'A 29-year-old woman has had pleuritic chest pain for 1 day after a long training session at the gym. HR 96/min, SpO₂ 98%. She takes the combined oral contraceptive pill and has no other risk factors. Wells score is 1.5. Another diagnosis is more likely.',
                ask: 'What is the most appropriate next step?',
                options: ['Immediate CTPA', 'D-dimer testing', 'Start therapeutic anticoagulation for 3 months', 'V/Q scan', 'Discharge without testing using the PERC rule'],
                answer: 1,
                explanation: '**Wells ≤ 4 → PE unlikely**, so the next step is a **D-dimer**. If it is negative, PE is excluded; if it is positive, proceed to CTPA. The **PERC rule cannot be applied** because she takes oestrogen (and PERC is only for very low gestalt probability). CTPA first would expose her to unnecessary radiation and contrast.'
              }
            ]
          },
          {
            id: 'lung-cancer',
            title: 'Lung Cancer',
            subtitle: 'NSCLC vs SCLC, paraneoplastic syndromes, screening and targeted therapy',
            keywords: ['bronchogenic carcinoma', 'nsclc', 'sclc', 'small cell', 'adenocarcinoma', 'squamous cell', 'pancoast', 'horner', 'siadh', 'paraneoplastic', 'egfr', 'alk', 'screening', 'ldct', 'svc obstruction'],
            summary: {
              overview: 'Lung cancer is the **leading cause of cancer death** worldwide. About **85%** are **non-small-cell lung cancers (NSCLC)** and ~15% are **small-cell lung cancers (SCLC)**. Most cases are caused by smoking, but adenocarcinoma also occurs in never-smokers. Many patients present late, which is why screening and molecular profiling matter.',
              sections: [
                {
                  heading: 'Histological types',
                  points: [
                    '**Adenocarcinoma:** the most common type overall and in **non-smokers/women**; **peripheral**; often carries driver mutations (**EGFR, ALK, ROS1, KRAS G12C**).',
                    '**Squamous cell carcinoma:** **central**, strongly linked to smoking, may **cavitate**; secretes **PTHrP → hypercalcaemia**.',
                    '**Small-cell carcinoma:** **central**, neuroendocrine, almost only in smokers; grows fast and spreads early; **paraneoplastic** syndromes are common.',
                    '**Large-cell carcinoma:** peripheral, poorly differentiated. **Carcinoid:** a low-grade neuroendocrine tumour, often in young non-smokers.'
                  ]
                },
                {
                  heading: 'Presentation & local spread',
                  points: [
                    'Cough, **haemoptysis**, dyspnoea, weight loss, chest pain, recurrent pneumonia in the same area.',
                    '**Pancoast (superior sulcus) tumour:** shoulder/arm pain (C8–T1) + **Horner syndrome** (ptosis, miosis, anhidrosis).',
                    '**SVC obstruction:** facial swelling, distended neck/chest veins, worse on lying flat.',
                    'Hoarseness (**recurrent laryngeal nerve**), raised hemidiaphragm (**phrenic nerve**), pleural effusion; metastases to brain, bone, liver and adrenals.'
                  ]
                },
                {
                  heading: 'Paraneoplastic syndromes',
                  points: [
                    'SCLC: **SIADH** (hyponatraemia), **ectopic ACTH** (Cushing, hypokalaemia), **Lambert–Eaton** syndrome (anti-VGCC antibodies; proximal weakness that improves with use).',
                    'Squamous: **PTHrP-mediated hypercalcaemia** (low PTH).',
                    'Adenocarcinoma: **hypertrophic pulmonary osteoarthropathy** (clubbing + periostitis), migratory thrombophlebitis.'
                  ]
                },
                {
                  heading: 'Screening, diagnosis & treatment',
                  points: [
                    '**Screening (USPSTF 2021):** annual **low-dose CT** for adults aged **50–80** with **≥ 20 pack-years** who smoke or quit within 15 years.',
                    'Work-up: contrast CT chest/abdomen, **PET-CT** staging, tissue (bronchoscopy/**EBUS**, CT-guided biopsy), and **molecular and PD-L1 testing** in NSCLC.',
                    'Early NSCLC → **surgical resection** (lobectomy) ± adjuvant therapy; unresectable stage III → chemoradiotherapy + immunotherapy.',
                    'Metastatic NSCLC → **targeted therapy** for a driver mutation (e.g. osimertinib for EGFR) or immunotherapy ± chemotherapy. **SCLC** → chemotherapy + immunotherapy ± radiotherapy.'
                  ]
                }
              ],
              pearls: [
                'Asbestos raises the risk of **bronchogenic carcinoma** more than mesothelioma, and smoking multiplies that risk.',
                'A "coin lesion" in a young non-smoker with wheeze or recurrent pneumonia in one area → think **bronchial carcinoid**.',
                'Most common cause of a solitary lung mass overall: **metastasis** in a patient with known cancer; in smokers, consider primary lung cancer first.'
              ],
              redFlags: [
                '**Haemoptysis** in anyone over 40 who smokes → urgent chest imaging.',
                'Facial swelling and dilated chest veins → **SVC obstruction**; give steroids, image urgently and consider stenting.',
                'Back pain with leg weakness or sphincter change → **metastatic spinal cord compression** — urgent MRI and dexamethasone.',
                'Confusion, polyuria and constipation → check calcium (**hypercalcaemia of malignancy**).'
              ],
              sources: ['NCCN Guidelines — Non-Small Cell Lung Cancer', 'USPSTF — Lung Cancer Screening Recommendation (2021)', 'Robbins & Cotran — Pathologic Basis of Disease']
            },
            flashcards: [
              { type: 'Question', front: 'Which paraneoplastic syndromes are typical of small-cell lung cancer?', back: '**SIADH** (hyponatraemia), **ectopic ACTH** (Cushing syndrome) and **Lambert–Eaton myasthenic syndrome** (anti-VGCC).' },
              { type: 'Clinical prompt', front: 'Smoker with shoulder/arm pain, ptosis and miosis on the same side. Diagnosis?', back: 'A **Pancoast (superior sulcus) tumour** invading the brachial plexus (C8–T1) and the cervical sympathetic chain → **Horner syndrome**.' },
              { type: 'Question', front: 'Which lung cancer causes hypercalcaemia, and how?', back: '**Squamous cell carcinoma**, by secreting **PTH-related peptide (PTHrP)**. Serum PTH is suppressed.' },
              { type: 'Question', front: 'Who should have lung cancer screening (USPSTF 2021)?', back: 'Adults aged **50–80** with **≥ 20 pack-years** who smoke now or quit **within the past 15 years** → **annual low-dose CT**.' },
              { type: 'Question', front: 'Most common lung cancer in non-smokers, and its typical location?', back: '**Adenocarcinoma**, usually **peripheral**. Test it for driver mutations (EGFR, ALK, ROS1…).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 64-year-old man with a 50 pack-year smoking history has confusion and fatigue. He is clinically euvolaemic. Na⁺ 118 mmol/L, serum osmolality low, urine osmolality inappropriately high. CT shows a large central hilar mass with bulky mediastinal nodes.',
                ask: 'What is the most likely histological type?',
                options: ['Adenocarcinoma', 'Squamous cell carcinoma', 'Small-cell carcinoma', 'Large-cell carcinoma', 'Bronchial carcinoid'],
                answer: 2,
                explanation: 'A **central** mass with early nodal spread in a heavy smoker, plus **SIADH** (euvolaemic hyponatraemia with inappropriately concentrated urine), is classic for **small-cell carcinoma**. Its neuroendocrine cells secrete ADH. Squamous cell carcinoma is also central but causes **hypercalcaemia** (PTHrP). Adenocarcinoma is usually peripheral.'
              },
              {
                type: 'vignette',
                question: 'A 66-year-old smoker has polyuria, constipation and confusion. Serum calcium is 3.4 mmol/L (13.6 mg/dL) and PTH is suppressed. CT shows a central cavitating lung mass.',
                ask: 'What is the most likely mechanism of the hypercalcaemia?',
                options: ['Primary hyperparathyroidism', 'PTH-related peptide secreted by squamous cell carcinoma', 'Ectopic ACTH production', 'Calcitriol production by granulomas', 'Vitamin D intoxication'],
                answer: 1,
                explanation: 'A **central, cavitating** tumour in a smoker with hypercalcaemia and **low PTH** points to **squamous cell carcinoma secreting PTHrP**, which mimics PTH at bone and kidney. Primary hyperparathyroidism would have high or inappropriately normal PTH. Granulomas (sarcoidosis, TB, lymphoma) cause calcitriol-mediated hypercalcaemia.'
              },
              {
                type: 'vignette',
                question: 'A 59-year-old smoker has 3 months of severe right shoulder pain radiating down the inner arm, with weakness of the small hand muscles. Examination shows right ptosis and miosis with reduced sweating on the right side of the face.',
                ask: 'Where is the lesion most likely located?',
                options: ['Right hilum compressing the phrenic nerve', 'Right lung apex (superior sulcus)', 'Right middle lobe', 'Left mediastinum near the aortic arch', 'Cervical spinal cord at C5'],
                answer: 1,
                explanation: 'This is a **Pancoast tumour** at the **lung apex (superior sulcus)**. It invades the lower brachial plexus (**C8–T1** → ulnar-side pain and weakness of the intrinsic hand muscles) and the **cervical sympathetic chain/stellate ganglion** → ipsilateral **Horner syndrome**. A left mediastinal lesion near the aortic arch would affect the left recurrent laryngeal nerve (hoarseness).'
              },
              {
                type: 'recall',
                question: 'A 58-year-old woman smoked 30 pack-years and quit 8 years ago. She has no symptoms.',
                ask: 'According to USPSTF (2021), what screening is recommended?',
                options: ['No screening because she has quit', 'Annual chest X-ray', 'Annual low-dose CT of the chest', 'Sputum cytology every 6 months', 'PET-CT every 3 years'],
                answer: 2,
                explanation: 'USPSTF recommends **annual low-dose CT** for adults aged **50–80** with **≥ 20 pack-years** who currently smoke or **quit within the past 15 years**. She meets all three criteria. Chest X-ray and sputum cytology screening do not reduce mortality.'
              },
              {
                type: 'vignette',
                question: 'A 52-year-old woman who has never smoked has a peripheral lung mass with bone metastases. Biopsy shows adenocarcinoma. Molecular testing finds an EGFR exon 19 deletion.',
                ask: 'What is the preferred first-line treatment?',
                options: ['Platinum-based chemotherapy alone', 'Osimertinib (EGFR tyrosine kinase inhibitor)', 'Lobectomy with mediastinal lymph-node dissection', 'Whole-body radiotherapy', 'Best supportive care only'],
                answer: 1,
                explanation: 'Metastatic NSCLC with a sensitising **EGFR mutation** (exon 19 deletion or L858R) is treated first-line with an **EGFR TKI**, preferably **osimertinib**. It improves survival compared with chemotherapy. Surgery is not curative in stage IV disease. This is why **molecular testing** is mandatory in non-squamous NSCLC.'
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
            id: 'respiratory-examination',
            title: 'Respiratory Examination, CXR & PFTs',
            subtitle: 'Auscultation findings, chest X-ray interpretation and pulmonary function tests',
            keywords: ['auscultation', 'breath sounds', 'crackles', 'wheeze', 'stridor', 'percussion', 'chest x-ray', 'cxr', 'spirometry', 'pft', 'dlco', 'fremitus', 'silhouette sign'],
            summary: {
              overview: 'A systematic respiratory examination — **inspection, palpation, percussion, auscultation** — localises disease and often narrows the diagnosis before any test. The **chest X-ray** and **pulmonary function tests** then confirm the pattern: obstructive vs restrictive, airway vs parenchyma vs pleura.',
              sections: [
                {
                  heading: 'Inspection, palpation & percussion',
                  points: [
                    'Look for clubbing, cyanosis, accessory-muscle use, chest shape (hyperinflation), scars.',
                    '**Trachea:** pulled **towards** collapse / fibrosis; pushed **away** by tension pneumothorax or a large effusion.',
                    '**Tactile fremitus:** ↑ in consolidation; ↓ when air or fluid separates lung from chest wall.',
                    '**Percussion:** dull (consolidation, collapse), **stony dull** (effusion), **hyper-resonant** (pneumothorax, emphysema).'
                  ]
                },
                {
                  heading: 'Auscultation',
                  points: [
                    '**Vesicular:** normal, inspiration longer than expiration. **Bronchial:** harsh, with a gap between phases — consolidation.',
                    '**Fine end-inspiratory crackles** ("Velcro") → pulmonary fibrosis, pulmonary oedema. **Coarse crackles** → bronchiectasis, secretions (may clear on coughing).',
                    '**Polyphonic expiratory wheeze** → asthma / COPD. **Fixed monophonic wheeze** → a single obstructed bronchus (tumour, foreign body).',
                    '**Stridor** (inspiratory) → extrathoracic upper-airway obstruction — an emergency. **Pleural rub** → pleuritis.'
                  ]
                },
                {
                  heading: 'Chest X-ray essentials',
                  points: [
                    'Check name, date, projection (**PA** preferred), rotation, inspiration (≈ 6 anterior / 10 posterior ribs) and penetration.',
                    'Systematic **ABCDE:** **A**irway, **B**reathing (lungs & pleura), **C**ardiac (CTR < 0.5 on PA), **D**iaphragm, **E**verything else.',
                    '**Silhouette sign:** loss of the **right heart border** → right middle lobe; **left heart border** → lingula; a **hemidiaphragm** → lower lobe.',
                    '**Air bronchograms** = air-filled bronchi surrounded by opacified alveoli → alveolar process (consolidation).'
                  ]
                },
                {
                  heading: 'Pulmonary function tests',
                  points: [
                    '**Obstructive:** FEV1/FVC **< 0.7**, ↑ RV and TLC (air trapping); scooped expiratory flow–volume loop. e.g. asthma, COPD, bronchiectasis.',
                    '**Restrictive:** FEV1/FVC **normal or ↑**, **↓ TLC**. Intrinsic (ILD) vs extrinsic (obesity, neuromuscular, chest-wall disease).',
                    '**DLCO ↓:** emphysema, ILD, pulmonary vascular disease (PE, pulmonary hypertension), anaemia.',
                    '**DLCO ↑:** alveolar haemorrhage, polycythaemia, asthma (sometimes), left-to-right shunt. Normal DLCO in restriction suggests an **extrinsic** cause.'
                  ]
                }
              ],
              table: {
                title: 'Classic examination findings',
                headers: ['Condition', 'Trachea', 'Percussion', 'Breath sounds', 'Tactile fremitus'],
                rows: [
                  ['Consolidation', 'Central', 'Dull', 'Bronchial ± crackles', '↑ Increased'],
                  ['Pleural effusion (large)', 'Away', 'Stony dull', '↓ / absent', '↓ Decreased'],
                  ['Pneumothorax', 'Away if tension', 'Hyper-resonant', '↓ / absent', '↓ Decreased'],
                  ['Lobar collapse', 'Towards', 'Dull', '↓ Decreased', '↓ Decreased'],
                  ['Emphysema / COPD', 'Central', 'Hyper-resonant', '↓ with prolonged expiration ± wheeze', '↓ Decreased']
                ]
              },
              pearls: [
                'An AP film **magnifies the heart** — do not diagnose cardiomegaly on a supine AP film.',
                'A normal DLCO with restrictive spirometry points away from lung parenchyma — think **obesity, neuromuscular disease or kyphoscoliosis**.',
                'Clubbing is **not** a feature of uncomplicated COPD — look for lung cancer, bronchiectasis or ILD.',
                'Compare both sides at the same level for every manoeuvre — asymmetry is the finding.'
              ],
              redFlags: [
                '**Tension pneumothorax:** respiratory distress, hypotension, tracheal deviation **away**, absent breath sounds → **immediate needle decompression** — do not wait for a CXR.',
                '**Stridor** = upper-airway obstruction → call anaesthesia / ENT; avoid distressing the patient (especially children).',
                'A **silent chest** in acute asthma means almost no air movement — life-threatening.'
              ],
              sources: ['Macleod\'s Clinical Examination', 'ATS/ERS — Interpretive Strategies for Lung Function Tests', 'Felson — Principles of Chest Roentgenology']
            },
            flashcards: [
              { type: 'Clinical prompt', front: 'Trachea deviated away, stony-dull percussion and absent breath sounds at the right base. Diagnosis?', back: 'A **large right pleural effusion**. Fremitus and vocal resonance are also **decreased**.' },
              { type: 'Question', front: 'Which CXR border is lost with right middle lobe consolidation?', back: 'The **right heart border** (silhouette sign). Lingula → left heart border; lower lobes → hemidiaphragm.' },
              { type: 'Question', front: 'How do obstructive and restrictive patterns differ on spirometry?', back: '**Obstructive:** FEV1/FVC < 0.7, TLC normal or ↑. **Restrictive:** FEV1/FVC normal or ↑, **TLC ↓** (needs lung volumes to confirm).' },
              { type: 'Term', front: 'Fine end-inspiratory "Velcro" crackles', back: 'Typical of **pulmonary fibrosis** (interstitial lung disease); also heard in pulmonary oedema. They do **not** clear with coughing.' },
              { type: 'Question', front: 'Name conditions that reduce DLCO.', back: '**Emphysema, interstitial lung disease, pulmonary embolism / pulmonary hypertension, anaemia.** (DLCO is ↑ in alveolar haemorrhage and polycythaemia.)' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 66-year-old man with heart failure becomes breathless. Over the left lower chest there is stony-dull percussion, reduced tactile fremitus and absent breath sounds. The trachea is shifted to the right.',
                ask: 'What is the most likely diagnosis?',
                options: ['Left lower-lobe consolidation', 'Left pleural effusion', 'Left lower-lobe collapse', 'Left pneumothorax', 'Left-sided emphysematous bulla'],
                answer: 1,
                explanation: '**Stony dullness + reduced fremitus + absent breath sounds**, with the trachea pushed **away** from the affected side, is a **large pleural effusion**. Consolidation would give ↑ fremitus and bronchial breathing; collapse pulls the trachea **towards** the lesion; pneumothorax and bullae are **hyper-resonant**.'
              },
              {
                type: 'vignette',
                question: 'A 63-year-old former shipyard worker has progressive exertional dyspnoea and fine bibasal inspiratory crackles. PFTs: FEV1 62% predicted, FVC 60% predicted, FEV1/FVC 0.86, TLC 64% predicted, DLCO 45% predicted.',
                ask: 'Which pattern best fits these results?',
                options: ['Obstructive defect with air trapping', 'Restrictive defect from interstitial lung disease', 'Extrinsic restriction from obesity', 'Normal lung function', 'Mixed obstructive–restrictive defect from asthma'],
                answer: 1,
                explanation: 'A **normal-high FEV1/FVC with reduced TLC** = **restrictive** physiology. The **low DLCO** shows the problem is in the alveolar–capillary membrane → **intrinsic** restriction such as **interstitial lung disease** (here asbestosis). Extrinsic causes (obesity, neuromuscular disease) restrict volumes but usually keep DLCO near normal.'
              },
              {
                type: 'recall',
                question: 'Which condition characteristically INCREASES the diffusing capacity for carbon monoxide (DLCO)?',
                options: ['Emphysema', 'Idiopathic pulmonary fibrosis', 'Pulmonary embolism', 'Iron-deficiency anaemia', 'Diffuse alveolar haemorrhage'],
                answer: 4,
                explanation: 'In **alveolar haemorrhage**, extravasated red cells within the alveoli bind CO, **raising DLCO**. Polycythaemia and left-to-right shunts also raise it. Emphysema (loss of surface area), fibrosis (thickened membrane), PE (loss of capillary bed) and anaemia (less haemoglobin) all **reduce** DLCO.'
              },
              {
                type: 'recall',
                question: 'A PA chest X-ray shows an opacity in the right lower zone with loss of the right heart border, while the right hemidiaphragm remains clearly visible.',
                ask: 'Which lobe is most likely involved?',
                options: ['Right upper lobe', 'Right middle lobe', 'Right lower lobe', 'Lingula', 'Left lower lobe'],
                answer: 1,
                explanation: 'The **silhouette sign**: an opacity that touches a structure of similar density erases its border. The **right middle lobe** lies against the **right heart border**. Right lower-lobe disease obscures the **right hemidiaphragm** instead; the lingula obscures the **left** heart border.'
              },
              {
                type: 'vignette',
                question: 'A 64-year-old man with a 50 pack-year smoking history has a persistent cough. On auscultation there is a fixed, monophonic wheeze over the right upper zone that does not change with coughing.',
                ask: 'What does this finding most strongly suggest?',
                options: ['Generalised bronchospasm from asthma', 'Localised obstruction of a single bronchus, e.g. by a tumour', 'Pulmonary oedema', 'Pleural inflammation', 'Extrathoracic upper-airway obstruction'],
                answer: 1,
                explanation: 'A **fixed, monophonic** (single-pitch) wheeze localised to one area indicates **partial obstruction of a single bronchus** — in a heavy smoker, think **bronchial carcinoma** (or a foreign body) and arrange imaging / bronchoscopy. Asthma/COPD produce **polyphonic**, widespread wheeze; pleural inflammation causes a **rub**; extrathoracic obstruction causes **inspiratory stridor**.'
              }
            ]
          }
        ]
      }
    ]
  };

  window.MedHub.addSystem(respiratory);
})();
