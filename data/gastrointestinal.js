/* MhnD MedHub — Gastrointestinal System (oesophagus to anus) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'gastrointestinal',
    name: 'Gastrointestinal System',
    organ: 'Stomach & Intestines',
    icon: 'stomach',
    description: 'The GI tract from oesophagus to anus — blood supply, gut hormones, ulcers, IBD and the acute abdomen.',
    tags: ['gi', 'gut', 'stomach', 'intestine', 'bowel', 'colon', 'gastroenterology', 'digestive', 'abdomen'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'gi-anatomy',
            title: 'GI Tract Anatomy & Blood Supply',
            subtitle: 'Foregut, midgut and hindgut, watershed areas, the pectinate line and hernias',
            keywords: ['foregut', 'midgut', 'hindgut', 'coeliac trunk', 'celiac', 'sma', 'ima', 'watershed', 'pectinate line', 'retroperitoneal', 'inguinal hernia', 'gastroduodenal artery', 'myenteric plexus'],
            summary: {
              overview: 'The gut is divided by its embryological origin into **foregut, midgut and hindgut**, each with its own artery, nerve supply and pattern of referred pain. This explains where **visceral pain** is felt, where **ischaemia** strikes and which vessel bleeds in an ulcer.',
              sections: [
                {
                  heading: 'Embryological divisions & arteries',
                  points: [
                    '**Foregut** (oesophagus → 2nd part of duodenum, liver, gallbladder, pancreas) → **coeliac trunk** (T12): left gastric, splenic, common hepatic arteries. Pain is felt in the **epigastrium**.',
                    '**Midgut** (distal duodenum → proximal ⅔ of transverse colon) → **superior mesenteric artery** (L1). Pain is felt **periumbilically**.',
                    '**Hindgut** (distal ⅓ of transverse colon → upper anal canal) → **inferior mesenteric artery** (L3). Pain is felt **suprapubically**.',
                    'Watershed areas: **splenic flexure** (SMA/IMA) and the **rectosigmoid junction** → ischaemic colitis after hypotension.'
                  ]
                },
                {
                  heading: 'Wall layers & peritoneum',
                  points: [
                    'Mucosa → submucosa (**Meissner plexus**: secretion) → muscularis propria (**Auerbach/myenteric plexus**: motility) → serosa/adventitia.',
                    'Loss of myenteric neurons → **achalasia** (oesophagus) and **Hirschsprung disease** (colon).',
                    '**Retroperitoneal** organs ("SAD PUCKER"): Suprarenals, Aorta/IVC, Duodenum (2nd–4th parts), Pancreas (not the tail), Ureters, Colon (ascending, descending), Kidneys, Oesophagus, Rectum.'
                  ]
                },
                {
                  heading: 'Clinically important relations',
                  points: [
                    'The **gastroduodenal artery** lies behind the duodenal bulb → a **posterior duodenal ulcer** can erode it (massive haemorrhage).',
                    'The **left gastric artery** runs along the lesser curvature → it is the usual source of bleeding from **lesser-curvature gastric ulcers**.',
                    '**Pectinate line:** above it — visceral innervation, **painless internal haemorrhoids**, adenocarcinoma, portal venous drainage. Below it — somatic (pudendal) innervation, **painful external haemorrhoids**, squamous cell carcinoma, drainage to **superficial inguinal nodes**.',
                    '**Inguinal hernia:** **indirect** = lateral to the inferior epigastric vessels (through the deep ring); **direct** = medial, through Hesselbach triangle.'
                  ]
                }
              ],
              mnemonic: {
                title: 'Mnemonic — MDs don\'t LIe',
                text: '**M**edial = **D**irect; **L**ateral = **I**ndirect (relative to the inferior epigastric vessels).'
              },
              pearls: [
                '**Acute mesenteric ischaemia** (often an embolus from AF into the **SMA**): severe pain **out of proportion** to the examination findings, with raised lactate.',
                'Appendicitis pain starts periumbilically (midgut visceral pain, T10) and then moves to the RIF when the parietal peritoneum is irritated.',
                'Portosystemic anastomoses (oesophageal, rectal, umbilical) dilate in portal hypertension → varices, caput medusae.'
              ],
              redFlags: [
                'Severe abdominal pain with a soft abdomen in a patient with AF → **mesenteric ischaemia** — urgent CT angiography.',
                'Bloody diarrhoea with abdominal pain after hypotension or aortic surgery → **ischaemic colitis**.'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Langman — Medical Embryology', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Which artery supplies the foregut, midgut and hindgut?', back: 'Foregut → **coeliac trunk** · Midgut → **SMA** · Hindgut → **IMA**.' },
              { type: 'Question', front: 'Where are the colonic watershed areas?', back: 'The **splenic flexure** (SMA/IMA junction) and the **rectosigmoid junction** — prone to ischaemic colitis.' },
              { type: 'Question', front: 'Which artery bleeds from a posterior duodenal ulcer?', back: 'The **gastroduodenal artery**.' },
              { type: 'Question', front: 'Above vs below the pectinate line — haemorrhoids and cancer?', back: 'Above: **internal** haemorrhoids (painless), **adenocarcinoma**. Below: **external** haemorrhoids (painful), **squamous cell carcinoma** → superficial inguinal nodes.' },
              { type: 'Question', front: 'Indirect vs direct inguinal hernia?', back: '**Indirect:** lateral to the inferior epigastric vessels, through the deep ring (congenital patent processus). **Direct:** medial, through Hesselbach triangle (weak wall). "MDs don\'t LIe".' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 58-year-old man taking ibuprofen for back pain presents with massive haematemesis and melaena. Endoscopy shows a deep ulcer on the posterior wall of the duodenal bulb with a visible vessel.',
                ask: 'Which artery is most likely bleeding?',
                options: ['Left gastric artery', 'Gastroduodenal artery', 'Splenic artery', 'Superior mesenteric artery', 'Right gastroepiploic artery'],
                answer: 1,
                explanation: 'The **gastroduodenal artery** runs directly **behind the first part of the duodenum**, so a **posterior duodenal ulcer** can erode it and cause major haemorrhage. Lesser-curvature gastric ulcers bleed from the **left gastric artery**. Anterior duodenal ulcers tend to **perforate** rather than bleed.'
              },
              {
                type: 'vignette',
                question: 'A 76-year-old woman develops left-sided abdominal pain and bloody diarrhoea 2 days after an episode of septic shock. Colonoscopy shows segmental ischaemic changes around the splenic flexure, with a normal rectum.',
                ask: 'Why is this region particularly vulnerable?',
                options: ['It is supplied only by the coeliac trunk', 'It is a watershed zone between the SMA and IMA territories', 'It lacks a muscularis propria', 'It is retroperitoneal', 'It drains into the portal vein'],
                answer: 1,
                explanation: 'The **splenic flexure** (Griffiths point) lies at the border between the **SMA** (middle colic) and **IMA** (left colic) territories, where the collateral supply is weakest. In **low-flow states** it is the first area to become ischaemic. The rectum is usually spared thanks to its dual supply (IMA plus internal iliac branches).'
              },
              {
                type: 'recall',
                question: 'A squamous cell carcinoma arises in the anal canal below the pectinate line.',
                ask: 'To which lymph nodes does it first drain?',
                options: ['Internal iliac nodes', 'Inferior mesenteric nodes', 'Superficial inguinal nodes', 'Para-aortic nodes', 'Coeliac nodes'],
                answer: 2,
                explanation: 'Below the **pectinate line**, lymph drains to the **superficial inguinal nodes**. Above it, drainage follows the internal iliac and inferior mesenteric routes. Always examine the **groins** in anal cancer.'
              },
              {
                type: 'vignette',
                question: 'A 79-year-old woman with atrial fibrillation, who is not anticoagulated, develops sudden severe periumbilical pain. She is writhing in pain, but her abdomen is soft with minimal tenderness. Lactate is 5.2 mmol/L.',
                ask: 'Which vessel is most likely occluded?',
                options: ['Coeliac trunk', 'Superior mesenteric artery', 'Inferior mesenteric artery', 'Splenic vein', 'Renal artery'],
                answer: 1,
                explanation: '**Acute mesenteric ischaemia** from an **embolus** (here from AF) most often lodges in the **SMA**, which has a narrow take-off angle and supplies the midgut. The hallmark is **pain out of proportion to examination**, with rising lactate. Arrange urgent **CT angiography** and revascularisation/laparotomy.'
              },
              {
                type: 'recall',
                question: 'At surgery, a hernia sac is found to pass through the deep inguinal ring, lateral to the inferior epigastric vessels.',
                ask: 'What type of hernia is this?',
                options: ['Direct inguinal hernia', 'Indirect inguinal hernia', 'Femoral hernia', 'Umbilical hernia', 'Spigelian hernia'],
                answer: 1,
                explanation: 'An **indirect inguinal hernia** passes through the **deep ring, lateral to the inferior epigastric vessels**, along the inguinal canal (often due to a patent processus vaginalis). It is the most common hernia in both sexes. Direct hernias are **medial** (Hesselbach triangle). Femoral hernias lie below and lateral to the pubic tubercle.'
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
            id: 'gi-hormones-digestion',
            title: 'GI Hormones, Acid Secretion & Absorption',
            subtitle: 'Gastrin, CCK, secretin, the parietal cell and where nutrients are absorbed',
            keywords: ['gastrin', 'cck', 'cholecystokinin', 'secretin', 'somatostatin', 'gip', 'glp-1', 'incretin', 'motilin', 'parietal cell', 'intrinsic factor', 'b12', 'iron absorption', 'terminal ileum'],
            summary: {
              overview: 'GI hormones coordinate acid secretion, pancreatic and biliary output and motility in response to a meal. Knowing what triggers each hormone, and where each nutrient is absorbed, explains **post-surgical deficiencies**, **gastrinoma** and the **incretin effect**.',
              sections: [
                {
                  heading: 'Key hormones',
                  points: [
                    '**Gastrin** (G cells, antrum/duodenum): ↑ acid and mucosal growth. Triggers: peptides, distension, vagus (GRP). **Inhibited by low pH**.',
                    '**CCK** (I cells, duodenum/jejunum): **gallbladder contraction**, pancreatic enzymes, relaxes the sphincter of Oddi, slows gastric emptying. Triggers: **fat** and amino acids.',
                    '**Secretin** (S cells, duodenum): ↑ pancreatic **bicarbonate**, ↓ gastric acid. Trigger: **acid** in the duodenum.',
                    '**Somatostatin** (D cells): inhibits almost all GI secretion. **GIP/GLP-1** (incretins): glucose-dependent **insulin release**. **Motilin:** migrating motor complex (erythromycin is an agonist).'
                  ]
                },
                {
                  heading: 'Gastric acid secretion',
                  points: [
                    'The **parietal cell** secretes HCl via the **H⁺/K⁺-ATPase** (the target of PPIs) and **intrinsic factor**.',
                    'Stimulated by **histamine** (H₂, from ECL cells), **acetylcholine** (M3) and **gastrin** (CCK-B).',
                    'Phases: cephalic (vagal), gastric (distension, peptides) and intestinal (mostly inhibitory).'
                  ]
                },
                {
                  heading: 'Where nutrients are absorbed',
                  points: [
                    '**Iron:** duodenum (as Fe²⁺, via DMT1). **Folate:** jejunum.',
                    '**Vitamin B12** (bound to intrinsic factor) and **bile acids:** **terminal ileum**.',
                    'Glucose and galactose via **SGLT1**; fructose via **GLUT5**. Fats via micelles → chylomicrons → lymphatics.',
                    'Most water is absorbed in the small intestine; the colon absorbs the rest and Na⁺ and secretes K⁺.'
                  ]
                }
              ],
              pearls: [
                '**Incretin effect:** oral glucose releases more insulin than the same glucose given IV, because GIP and GLP-1 are released by the gut.',
                '**Gastrinoma (Zollinger–Ellison):** multiple or distal ulcers + diarrhoea; gastrin rises **paradoxically** after a secretin stimulation test. Associated with **MEN1**.',
                'Long-term PPI use → hypergastrinaemia, risk of low **magnesium**, B12 deficiency and *C. difficile* infection.'
              ],
              redFlags: [
                'Recurrent, refractory or post-bulbar ulcers → check fasting gastrin (**gastrinoma**).',
                'Diarrhoea with weight loss after ileal resection → bile-acid and fat malabsorption; check **B12** and fat-soluble vitamins.'
              ],
              sources: ['Guyton & Hall — Textbook of Medical Physiology', 'Costanzo — Physiology', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'What stimulates CCK release and what does CCK do?', back: 'Triggered by **fat and amino acids** in the duodenum → **gallbladder contraction**, pancreatic enzyme secretion, sphincter of Oddi relaxation, slower gastric emptying.' },
              { type: 'Question', front: 'What triggers secretin and what does it do?', back: '**Acid in the duodenum** → ↑ pancreatic **bicarbonate**, ↓ gastric acid secretion.' },
              { type: 'Question', front: 'Which three stimuli activate the parietal cell?', back: '**Histamine (H₂)**, **acetylcholine (M3)** and **gastrin (CCK-B)**. The final common pathway is the H⁺/K⁺-ATPase (blocked by PPIs).' },
              { type: 'Question', front: 'Where are iron, folate and B12 absorbed?', back: 'Iron → **duodenum** · Folate → **jejunum** · B12 (with intrinsic factor) → **terminal ileum**.' },
              { type: 'Term', front: 'Incretin effect', back: 'Oral glucose causes a larger insulin response than IV glucose because the gut releases **GIP and GLP-1**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 42-year-old woman has colicky right upper quadrant pain that starts about 30 minutes after eating fatty food. Ultrasound shows gallstones.',
                ask: 'Which hormone mainly mediates the gallbladder contraction that triggers her pain?',
                options: ['Gastrin', 'Secretin', 'Cholecystokinin', 'Somatostatin', 'Motilin'],
                answer: 2,
                explanation: '**Fat** in the duodenum stimulates **I cells** to release **cholecystokinin (CCK)**, which contracts the gallbladder against the stones (biliary colic) and relaxes the sphincter of Oddi. Secretin mainly increases pancreatic bicarbonate. Somatostatin inhibits gallbladder contraction.'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man has had 60 cm of terminal ileum resected for Crohn disease.',
                ask: 'Which long-term problem is he most at risk of?',
                options: ['Iron deficiency anaemia', 'Vitamin B12 deficiency and bile-acid malabsorption', 'Folate deficiency only', 'Hypercalcaemia', 'Hyperkalaemia'],
                answer: 1,
                explanation: 'The **terminal ileum** absorbs **vitamin B12–intrinsic factor complexes** and **bile acids**. Resection causes **B12 deficiency** (megaloblastic anaemia, neuropathy) and bile-acid diarrhoea. Loss of the bile-acid pool also causes **fat malabsorption**, gallstones and oxalate kidney stones. Iron is absorbed in the duodenum.'
              },
              {
                type: 'recall',
                question: 'Acidic chyme enters the duodenum.',
                ask: 'Which hormone is released to neutralise it, and what is its main effect?',
                options: ['Gastrin — increased acid secretion', 'Secretin — increased pancreatic bicarbonate secretion', 'CCK — increased bicarbonate from the liver', 'Motilin — faster gastric emptying', 'GIP — increased acid secretion'],
                answer: 1,
                explanation: 'Low duodenal pH stimulates **S cells** to release **secretin**. Secretin increases **bicarbonate-rich pancreatic (and biliary) secretion** to neutralise the acid, and inhibits gastric acid secretion and gastrin release.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old man has recurrent peptic ulcers, including one in the jejunum, despite H. pylori eradication, as well as chronic diarrhoea. His fasting gastrin is very high while off PPIs.',
                ask: 'What happens to serum gastrin after IV secretin in this condition?',
                options: ['It falls markedly', 'It does not change', 'It rises paradoxically', 'It becomes undetectable', 'It falls, then rises after 24 hours'],
                answer: 2,
                explanation: 'This is **Zollinger–Ellison syndrome (gastrinoma)**. In normal people secretin **suppresses** gastrin, but gastrinoma cells respond with a **paradoxical rise in gastrin** — the basis of the secretin stimulation test. Screen for **MEN1** (parathyroid, pituitary, pancreas).'
              },
              {
                type: 'recall',
                question: 'The same glucose load produces a much larger insulin response when taken orally than when given intravenously.',
                ask: 'Which hormones explain this difference?',
                options: ['Secretin and CCK', 'GIP and GLP-1', 'Glucagon and somatostatin', 'Gastrin and motilin', 'Cortisol and growth hormone'],
                answer: 1,
                explanation: 'This is the **incretin effect**. Oral nutrients stimulate **GIP** (K cells, duodenum/jejunum) and **GLP-1** (L cells, ileum/colon), which enhance **glucose-dependent insulin secretion**. GLP-1 receptor agonists and DPP-4 inhibitors used in diabetes treatment are based on this effect.'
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
            id: 'peptic-ulcer-disease',
            title: 'Peptic Ulcer Disease & Upper GI Bleeding',
            subtitle: 'H. pylori, NSAIDs, eradication therapy and ulcer complications',
            keywords: ['peptic ulcer', 'duodenal ulcer', 'gastric ulcer', 'h pylori', 'helicobacter', 'nsaid', 'ppi', 'urea breath test', 'triple therapy', 'perforation', 'upper gi bleed', 'melaena', 'haematemesis', 'gastric outlet obstruction', 'glasgow-blatchford'],
            summary: {
              overview: 'Peptic ulcers are breaks in the gastric or duodenal mucosa extending into the submucosa. The two big causes are ***Helicobacter pylori*** and **NSAIDs**. Most ulcers heal with acid suppression and removal of the cause. The danger lies in the complications: **bleeding, perforation and obstruction**.',
              sections: [
                {
                  heading: 'Causes & features',
                  points: [
                    '***H. pylori***: urease-producing Gram-negative rod. Found in most **duodenal** ulcers and many gastric ulcers; also linked to gastric adenocarcinoma and **MALT lymphoma**.',
                    '**NSAIDs/aspirin:** COX-1 inhibition → ↓ protective prostaglandins. Other causes: gastrinoma, stress ulcers (Curling — burns; Cushing — head injury).',
                    '**Duodenal ulcer:** epigastric pain **relieved by meals**, worse at night. **Gastric ulcer:** pain **worse with meals**, weight loss — **biopsy to exclude cancer**.'
                  ]
                },
                {
                  heading: 'Diagnosis & treatment',
                  points: [
                    'Dyspepsia without alarm features → **"test and treat"** for *H. pylori*: **urea breath test** or **stool antigen** (stop PPIs 2 weeks and antibiotics 4 weeks before).',
                    '**Endoscopy** for alarm features: anaemia, weight loss, dysphagia, persistent vomiting, GI bleeding, or age ≥ 55 with new symptoms.',
                    '**Eradication:** PPI + amoxicillin + clarithromycin (or metronidazole) for 7–14 days; **bismuth quadruple therapy** where clarithromycin resistance is high.',
                    '**Confirm eradication** with a urea breath test ≥ 4 weeks after treatment. Stop NSAIDs, or co-prescribe a PPI if they are essential.'
                  ]
                },
                {
                  heading: 'Complications',
                  points: [
                    '**Bleeding** (most common): haematemesis, melaena, ↑ urea. Resuscitate, risk-score (**Glasgow–Blatchford**), **endoscopy within 24 h**, endoscopic haemostasis, then **high-dose IV PPI**.',
                    'Transfuse if Hb < 70 g/L (< 80 g/L with cardiovascular disease). Variceal bleeding → **terlipressin + antibiotics + band ligation**.',
                    '**Perforation:** sudden severe pain, board-like rigidity, **free air under the diaphragm** on erect CXR → resuscitation, antibiotics, surgery.',
                    '**Gastric outlet obstruction:** projectile non-bilious vomiting, succussion splash → **hypochloraemic, hypokalaemic metabolic alkalosis**.'
                  ]
                }
              ],
              pearls: [
                '*H. pylori* serology stays positive after cure — **never use it to confirm eradication**.',
                'A **raised urea with normal creatinine** suggests upper GI bleeding (digested blood protein).',
                'Posterior duodenal ulcers **bleed** (gastroduodenal artery); anterior ones **perforate**.'
              ],
              redFlags: [
                'Haematemesis or melaena with **tachycardia, hypotension or syncope** → resuscitate with two large-bore cannulae; urgent endoscopy.',
                'Sudden severe epigastric pain with a rigid abdomen → **perforation** → erect CXR / CT and surgery.',
                'Dyspepsia with **weight loss, dysphagia, anaemia or a mass** → urgent endoscopy to exclude upper GI cancer.'
              ],
              sources: ['ACG Clinical Guideline: Treatment of H. pylori Infection (2024)', 'Maastricht VI/Florence Consensus (2022)', 'NICE CG141 — Acute upper GI bleeding']
            },
            flashcards: [
              { type: 'Question', front: 'Which non-invasive tests diagnose active H. pylori infection?', back: '**Urea breath test** or **stool antigen** — after stopping PPIs for 2 weeks and antibiotics for 4 weeks. Serology cannot prove eradication.' },
              { type: 'Question', front: 'Standard H. pylori triple therapy?', back: '**PPI + amoxicillin + clarithromycin** (or metronidazole if penicillin-allergic) for 7–14 days. Bismuth quadruple therapy where clarithromycin resistance is high.' },
              { type: 'Clinical prompt', front: 'Sudden severe epigastric pain, rigid abdomen, NSAID user. Key imaging finding?', back: '**Free air under the diaphragm** (pneumoperitoneum) on an erect CXR or CT → **perforated peptic ulcer**.' },
              { type: 'Question', front: 'Which acid–base disturbance does gastric outlet obstruction cause?', back: '**Hypochloraemic, hypokalaemic metabolic alkalosis** (loss of HCl in vomit plus renal K⁺ loss), often with paradoxical aciduria.' },
              { type: 'Question', front: 'Duodenal vs gastric ulcer pain?', back: '**Duodenal:** relieved by eating, worse at night. **Gastric:** worse with meals, weight loss — biopsy to exclude malignancy.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 67-year-old man taking naproxen for osteoarthritis develops sudden severe epigastric pain that becomes generalised. He lies very still, and his abdomen is rigid with absent bowel sounds.',
                ask: 'Which investigation finding is most expected?',
                options: ['Gallstones on ultrasound', 'Free gas under the diaphragm on an erect chest X-ray', 'Raised lipase three times above normal', 'ST elevation in leads II, III, aVF', 'Dilated small-bowel loops with air–fluid levels'],
                answer: 1,
                explanation: 'Sudden severe pain with **generalised peritonitis** in an NSAID user suggests a **perforated peptic ulcer**. Air escapes into the peritoneal cavity → **pneumoperitoneum** visible under the diaphragm on an **erect CXR** (CT is more sensitive). Management: resuscitation, antibiotics, PPI and usually surgical repair.'
              },
              {
                type: 'vignette',
                question: 'A 32-year-old woman has 2 months of epigastric discomfort. She has no weight loss, anaemia, dysphagia, vomiting or bleeding, and takes no NSAIDs.',
                ask: 'What is the most appropriate initial approach?',
                options: ['Urgent upper GI endoscopy', 'Test for H. pylori with a urea breath test or stool antigen, and treat if positive', 'CT of the abdomen', 'H. pylori serology to guide eradication and confirm cure', 'Start lifelong PPI without testing'],
                answer: 1,
                explanation: 'Young patients with dyspepsia and **no alarm features** are managed with **"test and treat"** for *H. pylori* using a **urea breath test or stool antigen**. Endoscopy is reserved for alarm features or older age. Serology cannot distinguish current from past infection, so it is not used to confirm cure.'
              },
              {
                type: 'vignette',
                question: 'A 55-year-old man with a long history of duodenal ulcers has 1 week of projectile vomiting of undigested food. A succussion splash is present.',
                ask: 'Which blood picture is most likely?',
                options: ['Hyperchloraemic metabolic acidosis', 'Hypochloraemic, hypokalaemic metabolic alkalosis', 'High anion gap metabolic acidosis', 'Respiratory acidosis', 'Hyperkalaemic metabolic acidosis'],
                answer: 1,
                explanation: '**Gastric outlet obstruction** (scarring from chronic ulcer disease) causes loss of **H⁺ and Cl⁻** in the vomit → **metabolic alkalosis with hypochloraemia**. Volume depletion activates aldosterone, so the kidneys lose **K⁺** (and later H⁺ → paradoxical aciduria). Treat with **IV 0.9% saline + KCl**, then address the obstruction.'
              },
              {
                type: 'vignette',
                question: 'A 70-year-old woman with melaena has a bleeding gastric ulcer treated by endoscopic clipping and adrenaline injection. She is now haemodynamically stable.',
                ask: 'Which drug most reduces the risk of rebleeding?',
                options: ['IV tranexamic acid', 'High-dose IV proton pump inhibitor', 'IV terlipressin', 'Oral sucralfate', 'IV octreotide'],
                answer: 1,
                explanation: 'After **endoscopic haemostasis** of a high-risk ulcer, **high-dose PPI** (IV bolus and infusion or intermittent dosing, typically for 72 h) keeps the gastric pH high and stabilises the clot, which **reduces rebleeding**. Tranexamic acid showed no benefit in GI bleeding (HALT-IT). Terlipressin and octreotide are used for **variceal** bleeding.'
              },
              {
                type: 'recall',
                question: 'A patient completed H. pylori eradication therapy 6 weeks ago and has not taken a PPI for the last 2 weeks.',
                ask: 'Which test is most appropriate to confirm eradication?',
                options: ['H. pylori IgG serology', 'Urea breath test', 'Full blood count', 'Abdominal ultrasound', 'Faecal calprotectin'],
                answer: 1,
                explanation: 'A **urea breath test** (or stool antigen) ≥ **4 weeks after treatment** and ≥ 2 weeks off PPIs detects **active** infection and confirms eradication. **Serology** stays positive for months to years after cure, so it cannot confirm eradication.'
              }
            ]
          },
          {
            id: 'inflammatory-bowel-disease',
            title: 'Inflammatory Bowel Disease',
            subtitle: 'Crohn disease vs ulcerative colitis — pathology, complications and treatment',
            keywords: ['ibd', 'crohn', 'ulcerative colitis', 'uc', 'granulomas', 'skip lesions', 'fistula', 'psc', 'toxic megacolon', 'mesalazine', 'azathioprine', 'tpmt', 'infliximab', 'calprotectin', 'bloody diarrhoea'],
            summary: {
              overview: 'Inflammatory bowel disease comprises **Crohn disease** and **ulcerative colitis (UC)**: chronic, relapsing, immune-mediated inflammation of the gut in genetically susceptible people. Distinguishing the two matters because their **distribution, complications, drugs and surgery** differ.',
              sections: [
                {
                  heading: 'Crohn disease',
                  points: [
                    'Anywhere from **mouth to anus** — most often the **terminal ileum**; **skip lesions**.',
                    '**Transmural** inflammation → **fistulae, strictures, abscesses**, perianal disease; **non-caseating granulomas**; cobblestone mucosa, "string sign" on imaging.',
                    'Abdominal pain, non-bloody diarrhoea, weight loss, RIF mass; **smoking worsens** it.',
                    'Malabsorption: B12, bile acids → gallstones and **oxalate kidney stones**.'
                  ]
                },
                {
                  heading: 'Ulcerative colitis',
                  points: [
                    'Starts in the **rectum** and extends **continuously** proximally (proctitis → left-sided → pancolitis); may cause backwash ileitis.',
                    '**Mucosal/submucosal** inflammation only, **crypt abscesses**, pseudopolyps, loss of haustra ("lead-pipe" colon).',
                    '**Bloody diarrhoea**, urgency, tenesmus; **smoking is protective**.',
                    'Associated with **primary sclerosing cholangitis** (p-ANCA) and a raised **colorectal cancer** risk.'
                  ]
                },
                {
                  heading: 'Diagnosis & extraintestinal features',
                  points: [
                    'Exclude infection (stool culture, *C. difficile*). **Faecal calprotectin** distinguishes inflammation from IBS.',
                    '**Colonoscopy with biopsies** confirms the diagnosis; **MR enterography** for small-bowel Crohn.',
                    'Extraintestinal: **erythema nodosum**, **pyoderma gangrenosum**, **episcleritis/uveitis**, enteropathic arthritis, ankylosing spondylitis, PSC.'
                  ]
                },
                {
                  heading: 'Treatment',
                  points: [
                    '**UC mild–moderate:** **5-ASA (mesalazine)** oral ± topical for induction and maintenance.',
                    '**Moderate–severe (both):** **corticosteroids** for induction only (budesonide for ileocaecal Crohn); maintenance with **thiopurines** (check **TPMT** first), methotrexate (Crohn), or **biologics** (anti-TNF, vedolizumab, ustekinumab) and JAK inhibitors.',
                    '**Acute severe UC** (≥ 6 bloody stools/day + systemic toxicity) → admit, **IV hydrocortisone**, VTE prophylaxis; rescue **infliximab/ciclosporin** at day 3; **colectomy** if failure.',
                    'Surgery: **proctocolectomy cures UC**; in Crohn it is reserved for complications and keeps bowel length (stricturoplasty).'
                  ]
                }
              ],
              table: {
                title: 'Crohn disease vs ulcerative colitis',
                headers: ['Feature', 'Crohn disease', 'Ulcerative colitis'],
                rows: [
                  ['Distribution', 'Mouth to anus, skip lesions', 'Rectum → continuous proximally'],
                  ['Depth', 'Transmural', 'Mucosa / submucosa'],
                  ['Histology', 'Non-caseating granulomas', 'Crypt abscesses'],
                  ['Complications', 'Fistulae, strictures, perianal disease', 'Toxic megacolon, PSC, colorectal cancer'],
                  ['Smoking', 'Worsens', 'Protective'],
                  ['Surgery', 'Not curative', 'Curative (proctocolectomy)']
                ]
              },
              pearls: [
                'Check **TPMT** activity before azathioprine — low activity → severe myelosuppression.',
                'Screen for **latent TB and hepatitis B** before starting anti-TNF therapy.',
                'Colonoscopic surveillance for colorectal cancer starts about **8 years** after the onset of extensive colitis.'
              ],
              redFlags: [
                '**≥ 6 bloody stools/day** with fever, tachycardia, anaemia or raised CRP → **acute severe colitis** — admit.',
                'Abdominal distension with a colon **> 6 cm** on X-ray in a colitis flare → **toxic megacolon** — risk of perforation.',
                'Increasing pain, fever and a tender mass in Crohn → **abscess** — imaging and drainage.'
              ],
              sources: ['ECCO Guidelines on Crohn Disease and Ulcerative Colitis', 'BSG Consensus Guidelines on IBD in Adults (2019)', 'Robbins & Cotran — Pathologic Basis of Disease']
            },
            flashcards: [
              { type: 'Question', front: 'Crohn vs UC — depth and distribution?', back: '**Crohn:** **transmural**, mouth to anus, **skip lesions** (terminal ileum). **UC:** **mucosal**, **rectum upwards continuously**.' },
              { type: 'Question', front: 'Which liver disease is associated with ulcerative colitis?', back: '**Primary sclerosing cholangitis** (p-ANCA positive; "beaded" bile ducts on MRCP); raised risk of cholangiocarcinoma and colorectal cancer.' },
              { type: 'Question', front: 'What must be checked before starting azathioprine?', back: '**TPMT** (thiopurine methyltransferase) activity — deficiency leads to severe bone-marrow suppression.' },
              { type: 'Term', front: 'Toxic megacolon', back: 'Acute colonic dilatation (> 6 cm) with systemic toxicity during severe colitis (UC, *C. difficile*) → risk of **perforation**; IV steroids, fluids, urgent surgical review.' },
              { type: 'Question', front: 'Effect of smoking on Crohn disease and UC?', back: 'Smoking **worsens Crohn disease** and is **protective in UC**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 22-year-old man has 6 months of crampy right iliac fossa pain, non-bloody diarrhoea, weight loss and a perianal fistula. Colonoscopy shows patchy ulceration of the terminal ileum with normal mucosa in between. Biopsy shows non-caseating granulomas.',
                ask: 'What is the most likely diagnosis?',
                options: ['Ulcerative colitis', 'Crohn disease', 'Intestinal tuberculosis', 'Irritable bowel syndrome', 'Coeliac disease'],
                answer: 1,
                explanation: '**Terminal ileal** disease with **skip lesions**, **perianal fistula** and **non-caseating granulomas** is classic for **Crohn disease**. UC involves the rectum continuously and does not cause fistulae. Intestinal TB has **caseating** granulomas. IBS causes no inflammation or weight loss.'
              },
              {
                type: 'vignette',
                question: 'A 35-year-old man with a 10-year history of ulcerative colitis has pruritus and fatigue. ALP is markedly raised with a mildly raised bilirubin. MRCP shows multifocal strictures and dilatations of the intra- and extrahepatic bile ducts.',
                ask: 'What is the most likely diagnosis?',
                options: ['Primary biliary cholangitis', 'Primary sclerosing cholangitis', 'Choledocholithiasis', 'Autoimmune hepatitis', 'Drug-induced cholestasis from mesalazine'],
                answer: 1,
                explanation: 'Cholestatic LFTs with **"beaded" bile ducts** on MRCP in a patient with **UC** is **primary sclerosing cholangitis** (p-ANCA often positive). PSC raises the risk of **cholangiocarcinoma** and **colorectal cancer**, so these patients need **annual colonoscopy**. Primary biliary cholangitis affects middle-aged women (AMA-positive) and spares the large ducts.'
              },
              {
                type: 'vignette',
                question: 'A 28-year-old woman with known UC has 9 bloody stools a day. Temperature 38.1 °C, HR 108/min, Hb 98 g/L, CRP 85 mg/L. Abdominal X-ray shows no colonic dilatation.',
                ask: 'What is the most appropriate initial management?',
                options: ['Increase oral mesalazine and review in 2 weeks', 'Admit for IV corticosteroids, IV fluids and VTE prophylaxis', 'Start loperamide for symptom control', 'Immediate colectomy', 'Oral antibiotics and discharge'],
                answer: 1,
                explanation: '≥ 6 bloody stools/day **plus** systemic toxicity (fever, tachycardia, anaemia, raised CRP) meets the **Truelove–Witts** criteria for **acute severe UC**. Management: **admission, IV hydrocortisone**, fluids, stool cultures, **VTE prophylaxis** and joint medical–surgical care. Assess for rescue therapy (infliximab/ciclosporin) at day 3. **Antidiarrhoeals are dangerous** (they can precipitate toxic megacolon).'
              },
              {
                type: 'recall',
                question: 'A patient with steroid-dependent Crohn disease is about to start azathioprine.',
                ask: 'Which test should be performed before starting it?',
                options: ['HLA-B27', 'Thiopurine methyltransferase (TPMT) activity', 'G6PD level', 'Serum ACE', 'Anti-tissue transglutaminase antibodies'],
                answer: 1,
                explanation: 'Azathioprine is metabolised partly by **TPMT**. Patients with **low or absent TPMT activity** accumulate toxic thioguanine nucleotides → life-threatening **myelosuppression**. Check TPMT before starting, then monitor FBC and LFTs regularly.'
              },
              {
                type: 'vignette',
                question: 'A 40-year-old man with a severe UC flare becomes more unwell, with abdominal distension, fever and tachycardia, while his stool frequency falls. Abdominal X-ray shows a transverse colon diameter of 8 cm.',
                ask: 'What is the most likely diagnosis?',
                options: ['Small-bowel obstruction', 'Toxic megacolon', 'Sigmoid volvulus', 'Ogilvie syndrome unrelated to colitis', 'Improvement of colitis'],
                answer: 1,
                explanation: '**Toxic megacolon**: colonic dilatation **> 6 cm** with **systemic toxicity** during severe colitis. A *fall* in stool frequency can be misleading. The risk of **perforation** is high, so stop antimotility and anticholinergic drugs, continue IV steroids and fluids, and arrange **urgent surgical review** (colectomy if there is no rapid improvement).'
              }
            ]
          },
          {
            id: 'acute-appendicitis',
            title: 'Acute Appendicitis',
            subtitle: 'Classic presentation, clinical signs, imaging choice and management',
            keywords: ['appendicitis', 'right iliac fossa', 'rif pain', 'mcburney', 'rovsing', 'psoas sign', 'obturator sign', 'alvarado', 'appendicectomy', 'appendix abscess', 'acute abdomen'],
            summary: {
              overview: 'Acute appendicitis is the **most common surgical emergency** of the abdomen. It usually follows **obstruction of the appendix lumen** (faecolith or lymphoid hyperplasia), then distension, ischaemia and bacterial invasion. Diagnosis is mainly clinical, supported by bloods and targeted imaging.',
              sections: [
                {
                  heading: 'Clinical presentation',
                  points: [
                    'Vague **periumbilical** pain (visceral, T10) → **migrates to the right iliac fossa** (parietal peritoneum) over 12–24 h.',
                    '**Anorexia**, nausea and vomiting (after the pain starts), low-grade fever.',
                    'Tenderness at **McBurney point**, guarding and rebound; **Rovsing sign** (RIF pain when the LIF is pressed).',
                    '**Psoas sign** (pain on hip extension) → retrocaecal appendix. **Obturator sign** (pain on internal rotation of the flexed hip) → pelvic appendix.'
                  ]
                },
                {
                  heading: 'Investigations',
                  points: [
                    'Raised **WCC with neutrophilia** and **CRP**; urinalysis (mild pyuria can occur).',
                    '**Pregnancy test in every woman of childbearing age** — exclude **ectopic pregnancy**.',
                    'Imaging: **ultrasound first in children and pregnancy**; **CT** in most adults; **MRI** in pregnancy if ultrasound is inconclusive.',
                    'Scores such as **Alvarado** or AIR help stratify risk.'
                  ]
                },
                {
                  heading: 'Management & complications',
                  points: [
                    '**Laparoscopic appendicectomy** with perioperative antibiotics is standard.',
                    'Selected **uncomplicated** cases (no appendicolith) can be treated with **antibiotics alone**, accepting a risk of recurrence.',
                    '**Appendix mass/abscess** (often after several days) → IV antibiotics ± **percutaneous drainage**; consider interval appendicectomy.',
                    'Complications: **perforation** (more common in children and the elderly), abscess, peritonitis, pylephlebitis.'
                  ]
                }
              ],
              pearls: [
                'Children under 5 and elderly patients often present atypically and late → higher perforation rates.',
                'In pregnancy, the appendix is displaced upwards — pain may be in the **right flank or upper quadrant**.',
                'Differentials in the RIF: ectopic pregnancy, ovarian torsion/cyst, PID, mesenteric adenitis, Meckel diverticulitis, Crohn, renal colic, UTI.'
              ],
              redFlags: [
                'Generalised peritonitis, sepsis or a rigid abdomen → **perforation** — resuscitate and operate urgently.',
                'RIF pain + positive β-hCG + hypotension → **ruptured ectopic pregnancy** — gynaecological emergency.'
              ],
              sources: ['WSES Jerusalem Guidelines for Acute Appendicitis (2020)', 'Bailey & Love\'s Short Practice of Surgery', 'CODA Collaborative — NEJM 2020']
            },
            flashcards: [
              { type: 'Question', front: 'Describe the classic pain progression of appendicitis.', back: 'Starts **periumbilically** (visceral, T10) and **migrates to the right iliac fossa** (McBurney point) as the parietal peritoneum becomes inflamed; anorexia and nausea follow.' },
              { type: 'Term', front: 'Rovsing sign', back: 'Pressing on the **left iliac fossa** causes pain in the **right iliac fossa** → suggests appendicitis.' },
              { type: 'Question', front: 'What does a positive psoas sign suggest?', back: 'A **retrocaecal appendix** irritating the psoas muscle — pain on passive **hip extension**.' },
              { type: 'Question', front: 'First-line imaging for suspected appendicitis in a child or pregnant woman?', back: '**Ultrasound** (no radiation); MRI in pregnancy if inconclusive. CT is preferred in most non-pregnant adults.' },
              { type: 'Question', front: 'Which test is essential in any woman of childbearing age with RIF pain?', back: 'A **pregnancy test (β-hCG)** — to exclude **ectopic pregnancy**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 24-year-old woman presents with 18 hours of right iliac fossa pain, nausea and a temperature of 37.8 °C. She has RIF tenderness with guarding.',
                ask: 'Which investigation should be performed first?',
                options: ['CT of the abdomen with contrast', 'Urine or serum β-hCG', 'Diagnostic laparoscopy', 'Colonoscopy', 'Abdominal X-ray'],
                answer: 1,
                explanation: 'In **every woman of childbearing age** with abdominal pain, a **pregnancy test** comes first. **Ectopic pregnancy** is a life-threatening differential, and pregnancy changes the choice of imaging (ultrasound/MRI instead of CT) and of drugs.'
              },
              {
                type: 'vignette',
                question: 'A 19-year-old man has periumbilical pain that has moved to the right iliac fossa over 24 hours, with anorexia and vomiting. Temperature 38.0 °C. Tenderness and rebound at McBurney point, positive Rovsing sign. WCC 15 × 10⁹/L, CRP 70 mg/L.',
                ask: 'What is the most appropriate management?',
                options: ['Discharge with analgesia and review in a week', 'Laparoscopic appendicectomy with perioperative antibiotics', 'Colonoscopy', 'Oral antibiotics only, with no follow-up', 'Barium enema'],
                answer: 1,
                explanation: 'A classic clinical picture with raised inflammatory markers gives a **high probability of acute appendicitis**. In young men with typical features, imaging is often unnecessary. Standard treatment is **laparoscopic appendicectomy** with antibiotics. Antibiotic-only treatment is an option in selected uncomplicated cases, but it needs imaging and follow-up.'
              },
              {
                type: 'vignette',
                question: 'A 30-year-old man with suspected appendicitis has pain in the right lower quadrant when the examiner passively extends his right hip while he lies on his left side.',
                ask: 'Where is the appendix most likely located?',
                options: ['Pelvic', 'Retrocaecal', 'Pre-ileal', 'Subhepatic', 'Left iliac fossa'],
                answer: 1,
                explanation: 'A **positive psoas sign** (pain on hip extension stretching the iliopsoas) suggests an inflamed **retrocaecal** appendix lying on the psoas muscle. A pelvic appendix gives a positive **obturator sign** (pain on internal rotation of the flexed hip) and may cause urinary or rectal symptoms.'
              },
              {
                type: 'vignette',
                question: 'A 9-year-old boy has 1 day of RIF pain, vomiting and a low-grade fever. Appendicitis is suspected.',
                ask: 'What is the most appropriate first imaging test?',
                options: ['CT of the abdomen and pelvis', 'Ultrasound of the abdomen', 'Abdominal X-ray', 'MRI of the pelvis', 'Barium meal'],
                answer: 1,
                explanation: 'In children, **ultrasound** is the first-line imaging for suspected appendicitis — it involves no ionising radiation and has good specificity in experienced hands. CT is reserved for inconclusive cases. Abdominal X-rays have no role.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old man presents with 6 days of RIF pain and fever. A tender mass is felt in the RIF. He is haemodynamically stable. CT shows a 5-cm periappendiceal abscess.',
                ask: 'What is the most appropriate initial management?',
                options: ['Emergency open appendicectomy', 'IV antibiotics with percutaneous image-guided drainage', 'Oral antibiotics and discharge', 'Colonoscopy', 'Observation only'],
                answer: 1,
                explanation: 'A late presentation with a **contained appendiceal abscess** in a stable patient is usually managed **non-operatively**: **IV antibiotics** plus **percutaneous drainage** for larger abscesses (> ~3 cm). Early surgery in this inflamed field carries more complications. Interval appendicectomy and colonoscopy (to exclude a tumour, especially over 40) can follow.'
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
            id: 'abdominal-examination',
            title: 'Abdominal Examination & GI Investigations',
            subtitle: 'Signs of the acute abdomen, organomegaly, bowel obstruction on X-ray and endoscopy',
            keywords: ['abdominal examination', 'peritonism', 'murphy sign', 'splenomegaly', 'ascites', 'shifting dullness', 'bowel obstruction', 'abdominal x-ray', 'volvulus', 'adhesions', 'endoscopy', 'colonoscopy', 'iron deficiency anaemia', 'fit test'],
            summary: {
              overview: 'A structured abdominal examination — **inspection, palpation, percussion, auscultation**, plus hernial orifices and rectal examination — identifies peritonism, organomegaly, ascites and obstruction. The right investigation then confirms the diagnosis.',
              sections: [
                {
                  heading: 'Examination findings',
                  points: [
                    'Distension: the **5 Fs** — fat, fluid, flatus, faeces, fetus. Look for scars, caput medusae and stigmata of liver disease.',
                    '**Peritonism:** guarding, rebound and percussion tenderness; patient lies still. **Murphy sign** (inspiratory arrest on RUQ palpation) → acute cholecystitis.',
                    '**Ascites:** shifting dullness (needs roughly ≥ 500–1000 mL) and fluid thrill (large volumes).',
                    'Bowel sounds: **absent** in ileus/peritonitis, **tinkling** in mechanical obstruction. Always examine the **hernial orifices** in obstruction.'
                  ]
                },
                {
                  heading: 'Spleen vs left kidney',
                  points: [
                    '**Spleen:** enlarges towards the **RIF**, has a **notch**, you **cannot get above it**, dull to percussion, moves with respiration.',
                    '**Kidney:** **ballotable**, you can get above it, resonant (overlying colon), moves less with respiration.'
                  ]
                },
                {
                  heading: 'Bowel obstruction on X-ray',
                  points: [
                    '**"3-6-9" rule:** small bowel > 3 cm, colon > 6 cm, caecum > 9 cm = dilated.',
                    '**Small bowel:** central loops with **valvulae conniventes** crossing the full width. **Large bowel:** peripheral, with **haustra** that do not cross fully.',
                    'Small-bowel obstruction causes: **adhesions** (most common in the operated abdomen), **hernias**, Crohn stricture, tumour. Large bowel: **colorectal cancer**, **volvulus** (sigmoid "coffee-bean"), diverticular stricture.',
                    'Management: "drip and suck" (IV fluids, NG decompression), analgesia, CT to find the cause; **surgery** for strangulation, closed loop or failure of conservative treatment.'
                  ]
                },
                {
                  heading: 'Key investigations',
                  points: [
                    '**Erect CXR / CT** for perforation; **CT abdomen-pelvis** is the workhorse for the acute abdomen.',
                    '**OGD** (upper endoscopy) for dysphagia, upper GI bleeding and dyspepsia with alarm features. **Colonoscopy** for lower GI symptoms, bleeding and surveillance.',
                    '**FIT** (faecal immunochemical test) to triage suspected colorectal cancer; **faecal calprotectin** to separate IBD from IBS.',
                    'Bloods: FBC, U&E, LFTs, **lipase/amylase**, CRP, lactate, β-hCG.'
                  ]
                }
              ],
              pearls: [
                '**Unexplained iron-deficiency anaemia** in a man or post-menopausal woman → **bidirectional endoscopy** (OGD + colonoscopy) and coeliac serology.',
                '**Sigmoid volvulus** (elderly, constipated, coffee-bean sign) → first-line **endoscopic decompression** (flexible sigmoidoscopy) unless there is peritonitis.',
                'Pain out of proportion to the signs → think **mesenteric ischaemia**.'
              ],
              redFlags: [
                'Obstruction with **fever, tachycardia, continuous pain, peritonism or raised lactate** → strangulation — urgent surgery.',
                'Abdominal pain with **hypotension in an older patient** → consider a **ruptured AAA**.',
                'Rectal bleeding with change in bowel habit, weight loss or anaemia → urgent colorectal cancer pathway.'
              ],
              sources: ['Macleod\'s Clinical Examination', 'Bailey & Love\'s Short Practice of Surgery', 'BSG Guidelines for the Management of Iron Deficiency Anaemia in Adults (2021)']
            },
            flashcards: [
              { type: 'Question', front: 'What is the "3-6-9 rule" on abdominal X-ray?', back: 'Upper normal diameters: **small bowel 3 cm**, **colon 6 cm**, **caecum 9 cm**. Larger = dilated.' },
              { type: 'Question', front: 'How do you distinguish an enlarged spleen from a left kidney?', back: '**Spleen:** notch, can\'t get above it, moves towards the RIF, dull to percussion. **Kidney:** ballotable, can get above it, resonant.' },
              { type: 'Term', front: 'Murphy sign', back: 'The patient catches their breath on **deep inspiration** while the examiner palpates the RUQ → **acute cholecystitis**.' },
              { type: 'Question', front: 'Most common cause of small-bowel obstruction in a patient with previous abdominal surgery?', back: '**Adhesions**. Without previous surgery, look for a **hernia**.' },
              { type: 'Question', front: 'How should iron-deficiency anaemia be investigated in a 65-year-old man?', back: '**Bidirectional endoscopy** (OGD + colonoscopy) and coeliac serology — exclude GI malignancy.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 62-year-old woman who had a hysterectomy 10 years ago has colicky central abdominal pain, bilious vomiting and distension for 1 day, with no flatus. Abdominal X-ray shows multiple central dilated loops (4.5 cm) with mucosal folds crossing the entire bowel width.',
                ask: 'What is the most likely cause?',
                options: ['Sigmoid volvulus', 'Adhesional small-bowel obstruction', 'Colorectal carcinoma', 'Paralytic ileus', 'Toxic megacolon'],
                answer: 1,
                explanation: 'Central loops > 3 cm with **valvulae conniventes** crossing the full width indicate **small-bowel obstruction**. In a patient with **previous abdominal surgery**, **adhesions** are the most common cause. Initial management is "drip and suck" plus CT. Operate if there are signs of strangulation or no resolution.'
              },
              {
                type: 'vignette',
                question: 'An 84-year-old nursing-home resident with chronic constipation has gross abdominal distension and absolute constipation. Abdominal X-ray shows a large inverted U-shaped loop arising from the pelvis ("coffee-bean" sign). There is no peritonitis.',
                ask: 'What is the most appropriate first-line treatment?',
                options: ['Emergency Hartmann procedure', 'Endoscopic decompression with flexible sigmoidoscopy and a flatus tube', 'Oral laxatives and review in 48 hours', 'Gastrografin enema only', 'Colonic stent'],
                answer: 1,
                explanation: '**Sigmoid volvulus** without peritonitis or ischaemia is first treated with **endoscopic decompression** (flexible sigmoidoscopy with a flatus tube). Because recurrence is common, an **elective sigmoid colectomy** is usually considered later. Emergency surgery is for perforation, ischaemia or failed decompression.'
              },
              {
                type: 'recall',
                question: 'A mass in the left upper quadrant moves downwards with inspiration, enlarges towards the right iliac fossa, has a palpable notch, and you cannot get above it. It is dull to percussion.',
                ask: 'What is this organ?',
                options: ['Left kidney', 'Spleen', 'Stomach', 'Descending colon', 'Left lobe of the liver'],
                answer: 1,
                explanation: 'These are the features of the **spleen**: it enlarges **diagonally towards the RIF**, has a **notch**, you **cannot get above it**, and it is **dull** (no overlying bowel). An enlarged kidney is **ballotable**, you can get above it, and it is often resonant because of the overlying colon.'
              },
              {
                type: 'vignette',
                question: 'A 48-year-old woman has 12 hours of constant RUQ pain and fever after a fatty meal. When the examiner presses below the right costal margin, she stops breathing in halfway through a deep breath because of pain.',
                ask: 'What is the most likely diagnosis?',
                options: ['Acute pancreatitis', 'Acute cholecystitis', 'Right lower lobe pneumonia', 'Peptic ulcer', 'Acute appendicitis'],
                answer: 1,
                explanation: 'Inspiratory arrest on RUQ palpation is a **positive Murphy sign**, which suggests **acute cholecystitis** (an inflamed gallbladder touching the examiner\'s hand). Constant pain > 6 hours with fever distinguishes it from simple biliary colic. Confirm with **ultrasound** (thick wall, pericholecystic fluid, sonographic Murphy sign).'
              },
              {
                type: 'vignette',
                question: 'A 66-year-old man is found to have Hb 98 g/L, MCV 72 fL and a low ferritin. He has no GI symptoms and takes no NSAIDs or anticoagulants.',
                ask: 'What is the most appropriate investigation?',
                options: ['Oral iron and repeat bloods in 6 months', 'Upper GI endoscopy and colonoscopy', 'Bone-marrow biopsy', 'Abdominal ultrasound only', 'Faecal calprotectin'],
                answer: 1,
                explanation: '**Unexplained iron-deficiency anaemia** in a man (or post-menopausal woman) should be assumed to be **GI blood loss** until proven otherwise. Investigate with **bidirectional endoscopy** (OGD + colonoscopy) and check coeliac serology, while replacing iron. Right-sided colon cancer often presents this way, with no bowel symptoms.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
