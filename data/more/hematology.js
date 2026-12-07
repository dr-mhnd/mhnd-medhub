/* MhnD MedHub — Haematology: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('hematology', {

    'marrow-lymph-spleen': {
      flashcards: [
        { type: 'Question', front: 'Which vaccines are needed before or after splenectomy?', back: '**Pneumococcal**, **Haemophilus influenzae type b**, **meningococcal (ACWY and B)**, and **annual influenza**. Give ideally **2 weeks before** elective splenectomy. Plus lifelong or long-term antibiotic prophylaxis (penicillin V).' },
        { type: 'Question', front: 'Which lymph node region contains B-cell follicles and germinal centres?', back: 'The **cortex**. The **paracortex** holds T cells; the **medulla** holds plasma cells and macrophages in the medullary cords.' },
        { type: 'Question', front: 'What is the function of the red pulp vs white pulp of the spleen?', back: '**Red pulp**: filters blood, removes old/abnormal red cells (cords of Billroth, sinusoids). **White pulp**: immune function — periarteriolar lymphoid sheaths (T cells) and follicles (B cells).' },
        { type: 'Question', front: 'Where should a bone marrow biopsy be taken in adults?', back: 'From the **posterior superior iliac crest** (aspirate and trephine). The sternum can be used for aspiration only.' },
        { type: 'Question', front: 'Which lymph node group drains the testis, and why does it matter?', back: '**Para-aortic nodes** (the testis descends from the abdomen). Scrotal skin drains to **superficial inguinal nodes**. Testicular cancer spreads to para-aortic nodes, not the groin.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 24-year-old man has a painless swelling of his left testis. Ultrasound shows a solid intratesticular mass. Staging CT is requested.',
          ask: 'To which lymph nodes does this tumour first spread?',
          options: ['Superficial inguinal nodes', 'Deep inguinal nodes', 'Para-aortic (retroperitoneal) nodes', 'External iliac nodes', 'Axillary nodes'],
          answer: 2,
          explanation: 'The **testis** develops near the kidneys and keeps its lymphatic drainage to the **para-aortic nodes** at L1–L2. **Scrotal skin** drains to the superficial inguinal nodes, which is why scrotal (not testicular) cancers spread to the groin.'
        },
        {
          type: 'recall',
          question: 'Which part of the spleen is mainly responsible for removing old and damaged red blood cells?',
          options: ['White pulp periarteriolar lymphoid sheath', 'Red pulp (cords of Billroth and sinusoids)', 'Marginal zone B cells', 'Splenic capsule', 'Germinal centres'],
          answer: 1,
          explanation: 'The **red pulp** filters blood: red cells must squeeze through slits between **sinusoidal** endothelial cells, and old or abnormal cells are trapped and phagocytosed by **macrophages** in the cords of Billroth.'
        },
        {
          type: 'vignette',
          question: 'A 32-year-old woman is scheduled for elective splenectomy for refractory immune thrombocytopenia.',
          ask: 'When should her vaccinations be given?',
          options: ['On the day of surgery', 'At least 2 weeks before surgery', '6 months after surgery', 'Only if she develops an infection', 'Vaccinations are not needed'],
          answer: 1,
          explanation: 'Give **pneumococcal, Hib, meningococcal ACWY and B** vaccines **at least 2 weeks before** elective splenectomy for the best antibody response (or 2 weeks after emergency splenectomy). Also give annual influenza vaccine and prophylactic antibiotics.'
        },
        {
          type: 'recall',
          question: 'In which part of a lymph node are germinal centres found?',
          options: ['Medulla', 'Paracortex', 'Cortex (secondary follicles)', 'Hilum', 'Capsule'],
          answer: 2,
          explanation: '**Secondary follicles** in the **cortex** contain **germinal centres**, where activated B cells proliferate and undergo affinity maturation and class switching.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old man has pancytopenia. A bone marrow aspirate yields no cells ("dry tap"). The blood film shows tear-drop cells and nucleated red cells.',
          ask: 'What is the next best step?',
          options: ['Repeat the aspirate at the sternum', 'Bone marrow trephine biopsy', 'Start iron therapy', 'Splenectomy', 'No further tests'],
          answer: 1,
          explanation: 'A **dry tap** suggests **marrow fibrosis** (e.g. myelofibrosis) or heavy infiltration. A **trephine biopsy** (a solid core) shows the marrow architecture and reticulin/collagen fibrosis. Test for **JAK2, CALR and MPL** mutations.'
        }
      ]
    },

    'haematopoiesis-coagulation': {
      flashcards: [
        { type: 'Question', front: 'What does erythropoietin do, and where is it made?', back: 'EPO is made mainly by **peritubular interstitial cells of the kidney** in response to **hypoxia** (via HIF). It stimulates **red cell precursor** survival and proliferation.' },
        { type: 'Question', front: 'What is the mechanism of heparin vs LMWH?', back: 'Both enhance **antithrombin**. **Unfractionated heparin** inhibits **thrombin (IIa) and Xa**, monitored with **APTT**, reversed fully by protamine. **LMWH** acts mainly on **Xa**, monitored with anti-Xa levels if needed.' },
        { type: 'Question', front: 'Factor V Leiden: mechanism?', back: 'A mutation making **factor V resistant to inactivation by activated protein C**. It is the most common inherited thrombophilia in white populations and raises VTE risk (especially with the OCP).' },
        { type: 'Question', front: 'How do clopidogrel and ticagrelor work?', back: 'They block the platelet **P2Y12 ADP receptor**. Clopidogrel is a **prodrug** activated by **CYP2C19** (poor metabolisers respond less). Ticagrelor is reversible and does not need activation.' },
        { type: 'Question', front: 'What is the role of von Willebrand factor?', back: 'It **bridges platelets to exposed collagen** (via GPIb) and **carries factor VIII**, protecting it from breakdown. vWD therefore causes mucocutaneous bleeding and may lower factor VIII.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 25-year-old woman on the combined pill develops a DVT. Her mother had a PE in pregnancy. Thrombophilia testing shows resistance to activated protein C.',
          ask: 'What is the most likely inherited thrombophilia?',
          options: ['Antithrombin deficiency', 'Factor V Leiden', 'Prothrombin G20210A mutation', 'Protein S deficiency', 'Antiphospholipid syndrome'],
          answer: 1,
          explanation: '**Factor V Leiden** makes factor V resistant to cleavage by **activated protein C** (APC resistance). It is the commonest inherited thrombophilia in European populations, and the risk is multiplied by **oestrogen** use.'
        },
        {
          type: 'recall',
          question: 'Which test is used to monitor an unfractionated heparin infusion?',
          options: ['PT/INR', 'APTT', 'Platelet count only', 'Fibrinogen', 'Bleeding time'],
          answer: 1,
          explanation: '**Unfractionated heparin** prolongs the **APTT**, which guides dosing (target ratio ~1.5–2.5). Warfarin is monitored by **INR**. LMWH usually needs no monitoring, but **anti-Xa** levels are used in renal failure, pregnancy and extremes of weight.'
        },
        {
          type: 'vignette',
          question: 'A 60-year-old man with a coronary stent has a second stent thrombosis while taking aspirin and clopidogrel. Genetic testing shows he is a CYP2C19 poor metaboliser.',
          ask: 'Why has clopidogrel failed?',
          options: ['He is allergic to clopidogrel', 'He cannot convert the prodrug clopidogrel to its active form', 'Clopidogrel is inactivated by aspirin', 'He has heparin-induced thrombocytopenia', 'Clopidogrel only works in veins'],
          answer: 1,
          explanation: '**Clopidogrel** is a **prodrug** activated by **CYP2C19**. Poor metabolisers produce little active drug, leading to stent thrombosis. Switch to **ticagrelor** or **prasugrel**, which don\'t depend on CYP2C19. Omeprazole also inhibits CYP2C19.'
        },
        {
          type: 'recall',
          question: 'Where is erythropoietin mainly produced in adults?',
          options: ['Liver hepatocytes', 'Peritubular interstitial cells of the renal cortex', 'Bone marrow stromal cells', 'Spleen', 'Adrenal medulla'],
          answer: 1,
          explanation: 'Adults make EPO mainly in **peritubular fibroblast-like cells in the renal cortex**, in response to hypoxia (HIF-2α). The fetal liver is the main source before birth. This is why CKD causes anaemia.'
        },
        {
          type: 'vignette',
          question: 'A 45-year-old man has recurrent DVTs and a left leg arterial thrombosis. He has never had a clotting test before. A raised haematocrit of 0.58 and splenomegaly are found.',
          ask: 'Which test should be done to look for the most likely cause?',
          options: ['Factor V Leiden', 'JAK2 V617F mutation', 'Protein C level', 'BCR-ABL1', 'Lupus anticoagulant only'],
          answer: 1,
          explanation: 'Thrombosis with a **raised haematocrit** and **splenomegaly** suggests **polycythaemia vera**, a myeloproliferative neoplasm with the **JAK2 V617F** mutation in > 95%. Treat with **venesection** (target Hct < 0.45), aspirin and sometimes hydroxycarbamide.'
        }
      ]
    },

    'anaemias': {
      flashcards: [
        { type: 'Question', front: 'Causes of macrocytic anaemia?', back: '**Megaloblastic**: B12 or folate deficiency, methotrexate, hydroxycarbamide. **Non-megaloblastic**: **alcohol**, **liver disease**, **hypothyroidism**, reticulocytosis (haemolysis), myelodysplasia, pregnancy.' },
        { type: 'Question', front: 'Hereditary spherocytosis: features and test?', back: 'Autosomal dominant defect in **spectrin/ankyrin**, giving spherocytes, **raised MCHC**, haemolysis, **splenomegaly**, gallstones. Test: **EMA binding** (flow cytometry); DAT is negative.' },
        { type: 'Question', front: 'Warm vs cold autoimmune haemolytic anaemia?', back: '**Warm** (IgG, 37 °C): idiopathic, SLE, CLL, drugs — **DAT positive for IgG**. **Cold** (IgM, complement): *Mycoplasma*, EBV, lymphoma — **acrocyanosis**, DAT positive for C3d.' },
        { type: 'Question', front: 'Aplastic anaemia: definition and causes?', back: '**Pancytopenia** with a **hypocellular marrow** (no infiltration). Causes: idiopathic (autoimmune), drugs (chloramphenicol, carbamazepine), viruses (hepatitis, parvovirus), radiation, Fanconi anaemia.' },
        { type: 'Question', front: 'Parvovirus B19 in sickle cell disease?', back: 'Causes an **aplastic crisis**: sudden severe anaemia with **very low reticulocytes**, as the virus infects red cell precursors. Treat with **transfusion**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'An 8-year-old girl with sickle cell disease has a fever and a rash on her cheeks for 3 days. She is now very pale and tired. Hb has fallen from 85 to 42 g/L, and the reticulocyte count is 0.2%.',
          ask: 'What is the most likely diagnosis?',
          options: ['Splenic sequestration crisis', 'Aplastic crisis due to parvovirus B19', 'Haemolytic crisis', 'Vaso-occlusive crisis', 'Acute chest syndrome'],
          answer: 1,
          explanation: '**Parvovirus B19** ("slapped cheek") infects erythroid precursors, stopping red cell production. With the short red cell lifespan in sickle cell disease, this causes a profound anaemia with **reticulocytopenia** (**aplastic crisis**). Splenic sequestration has a **high** reticulocyte count and an enlarging spleen.'
        },
        {
          type: 'recall',
          question: 'Which test result is typical of hereditary spherocytosis?',
          options: ['Positive direct antiglobulin test', 'Raised MCHC and reduced EMA binding', 'Heinz bodies', 'Target cells and raised HbA2', 'Low reticulocyte count'],
          answer: 1,
          explanation: 'Hereditary spherocytosis gives spherocytes with **raised MCHC**, a **negative DAT**, raised reticulocytes and **reduced eosin-5-maleimide (EMA) binding** on flow cytometry. Heinz bodies suggest G6PD deficiency; raised HbA2 suggests β-thalassaemia trait.'
        },
        {
          type: 'vignette',
          question: 'A 23-year-old man recovering from Mycoplasma pneumonia develops dark urine and painful, blue fingertips when out in the cold. Hb is 88 g/L and the DAT is positive for C3d.',
          ask: 'What is the most likely diagnosis?',
          options: ['Warm autoimmune haemolytic anaemia', 'Cold agglutinin disease', 'G6PD deficiency', 'Paroxysmal nocturnal haemoglobinuria', 'Hereditary spherocytosis'],
          answer: 1,
          explanation: '**Cold agglutinin disease** — IgM antibodies (here after *Mycoplasma*) bind red cells in the cold and fix complement. **DAT positive for C3d**, with **acrocyanosis** in cold weather. Management: keep warm and treat the cause.'
        },
        {
          type: 'recall',
          question: 'Which of these causes macrocytosis without megaloblastic change?',
          options: ['Vitamin B12 deficiency', 'Folate deficiency', 'Alcohol excess', 'Methotrexate', 'Pernicious anaemia'],
          answer: 2,
          explanation: '**Alcohol** directly causes **non-megaloblastic macrocytosis** (as do liver disease, hypothyroidism and reticulocytosis). B12/folate deficiency and methotrexate cause **megaloblastic** changes (hypersegmented neutrophils).'
        },
        {
          type: 'vignette',
          question: 'A 30-year-old woman has fatigue, recurrent infections and easy bruising. FBC shows Hb 72 g/L, WCC 1.4 × 10⁹/L and platelets 18 × 10⁹/L with low reticulocytes. No splenomegaly. Bone marrow trephine shows a markedly hypocellular marrow replaced by fat.',
          ask: 'What is the most likely diagnosis?',
          options: ['Acute myeloid leukaemia', 'Aplastic anaemia', 'Myelofibrosis', 'Vitamin B12 deficiency', 'Hypersplenism'],
          answer: 1,
          explanation: '**Aplastic anaemia**: **pancytopenia** with a **hypocellular, fatty marrow** and no infiltration or fibrosis. Treat with **immunosuppression** (ATG + ciclosporin + eltrombopag) or **haematopoietic stem cell transplant** in younger patients.'
        }
      ]
    },

    'leukaemia-lymphoma': {
      flashcards: [
        { type: 'Question', front: 'Burkitt lymphoma: translocation and histology?', back: '**t(8;14)** — **c-MYC**. Histology: **"starry sky"** appearance (macrophages among sheets of lymphocytes). Endemic (African) form: jaw mass, EBV. Very fast-growing — high risk of **tumour lysis**.' },
        { type: 'Question', front: 'Which lymphoma is the most common in adults?', back: '**Diffuse large B-cell lymphoma** — aggressive but potentially curable with **R-CHOP** (rituximab + cyclophosphamide, doxorubicin, vincristine, prednisolone).' },
        { type: 'Question', front: 'Follicular lymphoma: translocation and behaviour?', back: '**t(14;18)** — **BCL-2** overexpression (anti-apoptotic). Indolent, often widespread at diagnosis; may transform into DLBCL.' },
        { type: 'Question', front: 'Hodgkin lymphoma "B symptoms"?', back: '**Fever > 38 °C**, **drenching night sweats** and **weight loss > 10%** in 6 months. They worsen prognosis. Alcohol-induced lymph node pain is a classic (rare) feature.' },
        { type: 'Question', front: 'Hyperviscosity syndrome: causes and features?', back: 'Caused by **Waldenström macroglobulinaemia** (IgM), myeloma or very high WCC. Features: blurred vision, headache, confusion, bleeding, retinal vein engorgement. Treat with **plasmapheresis**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 10-year-old boy from Equatorial Africa has a rapidly enlarging mass in his jaw. Biopsy shows sheets of medium-sized lymphocytes with scattered pale macrophages, giving a "starry sky" pattern.',
          ask: 'Which genetic abnormality is most likely?',
          options: ['t(9;22)', 't(8;14)', 't(14;18)', 't(15;17)', 't(11;14)'],
          answer: 1,
          explanation: '**Burkitt lymphoma**: **t(8;14)** placing **c-MYC** next to the immunoglobulin heavy-chain gene. The endemic form is linked to **EBV** and malaria and often affects the jaw. It is extremely fast-growing, so give tumour lysis prophylaxis (rasburicase, fluids).'
        },
        {
          type: 'recall',
          question: 'Which translocation is characteristic of follicular lymphoma?',
          options: ['t(8;14)', 't(14;18)', 't(9;22)', 't(11;14)', 't(15;17)'],
          answer: 1,
          explanation: '**Follicular lymphoma**: **t(14;18)** causing **BCL-2** overexpression, which blocks apoptosis. **t(11;14)** = mantle cell lymphoma (cyclin D1); **t(15;17)** = APML; **t(9;22)** = CML/Ph+ ALL.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old man has blurred vision, headaches and nosebleeds. He has lymphadenopathy and splenomegaly. Fundoscopy shows dilated, tortuous retinal veins. Serum electrophoresis shows a large IgM paraprotein.',
          ask: 'What is the most urgent treatment?',
          options: ['Blood transfusion', 'Plasmapheresis', 'IV furosemide', 'High-dose aspirin', 'Radiotherapy to the spleen'],
          answer: 1,
          explanation: '**Waldenström macroglobulinaemia** (IgM paraprotein, lymphoplasmacytic lymphoma) causing **hyperviscosity syndrome**. **Plasmapheresis** rapidly lowers IgM. Avoid transfusion until viscosity is reduced, as it worsens hyperviscosity.'
        },
        {
          type: 'recall',
          question: 'What is the standard first-line regimen for diffuse large B-cell lymphoma?',
          options: ['ABVD', 'R-CHOP', 'Imatinib', 'ATRA plus arsenic', 'Hydroxycarbamide'],
          answer: 1,
          explanation: '**R-CHOP** (rituximab, cyclophosphamide, doxorubicin, vincristine, prednisolone) is standard for DLBCL. **ABVD** is used for Hodgkin lymphoma; imatinib for CML; ATRA/arsenic for APML.'
        },
        {
          type: 'vignette',
          question: 'A 66-year-old man on chemotherapy for AML has a temperature of 38.6 °C. His neutrophil count is 0.2 × 10⁹/L. He has a central line and feels unwell, with BP 98/60 mmHg.',
          ask: 'What is the most appropriate immediate action?',
          options: ['Wait for blood culture results before antibiotics', 'Give IV piperacillin–tazobactam within 1 hour after taking cultures', 'Give oral amoxicillin', 'Give G-CSF only', 'Remove the central line and observe'],
          answer: 1,
          explanation: '**Neutropenic sepsis** is an emergency. Take blood cultures (peripheral and from the line) and give empirical **IV piperacillin–tazobactam within 1 hour** ("door-to-needle"). Add vancomycin if line infection or MRSA is suspected. Do not wait for results.'
        }
      ]
    },

    'bleeding-thrombotic-disorders': {
      flashcards: [
        { type: 'Question', front: 'Immune thrombocytopenia (ITP) in adults: features and treatment?', back: 'Isolated **low platelets** with **petechiae and bruising**; other counts and film normal. Treat if bleeding or platelets < 30: **prednisolone** or **IVIG** (rapid), then TPO agonists, rituximab or splenectomy.' },
        { type: 'Question', front: 'Heparin-induced thrombocytopenia: timing and 4Ts score?', back: 'Platelet fall **> 50%** at **5–10 days** after starting heparin, with **thrombosis**. 4Ts: **T**hrombocytopenia, **T**iming, **T**hrombosis, o**T**her causes. Stop heparin and give argatroban or fondaparinux.' },
        { type: 'Question', front: 'Desmopressin (DDAVP): bleeding-disorder uses?', back: 'Releases **vWF and factor VIII** from endothelial stores. Used in **type 1 von Willebrand disease** and **mild haemophilia A**. Risk: **hyponatraemia**. Ineffective in haemophilia B.' },
        { type: 'Question', front: 'Antiphospholipid syndrome: criteria?', back: '**Thrombosis** (arterial or venous) or **pregnancy morbidity** (recurrent miscarriage, preterm birth) + persistently positive **lupus anticoagulant, anticardiolipin or anti-β2-glycoprotein I** (12 weeks apart). Long-term **warfarin**.' },
        { type: 'Question', front: 'Haemophilia B?', back: '**Factor IX deficiency**, X-linked recessive ("Christmas disease"). Clinically identical to haemophilia A: haemarthroses, muscle bleeds, prolonged APTT, normal PT. Treat with factor IX concentrate.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 28-year-old woman has a 1-week history of petechiae on her legs and gum bleeding. Platelets are 8 × 10⁹/L; Hb, WCC and the blood film are otherwise normal. She is otherwise well.',
          ask: 'What is the most appropriate initial treatment?',
          options: ['Platelet transfusion alone', 'Oral prednisolone (± IVIG)', 'Splenectomy', 'Plasma exchange', 'Observation only'],
          answer: 1,
          explanation: 'Isolated severe thrombocytopenia with a normal film suggests **immune thrombocytopenia**. With bleeding and platelets < 30, give **corticosteroids** and add **IVIG** for a rapid rise if bleeding is significant. Platelet transfusions are for life-threatening bleeding only.'
        },
        {
          type: 'recall',
          question: 'Which treatment is useful in mild haemophilia A and type 1 von Willebrand disease but not in haemophilia B?',
          options: ['Tranexamic acid', 'Desmopressin (DDAVP)', 'Vitamin K', 'Fresh frozen plasma', 'Factor IX concentrate'],
          answer: 1,
          explanation: '**Desmopressin** releases stored **vWF and factor VIII** from endothelial cells, so it helps in **type 1 vWD** and **mild haemophilia A**. It has no effect on **factor IX**. Watch for hyponatraemia (fluid restriction).'
        },
        {
          type: 'vignette',
          question: 'A 32-year-old woman has had three consecutive miscarriages before 10 weeks and a previous DVT. Lupus anticoagulant is positive on two tests 12 weeks apart.',
          ask: 'What is the recommended treatment in her next pregnancy?',
          options: ['No treatment', 'Low-dose aspirin plus prophylactic LMWH', 'Warfarin throughout pregnancy', 'Rivaroxaban', 'Prednisolone only'],
          answer: 1,
          explanation: '**Antiphospholipid syndrome** in pregnancy is managed with **low-dose aspirin + LMWH**. **Warfarin is teratogenic** (switch before 6 weeks) and **DOACs** are avoided in pregnancy and APS. Outside pregnancy, long-term warfarin is used.'
        },
        {
          type: 'recall',
          question: 'A boy has recurrent haemarthroses, a prolonged APTT and a normal PT. Factor VIII is normal. Which factor is most likely deficient?',
          options: ['Factor VII', 'Factor IX', 'Factor XII', 'Factor XIII', 'Fibrinogen'],
          answer: 1,
          explanation: 'Haemarthroses with a **prolonged APTT** and **normal factor VIII** point to **haemophilia B (factor IX deficiency)**. Factor XII deficiency prolongs APTT but does **not** cause bleeding; factor VII deficiency prolongs PT.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old man on day 7 of enoxaparin after hip surgery has a platelet count fall from 260 to 90 × 10⁹/L and a new swollen leg. Doppler confirms a DVT.',
          ask: 'What is the most appropriate management?',
          options: ['Continue enoxaparin at a higher dose', 'Stop all heparin and start a non-heparin anticoagulant (e.g. argatroban or fondaparinux)', 'Give a platelet transfusion', 'Switch to unfractionated heparin', 'Start warfarin alone immediately'],
          answer: 1,
          explanation: 'A > 50% fall in platelets at **5–10 days** with new **thrombosis** = **heparin-induced thrombocytopenia** (IgG against PF4–heparin). Stop **all heparin** and start **argatroban, fondaparinux or a DOAC**. Warfarin alone early can cause venous limb gangrene; platelet transfusion may worsen thrombosis.'
        }
      ]
    },

    'fbc-film-coag-interpretation': {
      flashcards: [
        { type: 'Question', front: 'Howell–Jolly bodies, target cells and Heinz bodies — what do they suggest?', back: '**Howell–Jolly bodies**: **hyposplenism**/splenectomy. **Target cells**: liver disease, thalassaemia, HbC, hyposplenism. **Heinz bodies** and bite cells: **G6PD deficiency** (oxidative damage).' },
        { type: 'Question', front: 'Causes of neutrophilia?', back: '**Bacterial infection**, inflammation, tissue necrosis (MI), **steroids**, pregnancy, smoking, malignancy, myeloproliferative disorders (CML).' },
        { type: 'Question', front: 'Causes of lymphocytosis?', back: '**Viral infections** (EBV, CMV), **pertussis**, TB, **chronic lymphocytic leukaemia**, other lymphoproliferative disorders, post-splenectomy.' },
        { type: 'Question', front: 'Acute haemolytic transfusion reaction: cause and features?', back: '**ABO incompatibility** (usually clerical error). Within minutes: fever, rigors, **loin pain**, hypotension, haemoglobinuria, DIC. **Stop the transfusion**, keep the line open with saline, and check the patient/unit ID.' },
        { type: 'Question', front: 'What is a leucoerythroblastic film?', back: '**Nucleated red cells** and **immature white cells** (myelocytes) in the blood. It suggests **marrow infiltration** (metastases, myelofibrosis, leukaemia) or severe stress (sepsis, haemorrhage).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 40-year-old woman had a splenectomy after a car accident 2 years ago. Her blood film is reviewed during a routine check.',
          ask: 'Which finding is expected on the film?',
          options: ['Spherocytes', 'Howell–Jolly bodies', 'Smudge cells', 'Auer rods', 'Schistocytes only'],
          answer: 1,
          explanation: '**Howell–Jolly bodies** (nuclear remnants) are normally removed by the spleen. They appear after **splenectomy** or in **functional hyposplenism** (sickle cell disease, coeliac disease). Target cells and a raised platelet count may also be seen.'
        },
        {
          type: 'recall',
          question: 'Which blood film finding suggests G6PD deficiency haemolysis?',
          options: ['Auer rods', 'Bite cells and Heinz bodies', 'Tear-drop cells', 'Rouleaux', 'Hypersegmented neutrophils'],
          answer: 1,
          explanation: 'In **G6PD deficiency**, oxidant stress causes Hb to precipitate as **Heinz bodies**, which the spleen removes, leaving **bite cells**. Triggers: fava beans, primaquine, dapsone, sulfonamides and infections.'
        },
        {
          type: 'vignette',
          question: 'A 65-year-old woman with known breast cancer has fatigue and back pain. FBC shows Hb 92 g/L and platelets 110 × 10⁹/L. The blood film shows nucleated red cells, myelocytes and tear-drop cells.',
          ask: 'What is the most likely explanation?',
          options: ['Iron deficiency', 'Bone marrow infiltration by metastatic cancer', 'Vitamin B12 deficiency', 'Autoimmune haemolysis', 'Hypersplenism'],
          answer: 1,
          explanation: 'A **leucoerythroblastic film** (nucleated red cells + immature granulocytes), often with tear-drop cells, suggests **marrow infiltration**. With breast cancer and back pain, **bone metastases** are most likely. Confirm with imaging ± marrow biopsy.'
        },
        {
          type: 'recall',
          question: 'What do rouleaux on a blood film most often indicate?',
          options: ['Iron deficiency', 'High plasma proteins, such as a paraprotein in myeloma', 'Hyposplenism', 'Lead poisoning', 'Liver disease'],
          answer: 1,
          explanation: '**Rouleaux** (stacked red cells) form when **plasma proteins** (immunoglobulins, fibrinogen) are raised, as in **multiple myeloma**, chronic inflammation and infection. The **ESR** is high.'
        },
        {
          type: 'vignette',
          question: 'Ten minutes after starting a red cell transfusion, a 55-year-old man develops fever, rigors, loin pain and a BP of 80/40 mmHg. His urine turns red.',
          ask: 'What is the most likely cause?',
          options: ['Febrile non-haemolytic reaction', 'ABO-incompatible acute haemolytic transfusion reaction', 'TACO', 'Delayed haemolytic reaction', 'Mild allergic reaction'],
          answer: 1,
          explanation: 'Rapid onset of fever, **loin pain**, **hypotension** and **haemoglobinuria** = **acute haemolytic reaction**, usually from **ABO incompatibility** due to an identification error. Stop the transfusion, resuscitate, check IDs, send bloods (DAT, haemolysis screen) and report it.'
        }
      ]
    }

  });
})();
