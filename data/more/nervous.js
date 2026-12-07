/* MhnD MedHub — Nervous system: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('nervous', {

    'neuroanatomy-cranial-nerves': {
      flashcards: [
        { type: 'Question', front: 'Which cranial nerves leave the skull through the jugular foramen?', back: '**CN IX, X and XI** (glossopharyngeal, vagus, accessory) plus the internal jugular vein. A lesion here gives **jugular foramen (Vernet) syndrome**.' },
        { type: 'Question', front: 'CN IV (trochlear) palsy: what does the patient do to compensate?', back: 'The superior oblique cannot depress the adducted eye, so there is vertical diplopia, worse going downstairs or reading. The patient **tilts the head away** from the affected side.' },
        { type: 'Question', front: 'CN VI (abducens) palsy — why is it a "false localising sign"?', back: 'CN VI has the **longest intracranial course**, so it is stretched by **raised intracranial pressure** from any cause. It produces **inability to abduct** the eye and horizontal diplopia.' },
        { type: 'Question', front: 'Which nerve carries taste from the anterior two-thirds of the tongue?', back: 'The **chorda tympani** branch of the **facial nerve (CN VII)**. The posterior third is CN IX; the epiglottis region is CN X. General sensation of the anterior two-thirds is from **CN V3 (lingual nerve)**.' },
        { type: 'Question', front: 'What does the basal ganglia "direct" vs "indirect" pathway do, and what fails in Parkinson disease?', back: 'The **direct** pathway **facilitates** movement; the **indirect** pathway **inhibits** it. In Parkinson disease, loss of **dopaminergic substantia nigra** neurons reduces the direct pathway and releases the indirect one → **bradykinesia**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 9-year-old boy has headaches and vomiting for 3 weeks. On examination he cannot move his left eye outwards, and fundoscopy shows bilateral papilloedema.',
          ask: 'Why is the left eye affected?',
          options: ['A tumour directly invading the left oculomotor nerve', 'Raised intracranial pressure stretching the abducens nerve', 'A left trochlear nerve lesion', 'Left medial longitudinal fasciculus lesion', 'Left Horner syndrome'],
          answer: 1,
          explanation: 'The **abducens nerve (CN VI)** has a long intracranial course and is stretched over the petrous ridge by **raised ICP**. This is a **false localising sign** — it does not point to where the lesion is. A posterior fossa tumour is a common cause in children.'
        },
        {
          type: 'recall',
          question: 'Which structure is degenerated in Parkinson disease?',
          options: ['Caudate nucleus', 'Subthalamic nucleus', 'Substantia nigra pars compacta', 'Nucleus basalis of Meynert', 'Cerebellar dentate nucleus'],
          answer: 2,
          explanation: 'Parkinson disease is the loss of **dopaminergic neurons of the substantia nigra pars compacta**, with **Lewy bodies (α-synuclein)**. The **caudate** atrophies in Huntington disease; the **nucleus basalis of Meynert** in Alzheimer disease; **subthalamic** lesions cause hemiballismus.'
        },
        {
          type: 'vignette',
          question: 'A 52-year-old woman has hoarseness, difficulty swallowing and weakness turning her head to the left. On examination her uvula deviates to the right and she has weakness of the left trapezius and sternocleidomastoid.',
          ask: 'Where is the lesion most likely located?',
          options: ['Left cavernous sinus', 'Left jugular foramen', 'Left internal acoustic meatus', 'Left foramen ovale', 'Right hypoglossal canal'],
          answer: 1,
          explanation: 'Involvement of **CN IX, X and XI** together points to the **jugular foramen**. Vagal palsy makes the uvula deviate **away** from the lesion. A glomus jugulare tumour or schwannoma are typical causes.'
        },
        {
          type: 'recall',
          question: 'Damage to which structure produces contralateral hemiballismus?',
          options: ['Putamen', 'Subthalamic nucleus', 'Thalamus', 'Red nucleus', 'Internal capsule'],
          answer: 1,
          explanation: 'A lesion of the **subthalamic nucleus**, usually a lacunar stroke, causes wild flinging movements of the **contralateral** limbs (**hemiballismus**). The subthalamic nucleus is part of the indirect pathway.'
        },
        {
          type: 'vignette',
          question: 'A 67-year-old man has vertical double vision, worse when reading or walking downstairs. He holds his head tilted to the left. His right eye is higher than the left and cannot look down when turned inwards.',
          ask: 'Which nerve is affected?',
          options: ['Right oculomotor nerve', 'Right trochlear nerve', 'Left trochlear nerve', 'Right abducens nerve', 'Left oculomotor nerve'],
          answer: 1,
          explanation: 'The **trochlear nerve (CN IV)** supplies the **superior oblique**, which depresses the eye in adduction. A right CN IV palsy causes right **hypertropia** and diplopia going downstairs. Patients **tilt the head away** from the lesion (to the left) to compensate.'
        }
      ]
    },

    'spinal-cord-tracts': {
      flashcards: [
        { type: 'Question', front: 'Central cord syndrome: typical patient and pattern?', back: 'Older person with cervical spondylosis after a **hyperextension** injury. Weakness **worse in the arms than the legs** (hands especially), variable sensory loss, bladder involvement.' },
        { type: 'Question', front: 'Subacute combined degeneration of the cord: cause and tracts affected?', back: '**Vitamin B12 deficiency** (or nitrous oxide use). Affects the **dorsal columns** (loss of vibration/proprioception) and **lateral corticospinal tracts** (UMN signs), plus peripheral neuropathy.' },
        { type: 'Question', front: 'Syringomyelia: pattern of sensory loss?', back: 'A fluid cavity in the central cord damages the crossing **spinothalamic fibres** → **"cape-like" loss of pain and temperature** over the shoulders and arms with preserved light touch. Associated with **Chiari I** malformation.' },
        { type: 'Question', front: 'Cauda equina syndrome: red flags?', back: '**Saddle anaesthesia**, **urinary retention** or incontinence, faecal incontinence, bilateral sciatica and leg weakness. It needs an **emergency MRI** and surgical decompression.' },
        { type: 'Question', front: 'Tabes dorsalis: cause and features?', back: '**Tertiary syphilis** damaging the **dorsal columns and roots**: sensory ataxia (positive **Romberg**), lightning pains, loss of reflexes, **Argyll Robertson pupils** (accommodate but do not react to light).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 75-year-old man falls forward and hits his chin. He now has marked weakness of both hands and arms, and much milder weakness of his legs. Cervical X-rays show spondylosis but no fracture.',
          ask: 'What is the most likely diagnosis?',
          options: ['Anterior cord syndrome', 'Central cord syndrome', 'Brown-Séquard syndrome', 'Posterior cord syndrome', 'Cauda equina syndrome'],
          answer: 1,
          explanation: '**Central cord syndrome** follows **hyperextension** in an older person with spondylosis. The arm fibres of the corticospinal tract lie **more medially**, so the **arms are weaker than the legs**. It is the most common incomplete cord syndrome.'
        },
        {
          type: 'recall',
          question: 'Which pattern of sensory loss is typical of a syrinx in the cervical cord?',
          options: ['Loss of vibration and proprioception in both legs', 'Bilateral cape-like loss of pain and temperature with preserved light touch', 'Complete sensory loss below the lesion', 'Ipsilateral loss of all sensation', 'Saddle anaesthesia'],
          answer: 1,
          explanation: 'A **syrinx** in the central canal first damages the **spinothalamic fibres crossing in the anterior white commissure**, causing **bilateral "cape" loss of pain and temperature** over the shoulders. Dorsal columns are spared early. LMN signs appear in the hands as the anterior horns become involved.'
        },
        {
          type: 'vignette',
          question: 'A 62-year-old woman on long-term metformin has tingling in her feet and unsteady walking, worse in the dark. Examination shows loss of vibration and joint-position sense, brisk knee reflexes, absent ankle reflexes and extensor plantars. Her MCV is 108 fL.',
          ask: 'What is the most likely diagnosis?',
          options: ['Multiple sclerosis', 'Subacute combined degeneration of the cord', 'Motor neuron disease', 'Guillain–Barré syndrome', 'Tabes dorsalis'],
          answer: 1,
          explanation: '**Vitamin B12 deficiency** (metformin reduces B12 absorption) causes **subacute combined degeneration**: dorsal columns + corticospinal tracts + peripheral neuropathy (hence absent ankle jerks with extensor plantars). Macrocytosis supports it. Treat with **IM hydroxocobalamin**.'
        },
        {
          type: 'recall',
          question: 'Which finding is an upper motor neuron sign?',
          options: ['Fasciculations', 'Muscle wasting', 'Hypotonia', 'Clonus', 'Absent reflexes'],
          answer: 3,
          explanation: '**UMN signs**: spastic tone (clasp-knife), **hyperreflexia**, **clonus**, extensor plantar (Babinski) and pyramidal weakness. **LMN signs**: wasting, fasciculations, hypotonia, hyporeflexia.'
        },
        {
          type: 'vignette',
          question: 'A 45-year-old man with known lumbar disc disease has new numbness around the anus and perineum, difficulty passing urine and bilateral leg pain. Post-void bladder scan shows 800 mL.',
          ask: 'What is the most appropriate next step?',
          options: ['Physiotherapy and analgesia', 'Emergency MRI of the lumbosacral spine', 'Outpatient nerve conduction studies', 'Plain lumbar X-ray', 'Epidural steroid injection'],
          answer: 1,
          explanation: '**Saddle anaesthesia + urinary retention + bilateral sciatica** = **cauda equina syndrome**. It is a surgical emergency: get an **urgent MRI** and refer for **decompression** to prevent permanent bladder, bowel and sexual dysfunction.'
        }
      ]
    },

    'stroke': {
      flashcards: [
        { type: 'Question', front: 'What is the ROSIER or FAST approach to stroke recognition?', back: '**FAST**: **F**ace drooping, **A**rm weakness, **S**peech difficulty, **T**ime to call emergency services. ROSIER adds a scoring system in the emergency department to exclude mimics (e.g. hypoglycaemia).' },
        { type: 'Question', front: 'What is the first investigation in suspected acute stroke, and why?', back: '**Non-contrast CT head** — to exclude **haemorrhage** before thrombolysis. Add CT angiography to look for a **large-vessel occlusion** suitable for thrombectomy.' },
        { type: 'Question', front: 'Lacunar stroke: cause and classic syndromes?', back: '**Small-vessel disease** (lipohyalinosis) from **hypertension** and diabetes. Syndromes: **pure motor**, pure sensory, sensorimotor, **ataxic hemiparesis** and **dysarthria–clumsy hand**. No cortical signs.' },
        { type: 'Question', front: 'What is the ABCD² score for, and what are its components?', back: 'Predicts **stroke risk after a TIA**: **A**ge ≥ 60, **B**P ≥ 140/90, **C**linical features (weakness 2, speech 1), **D**uration (≥ 60 min 2, 10–59 min 1), **D**iabetes. Current guidance: see all suspected TIAs urgently.' },
        { type: 'Question', front: 'When should anticoagulation be started after an ischaemic stroke in AF?', back: 'Usually **within 2–14 days** depending on stroke size — earlier for small strokes (ELAN trial supports early DOAC start). Exclude haemorrhage on imaging first.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 63-year-old man develops sudden weakness of his left arm and leg with slurred speech while gardening. Symptoms began 90 minutes ago. Glucose is 7.0 mmol/L and BP 186/98 mmHg.',
          ask: 'What is the most important first investigation?',
          options: ['MRI brain with diffusion-weighted imaging', 'Non-contrast CT head', 'Carotid Doppler ultrasound', 'Echocardiography', 'Lumbar puncture'],
          answer: 1,
          explanation: 'An urgent **non-contrast CT head** excludes **intracerebral haemorrhage** before thrombolysis. CT angiography is added to look for a large-vessel occlusion. Carotid imaging and echo are part of the later work-up.'
        },
        {
          type: 'recall',
          question: 'Which feature suggests a lacunar rather than a cortical stroke?',
          options: ['Aphasia', 'Visual field defect', 'Pure motor hemiparesis of face, arm and leg equally', 'Neglect', 'Apraxia'],
          answer: 2,
          explanation: 'A **lacunar infarct** in the **internal capsule** affects tightly packed fibres, producing **pure motor weakness of face, arm and leg equally**, without **cortical signs** (aphasia, neglect, field defects).'
        },
        {
          type: 'vignette',
          question: 'A 74-year-old man has a 30-minute episode of left arm weakness and slurred speech, which completely resolved. ECG shows atrial fibrillation. CT head is normal.',
          ask: 'What is the most appropriate long-term secondary prevention?',
          options: ['Aspirin 75 mg', 'Clopidogrel 75 mg', 'A direct oral anticoagulant (e.g. apixaban)', 'Dual antiplatelet therapy for life', 'No treatment needed as symptoms resolved'],
          answer: 2,
          explanation: 'A TIA with **AF** is **cardioembolic**. Prevention is with **anticoagulation** — a **DOAC** is preferred to warfarin in non-valvular AF. Antiplatelets are much less effective for AF-related stroke.'
        },
        {
          type: 'recall',
          question: 'Occlusion of which artery causes contralateral homonymous hemianopia with macular sparing?',
          options: ['Middle cerebral artery', 'Anterior cerebral artery', 'Posterior cerebral artery', 'Anterior choroidal artery', 'Basilar artery tip only'],
          answer: 2,
          explanation: 'The **posterior cerebral artery** supplies the occipital cortex. Its occlusion gives **contralateral homonymous hemianopia** with **macular sparing**, because the macular cortex has a dual supply from the MCA.'
        },
        {
          type: 'vignette',
          question: 'A 58-year-old man with poorly controlled hypertension develops sudden headache, vomiting and right-sided weakness. CT shows a hyperdense haematoma in the left putamen. BP is 210/110 mmHg.',
          ask: 'What is the most appropriate initial management?',
          options: ['IV alteplase', 'Aspirin 300 mg', 'Lower systolic BP towards 140 mmHg with IV antihypertensives', 'Mechanical thrombectomy', 'Start heparin infusion'],
          answer: 2,
          explanation: 'This is a **hypertensive intracerebral haemorrhage** (putamen is the commonest site). Early **BP lowering to a systolic target of ~140 mmHg** (INTERACT trials) reduces haematoma growth. Reverse any anticoagulants. Thrombolysis and antiplatelets are contraindicated.'
        }
      ]
    },

    'epilepsy': {
      flashcards: [
        { type: 'Question', front: 'Focal seizures: how are they classified now (ILAE 2017)?', back: 'By awareness: **focal aware** (formerly simple partial) or **focal impaired awareness** (formerly complex partial). They can spread to become **focal to bilateral tonic-clonic**.' },
        { type: 'Question', front: 'Which antiseizure drug is first-line for focal epilepsy?', back: '**Lamotrigine** or **levetiracetam** (NICE). **Carbamazepine** is an alternative. Lamotrigine needs slow titration to reduce the risk of **Stevens–Johnson syndrome**.' },
        { type: 'Question', front: 'Which antiseizure drugs can worsen absence or myoclonic seizures?', back: '**Carbamazepine**, **phenytoin**, oxcarbazepine, gabapentin and vigabatrin (sodium-channel blockers and GABAergic agents) can aggravate generalised absence and myoclonic seizures.' },
        { type: 'Question', front: 'Driving rules after a first unprovoked seizure (UK, group 1 licence)?', back: 'Stop driving and inform the DVLA. Usually **6 months** seizure-free after a first unprovoked seizure (if no abnormal findings), and **12 months** if epilepsy is diagnosed.' },
        { type: 'Question', front: 'Febrile seizures: simple vs complex?', back: '**Simple**: generalised, **< 15 min**, one in 24 h, child aged 6 months–5 years. **Complex**: focal, > 15 min, or recurrent within 24 h. Simple febrile seizures have a good prognosis.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 35-year-old man has episodes where he stares, smacks his lips and fumbles with his clothes for about a minute. He cannot remember the episodes afterwards. He often notices a rising feeling in his stomach just before.',
          ask: 'What type of seizure is this?',
          options: ['Absence seizure', 'Focal impaired awareness seizure of temporal lobe origin', 'Myoclonic seizure', 'Atonic seizure', 'Psychogenic non-epileptic seizure'],
          answer: 1,
          explanation: 'An **epigastric aura** followed by staring, **oral and manual automatisms** and amnesia for about a minute is typical of a **focal impaired awareness seizure from the temporal lobe**. Absence seizures last seconds and have no aura or post-ictal confusion.'
        },
        {
          type: 'recall',
          question: 'Which antiseizure drug requires HLA-B*15:02 testing in people of Han Chinese or Thai ancestry before starting?',
          options: ['Levetiracetam', 'Carbamazepine', 'Valproate', 'Ethosuximide', 'Topiramate'],
          answer: 1,
          explanation: '**HLA-B*15:02** strongly predicts **Stevens–Johnson syndrome/TEN** with **carbamazepine** (and phenytoin, oxcarbazepine) in people of **South-East Asian** ancestry.'
        },
        {
          type: 'vignette',
          question: 'An 18-month-old boy has a generalised seizure lasting 3 minutes during a fever of 39.5 °C from an ear infection. He is now alert and playing. This is his first event, and examination is normal.',
          ask: 'What is the most appropriate management?',
          options: ['Start daily sodium valproate', 'Arrange an urgent EEG and MRI', 'Treat the fever and infection, reassure and give safety advice', 'Lumbar puncture in all cases', 'Prescribe regular prophylactic paracetamol to prevent recurrence'],
          answer: 2,
          explanation: 'This is a **simple febrile seizure**. Management: find and treat the source of fever, **reassure** parents, and teach first aid. EEG and long-term drugs are not needed. Antipyretics do **not** prevent recurrence. Do an LP only if meningitis is suspected.'
        },
        {
          type: 'recall',
          question: 'Which antiseizure drug is associated with gingival hyperplasia, hirsutism and coarse facial features?',
          options: ['Phenytoin', 'Lamotrigine', 'Levetiracetam', 'Ethosuximide', 'Gabapentin'],
          answer: 0,
          explanation: '**Phenytoin**: gingival hyperplasia, hirsutism, coarse facies, cerebellar signs (nystagmus, ataxia) at toxic levels, osteomalacia, **teratogenicity** (fetal hydantoin syndrome) and zero-order kinetics.'
        },
        {
          type: 'vignette',
          question: 'A 22-year-old man has a generalised tonic-clonic seizure for the first time. He has been sleeping very little before exams and drinking alcohol. Examination, bloods and CT head are normal.',
          ask: 'What is the most appropriate advice about driving (UK, car licence)?',
          options: ['He can continue driving as it was provoked', 'Stop driving and inform the DVLA; usually 6 months seizure-free if investigations are normal', 'He can drive after 1 month', 'He can never drive again', 'Only stop if a second seizure occurs'],
          answer: 1,
          explanation: 'After a **first unprovoked** seizure (sleep deprivation and alcohol are not considered "provoking" by the DVLA), he must **stop driving** and **inform the DVLA**. Usually **6 months** seizure-free if EEG and imaging are normal, longer if epilepsy is diagnosed. Rules vary by country.'
        }
      ]
    },

    'meningitis': {
      flashcards: [
        { type: 'Question', front: 'Which organisms cause bacterial meningitis in adults?', back: '***Streptococcus pneumoniae*** (most common) and ***Neisseria meningitidis***. Add ***Listeria monocytogenes*** in those **> 50**, pregnant or immunocompromised.' },
        { type: 'Question', front: 'Clinical signs of meningism?', back: '**Neck stiffness**, **photophobia**, **Kernig sign** (pain on extending the knee with the hip flexed) and **Brudzinski sign** (neck flexion causes hip/knee flexion). Both signs have low sensitivity.' },
        { type: 'Question', front: 'What does a non-blanching purpuric rash with meningitis suggest?', back: '**Meningococcal septicaemia** (*N. meningitidis*). Give **IM/IV benzylpenicillin** (or ceftriaxone) immediately — in the community before transfer. Risk of **Waterhouse–Friderichsen syndrome** (adrenal haemorrhage).' },
        { type: 'Question', front: 'HSV encephalitis: features and treatment?', back: 'Fever, confusion, behaviour change, seizures, focal signs. MRI: **temporal lobe** changes. CSF: lymphocytes, raised protein, **HSV PCR**. Start **IV aciclovir** immediately on suspicion.' },
        { type: 'Question', front: 'Cryptococcal meningitis: who gets it and how is it diagnosed?', back: 'HIV with **CD4 < 100**. Subacute headache, fever, very **high opening pressure**. Diagnose with **CSF cryptococcal antigen** or India ink stain. Treat with **amphotericin B + flucytosine**, then fluconazole.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 17-year-old student has fever, headache and a spreading non-blanching purpuric rash on her legs. She is drowsy with cold peripheries. The GP has called an ambulance.',
          ask: 'What should the GP do immediately?',
          options: ['Wait for the ambulance without treatment', 'Give IM benzylpenicillin', 'Take blood cultures first and then give antibiotics', 'Give oral amoxicillin', 'Perform a lumbar puncture'],
          answer: 1,
          explanation: 'Suspected **meningococcal septicaemia** is time-critical. In the community, give **IM/IV benzylpenicillin** straight away (unless there is a history of anaphylaxis). Do not delay antibiotics for cultures or transfer.'
        },
        {
          type: 'recall',
          question: 'Which organism is an important cause of meningitis in pregnant women and is not covered by cephalosporins?',
          options: ['Streptococcus pneumoniae', 'Listeria monocytogenes', 'Haemophilus influenzae', 'Neisseria meningitidis', 'Escherichia coli'],
          answer: 1,
          explanation: '***Listeria monocytogenes*** (Gram-positive rod, tumbling motility) affects **neonates, the elderly, pregnant women and the immunocompromised**. It is resistant to cephalosporins, so **ampicillin/amoxicillin** must be added.'
        },
        {
          type: 'vignette',
          question: 'A 40-year-old woman has had fever and headache for 3 days. Today she is confused, behaving oddly and had a seizure. MRI shows abnormal signal in the left temporal lobe. CSF shows lymphocytes and a raised protein.',
          ask: 'What is the most appropriate treatment while awaiting results?',
          options: ['IV ceftriaxone alone', 'IV aciclovir', 'Oral prednisolone', 'IV amphotericin B', 'Anti-tuberculous therapy'],
          answer: 1,
          explanation: 'Fever, confusion, seizures and **temporal lobe** involvement suggest **HSV-1 encephalitis**. Start **IV aciclovir** immediately — delay increases mortality and disability. Confirm with **CSF HSV PCR**.'
        },
        {
          type: 'recall',
          question: 'Which CSF finding is most typical of cryptococcal meningitis in advanced HIV?',
          options: ['Neutrophils with low glucose and normal pressure', 'Very high opening pressure with a positive cryptococcal antigen', 'Normal CSF in all cases', 'Oligoclonal bands', 'Xanthochromia'],
          answer: 1,
          explanation: 'Cryptococcal meningitis typically shows a **very high opening pressure**, modest lymphocytosis, and a positive **cryptococcal antigen** (or India ink). **Repeated LPs** to lower pressure are part of treatment.'
        },
        {
          type: 'vignette',
          question: 'A 3-month-old baby is irritable, feeding poorly and febrile. The anterior fontanelle is bulging. There is no rash.',
          ask: 'Which sign is most useful in recognising meningitis in this age group?',
          options: ['Kernig sign', 'Brudzinski sign', 'Bulging fontanelle', 'Neck stiffness', 'Photophobia'],
          answer: 2,
          explanation: 'Infants rarely show classic meningism. Signs are **non-specific** — irritability, poor feeding, fever or hypothermia, lethargy — with a **bulging fontanelle**. Kernig/Brudzinski signs and neck stiffness are unreliable under 1 year.'
        }
      ]
    },

    'neurological-examination': {
      flashcards: [
        { type: 'Question', front: 'How is muscle power graded (MRC scale)?', back: '**0** no contraction · **1** flicker · **2** movement with gravity removed · **3** against gravity · **4** against some resistance · **5** normal power.' },
        { type: 'Question', front: 'Pronator drift: what does it test?', back: 'With arms outstretched, palms up and eyes closed, the arm drifts downward and **pronates** in a **subtle UMN (pyramidal) weakness**. It is sensitive for contralateral hemisphere lesions.' },
        { type: 'Question', front: 'What does a unilateral fixed dilated pupil in a drowsy patient suggest?', back: '**Uncal (transtentorial) herniation** compressing the **ipsilateral CN III**. It is a neurosurgical emergency — urgent CT and ICP management.' },
        { type: 'Question', front: 'What are the signs of a peripheral (length-dependent) polyneuropathy?', back: '**Glove-and-stocking** sensory loss, distal weakness and wasting, **reduced or absent ankle reflexes** first. Common causes: diabetes, alcohol, B12 deficiency, hypothyroidism, chemotherapy.' },
        { type: 'Question', front: 'Myasthenia gravis: examination findings?', back: '**Fatigable** weakness — ptosis worsening on sustained upgaze, diplopia, proximal weakness. **Pupils and reflexes are normal** and sensation is intact. Ice-pack test may improve ptosis.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 29-year-old man had diarrhoea 2 weeks ago. He now has weakness of both legs that has spread to his arms over 3 days, with tingling in his feet. Reflexes are absent in all four limbs. Sensation is mostly preserved.',
          ask: 'Besides confirming the diagnosis, what is the most important monitoring?',
          options: ['Daily serum creatine kinase', 'Serial forced vital capacity (FVC)', 'Hourly blood glucose', 'Daily EEG', 'Weekly MRI brain'],
          answer: 1,
          explanation: 'Ascending weakness with **areflexia** after a **Campylobacter** infection = **Guillain–Barré syndrome**. Respiratory muscle weakness can develop quickly, so monitor **FVC** (not SpO₂) — FVC < 20 mL/kg suggests the need for ICU and ventilation. Treat with **IV immunoglobulin** or plasma exchange.'
        },
        {
          type: 'recall',
          question: 'A patient can lift his arm against gravity but not against any resistance. What is his MRC power grade?',
          options: ['1', '2', '3', '4', '5'],
          answer: 2,
          explanation: 'MRC **grade 3** = movement **against gravity but not resistance**. Grade 2 = movement only with gravity eliminated; grade 4 = against some resistance.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old man with a head injury becomes increasingly drowsy (GCS 10). His right pupil is now dilated and sluggish, and he has left-sided weakness.',
          ask: 'What is the most likely explanation?',
          options: ['Left uncal herniation', 'Right uncal (transtentorial) herniation from a right-sided haematoma', 'Brainstem stroke', 'Horner syndrome', 'Optic neuritis'],
          answer: 1,
          explanation: 'A **right-sided mass** (e.g. extradural or subdural haematoma) pushes the right **uncus** over the tentorium, compressing the **right CN III** (dilated pupil) and the corticospinal tracts, giving **left** weakness. He needs an urgent CT and neurosurgery.'
        },
        {
          type: 'recall',
          question: 'Which finding is typical of a length-dependent diabetic polyneuropathy?',
          options: ['Brisk ankle reflexes', 'Glove-and-stocking sensory loss with reduced ankle reflexes', 'Proximal weakness with normal sensation', 'Unilateral foot drop only', 'Cape-like loss of pain sensation'],
          answer: 1,
          explanation: 'Diabetic peripheral neuropathy is **symmetrical, distal, sensory > motor**, with **glove-and-stocking** loss and **reduced ankle reflexes**. Screen feet with a 10 g monofilament to prevent ulcers.'
        },
        {
          type: 'vignette',
          question: 'A 48-year-old man has right arm weakness. With his eyes closed and arms outstretched, the right arm slowly drifts downward and turns palm-down. Right-sided reflexes are brisk.',
          ask: 'Where is the lesion most likely located?',
          options: ['Right cerebral hemisphere', 'Left cerebral hemisphere or left corticospinal pathway above the decussation', 'Right brachial plexus', 'Right C7 nerve root', 'Right ulnar nerve'],
          answer: 1,
          explanation: '**Pronator drift** with **brisk reflexes** indicates a **UMN** lesion of the pyramidal tract. Above the medullary decussation, the lesion is **contralateral** — in the **left** hemisphere or brainstem.'
        }
      ]
    }

  });
})();
