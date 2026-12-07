/* MhnD MedHub — Gastrointestinal: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('gastrointestinal', {

    'gi-anatomy': {
      flashcards: [
        { type: 'Question', front: 'Which structures are retroperitoneal? (SAD PUCKER)', back: '**S**uprarenal glands, **A**orta/IVC, **D**uodenum (2nd–4th parts), **P**ancreas (except tail), **U**reters, **C**olon (ascending and descending), **K**idneys, **O**esophagus (thoracic), **R**ectum (lower ⅔).' },
        { type: 'Question', front: 'What are the boundaries of the epiploic foramen (of Winslow)?', back: '**Anterior**: hepatoduodenal ligament (portal triad). **Posterior**: IVC. **Superior**: caudate lobe of the liver. **Inferior**: first part of the duodenum. **Pringle manoeuvre** clamps the hepatoduodenal ligament to control liver bleeding.' },
        { type: 'Question', front: 'Meckel diverticulum — the "rule of 2s"?', back: '**2%** of people, **2 feet** (~60 cm) from the ileocaecal valve, **2 inches** long, **2 types** of ectopic tissue (gastric, pancreatic), often presents before age **2**. Painless rectal bleeding in a child → **technetium-99m pertechnetate scan**.' },
        { type: 'Question', front: 'Femoral hernia: location and why it matters?', back: 'Below and lateral to the **pubic tubercle**, through the femoral canal. More common in **women**. The narrow neck gives a high risk of **strangulation**, so repair is always recommended.' },
        { type: 'Question', front: 'What are the boundaries of the inguinal (Hesselbach) triangle?', back: '**Lateral**: inferior epigastric vessels. **Medial**: lateral border of rectus abdominis. **Inferior**: inguinal ligament. **Direct** hernias pass through this triangle (medial to the inferior epigastric vessels).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old woman has a painful, irreducible lump in her right groin with vomiting for 12 hours. The lump lies below and lateral to the pubic tubercle.',
          ask: 'What is the most likely diagnosis?',
          options: ['Strangulated indirect inguinal hernia', 'Strangulated femoral hernia', 'Saphena varix', 'Inguinal lymphadenopathy', 'Psoas abscess'],
          answer: 1,
          explanation: 'A lump **below and lateral to the pubic tubercle** in an older woman = **femoral hernia**. Its narrow neck makes **strangulation and bowel obstruction** common. It needs **emergency surgery**. Inguinal hernias lie above and medial to the pubic tubercle.'
        },
        {
          type: 'recall',
          question: 'Which part of the duodenum is intraperitoneal?',
          options: ['First part (duodenal cap)', 'Second part', 'Third part', 'Fourth part', 'None of it'],
          answer: 0,
          explanation: 'The proximal **first part (duodenal cap)** is intraperitoneal. The 2nd–4th parts are **retroperitoneal**. This is why anterior duodenal ulcers perforate into the peritoneal cavity, while posterior ulcers erode into the gastroduodenal artery.'
        },
        {
          type: 'vignette',
          question: 'A 3-week-old baby suddenly starts vomiting bright green bile. He was feeding well until today. The abdomen is not distended. Upper GI contrast study shows the duodenojejunal flexure lying to the right of the midline with a "corkscrew" duodenum.',
          ask: 'What is the most likely diagnosis?',
          options: ['Pyloric stenosis', 'Malrotation with midgut volvulus', 'Duodenal atresia', 'Hirschsprung disease', 'Intussusception'],
          answer: 1,
          explanation: '**Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise.** Failure of normal midgut rotation leaves a narrow mesenteric base that can twist around the **SMA**, causing midgut ischaemia. It needs an **emergency Ladd procedure**. Pyloric stenosis gives non-bilious vomiting.'
        },
        {
          type: 'recall',
          question: 'After open inguinal hernia repair, a patient has numbness over the upper medial thigh and the root of the penis/scrotum. Which nerve was most likely injured?',
          options: ['Femoral nerve', 'Ilioinguinal nerve', 'Obturator nerve', 'Lateral femoral cutaneous nerve', 'Pudendal nerve'],
          answer: 1,
          explanation: 'The **ilioinguinal nerve (L1)** runs through the inguinal canal on the spermatic cord and supplies the skin of the **upper medial thigh** and the **root of the penis and anterior scrotum/labia**. It is the nerve most at risk in open hernia repair.'
        },
        {
          type: 'vignette',
          question: 'A 55-year-old man has a groin bulge that appears on standing. At surgery the hernial sac is found to pass medial to the inferior epigastric vessels through the posterior wall of the inguinal canal.',
          ask: 'What is the hernia, and which anatomical area does it pass through?',
          options: ['Indirect inguinal, deep inguinal ring', 'Direct inguinal, Hesselbach triangle', 'Femoral, femoral canal', 'Obturator, obturator canal', 'Spigelian, linea semilunaris'],
          answer: 1,
          explanation: 'A hernia **medial to the inferior epigastric vessels** through a weak posterior wall is a **direct inguinal hernia** through **Hesselbach triangle**. It is acquired and common in older men. Indirect hernias go through the deep ring **lateral** to the vessels.'
        }
      ]
    },

    'gi-hormones-digestion': {
      flashcards: [
        { type: 'Question', front: 'What does gastrin do, and where is it made?', back: 'Made by **G cells** in the **gastric antrum** and duodenum. It stimulates **acid secretion** (directly and via ECL histamine release) and gastric mucosal growth. Raised by protein, vagal stimulation (GRP) and high pH.' },
        { type: 'Question', front: 'What does somatostatin do in the gut?', back: 'Made by **D cells**. It is a general **inhibitor**: ↓ gastric acid, ↓ gastrin, ↓ pancreatic secretion, ↓ gallbladder contraction, ↓ insulin and glucagon. **Octreotide** is used for variceal bleeding and neuroendocrine tumours.' },
        { type: 'Question', front: 'Where are fat-soluble vitamins and bile salts absorbed?', back: 'Fat-soluble vitamins (**A, D, E, K**) are absorbed in micelles in the **jejunum and ileum**. **Bile salts** are reabsorbed in the **terminal ileum** (enterohepatic circulation).' },
        { type: 'Question', front: 'What is the mechanism of lactose intolerance and the diagnostic test?', back: 'Deficiency of brush-border **lactase** → undigested lactose is fermented in the colon (bloating, osmotic diarrhoea, flatus). Diagnose with a **hydrogen breath test**. Stool pH is low.' },
        { type: 'Question', front: 'How are carbohydrates absorbed by the enterocyte?', back: '**Glucose and galactose**: **SGLT1** (Na⁺ co-transport) on the apical surface. **Fructose**: **GLUT5** (facilitated diffusion). All leave through **GLUT2** on the basolateral side. SGLT1 is the basis of oral rehydration solution.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 25-year-old woman has bloating, cramps and watery diarrhoea about 1 hour after drinking milk. Stool pH is low and the stool osmotic gap is raised. Coeliac serology is negative.',
          ask: 'Which test best confirms the diagnosis?',
          options: ['Small bowel biopsy', 'Hydrogen breath test after lactose', 'Faecal calprotectin', 'Colonoscopy', 'Serum IgA tTG'],
          answer: 1,
          explanation: '**Lactose intolerance** causes **osmotic diarrhoea** (high osmotic gap) and acidic stool from bacterial fermentation. A **hydrogen breath test** after a lactose load shows a rise in breath H₂. Treatment: reduce lactose or use lactase supplements.'
        },
        {
          type: 'recall',
          question: 'Why does oral rehydration solution contain both sodium and glucose?',
          options: ['Glucose stimulates insulin, which drives sodium uptake', 'SGLT1 co-transports sodium and glucose, and water follows osmotically', 'Glucose blocks chloride secretion', 'Sodium increases glucose absorption via GLUT5', 'Glucose kills bacteria in the gut lumen'],
          answer: 1,
          explanation: '**SGLT1** on the apical membrane absorbs **Na⁺ together with glucose**. Water follows the absorbed solute. This pathway still works in secretory diarrhoea such as **cholera**, which is why ORS saves lives.'
        },
        {
          type: 'vignette',
          question: 'A 60-year-old man with cirrhosis is admitted with haematemesis from suspected oesophageal varices. Besides resuscitation and endoscopy, a drug is started that lowers splanchnic blood flow.',
          ask: 'Which hormone does this drug mimic?',
          options: ['Gastrin', 'Somatostatin', 'Secretin', 'Motilin', 'Cholecystokinin'],
          answer: 1,
          explanation: '**Octreotide** is a **somatostatin analogue** that causes splanchnic vasoconstriction and lowers portal pressure. **Terlipressin** (a vasopressin analogue) is an alternative. Antibiotic prophylaxis and **band ligation** are also given.'
        },
        {
          type: 'recall',
          question: 'Which hormone stimulates the migrating motor complex between meals?',
          options: ['Motilin', 'Gastrin', 'Secretin', 'Somatostatin', 'Peptide YY'],
          answer: 0,
          explanation: '**Motilin** from duodenal M cells triggers the **migrating motor complex**, which sweeps undigested material through the gut while fasting. **Erythromycin** is a motilin agonist and can be used as a prokinetic in gastroparesis.'
        },
        {
          type: 'vignette',
          question: 'A 45-year-old woman with chronic pancreatitis has pale, greasy, foul-smelling stools that are difficult to flush, and she is losing weight.',
          ask: 'Which treatment is most appropriate?',
          options: ['High-fibre diet', 'Pancreatic enzyme replacement with meals', 'Loperamide alone', 'Oral vancomycin', 'Gluten-free diet'],
          answer: 1,
          explanation: 'Steatorrhoea in chronic pancreatitis is from **exocrine insufficiency** (low lipase). Treat with **pancreatic enzyme replacement (e.g. Creon) with meals and snacks**, plus a PPI if needed, and check fat-soluble vitamins. Faecal elastase is low.'
        }
      ]
    },

    'peptic-ulcer-disease': {
      flashcards: [
        { type: 'Question', front: 'What is the Glasgow–Blatchford score used for?', back: 'Assesses **upper GI bleed** risk before endoscopy using urea, Hb, systolic BP, pulse, melaena, syncope, liver disease and heart failure. A score of **0** allows outpatient management.' },
        { type: 'Question', front: 'Which ulcer site carries a higher risk of malignancy?', back: '**Gastric ulcers** — they should be **biopsied** and re-scoped after treatment to confirm healing. Duodenal ulcers are almost never malignant.' },
        { type: 'Question', front: 'What is the main cause of peptic ulcers apart from H. pylori?', back: '**NSAIDs and aspirin** — they inhibit COX-1 and reduce protective prostaglandins. Prevent with a **PPI** in high-risk patients (older age, previous ulcer, steroids, anticoagulants).' },
        { type: 'Question', front: 'Zollinger–Ellison syndrome: features?', back: 'A **gastrinoma** (pancreas/duodenum) causing **multiple, refractory or jejunal ulcers**, diarrhoea and very high fasting gastrin. Associated with **MEN1**. Secretin stimulation makes gastrin rise.' },
        { type: 'Question', front: 'What is the endoscopic management of a bleeding peptic ulcer?', back: '**Dual therapy**: adrenaline injection plus a mechanical method (**clips**) or thermal coagulation. Then **high-dose IV PPI**. If rebleeding persists → repeat endoscopy, then **interventional radiology** or surgery.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 40-year-old man has recurrent duodenal ulcers despite PPI therapy and H. pylori eradication. He also has chronic diarrhoea. Endoscopy shows ulcers in the distal duodenum and proximal jejunum. Fasting gastrin is very high.',
          ask: 'What is the most likely diagnosis?',
          options: ['NSAID-induced ulcer disease', 'Zollinger–Ellison syndrome', 'Crohn disease', 'Coeliac disease', 'Atrophic gastritis'],
          answer: 1,
          explanation: '**Zollinger–Ellison syndrome** (gastrinoma): **multiple, refractory, distal** ulcers, diarrhoea (acid inactivates lipase) and **very high gastrin**. Screen for **MEN1** (parathyroid, pituitary). Atrophic gastritis also raises gastrin, but acid is low.'
        },
        {
          type: 'recall',
          question: 'Which feature on endoscopy of a gastric ulcer requires biopsy?',
          options: ['All gastric ulcers should be biopsied', 'Only ulcers larger than 3 cm', 'Only ulcers in smokers', 'None — they are always benign', 'Only bleeding ulcers'],
          answer: 0,
          explanation: 'Because a gastric ulcer can be a **gastric adenocarcinoma**, **all gastric ulcers are biopsied** and re-scoped after 6–8 weeks to confirm healing. Duodenal ulcers don\'t routinely need biopsy.'
        },
        {
          type: 'vignette',
          question: 'A 68-year-old woman on aspirin and ibuprofen vomits blood. Pulse 118/min, BP 92/60 mmHg, Hb 78 g/L. She has been fluid-resuscitated.',
          ask: 'When should endoscopy be performed?',
          options: ['Within 24 hours, after stabilising — or immediately if she remains unstable', 'Electively in 2 weeks', 'Only if bleeding recurs', 'After a CT scan first', 'Endoscopy is not required'],
          answer: 0,
          explanation: 'All upper GI bleeds should have **endoscopy within 24 hours**. If **haemodynamically unstable** after resuscitation, endoscopy should be done **immediately**. Transfuse for Hb < 70 g/L (or < 80 with cardiac disease). PPI is given after endoscopy.'
        },
        {
          type: 'recall',
          question: 'Which patients starting long-term NSAIDs should have gastroprotection with a PPI?',
          options: ['Only those with a previous ulcer', 'Those aged ≥ 65 or with a previous ulcer, or on steroids, anticoagulants or SSRIs', 'All patients under 40', 'No patients', 'Only those with H. pylori'],
          answer: 1,
          explanation: 'Offer a **PPI** to high-risk NSAID users: **age ≥ 65**, **previous ulcer/bleed**, concurrent **steroids, anticoagulants, antiplatelets or SSRIs**, and serious comorbidity. Test and treat H. pylori in those with an ulcer history.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old man has recurrent vomiting of undigested food several hours after meals. A succussion splash is heard over his epigastrium. He has a long history of duodenal ulcers.',
          ask: 'What is the most likely diagnosis?',
          options: ['Gastroparesis', 'Gastric outlet obstruction from pyloric stenosis', 'Small-bowel obstruction', 'Achalasia', 'Gastric volvulus'],
          answer: 1,
          explanation: 'Chronic duodenal/pyloric ulceration can scar and narrow the outlet, causing **gastric outlet obstruction**: projectile vomiting of undigested food, **succussion splash** and **hypochloraemic hypokalaemic metabolic alkalosis**. Endoscopic balloon dilatation or surgery may be needed.'
        }
      ]
    },

    'inflammatory-bowel-disease': {
      flashcards: [
        { type: 'Question', front: 'Histology of Crohn disease vs UC?', back: '**Crohn**: **transmural** inflammation, **non-caseating granulomas**, lymphoid aggregates. **UC**: mucosal/submucosal only, **crypt abscesses**, crypt distortion, goblet cell depletion.' },
        { type: 'Question', front: 'Extra-intestinal manifestations of IBD?', back: '**Eyes**: episcleritis, uveitis. **Skin**: erythema nodosum, pyoderma gangrenosum. **Joints**: arthritis, sacroiliitis, ankylosing spondylitis. **Liver**: PSC. Also gallstones and renal stones (Crohn).' },
        { type: 'Question', front: 'First-line maintenance therapy for mild-to-moderate UC?', back: '**5-ASA (mesalazine)** — oral and/or rectal. Step up to **thiopurines** or **biologics** (anti-TNF, vedolizumab, ustekinumab) for steroid-dependent or refractory disease.' },
        { type: 'Question', front: 'Which complications are more typical of Crohn disease?', back: '**Fistulae** (enterocutaneous, enterovesical, perianal), **strictures** and obstruction, abscesses, **B12 deficiency** and **bile-acid malabsorption** (terminal ileal disease), gallstones and oxalate kidney stones.' },
        { type: 'Question', front: 'Colorectal cancer surveillance in IBD — when should it start?', back: 'Colonoscopy surveillance from **8–10 years** after symptom onset in extensive colitis. With **PSC**, surveillance is **annual from the time of diagnosis**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 26-year-old woman with Crohn disease has passed air and faecal material in her urine for a week. She has recurrent urinary tract infections.',
          ask: 'What complication has most likely developed?',
          options: ['Toxic megacolon', 'Enterovesical fistula', 'Primary sclerosing cholangitis', 'Bowel perforation', 'Ureteric stone'],
          answer: 1,
          explanation: '**Pneumaturia** and **faecaluria** with recurrent UTIs indicate an **enterovesical fistula**. Fistulae result from the **transmural** inflammation of Crohn disease. Diverticular disease is the other main cause in older patients.'
        },
        {
          type: 'recall',
          question: 'Which histological finding is most characteristic of Crohn disease?',
          options: ['Crypt abscesses limited to the mucosa', 'Non-caseating granulomas with transmural inflammation', 'Caseating granulomas', 'Villous atrophy with intraepithelial lymphocytes', 'Pseudomembranes'],
          answer: 1,
          explanation: '**Transmural inflammation** and **non-caseating granulomas** (in ~30–50%) are typical of **Crohn disease**. Caseating granulomas suggest TB; villous atrophy suggests coeliac disease; pseudomembranes suggest *C. difficile*.'
        },
        {
          type: 'vignette',
          question: 'A 30-year-old man with ulcerative colitis has a painful, enlarging ulcer on his shin with a purple, undermined edge. It started at a minor injury site.',
          ask: 'What is the most likely diagnosis?',
          options: ['Erythema nodosum', 'Pyoderma gangrenosum', 'Venous ulcer', 'Necrobiosis lipoidica', 'Cellulitis'],
          answer: 1,
          explanation: '**Pyoderma gangrenosum** is a painful ulcer with a **violaceous, undermined border**, often triggered by minor trauma (**pathergy**). It is associated with **IBD**, rheumatoid arthritis and haematological disease. Avoid debridement; treat with steroids or biologics.'
        },
        {
          type: 'recall',
          question: 'Which drug is first-line for inducing remission in mild-to-moderate distal ulcerative colitis?',
          options: ['Oral azathioprine', 'Topical (rectal) mesalazine', 'IV infliximab', 'Oral metronidazole', 'Oral methotrexate'],
          answer: 1,
          explanation: 'For **proctitis or left-sided UC**, **rectal 5-ASA (mesalazine)** suppositories or enemas are first-line, with oral mesalazine added if needed. Azathioprine is for maintenance and too slow for induction.'
        },
        {
          type: 'vignette',
          question: 'A 35-year-old man with extensive Crohn disease had 80 cm of terminal ileum resected 3 years ago. He now has fatigue, glossitis and paraesthesia. MCV is 112 fL.',
          ask: 'What is the most likely cause?',
          options: ['Folate deficiency from reduced intake', 'Vitamin B12 deficiency from loss of the terminal ileum', 'Iron deficiency', 'Hypothyroidism', 'Alcohol excess'],
          answer: 1,
          explanation: 'Vitamin **B12–intrinsic factor** complex is absorbed in the **terminal ileum**. After resection, **B12 deficiency** causes macrocytic anaemia and neuropathy. Treat with **IM hydroxocobalamin** lifelong. Bile-acid diarrhoea and gallstones can also follow.'
        }
      ]
    },

    'acute-appendicitis': {
      flashcards: [
        { type: 'Question', front: 'What is the Alvarado score?', back: 'A clinical score for appendicitis (**MANTRELS**): **M**igration of pain, **A**norexia, **N**ausea/vomiting, **T**enderness in RIF (2), **R**ebound, **E**levated temperature, **L**eucocytosis (2), **S**hift to the left. ≥ 7 = likely appendicitis.' },
        { type: 'Question', front: 'Where is McBurney point?', back: 'One-third of the way from the **anterior superior iliac spine** to the **umbilicus**. It is the classic site of maximal tenderness in appendicitis.' },
        { type: 'Question', front: 'Obturator sign: what does it suggest?', back: 'Pain on **internal rotation of the flexed right hip**. It suggests an inflamed **pelvic appendix** lying against obturator internus.' },
        { type: 'Question', front: 'Appendix mass: definition and management?', back: 'An inflammatory mass of omentum and bowel around the appendix, palpable in the RIF after a few days. Managed **conservatively** with antibiotics. Interval appendicectomy is debated; exclude malignancy in older patients with colonoscopy/CT.' },
        { type: 'Question', front: 'What are important differential diagnoses of RIF pain in a young woman?', back: '**Ectopic pregnancy**, ovarian cyst rupture or torsion, pelvic inflammatory disease, mittelschmerz, endometriosis, UTI, mesenteric adenitis and Crohn disease.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 9-year-old boy has central abdominal pain after a viral sore throat. He has large tender lymph nodes in his neck. The abdomen is mildly tender in the RIF without guarding. Ultrasound shows enlarged mesenteric lymph nodes and a normal appendix.',
          ask: 'What is the most likely diagnosis?',
          options: ['Acute appendicitis', 'Mesenteric adenitis', 'Intussusception', 'Meckel diverticulitis', 'Henoch–Schönlein purpura'],
          answer: 1,
          explanation: '**Mesenteric adenitis** often follows a **viral upper respiratory infection** in children. It mimics appendicitis, but tenderness is milder and less localised and the ultrasound shows **enlarged nodes with a normal appendix**. It is self-limiting.'
        },
        {
          type: 'recall',
          question: 'Pain on internal rotation of the flexed right hip in suspected appendicitis suggests which position of the appendix?',
          options: ['Retrocaecal', 'Pelvic', 'Subhepatic', 'Pre-ileal', 'Para-caecal'],
          answer: 1,
          explanation: 'The **obturator sign** suggests a **pelvic appendix** irritating obturator internus. The **psoas sign** (pain on hip extension) suggests a **retrocaecal** appendix.'
        },
        {
          type: 'vignette',
          question: 'A 24-year-old woman has 6 hours of RIF pain. She is haemodynamically stable. Pregnancy test is negative. Alvarado score is 8, and CRP and white cell count are raised.',
          ask: 'What is the most appropriate management?',
          options: ['Discharge with analgesia', 'Laparoscopic appendicectomy', 'Repeat bloods in 1 week', 'Barium enema', 'Colonoscopy'],
          answer: 1,
          explanation: 'A high Alvarado score with raised inflammatory markers in a non-pregnant woman means appendicitis is **likely**. **Laparoscopic appendicectomy** is the treatment; it also allows inspection of the pelvic organs. Imaging can help when the diagnosis is uncertain.'
        },
        {
          type: 'recall',
          question: 'Where is McBurney point located?',
          options: ['Midpoint between the umbilicus and pubic symphysis', 'One-third of the way from the ASIS to the umbilicus', 'Two-thirds of the way from the ASIS to the umbilicus', 'At the mid-inguinal point', 'Just below the right costal margin'],
          answer: 1,
          explanation: '**McBurney point** is **one-third** of the distance from the **right anterior superior iliac spine** to the **umbilicus**, the usual surface marking of the appendix base and the site of maximal tenderness.'
        },
        {
          type: 'vignette',
          question: 'A 70-year-old man has had RIF pain for 5 days. There is a tender, firm mass in the RIF. CT shows an inflammatory mass around the appendix with no abscess.',
          ask: 'Besides antibiotics, what is the important follow-up investigation?',
          options: ['No follow-up is needed', 'Colonoscopy to exclude caecal cancer', 'Upper GI endoscopy', 'Repeat CT in 10 years', 'Barium swallow'],
          answer: 1,
          explanation: 'An **appendix mass** is managed with antibiotics. In **older patients**, an underlying **caecal or appendiceal tumour** must be excluded, so **colonoscopy** (and/or interval CT) is arranged after recovery.'
        }
      ]
    },

    'abdominal-examination': {
      flashcards: [
        { type: 'Question', front: 'Causes of massive splenomegaly?', back: '**Chronic myeloid leukaemia**, **myelofibrosis**, **visceral leishmaniasis (kala-azar)**, **chronic malaria** (tropical splenomegaly), Gaucher disease.' },
        { type: 'Question', front: 'What do the stigmata of chronic liver disease include?', back: '**Hands**: clubbing, leuconychia, palmar erythema, Dupuytren contracture, asterixis. **Face/chest**: spider naevi, gynaecomastia, jaundice. **Abdomen**: caput medusae, ascites, splenomegaly.' },
        { type: 'Question', front: 'Shifting dullness: what does it detect and how is it done?', back: 'Detects **ascites** (usually > 500 mL). Percuss from the midline to the flank until dull, keep the finger there, roll the patient to the opposite side, wait, and re-percuss — dullness becomes **resonant**.' },
        { type: 'Question', front: 'Sigmoid volvulus vs caecal volvulus on X-ray?', back: '**Sigmoid**: a large "**coffee-bean**" loop pointing to the **right upper quadrant**; older, constipated patients. **Caecal**: dilated caecum displaced to the **left upper quadrant**; younger patients; needs surgery.' },
        { type: 'Question', front: 'What is the first-line test for suspected coeliac disease?', back: '**IgA tissue transglutaminase (tTG)** with **total IgA** (to exclude IgA deficiency), while the patient is still eating gluten. Confirm with **duodenal biopsy** (villous atrophy, crypt hyperplasia).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 66-year-old man with long-standing pulmonary hypertension has ankle oedema. His liver edge is palpable 4 cm below the costal margin and pulsates with each heartbeat. The JVP shows large v waves.',
          ask: 'What is the most likely cause of the pulsatile liver?',
          options: ['Hepatocellular carcinoma', 'Tricuspid regurgitation', 'Aortic aneurysm', 'Budd–Chiari syndrome', 'Hepatic haemangioma'],
          answer: 1,
          explanation: 'A **pulsatile liver** with **giant v waves** in the JVP indicates **tricuspid regurgitation**: blood is pushed back into the hepatic veins during ventricular systole. Here it is secondary to **pulmonary hypertension** and RV dilatation.'
        },
        {
          type: 'recall',
          question: 'Which X-ray sign is typical of sigmoid volvulus?',
          options: ['Thumbprinting', 'Coffee-bean sign pointing to the right upper quadrant', 'Lead-pipe colon', 'Rigler sign', 'Football sign'],
          answer: 1,
          explanation: 'A **sigmoid volvulus** forms a large dilated loop shaped like a **coffee bean**, pointing to the RUQ. **Rigler sign** (double wall) and the **football sign** suggest pneumoperitoneum; thumbprinting suggests ischaemic colitis; lead-pipe colon suggests chronic UC.'
        },
        {
          type: 'vignette',
          question: 'A 52-year-old man with heavy alcohol use has had severe epigastric pain radiating to the back for 2 days. On examination there is bluish discolouration around the umbilicus and in both flanks.',
          ask: 'What do these signs most likely indicate?',
          options: ['Ruptured ectopic pregnancy', 'Retroperitoneal haemorrhage from severe (haemorrhagic) pancreatitis', 'Perforated duodenal ulcer', 'Acute cholecystitis', 'Mesenteric adenitis'],
          answer: 1,
          explanation: '**Cullen sign** (periumbilical bruising) and **Grey Turner sign** (flank bruising) reflect **retroperitoneal haemorrhage** tracking through tissue planes, classically in **severe haemorrhagic pancreatitis**. They appear after 24–48 h and suggest a poor prognosis. A ruptured AAA or ectopic can do the same.'
        },
        {
          type: 'recall',
          question: 'What is the most appropriate first-line test for suspected coeliac disease in an adult eating gluten?',
          options: ['Stool culture', 'IgA anti-tissue transglutaminase with total IgA', 'Colonoscopy', 'HLA-DQ2/DQ8 typing alone', 'Hydrogen breath test'],
          answer: 1,
          explanation: '**IgA tTG** is sensitive and specific. **Total IgA** must be checked because **IgA deficiency** (more common in coeliac disease) gives a false negative. HLA typing is useful mainly to **exclude** coeliac disease.'
        },
        {
          type: 'vignette',
          question: 'A 62-year-old man with alcohol use disorder has palmar erythema, spider naevi on his chest, gynaecomastia and a flapping tremor of the outstretched hands.',
          ask: 'What does the flapping tremor most likely indicate?',
          options: ['Wilson disease', 'Hepatic encephalopathy', 'Essential tremor', 'Parkinson disease', 'Hypoglycaemia'],
          answer: 1,
          explanation: '**Asterixis** in a patient with stigmata of **chronic liver disease** indicates **hepatic encephalopathy** (ammonia and other toxins). Look for triggers (infection, GI bleed, constipation, drugs) and treat with **lactulose** ± **rifaximin**.'
        }
      ]
    }

  });
})();
