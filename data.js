/* =========================================================================
   MedAtlas — data.js
   All medical content lives here. The app reads `window.MEDICAL_DATA`.

   HOW TO ADD CONTENT
   ------------------
   Each system has 4 categories (ids: anatomy, physiology, pathology, clinical).
   Each category holds an array of topics. A topic becomes "ready" (clickable,
   with the 3 learning modes) as soon as it has a `summary`, `flashcards`
   or `mcqs`. A topic with only `id` + `title` shows as "Coming soon".

   Topic template:
   {
     id: 'unique-kebab-id',               // unique inside its system
     title: 'Topic title',
     subtitle: 'One-line description',
     keywords: ['extra', 'search', 'terms'],
     summary: {
       overview: 'One paragraph overview.',
       sections: [ { heading: 'Heading', points: ['Bullet', 'Use **bold** for key terms'] } ],
       table: { title: 'Optional table', headers: ['Col 1', 'Col 2'], rows: [['a', 'b']] },
       mnemonic: { title: 'Optional mnemonic', text: '...' },
       pearls: ['Clinical pearl'],
       redFlags: ['Red flag'],
       sources: ['Guideline / textbook']
     },
     flashcards: [ { type: 'Question' | 'Clinical prompt' | 'Term', front: '...', back: '...' } ],
     mcqs: [ {
       type: 'vignette' | 'recall',
       question: 'Stem / vignette',
       ask: 'Optional final question line',
       options: ['A', 'B', 'C', 'D', 'E'],
       answer: 2,                          // index of the correct option (0-based)
       explanation: 'Why the answer is correct (and why others are wrong).'
     } ]
   }

   Text supports **bold** only. Everything else is escaped.
   ========================================================================= */

(function () {
  'use strict';

  /* ---------- Category definitions (shared by every system) ---------- */
  const categories = [
    { id: 'anatomy',    name: 'Anatomy & Histology',                 short: 'Anatomy',     icon: 'layers',      description: 'Gross structure, microscopic anatomy, blood supply and relations.' },
    { id: 'physiology', name: 'Innervation & Physiology',            short: 'Physiology',  icon: 'activity',    description: 'Nerve supply, autonomic control and the mechanics of normal function.' },
    { id: 'pathology',  name: 'Pathology & Diseases',                short: 'Pathology',   icon: 'microscope',  description: 'Mechanisms, presentation, diagnosis and management of key diseases.' },
    { id: 'clinical',   name: 'Clinical Examination & Diagnostics',  short: 'Clinical',    icon: 'stethoscope', description: 'Bedside examination, imaging and the investigations that guide decisions.' }
  ];

  /* Helper: build a placeholder system from lists of topic titles */
  function slug(text) {
    return text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function placeholderSystem(meta, lists) {
    return Object.assign({}, meta, {
      categories: categories.map(c => ({
        id: c.id,
        topics: (lists[c.id] || []).map(title => ({ id: slug(title), title: title }))
      }))
    });
  }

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
          },
          { id: 'pleura-and-mediastinum', title: 'Pleura & Mediastinum' },
          { id: 'thoracic-wall-and-diaphragm', title: 'Thoracic Wall & Diaphragm' }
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
          },
          { id: 'mechanics-of-breathing', title: 'Mechanics of Breathing & Compliance' },
          { id: 'gas-exchange-and-transport', title: 'Gas Exchange & O₂/CO₂ Transport' },
          { id: 'ventilation-perfusion', title: 'Ventilation–Perfusion (V/Q) Matching' }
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
          { id: 'copd', title: 'Chronic Obstructive Pulmonary Disease (COPD)', keywords: ['emphysema', 'chronic bronchitis'] },
          { id: 'pulmonary-embolism', title: 'Pulmonary Embolism', keywords: ['pe', 'dvt', 'thromboembolism', 'wells'] },
          { id: 'lung-cancer', title: 'Lung Cancer', keywords: ['bronchogenic carcinoma', 'nsclc', 'sclc', 'adenocarcinoma', 'pancoast'] },
          { id: 'tuberculosis', title: 'Tuberculosis', keywords: ['tb', 'mycobacterium'] },
          { id: 'pneumothorax', title: 'Pneumothorax', keywords: ['tension pneumothorax'] },
          { id: 'interstitial-lung-disease', title: 'Interstitial Lung Disease', keywords: ['ipf', 'pulmonary fibrosis', 'sarcoidosis'] }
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
          },
          { id: 'arterial-blood-gas', title: 'Arterial Blood Gas Interpretation', keywords: ['abg', 'acid-base'] },
          { id: 'chest-ct-and-bronchoscopy', title: 'Chest CT & Bronchoscopy' }
        ]
      }
    ]
  };

  /* =====================================================================
     OTHER SYSTEMS — placeholder structures (titles only = "Coming soon")
     ===================================================================== */
  const others = [
    placeholderSystem({
      id: 'cardiovascular', name: 'Cardiovascular System', organ: 'Heart & Vessels', icon: 'heart',
      description: 'Cardiac anatomy, the conduction system, haemodynamics, ischaemic and valvular heart disease.',
      tags: ['heart', 'cardiac', 'cardiology', 'vessels', 'blood pressure', 'coronary']
    }, {
      anatomy: ['Heart Chambers & Valves', 'Coronary Circulation', 'Cardiac Conduction System'],
      physiology: ['Cardiac Cycle & Pressure–Volume Loops', 'Cardiac Output & Frank–Starling', 'Autonomic Control of the Heart'],
      pathology: ['Acute Coronary Syndrome & MI', 'Heart Failure', 'Atrial Fibrillation', 'Infective Endocarditis', 'Valvular Heart Disease', 'Hypertension'],
      clinical: ['Heart Sounds & Murmurs', 'ECG Interpretation', 'Echocardiography & Cardiac Biomarkers']
    }),
    placeholderSystem({
      id: 'nervous', name: 'Nervous System', organ: 'Brain & Spinal Cord', icon: 'brain',
      description: 'Neuroanatomy, cranial nerves, spinal tracts, stroke, seizures and the neurological exam.',
      tags: ['brain', 'neuro', 'neurology', 'spinal cord', 'nerves', 'cns']
    }, {
      anatomy: ['Brain Lobes & Functional Areas', 'Cranial Nerves', 'Spinal Cord Tracts', 'Circle of Willis'],
      physiology: ['Neurotransmitters', 'Reflexes & Motor Control', 'Cerebrospinal Fluid Dynamics'],
      pathology: ['Stroke', 'Epilepsy & Seizures', 'Meningitis', 'Multiple Sclerosis', 'Parkinson Disease'],
      clinical: ['Neurological Examination', 'Lumbar Puncture & CSF Analysis', 'Neuroimaging: CT vs MRI']
    }),
    placeholderSystem({
      id: 'gastrointestinal', name: 'Gastrointestinal System', organ: 'Stomach & Intestines', icon: 'stomach',
      description: 'The GI tract from oesophagus to rectum — digestion, absorption and common GI disease.',
      tags: ['gi', 'gut', 'stomach', 'intestine', 'bowel', 'colon', 'gastroenterology', 'digestive']
    }, {
      anatomy: ['GI Tract Wall Layers', 'Peritoneum & Mesenteries', 'Arterial Supply of the Gut'],
      physiology: ['GI Hormones', 'Digestion & Absorption'],
      pathology: ['GERD', 'Peptic Ulcer Disease', 'Inflammatory Bowel Disease', 'Acute Appendicitis', 'Colorectal Cancer'],
      clinical: ['Abdominal Examination', 'Endoscopy & GI Imaging']
    }),
    placeholderSystem({
      id: 'hepatobiliary', name: 'Hepatobiliary System', organ: 'Liver, Gallbladder & Pancreas', icon: 'liver',
      description: 'Liver segments, portal circulation, bilirubin metabolism, hepatitis and pancreatitis.',
      tags: ['liver', 'hepatic', 'gallbladder', 'biliary', 'pancreas', 'hepatology']
    }, {
      anatomy: ['Liver Segments & Portal Circulation', 'Biliary Tree'],
      physiology: ['Bilirubin Metabolism', 'Liver Synthetic Function'],
      pathology: ['Viral Hepatitis', 'Cirrhosis & Portal Hypertension', 'Gallstones & Cholecystitis', 'Acute Pancreatitis'],
      clinical: ['Liver Function Tests', 'Signs of Chronic Liver Disease']
    }),
    placeholderSystem({
      id: 'renal', name: 'Renal System', organ: 'Kidneys & Urinary Tract', icon: 'kidney',
      description: 'The nephron, filtration, fluid and electrolyte balance, AKI, CKD and glomerular disease.',
      tags: ['kidney', 'kidneys', 'nephrology', 'urinary', 'nephron', 'electrolytes']
    }, {
      anatomy: ['Nephron Structure', 'Renal Blood Supply'],
      physiology: ['GFR & Autoregulation', 'Renin–Angiotensin–Aldosterone System', 'Acid–Base Balance'],
      pathology: ['Acute Kidney Injury', 'Chronic Kidney Disease', 'Nephrotic vs Nephritic Syndrome', 'Urinary Tract Infection & Pyelonephritis', 'Nephrolithiasis'],
      clinical: ['Urinalysis', 'Electrolyte Disorders']
    }),
    placeholderSystem({
      id: 'musculoskeletal', name: 'Musculoskeletal System', organ: 'Bones, Joints & Muscles', icon: 'bone',
      description: 'Upper and lower limb anatomy, muscle physiology, arthritis, fractures and bone health.',
      tags: ['bones', 'bone', 'joints', 'muscles', 'orthopedics', 'rheumatology', 'msk']
    }, {
      anatomy: ['Brachial Plexus', 'Rotator Cuff', 'Knee Ligaments'],
      physiology: ['Skeletal Muscle Contraction', 'Bone Remodelling'],
      pathology: ['Osteoarthritis', 'Rheumatoid Arthritis', 'Gout', 'Osteoporosis', 'Common Fractures'],
      clinical: ['Joint Examination', 'Musculoskeletal Imaging']
    }),
    placeholderSystem({
      id: 'endocrine', name: 'Endocrine System', organ: 'Glands & Hormones', icon: 'thyroid',
      description: 'Pituitary, thyroid, adrenal and pancreatic hormones — and what happens when they fail.',
      tags: ['endocrine', 'hormones', 'thyroid', 'pituitary', 'adrenal', 'diabetes', 'endocrinology']
    }, {
      anatomy: ['Pituitary Gland', 'Thyroid & Parathyroid Glands', 'Adrenal Glands'],
      physiology: ['Hypothalamic–Pituitary Axes', 'Insulin & Glucagon', 'Calcium Homeostasis'],
      pathology: ['Diabetes Mellitus', 'Hypothyroidism & Hyperthyroidism', 'Cushing Syndrome', 'Adrenal Insufficiency', 'Diabetic Ketoacidosis'],
      clinical: ['Thyroid Function Tests', 'Dynamic Endocrine Testing']
    }),
    placeholderSystem({
      id: 'hematology', name: 'Hematology & Immune System', organ: 'Blood, Marrow & Lymphoid Organs', icon: 'drop',
      description: 'Haematopoiesis, coagulation, anaemias, haematological malignancy and thrombosis.',
      tags: ['blood', 'hematology', 'haematology', 'immune', 'immunology', 'anemia', 'coagulation', 'spleen']
    }, {
      anatomy: ['Bone Marrow & Lymphoid Organs', 'Spleen'],
      physiology: ['Haematopoiesis', 'Coagulation Cascade'],
      pathology: ['Anaemias', 'Leukaemias', 'Lymphomas', 'Bleeding Disorders', 'Venous Thromboembolism'],
      clinical: ['Full Blood Count & Peripheral Smear', 'Coagulation Studies']
    })
  ];

  window.MEDICAL_DATA = {
    categories: categories,
    systems: [respiratory].concat(others)
  };
})();
