/* MhnD MedHub — Nervous System (brain, spinal cord & nerves) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'nervous',
    name: 'Nervous System',
    organ: 'Brain & Spinal Cord',
    icon: 'brain',
    description: 'Neuroanatomy, cranial nerves, spinal tracts, stroke, seizures, meningitis and the neurological exam.',
    tags: ['brain', 'neuro', 'neurology', 'spinal cord', 'nerves', 'cns', 'cranial nerves'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'neuroanatomy-cranial-nerves',
            title: 'Neuroanatomy & Cranial Nerves',
            subtitle: 'Cortical lobes, cerebral arteries and the 12 cranial nerves',
            keywords: ['lobes', 'broca', 'wernicke', 'homunculus', 'circle of willis', 'mca', 'aca', 'pca', 'cranial nerves', 'oculomotor', 'facial nerve', 'bell palsy', 'hypoglossal'],
            summary: {
              overview: 'Clinical neuroanatomy is about **localisation**. Knowing what each lobe does, which artery supplies it and where each cranial nerve runs lets you turn a set of signs into a precise lesion site.',
              sections: [
                {
                  heading: 'Cortical lobes',
                  points: [
                    '**Frontal:** primary motor cortex (precentral gyrus), executive function and personality, frontal eye fields, **Broca area** (dominant inferior frontal gyrus → expressive aphasia).',
                    '**Parietal:** primary somatosensory cortex (postcentral gyrus). Dominant lesion → Gerstmann syndrome; non-dominant → **hemineglect**.',
                    '**Temporal:** hearing, memory (hippocampus), **Wernicke area** (dominant superior temporal gyrus → receptive aphasia).',
                    '**Occipital:** primary visual cortex → contralateral homonymous hemianopia (often with macular sparing).'
                  ]
                },
                {
                  heading: 'Arterial territories',
                  points: [
                    'Homunculus: **leg** on the medial surface (**ACA**); **face and arm** on the lateral surface (**MCA**).',
                    '**ACA stroke:** contralateral **leg > arm** weakness and sensory loss, behavioural change, urinary incontinence.',
                    '**MCA stroke:** contralateral **face and arm > leg** weakness, homonymous hemianopia, **aphasia** (dominant) or **neglect** (non-dominant).',
                    '**PCA stroke:** contralateral homonymous hemianopia **with macular sparing**.'
                  ]
                },
                {
                  heading: 'Cranial nerves — key functions',
                  points: [
                    '**III** oculomotor: most extraocular muscles, levator palpebrae, pupillary constriction. **IV** trochlear: superior oblique (looking down and in). **VI** abducens: lateral rectus.',
                    '**V** trigeminal: facial sensation, muscles of mastication, corneal reflex (afferent). **VII** facial: facial expression, taste to the anterior ⅔ of the tongue, lacrimation, stapedius.',
                    '**IX** glossopharyngeal: taste to the posterior ⅓, gag (afferent), carotid sinus/body. **X** vagus: palate, larynx, gag (efferent), parasympathetic supply to viscera.',
                    '**XI** accessory: sternocleidomastoid and trapezius. **XII** hypoglossal: tongue — it **deviates towards the side of the lesion**.',
                    'Brainstem nuclei: **midbrain** III–IV · **pons** V–VIII · **medulla** IX–XII.'
                  ]
                }
              ],
              pearls: [
                '**Compressive CN III palsy** (PCom aneurysm, uncal herniation) affects the **pupil early**, because the parasympathetic fibres run on the outside of the nerve. **Diabetic (ischaemic) CN III palsy** usually **spares the pupil**.',
                '**UMN facial weakness** (stroke) **spares the forehead** because the upper face has bilateral cortical supply. **LMN facial palsy** (Bell palsy) affects the **whole half of the face**.',
                'Broca aphasia: non-fluent speech, intact comprehension, patient aware and frustrated. Wernicke aphasia: fluent but meaningless speech, poor comprehension, patient often unaware.'
              ],
              redFlags: [
                'Painful CN III palsy with a **dilated pupil** → posterior communicating artery **aneurysm** until proven otherwise → urgent CT angiography.',
                'Sudden aphasia, hemiparesis or facial droop → **stroke** — activate the stroke pathway (time is brain).'
              ],
              sources: ['Snell — Clinical Neuroanatomy', 'Crossman & Neary — Neuroanatomy: An Illustrated Colour Text', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Broca vs Wernicke aphasia — location and features?', back: '**Broca** (dominant inferior frontal gyrus): **non-fluent**, comprehension intact. **Wernicke** (dominant superior temporal gyrus): **fluent but meaningless**, poor comprehension.' },
              { type: 'Question', front: 'Why does a compressive CN III palsy dilate the pupil early?', back: 'The **parasympathetic pupillomotor fibres** lie on the **outside** of the nerve, so external compression (e.g. PCom aneurysm) affects them first. Ischaemic (diabetic) palsy spares them.' },
              { type: 'Question', front: 'How do you tell a UMN from an LMN facial palsy?', back: '**UMN** (e.g. stroke): **forehead spared** (bilateral cortical input to the upper face). **LMN** (e.g. Bell palsy): **whole half of the face**, including the forehead.' },
              { type: 'Question', front: 'Which way does the tongue deviate in a hypoglossal nerve lesion?', back: '**Towards the side of the lesion** — the healthy genioglossus pushes the tongue across.' },
              { type: 'Question', front: 'ACA vs MCA stroke — which limb is worse?', back: '**ACA:** contralateral **leg** worse than arm. **MCA:** contralateral **face and arm** worse than leg (+ aphasia or neglect).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 52-year-old woman presents with the "worst headache of her life" and a drooping left eyelid. Her left eye is deviated down and out, and the left pupil is dilated and unreactive to light.',
                ask: 'What is the most likely cause?',
                options: ['Diabetic mononeuropathy of CN III', 'Aneurysm of the left posterior communicating artery', 'Left cavernous sinus thrombosis', 'Myasthenia gravis', 'Left Horner syndrome'],
                answer: 1,
                explanation: 'A **painful CN III palsy with pupil involvement** (ptosis, "down and out" eye, fixed dilated pupil) suggests **external compression**, classically a **PCom aneurysm**. Here the thunderclap headache suggests rupture. Diabetic CN III palsy usually spares the pupil. Horner syndrome causes a **small** pupil with mild ptosis. Myasthenia never affects the pupil.'
              },
              {
                type: 'vignette',
                question: 'A 34-year-old man wakes with a drooping right side of his face. He cannot wrinkle his right forehead or close his right eye, and sounds seem unusually loud in his right ear. Limb examination is normal.',
                ask: 'Where is the lesion?',
                options: ['Left motor cortex', 'Left internal capsule', 'Right facial nerve (lower motor neuron)', 'Right trigeminal nerve', 'Right cerebellar hemisphere'],
                answer: 2,
                explanation: 'Weakness of the **whole** right face, **including the forehead**, indicates a **lower motor neuron** lesion of the **right facial nerve** (Bell palsy). Hyperacusis reflects stapedius paralysis. A cortical or capsular (UMN) lesion would be on the **left** and would **spare the forehead**, usually with arm weakness too.'
              },
              {
                type: 'vignette',
                question: 'After a stroke, a 67-year-old right-handed man understands instructions and follows commands, but his speech is slow, effortful and telegraphic. He is clearly frustrated by it.',
                ask: 'Where is the lesion most likely located?',
                options: ['Left superior temporal gyrus', 'Left inferior frontal gyrus', 'Right inferior frontal gyrus', 'Arcuate fasciculus', 'Left occipital lobe'],
                answer: 1,
                explanation: 'Non-fluent, effortful speech with **preserved comprehension** and insight is **Broca (expressive) aphasia**, from a lesion of the **dominant (left) inferior frontal gyrus** (superior MCA division). Wernicke aphasia (superior temporal gyrus) gives fluent speech with poor comprehension. Arcuate fasciculus damage causes conduction aphasia (poor repetition).'
              },
              {
                type: 'vignette',
                question: 'A 71-year-old woman develops sudden weakness and numbness of her right leg. Her right arm is only mildly affected and her face is spared. She has also become apathetic and has urinary incontinence.',
                ask: 'Which artery is most likely occluded?',
                options: ['Left middle cerebral artery', 'Left anterior cerebral artery', 'Right anterior cerebral artery', 'Left posterior cerebral artery', 'Basilar artery'],
                answer: 1,
                explanation: '**Leg-predominant** contralateral weakness and sensory loss, with frontal features (apathy, incontinence), indicates the **anterior cerebral artery** territory, which supplies the **medial** cortex where the leg is represented. The deficit is on the right, so the occlusion is in the **left ACA**.'
              },
              {
                type: 'recall',
                question: 'When a patient protrudes their tongue, it deviates to the left. There are fasciculations and wasting of the left half of the tongue.',
                ask: 'Which nerve is damaged?',
                options: ['Right hypoglossal nerve', 'Left hypoglossal nerve', 'Left glossopharyngeal nerve', 'Left vagus nerve', 'Right facial nerve'],
                answer: 1,
                explanation: 'The tongue deviates **towards the side of a hypoglossal lesion**, because the intact genioglossus on the other side pushes it across. Wasting and fasciculations confirm a **lower motor neuron** lesion of the **left CN XII**.'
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
            id: 'spinal-cord-tracts',
            title: 'Spinal Cord Tracts, UMN vs LMN & Reflexes',
            subtitle: 'Where pathways cross, classic cord syndromes and the reflex roots',
            keywords: ['corticospinal', 'dorsal column', 'spinothalamic', 'decussation', 'brown-sequard', 'umn', 'lmn', 'reflexes', 'babinski', 'anterior cord syndrome', 'subacute combined degeneration', 'als', 'syringomyelia'],
            summary: {
              overview: 'Three long tracts explain most spinal cord syndromes: the **corticospinal tract** (motor), the **dorsal columns** (fine touch, vibration, proprioception) and the **spinothalamic tract** (pain, temperature). What matters is **where each one crosses** the midline.',
              sections: [
                {
                  heading: 'The three long tracts',
                  points: [
                    '**Lateral corticospinal:** motor cortex → internal capsule → **decussates in the medullary pyramids** → descends ipsilaterally in the cord → anterior horn cell.',
                    '**Dorsal column–medial lemniscus:** ascends **ipsilaterally** → **crosses in the medulla** → medial lemniscus → thalamus (VPL) → cortex.',
                    '**Spinothalamic:** pain/temperature fibres **cross within 1–2 segments** in the anterior white commissure → ascend **contralaterally**.'
                  ]
                },
                {
                  heading: 'UMN vs LMN signs',
                  points: [
                    '**Upper motor neuron:** weakness in a pyramidal pattern, **spasticity**, **hyperreflexia**, clonus, **upgoing plantar** (Babinski), little wasting.',
                    '**Lower motor neuron:** **flaccid** weakness, **hypo-/areflexia**, **wasting**, **fasciculations**, downgoing plantar.',
                    'Mixed UMN + LMN signs without sensory loss → **motor neurone disease (ALS)**.',
                    'Acute cord injury can cause **spinal shock** (flaccid, areflexic) before UMN signs appear.'
                  ]
                },
                {
                  heading: 'Reflex roots',
                  points: [
                    '**Biceps C5–C6 · brachioradialis C6 · triceps C7.**',
                    '**Knee (patellar) L3–L4 · ankle (Achilles) S1.**',
                    'Mnemonic: "S1–2 buckle my shoe, L3–4 kick the door, C5–6 pick up sticks, C7–8 lay them straight".'
                  ]
                },
                {
                  heading: 'Classic cord syndromes',
                  points: [
                    '**Brown-Séquard (hemisection):** ipsilateral UMN weakness and loss of **vibration/proprioception**; **contralateral** loss of **pain/temperature** 1–2 levels below.',
                    '**Anterior cord (anterior spinal artery):** bilateral paralysis and loss of pain/temperature, with **dorsal columns spared** (e.g. after aortic surgery).',
                    '**Central cord:** **arms > legs**, often after hyperextension in elderly people with cervical spondylosis. **Syringomyelia:** "cape-like" loss of pain/temperature.',
                    '**Subacute combined degeneration (B12):** dorsal columns + lateral corticospinal tracts. **Tabes dorsalis (syphilis):** dorsal columns only.'
                  ]
                }
              ],
              pearls: [
                'A lesion **above** the pyramidal decussation causes **contralateral** weakness; a lesion **in the cord** causes **ipsilateral** weakness below it.',
                'Absent ankle jerks + upgoing plantars → think of **B12 deficiency**, Friedreich ataxia, MND or a combined conus/cauda lesion.',
                'Spinal cord compression is suspected from a **sensory level** on the trunk — examine for it in any patient with bilateral leg weakness.'
              ],
              redFlags: [
                'Back pain with bilateral leg weakness, a sensory level or urinary retention → **spinal cord compression** → urgent whole-spine MRI.',
                'Saddle anaesthesia, bladder/bowel dysfunction and bilateral sciatica → **cauda equina syndrome** → emergency MRI and decompression.'
              ],
              sources: ['Snell — Clinical Neuroanatomy', 'Kandel — Principles of Neural Science', 'Oxford Handbook of Clinical Medicine']
            },
            flashcards: [
              { type: 'Question', front: 'Where do the corticospinal, dorsal column and spinothalamic pathways cross?', back: '**Corticospinal:** medullary pyramids. **Dorsal columns:** medulla (internal arcuate fibres). **Spinothalamic:** within **1–2 segments** of entry, in the spinal cord.' },
              { type: 'Term', front: 'Brown-Séquard syndrome', back: 'Cord **hemisection** → **ipsilateral** weakness (UMN) and loss of vibration/proprioception; **contralateral** loss of pain and temperature 1–2 levels below.' },
              { type: 'Question', front: 'List the upper motor neuron signs.', back: '**Spasticity, hyperreflexia, clonus, upgoing plantar (Babinski)**, pyramidal weakness, minimal wasting.' },
              { type: 'Question', front: 'Which root is tested by the ankle reflex and by the knee reflex?', back: 'Ankle → **S1**. Knee → **L3–L4**.' },
              { type: 'Term', front: 'Anterior cord syndrome', back: 'Infarction in the **anterior spinal artery** territory → bilateral paralysis + loss of pain/temperature below the lesion, with **preserved vibration and proprioception** (dorsal columns).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 25-year-old man is stabbed in the back and suffers a hemisection of the right side of his spinal cord at T10.',
                ask: 'Which deficit is expected on the LEFT side below the lesion?',
                options: ['Loss of vibration sense', 'Spastic weakness', 'Loss of pain and temperature sensation', 'Loss of proprioception', 'Absent knee reflex'],
                answer: 2,
                explanation: 'In **Brown-Séquard syndrome**, the spinothalamic tract has already crossed, so **pain and temperature are lost on the opposite (left) side**, starting 1–2 segments below the lesion. The corticospinal tract and dorsal columns run ipsilaterally in the cord, so **weakness and loss of vibration/proprioception are on the right**.'
              },
              {
                type: 'vignette',
                question: 'A 62-year-old woman with pernicious anaemia has progressive unsteadiness, worse in the dark. She has lost vibration and joint position sense in her feet, has a positive Romberg test, a spastic gait and extensor plantar responses.',
                ask: 'Which spinal cord tracts are affected?',
                options: ['Spinothalamic tracts only', 'Dorsal columns and lateral corticospinal tracts', 'Anterior horn cells only', 'Anterior spinal artery territory', 'Dorsal root ganglia only'],
                answer: 1,
                explanation: '**Subacute combined degeneration** (vitamin B12 deficiency) causes demyelination of the **dorsal columns** (loss of vibration/proprioception, sensory ataxia, positive Romberg) and the **lateral corticospinal tracts** (spasticity, extensor plantars). It may coexist with peripheral neuropathy, which can make ankle jerks absent. Treat with **parenteral B12**.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old man has 9 months of progressive weakness. Examination: wasting and fasciculations in the hands and tongue, together with brisk reflexes and upgoing plantars. Sensation is entirely normal.',
                ask: 'What is the most likely diagnosis?',
                options: ['Multiple sclerosis', 'Amyotrophic lateral sclerosis (motor neurone disease)', 'Guillain–Barré syndrome', 'Cervical radiculopathy', 'Myasthenia gravis'],
                answer: 1,
                explanation: 'A combination of **UMN signs** (hyperreflexia, upgoing plantars) and **LMN signs** (wasting, fasciculations) across several regions, with **no sensory involvement**, is classic for **ALS**. It affects both the corticospinal tracts and anterior horn cells. Guillain–Barré is areflexic. Myasthenia has no fasciculations or UMN signs.'
              },
              {
                type: 'recall',
                question: 'Which spinal root is mainly tested by the ankle (Achilles) reflex?',
                options: ['L2', 'L4', 'L5', 'S1', 'S3'],
                answer: 3,
                explanation: 'The **ankle jerk** tests **S1** (tibial nerve). The **knee jerk** tests L3–L4. There is no good reflex for **L5** — test it with great-toe extension and ankle dorsiflexion power. Loss of the ankle jerk with lateral foot numbness suggests an S1 radiculopathy (e.g. L5/S1 disc).'
              },
              {
                type: 'vignette',
                question: 'After open repair of a thoracoabdominal aortic aneurysm, a 70-year-old man cannot move his legs and has lost pain and temperature sensation below the umbilicus. Vibration and joint position sense in his toes are preserved.',
                ask: 'What is the most likely mechanism?',
                options: ['Posterior spinal artery infarction', 'Anterior spinal artery infarction', 'Spinal epidural haematoma compressing the dorsal columns', 'Central cord syndrome', 'Bilateral femoral nerve injury'],
                answer: 1,
                explanation: 'Aortic surgery can interrupt the **artery of Adamkiewicz**, which feeds the **anterior spinal artery**. The result is **anterior cord syndrome**: corticospinal and spinothalamic tracts are lost (paraplegia, loss of pain/temperature), but the **dorsal columns**, supplied by the posterior spinal arteries, are **spared**.'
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
            id: 'stroke',
            title: 'Stroke & TIA',
            subtitle: 'Ischaemic vs haemorrhagic stroke, thrombolysis, thrombectomy and secondary prevention',
            keywords: ['stroke', 'cva', 'tia', 'ischaemic', 'haemorrhage', 'thrombolysis', 'alteplase', 'tenecteplase', 'thrombectomy', 'fast', 'nihss', 'wallenberg', 'lacunar', 'subarachnoid', 'carotid endarterectomy'],
            summary: {
              overview: 'Stroke is a sudden focal neurological deficit of vascular origin. About **85%** are **ischaemic** (thrombotic, embolic or small-vessel lacunar) and ~15% are **haemorrhagic**. Every minute of large-vessel occlusion destroys about 2 million neurons, so the goals are **rapid recognition, imaging and reperfusion**.',
              sections: [
                {
                  heading: 'Recognition & first steps',
                  points: [
                    '**FAST:** Face drooping, Arm weakness, Speech difficulty → Time to call. Score severity with the **NIHSS**.',
                    'Check **capillary glucose** — hypoglycaemia is a common stroke mimic.',
                    'Urgent **non-contrast CT** to exclude haemorrhage; **CT angiography** to look for a large-vessel occlusion (± CT perfusion).',
                    'Establish the time **last known well** — it defines eligibility for reperfusion.'
                  ]
                },
                {
                  heading: 'Acute ischaemic stroke treatment',
                  points: [
                    '**IV thrombolysis** (alteplase or tenecteplase) within **4.5 h** of onset if there are no contraindications.',
                    'BP must be **< 185/110 mmHg** before thrombolysis and kept **< 180/105** for 24 h afterwards.',
                    '**Mechanical thrombectomy** for anterior large-vessel occlusion within **6 h**, and up to **24 h** if perfusion imaging shows salvageable tissue.',
                    'Not eligible for reperfusion → **aspirin 300 mg** once haemorrhage is excluded (after thrombolysis, wait 24 h). Minor stroke / high-risk TIA → **aspirin + clopidogrel for 21 days**.'
                  ]
                },
                {
                  heading: 'Stroke syndromes',
                  points: [
                    '**Lacunar** (small-vessel, hypertension): pure motor (internal capsule), pure sensory (thalamus), ataxic hemiparesis — no cortical signs.',
                    '**Posterior circulation:** vertigo, ataxia, diplopia, dysarthria, dysphagia, "crossed" signs (ipsilateral cranial nerve + contralateral body).',
                    '**Lateral medullary (Wallenberg — PICA/vertebral):** ipsilateral facial pain/temperature loss, **contralateral** body pain/temperature loss, dysphagia, hoarseness, Horner syndrome, ataxia, vertigo.',
                    '**Subarachnoid haemorrhage:** **thunderclap headache**; CT first; if CT is negative after 6 h → LP for **xanthochromia** (≥ 12 h after onset); give **nimodipine**.'
                  ]
                },
                {
                  heading: 'Secondary prevention',
                  points: [
                    'Long-term antiplatelet (e.g. **clopidogrel**) for non-cardioembolic stroke; high-intensity **statin**; **BP control**.',
                    '**AF** → anticoagulation (DOAC), started early according to infarct size.',
                    'Symptomatic **carotid stenosis 50–99%** (especially ≥ 70%) → **carotid endarterectomy** ideally **within 2 weeks**.',
                    'Smoking cessation, diabetes control, exercise and swallowing assessment before oral intake.'
                  ]
                }
              ],
              pearls: [
                'TIA means symptoms resolve (usually < 1 h) **without infarction on imaging**, but the early stroke risk is high — assess urgently.',
                'In haemorrhagic stroke: **reverse anticoagulation** (e.g. prothrombin complex concentrate, idarucizumab, andexanet) and lower systolic BP towards ~140 mmHg.',
                'Wake-up stroke may still qualify for thrombolysis if MRI shows a **DWI–FLAIR mismatch**.'
              ],
              redFlags: [
                'Any acute focal deficit → **stroke pathway immediately**; do not wait for symptoms to "settle".',
                'Thunderclap headache (peak intensity within a minute) → **SAH** until proven otherwise.',
                'Falling GCS after stroke → haemorrhagic transformation, oedema or hydrocephalus → urgent CT and neurosurgical review.'
              ],
              sources: ['AHA/ASA Guidelines for the Early Management of Acute Ischemic Stroke (2019 update)', 'ESO Guidelines on Intravenous Thrombolysis and Thrombectomy', 'NICE NG128 — Stroke and TIA']
            },
            flashcards: [
              { type: 'Question', front: 'What is the time window for IV thrombolysis in acute ischaemic stroke?', back: 'Within **4.5 hours** of symptom onset (last known well), after CT excludes haemorrhage and with BP < 185/110 mmHg.' },
              { type: 'Question', front: 'When is mechanical thrombectomy indicated?', back: 'Anterior circulation **large-vessel occlusion** within **6 h**, or **6–24 h** if perfusion imaging shows salvageable penumbra.' },
              { type: 'Term', front: 'Lateral medullary (Wallenberg) syndrome', back: 'PICA/vertebral occlusion → **ipsilateral** facial pain/temp loss, Horner, ataxia, dysphagia, hoarseness, vertigo + **contralateral** body pain/temp loss.' },
              { type: 'Clinical prompt', front: 'Thunderclap headache, CT head normal at 14 hours. Next step?', back: '**Lumbar puncture** looking for **xanthochromia** (bilirubin from red-cell breakdown), done ≥ 12 h after onset.' },
              { type: 'Question', front: 'Symptomatic carotid stenosis — when is endarterectomy recommended?', back: 'Ipsilateral stenosis **50–99%** (strongest benefit at **70–99%**), ideally **within 2 weeks** of the TIA or minor stroke.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 68-year-old woman develops sudden right arm and face weakness with expressive aphasia. She was last seen well 2 hours ago. Glucose 6.1 mmol/L. Non-contrast CT shows no haemorrhage. BP 172/94 mmHg. She takes no anticoagulants and has no recent surgery or bleeding.',
                ask: 'What is the most appropriate treatment?',
                options: ['Aspirin 300 mg and observe', 'IV thrombolysis (alteplase or tenecteplase)', 'Lower BP to below 120/80 mmHg first', 'Start therapeutic heparin', 'Wait 24 hours for an MRI'],
                answer: 1,
                explanation: 'She is within **4.5 hours**, haemorrhage is excluded and her BP is **< 185/110 mmHg**, so she should receive **IV thrombolysis** without delay (and CTA to assess for thrombectomy). Aggressive BP lowering can extend the infarct. Aspirin is given to patients who are not eligible for thrombolysis, or 24 h after it. Heparin has no role in acute stroke.'
              },
              {
                type: 'vignette',
                question: 'A 74-year-old man was last known well 10 hours ago and now has left hemiplegia and gaze deviation. CT shows no haemorrhage and only a small established infarct. CT angiography shows a right M1 middle cerebral artery occlusion, and CT perfusion shows a large area of salvageable penumbra.',
                ask: 'What is the most appropriate treatment?',
                options: ['IV thrombolysis alone', 'Mechanical thrombectomy', 'Aspirin only — he is outside all treatment windows', 'Decompressive craniectomy', 'Carotid endarterectomy'],
                answer: 1,
                explanation: 'For an anterior **large-vessel occlusion**, **mechanical thrombectomy** is effective up to **24 hours** when perfusion imaging shows a favourable mismatch (DAWN/DEFUSE-3). He is outside the 4.5-h thrombolysis window. Carotid endarterectomy is for secondary prevention of carotid stenosis, not for an intracranial occlusion.'
              },
              {
                type: 'vignette',
                question: 'A 59-year-old man has sudden vertigo, vomiting, hoarseness and difficulty swallowing. Examination: loss of pain and temperature on the right side of his face and the left side of his body, right-sided Horner syndrome and right-limb ataxia.',
                ask: 'Which artery is most likely occluded?',
                options: ['Left middle cerebral artery', 'Right posterior inferior cerebellar artery (or vertebral artery)', 'Basilar artery tip', 'Right anterior cerebral artery', 'Left lenticulostriate artery'],
                answer: 1,
                explanation: 'This is **lateral medullary (Wallenberg) syndrome** on the **right**. The ipsilateral face (spinal trigeminal nucleus), contralateral body (spinothalamic tract), nucleus ambiguus (dysphagia, hoarseness), sympathetic fibres (Horner), vestibular nuclei and inferior cerebellar peduncle are involved. Cause: **PICA or vertebral artery** occlusion.'
              },
              {
                type: 'vignette',
                question: 'A 46-year-old woman had a sudden severe occipital headache while lifting a heavy box 14 hours ago, followed by vomiting and neck stiffness. Non-contrast CT of the head is normal.',
                ask: 'What is the most appropriate next step?',
                options: ['Discharge with analgesia', 'Lumbar puncture to look for xanthochromia', 'MRI of the cervical spine', 'Start sumatriptan for migraine', 'EEG'],
                answer: 1,
                explanation: 'A **thunderclap headache** needs **subarachnoid haemorrhage** excluded. CT sensitivity falls after 6 hours, so when CT is negative, do a **lumbar puncture ≥ 12 hours** after onset to look for **xanthochromia**. (CT angiography is an alternative in some pathways.) Discharging her, or treating it as migraine, risks a fatal re-bleed.'
              },
              {
                type: 'vignette',
                question: 'A 66-year-old man had a 40-minute episode of left-hand weakness and slurred speech 3 days ago, which resolved fully. He is in sinus rhythm. Carotid Doppler shows 80% stenosis of the right internal carotid artery.',
                ask: 'Besides antiplatelet and statin therapy, what is the best management?',
                options: ['Repeat Doppler in 6 months', 'Right carotid endarterectomy within 2 weeks', 'Left carotid endarterectomy', 'Lifelong warfarin', 'No further action — the TIA resolved'],
                answer: 1,
                explanation: 'Left-sided symptoms point to the **right hemisphere**. A **symptomatic** stenosis of **70–99%** in the corresponding (right) internal carotid artery benefits strongly from **carotid endarterectomy**, ideally **within 2 weeks** when the risk of recurrent stroke is highest. Anticoagulation is for cardioembolic causes such as AF.'
              }
            ]
          },
          {
            id: 'epilepsy',
            title: 'Epilepsy & Seizures',
            subtitle: 'Seizure types, antiseizure medications and status epilepticus',
            keywords: ['seizure', 'epilepsy', 'status epilepticus', 'absence', 'tonic-clonic', 'focal', 'juvenile myoclonic', 'valproate', 'levetiracetam', 'lamotrigine', 'carbamazepine', 'lorazepam', 'eeg'],
            summary: {
              overview: 'A seizure is a transient episode of abnormal, excessive, synchronous neuronal activity. **Epilepsy** means a tendency to recurrent **unprovoked** seizures (≥ 2 unprovoked seizures > 24 h apart, or 1 with a high recurrence risk). Always look for **provoking causes** first.',
              sections: [
                {
                  heading: 'Classification & causes',
                  points: [
                    '**Focal onset** (aware or impaired awareness; may spread to bilateral tonic-clonic) vs **generalised onset** (tonic-clonic, **absence**, myoclonic, atonic).',
                    'Provoked seizures: **hypoglycaemia**, hyponatraemia, hypocalcaemia, **alcohol/benzodiazepine withdrawal**, drugs, CNS infection, head injury, eclampsia.',
                    '**Temporal lobe seizures:** rising epigastric aura, déjà vu, smell/taste hallucinations, **automatisms** (lip-smacking).',
                    'Seizure vs syncope: **lateral tongue bite**, prolonged post-ictal confusion and head turning favour seizure.'
                  ]
                },
                {
                  heading: 'Epilepsy syndromes',
                  points: [
                    '**Childhood absence epilepsy:** brief staring spells many times a day, triggered by hyperventilation; EEG **3-Hz spike-and-wave**; treat with **ethosuximide** (or valproate).',
                    '**Juvenile myoclonic epilepsy:** teenagers, **morning myoclonic jerks**, GTCS, sleep deprivation and alcohol triggers; usually lifelong treatment.',
                    'Carbamazepine and phenytoin can **worsen** absence and myoclonic seizures.'
                  ]
                },
                {
                  heading: 'Antiseizure medications',
                  points: [
                    '**Focal:** lamotrigine or levetiracetam (carbamazepine an alternative).',
                    '**Generalised:** valproate in men; **levetiracetam or lamotrigine** in women and girls who could become pregnant.',
                    '**Valproate:** highly **teratogenic** (neural tube defects, neurodevelopmental disorders), weight gain, tremor, hepatotoxicity, pancreatitis.',
                    '**Carbamazepine:** **hyponatraemia (SIADH)**, enzyme inducer (makes the **combined pill** and other drugs fail), SJS/TEN (HLA-B*15:02). **Phenytoin:** gingival hyperplasia, hirsutism, nystagmus, ataxia.'
                  ]
                },
                {
                  heading: 'Status epilepticus',
                  points: [
                    'Seizure lasting **≥ 5 min**, or repeated seizures without recovery in between.',
                    'ABC, oxygen, check **glucose** (IV glucose ± thiamine if low or alcohol is suspected).',
                    '**0–5 min:** benzodiazepine — **IV lorazepam**, or **buccal/IM midazolam** if there is no IV access; repeat once.',
                    '**Persisting:** IV **levetiracetam, valproate or fosphenytoin**. **Refractory (~40 min):** anaesthesia (propofol/midazolam/thiopental) with intubation in ICU.'
                  ]
                }
              ],
              pearls: [
                'A first seizure needs: glucose, electrolytes (Na, Ca, Mg), ECG, neuroimaging (MRI) and an EEG.',
                'Give driving advice: most countries require a seizure-free interval (e.g. 6–12 months) before driving.',
                'Women taking enzyme-inducing drugs need **effective contraception** and high-dose **folic acid** before conception.'
              ],
              redFlags: [
                'Seizure lasting > 5 min → treat as **status epilepticus**.',
                'Seizure with fever, headache or confusion → exclude **meningitis/encephalitis** (consider aciclovir).',
                'First seizure after head trauma or with a new focal deficit → urgent CT (haemorrhage, mass).'
              ],
              sources: ['ILAE Classification of Seizure Types (2017)', 'NICE NG217 — Epilepsies in children, young people and adults (2022)', 'ESETT trial & AES Guideline for Convulsive Status Epilepticus']
            },
            flashcards: [
              { type: 'Question', front: 'Definition and first-line treatment of status epilepticus?', back: 'A seizure **≥ 5 min** (or recurrent seizures without recovery). First line: **benzodiazepine** — IV lorazepam, or buccal/IM midazolam without IV access; repeat once.' },
              { type: 'Question', front: 'Childhood absence epilepsy — EEG and drug of choice?', back: 'EEG: **3-Hz generalised spike-and-wave**. Drug: **ethosuximide** (valproate is an alternative).' },
              { type: 'Term', front: 'Juvenile myoclonic epilepsy', back: 'Teenage onset; **myoclonic jerks in the morning**, GTCS, sometimes absences; triggered by sleep deprivation and alcohol; usually needs lifelong treatment.' },
              { type: 'Question', front: 'Why is valproate avoided in women of childbearing potential?', back: 'It is highly **teratogenic** (neural tube defects, malformations) and causes **neurodevelopmental disorders** — use levetiracetam or lamotrigine.' },
              { type: 'Question', front: 'Which clinical feature best distinguishes a seizure from syncope?', back: 'A **lateral tongue bite** and **prolonged post-ictal confusion** favour seizure. Brief jerks can occur in syncope too.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 24-year-old man with epilepsy has been having a generalised tonic-clonic seizure for 7 minutes at a shopping centre. Paramedics have no IV access yet. His airway is supported and glucose is 5.8 mmol/L.',
                ask: 'What is the most appropriate next step?',
                options: ['IV phenytoin', 'Buccal (or intramuscular) midazolam', 'Oral levetiracetam', 'Wait another 10 minutes for the seizure to stop', 'Rapid-sequence intubation'],
                answer: 1,
                explanation: 'A seizure lasting **≥ 5 minutes** is **status epilepticus**. First-line treatment is a **benzodiazepine**. Without IV access, give **buccal or IM midazolam** (or rectal diazepam). IV lorazepam is used once access is available. Second-line agents (levetiracetam, valproate, fosphenytoin) follow if seizures continue after two benzodiazepine doses.'
              },
              {
                type: 'vignette',
                question: 'A 7-year-old girl has dozens of brief episodes a day in which she stops talking and stares for about 10 seconds, then carries on as if nothing happened. An episode is triggered in clinic by hyperventilation. EEG shows 3-Hz generalised spike-and-wave discharges.',
                ask: 'What is the treatment of choice?',
                options: ['Carbamazepine', 'Ethosuximide', 'Phenytoin', 'Gabapentin', 'No treatment — reassure'],
                answer: 1,
                explanation: '**Childhood absence epilepsy**: brief, frequent absences provoked by hyperventilation, with **3-Hz spike-and-wave** on EEG. First-line treatment is **ethosuximide** (or valproate if there are also GTCS). **Carbamazepine, phenytoin and gabapentin can worsen absence seizures.**'
              },
              {
                type: 'vignette',
                question: 'A 17-year-old girl has jerking of her arms in the mornings, causing her to spill drinks, and has had two generalised tonic-clonic seizures after late-night parties. EEG shows generalised polyspike-and-wave discharges.',
                ask: 'Which drug is most appropriate for her?',
                options: ['Sodium valproate', 'Levetiracetam', 'Carbamazepine', 'Phenytoin', 'Gabapentin'],
                answer: 1,
                explanation: 'This is **juvenile myoclonic epilepsy**. Valproate is very effective, but it is **highly teratogenic** and should be avoided in girls and women who could become pregnant. **Levetiracetam** (or lamotrigine, which can sometimes worsen myoclonus) is preferred. Carbamazepine and phenytoin can **aggravate myoclonic seizures**.'
              },
              {
                type: 'vignette',
                question: 'A 40-year-old woman in status epilepticus has received two doses of IV lorazepam 5 minutes apart but is still seizing 15 minutes after the first dose. Glucose and sodium are normal.',
                ask: 'What is the most appropriate next drug?',
                options: ['A third dose of lorazepam', 'IV levetiracetam (or valproate / fosphenytoin)', 'Oral carbamazepine', 'IV propofol as the next step', 'IM haloperidol'],
                answer: 1,
                explanation: 'This is **benzodiazepine-refractory status epilepticus**. The next step is a **second-line IV agent**: **levetiracetam, valproate or fosphenytoin**, which are similarly effective (ESETT trial). More benzodiazepines add respiratory depression with little benefit. **Anaesthetic agents** (propofol, midazolam infusion) are reserved for refractory status after second-line failure, with intubation in ICU.'
              },
              {
                type: 'vignette',
                question: 'A 26-year-old woman with focal epilepsy well controlled on carbamazepine becomes pregnant despite taking the combined oral contraceptive pill correctly.',
                ask: 'What is the most likely explanation?',
                options: ['Carbamazepine inhibits hepatic CYP450 enzymes', 'Carbamazepine induces hepatic enzymes, accelerating oestrogen and progestogen metabolism', 'Carbamazepine causes vomiting and malabsorption', 'Carbamazepine directly antagonises progesterone receptors', 'It is a coincidence; there is no interaction'],
                answer: 1,
                explanation: '**Carbamazepine** (like phenytoin, phenobarbital and topiramate at higher doses) is a **CYP450 enzyme inducer**. It speeds up the metabolism of contraceptive hormones, causing **contraceptive failure**. Recommend an IUD (copper or levonorgestrel) or depot progestogen, and high-dose folic acid before conception.'
              }
            ]
          },
          {
            id: 'meningitis',
            title: 'Meningitis',
            subtitle: 'Organisms by age, CSF interpretation and empirical treatment',
            keywords: ['meningitis', 'meningococcal', 'neisseria', 'pneumococcus', 'listeria', 'csf', 'lumbar puncture', 'ceftriaxone', 'dexamethasone', 'neck stiffness', 'kernig', 'brudzinski', 'encephalitis', 'tb meningitis'],
            summary: {
              overview: 'Meningitis is inflammation of the leptomeninges, most commonly caused by **viruses** or **bacteria**. **Bacterial meningitis is a medical emergency**: give **antibiotics without delay**. Do not let imaging or lumbar puncture postpone treatment.',
              sections: [
                {
                  heading: 'Organisms by age',
                  points: [
                    '**Neonates (< 1 month):** **group B Streptococcus**, *E. coli*, ***Listeria monocytogenes***.',
                    '**Children & adults:** ***Neisseria meningitidis***, ***Streptococcus pneumoniae*** (the most common in adults); *H. influenzae* type b in the unvaccinated.',
                    '**> 50 years, immunocompromised, pregnancy, alcohol use:** add ***Listeria*** (needs **ampicillin/amoxicillin**).',
                    'Viral: **enteroviruses** most common. **HSV encephalitis** (confusion, seizures, temporal lobe changes) → IV **aciclovir**.'
                  ]
                },
                {
                  heading: 'Clinical features',
                  points: [
                    'Fever, **headache**, **neck stiffness**, photophobia, vomiting and **altered mental state**. The classic triad is often incomplete.',
                    '**Kernig** sign (pain on knee extension with the hip flexed) and **Brudzinski** sign (neck flexion causes hip flexion) — specific but insensitive.',
                    'A **non-blanching petechial/purpuric rash** → **meningococcal septicaemia**.',
                    'Complications: raised ICP, seizures, SIADH, **sensorineural hearing loss**, Waterhouse–Friderichsen syndrome (adrenal haemorrhage).'
                  ]
                },
                {
                  heading: 'Management',
                  points: [
                    'Take **blood cultures**, then give **empirical antibiotics immediately**: **ceftriaxone** (or cefotaxime) ± **vancomycin** where pneumococcal resistance is a concern.',
                    'Add **ampicillin/amoxicillin** for *Listeria* risk (> 50 y, immunosuppression, pregnancy).',
                    '**Dexamethasone** before or with the first antibiotic dose — reduces hearing loss and mortality in pneumococcal meningitis.',
                    '**CT before LP** if: focal neurological deficit, papilloedema, reduced GCS, new seizures, immunocompromise or history of CNS disease. Do not delay antibiotics for the CT.',
                    'Close contacts of meningococcal disease → **single-dose ciprofloxacin** (or rifampicin) prophylaxis; notify public health.'
                  ]
                }
              ],
              table: {
                title: 'CSF interpretation',
                headers: ['Feature', 'Bacterial', 'Viral', 'Tuberculous'],
                rows: [
                  ['Appearance', 'Turbid', 'Clear', 'Clear / fibrin web'],
                  ['White cells', '↑↑ Neutrophils', '↑ Lymphocytes', '↑ Lymphocytes'],
                  ['Protein', '↑↑', 'Normal / mildly ↑', '↑↑↑ (very high)'],
                  ['Glucose (CSF:serum)', '↓↓ (< 0.4)', 'Normal (> 0.6)', '↓↓'],
                  ['Opening pressure', '↑', 'Normal / mildly ↑', '↑']
                ]
              },
              pearls: [
                'In the community, if meningococcal disease is suspected, give **IM/IV benzylpenicillin** before transfer (UK practice).',
                '**Cryptococcal meningitis** in advanced HIV: subacute headache, very high opening pressure; India ink / cryptococcal antigen.',
                '**TB meningitis:** subacute course, cranial nerve palsies, very high CSF protein and low glucose — treat early, with steroids.'
              ],
              redFlags: [
                'A **non-blanching rash** with fever → treat as meningococcal sepsis immediately.',
                'Falling GCS, papilloedema or focal signs → raised ICP — avoid LP, give antibiotics + dexamethasone, image urgently, involve ICU.',
                'Fever with confusion, seizures or behaviour change → **encephalitis** — start IV aciclovir.'
              ],
              sources: ['IDSA Practice Guidelines for Bacterial Meningitis', 'ESCMID Guideline: Diagnosis and Treatment of Acute Bacterial Meningitis (2016)', 'NICE NG240 — Meningitis (bacterial) and meningococcal disease (2024)']
            },
            flashcards: [
              { type: 'Question', front: 'Bacterial meningitis organisms in neonates?', back: '**Group B Streptococcus**, ***E. coli*** and ***Listeria monocytogenes***.' },
              { type: 'Question', front: 'Typical CSF in bacterial meningitis?', back: 'Turbid, **↑ opening pressure**, **↑↑ neutrophils**, **↑ protein**, **↓ glucose** (CSF:serum ratio < 0.4).' },
              { type: 'Question', front: 'When should a CT be done before lumbar puncture?', back: 'Focal deficit, **papilloedema**, reduced GCS, new seizure, immunocompromise or known CNS disease — but **give antibiotics first**.' },
              { type: 'Question', front: 'Why give dexamethasone in bacterial meningitis, and when?', back: 'It reduces **hearing loss and mortality** (mainly pneumococcal). Give it **before or with** the first antibiotic dose.' },
              { type: 'Question', front: 'Prophylaxis for close contacts of meningococcal disease?', back: '**Single-dose ciprofloxacin** (or rifampicin / ceftriaxone) — and notify public health.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 73-year-old man presents with fever, severe headache, neck stiffness and confusion. Blood cultures have been taken. There is no rash.',
                ask: 'Which empirical regimen is most appropriate?',
                options: ['Ceftriaxone alone', 'Ceftriaxone + vancomycin + ampicillin, with dexamethasone', 'IV aciclovir alone', 'Oral amoxicillin', 'Meropenem alone without steroids'],
                answer: 1,
                explanation: 'Adults **> 50 years** need cover for ***Listeria*** (resistant to cephalosporins), so add **ampicillin/amoxicillin** to a third-generation cephalosporin. Add **vancomycin** where penicillin-resistant pneumococcus is possible. Give **dexamethasone** with the first dose. If encephalitis cannot be excluded, add aciclovir too.'
              },
              {
                type: 'vignette',
                question: 'A 22-year-old student has had headache, photophobia and fever for 2 days. She is alert. CSF: clear, WCC 180/µL (90% lymphocytes), protein 0.6 g/L (mildly raised), glucose 3.4 mmol/L (serum 5.5 mmol/L).',
                ask: 'What is the most likely diagnosis?',
                options: ['Bacterial meningitis', 'Viral meningitis', 'Tuberculous meningitis', 'Subarachnoid haemorrhage', 'Cryptococcal meningitis'],
                answer: 1,
                explanation: 'Clear CSF, **lymphocytic** pleocytosis, **mildly raised protein** and **normal glucose** (ratio ~0.62) in an alert young adult is typical of **viral (aseptic) meningitis**, usually enteroviral. Bacterial meningitis gives neutrophils and low glucose. TB meningitis gives lymphocytes with **very high protein and low glucose**.'
              },
              {
                type: 'vignette',
                question: 'A 35-year-old man who recently moved from an endemic area has 3 weeks of headache, fever, weight loss and now double vision from a left CN VI palsy. CSF: lymphocytes 250/µL, protein 2.8 g/L, glucose 1.4 mmol/L (serum 6.0), with a fibrin web on standing.',
                ask: 'What is the most likely diagnosis?',
                options: ['Viral meningitis', 'Tuberculous meningitis', 'Meningococcal meningitis', 'Multiple sclerosis', 'Migraine with aura'],
                answer: 1,
                explanation: 'A **subacute** course, **cranial nerve palsy** (basal meningitis), **lymphocytes**, **very high protein** and **low glucose** with a **fibrin web** are classic for **TB meningitis**. Treat early with anti-TB therapy (RIPE, extended course) plus **dexamethasone**. Viral meningitis would have normal glucose. Bacterial meningitis is acute and neutrophilic.'
              },
              {
                type: 'vignette',
                question: 'A 28-year-old woman with suspected bacterial meningitis is drowsy (GCS 12) and has bilateral papilloedema.',
                ask: 'What is the most appropriate sequence of management?',
                options: ['Lumbar puncture first, then antibiotics', 'CT head, then LP, then antibiotics once CSF results are back', 'Blood cultures, then IV antibiotics and dexamethasone immediately; CT head before any LP', 'MRI brain, then antibiotics', 'Observe and repeat GCS in 1 hour'],
                answer: 2,
                explanation: '**Antibiotics must never be delayed.** Take blood cultures, then give **IV ceftriaxone (± vancomycin/ampicillin) with dexamethasone** straight away. Papilloedema and reduced GCS suggest **raised ICP**, which carries a risk of herniation with LP, so get a **CT first** and defer the LP if it is unsafe. Cultures and PCR can still identify the organism after antibiotics.'
              },
              {
                type: 'vignette',
                question: 'An 18-year-old university student is admitted with meningococcal meningitis. Her roommate is well and asks what she should do.',
                ask: 'What is the most appropriate advice for the roommate?',
                options: ['No action unless she develops symptoms', 'A single oral dose of ciprofloxacin', 'A 2-week course of oral amoxicillin', 'Lumbar puncture to check for carriage', 'IV ceftriaxone for 7 days'],
                answer: 1,
                explanation: 'Household and similarly close contacts of **meningococcal disease** should receive **chemoprophylaxis** to clear nasopharyngeal carriage: a **single dose of ciprofloxacin** (alternatives: rifampicin for 2 days, or single-dose IM ceftriaxone, which is preferred in pregnancy). Vaccination may also be offered depending on the serogroup.'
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
            id: 'neurological-examination',
            title: 'Neurological Examination & Localisation',
            subtitle: 'GCS, power grading, cerebellar signs, Romberg, gait and raised ICP',
            keywords: ['gcs', 'glasgow coma scale', 'mrc power', 'cerebellar signs', 'danish', 'romberg', 'gait', 'foot drop', 'cushing triad', 'raised icp', 'herniation', 'decorticate', 'decerebrate', 'parkinson'],
            summary: {
              overview: 'The neurological examination aims to answer one question: **where is the lesion?** Combine the pattern of weakness (UMN vs LMN), the sensory modalities lost, coordination and gait to localise it to the cortex, brainstem, cerebellum, cord, root, nerve, junction or muscle.',
              sections: [
                {
                  heading: 'Glasgow Coma Scale (3–15)',
                  points: [
                    '**Eyes (4):** spontaneous 4 · to sound 3 · to pain 2 · none 1.',
                    '**Verbal (5):** oriented 5 · confused 4 · inappropriate words 3 · incomprehensible sounds 2 · none 1.',
                    '**Motor (6):** obeys 6 · localises 5 · normal flexion/withdraws 4 · **abnormal flexion (decorticate)** 3 · **extension (decerebrate)** 2 · none 1.',
                    '**GCS ≤ 8** → the airway is at risk — consider intubation.'
                  ]
                },
                {
                  heading: 'Power, tone & coordination',
                  points: [
                    '**MRC power:** 0 none · 1 flicker · 2 movement with gravity eliminated · 3 against gravity · 4 against some resistance · 5 normal.',
                    '**Cerebellar signs (DANISH):** Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred (scanning) speech, Hypotonia — **ipsilateral** to the lesion.',
                    '**Romberg positive** (steady with eyes open, falls with eyes closed) = **sensory ataxia** (dorsal columns or large-fibre neuropathy), not cerebellar.',
                    '**Parkinsonism:** resting tremor, **cogwheel rigidity**, bradykinesia, postural instability, shuffling gait.'
                  ]
                },
                {
                  heading: 'Gait patterns',
                  points: [
                    '**Hemiplegic:** circumduction of a stiff leg with a flexed arm (stroke).',
                    '**High-stepping:** **foot drop** (common peroneal nerve palsy or L5 radiculopathy).',
                    '**Waddling:** proximal muscle weakness (myopathy). **Broad-based ataxic:** cerebellar.',
                    '**Shuffling, festinating:** Parkinson disease. **Magnetic:** normal-pressure hydrocephalus.'
                  ]
                },
                {
                  heading: 'Raised intracranial pressure',
                  points: [
                    'Headache worse lying down or in the morning, vomiting, **papilloedema**, falling GCS.',
                    '**Cushing reflex:** **hypertension, bradycardia, irregular breathing** — a late, pre-herniation sign.',
                    '**Uncal herniation:** compression of CN III → **ipsilateral fixed, dilated pupil**, then contralateral hemiparesis.',
                    'Initial management: head up 30°, airway, osmotherapy (mannitol / hypertonic saline), urgent neurosurgical review.'
                  ]
                }
              ],
              pearls: [
                'Decorticate posture (flexed arms) = lesion **above the red nucleus**; decerebrate (extended arms) = **brainstem** lesion — worse prognosis.',
                'Common peroneal palsy (fibular head) weakens dorsiflexion **and eversion**; L5 radiculopathy also weakens **inversion** (tibialis posterior).',
                'Pronator drift is a sensitive sign of a subtle UMN lesion.'
              ],
              redFlags: [
                'A **unilateral fixed dilated pupil** in a drowsy patient → herniation — emergency CT and neurosurgery.',
                '**Cushing triad** after head injury → critically raised ICP.',
                'New ataxia with headache and vomiting → posterior fossa haemorrhage or infarct can compress the brainstem — urgent imaging.'
              ],
              sources: ['Teasdale & Jennett — Glasgow Coma Scale', 'Macleod\'s Clinical Examination', 'Oxford Handbook of Clinical Medicine']
            },
            flashcards: [
              { type: 'Question', front: 'What are the three components of the GCS and their maximum scores?', back: '**Eyes 4 + Verbal 5 + Motor 6 = 15** (minimum 3). GCS ≤ 8 → protect the airway.' },
              { type: 'Question', front: 'List the cerebellar signs (DANISH).', back: '**D**ysdiadochokinesia, **A**taxia, **N**ystagmus, **I**ntention tremor, **S**lurred/scanning speech, **H**ypotonia — on the **same side** as the lesion.' },
              { type: 'Question', front: 'What does a positive Romberg test indicate?', back: '**Sensory (proprioceptive) ataxia** — dorsal column or large-fibre peripheral nerve disease. Cerebellar patients are unsteady even with eyes open.' },
              { type: 'Term', front: 'Cushing triad', back: '**Hypertension (widening pulse pressure) + bradycardia + irregular respiration** — a late sign of critically raised ICP.' },
              { type: 'Question', front: 'Decorticate vs decerebrate posturing?', back: '**Decorticate** (arms flexed, legs extended): lesion above the red nucleus (GCS motor 3). **Decerebrate** (arms extended): brainstem lesion (GCS motor 2) — worse prognosis.' }
            ],
            mcqs: [
              {
                type: 'recall',
                question: 'After a head injury, a patient opens his eyes only to painful stimuli, makes incomprehensible sounds and withdraws his arm from a painful stimulus.',
                ask: 'What is his Glasgow Coma Scale score?',
                options: ['6', '7', '8', '9', '10'],
                answer: 2,
                explanation: 'Eyes to pain = **2**; incomprehensible sounds = **2**; withdrawal from pain = **4**. Total **GCS 8**. At GCS ≤ 8 the airway is at risk, and intubation should be considered.'
              },
              {
                type: 'vignette',
                question: 'A 63-year-old man with long-standing alcohol use has unsteadiness. He stands steadily with his eyes open but sways and nearly falls when he closes them. Vibration and joint position sense are reduced in both feet.',
                ask: 'What does this finding most strongly indicate?',
                options: ['A cerebellar vermis lesion', 'Impaired proprioception (sensory ataxia)', 'Vestibular neuritis', 'Bilateral pyramidal tract lesion', 'Functional disorder'],
                answer: 1,
                explanation: 'A **positive Romberg** means the patient depends on **vision** to compensate for lost **proprioception**. This indicates **sensory ataxia** from a large-fibre peripheral neuropathy (here alcohol or nutritional) or dorsal column disease. In cerebellar ataxia the patient is unsteady **even with eyes open**.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old woman has an intention tremor and past-pointing on finger–nose testing with her left hand, dysdiadochokinesia on the left and nystagmus. She falls to the left when walking.',
                ask: 'Where is the lesion most likely located?',
                options: ['Right cerebellar hemisphere', 'Left cerebellar hemisphere', 'Right basal ganglia', 'Left dorsal columns', 'Right internal capsule'],
                answer: 1,
                explanation: 'Cerebellar hemisphere lesions produce signs on the **same (ipsilateral) side** of the body, because their output crosses twice (once in the superior cerebellar peduncle and again in the corticospinal tract). Left-sided intention tremor, dysdiadochokinesia and falling to the left → **left cerebellar hemisphere**.'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man is admitted after a fall from a height. Over the next hour his GCS falls from 14 to 9. His BP rises from 130/80 to 190/100 mmHg, his heart rate falls to 48/min and his breathing becomes irregular.',
                ask: 'What do these vital-sign changes indicate?',
                options: ['Spinal shock', 'Critically raised intracranial pressure (Cushing reflex)', 'Hypovolaemic shock', 'Pain response', 'Neurogenic pulmonary oedema'],
                answer: 1,
                explanation: '**Hypertension, bradycardia and irregular breathing** form the **Cushing triad**. It reflects brainstem compression from **critically raised ICP** (e.g. an expanding haematoma) and herniation may be imminent. Arrange an emergency CT and neurosurgical review, raise the head of the bed, and give osmotherapy. Spinal shock causes **hypotension** with bradycardia.'
              },
              {
                type: 'vignette',
                question: 'A 38-year-old man had a plaster cast for a fracture near the neck of his fibula. He now has a high-stepping gait with weak ankle dorsiflexion and foot eversion, and numbness over the dorsum of the foot. Ankle inversion and the ankle reflex are normal.',
                ask: 'Which nerve is most likely injured?',
                options: ['Tibial nerve', 'Common peroneal (fibular) nerve', 'Sciatic nerve', 'Femoral nerve', 'L5 nerve root'],
                answer: 1,
                explanation: 'The **common peroneal nerve** winds around the **fibular neck**, where it is easily damaged by fractures or tight casts. Injury causes **foot drop** (weak dorsiflexion and eversion) with numbness on the dorsum of the foot. **Inversion is preserved** (tibialis posterior, tibial nerve), which helps distinguish it from an **L5 radiculopathy**, where inversion is also weak.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
