/* MhnD MedHub — Musculoskeletal: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('musculoskeletal', {

    'brachial-plexus-nerve-injuries': {
      flashcards: [
        { type: 'Question', front: 'Klumpke palsy: roots, cause and features?', back: '**C8–T1** (lower trunk), from **traction of an abducted arm** (grabbing a branch, breech delivery). **Claw hand** with loss of all intrinsic hand muscles; may include **Horner syndrome** (T1 sympathetic fibres).' },
        { type: 'Question', front: 'Carpal tunnel syndrome: features and tests?', back: '**Median nerve** compression: night-time tingling in the thumb, index, middle and half of the ring finger, **thenar wasting**. Tests: **Phalen** (wrist flexion) and **Tinel** (tapping). Associations: pregnancy, hypothyroidism, RA, acromegaly, diabetes.' },
        { type: 'Question', front: 'Cubital tunnel syndrome?', back: '**Ulnar nerve** compression at the elbow: tingling in the **little and half the ring finger**, weakness of intrinsic hand muscles and **clawing** (less than in a wrist lesion — the "ulnar paradox").' },
        { type: 'Question', front: 'Which nerve supplies the deltoid and the "regimental badge" area?', back: 'The **axillary nerve (C5–C6)**, which winds around the **surgical neck of the humerus**. Injury → loss of shoulder abduction (15–90°) and numbness over the lateral upper arm.' },
        { type: 'Question', front: 'Musculocutaneous nerve: what does it supply?', back: '**Biceps, brachialis and coracobrachialis** (elbow flexion and supination). Its sensory end is the **lateral cutaneous nerve of the forearm**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 45-year-old pregnant woman at 30 weeks wakes at night with tingling in her right thumb, index and middle fingers. She shakes her hand to relieve it. Tapping over the volar wrist reproduces the symptoms.',
          ask: 'Which nerve is compressed, and where?',
          options: ['Ulnar nerve at Guyon canal', 'Median nerve in the carpal tunnel', 'Radial nerve at the spiral groove', 'Median nerve at the pronator teres', 'Superficial radial nerve at the wrist'],
          answer: 1,
          explanation: '**Carpal tunnel syndrome**: compression of the **median nerve** under the flexor retinaculum. Night symptoms, a positive **Tinel** sign and pregnancy-related fluid retention are typical. It often resolves after delivery; splints help.'
        },
        {
          type: 'recall',
          question: 'A climber grabs a tree branch during a fall. He now has a claw hand and a drooping eyelid with a small pupil on the same side. Which roots are injured?',
          options: ['C5–C6', 'C6–C7', 'C7 only', 'C8–T1', 'T2–T4'],
          answer: 3,
          explanation: '**Klumpke palsy** — injury to the **lower trunk (C8–T1)** from forced **abduction** of the arm. It causes a **claw hand** and, if T1 sympathetic fibres are damaged, **Horner syndrome**.'
        },
        {
          type: 'vignette',
          question: 'A 30-year-old man who leans on his elbows at work has numbness of the little finger and half of the ring finger, and difficulty crossing his fingers. Tinel sign is positive behind the medial epicondyle.',
          ask: 'What is the most likely diagnosis?',
          options: ['Carpal tunnel syndrome', 'Cubital tunnel syndrome', 'C6 radiculopathy', 'Radial tunnel syndrome', 'Thoracic outlet syndrome'],
          answer: 1,
          explanation: '**Ulnar nerve** compression at the **elbow (cubital tunnel)** causes sensory loss in the ulnar 1½ fingers and weakness of the interossei. Avoid prolonged elbow flexion and pressure; surgery if severe.'
        },
        {
          type: 'recall',
          question: 'Which nerve is at risk in a fracture of the surgical neck of the humerus?',
          options: ['Radial nerve', 'Axillary nerve', 'Musculocutaneous nerve', 'Ulnar nerve', 'Median nerve'],
          answer: 1,
          explanation: 'The **axillary nerve** (with the posterior circumflex humeral artery) winds around the **surgical neck**. Injury → **deltoid weakness** (loss of abduction) and numbness over the **regimental badge** area.'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old man cannot flex his elbow strongly or supinate his forearm after a deep laceration in the anterior arm. He also has numbness along the lateral forearm.',
          ask: 'Which nerve has been injured?',
          options: ['Radial nerve', 'Median nerve', 'Musculocutaneous nerve', 'Axillary nerve', 'Ulnar nerve'],
          answer: 2,
          explanation: 'The **musculocutaneous nerve** supplies **biceps, brachialis and coracobrachialis**, and ends as the **lateral cutaneous nerve of the forearm**. Brachioradialis (radial nerve) allows some weak elbow flexion to remain.'
        }
      ]
    },

    'muscle-contraction-bone-remodelling': {
      flashcards: [
        { type: 'Question', front: 'What is the role of ATP in the cross-bridge cycle?', back: 'ATP binding **releases myosin from actin**; ATP hydrolysis **re-cocks the myosin head**. Without ATP, myosin stays bound to actin — **rigor**.' },
        { type: 'Question', front: 'Osteoblasts vs osteoclasts?', back: '**Osteoblasts** (mesenchymal origin) build bone; marker = **ALP**. **Osteoclasts** (monocyte/macrophage lineage, multinucleated) resorb bone using acid and cathepsin K; activated by **RANKL**, inhibited by **OPG** and calcitonin.' },
        { type: 'Question', front: 'Osteomalacia: biochemistry?', back: '**Low or normal calcium**, **low phosphate**, **raised ALP**, **raised PTH**, low 25-OH vitamin D. X-ray: **Looser zones** (pseudofractures). In children it is rickets.' },
        { type: 'Question', front: 'Paget disease of bone: biochemistry and features?', back: 'Disordered remodelling: **isolated very high ALP**, normal calcium and phosphate. Bone pain, bowing, enlarged skull, deafness, high-output heart failure, risk of **osteosarcoma**. Treat with **bisphosphonates**.' },
        { type: 'Question', front: 'Smooth vs skeletal muscle — how does Ca²⁺ trigger contraction?', back: '**Skeletal**: Ca²⁺ binds **troponin C**. **Smooth**: Ca²⁺ binds **calmodulin**, which activates **myosin light-chain kinase**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 72-year-old man has deep bone pain in his pelvis and an enlarging skull. He has new hearing loss. Bloods: calcium 2.35 mmol/L, phosphate 1.1 mmol/L, ALP 890 U/L. X-ray shows a thickened, sclerotic pelvis with coarse trabeculae.',
          ask: 'What is the most likely diagnosis?',
          options: ['Osteomalacia', 'Paget disease of bone', 'Primary hyperparathyroidism', 'Multiple myeloma', 'Osteoporosis'],
          answer: 1,
          explanation: '**Paget disease**: **isolated, markedly raised ALP** with normal calcium and phosphate, bone pain, skull enlargement and deafness (cochlear involvement or nerve compression). Treat symptomatic disease with a **bisphosphonate** (zoledronate).'
        },
        {
          type: 'recall',
          question: 'In smooth muscle, which protein does Ca²⁺ bind to start contraction?',
          options: ['Troponin C', 'Calmodulin', 'Tropomyosin', 'Titin', 'Nebulin'],
          answer: 1,
          explanation: 'In **smooth muscle**, Ca²⁺ binds **calmodulin**, activating **myosin light-chain kinase**, which phosphorylates myosin. Skeletal and cardiac muscle use **troponin C**.'
        },
        {
          type: 'vignette',
          question: 'A 40-year-old woman who wears full-body covering and rarely goes outdoors has diffuse bone pain and a waddling gait. Calcium is 2.08 mmol/L, phosphate low, ALP raised, PTH raised and 25-OH vitamin D very low. X-ray shows Looser zones in the femoral neck.',
          ask: 'What is the most likely diagnosis?',
          options: ['Osteoporosis', 'Osteomalacia', 'Paget disease', 'Primary hyperparathyroidism', 'Hypoparathyroidism'],
          answer: 1,
          explanation: '**Osteomalacia** from **vitamin D deficiency** (little sunlight): bone pain, **proximal myopathy** (waddling gait), low calcium/phosphate, raised ALP and **secondary hyperparathyroidism**. **Looser zones** are pseudofractures. Treat with vitamin D and calcium.'
        },
        {
          type: 'recall',
          question: 'Which cell type secretes osteoprotegerin (OPG), a decoy receptor that inhibits bone resorption?',
          options: ['Osteoclasts', 'Osteoblasts', 'Chondrocytes', 'Macrophages', 'Parathyroid chief cells'],
          answer: 1,
          explanation: '**Osteoblasts** produce both **RANKL** (activates osteoclasts) and **OPG** (a decoy receptor that binds RANKL and blocks it). The RANKL:OPG ratio controls bone resorption.'
        },
        {
          type: 'vignette',
          question: 'A 20-year-old man has muscle cramps and stiffness after exercise. Forearm ischaemic exercise testing shows no rise in lactate. He occasionally has red-brown urine after intense exertion.',
          ask: 'Which enzyme is most likely deficient?',
          options: ['Glucose-6-phosphatase', 'Muscle glycogen phosphorylase (myophosphorylase)', 'Acid maltase', 'Carnitine palmitoyltransferase', 'Creatine kinase'],
          answer: 1,
          explanation: '**McArdle disease** (glycogen storage disease type V): deficiency of **muscle glycogen phosphorylase** prevents glycogen breakdown, so muscle cannot make lactate during exercise. It causes cramps, **myoglobinuria** and a "second-wind" phenomenon.'
        }
      ]
    },

    'osteoarthritis-rheumatoid-arthritis': {
      flashcards: [
        { type: 'Question', front: 'Hand deformities in rheumatoid arthritis?', back: '**Ulnar deviation** at the MCPs, **swan-neck** (PIP hyperextension, DIP flexion), **boutonnière** (PIP flexion, DIP hyperextension), **Z-thumb**, and tendon rupture. Rheumatoid nodules at the elbows.' },
        { type: 'Question', front: 'Extra-articular features of rheumatoid arthritis?', back: '**Lungs**: interstitial lung disease, nodules, effusions. **Eyes**: episcleritis, scleritis, **keratoconjunctivitis sicca**. **Felty syndrome** (RA + splenomegaly + neutropenia). Vasculitis, anaemia, increased cardiovascular risk.' },
        { type: 'Question', front: 'What is the DAS28 score?', back: 'A measure of **RA disease activity** using **28 joint counts** (tender and swollen), **ESR or CRP**, and a patient global assessment. **> 5.1** = high activity; **< 2.6** = remission.' },
        { type: 'Question', front: 'Methotrexate: key side effects and monitoring?', back: '**Myelosuppression**, **hepatotoxicity**, **pneumonitis**, mouth ulcers, teratogenic. Give **weekly** with **folic acid** on another day. Monitor FBC, LFTs and U&Es. Avoid **trimethoprim** (marrow toxicity).' },
        { type: 'Question', front: 'Which joints does osteoarthritis typically affect?', back: '**Weight-bearing joints** (knees, hips), the **DIPs and PIPs** of the hands, the **1st CMC (base of thumb)** and the cervical/lumbar spine. The MCPs and wrists are usually spared.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 60-year-old woman with long-standing RA has recurrent infections. Examination shows splenomegaly. FBC shows a neutrophil count of 0.8 × 10⁹/L.',
          ask: 'What is the most likely diagnosis?',
          options: ['Chronic myeloid leukaemia', 'Felty syndrome', 'Methotrexate toxicity only', 'Sjögren syndrome', 'Still disease'],
          answer: 1,
          explanation: '**Felty syndrome** = **RA + splenomegaly + neutropenia**, typically in long-standing seropositive disease. It increases the risk of infections. Treatment targets the RA (e.g. methotrexate, rituximab).'
        },
        {
          type: 'recall',
          question: 'Which antibiotic must be avoided in a patient taking methotrexate because of severe bone marrow suppression?',
          options: ['Amoxicillin', 'Trimethoprim', 'Doxycycline', 'Clarithromycin', 'Nitrofurantoin'],
          answer: 1,
          explanation: '**Trimethoprim** (and co-trimoxazole) is also an **antifolate**, so combined with methotrexate it can cause **life-threatening pancytopenia**. NSAIDs and PPIs can also reduce methotrexate excretion.'
        },
        {
          type: 'vignette',
          question: 'A 62-year-old man has pain at the base of his right thumb when gripping and opening jars. Examination shows squaring of the thumb base. X-ray shows joint space narrowing and osteophytes at the first carpometacarpal joint.',
          ask: 'What is the most likely diagnosis?',
          options: ['Rheumatoid arthritis', 'Osteoarthritis', 'De Quervain tenosynovitis', 'Gout', 'Psoriatic arthritis'],
          answer: 1,
          explanation: '**First CMC joint osteoarthritis** is very common and gives a **"squared" thumb base**. De Quervain tenosynovitis causes pain over the radial styloid with a positive **Finkelstein test**, without joint changes on X-ray.'
        },
        {
          type: 'recall',
          question: 'Which deformity of the finger shows hyperextension at the PIP joint and flexion at the DIP joint?',
          options: ['Boutonnière deformity', 'Swan-neck deformity', 'Mallet finger', 'Z-thumb', 'Trigger finger'],
          answer: 1,
          explanation: '**Swan-neck**: PIP **hyperextension** with DIP **flexion**. **Boutonnière** is the opposite (PIP flexion, DIP hyperextension). Both are typical of **rheumatoid arthritis**.'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old man on methotrexate for RA develops a dry cough, fever and breathlessness over 2 weeks. CXR shows bilateral interstitial infiltrates. Infection screen is negative.',
          ask: 'What is the most likely diagnosis and immediate action?',
          options: ['Pneumocystis pneumonia — co-trimoxazole and continue methotrexate', 'Methotrexate pneumonitis — stop methotrexate and give steroids', 'RA nodules — no action', 'Heart failure — diuretics', 'Pulmonary embolism — anticoagulate'],
          answer: 1,
          explanation: '**Methotrexate pneumonitis** is a hypersensitivity reaction causing cough, fever and **interstitial infiltrates**, usually in the first year. **Stop methotrexate**, exclude infection, and give **corticosteroids**. Do not rechallenge.'
        }
      ]
    },

    'gout-crystal-arthropathy': {
      flashcards: [
        { type: 'Question', front: 'Classic site and triggers of an acute gout attack?', back: '**First MTP joint** (podagra). Triggers: alcohol (especially beer), red meat/seafood, fructose drinks, dehydration, surgery, **diuretics**, starting urate-lowering therapy.' },
        { type: 'Question', front: 'What is a tophus?', back: 'A deposit of **monosodium urate crystals** in soft tissue — ear helix, elbows, fingers, Achilles tendon — in chronic gout. X-ray: **punched-out erosions with overhanging edges**.' },
        { type: 'Question', front: 'Febuxostat — mechanism and caution?', back: 'A non-purine **xanthine oxidase inhibitor**, second-line when allopurinol is not tolerated. Caution in established **cardiovascular disease** (CARES trial: higher CV death).' },
        { type: 'Question', front: 'Why give colchicine or an NSAID when starting allopurinol?', back: 'Starting urate-lowering therapy can **mobilise crystals** and trigger flares. Give **prophylactic colchicine** (or NSAID) for **3–6 months**.' },
        { type: 'Question', front: 'Pseudogout: risk factors?', back: 'Older age, **haemochromatosis**, **hyperparathyroidism**, **hypomagnesaemia**, hypophosphataemia, hypothyroidism. X-ray shows **chondrocalcinosis**. Knees and wrists are commonly affected.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old man has firm, chalky nodules on the helix of his ear and over his elbows. X-rays of his feet show punched-out erosions with overhanging sclerotic edges.',
          ask: 'What is the most likely diagnosis?',
          options: ['Rheumatoid arthritis', 'Chronic tophaceous gout', 'Psoriatic arthritis', 'Osteoarthritis', 'Sarcoidosis'],
          answer: 1,
          explanation: '**Tophi** (urate deposits) on the ear and elbows with **"rat-bite" erosions with overhanging edges** = **chronic tophaceous gout**. Start long-term **urate-lowering therapy** targeting urate < 300 µmol/L.'
        },
        {
          type: 'recall',
          question: 'Which antihypertensive also modestly lowers serum urate and may be preferred in patients with gout?',
          options: ['Bendroflumethiazide', 'Losartan', 'Furosemide', 'Bisoprolol', 'Ramipril'],
          answer: 1,
          explanation: '**Losartan** has a **uricosuric** effect. **Thiazide and loop diuretics** raise urate and can precipitate gout. Amlodipine is also urate-neutral to helpful.'
        },
        {
          type: 'vignette',
          question: 'A 52-year-old man with known gout and ischaemic heart disease (previous MI) cannot tolerate allopurinol because of a rash. His urate remains high.',
          ask: 'Which point is most important when considering febuxostat?',
          options: ['It must be avoided in all men', 'It may increase cardiovascular death in patients with established cardiovascular disease', 'It is a uricosuric drug', 'It cannot be given with colchicine', 'It is only used for acute flares'],
          answer: 1,
          explanation: '**Febuxostat** is a xanthine oxidase inhibitor. The **CARES** trial found higher cardiovascular mortality versus allopurinol in patients with **established CV disease**, so use it with caution; alternatives include uricosurics (e.g. benzbromarone where available).'
        },
        {
          type: 'recall',
          question: 'Which condition is a recognised risk factor for calcium pyrophosphate deposition (pseudogout) in a younger patient?',
          options: ['Hypercalciuria', 'Hereditary haemochromatosis', 'Hypercholesterolaemia', 'Asthma', 'Coeliac disease'],
          answer: 1,
          explanation: 'Pseudogout in a patient **under 55** should prompt a search for metabolic causes: **haemochromatosis**, **hyperparathyroidism**, **hypomagnesaemia** and hypophosphataemia.'
        },
        {
          type: 'vignette',
          question: 'A 65-year-old woman with CKD stage 4 (eGFR 22) has an acute gout flare in her knee. She also has a history of peptic ulcer disease.',
          ask: 'What is the most appropriate treatment for the flare?',
          options: ['High-dose naproxen', 'Full-dose colchicine', 'Intra-articular corticosteroid injection (after excluding infection)', 'Start allopurinol 300 mg now', 'Aspirin'],
          answer: 2,
          explanation: 'NSAIDs are contraindicated (CKD, peptic ulcer), and **colchicine** accumulates in severe CKD (toxicity). An **intra-articular steroid** (after excluding septic arthritis) or a short course of **oral prednisolone** is safest. Don\'t start allopurinol during a flare.'
        }
      ]
    },

    'osteoporosis': {
      flashcards: [
        { type: 'Question', front: 'What is FRAX?', back: 'A tool that estimates the **10-year probability** of a **hip fracture** and a **major osteoporotic fracture**, using age, sex, BMI, risk factors and (optionally) femoral neck BMD. Guides who needs DEXA or treatment.' },
        { type: 'Question', front: 'Secondary causes of osteoporosis?', back: '**Glucocorticoids**, hypogonadism/early menopause, **hyperthyroidism**, **hyperparathyroidism**, Cushing, **coeliac disease** and malabsorption, RA, alcohol, smoking, low BMI, myeloma, drugs (aromatase inhibitors, PPIs, antiepileptics).' },
        { type: 'Question', front: 'Denosumab — mechanism and important caution?', back: 'A **monoclonal antibody against RANKL**, given every **6 months** subcutaneously. Stopping it causes **rebound bone loss and multiple vertebral fractures**, so follow with a bisphosphonate.' },
        { type: 'Question', front: 'Which anabolic drugs build bone in severe osteoporosis?', back: '**Teriparatide** (PTH analogue, daily injection, max 2 years) and **romosozumab** (anti-sclerostin). Used for severe or vertebral osteoporosis.' },
        { type: 'Question', front: 'When should bone protection be started with long-term steroids?', back: 'When taking **prednisolone ≥ 7.5 mg/day for ≥ 3 months**, start bone protection (bisphosphonate) immediately in those ≥ 65 or with a fragility fracture; otherwise assess with DEXA/FRAX.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 68-year-old woman has been on denosumab for 5 years. She stops it without telling anyone. Eight months later she presents with severe back pain, and MRI shows multiple new vertebral fractures.',
          ask: 'What is the mechanism?',
          options: ['Osteonecrosis of the spine', 'Rebound increase in osteoclast activity after stopping RANKL inhibition', 'Atypical femoral fracture', 'Hypercalcaemia from denosumab', 'Vitamin D toxicity'],
          answer: 1,
          explanation: 'Denosumab\'s effect is **reversible**. Stopping it leads to a **rebound surge in bone turnover** and **multiple vertebral fractures**. Always plan a transition to a **bisphosphonate** (e.g. zoledronate) when stopping.'
        },
        {
          type: 'recall',
          question: 'Which drug is an anabolic (bone-forming) agent for osteoporosis?',
          options: ['Alendronate', 'Raloxifene', 'Teriparatide', 'Denosumab', 'Calcitriol'],
          answer: 2,
          explanation: '**Teriparatide** (recombinant PTH 1–34) given **intermittently** stimulates osteoblasts and **builds bone**. Bisphosphonates and denosumab are **anti-resorptive**. Raloxifene is a SERM.'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old man with rheumatoid arthritis is starting prednisolone 10 mg daily, expected for at least 6 months. He has no fractures.',
          ask: 'What is the most appropriate bone-protection plan?',
          options: ['No action', 'Bone protection with a bisphosphonate (and calcium/vitamin D), guided by fracture risk assessment', 'Wait until he has a fracture', 'Hormone replacement therapy', 'Calcitonin nasal spray'],
          answer: 1,
          explanation: '**Glucocorticoid-induced osteoporosis** begins early. With **≥ 7.5 mg prednisolone for ≥ 3 months**, assess risk (FRAX adjusted for steroid dose) and give a **bisphosphonate** plus calcium and vitamin D if risk is high. Use the lowest effective steroid dose.'
        },
        {
          type: 'recall',
          question: 'Which disease screening is recommended as part of the work-up for osteoporosis in a young man?',
          options: ['Coeliac serology, testosterone, TFTs, PTH and myeloma screen', 'No investigations needed', 'Only a lipid profile', 'Only a chest X-ray', 'Only urine dipstick'],
          answer: 0,
          explanation: 'Osteoporosis in a **man** or a younger patient needs a search for **secondary causes**: testosterone (hypogonadism), **coeliac disease**, thyroid, **PTH**, vitamin D, liver/renal function and a **myeloma screen**.'
        },
        {
          type: 'vignette',
          question: 'A 75-year-old woman falls from standing and fractures her distal radius. FRAX shows a high 10-year risk of a major osteoporotic fracture. She cannot remain upright for 30 minutes and has severe reflux.',
          ask: 'Which treatment is most appropriate?',
          options: ['Oral alendronate weekly', 'IV zoledronic acid once yearly', 'No treatment', 'Calcium alone', 'Oral risedronate daily'],
          answer: 1,
          explanation: 'Oral bisphosphonates require the patient to **stay upright for 30 minutes** and are poorly tolerated with **upper GI disease**. **IV zoledronic acid** once a year avoids this. Check renal function, calcium and vitamin D before the infusion.'
        }
      ]
    },

    'msk-exam-knee': {
      flashcards: [
        { type: 'Question', front: 'McMurray test — what does it detect?', back: 'A **meniscal tear**. Flex the knee, then rotate the tibia and extend it; a painful **click or clunk** suggests a tear. **Thessaly test** is an alternative with better accuracy.' },
        { type: 'Question', front: 'Posterior drawer test and posterior sag sign?', back: 'Detect a **posterior cruciate ligament (PCL)** tear. The tibia sags back when the knee is flexed to 90°. Typical mechanism: **dashboard injury** (blow to the front of the flexed knee).' },
        { type: 'Question', front: 'How do you test the collateral ligaments of the knee?', back: '**Valgus stress** (pushing the knee inwards) tests the **MCL**; **varus stress** tests the **LCL**. Test at **30° of flexion** to isolate the ligament, and in full extension (laxity in extension suggests cruciate injury too).' },
        { type: 'Question', front: 'Osgood–Schlatter disease?', back: '**Traction apophysitis** of the **tibial tuberosity** in active adolescents (especially boys). Pain and a tender lump below the patella, worse with running and kneeling. Self-limiting.' },
        { type: 'Question', front: 'Prepatellar vs infrapatellar bursitis?', back: '**Prepatellar** ("**housemaid\'s knee**"): kneeling forward on the patella. **Infrapatellar** ("**clergyman\'s knee**"): kneeling upright. Aspirate if septic bursitis is suspected (often *S. aureus*).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 13-year-old boy who plays football has pain and a tender bony lump just below his kneecap. The pain is worse after running and kneeling. X-ray shows fragmentation of the tibial tuberosity.',
          ask: 'What is the most likely diagnosis?',
          options: ['Osteosarcoma', 'Osgood–Schlatter disease', 'Patellar dislocation', 'Septic arthritis', 'Slipped capital femoral epiphysis'],
          answer: 1,
          explanation: '**Osgood–Schlatter disease** is a traction apophysitis of the **tibial tuberosity** from repeated quadriceps pull in growing adolescents. Management: rest, ice, analgesia and activity modification; it resolves when growth plates close.'
        },
        {
          type: 'recall',
          question: 'A car passenger hits his flexed knee on the dashboard. On examination the tibia sags backwards at 90° of knee flexion. Which ligament is torn?',
          options: ['Anterior cruciate ligament', 'Posterior cruciate ligament', 'Medial collateral ligament', 'Lateral collateral ligament', 'Patellar ligament'],
          answer: 1,
          explanation: 'A **dashboard injury** drives the tibia backwards, tearing the **PCL**. The **posterior sag sign** and a positive **posterior drawer test** confirm it.'
        },
        {
          type: 'vignette',
          question: 'A 40-year-old carpet fitter has a painful, warm, fluctuant swelling directly over the front of his kneecap. He can bend the knee fully without much pain. He has a low-grade fever.',
          ask: 'What is the most likely diagnosis and next step?',
          options: ['Septic arthritis — urgent washout', 'Prepatellar bursitis (possibly septic) — aspirate the bursa', 'Baker cyst — ultrasound', 'Patellar tendon rupture — surgery', 'Osteoarthritis — physiotherapy'],
          answer: 1,
          explanation: 'Swelling **over** the patella with preserved knee movement suggests **prepatellar bursitis** ("housemaid\'s knee") from kneeling. Fever and warmth raise concern for **septic bursitis** (usually *S. aureus*) — **aspirate** for Gram stain and culture. Septic arthritis restricts all joint movement.'
        },
        {
          type: 'recall',
          question: 'Which knee examination test assesses the medial collateral ligament?',
          options: ['Lachman test', 'Valgus stress test at 30° flexion', 'Varus stress test', 'Posterior drawer test', 'Patellar apprehension test'],
          answer: 1,
          explanation: 'A **valgus stress** at **30° of flexion** tests the **MCL**. Varus stress tests the LCL; Lachman tests the ACL; the posterior drawer tests the PCL; patellar apprehension suggests patellar instability.'
        },
        {
          type: 'vignette',
          question: 'A 68-year-old woman with knee osteoarthritis has a soft swelling at the back of her knee. Today, after walking, she developed sudden calf pain and swelling.',
          ask: 'Which condition must be excluded first?',
          options: ['Septic arthritis of the knee', 'Deep vein thrombosis', 'Achilles tendon rupture', 'Gout', 'Popliteal artery aneurysm rupture'],
          answer: 1,
          explanation: 'A **ruptured Baker (popliteal) cyst** can mimic a **DVT** ("pseudothrombophlebitis"). Because the two can coexist and DVT is dangerous, a **Doppler ultrasound** should be done to exclude DVT.'
        }
      ]
    }

  });
})();
