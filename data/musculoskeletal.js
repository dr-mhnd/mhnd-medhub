/* MhnD MedHub — Musculoskeletal System (bones, joints & muscles) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'musculoskeletal',
    name: 'Musculoskeletal System',
    organ: 'Bones, Joints & Muscles',
    icon: 'bone',
    description: 'Brachial plexus and nerve injuries, muscle and bone physiology, arthritis, gout, osteoporosis and joint examination.',
    tags: ['bone', 'joint', 'muscle', 'orthopaedics', 'rheumatology', 'arthritis', 'msk', 'nerve injury', 'fracture'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'brachial-plexus-nerve-injuries',
            title: 'Brachial Plexus & Upper-Limb Nerve Injuries',
            subtitle: 'Roots to branches, Erb and Klumpke palsies, and the classic nerve lesions',
            keywords: ['brachial plexus', 'erb palsy', 'klumpke', 'radial nerve', 'wrist drop', 'median nerve', 'carpal tunnel', 'ulnar nerve', 'claw hand', 'axillary nerve', 'long thoracic', 'winged scapula', 'musculocutaneous', 'humerus fracture'],
            summary: {
              overview: 'The **brachial plexus (C5–T1)** supplies the entire upper limb. Each terminal nerve has a **typical injury site** (often a fracture or compression point) and a **recognisable deformity**, so anatomy maps directly onto clinical examination.',
              sections: [
                {
                  heading: 'Plexus organisation',
                  points: [
                    '**R**oots (C5–T1) → **T**runks (upper, middle, lower) → **D**ivisions → **C**ords (lateral, posterior, medial) → **B**ranches ("Randy Travis Drinks Cold Beer").',
                    'Five terminal branches: **musculocutaneous**, **axillary**, **radial** (posterior cord), **median** (lateral + medial cords), **ulnar** (medial cord).',
                    '**Erb palsy (C5–C6, upper trunk):** traction (shoulder dystocia, falls on the shoulder) → "**waiter\'s tip**" (adducted, internally rotated arm, extended elbow, pronated forearm).',
                    '**Klumpke palsy (C8–T1, lower trunk):** sudden upward pull of the arm, Pancoast tumour, cervical rib → **claw hand** (all intrinsics) ± **Horner syndrome**.'
                  ]
                },
                {
                  heading: 'Terminal nerve lesions',
                  points: [
                    '**Axillary (C5–6):** surgical neck of humerus fracture / anterior shoulder dislocation → weak **deltoid** abduction, numb "**regimental badge**" patch.',
                    '**Radial (C5–T1):** **midshaft humerus fracture** (spiral groove), "Saturday night palsy" → **wrist drop**, numb dorsal first web space.',
                    '**Median (C5–T1):** **carpal tunnel** (wrist) → thenar wasting, numb lateral 3½ fingers; supracondylar fracture (proximal) → "**hand of benediction**" when making a fist.',
                    '**Ulnar (C8–T1):** **medial epicondyle** / cubital tunnel or wrist → **claw hand** (4th–5th fingers), interossei wasting, **Froment sign**, numb medial 1½ fingers.',
                    '**Long thoracic (C5–7):** mastectomy/axillary surgery → **winged scapula** (serratus anterior).'
                  ]
                }
              ],
              pearls: [
                '**Ulnar paradox:** a more **proximal** ulnar lesion (elbow) causes **less** clawing, because FDP to the ring and little fingers is also paralysed.',
                'Carpal tunnel spares the skin over the thenar eminence — the **palmar cutaneous branch** passes superficial to the retinaculum.',
                'Always document **distal neurovascular status** before and after reducing a fracture or dislocation.'
              ],
              redFlags: [
                'Supracondylar humeral fracture in a child with a pale, pulseless hand → **brachial artery injury** — emergency reduction.',
                'Arm pain + Horner syndrome in a smoker → **Pancoast tumour** — image the lung apex.',
                'Forearm pain out of proportion after a fracture, worse with passive stretch → **compartment syndrome**.'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Apley & Solomon\'s System of Orthopaedics and Trauma', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Nerve damaged in midshaft humerus fracture, and the deficit?', back: '**Radial nerve** (spiral groove) → **wrist drop** and sensory loss over the dorsal first web space.' },
              { type: 'Question', front: 'Erb palsy: roots and posture?', back: '**C5–C6** (upper trunk) → "**waiter\'s tip**": arm adducted and internally rotated, elbow extended, forearm pronated.' },
              { type: 'Question', front: 'Nerve injured in anterior shoulder dislocation?', back: '**Axillary nerve** → deltoid weakness and numbness over the "**regimental badge**" area.' },
              { type: 'Term', front: 'Froment sign', back: 'Flexion of the thumb IP joint when gripping paper between thumb and index finger → weak **adductor pollicis** → **ulnar nerve** lesion.' },
              { type: 'Question', front: 'Cause and sign of a winged scapula?', back: '**Long thoracic nerve** injury (e.g. axillary node clearance) → **serratus anterior** paralysis.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 30-year-old man falls off a motorbike and sustains a spiral fracture of the midshaft of the humerus.',
                ask: 'Which deficit is most likely?',
                options: ['Inability to abduct the shoulder', 'Wrist drop', 'Claw hand of the ring and little fingers', 'Thenar wasting', 'Winged scapula'],
                answer: 1,
                explanation: 'The **radial nerve** runs in the **spiral (radial) groove** of the humerus and is injured in midshaft fractures → weak wrist and finger extensors → **wrist drop**, with sensory loss over the dorsal first web space. Most of these neuropraxias recover spontaneously.'
              },
              {
                type: 'vignette',
                question: 'A newborn delivered after shoulder dystocia holds the right arm adducted and internally rotated, with the elbow extended and the forearm pronated. The grasp reflex is present.',
                ask: 'Which part of the brachial plexus is injured?',
                options: ['Lower trunk (C8–T1)', 'Upper trunk (C5–C6)', 'Posterior cord', 'Medial cord', 'Long thoracic nerve'],
                answer: 1,
                explanation: 'This is **Erb palsy** — traction on the **upper trunk (C5–C6)** — giving the "**waiter\'s tip**" posture (loss of deltoid, supraspinatus, infraspinatus, biceps). The intact grasp shows that C8–T1 (hand muscles) are spared. Most infants recover with physiotherapy.'
              },
              {
                type: 'vignette',
                question: 'A 50-year-old woman has nocturnal tingling of the thumb, index and middle fingers, relieved by shaking her hand. There is thenar wasting; Phalen test is positive. Sensation over the thenar eminence is normal.',
                ask: 'Why is sensation over the thenar eminence preserved?',
                options: ['It is supplied by the radial nerve', 'The palmar cutaneous branch of the median nerve passes superficial to the flexor retinaculum', 'It is supplied by the ulnar nerve', 'The lesion is in the cervical spine', 'Sensory fibres are spared in all compressive neuropathies'],
                answer: 1,
                explanation: 'In **carpal tunnel syndrome**, the median nerve is compressed **under the flexor retinaculum**. The **palmar cutaneous branch** leaves the nerve **before** the tunnel and passes superficial to the retinaculum, so thenar skin sensation is preserved. Thenar sensory loss suggests a more proximal lesion.'
              },
              {
                type: 'vignette',
                question: 'A 40-year-old man has a laceration on the medial side of his wrist. He now has clawing of the ring and little fingers and cannot hold a sheet of paper between his fingers.',
                ask: 'Which nerve is injured?',
                options: ['Median nerve', 'Radial nerve', 'Ulnar nerve', 'Musculocutaneous nerve', 'Anterior interosseous nerve'],
                answer: 2,
                explanation: 'The **ulnar nerve** supplies the **interossei** (finger abduction/adduction) and the medial two **lumbricals**. Their loss causes **clawing of the ring and little fingers**: MCP hyperextension and IP flexion from the unopposed long flexors. A wrist-level lesion gives **more** clawing than an elbow lesion (the ulnar paradox).'
              },
              {
                type: 'vignette',
                question: 'A 25-year-old rugby player dislocates his shoulder anteriorly. After reduction, he cannot abduct his arm beyond a few degrees and has numbness over the upper lateral arm.',
                ask: 'Which nerve has been injured?',
                options: ['Suprascapular nerve', 'Axillary nerve', 'Radial nerve', 'Long thoracic nerve', 'Musculocutaneous nerve'],
                answer: 1,
                explanation: 'The **axillary nerve** winds around the **surgical neck of the humerus** and is stretched in **anterior shoulder dislocation** (and surgical neck fractures). It supplies the **deltoid** and **teres minor**, and the skin over the lower deltoid (the "**regimental badge**" area). Always test this sensation before and after reduction.'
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
            id: 'muscle-contraction-bone-remodelling',
            title: 'Muscle Contraction & Bone Remodelling',
            subtitle: 'Excitation–contraction coupling, the neuromuscular junction and calcium–bone homeostasis',
            keywords: ['muscle contraction', 'sliding filament', 'excitation contraction coupling', 'ryanodine', 'troponin', 'neuromuscular junction', 'acetylcholine', 'myasthenia gravis', 'osteoblast', 'osteoclast', 'rankl', 'pth', 'vitamin d', 'calcitonin', 'bone remodelling'],
            summary: {
              overview: 'Skeletal muscle contracts when **calcium** released from the sarcoplasmic reticulum allows **actin–myosin cross-bridges** to form. Bone is a living tissue, constantly remodelled by **osteoclasts and osteoblasts** under the control of **PTH, vitamin D and mechanical load**. Disturbing either process causes common diseases.',
              sections: [
                {
                  heading: 'Neuromuscular junction & contraction',
                  points: [
                    'Motor neuron action potential → **voltage-gated Ca²⁺ channels** → **acetylcholine** release → **nicotinic ACh receptors** on the motor end plate → depolarisation.',
                    'Action potential travels down **T-tubules** → **DHP receptor** (voltage sensor) mechanically opens the **ryanodine receptor (RyR1)** → Ca²⁺ released from the SR.',
                    'Ca²⁺ binds **troponin C** → tropomyosin moves → myosin binds actin; **ATP** is needed to **detach** myosin (absence → rigor mortis).',
                    'Relaxation: **SERCA** pumps Ca²⁺ back into the SR; acetylcholinesterase degrades ACh.'
                  ]
                },
                {
                  heading: 'NMJ disorders',
                  points: [
                    '**Myasthenia gravis:** antibodies against **postsynaptic ACh receptors** → **fatigable** weakness (ptosis, diplopia), improves with rest; associated with **thymoma**.',
                    '**Lambert–Eaton:** antibodies against **presynaptic voltage-gated Ca²⁺ channels** → proximal weakness that **improves with repeated use**; associated with **small cell lung cancer**.',
                    '**Botulism:** toxin blocks ACh release → descending flaccid paralysis. **Malignant hyperthermia:** mutant **RyR1** + volatile anaesthetics/suxamethonium → treat with **dantrolene**.'
                  ]
                },
                {
                  heading: 'Bone remodelling & calcium',
                  points: [
                    '**Osteoblasts** (mesenchymal origin) build bone and express **RANKL**; **osteoclasts** (monocyte lineage) resorb bone when **RANK** is activated. **Osteoprotegerin (OPG)** is a decoy receptor for RANKL.',
                    '**PTH:** ↑ serum Ca²⁺ — bone resorption (via osteoblast RANKL), ↑ renal Ca²⁺ reabsorption, ↓ phosphate reabsorption, ↑ **1α-hydroxylase** (calcitriol).',
                    '**Calcitriol (1,25-(OH)₂D):** ↑ gut absorption of Ca²⁺ and phosphate. **Calcitonin** (C cells) inhibits osteoclasts — minor role in humans.',
                    'Oestrogen **inhibits** osteoclasts; its loss at menopause accelerates bone resorption → osteoporosis.'
                  ]
                }
              ],
              pearls: [
                '**Denosumab** is a monoclonal antibody against **RANKL**; **bisphosphonates** induce osteoclast apoptosis.',
                'Bone markers: **ALP** reflects osteoblast activity (↑ in Paget, osteomalacia, healing fractures, blastic metastases).',
                'Myasthenia: **edrophonium/ice-pack test** improves ptosis; confirm with **anti-AChR antibodies** and CT of the thymus.'
              ],
              redFlags: [
                'Myasthenic patient with breathlessness or dysphagia → **myasthenic crisis** — monitor FVC, ICU, IVIG/plasma exchange.',
                'Rising temperature, rigidity and ↑ EtCO₂ during anaesthesia → **malignant hyperthermia** — stop the trigger, give **dantrolene**.'
              ],
              sources: ['Guyton & Hall — Textbook of Medical Physiology', 'Boron & Boulpaep — Medical Physiology', 'Kumar & Clark\'s Clinical Medicine']
            },
            flashcards: [
              { type: 'Question', front: 'Which protein does Ca²⁺ bind to start skeletal muscle contraction?', back: '**Troponin C** → tropomyosin shifts → myosin-binding sites on actin are exposed.' },
              { type: 'Question', front: 'Myasthenia gravis vs Lambert–Eaton?', back: '**MG:** anti-**postsynaptic AChR**, weakness **worsens** with use, thymoma. **LEMS:** anti-**presynaptic VGCC**, strength **improves** with use, small cell lung cancer.' },
              { type: 'Question', front: 'Three actions of PTH that raise calcium?', back: '↑ **Bone resorption**, ↑ **renal Ca²⁺ reabsorption** (DCT), ↑ **calcitriol** synthesis (1α-hydroxylase). It also ↓ phosphate reabsorption.' },
              { type: 'Term', front: 'RANKL', back: 'Ligand expressed by **osteoblasts** that activates **RANK** on osteoclast precursors → bone resorption. Blocked by **OPG** and **denosumab**.' },
              { type: 'Question', front: 'Why does rigor mortis occur?', back: 'No **ATP** → myosin heads cannot **detach** from actin → cross-bridges remain locked.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 32-year-old woman has drooping eyelids and double vision that worsen through the day and improve after rest. Her speech becomes nasal after talking for several minutes.',
                ask: 'What is the target of the antibodies in her condition?',
                options: ['Presynaptic voltage-gated calcium channels', 'Postsynaptic nicotinic acetylcholine receptors', 'Acetylcholinesterase', 'Ryanodine receptors', 'Myelin basic protein'],
                answer: 1,
                explanation: '**Fatigable** ocular and bulbar weakness is classic for **myasthenia gravis**, caused by antibodies against **postsynaptic nicotinic ACh receptors** (sometimes anti-MuSK). Treat with **pyridostigmine** (anticholinesterase), immunosuppression, and **thymectomy** where indicated. Check for **thymoma** with CT.'
              },
              {
                type: 'vignette',
                question: 'A 64-year-old smoker has proximal leg weakness, dry mouth and absent reflexes. Grip strength increases with repeated effort.',
                ask: 'What is the most likely diagnosis?',
                options: ['Myasthenia gravis', 'Lambert–Eaton myasthenic syndrome', 'Polymyositis', 'Guillain–Barré syndrome', 'Motor neuron disease'],
                answer: 1,
                explanation: '**Lambert–Eaton syndrome** — antibodies against **presynaptic voltage-gated calcium channels** reduce ACh release. Repeated contraction builds up presynaptic Ca²⁺, so strength **improves with use** (post-tetanic facilitation). Autonomic features (dry mouth) are common. It is often **paraneoplastic** — look for **small cell lung cancer**.'
              },
              {
                type: 'vignette',
                question: 'During general anaesthesia with sevoflurane and suxamethonium, a 22-year-old develops masseter rigidity, rising end-tidal CO₂, tachycardia and a temperature of 40 °C.',
                ask: 'What is the specific treatment?',
                options: ['IV paracetamol', 'Dantrolene', 'Neostigmine', 'Increase the sevoflurane concentration', 'IV calcium gluconate'],
                answer: 1,
                explanation: '**Malignant hyperthermia** is caused by a mutant **ryanodine receptor (RyR1)**, which releases Ca²⁺ uncontrollably on exposure to volatile anaesthetics or suxamethonium → hypermetabolism. Stop the trigger and give **dantrolene**, which blocks RyR1 Ca²⁺ release. Also cool the patient and treat hyperkalaemia and acidosis.'
              },
              {
                type: 'recall',
                question: 'Denosumab is used to treat osteoporosis.',
                ask: 'What is its mechanism of action?',
                options: ['Induces osteoclast apoptosis by binding hydroxyapatite', 'Monoclonal antibody against RANKL', 'Recombinant PTH analogue stimulating osteoblasts', 'Selective oestrogen receptor modulator', 'Inhibits sclerostin'],
                answer: 1,
                explanation: '**Denosumab** is a monoclonal antibody against **RANKL**, which prevents osteoclast formation and activation. It is given subcutaneously every 6 months. Stopping it causes **rebound bone loss** and vertebral fractures, so follow it with a bisphosphonate. Bisphosphonates bind hydroxyapatite, **teriparatide** is a PTH analogue, and **romosozumab** inhibits sclerostin.'
              },
              {
                type: 'recall',
                question: 'Which change follows an increase in parathyroid hormone?',
                options: ['Decreased renal phosphate excretion', 'Increased renal 1α-hydroxylase activity', 'Decreased bone resorption', 'Decreased renal calcium reabsorption', 'Increased calcitonin release'],
                answer: 1,
                explanation: 'PTH ↑ **1α-hydroxylase** in the proximal tubule → ↑ **calcitriol** → ↑ gut Ca²⁺ absorption. It also ↑ bone resorption (via RANKL), ↑ distal Ca²⁺ reabsorption and ↓ proximal phosphate reabsorption (**phosphaturia**). The net result is ↑ calcium and ↓ phosphate.'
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
            id: 'osteoarthritis-rheumatoid-arthritis',
            title: 'Osteoarthritis vs Rheumatoid Arthritis',
            subtitle: 'Degenerative vs inflammatory arthritis — features, X-ray and treatment',
            keywords: ['osteoarthritis', 'rheumatoid arthritis', 'heberden', 'bouchard', 'morning stiffness', 'anti-ccp', 'rheumatoid factor', 'methotrexate', 'dmards', 'ulnar deviation', 'swan neck', 'boutonniere', 'atlantoaxial', 'loss', 'das28'],
            summary: {
              overview: '**Osteoarthritis** is degenerative "wear-and-repair" disease of cartilage, affecting older people and weight-bearing joints. **Rheumatoid arthritis** is a **systemic autoimmune** inflammatory synovitis that destroys joints unless treated early with **DMARDs**. Distinguishing the two is a core clinical skill.',
              sections: [
                {
                  heading: 'Osteoarthritis',
                  points: [
                    'Risk: age, obesity, female, joint injury, malalignment. Joints: **knees, hips, DIP and PIP joints, 1st CMC**, spine.',
                    'Pain **worse with activity**, better with rest; morning stiffness **< 30 min**; crepitus, bony enlargement.',
                    '**Heberden nodes (DIP)**, **Bouchard nodes (PIP)**, squaring of the thumb base.',
                    'X-ray (**LOSS**): **L**oss of joint space, **O**steophytes, **S**ubchondral sclerosis, **S**ubchondral cysts. Diagnosis is clinical in > 45 y with typical features.',
                    'Treat: **exercise + weight loss**, topical NSAIDs (knee/hand), oral NSAID + PPI short-term, intra-articular steroid, **joint replacement**. Paracetamol alone is not routinely recommended.'
                  ]
                },
                {
                  heading: 'Rheumatoid arthritis',
                  points: [
                    '**Symmetrical small-joint polyarthritis** (MCP, PIP, wrist, MTP) — **spares the DIP**; morning stiffness **> 1 hour**, improves with activity.',
                    'Late deformities: **ulnar deviation**, **swan-neck**, **boutonnière**, Z-thumb; **atlantoaxial subluxation** (check before intubation).',
                    'Serology: **anti-CCP** (most specific), **rheumatoid factor**; ↑ CRP/ESR. X-ray: **periarticular osteopenia, erosions**, joint space loss.',
                    'Extra-articular: rheumatoid nodules, **interstitial lung disease**, pleural effusion, scleritis, anaemia, vasculitis, **Felty syndrome**, ↑ CV risk.'
                  ]
                },
                {
                  heading: 'Treating RA',
                  points: [
                    'Refer **urgently** with persistent synovitis — early DMARDs prevent erosions ("window of opportunity").',
                    '**Methotrexate** is the anchor DMARD (with folic acid); alternatives: sulfasalazine, leflunomide, hydroxychloroquine. Short-term steroid bridge.',
                    'Inadequate response → **biologics** (anti-TNF, e.g. adalimumab; rituximab, tocilizumab, abatacept) or JAK inhibitors. **Screen for TB and hepatitis B** before starting.',
                    'Monitor with **DAS28**; treat to target (remission or low disease activity).'
                  ]
                }
              ],
              table: {
                title: 'OA vs RA at a glance',
                headers: ['Feature', 'Osteoarthritis', 'Rheumatoid arthritis'],
                rows: [
                  ['Pathology', 'Cartilage degeneration', 'Autoimmune synovitis (pannus)'],
                  ['Stiffness', '< 30 min, after rest', '> 1 hour in the morning'],
                  ['Hand joints', 'DIP + PIP, 1st CMC', 'MCP + PIP, wrists (DIP spared)'],
                  ['Systemic features', 'None', 'Fatigue, nodules, lung, eyes'],
                  ['X-ray', 'Osteophytes, sclerosis, cysts', 'Periarticular osteopenia, erosions'],
                  ['Bloods', 'Normal', '↑ CRP/ESR, anti-CCP, RF']
                ]
              },
              pearls: [
                'Methotrexate: **teratogenic**, causes pneumonitis, myelosuppression and liver toxicity — monitor FBC and LFTs; take **folic acid** on a different day.',
                'Hydroxychloroquine needs regular **retinal screening**.',
                'Anti-CCP can be positive years before RA appears.'
              ],
              redFlags: [
                'RA patient with neck pain, paraesthesia or limb weakness → **atlantoaxial subluxation** — cervical spine imaging.',
                'Febrile RA patient on methotrexate or biologics → neutropenic sepsis or opportunistic infection.',
                'Hot, swollen single joint in RA → exclude **septic arthritis** (aspirate).'
              ],
              sources: ['NICE NG100 — Rheumatoid arthritis in adults (2020)', 'NICE NG226 — Osteoarthritis in over 16s (2022)', 'EULAR Recommendations for the Management of RA (2022 update)']
            },
            flashcards: [
              { type: 'Mnemonic', front: 'X-ray features of osteoarthritis (LOSS)', back: '**L**oss of joint space · **O**steophytes · **S**ubchondral sclerosis · **S**ubchondral cysts.' },
              { type: 'Question', front: 'Heberden vs Bouchard nodes?', back: '**Heberden:** DIP joints. **Bouchard:** PIP joints. Both are osteophytes of **osteoarthritis**.' },
              { type: 'Question', front: 'Most specific antibody for rheumatoid arthritis?', back: '**Anti-CCP** (anti-cyclic citrullinated peptide) — more specific than rheumatoid factor and predicts erosive disease.' },
              { type: 'Question', front: 'First-line DMARD in RA, and what must be co-prescribed?', back: '**Methotrexate** (weekly) with **folic acid** on a different day.' },
              { type: 'Question', front: 'Which hand joints does RA typically spare?', back: 'The **DIP joints** (RA involves MCP, PIP and wrists).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 42-year-old woman has 3 months of painful swelling of both wrists and several MCP joints, with 2 hours of morning stiffness. CRP is raised and anti-CCP is strongly positive.',
                ask: 'What is the most appropriate first-line disease-modifying treatment?',
                options: ['Paracetamol and review in 6 months', 'Methotrexate (with folic acid), plus a short-term steroid bridge', 'Adalimumab as first-line', 'Allopurinol', 'Intra-articular steroid to each joint only'],
                answer: 1,
                explanation: 'This is **rheumatoid arthritis** (symmetrical small-joint synovitis, long morning stiffness, anti-CCP+). Start a **conventional DMARD early — methotrexate** — with **folic acid**. A short course of corticosteroid can bridge until it works. Biologics are added if disease remains active despite conventional DMARDs.'
              },
              {
                type: 'vignette',
                question: 'A 70-year-old woman has knee pain that worsens towards the end of the day after walking. Morning stiffness lasts 10 minutes. There is crepitus and bony enlargement of the knee, plus nodules on her DIP joints.',
                ask: 'What is the most appropriate initial management?',
                options: ['Methotrexate', 'Exercise, weight management and topical NSAIDs', 'Long-term oral prednisolone', 'Urgent total knee replacement', 'Arthroscopic washout'],
                answer: 1,
                explanation: 'This is **osteoarthritis** (activity-related pain, short stiffness, crepitus, **Heberden nodes**). The core treatment is **therapeutic exercise** and **weight loss**, with **topical NSAIDs** for the knee. Oral NSAIDs (with a PPI) can be used briefly. Arthroscopic washout is not recommended. Joint replacement is for severe symptoms despite conservative care.'
              },
              {
                type: 'recall',
                question: 'Which radiographic finding is characteristic of early rheumatoid arthritis rather than osteoarthritis?',
                options: ['Osteophytes', 'Subchondral sclerosis', 'Periarticular osteopenia and marginal erosions', 'Subchondral cysts in weight-bearing joints only', 'Asymmetric joint space narrowing of the medial knee'],
                answer: 2,
                explanation: '**Periarticular osteopenia** (from inflammation and hyperaemia) and **marginal erosions** are typical of **RA**. Osteophytes, subchondral sclerosis and cysts are features of **OA** (LOSS). In RA, joint space narrowing is **symmetrical**.'
              },
              {
                type: 'vignette',
                question: 'A 65-year-old woman with long-standing RA is due to have elective surgery under general anaesthesia. She mentions occasional neck pain and tingling in her hands when she flexes her neck.',
                ask: 'What should be done before intubation?',
                options: ['Nothing — RA does not affect the spine', 'Flexion–extension cervical spine imaging', 'Lumbar spine MRI', 'Nerve conduction studies of the median nerve only', 'Start methotrexate'],
                answer: 1,
                explanation: '**Atlantoaxial subluxation** (destruction of the transverse ligament) is common in long-standing RA. Neck manipulation during intubation can compress the cord. Symptomatic patients need **flexion–extension cervical spine X-rays** (± MRI) before anaesthesia, with careful airway planning.'
              },
              {
                type: 'vignette',
                question: 'A 55-year-old man with RA is about to start adalimumab (anti-TNF).',
                ask: 'Which screening test is mandatory before starting?',
                options: ['HbA1c', 'Screening for latent tuberculosis', 'Bone density scan', 'Echocardiogram', 'Anti-CCP repeat'],
                answer: 1,
                explanation: '**Anti-TNF** therapy (and other biologics) can **reactivate latent TB**, often as disseminated disease. Screening with an **interferon-γ release assay** (or tuberculin skin test) plus chest X-ray, along with **hepatitis B/C and HIV** testing, is required before starting. Latent TB is treated first.'
              }
            ]
          },
          {
            id: 'gout-crystal-arthropathy',
            title: 'Gout & Crystal Arthropathy',
            subtitle: 'Acute attack vs septic joint, crystal identification and urate-lowering therapy',
            keywords: ['gout', 'uric acid', 'urate', 'podagra', 'tophi', 'pseudogout', 'cppd', 'calcium pyrophosphate', 'negatively birefringent', 'colchicine', 'allopurinol', 'febuxostat', 'septic arthritis', 'joint aspiration', 'chondrocalcinosis'],
            summary: {
              overview: 'Gout is an inflammatory arthritis caused by **monosodium urate crystals** precipitating when urate is persistently high. It presents as excruciating **acute monoarthritis**, often of the **first MTP joint**. The key rules: **aspirate a hot joint** to exclude sepsis, treat the flare, then **treat to target** with urate-lowering therapy.',
              sections: [
                {
                  heading: 'Causes & presentation',
                  points: [
                    'Hyperuricaemia from **under-excretion** (90%: CKD, **thiazide/loop diuretics**, low-dose aspirin, alcohol, ciclosporin) or **over-production** (tumour lysis, myeloproliferative disease, Lesch–Nyhan).',
                    'Triggers: **alcohol (beer)**, red meat/seafood, fructose drinks, dehydration, surgery, starting urate-lowering therapy.',
                    'Acute attack: sudden severe pain, redness and swelling, peaks within 24 h — **1st MTP (podagra)** in ~50%; also ankle, knee, wrist.',
                    'Chronic: **tophi** (ears, elbows, fingers), erosions with "**punched-out**" overhanging edges, **urate stones**.'
                  ]
                },
                {
                  heading: 'Diagnosis',
                  points: [
                    '**Joint aspiration:** **needle-shaped, negatively birefringent** crystals under polarised light (gold standard). Always send for **Gram stain and culture**.',
                    'Serum urate may be **normal during a flare** — recheck ~2 weeks later.',
                    '**Pseudogout (CPPD):** **rhomboid, weakly positively birefringent** crystals; older people, **knee/wrist**; **chondrocalcinosis** on X-ray; associated with hyperparathyroidism, haemochromatosis, hypomagnesaemia.'
                  ]
                },
                {
                  heading: 'Treatment',
                  points: [
                    '**Acute flare:** **NSAID** (+ PPI) or **colchicine** (low-dose; reduce in CKD) or **oral/intra-articular corticosteroid**. Rest, ice. **Do not stop** established allopurinol.',
                    '**Urate-lowering therapy (ULT):** offer after a first flare (especially with tophi, CKD, recurrent attacks); start **2–4 weeks after** the flare settles.',
                    '**Allopurinol** (xanthine oxidase inhibitor), titrate to **urate < 360 µmol/L (6 mg/dL)** — < 300 with tophi. Alternative: **febuxostat**.',
                    'Give **colchicine prophylaxis** for the first ~6 months of ULT. Lifestyle: weight loss, less alcohol and sugary drinks; review diuretics.'
                  ]
                }
              ],
              pearls: [
                'Allopurinol + **azathioprine** → severe myelotoxicity (allopurinol inhibits its metabolism).',
                '**HLA-B*58:01** carriers (Han Chinese, Thai, Korean) have a high risk of allopurinol-induced SJS/TEN — test before starting where indicated.',
                'Losartan and fenofibrate are mildly uricosuric — useful if an antihypertensive or lipid drug is needed.'
              ],
              redFlags: [
                'Hot, swollen joint with fever → **septic arthritis until proven otherwise** — aspirate before antibiotics.',
                'Gout and septic arthritis **can coexist** — crystals do not exclude infection.',
                'Acute kidney injury after chemotherapy with very high urate → **tumour lysis syndrome**.'
              ],
              sources: ['NICE NG219 — Gout: diagnosis and management (2022)', 'EULAR 2016 Updated Recommendations for the Management of Gout', 'ACR 2020 Guideline for the Management of Gout']
            },
            flashcards: [
              { type: 'Question', front: 'Gout vs pseudogout crystals under polarised light?', back: '**Gout:** **needle-shaped, negatively birefringent** (urate). **Pseudogout:** **rhomboid, weakly positively birefringent** (CPPD).' },
              { type: 'Question', front: 'First-line treatment of an acute gout flare?', back: '**NSAID** (+ PPI), **colchicine**, or **corticosteroid** — choose based on comorbidities (e.g. avoid NSAIDs in CKD).' },
              { type: 'Question', front: 'Target serum urate on allopurinol?', back: '**< 360 µmol/L (6 mg/dL)**; **< 300 µmol/L (5 mg/dL)** if tophi or frequent flares.' },
              { type: 'Question', front: 'Should allopurinol be stopped during an acute flare?', back: '**No** — continue established allopurinol; only avoid **starting** it during the flare.' },
              { type: 'Question', front: 'Drugs that raise urate and precipitate gout?', back: '**Thiazide and loop diuretics**, **low-dose aspirin**, ciclosporin, pyrazinamide, alcohol.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 58-year-old man wakes with an extremely painful, red, swollen first MTP joint. He recently started bendroflumethiazide. He is afebrile.',
                ask: 'Joint aspiration would most likely show which crystals?',
                options: ['Rhomboid, weakly positively birefringent crystals', 'Needle-shaped, negatively birefringent crystals', 'Cholesterol crystals', 'Calcium oxalate crystals', 'No crystals, Gram-positive cocci'],
                answer: 1,
                explanation: '**Podagra** in a man taking a **thiazide** (which reduces urate excretion) is classic **gout**. Monosodium urate crystals are **needle-shaped and negatively birefringent** (yellow when parallel to the compensator axis). Rhomboid, positively birefringent crystals are **CPPD (pseudogout)**.'
              },
              {
                type: 'vignette',
                question: 'A 75-year-old woman has an acutely hot, swollen right knee. X-ray shows linear calcification of the meniscal cartilage. Aspirate shows rhomboid, weakly positively birefringent crystals; Gram stain is negative.',
                ask: 'What is the diagnosis?',
                options: ['Gout', 'Pseudogout (calcium pyrophosphate deposition)', 'Osteoarthritis flare', 'Septic arthritis', 'Reactive arthritis'],
                answer: 1,
                explanation: '**Chondrocalcinosis** on X-ray plus **rhomboid, weakly positively birefringent** crystals indicates **acute CPP crystal arthritis (pseudogout)**. It typically affects the **knee or wrist** of older people. Check for associations (hyperparathyroidism, haemochromatosis, hypomagnesaemia) in younger patients. Treat like gout: NSAIDs, colchicine or steroids.'
              },
              {
                type: 'vignette',
                question: 'A 62-year-old man has had 3 gout flares this year and has a tophus on his ear. His current flare settled 3 weeks ago. eGFR 70.',
                ask: 'What is the best long-term management?',
                options: ['NSAIDs only when flares occur', 'Start allopurinol, titrate to urate < 300 µmol/L, with colchicine prophylaxis', 'Start allopurinol at a fixed dose of 100 mg without monitoring', 'Probenecid as first-line', 'Long-term prednisolone'],
                answer: 1,
                explanation: 'Recurrent flares and **tophi** are strong indications for **urate-lowering therapy**. Start **allopurinol** low and **titrate** (monthly urate checks) to **< 300 µmol/L** because tophi are present. Starting ULT can mobilise crystals and trigger flares, so give **colchicine prophylaxis** for about 6 months.'
              },
              {
                type: 'vignette',
                question: 'A 70-year-old man with known gout has a hot, swollen knee and fever of 38.8 °C. He says "it\'s just my gout again".',
                ask: 'What is the most important next step?',
                options: ['Give colchicine and review in a week', 'Aspirate the joint for Gram stain, culture and crystals before antibiotics', 'Start allopurinol', 'X-ray only', 'Intra-articular steroid injection immediately'],
                answer: 1,
                explanation: 'A hot swollen joint with **fever** is **septic arthritis until proven otherwise**, even in a patient with known gout — the two can coexist. **Aspirate urgently** (Gram stain, culture, crystals, WCC), take blood cultures, then start **IV antibiotics** without waiting for results if sepsis is likely. Never inject steroid into a possibly infected joint.'
              },
              {
                type: 'recall',
                question: 'A patient on long-term azathioprine for autoimmune hepatitis develops gout and needs urate-lowering therapy.',
                ask: 'Why is allopurinol hazardous in this situation?',
                options: ['It causes hyperkalaemia with azathioprine', 'It inhibits xanthine oxidase, which metabolises azathioprine, causing severe bone marrow suppression', 'It induces liver enzymes and inactivates azathioprine', 'It causes QT prolongation', 'It precipitates acute pancreatitis'],
                answer: 1,
                explanation: '**Xanthine oxidase** inactivates 6-mercaptopurine (azathioprine\'s active metabolite). **Allopurinol** blocks it, so 6-MP accumulates → potentially fatal **myelosuppression**. If the combination is unavoidable, reduce azathioprine to about 25% with close monitoring, or consider alternatives.'
              }
            ]
          },
          {
            id: 'osteoporosis',
            title: 'Osteoporosis & Fragility Fractures',
            subtitle: 'DEXA T-scores, FRAX, causes and bone-protective treatment',
            keywords: ['osteoporosis', 'dexa', 't-score', 'z-score', 'frax', 'fragility fracture', 'bisphosphonate', 'alendronate', 'denosumab', 'teriparatide', 'vertebral fracture', 'hip fracture', 'glucocorticoid-induced', 'osteomalacia', 'calcium vitamin d'],
            summary: {
              overview: 'Osteoporosis is **low bone mass with micro-architectural deterioration**, which leads to **fragility fractures** (from a fall at standing height or less). It is silent until a fracture occurs. Assess risk early, especially in postmenopausal women and patients on steroids, and treat with anti-resorptive or anabolic drugs.',
              sections: [
                {
                  heading: 'Diagnosis & risk',
                  points: [
                    '**DEXA** (hip/spine) **T-score**: normal ≥ −1.0; **osteopenia −1.0 to −2.5**; **osteoporosis ≤ −2.5**; severe = ≤ −2.5 plus a fragility fracture.',
                    '**Z-score** compares with age-matched controls — a low Z-score suggests a **secondary cause**.',
                    '**FRAX / QFracture:** estimate 10-year probability of a major osteoporotic or hip fracture.',
                    'Risk factors: age, female, early menopause, **glucocorticoids** (≥ 3 months), low BMI, smoking, alcohol, previous fracture, parental hip fracture, RA, hyperthyroidism.'
                  ]
                },
                {
                  heading: 'Work-up',
                  points: [
                    'Typical fractures: **vertebral** (height loss, kyphosis — often asymptomatic), **distal radius (Colles)**, **hip (neck of femur)**.',
                    'Bloods: **calcium, phosphate and ALP are normal** in osteoporosis. Check U&E, LFT, TSH, vitamin D, PTH, FBC, myeloma screen (in vertebral fractures), coeliac serology, testosterone in men.',
                    'Abnormal bone biochemistry points elsewhere: **osteomalacia** (low Ca/phosphate, high ALP), **Paget** (isolated high ALP), myeloma, metastases.'
                  ]
                },
                {
                  heading: 'Treatment',
                  points: [
                    'Lifestyle: weight-bearing exercise, stop smoking, limit alcohol, **falls prevention**; ensure **calcium + vitamin D** sufficiency.',
                    '**First-line: oral bisphosphonate** — **alendronate 70 mg weekly** (risedronate alternative). Take with water, fasting, **upright for 30 min**. Reassess after 5 years (drug holiday).',
                    'Alternatives: **IV zoledronate** (yearly), **denosumab** (6-monthly s.c.), HRT/raloxifene. **Anabolic** drugs for very high risk: **teriparatide**, romosozumab.',
                    '**Glucocorticoids:** start bone protection immediately in patients ≥ 65 y or with previous fragility fracture on ≥ 7.5 mg prednisolone for ≥ 3 months.'
                  ]
                }
              ],
              pearls: [
                'Bisphosphonate side-effects: **oesophagitis**, **osteonecrosis of the jaw** (dental check first), **atypical femoral fractures** (thigh/groin pain).',
                'Correct vitamin D deficiency **before** starting IV bisphosphonate or denosumab (risk of hypocalcaemia).',
                'Never stop denosumab without follow-on therapy — rebound vertebral fractures.'
              ],
              redFlags: [
                'Vertebral fracture with anaemia, high ESR or renal impairment → exclude **myeloma**.',
                'Back pain with weight loss or known cancer → **metastatic disease**, not osteoporosis.',
                'New thigh pain on long-term bisphosphonate → image for **atypical femoral fracture**.'
              ],
              sources: ['NOGG 2022 — UK Clinical Guideline for the Prevention and Treatment of Osteoporosis', 'NICE CG146 — Osteoporosis: assessing the risk of fragility fracture', 'Royal Osteoporosis Society guidance']
            },
            flashcards: [
              { type: 'Question', front: 'T-score threshold for osteoporosis?', back: '**≤ −2.5** (osteopenia between −1.0 and −2.5).' },
              { type: 'Question', front: 'Calcium, phosphate and ALP in osteoporosis?', back: 'All **normal**. Abnormal values suggest another condition (osteomalacia, Paget, malignancy, hyperparathyroidism).' },
              { type: 'Question', front: 'How should alendronate be taken?', back: 'Weekly, **first thing in the morning** on an empty stomach with a full glass of water, staying **upright for 30 minutes** before food.' },
              { type: 'Question', front: 'Two serious rare side-effects of bisphosphonates?', back: '**Osteonecrosis of the jaw** and **atypical femoral fractures** (plus oesophagitis/ulcers with oral forms).' },
              { type: 'Term', front: 'Fragility fracture', back: 'A fracture from a **fall at standing height or less** (or no trauma) — a sign of osteoporosis until proven otherwise.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 68-year-old woman fractures her distal radius after tripping on a kerb. DEXA shows a hip T-score of −2.8. Calcium, ALP, renal function and vitamin D are normal.',
                ask: 'What is the most appropriate first-line treatment?',
                options: ['Calcium and vitamin D only', 'Oral alendronic acid weekly (with calcium/vitamin D if intake is low)', 'Teriparatide', 'Hormone replacement therapy as first-line at this age', 'No treatment — repeat DEXA in 5 years'],
                answer: 1,
                explanation: 'A **fragility fracture** with a **T-score ≤ −2.5** confirms osteoporosis. First-line treatment is an **oral bisphosphonate** (alendronate 70 mg weekly), with calcium and vitamin D supplementation if intake is inadequate. Anabolic agents (teriparatide) are reserved for very high risk, e.g. multiple vertebral fractures.'
              },
              {
                type: 'vignette',
                question: 'A 72-year-old woman has been taking alendronate for 7 years. She now has dull aching in her right thigh for 2 months.',
                ask: 'What complication should be excluded?',
                options: ['Avascular necrosis of the femoral head', 'Atypical (subtrochanteric) femoral fracture', 'Osteomalacia', 'Paget disease', 'Deep vein thrombosis only'],
                answer: 1,
                explanation: 'Long-term bisphosphonate use suppresses bone turnover and is associated with **atypical femoral fractures**, which are transverse subtrochanteric/diaphyseal stress fractures, often preceded by **thigh or groin pain** and sometimes bilateral. Image **both femurs** and stop the bisphosphonate.'
              },
              {
                type: 'vignette',
                question: 'A 70-year-old woman with polymyalgia rheumatica is starting prednisolone 15 mg daily, which is expected to continue for over a year.',
                ask: 'What is the most appropriate bone-protection plan?',
                options: ['Wait for a DEXA scan before deciding', 'Start bone protection (e.g. alendronate) now, with calcium/vitamin D', 'Calcium alone', 'No action until a fracture occurs', 'Stop steroids'],
                answer: 1,
                explanation: 'Glucocorticoids cause rapid bone loss and increase fracture risk within months. Patients **aged ≥ 65** (or with a prior fragility fracture) starting ≥ 3 months of steroids should get **bone protection immediately** — usually a **bisphosphonate** with calcium and vitamin D — without waiting for DEXA.'
              },
              {
                type: 'vignette',
                question: 'A 62-year-old man has a new thoracic vertebral compression fracture after minimal trauma. Hb 98 g/L, ESR 85 mm/h, calcium 2.85 mmol/L and creatinine raised.',
                ask: 'What is the most important investigation?',
                options: ['DEXA scan', 'Serum protein electrophoresis with serum free light chains', 'Vitamin D level', 'TSH', 'Testosterone'],
                answer: 1,
                explanation: '**Anaemia, hypercalcaemia, renal impairment and a bone lesion** (CRAB) with a high ESR strongly suggest **multiple myeloma**. Investigate with **serum protein electrophoresis, serum free light chains** and urine Bence Jones protein. In osteoporosis, calcium and ESR are normal.'
              },
              {
                type: 'recall',
                question: 'What does the Z-score on a DEXA scan compare?',
                options: ['Bone density with a healthy young adult of the same sex', 'Bone density with age- and sex-matched controls', 'Fracture risk over 10 years', 'Vertebral height', 'Bone turnover markers'],
                answer: 1,
                explanation: 'The **Z-score** compares bone density with **age- and sex-matched** controls; a low Z-score (≤ −2) suggests a **secondary cause** of bone loss. The **T-score** compares with a healthy **young adult** of the same sex and defines osteoporosis. **FRAX** estimates the 10-year fracture probability.'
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
            id: 'msk-exam-knee',
            title: 'MSK Examination: GALS & the Knee',
            subtitle: 'Screening examination, ligament tests, Ottawa rules and the hot joint',
            keywords: ['gals', 'msk examination', 'knee examination', 'anterior drawer', 'lachman', 'acl', 'mcmurray', 'meniscus', 'valgus stress', 'mcl', 'ottawa knee rules', 'ottawa ankle rules', 'septic arthritis', 'look feel move', 'unhappy triad'],
            summary: {
              overview: 'MSK examination follows **look → feel → move → special tests**. The **GALS screen** quickly finds the problem joint, then a regional examination identifies the lesion. In the knee, ligament and meniscal tests guide imaging, and the **Ottawa rules** avoid unnecessary X-rays.',
              sections: [
                {
                  heading: 'GALS screen',
                  points: [
                    'Questions: pain or stiffness? difficulty dressing? difficulty with stairs?',
                    '**G**ait (symmetry, smoothness, turning), **A**rms (hands behind head, grip, pinch, MCP squeeze), **L**egs (knee flexion, hip rotation, MTP squeeze), **S**pine (lateral flexion, lumbar flexion — **Schober test**).'
                  ]
                },
                {
                  heading: 'Knee examination',
                  points: [
                    '**Look:** swelling, quadriceps wasting, valgus/varus, scars. **Feel:** temperature, **effusion** (patellar tap, sweep test), joint-line tenderness.',
                    '**ACL:** **Lachman test** (most sensitive, knee at 20–30°) and **anterior drawer** (90°); pivot-shift. **PCL:** posterior sag, posterior drawer.',
                    '**MCL/LCL:** **valgus/varus stress** at 0° and 30°. **Meniscus:** **joint-line tenderness**, **McMurray test**, Thessaly test; locking or giving way.',
                    '**"Unhappy triad":** lateral blow to the knee → **ACL + MCL + medial meniscus** injury.'
                  ]
                },
                {
                  heading: 'Imaging rules & the hot joint',
                  points: [
                    '**Ottawa knee rules:** X-ray if age ≥ 55, isolated **patellar tenderness**, **fibular head** tenderness, cannot **flex to 90°**, or cannot **bear weight 4 steps** (immediately and in ED).',
                    '**Ottawa ankle rules:** X-ray if malleolar pain + bone tenderness at the **posterior edge/tip of either malleolus** or inability to bear weight 4 steps; foot X-ray if tender at the **5th metatarsal base** or **navicular**.',
                    'Rapid haemarthrosis (< 2 h) after twisting injury → **ACL tear** (or fracture); slower swelling over hours → meniscal tear.',
                    '**Acute hot swollen joint:** **aspirate** before antibiotics — Gram stain, culture, crystals, WCC. Septic arthritis: usually *S. aureus*; *N. gonorrhoeae* in young sexually active adults.'
                  ]
                }
              ],
              pearls: [
                'Always examine the **joint above and below** — hip disease often presents as **knee pain**, especially in children (SCFE, Perthes).',
                'Compare with the **normal side**; examine the passive and active range of movement.',
                'MRI is the investigation of choice for ligament and meniscal injuries.'
              ],
              redFlags: [
                'Hot swollen joint + fever → **septic arthritis** — joint destruction within days; urgent aspiration and washout.',
                'Locked knee (cannot fully extend) → displaced **bucket-handle meniscal tear** — urgent orthopaedic referral.',
                'Knee dislocation → check **popliteal artery** (ABPI/CT angiography), even if pulses are present.'
              ],
              sources: ['Arthritis Research UK — Clinical Assessment of the Musculoskeletal System (GALS)', 'Stiell IG et al. — Ottawa Knee and Ankle Rules', 'BSR/BHPR Guideline for Management of the Hot Swollen Joint']
            },
            flashcards: [
              { type: 'Question', front: 'Most sensitive clinical test for an ACL tear?', back: '**Lachman test** (knee flexed 20–30°, tibia pulled anteriorly — increased laxity, soft end-point).' },
              { type: 'Question', front: 'Components of the "unhappy triad"?', back: '**ACL + MCL + medial meniscus** — from a lateral (valgus) blow to the knee.' },
              { type: 'Mnemonic', front: 'GALS screen', back: '**G**ait · **A**rms · **L**egs · **S**pine — plus 3 screening questions (pain/stiffness, dressing, stairs).' },
              { type: 'Question', front: 'Ottawa knee rules — when is an X-ray needed?', back: 'Age **≥ 55**, isolated **patellar** tenderness, **fibular head** tenderness, cannot **flex to 90°**, or cannot **bear weight for 4 steps**.' },
              { type: 'Question', front: 'Immediate haemarthrosis after a twisting knee injury suggests?', back: '**ACL rupture** (or an intra-articular fracture) — swelling within ~2 hours.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 22-year-old footballer twists his knee while changing direction, hears a "pop" and the knee swells within an hour. Two days later, with the knee flexed at 20°, the tibia translates forward excessively with a soft end-point.',
                ask: 'Which structure is most likely torn?',
                options: ['Posterior cruciate ligament', 'Anterior cruciate ligament', 'Medial collateral ligament', 'Lateral meniscus only', 'Patellar tendon'],
                answer: 1,
                explanation: 'A non-contact **pivoting** injury, a "**pop**" and **rapid haemarthrosis** suggest **ACL rupture**. A positive **Lachman test** (anterior tibial translation at 20–30° flexion with a soft end-point) is the most sensitive clinical sign. Confirm with **MRI**.'
              },
              {
                type: 'vignette',
                question: 'A 35-year-old woman twists her knee skiing. The next day it is swollen. She has medial joint-line tenderness, and her knee intermittently "locks". McMurray test is positive.',
                ask: 'What is the most likely injury?',
                options: ['ACL tear', 'Medial meniscal tear', 'Patellar dislocation', 'Tibial plateau fracture', 'Prepatellar bursitis'],
                answer: 1,
                explanation: '**Joint-line tenderness**, swelling developing over hours, mechanical symptoms (**locking, catching**) and a positive **McMurray test** indicate a **meniscal tear** — medial here. A knee that cannot fully extend ("locked") suggests a displaced bucket-handle tear needing urgent arthroscopy. MRI confirms.'
              },
              {
                type: 'vignette',
                question: 'A 40-year-old man twists his knee playing tennis. He walks into the ED with a limp. He can flex the knee to 110°, has no patellar or fibular-head tenderness and could bear weight immediately after the injury and now.',
                ask: 'According to the Ottawa knee rules, is a knee X-ray required?',
                options: ['Yes — all knee injuries need X-ray', 'No — none of the Ottawa criteria are met', 'Yes — because he is limping', 'Yes — because he plays sport', 'Only an MRI is indicated'],
                answer: 1,
                explanation: 'The **Ottawa knee rules** require X-ray only with: age ≥ 55, isolated patellar tenderness, fibular head tenderness, inability to flex to 90°, or inability to bear weight for 4 steps (immediately and in ED). He meets **none**, so a fracture is very unlikely and an X-ray is not required. Limping alone does not count as inability to bear weight.'
              },
              {
                type: 'vignette',
                question: 'A 24-year-old sexually active woman has a fever, migratory polyarthralgia, tenosynovitis of the wrist and a few pustular skin lesions, followed by a hot swollen knee.',
                ask: 'What is the most likely causative organism?',
                options: ['Staphylococcus aureus', 'Neisseria gonorrhoeae', 'Borrelia burgdorferi', 'Streptococcus pyogenes', 'Mycobacterium tuberculosis'],
                answer: 1,
                explanation: '**Disseminated gonococcal infection**: the triad of **polyarthralgia, tenosynovitis and pustular dermatitis**, or a purulent monoarthritis, in a young sexually active adult. Aspirate the joint and take urogenital/pharyngeal/rectal NAAT and cultures; treat with **IV ceftriaxone**. *S. aureus* remains the commonest overall cause of septic arthritis.'
              },
              {
                type: 'vignette',
                question: 'A 12-year-old overweight boy has had 3 weeks of left knee pain and a limp. Knee examination is entirely normal. Internal rotation of the left hip is restricted and painful.',
                ask: 'What is the most likely diagnosis?',
                options: ['Osgood–Schlatter disease', 'Slipped capital femoral epiphysis', 'Meniscal tear', 'Juvenile idiopathic arthritis of the knee', 'Growing pains'],
                answer: 1,
                explanation: 'Hip pathology often presents as **referred knee pain** (obturator nerve). An **overweight adolescent** with a limp and **restricted internal rotation** has a **slipped capital femoral epiphysis (SCFE)** until proven otherwise. Request **AP and frog-leg lateral hip X-rays**, keep non-weight-bearing and refer urgently for fixation.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
