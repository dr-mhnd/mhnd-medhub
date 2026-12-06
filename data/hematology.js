/* MhnD MedHub — Hematology & Immune System */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'hematology',
    name: 'Hematology & Immune System',
    organ: 'Blood, Marrow & Lymphoid Organs',
    icon: 'drop',
    description: 'Marrow, lymph nodes and spleen; haematopoiesis and coagulation; anaemias, leukaemias, lymphomas, bleeding disorders and blood tests.',
    tags: ['blood', 'haematology', 'hematology', 'anaemia', 'anemia', 'leukaemia', 'lymphoma', 'coagulation', 'spleen', 'immune'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'marrow-lymph-spleen',
            title: 'Bone Marrow, Lymph Nodes & Spleen',
            subtitle: 'Where blood and immune cells are made, trained and filtered',
            keywords: ['bone marrow', 'lymph node', 'spleen', 'thymus', 'red pulp', 'white pulp', 'splenectomy', 'howell-jolly', 'encapsulated bacteria', 'lymphatic drainage', 'virchow node', 'splenomegaly', 'cortex', 'paracortex', 'germinal centre'],
            summary: {
              overview: 'Blood cells are made in the **bone marrow**. Lymphocytes mature in the **marrow (B cells)** and **thymus (T cells)**, then meet antigens in **lymph nodes and the spleen**. Knowing the architecture explains lymph node drainage patterns, splenomegaly and the infection risk after splenectomy.',
              sections: [
                {
                  heading: 'Bone marrow & thymus',
                  points: [
                    'Adults: haematopoietic (red) marrow is confined to the **axial skeleton** — pelvis, sternum, vertebrae, ribs, skull, proximal femur/humerus. **Posterior iliac crest** is the usual biopsy site.',
                    'In the fetus, haematopoiesis moves from **yolk sac → liver/spleen → bone marrow**; extramedullary haematopoiesis can return in marrow failure (myelofibrosis, thalassaemia).',
                    '**Thymus:** T cells undergo **positive selection** (cortex — recognise MHC) and **negative selection** (medulla — delete self-reactive cells, AIRE). Involutes after puberty.'
                  ]
                },
                {
                  heading: 'Lymph nodes',
                  points: [
                    'Architecture: **cortex** — B-cell follicles (germinal centres); **paracortex** — **T cells** (expands in viral infection); **medulla** — plasma cells, macrophages.',
                    'Drainage: **Virchow node** (left supraclavicular) ← thoracic duct → **gastric/abdominal cancer** (Troisier sign).',
                    'Testes → **para-aortic** nodes; scrotum → **superficial inguinal** nodes. **Sister Mary Joseph** node (umbilicus) → intra-abdominal malignancy.',
                    'Worrying nodes: **> 2 cm, hard, fixed, matted**, supraclavicular, persistent > 6 weeks, or with B symptoms.'
                  ]
                },
                {
                  heading: 'Spleen',
                  points: [
                    'Left upper quadrant, beneath ribs **9–11**; enlarges toward the **right iliac fossa**; has a **notch**, you cannot get above it, dull to percussion.',
                    '**Red pulp:** filters old/abnormal RBCs (macrophages), stores platelets. **White pulp:** lymphoid tissue — **IgM** production, opsonisation of **encapsulated bacteria**.',
                    'Splenomegaly: **massive** → CML, myelofibrosis, visceral leishmaniasis, malaria. Moderate → portal hypertension, lymphoma, haemolysis, infections (EBV).',
                    'Post-splenectomy blood film: **Howell–Jolly bodies**, target cells, thrombocytosis.'
                  ]
                }
              ],
              pearls: [
                'Asplenic patients need vaccines against **pneumococcus, meningococcus and Haemophilus influenzae b**, plus annual flu vaccine and often lifelong prophylactic penicillin.',
                'A left supraclavicular node in a patient with weight loss → look for **gastric cancer**.',
                'The spleen is the most commonly injured organ in blunt abdominal trauma (left lower rib fractures).'
              ],
              redFlags: [
                'Fever in an asplenic patient → **overwhelming post-splenectomy infection** — immediate IV antibiotics.',
                'Left upper quadrant pain + shock after trauma (Kehr sign — left shoulder tip pain) → **splenic rupture**.',
                'Generalised lymphadenopathy + B symptoms (fever, night sweats, weight loss > 10%) → urgent assessment for lymphoma.'
              ],
              sources: ['Hoffbrand\'s Essential Haematology (8th ed.)', 'Moore — Clinically Oriented Anatomy', 'UK Green Book — Immunisation of individuals with asplenia']
            },
            flashcards: [
              { type: 'Question', front: 'Which lymph node zone contains T cells?', back: 'The **paracortex** (B-cell follicles are in the cortex; plasma cells in the medulla).' },
              { type: 'Term', front: 'Virchow node (Troisier sign)', back: 'Enlarged **left supraclavicular** node, receiving thoracic duct drainage → suggests **gastric/abdominal malignancy**.' },
              { type: 'Question', front: 'Post-splenectomy blood film?', back: '**Howell–Jolly bodies** (nuclear remnants), target cells, Pappenheimer bodies, thrombocytosis.' },
              { type: 'Question', front: 'Which organisms threaten asplenic patients?', back: '**Encapsulated bacteria**: *Streptococcus pneumoniae*, *Neisseria meningitidis*, *Haemophilus influenzae* type b (also malaria, Capnocytophaga).' },
              { type: 'Question', front: 'Causes of massive splenomegaly?', back: '**CML**, **myelofibrosis**, visceral leishmaniasis (kala-azar), chronic malaria, (Gaucher disease).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 66-year-old man has early satiety, 8 kg weight loss and a hard, non-tender lymph node above the left clavicle.',
                ask: 'Which malignancy is most likely?',
                options: ['Laryngeal carcinoma', 'Gastric carcinoma', 'Hodgkin lymphoma', 'Melanoma of the scalp', 'Thyroid carcinoma'],
                answer: 1,
                explanation: 'A hard **left supraclavicular (Virchow) node** reflects spread via the **thoracic duct**, which drains most of the abdomen into the left venous angle. With early satiety and weight loss, **gastric carcinoma** is the most likely source. Arrange urgent upper GI endoscopy.'
              },
              {
                type: 'vignette',
                question: 'A 24-year-old man had a splenectomy after a car accident. Two years later, he presents with a fever and becomes hypotensive within hours.',
                ask: 'Which organism is most likely?',
                options: ['Pseudomonas aeruginosa', 'Streptococcus pneumoniae', 'Staphylococcus epidermidis', 'Candida albicans', 'Mycobacterium tuberculosis'],
                answer: 1,
                explanation: 'The spleen clears **encapsulated bacteria** (IgM opsonisation and macrophage filtering). **Overwhelming post-splenectomy infection** is most often due to **Streptococcus pneumoniae**, followed by meningococcus and Hib. Mortality is high; give **immediate IV antibiotics**. Prevent it with vaccination, antibiotic prophylaxis and an emergency standby course.'
              },
              {
                type: 'recall',
                question: 'In infectious mononucleosis, lymph nodes enlarge mainly because of proliferation in which zone?',
                options: ['Cortical follicles (B cells) only', 'Paracortex (T cells)', 'Medullary cords (plasma cells)', 'Subcapsular sinus', 'Capsule'],
                answer: 1,
                explanation: 'In EBV infection, **cytotoxic T cells** proliferate massively to kill infected B cells — these are the "**atypical lymphocytes**" on the blood film. They expand the **paracortex**, the T-cell zone of the lymph node. Follicular hyperplasia (B cells) is typical of bacterial or autoimmune stimulation.'
              },
              {
                type: 'vignette',
                question: 'A 55-year-old man has a hugely enlarged spleen extending into the right iliac fossa, WCC 180 × 10⁹/L with neutrophils and myelocytes, and basophilia.',
                ask: 'Which genetic abnormality is expected?',
                options: ['JAK2 V617F', 'BCR-ABL1 fusion (Philadelphia chromosome)', 't(14;18)', 'PML-RARA', 'Trisomy 12'],
                answer: 1,
                explanation: '**Massive splenomegaly** with a very high WCC across the full spectrum of myeloid maturation and **basophilia** is **chronic myeloid leukaemia**. It is driven by the **BCR-ABL1** tyrosine kinase from **t(9;22)**, the Philadelphia chromosome. Treat with **tyrosine kinase inhibitors** (imatinib).'
              },
              {
                type: 'recall',
                question: 'During development, which is the main site of haematopoiesis in the second trimester of fetal life?',
                options: ['Bone marrow', 'Liver', 'Thymus', 'Lymph nodes', 'Kidneys'],
                answer: 1,
                explanation: 'Fetal haematopoiesis moves from the **yolk sac** (weeks 3–8) to the **liver** (main site from ~6 weeks to the 2nd trimester, with the spleen) and then to the **bone marrow** (from ~the 5th month, dominant at birth). In adults with marrow failure, the liver and spleen can resume haematopoiesis (extramedullary).'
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
            id: 'haematopoiesis-coagulation',
            title: 'Haematopoiesis, Haemostasis & Coagulation',
            subtitle: 'Cell lineages, iron handling, the clotting cascade and how anticoagulants work',
            keywords: ['haematopoiesis', 'erythropoietin', 'iron metabolism', 'hepcidin', 'ferritin', 'platelet', 'von willebrand factor', 'coagulation cascade', 'extrinsic', 'intrinsic', 'pt', 'aptt', 'warfarin', 'heparin', 'doac', 'vitamin k', 'fibrinolysis', 'd-dimer'],
            summary: {
              overview: 'A **haematopoietic stem cell** gives rise to all blood cells under the control of growth factors. Stopping bleeding takes **primary haemostasis** (platelet plug) and **secondary haemostasis** (fibrin clot from the coagulation cascade), followed by **fibrinolysis**. Each step explains specific lab tests and drugs.',
              sections: [
                {
                  heading: 'Haematopoiesis & iron',
                  points: [
                    'Stem cell → **myeloid** progenitor (RBCs, platelets, granulocytes, monocytes) and **lymphoid** progenitor (B, T, NK cells).',
                    '**Erythropoietin** from **renal peritubular cells** responds to hypoxia; **thrombopoietin** from the liver; **G-CSF** for neutrophils.',
                    'RBC lifespan **~120 days**; reticulocytes (normally ~1–2%) reflect marrow response.',
                    'Iron absorbed in the **duodenum** (Fe²⁺ via DMT1), exported by **ferroportin**, carried by **transferrin**, stored as **ferritin**. **Hepcidin** (liver) blocks ferroportin → ↑ in inflammation → **anaemia of chronic disease**.'
                  ]
                },
                {
                  heading: 'Primary haemostasis',
                  points: [
                    'Vessel injury → vasoconstriction → **von Willebrand factor** links exposed collagen to platelet **GPIb** → adhesion.',
                    'Activation releases **ADP and thromboxane A₂** → **GPIIb/IIIa** binds fibrinogen → aggregation.',
                    'Drugs: **aspirin** (irreversibly blocks COX-1 → ↓ TXA₂), **clopidogrel/ticagrelor** (P2Y12 ADP receptor), abciximab/tirofiban (GPIIb/IIIa).'
                  ]
                },
                {
                  heading: 'Coagulation cascade',
                  points: [
                    '**Extrinsic:** tissue factor + **VII** → measured by **PT/INR**. **Intrinsic:** XII, XI, **IX, VIII** → measured by **APTT**. **Common:** X, V, II (thrombin), I (fibrinogen).',
                    '**Vitamin K-dependent factors:** **II, VII, IX, X** + proteins C and S → **warfarin** blocks vitamin K epoxide reductase (VKORC1). Factor VII has the shortest half-life → INR rises first.',
                    '**Heparin** potentiates **antithrombin** (unfractionated: IIa + Xa, monitor APTT; LMWH mainly Xa). **DOACs:** rivaroxaban/apixaban/edoxaban (**Xa inhibitors**), dabigatran (**direct thrombin inhibitor**).',
                    '**Fibrinolysis:** plasminogen → **plasmin** (via tPA) → breaks fibrin → **D-dimer**. **Tranexamic acid** inhibits plasminogen activation.'
                  ]
                }
              ],
              pearls: [
                'Reversal: **warfarin** → vitamin K + **prothrombin complex concentrate**; **heparin** → **protamine**; **dabigatran** → **idarucizumab**; **Xa inhibitors** → **andexanet alfa** (or PCC).',
                'Warfarin initially lowers protein C (short half-life) → transient **procoagulant** state → warfarin-induced skin necrosis; bridge with heparin when needed.',
                'D-dimer is **sensitive but not specific** — useful only to rule out VTE when clinical probability is low.'
              ],
              redFlags: [
                'Major bleeding on anticoagulants → stop the drug, give the **specific reversal agent**, transfuse as needed.',
                'Platelet fall of > 50% 5–10 days after starting heparin → **HIT** — stop all heparin, start a non-heparin anticoagulant.'
              ],
              sources: ['Hoffbrand\'s Essential Haematology (8th ed.)', 'British Society for Haematology guidelines on anticoagulation reversal', 'Guyton & Hall — Textbook of Medical Physiology']
            },
            flashcards: [
              { type: 'Question', front: 'Vitamin K-dependent clotting factors?', back: '**II, VII, IX, X** (+ proteins **C and S**) — "1972".' },
              { type: 'Question', front: 'PT vs APTT — which pathway each measures?', back: '**PT/INR:** extrinsic (VII) + common pathway. **APTT:** intrinsic (XII, XI, IX, VIII) + common pathway.' },
              { type: 'Term', front: 'Hepcidin', back: 'Liver hormone that **blocks ferroportin** → ↓ iron absorption and release. Rises in **inflammation** → anaemia of chronic disease.' },
              { type: 'Question', front: 'Reversal agents for warfarin, heparin and dabigatran?', back: '**Warfarin:** IV vitamin K + PCC. **Heparin:** protamine. **Dabigatran:** idarucizumab.' },
              { type: 'Question', front: 'How does aspirin inhibit platelets?', back: 'Irreversibly **acetylates COX-1** → ↓ **thromboxane A₂** for the platelet\'s lifespan (~7–10 days).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 72-year-old man on warfarin for AF has a fall and develops a large intracranial haemorrhage. INR 4.2.',
                ask: 'What is the most appropriate immediate treatment?',
                options: ['Stop warfarin and wait for the INR to fall', 'IV vitamin K plus prothrombin complex concentrate', 'Protamine sulfate', 'Platelet transfusion', 'Oral vitamin K only'],
                answer: 1,
                explanation: 'Life-threatening bleeding on warfarin needs **rapid, complete reversal**: **prothrombin complex concentrate** (factors II, VII, IX, X) acts within minutes, and **IV vitamin K (5–10 mg)** sustains the effect as PCC wears off. FFP is a second-line alternative. Protamine reverses heparin.'
              },
              {
                type: 'recall',
                question: 'A patient\'s APTT is prolonged and the PT is normal.',
                ask: 'Which factor deficiency could explain this?',
                options: ['Factor VII', 'Factor VIII', 'Factor II', 'Factor X', 'Fibrinogen'],
                answer: 1,
                explanation: 'An **isolated prolonged APTT** points to the **intrinsic pathway**: factors **XII, XI, IX or VIII** (haemophilia A/B, von Willebrand disease via low VIII), heparin, or a lupus anticoagulant. Factor VII deficiency prolongs only the PT. II, X and fibrinogen are in the common pathway and prolong both.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old woman with rheumatoid arthritis has a normocytic anaemia. Ferritin 320 µg/L (high-normal), serum iron low, TIBC low, CRP 45.',
                ask: 'What mechanism best explains her anaemia?',
                options: ['Dietary iron deficiency', 'Raised hepcidin trapping iron in macrophages and enterocytes', 'Vitamin B12 deficiency', 'Haemolysis', 'Marrow infiltration'],
                answer: 1,
                explanation: 'This is **anaemia of chronic disease (inflammation)**. **IL-6** stimulates hepatic **hepcidin**, which degrades **ferroportin** → iron is trapped in macrophages and absorption falls. Result: **low serum iron, low TIBC, normal or high ferritin** (an acute-phase reactant). True iron deficiency has **low ferritin and high TIBC**.'
              },
              {
                type: 'vignette',
                question: 'A 65-year-old man on dabigatran for AF is bleeding heavily from a duodenal ulcer and needs urgent endoscopy.',
                ask: 'Which agent specifically reverses dabigatran?',
                options: ['Vitamin K', 'Protamine sulfate', 'Idarucizumab', 'Andexanet alfa', 'Desmopressin'],
                answer: 2,
                explanation: '**Idarucizumab** is a monoclonal antibody fragment that binds **dabigatran** (a direct thrombin inhibitor) and reverses it within minutes. **Andexanet alfa** reverses factor Xa inhibitors (apixaban, rivaroxaban). Vitamin K has no effect on DOACs. Dabigatran is also partly dialysable.'
              },
              {
                type: 'vignette',
                question: 'Eight days after starting unfractionated heparin following cardiac surgery, a patient\'s platelet count falls from 260 to 90 × 10⁹/L and he develops a new DVT.',
                ask: 'What is the most appropriate management?',
                options: ['Continue heparin and transfuse platelets', 'Switch to low-molecular-weight heparin', 'Stop all heparin and start a non-heparin anticoagulant (e.g. argatroban)', 'Stop all anticoagulation', 'Start warfarin immediately as the only treatment'],
                answer: 2,
                explanation: '**Heparin-induced thrombocytopenia (HIT)**: antibodies against **heparin–PF4** activate platelets → **thrombocytopenia with paradoxical thrombosis**, 5–10 days after exposure. **Stop all heparin** (including LMWH and flushes) and start a **non-heparin anticoagulant** (argatroban, fondaparinux or a DOAC). Avoid warfarin until platelets recover (risk of venous limb gangrene), and avoid platelet transfusion.'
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
            id: 'anaemias',
            title: 'Anaemias',
            subtitle: 'Microcytic, normocytic and macrocytic — iron, B12/folate, haemolysis and haemoglobinopathies',
            keywords: ['anaemia', 'anemia', 'iron deficiency', 'microcytic', 'macrocytic', 'normocytic', 'b12', 'pernicious anaemia', 'folate', 'haemolysis', 'thalassaemia', 'sickle cell', 'g6pd', 'spherocytosis', 'ferritin', 'mcv', 'reticulocytes', 'coombs'],
            summary: {
              overview: 'Anaemia is classified by **MCV** into microcytic, normocytic and macrocytic. That classification, combined with **ferritin, B12/folate, reticulocytes and the blood film**, finds the cause in most patients. Unexplained **iron deficiency** in adults is a GI cancer warning sign.',
              sections: [
                {
                  heading: 'Microcytic (MCV < 80 fL)',
                  points: [
                    '**Iron deficiency** (commonest): **low ferritin**, ↑ TIBC, pencil cells. Causes: menstruation, **GI blood loss**, malabsorption (coeliac), poor diet, pregnancy.',
                    'Treat with oral iron (e.g. ferrous sulfate once daily or alternate days) and **find the cause**; IV iron if intolerant or malabsorbing.',
                    '**Thalassaemia trait:** microcytosis out of proportion to anaemia, **normal ferritin**, ↑ RBC count; **HbA₂ > 3.5%** in β-thal trait.',
                    'Others: **anaemia of chronic disease** (normal/↑ ferritin), **sideroblastic** (ring sideroblasts — alcohol, lead, isoniazid). Mnemonic **TAILS**.'
                  ]
                },
                {
                  heading: 'Macrocytic (MCV > 100 fL)',
                  points: [
                    '**Megaloblastic:** **B12** or **folate** deficiency → hypersegmented neutrophils, pancytopenia.',
                    '**Pernicious anaemia:** autoimmune gastritis → ↓ intrinsic factor → B12 malabsorption; **anti-intrinsic factor antibodies**. B12 deficiency causes **subacute combined degeneration of the cord** (dorsal columns + corticospinal tracts) and neuropathy.',
                    'Treat B12 deficiency with **IM hydroxocobalamin** — **replace B12 before folate** (folate alone can precipitate cord degeneration).',
                    '**Non-megaloblastic:** alcohol, liver disease, hypothyroidism, reticulocytosis, drugs (methotrexate, hydroxycarbamide), myelodysplasia.'
                  ]
                },
                {
                  heading: 'Normocytic & haemolytic',
                  points: [
                    'Normocytic: acute blood loss, chronic disease, **CKD**, marrow failure, early iron deficiency, haemolysis.',
                    '**Haemolysis:** ↑ **reticulocytes**, ↑ **LDH**, ↑ unconjugated bilirubin, ↓ **haptoglobin**; **direct antiglobulin (Coombs) test** separates immune from non-immune causes.',
                    'Inherited: **hereditary spherocytosis** (spherocytes, splenomegaly, gallstones), **G6PD deficiency** (oxidant triggers — fava beans, primaquine, sulfonamides; **Heinz bodies, bite cells**), **sickle cell disease**.',
                    '**Sickle cell disease:** HbS polymerises when deoxygenated → **vaso-occlusive crises**, **acute chest syndrome**, stroke, splenic sequestration, aplastic crisis (**parvovirus B19**). Treat with analgesia, fluids, O₂; **hydroxycarbamide** long-term.'
                  ]
                }
              ],
              pearls: [
                'Iron deficiency anaemia in **men or postmenopausal women** → **upper + lower GI endoscopy** (± coeliac serology).',
                'Ferritin is an acute-phase protein — "normal" ferritin can hide iron deficiency during inflammation (check transferrin saturation).',
                'MCV may look normal in a **mixed** iron + B12/folate deficiency — check the RDW (wide).'
              ],
              redFlags: [
                'Unexplained iron deficiency anaemia in an adult → **colorectal or gastric cancer** until proven otherwise.',
                'Sickle cell patient with chest pain, hypoxia and new infiltrate → **acute chest syndrome** — oxygen, antibiotics, exchange transfusion.',
                'Neurological signs (ataxia, loss of proprioception) with macrocytosis → **B12 deficiency** — treat urgently.'
              ],
              sources: ['BSG Guidelines for the Management of Iron Deficiency Anaemia in Adults (2021)', 'BSH Guidelines on Cobalamin and Folate Disorders (2014)', 'NICE CKS — Anaemia: B12 and folate deficiency; Sickle cell disease']
            },
            flashcards: [
              { type: 'Mnemonic', front: 'Causes of microcytic anaemia (TAILS)', back: '**T**halassaemia · **A**naemia of chronic disease · **I**ron deficiency · **L**ead poisoning · **S**ideroblastic anaemia.' },
              { type: 'Question', front: 'Which should be replaced first in combined B12 and folate deficiency?', back: '**B12 first** — giving folate alone can precipitate **subacute combined degeneration of the cord**.' },
              { type: 'Question', front: 'Laboratory markers of haemolysis?', back: '↑ **Reticulocytes**, ↑ **LDH**, ↑ **unconjugated bilirubin**, ↓ **haptoglobin**, ± urinary haemosiderin.' },
              { type: 'Question', front: 'Ferritin and TIBC: iron deficiency vs anaemia of chronic disease?', back: '**Iron deficiency:** ↓ ferritin, **↑ TIBC**. **Chronic disease:** normal/↑ ferritin, **↓ TIBC**.' },
              { type: 'Question', front: 'Blood film features of G6PD deficiency haemolysis?', back: '**Heinz bodies** (denatured Hb) and **bite cells** (degmacytes) — after oxidant triggers.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 68-year-old man has fatigue. Hb 92 g/L, MCV 71 fL, ferritin 6 µg/L. He has no GI symptoms. Coeliac serology is negative.',
                ask: 'What is the most important next step?',
                options: ['Oral iron and recheck in 3 months only', 'Oral iron plus upper and lower GI investigation (gastroscopy and colonoscopy)', 'Bone marrow biopsy', 'Haemoglobin electrophoresis', 'Red cell transfusion'],
                answer: 1,
                explanation: '**Iron deficiency anaemia** in a **man** (or postmenopausal woman) without an obvious cause must be investigated for **GI malignancy** — gastroscopy **and** colonoscopy (or CT colonography). Start iron replacement at the same time. Right-sided colon cancer often presents with iron deficiency alone.'
              },
              {
                type: 'vignette',
                question: 'A 60-year-old woman with vitiligo has fatigue, tingling in her feet and unsteadiness in the dark. Hb 88 g/L, MCV 118 fL. Romberg test is positive. Anti-intrinsic factor antibodies are positive.',
                ask: 'What is the correct treatment?',
                options: ['Oral folic acid only', 'IM hydroxocobalamin (with intensive loading because of neurological involvement)', 'Oral iron', 'Blood transfusion only', 'Corticosteroids'],
                answer: 1,
                explanation: '**Pernicious anaemia** (autoimmune, associated with vitiligo, thyroid disease) causes **B12 malabsorption**. Neurological signs — **dorsal column loss** (proprioception, positive Romberg) — indicate **subacute combined degeneration**. Treat with **IM hydroxocobalamin**, given more intensively (alternate days until no further improvement) when neurology is present, then lifelong. **Never give folate alone**.'
              },
              {
                type: 'vignette',
                question: 'A 25-year-old Greek man has a mild microcytic anaemia: Hb 118 g/L, MCV 63 fL, RBC count 6.1 × 10¹²/L, ferritin normal. He feels well.',
                ask: 'What is the most likely diagnosis?',
                options: ['Iron deficiency anaemia', 'β-thalassaemia trait', 'Anaemia of chronic disease', 'Sideroblastic anaemia', 'Lead poisoning'],
                answer: 1,
                explanation: 'Marked **microcytosis with only mild anaemia**, a **high RBC count** and a **normal ferritin** in a person of Mediterranean descent suggests **β-thalassaemia trait**. Confirm with **Hb electrophoresis** — **HbA₂ > 3.5%**. Do **not** give iron. Offer genetic counselling (partner testing).'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man develops dark urine, jaundice and anaemia 2 days after starting nitrofurantoin. The blood film shows bite cells and Heinz bodies. DAT is negative.',
                ask: 'What is the most likely diagnosis?',
                options: ['Autoimmune haemolytic anaemia', 'G6PD deficiency', 'Hereditary spherocytosis', 'Paroxysmal nocturnal haemoglobinuria', 'Thrombotic thrombocytopenic purpura'],
                answer: 1,
                explanation: '**G6PD deficiency** (X-linked) leaves red cells unable to regenerate glutathione and vulnerable to **oxidant stress**: drugs (nitrofurantoin, primaquine, dapsone, sulfonamides), fava beans or infection. The result is **intravascular haemolysis** with **Heinz bodies** and **bite cells**. The DAT is negative (non-immune). Stop the trigger. Measure G6PD after recovery, as levels can be falsely normal during haemolysis.'
              },
              {
                type: 'vignette',
                question: 'A 17-year-old with sickle cell disease has chest pain, fever, SpO₂ 88% on air and a new infiltrate on chest X-ray.',
                ask: 'What is the most likely diagnosis?',
                options: ['Simple vaso-occlusive crisis', 'Acute chest syndrome', 'Splenic sequestration crisis', 'Aplastic crisis', 'Pulmonary embolism only'],
                answer: 1,
                explanation: '**Acute chest syndrome** — new pulmonary infiltrate plus chest pain, fever, hypoxia or respiratory symptoms — is the leading cause of death in sickle cell disease. Treat with **oxygen, analgesia, IV fluids, broad-spectrum antibiotics** (including atypical cover), incentive spirometry and **blood transfusion / exchange transfusion** if severe.'
              }
            ]
          },
          {
            id: 'leukaemia-lymphoma',
            title: 'Leukaemias, Lymphomas & Myeloma',
            subtitle: 'Acute vs chronic leukaemia, Hodgkin vs non-Hodgkin lymphoma, myeloma and oncological emergencies',
            keywords: ['leukaemia', 'leukemia', 'aml', 'all', 'cml', 'cll', 'auer rods', 'smudge cells', 'philadelphia', 'hodgkin', 'reed-sternberg', 'non-hodgkin', 'burkitt', 'myeloma', 'crab', 'bence jones', 'tumour lysis', 'neutropenic sepsis', 'apml'],
            summary: {
              overview: 'Haematological malignancies come from **myeloid or lymphoid** cells at different stages of maturation. **Acute leukaemias** are aggressive blast proliferations causing marrow failure. **Chronic leukaemias** and **lymphomas** are often more indolent. **Myeloma** is a plasma-cell neoplasm defined by **CRAB** features.',
              sections: [
                {
                  heading: 'Leukaemias',
                  points: [
                    '**ALL:** commonest childhood cancer (peak 2–5 y); lymphoblasts (TdT+), bone pain, CNS/testicular involvement; good cure rate in children.',
                    '**AML:** adults (older); myeloblasts with **Auer rods**. **APML (M3)** — **t(15;17) PML-RARA** → **DIC**; treat urgently with **all-trans retinoic acid (ATRA)** + arsenic trioxide.',
                    '**CML:** **t(9;22) BCR-ABL1**; massive splenomegaly, high WCC with all myeloid stages; chronic → accelerated → blast phase; **imatinib** (TKI).',
                    '**CLL:** commonest leukaemia in older adults in the West; mature small lymphocytes, **smudge cells**; often asymptomatic lymphocytosis; complications — **autoimmune haemolysis**, hypogammaglobulinaemia, **Richter transformation**.'
                  ]
                },
                {
                  heading: 'Lymphomas',
                  points: [
                    '**Hodgkin:** bimodal age (20s and > 60), **Reed–Sternberg cells** (CD15+, CD30+), contiguous nodal spread, **EBV** link; **alcohol-induced node pain**, pruritus; excellent prognosis (ABVD).',
                    '**Non-Hodgkin:** more common, older adults, non-contiguous spread, extranodal disease. **Diffuse large B-cell** (commonest, aggressive, R-CHOP); **follicular** (indolent, **t(14;18) BCL2**).',
                    '**Burkitt:** **t(8;14) c-MYC**, "**starry sky**" appearance, jaw mass (endemic, EBV) or abdominal mass; very fast-growing → tumour lysis risk.',
                    '**B symptoms:** fever > 38 °C, drenching night sweats, weight loss > 10% in 6 months. Diagnosis: **excision node biopsy**; staging with PET-CT (Lugano/Ann Arbor).'
                  ]
                },
                {
                  heading: 'Myeloma',
                  points: [
                    'Clonal plasma cells → **monoclonal paraprotein** (IgG most common) or light chains (**Bence Jones** protein).',
                    '**CRAB:** hyper**C**alcaemia, **R**enal impairment, **A**naemia, **B**one lesions (lytic, "pepper-pot skull", fractures). Also infections, hyperviscosity, **rouleaux** on film.',
                    'Tests: **serum protein electrophoresis**, **serum free light chains**, urine BJP, whole-body low-dose CT/MRI, **bone marrow biopsy** (≥ 10% clonal plasma cells).'
                  ]
                }
              ],
              pearls: [
                '**Pancytopenia + circulating blasts** → acute leukaemia — urgent same-day haematology referral.',
                'APML presents with **bleeding/DIC** — start ATRA on clinical suspicion, before genetic confirmation.',
                'MGUS: paraprotein < 30 g/L, < 10% marrow plasma cells, **no CRAB** → monitor (~1% per year progress).'
              ],
              redFlags: [
                '**Neutropenic sepsis** (temp > 38 °C, neutrophils < 0.5) → **IV piperacillin–tazobactam within 1 hour**.',
                '**Tumour lysis syndrome** (↑ K⁺, ↑ phosphate, ↑ urate, ↓ Ca²⁺, AKI) → hydrate, allopurinol/**rasburicase**.',
                'Back pain + leg weakness in myeloma/lymphoma → **malignant spinal cord compression** — dexamethasone + urgent MRI.',
                'Very high WCC with breathlessness or confusion → **leukostasis** — urgent cytoreduction.'
              ],
              sources: ['WHO Classification of Haematolymphoid Tumours (5th ed., 2022)', 'NICE NG47 — Haematological cancers; NG151 — Neutropenic sepsis', 'BSH/IMWG Guidelines for the Diagnosis and Management of Multiple Myeloma']
            },
            flashcards: [
              { type: 'Question', front: 'Hallmark cell of Hodgkin lymphoma?', back: '**Reed–Sternberg cell** — large binucleate "owl-eye" cell, **CD15+ CD30+**.' },
              { type: 'Question', front: 'Translocation in CML and its treatment?', back: '**t(9;22)** → **BCR-ABL1** (Philadelphia chromosome) → **tyrosine kinase inhibitors** (imatinib).' },
              { type: 'Mnemonic', front: 'CRAB features of myeloma', back: 'Hyper**C**alcaemia · **R**enal impairment · **A**naemia · **B**one lesions (lytic).' },
              { type: 'Question', front: 'Which leukaemia shows smudge cells, and who gets it?', back: '**CLL** — older adults; often found on a routine FBC (lymphocytosis).' },
              { type: 'Question', front: 'Empirical antibiotic in neutropenic sepsis and the time target?', back: '**IV piperacillin–tazobactam** (per local policy) within **1 hour** of presentation.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 4-year-old boy has 3 weeks of pallor, bruising, bone pain and fever. FBC: Hb 72 g/L, platelets 25 × 10⁹/L, WCC 38 × 10⁹/L with blasts on the film. Blasts are TdT-positive.',
                ask: 'What is the most likely diagnosis?',
                options: ['Acute myeloid leukaemia', 'Acute lymphoblastic leukaemia', 'Chronic myeloid leukaemia', 'Aplastic anaemia', 'Immune thrombocytopenia'],
                answer: 1,
                explanation: '**ALL** is the commonest childhood cancer (peak 2–5 years). It presents with **marrow failure** (anaemia, bleeding, infection) and **bone pain**, with circulating **lymphoblasts (TdT+)**. Refer urgently. With modern treatment, cure rates in children exceed **85–90%**.'
              },
              {
                type: 'vignette',
                question: 'A 38-year-old woman has gum bleeding and widespread bruising. FBC shows pancytopenia with abnormal promyelocytes containing many Auer rods. Fibrinogen is low and D-dimer very high.',
                ask: 'What is the most urgent treatment?',
                options: ['Wait for cytogenetics before any treatment', 'All-trans retinoic acid (ATRA) plus supportive blood products', 'Imatinib', 'Splenectomy', 'High-dose methotrexate'],
                answer: 1,
                explanation: '**Acute promyelocytic leukaemia** (**t(15;17) PML-RARA**) causes **DIC** with a high risk of early fatal haemorrhage. Start **ATRA immediately on suspicion** — it differentiates the abnormal promyelocytes. Combine with **arsenic trioxide**, and support with platelets, cryoprecipitate and FFP. Prognosis is excellent once past the early phase.'
              },
              {
                type: 'vignette',
                question: 'A 24-year-old woman has painless cervical lymphadenopathy, night sweats and itching. She notices pain in the nodes after drinking alcohol. Excision biopsy shows large CD15+/CD30+ binucleate cells.',
                ask: 'What is the diagnosis?',
                options: ['Diffuse large B-cell lymphoma', 'Hodgkin lymphoma', 'Burkitt lymphoma', 'Follicular lymphoma', 'Infectious mononucleosis'],
                answer: 1,
                explanation: '**Reed–Sternberg cells** (CD15+, CD30+) define **classical Hodgkin lymphoma**. Young adults, contiguous nodal spread, **B symptoms**, pruritus and **alcohol-induced nodal pain** are classic. Staging is with PET-CT; treatment (e.g. ABVD ± radiotherapy) gives high cure rates.'
              },
              {
                type: 'vignette',
                question: 'A 70-year-old man has back pain, fatigue and recurrent chest infections. Calcium 3.0 mmol/L, creatinine 210 µmol/L, Hb 95 g/L, ESR 110. X-ray shows lytic lesions in the skull.',
                ask: 'What is the most likely diagnosis?',
                options: ['Primary hyperparathyroidism', 'Multiple myeloma', 'Metastatic prostate cancer', 'Paget disease of bone', 'Osteoporosis'],
                answer: 1,
                explanation: '**CRAB** — hypercalcaemia, renal impairment, anaemia, **lytic bone lesions** — with recurrent infections (immunoparesis) and a very high ESR is typical of **multiple myeloma**. Confirm with **serum protein electrophoresis, serum free light chains**, urine Bence Jones protein and bone marrow biopsy. Prostate metastases are usually **sclerotic** with a high ALP.'
              },
              {
                type: 'vignette',
                question: 'A 15-year-old receiving the first cycle of chemotherapy for Burkitt lymphoma develops oliguria. K⁺ 6.9, phosphate 3.2 (high), urate 900 µmol/L, calcium 1.7 mmol/L (low).',
                ask: 'What is the diagnosis?',
                options: ['Hypercalcaemia of malignancy', 'Tumour lysis syndrome', 'SIADH', 'Neutropenic sepsis', 'Acute adrenal insufficiency'],
                answer: 1,
                explanation: '**Tumour lysis syndrome**: rapid destruction of a highly proliferative tumour (Burkitt, ALL) releases **K⁺, phosphate and nucleic acids (→ urate)**; phosphate binds calcium → **hypocalcaemia**; urate and calcium phosphate crystals → **AKI**. Prevent and treat with **IV hydration**, **rasburicase** (or allopurinol), hyperkalaemia treatment and dialysis if needed.'
              }
            ]
          },
          {
            id: 'bleeding-thrombotic-disorders',
            title: 'Bleeding & Platelet Disorders',
            subtitle: 'Haemophilia, von Willebrand disease, ITP, DIC and TTP/HUS',
            keywords: ['haemophilia', 'hemophilia', 'von willebrand disease', 'itp', 'immune thrombocytopenia', 'dic', 'disseminated intravascular coagulation', 'ttp', 'adamts13', 'hus', 'schistocytes', 'thrombocytopenia', 'desmopressin', 'petechiae', 'haemarthrosis', 'plasma exchange'],
            summary: {
              overview: 'The **pattern of bleeding** points to the defect. **Platelet/primary haemostasis** problems cause **mucocutaneous** bleeding (petechiae, epistaxis, menorrhagia). **Coagulation factor** defects cause **deep** bleeding (haemarthroses, muscle haematomas). Microangiopathies (TTP, HUS, DIC) are emergencies.',
              sections: [
                {
                  heading: 'Inherited bleeding disorders',
                  points: [
                    '**Haemophilia A** (factor VIII) and **B** (factor IX): **X-linked recessive** — affects males. **Haemarthroses**, muscle bleeds; **prolonged APTT**, normal PT and platelets. Treat with factor concentrates, **emicizumab** (A); desmopressin in mild haemophilia A.',
                    '**von Willebrand disease:** commonest inherited bleeding disorder, **autosomal dominant** (type 1). Mucosal bleeding (**menorrhagia**, epistaxis, bleeding after dental work); APTT may be prolonged (low VIII). Treat with **desmopressin** (type 1), tranexamic acid, VWF concentrates.'
                  ]
                },
                {
                  heading: 'Immune thrombocytopenia (ITP)',
                  points: [
                    'Autoantibodies against platelet glycoproteins → isolated **thrombocytopenia** with otherwise normal FBC and film.',
                    '**Children:** acute, post-viral, usually self-limiting → observe. **Adults:** often chronic; exclude HIV, hepatitis C, drugs, SLE, lymphoproliferative disease.',
                    'Treat if bleeding or platelets very low (< 20–30): **corticosteroids**, **IVIG** (rapid rise), then TPO receptor agonists, rituximab, splenectomy.'
                  ]
                },
                {
                  heading: 'Microangiopathies & DIC',
                  points: [
                    '**TTP:** deficiency of **ADAMTS13** (autoantibody) → ultra-large VWF multimers → microthrombi. **Microangiopathic haemolytic anaemia (schistocytes)** + **thrombocytopenia** ± fever, neurological signs, renal impairment. **Emergency plasma exchange** + steroids + caplacizumab; **avoid platelet transfusion**.',
                    '**HUS:** usually children after **E. coli O157:H7 (Shiga toxin)** bloody diarrhoea → MAHA + thrombocytopenia + **AKI**; supportive care. Avoid antibiotics and antimotility drugs.',
                    '**DIC:** widespread activation of coagulation (sepsis, trauma, obstetric complications, APML) → consumption of clotting factors → **↑ PT and APTT, ↓ fibrinogen, ↓ platelets, ↑ D-dimer**, schistocytes. Treat the **cause**; give blood products if bleeding.'
                  ]
                }
              ],
              table: {
                title: 'Typical coagulation results',
                headers: ['Condition', 'Platelets', 'PT', 'APTT', 'Fibrinogen'],
                rows: [
                  ['Haemophilia A/B', 'Normal', 'Normal', '↑', 'Normal'],
                  ['von Willebrand disease', 'Normal', 'Normal', 'Normal / ↑', 'Normal'],
                  ['ITP', '↓', 'Normal', 'Normal', 'Normal'],
                  ['Warfarin / vitamin K deficiency', 'Normal', '↑↑', 'Normal / ↑', 'Normal'],
                  ['DIC', '↓', '↑', '↑', '↓'],
                  ['TTP', '↓↓', 'Normal', 'Normal', 'Normal']
                ]
              },
              pearls: [
                'TTP vs DIC: in TTP the **clotting tests are normal**; in DIC they are deranged and fibrinogen is low.',
                'Never give **IM injections** to patients with haemophilia; avoid NSAIDs.',
                'Pseudothrombocytopenia (EDTA clumping) → repeat the count in a citrate tube.'
              ],
              redFlags: [
                'Thrombocytopenia + schistocytes + confusion → **TTP** — mortality > 90% untreated; urgent plasma exchange.',
                'Haemophilia patient with head injury or headache → give **factor replacement first**, then CT.',
                'Platelets < 10 with wet purpura (mucosal bleeding) → urgent treatment of ITP.'
              ],
              sources: ['BSH Guidelines on the Diagnosis and Management of TTP (2023)', 'ASH 2019 Guidelines for Immune Thrombocytopenia', 'ISTH Scoring System for Overt DIC; WFH Guidelines for the Management of Haemophilia (2020)']
            },
            flashcards: [
              { type: 'Question', front: 'Bleeding pattern: platelet defect vs coagulation factor defect?', back: '**Platelet/VWF:** mucocutaneous — petechiae, epistaxis, menorrhagia, immediate bleeding. **Factor:** deep — **haemarthroses**, muscle haematomas, delayed bleeding.' },
              { type: 'Question', front: 'Inheritance of haemophilia vs von Willebrand disease?', back: '**Haemophilia A/B:** **X-linked recessive**. **VWD type 1:** **autosomal dominant**.' },
              { type: 'Question', front: 'Pathophysiology and first-line treatment of TTP?', back: '**ADAMTS13** deficiency (autoantibody) → microthrombi. **Plasma exchange** + steroids (± caplacizumab, rituximab).' },
              { type: 'Question', front: 'Coagulation results in DIC?', back: '↓ **Platelets**, ↑ **PT and APTT**, ↓ **fibrinogen**, ↑↑ **D-dimer**, schistocytes on the film.' },
              { type: 'Question', front: 'Classic cause and triad of HUS?', back: '**Shiga toxin E. coli O157** in children → **MAHA + thrombocytopenia + AKI**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 7-year-old boy has recurrent painful swelling of his knees after minor falls. His maternal uncle had similar problems. Platelets and PT are normal; APTT is prolonged.',
                ask: 'What is the most likely diagnosis?',
                options: ['von Willebrand disease', 'Haemophilia A', 'Immune thrombocytopenia', 'Vitamin K deficiency', 'Glanzmann thrombasthenia'],
                answer: 1,
                explanation: '**Haemarthroses** in a boy with an affected **maternal uncle** (X-linked recessive inheritance) and an **isolated prolonged APTT** suggest **haemophilia A** (factor VIII deficiency — five times commoner than haemophilia B). Confirm with factor VIII and IX assays.'
              },
              {
                type: 'vignette',
                question: 'A 19-year-old woman has heavy menstrual periods since menarche, frequent nosebleeds and prolonged bleeding after a tooth extraction. Her mother has similar symptoms. Platelets are normal; APTT is slightly prolonged.',
                ask: 'What is the most likely diagnosis?',
                options: ['Haemophilia B', 'von Willebrand disease', 'ITP', 'DIC', 'Factor VII deficiency'],
                answer: 1,
                explanation: '**Mucocutaneous bleeding** (menorrhagia, epistaxis, dental bleeding) in a woman with **autosomal dominant** family history suggests **von Willebrand disease**, the commonest inherited bleeding disorder. VWF stabilises factor VIII, so the APTT may be prolonged. Test VWF antigen, activity and factor VIII. Treat type 1 with **desmopressin**, which releases stored VWF.'
              },
              {
                type: 'vignette',
                question: 'A 35-year-old woman has confusion, fever and petechiae. Hb 78 g/L with schistocytes on the film, platelets 12 × 10⁹/L, LDH very high, creatinine mildly raised. PT, APTT and fibrinogen are normal.',
                ask: 'What is the most appropriate urgent treatment?',
                options: ['Platelet transfusion', 'Plasma exchange', 'IV antibiotics only', 'IVIG alone', 'Heparin infusion'],
                answer: 1,
                explanation: '**MAHA + severe thrombocytopenia + neurological signs**, with **normal clotting**, is **TTP** until proven otherwise (send ADAMTS13 activity). Start **emergency plasma exchange** (which removes antibodies and replaces ADAMTS13) with steroids, ± caplacizumab and rituximab. **Platelet transfusion may worsen thrombosis** — avoid unless life-threatening bleeding.'
              },
              {
                type: 'vignette',
                question: 'A 6-year-old girl has a widespread petechial rash 2 weeks after a viral illness. She is otherwise well, with no bleeding from mucous membranes. Platelets 18 × 10⁹/L; Hb and WCC are normal, and the film is normal apart from few large platelets.',
                ask: 'What is the most appropriate management?',
                options: ['Urgent bone marrow biopsy', 'Observation with advice, as most cases resolve spontaneously', 'Platelet transfusion', 'Splenectomy', 'Plasma exchange'],
                answer: 1,
                explanation: 'This is **childhood ITP**: isolated thrombocytopenia following a viral infection in an otherwise well child, with only **skin bleeding**. Most cases **resolve within weeks to months**. **Watchful waiting** is recommended, with treatment (steroids or IVIG) only for significant mucosal bleeding. Bone marrow examination is needed only if atypical features suggest leukaemia.'
              },
              {
                type: 'vignette',
                question: 'A 50-year-old man with Gram-negative septic shock starts oozing from cannula sites. Platelets 40 × 10⁹/L, PT and APTT prolonged, fibrinogen 0.8 g/L, D-dimer very high.',
                ask: 'What is the diagnosis and the main principle of treatment?',
                options: ['ITP — give IVIG', 'DIC — treat the underlying sepsis and replace blood products for bleeding', 'TTP — plasma exchange', 'Haemophilia — factor VIII concentrate', 'Vitamin K deficiency — oral vitamin K only'],
                answer: 1,
                explanation: '**DIC**: sepsis triggers widespread coagulation, which **consumes** platelets and clotting factors (↓ platelets, ↑ PT/APTT, **↓ fibrinogen**, ↑ D-dimer) → bleeding plus microthrombi. The key is **treating the cause** (antibiotics, source control). For active bleeding, give **platelets, FFP and cryoprecipitate** (fibrinogen).'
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
            id: 'fbc-film-coag-interpretation',
            title: 'FBC, Blood Film & Transfusion',
            subtitle: 'Reading the full blood count and film, and safe transfusion practice',
            keywords: ['full blood count', 'fbc', 'cbc', 'mcv', 'rdw', 'neutropenia', 'lymphocytosis', 'eosinophilia', 'blood film', 'target cells', 'schistocytes', 'spherocytes', 'transfusion', 'transfusion reaction', 'abo incompatibility', 'trali', 'taco', 'pancytopenia'],
            summary: {
              overview: 'The FBC is the most requested blood test. A structured read — **Hb and indices, white cells with differential, platelets, then the film** — finds most haematological diagnoses. Transfusion saves lives but carries specific risks that every clinician must recognise.',
              sections: [
                {
                  heading: 'White cells',
                  points: [
                    '**Neutrophilia:** bacterial infection, steroids, inflammation, tissue necrosis, myeloproliferative disease. **Neutropenia:** viral infection, drugs (**carbimazole, clozapine**, chemotherapy), benign ethnic neutropenia, marrow failure.',
                    '**Lymphocytosis:** viral infection (EBV, CMV), pertussis, **CLL**. **Eosinophilia:** **allergy/asthma**, **parasites**, drugs (DRESS), Churg–Strauss (EGPA), Hodgkin lymphoma.',
                    '**Pancytopenia:** marrow failure (aplastic anaemia, infiltration — leukaemia, myelofibrosis, metastases), B12/folate deficiency, **hypersplenism**, drugs, SLE.'
                  ]
                },
                {
                  heading: 'Blood film clues',
                  points: [
                    '**Target cells:** thalassaemia, liver disease, post-splenectomy. **Spherocytes:** hereditary spherocytosis, **autoimmune haemolysis**.',
                    '**Schistocytes (fragments):** **MAHA** — TTP, HUS, DIC, mechanical heart valves, malignant hypertension.',
                    '**Tear-drop cells:** myelofibrosis. **Rouleaux:** myeloma/high ESR. **Hypersegmented neutrophils:** B12/folate deficiency. **Blasts:** acute leukaemia. **Atypical lymphocytes:** EBV.',
                    '**Howell–Jolly bodies:** hyposplenism. **Basophilic stippling:** lead poisoning, thalassaemia. **Sickle cells:** HbSS.'
                  ]
                },
                {
                  heading: 'Transfusion',
                  points: [
                    'Restrictive threshold: transfuse red cells if **Hb < 70 g/L** (< 80 in acute coronary syndrome); 1 unit then reassess in stable patients.',
                    '**Bedside identity check** is the most important safety step — most ABO errors are wrong-patient/wrong-sample errors.',
                    '**Acute haemolytic reaction (ABO incompatibility):** fever, loin pain, hypotension, haemoglobinuria within minutes → **stop the transfusion**, keep the line, fluids, report.',
                    '**TACO:** fluid overload — hypertension, pulmonary oedema (elderly, heart failure) → diuretics. **TRALI:** acute lung injury within 6 h — hypotension, bilateral infiltrates, normal JVP → supportive. **Anaphylaxis:** IgA deficiency. **Febrile non-haemolytic:** commonest, mild — slow/stop, paracetamol.'
                  ]
                }
              ],
              pearls: [
                'Clozapine requires **regular FBC monitoring** for agranulocytosis.',
                'Normal ranges differ between ethnic groups — **benign ethnic neutropenia** is common in people of African and Middle Eastern descent.',
                'Every unexplained abnormal FBC deserves a **blood film**.'
              ],
              redFlags: [
                'Fever, hypotension and loin pain minutes into a transfusion → **ABO incompatibility** — stop immediately.',
                'Unexplained pancytopenia or blasts on the film → urgent haematology referral.',
                'Neutrophils < 0.5 × 10⁹/L with fever → **neutropenic sepsis** protocol.'
              ],
              sources: ['NICE NG24 — Blood transfusion (2015)', 'SHOT (Serious Hazards of Transfusion) Annual Report', 'Hoffbrand\'s Essential Haematology (8th ed.)']
            },
            flashcards: [
              { type: 'Question', front: 'Causes of schistocytes on a blood film?', back: '**Microangiopathic haemolytic anaemia**: TTP, HUS, DIC, mechanical valves, malignant hypertension, HELLP.' },
              { type: 'Question', front: 'Tear-drop cells suggest?', back: '**Myelofibrosis** (also marrow infiltration) — often with a leucoerythroblastic film and massive splenomegaly.' },
              { type: 'Question', front: 'Restrictive transfusion threshold in stable adults?', back: '**Hb < 70 g/L** (target 70–90); **< 80 g/L** in acute coronary syndrome.' },
              { type: 'Question', front: 'TACO vs TRALI?', back: '**TACO:** fluid overload — **hypertension**, raised JVP, responds to diuretics. **TRALI:** immune lung injury — **hypotension**, normal JVP, fever, bilateral infiltrates.' },
              { type: 'Question', front: 'Causes of eosinophilia?', back: '**Allergy/asthma**, **parasites** (helminths), drugs, EGPA, Hodgkin lymphoma, Addison disease, eosinophilic leukaemia.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'Ten minutes after a red cell transfusion begins, a 64-year-old woman develops fever, rigors, loin pain, hypotension and dark urine.',
                ask: 'What is the most important immediate action?',
                options: ['Slow the transfusion and give paracetamol', 'Stop the transfusion, keep the IV line open with saline and check patient/unit identity', 'Give IV furosemide', 'Continue the transfusion with an antihistamine', 'Switch to a different unit of the same group'],
                answer: 1,
                explanation: 'This is an **acute haemolytic transfusion reaction**, most often due to **ABO incompatibility** from an identification error. **Stop the transfusion immediately**, keep IV access with **0.9% saline**, re-check the patient and unit identity, and send the unit plus blood samples (DAT, haemolysis screen, coagulation) to the lab. Treat shock and DIC, and report to the haemovigilance system.'
              },
              {
                type: 'vignette',
                question: 'An 84-year-old woman with heart failure receives 2 units of red cells quickly. Two hours later she is breathless, hypertensive (BP 180/100), with a raised JVP and bibasal crackles.',
                ask: 'What is the most likely complication?',
                options: ['TRALI', 'Transfusion-associated circulatory overload (TACO)', 'Anaphylaxis', 'Febrile non-haemolytic reaction', 'Delayed haemolytic reaction'],
                answer: 1,
                explanation: '**TACO** — pulmonary oedema from **volume overload** — is a leading cause of transfusion-related death, especially in elderly patients with cardiac or renal disease. It is suggested by **hypertension**, a raised JVP and a positive fluid balance. Stop the transfusion and give **diuretics** and oxygen. Prevent it by transfusing single units slowly with diuretic cover. TRALI typically causes **hypotension** with a normal JVP.'
              },
              {
                type: 'vignette',
                question: 'A 67-year-old man has fatigue and massive splenomegaly. FBC shows pancytopenia. The blood film shows tear-drop red cells, nucleated red cells and myelocytes. A bone marrow aspirate is a "dry tap".',
                ask: 'What is the most likely diagnosis?',
                options: ['Chronic myeloid leukaemia', 'Primary myelofibrosis', 'Aplastic anaemia', 'Hereditary spherocytosis', 'Iron deficiency'],
                answer: 1,
                explanation: '**Primary myelofibrosis**: marrow fibrosis causes a **dry tap**, a **leucoerythroblastic film** with **tear-drop cells** (RBCs deformed squeezing out of a fibrotic marrow), and **massive splenomegaly** from extramedullary haematopoiesis. **JAK2**, CALR or MPL mutations are usually present. A trephine biopsy confirms the diagnosis.'
              },
              {
                type: 'vignette',
                question: 'A 32-year-old man with schizophrenia started clozapine 6 weeks ago. He now has a sore throat and fever. Neutrophils 0.3 × 10⁹/L.',
                ask: 'What is the most appropriate action?',
                options: ['Continue clozapine and give oral antibiotics', 'Stop clozapine and treat as neutropenic sepsis', 'Reduce the clozapine dose', 'Add lithium to raise the neutrophil count', 'Repeat FBC in 1 month'],
                answer: 1,
                explanation: '**Clozapine-induced agranulocytosis** (most risk in the first 18 weeks) is why patients need mandatory FBC monitoring. With neutrophils < 0.5 and fever, **stop clozapine permanently** and treat as **neutropenic sepsis**: IV broad-spectrum antibiotics within 1 hour, ± G-CSF. Liaise with psychiatry and the monitoring service.'
              },
              {
                type: 'vignette',
                question: 'A 26-year-old student has a sore throat, fever, cervical lymphadenopathy and splenomegaly. FBC shows lymphocytosis with many large atypical lymphocytes.',
                ask: 'Which test would best confirm the likely diagnosis?',
                options: ['Bone marrow biopsy', 'Heterophile antibody (Monospot) or EBV serology', 'Throat swab for group A streptococcus only', 'Flow cytometry for CLL', 'Lymph node excision biopsy'],
                answer: 1,
                explanation: '**Infectious mononucleosis (EBV)**: the **atypical lymphocytes** are reactive cytotoxic T cells. Confirm with a **heterophile antibody (Monospot)** test or **EBV-specific serology** (VCA IgM). Advise avoiding contact sports for at least **3 weeks** (splenic rupture risk), and avoid amoxicillin, which causes a rash.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
