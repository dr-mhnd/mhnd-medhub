/* MhnD MedHub — Hepatobiliary System (liver, gallbladder & pancreas) */
(function () {
  'use strict';

  window.MedHub.addSystem({
    id: 'hepatobiliary',
    name: 'Hepatobiliary System',
    organ: 'Liver, Gallbladder & Pancreas',
    icon: 'liver',
    description: 'Liver and biliary anatomy, bilirubin and jaundice, cirrhosis, gallstones, pancreatitis and LFTs.',
    tags: ['liver', 'hepatic', 'gallbladder', 'biliary', 'pancreas', 'hepatology', 'jaundice', 'hepatitis'],
    categories: [
      /* ------------------------------ ANATOMY ------------------------------ */
      {
        id: 'anatomy',
        topics: [
          {
            id: 'liver-biliary-anatomy',
            title: 'Liver, Biliary Tree & Portal Circulation',
            subtitle: 'Segments, lobular zones, Calot triangle and portosystemic anastomoses',
            keywords: ['liver segments', 'couinaud', 'portal vein', 'hepatic artery', 'acinus zones', 'zone 3', 'biliary tree', 'common bile duct', 'ampulla of vater', 'calot triangle', 'cystic artery', 'portosystemic anastomoses', 'pringle'],
            summary: {
              overview: 'The liver has a **dual blood supply** and drains bile through a branching duct system into the duodenum. Its anatomy explains **where toxins injure it**, how **portal hypertension** produces varices, and what surgeons must identify during **cholecystectomy**.',
              sections: [
                {
                  heading: 'Liver structure & blood supply',
                  points: [
                    '**Couinaud classification:** 8 functional segments, each with its own portal triad. **Cantlie line** (gallbladder fossa → IVC) separates the functional right and left liver.',
                    '**Portal vein** (~75% of blood flow, nutrient-rich) + **hepatic artery** (~25%, oxygen-rich). Hepatic veins → IVC.',
                    'Portal triad: **hepatic artery, portal vein, bile duct** — runs in the **hepatoduodenal ligament** (clamped in the **Pringle manoeuvre**).',
                    'Acinus zones: **zone 1** (periportal) — most oxygen, injured first by viral hepatitis and ingested toxins; **zone 3** (centrilobular) — least oxygen, injured by **ischaemia**, **paracetamol** (CYP2E1) and alcohol.'
                  ]
                },
                {
                  heading: 'Biliary tree',
                  points: [
                    'Right + left hepatic ducts → **common hepatic duct** + cystic duct → **common bile duct**.',
                    'The CBD joins the pancreatic duct at the **ampulla of Vater** (sphincter of Oddi) in the **2nd part of the duodenum**.',
                    '**Calot (hepatocystic) triangle:** cystic duct, common hepatic duct and the inferior border of the liver; contains the **cystic artery** (usually from the right hepatic artery).',
                    'The "critical view of safety" must be achieved in this triangle before clipping, to avoid **bile duct injury**.'
                  ]
                },
                {
                  heading: 'Portal vein & portosystemic anastomoses',
                  points: [
                    'The **portal vein** forms behind the **neck of the pancreas** from the **superior mesenteric vein** and the **splenic vein** (which receives the IMV).',
                    '**Oesophageal:** left gastric vein ↔ azygos system → **oesophageal varices**.',
                    '**Rectal:** superior rectal ↔ middle/inferior rectal veins → anorectal varices.',
                    '**Paraumbilical** ↔ superficial epigastric veins → **caput medusae**. Retroperitoneal anastomoses also open up.'
                  ]
                }
              ],
              pearls: [
                'Paracetamol toxicity and "shock liver" both cause **centrilobular (zone 3) necrosis**.',
                'A bile leak or CBD injury after laparoscopic cholecystectomy presents with pain, fever, jaundice or bilious drain output — image early.',
                'The **ligamentum teres** (in the falciform ligament) is the remnant of the umbilical vein; the paraumbilical veins run with it.'
              ],
              redFlags: [
                'Haematemesis in a patient with known liver disease → assume **variceal bleeding** until proven otherwise.',
                'Jaundice, fever and RUQ pain after biliary surgery → bile duct injury or cholangitis.'
              ],
              sources: ['Moore — Clinically Oriented Anatomy', 'Sherlock\'s Diseases of the Liver and Biliary System', 'First Aid for the USMLE Step 1']
            },
            flashcards: [
              { type: 'Question', front: 'Which liver zone is damaged in paracetamol toxicity and ischaemia?', back: '**Zone 3 (centrilobular)** — lowest oxygen and the highest CYP2E1 activity.' },
              { type: 'Term', front: 'Calot (hepatocystic) triangle', back: 'Bounded by the **cystic duct**, **common hepatic duct** and **inferior liver edge**; contains the **cystic artery**.' },
              { type: 'Question', front: 'How is the portal vein formed?', back: 'From the **superior mesenteric vein** and the **splenic vein**, behind the **neck of the pancreas**.' },
              { type: 'Question', front: 'Name three portosystemic anastomoses and their clinical sign.', back: '**Oesophageal** (varices), **rectal** (anorectal varices), **paraumbilical** (caput medusae).' },
              { type: 'Term', front: 'Pringle manoeuvre', back: 'Clamping the **hepatoduodenal ligament** (hepatic artery, portal vein, CBD) to control bleeding from the liver.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 19-year-old woman is admitted 36 hours after taking a large paracetamol overdose. Her ALT is 4,800 U/L and her INR is rising.',
                ask: 'Liver biopsy would most likely show necrosis in which region?',
                options: ['Periportal (zone 1)', 'Midzonal (zone 2)', 'Centrilobular (zone 3)', 'Bile duct epithelium', 'Portal tracts only'],
                answer: 2,
                explanation: 'Paracetamol is converted by **CYP2E1**, most concentrated in **zone 3 (centrilobular)** hepatocytes, to the toxic metabolite **NAPQI**. Zone 3 also has the lowest oxygen tension, so it is the first to necrose. Treat with **N-acetylcysteine**, which replenishes glutathione.'
              },
              {
                type: 'recall',
                question: 'During laparoscopic cholecystectomy, the surgeon dissects the hepatocystic (Calot) triangle to achieve the "critical view of safety".',
                ask: 'Which artery is found in this triangle and divided?',
                options: ['Gastroduodenal artery', 'Cystic artery', 'Left gastric artery', 'Proper hepatic artery', 'Superior pancreaticoduodenal artery'],
                answer: 1,
                explanation: 'The **cystic artery**, usually a branch of the **right hepatic artery**, runs through **Calot triangle** (cystic duct, common hepatic duct, inferior liver edge). It is clipped and divided with the cystic duct. Clearly identifying both structures prevents injury to the **common bile duct** and right hepatic artery.'
              },
              {
                type: 'vignette',
                question: 'A 52-year-old man with alcohol-related cirrhosis vomits a large amount of fresh blood.',
                ask: 'Bleeding varices at this site connect the portal system with which systemic veins?',
                options: ['Left gastric vein with the azygos (oesophageal) veins', 'Superior rectal vein with inferior rectal veins', 'Paraumbilical veins with epigastric veins', 'Splenic vein with left renal vein', 'Inferior mesenteric vein with internal iliac vein'],
                answer: 0,
                explanation: '**Oesophageal varices** form at the anastomosis between the **left gastric (coronary) vein** (portal) and the **oesophageal branches of the azygos system** (systemic). In portal hypertension, blood is diverted through these thin-walled submucosal veins, which can rupture catastrophically.'
              },
              {
                type: 'recall',
                question: 'Pancreatic cancer at the neck of the pancreas can invade a major vein that forms directly behind it.',
                ask: 'Which two veins join to form this vessel?',
                options: ['Inferior mesenteric and left gastric veins', 'Superior mesenteric and splenic veins', 'Splenic and left renal veins', 'Hepatic and inferior vena cava', 'Superior and inferior mesenteric veins only'],
                answer: 1,
                explanation: 'The **portal vein** forms behind the **neck of the pancreas** from the **superior mesenteric vein** and the **splenic vein** (the IMV usually drains into the splenic vein). Invasion of the SMV/portal vein confluence is a key factor in deciding whether a pancreatic tumour can be resected.'
              },
              {
                type: 'vignette',
                question: 'During a laparotomy for trauma, a deep liver laceration bleeds heavily. The surgeon places a vascular clamp across the free edge of the lesser omentum to reduce inflow.',
                ask: 'Which structure is being clamped?',
                options: ['Falciform ligament', 'Hepatoduodenal ligament', 'Gastrosplenic ligament', 'Coronary ligament', 'Ligamentum venosum'],
                answer: 1,
                explanation: 'The **Pringle manoeuvre** clamps the **hepatoduodenal ligament** (free edge of the lesser omentum), which contains the **portal vein, hepatic artery proper and common bile duct**. This stops hepatic inflow. Persistent bleeding despite clamping suggests a hepatic vein or retrohepatic IVC injury.'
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
            id: 'bilirubin-jaundice',
            title: 'Bilirubin Metabolism & Jaundice',
            subtitle: 'Pre-hepatic, hepatic and post-hepatic jaundice — urine, stool and enzyme clues',
            keywords: ['bilirubin', 'jaundice', 'unconjugated', 'conjugated', 'gilbert', 'crigler-najjar', 'dubin-johnson', 'haemolysis', 'urobilinogen', 'cholestasis', 'pale stools', 'dark urine', 'courvoisier', 'neonatal jaundice'],
            summary: {
              overview: 'Jaundice appears when serum bilirubin exceeds about **40–50 µmol/L (2.5–3 mg/dL)**. Following bilirubin from **haem breakdown → liver conjugation → bile → gut** tells you whether jaundice is **pre-hepatic, hepatic or post-hepatic**, and that guides the investigation.',
              sections: [
                {
                  heading: 'The bilirubin pathway',
                  points: [
                    'Haem → biliverdin → **unconjugated bilirubin** (lipid-soluble, carried on **albumin**, not filtered into urine).',
                    'In the hepatocyte, **UDP-glucuronosyltransferase (UGT1A1)** forms **conjugated bilirubin** (water-soluble) → secreted into bile.',
                    'In the gut, bacteria convert it to **urobilinogen** → partly reabsorbed and excreted in urine; the rest becomes **stercobilin** (brown stool colour).'
                  ]
                },
                {
                  heading: 'Types of jaundice',
                  points: [
                    '**Pre-hepatic (unconjugated):** **haemolysis**, **Gilbert syndrome** (↓ UGT; mild, worse with fasting/illness), Crigler–Najjar. Urine: **no bilirubin**, **↑ urobilinogen**.',
                    '**Hepatic (mixed):** hepatitis (viral, alcohol, drugs), cirrhosis; **↑↑ ALT/AST**. Dubin–Johnson and Rotor cause conjugated hyperbilirubinaemia.',
                    '**Post-hepatic (obstructive, conjugated):** gallstones, pancreatic head cancer, cholangiocarcinoma, strictures. **Dark urine, pale stools, pruritus**, ↑ **ALP/GGT**; urine urobilinogen ↓.'
                  ]
                },
                {
                  heading: 'Neonatal jaundice',
                  points: [
                    '**Physiological:** appears after 24 h (day 2–3), from immature UGT and the short red-cell lifespan; resolves within ~2 weeks.',
                    '**Jaundice < 24 h of life is always pathological** — usually **haemolysis** (ABO/Rh incompatibility, G6PD, spherocytosis).',
                    '**Prolonged jaundice (> 14 days)** with pale stools and dark urine → check **conjugated** bilirubin for **biliary atresia** (needs surgery before ~8 weeks).',
                    'High unconjugated bilirubin crosses the blood–brain barrier → **kernicterus**; treat with phototherapy or exchange transfusion.'
                  ]
                }
              ],
              pearls: [
                '**Courvoisier law:** painless jaundice + a **palpable, non-tender gallbladder** → stones are unlikely → think **pancreatic head carcinoma**.',
                'Gilbert syndrome affects ~5% of people: isolated mild unconjugated rise, normal LFTs and FBC — **reassure**.',
                'Conjugated bilirubin can appear in urine; unconjugated cannot (it is albumin-bound).'
              ],
              redFlags: [
                '**Painless progressive jaundice with weight loss** → pancreatic or biliary malignancy — urgent CT.',
                'Jaundice + fever + RUQ pain → **ascending cholangitis** — urgent antibiotics and biliary drainage.',
                'Jaundice + confusion + coagulopathy → **acute liver failure** — specialist liver unit.'
              ],
              sources: ['Sherlock\'s Diseases of the Liver and Biliary System', 'Guyton & Hall — Textbook of Medical Physiology', 'NICE CG98 — Jaundice in newborn babies under 28 days']
            },
            flashcards: [
              { type: 'Question', front: 'Urine findings in haemolytic (pre-hepatic) jaundice?', back: '**No bilirubin** in urine (unconjugated is albumin-bound) and **increased urobilinogen**.' },
              { type: 'Question', front: 'Urine and stool findings in obstructive jaundice?', back: '**Dark urine** (conjugated bilirubin), **pale stools** (no stercobilin), ↓ or absent urine urobilinogen, pruritus.' },
              { type: 'Term', front: 'Gilbert syndrome', back: 'Reduced **UGT1A1** activity → mild **unconjugated** hyperbilirubinaemia during **fasting, illness or stress**; normal LFTs; benign.' },
              { type: 'Term', front: 'Courvoisier law', back: 'Painless jaundice with a **palpable non-tender gallbladder** is unlikely to be due to stones → suspect **pancreatic head cancer**.' },
              { type: 'Question', front: 'When is neonatal jaundice always pathological?', back: 'When it appears within the **first 24 hours** of life (usually haemolysis) — or when **conjugated** jaundice persists > 14 days (biliary atresia).' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 21-year-old man notices yellow eyes during a bout of flu when he was barely eating. Bilirubin 58 µmol/L (all unconjugated). ALT, ALP, FBC, reticulocytes and LDH are normal.',
                ask: 'What is the most likely diagnosis?',
                options: ['Hereditary spherocytosis', 'Gilbert syndrome', 'Acute hepatitis A', 'Dubin–Johnson syndrome', 'Choledocholithiasis'],
                answer: 1,
                explanation: 'An **isolated unconjugated** hyperbilirubinaemia triggered by **fasting or intercurrent illness**, with normal liver enzymes and **no haemolysis**, is typical of **Gilbert syndrome** (reduced UGT1A1). It is benign and needs only reassurance. Dubin–Johnson causes **conjugated** hyperbilirubinaemia.'
              },
              {
                type: 'vignette',
                question: 'A 58-year-old woman has 2 weeks of itching, dark urine and pale stools. ALP and GGT are markedly raised, ALT is mildly raised and bilirubin is 140 µmol/L (mostly conjugated).',
                ask: 'Which urinalysis pattern is expected?',
                options: ['Bilirubin negative, urobilinogen increased', 'Bilirubin positive, urobilinogen reduced or absent', 'Bilirubin negative, urobilinogen normal', 'Haemoglobinuria without bilirubin', 'Bilirubin positive, urobilinogen markedly increased'],
                answer: 1,
                explanation: 'In **obstructive (post-hepatic) jaundice**, conjugated bilirubin backs up into the blood and is excreted in the urine → **bilirubinuria** (dark urine). Little bilirubin reaches the gut, so **urobilinogen falls or disappears** and stools become pale. Next step: ultrasound to look for a dilated CBD.'
              },
              {
                type: 'vignette',
                question: 'A 25-year-old woman with hereditary spherocytosis is mildly jaundiced and anaemic during a viral illness.',
                ask: 'Which pattern of bilirubin and urine findings is expected?',
                options: ['Conjugated hyperbilirubinaemia with bilirubinuria', 'Unconjugated hyperbilirubinaemia with no bilirubinuria and increased urobilinogen', 'Normal bilirubin with increased urobilinogen', 'Conjugated hyperbilirubinaemia with pale stools', 'Mixed hyperbilirubinaemia with markedly raised ALT'],
                answer: 1,
                explanation: '**Haemolysis** produces more bilirubin than the liver can conjugate → **unconjugated hyperbilirubinaemia**, which is albumin-bound and **not filtered into urine** ("acholuric jaundice"). More bilirubin reaches the gut, so **urobilinogen rises** in the urine. Pigment gallstones are a long-term risk.'
              },
              {
                type: 'vignette',
                question: 'A 71-year-old man has 6 weeks of painless jaundice, pruritus and 7 kg weight loss. On examination, there is a smooth, non-tender, palpable gallbladder.',
                ask: 'What is the most likely diagnosis?',
                options: ['Gallstone in the common bile duct', 'Carcinoma of the head of the pancreas', 'Acute viral hepatitis', 'Gilbert syndrome', 'Primary biliary cholangitis'],
                answer: 1,
                explanation: '**Courvoisier law**: a palpable, non-tender gallbladder with painless jaundice is unlikely to be due to stones, because chronic gallstone disease leaves the gallbladder **fibrotic and shrunken**. Malignant obstruction of the distal CBD, typically **pancreatic head carcinoma**, is likely. Arrange **pancreatic-protocol CT** and CA 19-9.'
              },
              {
                type: 'vignette',
                question: 'A term baby is noticed to be jaundiced 12 hours after birth. The mother is blood group O and the baby is group A.',
                ask: 'What is the most likely cause?',
                options: ['Physiological jaundice', 'Breast-milk jaundice', 'Haemolytic disease from ABO incompatibility', 'Biliary atresia', 'Gilbert syndrome'],
                answer: 2,
                explanation: 'Jaundice in the **first 24 hours** is **always pathological** and usually **haemolytic**. A group **O mother** with a group **A or B baby** → maternal anti-A/anti-B IgG crosses the placenta → **ABO haemolytic disease** (direct antiglobulin test often positive). Check bilirubin urgently and start phototherapy according to thresholds. Physiological jaundice appears after 24 hours.'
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
            id: 'cirrhosis',
            title: 'Cirrhosis & Portal Hypertension',
            subtitle: 'Causes, stigmata, decompensation and the management of each complication',
            keywords: ['cirrhosis', 'portal hypertension', 'varices', 'ascites', 'sbp', 'spontaneous bacterial peritonitis', 'hepatic encephalopathy', 'lactulose', 'terlipressin', 'child-pugh', 'meld', 'saag', 'hcc surveillance', 'hepatorenal'],
            summary: {
              overview: 'Cirrhosis is the end stage of chronic liver injury: **diffuse fibrosis with regenerative nodules**, which distorts the hepatic architecture. It leads to **portal hypertension** and **liver failure**. Patients may be compensated for years; **decompensation** (ascites, variceal bleeding, encephalopathy, jaundice) markedly worsens prognosis.',
              sections: [
                {
                  heading: 'Causes & features',
                  points: [
                    'Common: **alcohol**, **metabolic dysfunction-associated steatotic liver disease (MASLD)**, **chronic hepatitis B and C**.',
                    'Others: haemochromatosis, Wilson disease, autoimmune hepatitis, PBC, PSC, α1-antitrypsin deficiency, Budd–Chiari.',
                    'Stigmata: **spider naevi**, palmar erythema, gynaecomastia, leukonychia, clubbing, Dupuytren (alcohol), **asterixis**, jaundice, splenomegaly, caput medusae.',
                    'Labs: **↓ albumin, ↑ INR** (synthetic failure), **↓ platelets** (hypersplenism), ↑ bilirubin. Severity: **Child–Pugh** and **MELD**.'
                  ]
                },
                {
                  heading: 'Ascites & SBP',
                  points: [
                    '**SAAG ≥ 11 g/L (1.1 g/dL)** → portal hypertension. Do a diagnostic tap in every new ascites and every admission.',
                    'Treat with **salt restriction + spironolactone** (± furosemide). Large-volume paracentesis with **IV albumin** (~8 g per litre removed when > 5 L).',
                    '**Spontaneous bacterial peritonitis:** ascitic **neutrophils > 250 cells/mm³** → IV **cefotaxime/ceftriaxone** + **albumin** (prevents hepatorenal syndrome).',
                    'Prophylaxis (e.g. ciprofloxacin) after an episode of SBP or with low ascitic protein.'
                  ]
                },
                {
                  heading: 'Varices & encephalopathy',
                  points: [
                    'Screen for varices with endoscopy. Primary prophylaxis: **non-selective β-blocker** (carvedilol/propranolol) or **band ligation**.',
                    '**Acute variceal bleed:** resuscitate (restrictive transfusion), **terlipressin**, **IV antibiotics**, **endoscopic band ligation** within 12 h; TIPSS or balloon tamponade if refractory.',
                    '**Hepatic encephalopathy:** confusion, asterixis, drowsiness. Find the precipitant (infection, GI bleed, constipation, sedatives, ↓ K⁺); give **lactulose** (2–3 soft stools/day) ± **rifaximin**.',
                    '**Hepatorenal syndrome:** functional renal failure → **terlipressin + albumin**; liver transplant is definitive.'
                  ]
                }
              ],
              pearls: [
                'All patients with cirrhosis need **HCC surveillance**: ultrasound ± AFP **every 6 months**.',
                'Avoid NSAIDs, aminoglycosides and benzodiazepines in cirrhosis; use paracetamol (≤ 2–3 g/day) for pain.',
                'Low platelets + splenomegaly in a patient with "unexplained" thrombocytopenia → think portal hypertension.'
              ],
              redFlags: [
                'Haematemesis or melaena in cirrhosis → **variceal bleed** — terlipressin and antibiotics before endoscopy.',
                'Fever, abdominal pain or unexplained deterioration with ascites → **SBP** — tap immediately.',
                'Rising creatinine with oliguria → **hepatorenal syndrome** — stop diuretics and nephrotoxins, give albumin.'
              ],
              sources: ['EASL Clinical Practice Guidelines for Decompensated Cirrhosis (2018)', 'AASLD Guidance on Portal Hypertensive Bleeding (2024)', 'Baveno VII Consensus (2022)']
            },
            flashcards: [
              { type: 'Question', front: 'Diagnostic threshold for spontaneous bacterial peritonitis?', back: 'Ascitic fluid **neutrophils > 250 cells/mm³** → IV third-generation cephalosporin + **albumin**.' },
              { type: 'Term', front: 'SAAG', back: 'Serum albumin − ascitic albumin. **≥ 11 g/L (1.1 g/dL)** → portal hypertension (cirrhosis, heart failure, Budd–Chiari); < 11 g/L → peritoneal causes (malignancy, TB, pancreatitis).' },
              { type: 'Question', front: 'First-line drug treatment for hepatic encephalopathy?', back: '**Lactulose** (titrated to 2–3 soft stools/day) + treat the precipitant; add **rifaximin** for recurrence.' },
              { type: 'Question', front: 'Immediate drug treatment of an acute variceal bleed?', back: '**Terlipressin** (vasoactive) + **IV antibiotics** (e.g. ceftriaxone), then **endoscopic band ligation**.' },
              { type: 'Question', front: 'HCC surveillance in cirrhosis?', back: '**Liver ultrasound ± AFP every 6 months**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 56-year-old man with alcohol-related cirrhosis and ascites has fever, diffuse abdominal tenderness and new confusion. Diagnostic paracentesis: neutrophils 620 cells/mm³; Gram stain negative.',
                ask: 'What is the most appropriate management?',
                options: ['Wait for culture results before treating', 'IV cefotaxime (or ceftriaxone) plus IV albumin', 'Therapeutic paracentesis only', 'Oral metronidazole', 'Emergency laparotomy'],
                answer: 1,
                explanation: 'Ascitic **neutrophils > 250 cells/mm³** confirm **spontaneous bacterial peritonitis**, even with a negative Gram stain. Start **IV third-generation cephalosporin** immediately and give **IV albumin** (day 1 and day 3), which reduces **hepatorenal syndrome** and mortality. Surgery is only for secondary peritonitis (e.g. perforation).'
              },
              {
                type: 'vignette',
                question: 'A 49-year-old woman with cirrhosis presents with haematemesis. HR 118/min, BP 92/60 mmHg. IV access and fluid resuscitation have begun.',
                ask: 'Which drug treatment should be started before endoscopy?',
                options: ['IV omeprazole alone', 'Terlipressin plus IV antibiotics', 'Tranexamic acid', 'IV propranolol', 'Vitamin K alone'],
                answer: 1,
                explanation: 'In suspected **variceal haemorrhage**, give **terlipressin** (splanchnic vasoconstriction lowers portal pressure) and **prophylactic IV antibiotics** (reduce infection, rebleeding and mortality) **before endoscopy**. Then perform **band ligation**. β-blockers are for prevention, not acute bleeding. Tranexamic acid is not beneficial.'
              },
              {
                type: 'vignette',
                question: 'A 62-year-old man with cirrhosis is brought in confused and drowsy after 5 days of constipation. He has a flapping tremor of the outstretched hands. No focal neurological signs; glucose is normal.',
                ask: 'What is the most appropriate first-line treatment?',
                options: ['IV lorazepam', 'Oral or rectal lactulose', 'High-protein restriction to zero', 'IV haloperidol', 'Neomycin as first-line'],
                answer: 1,
                explanation: 'Confusion with **asterixis** precipitated by **constipation** is **hepatic encephalopathy**. **Lactulose** acidifies the colon (trapping ammonia as NH₄⁺) and speeds transit; titrate to 2–3 soft stools a day, and add rifaximin for recurrence. Look for other precipitants (infection, bleeding, electrolytes). Benzodiazepines worsen encephalopathy, and severe protein restriction is no longer recommended.'
              },
              {
                type: 'recall',
                question: 'A patient with new ascites has serum albumin 30 g/L and ascitic fluid albumin 8 g/L.',
                ask: 'What does the serum–ascites albumin gradient suggest?',
                options: ['Peritoneal carcinomatosis', 'Portal hypertension', 'Tuberculous peritonitis', 'Pancreatic ascites', 'Nephrotic syndrome'],
                answer: 1,
                explanation: '**SAAG = 30 − 8 = 22 g/L**. A SAAG **≥ 11 g/L** indicates **portal hypertension** (cirrhosis, heart failure, Budd–Chiari). A low SAAG (< 11 g/L) suggests peritoneal causes (malignancy, TB, pancreatitis) or nephrotic syndrome.'
              },
              {
                type: 'vignette',
                question: 'A 60-year-old man has compensated hepatitis C cirrhosis after successful antiviral treatment (sustained virological response).',
                ask: 'What surveillance is recommended for hepatocellular carcinoma?',
                options: ['None — the virus has been cured', 'Liver ultrasound ± AFP every 6 months', 'Annual CT of the chest', 'Liver biopsy every year', 'AFP every 5 years only'],
                answer: 1,
                explanation: 'Patients with **established cirrhosis** remain at risk of **HCC** even after HCV cure. Guidelines recommend **ultrasound ± AFP every 6 months**, which detects tumours early enough for curative treatment (resection, ablation, transplant).'
              }
            ]
          },
          {
            id: 'gallstone-disease',
            title: 'Gallstone Disease',
            subtitle: 'Biliary colic, cholecystitis, choledocholithiasis, cholangitis and gallstone ileus',
            keywords: ['gallstones', 'cholelithiasis', 'biliary colic', 'cholecystitis', 'choledocholithiasis', 'cholangitis', 'charcot triad', 'reynolds pentad', 'ercp', 'mrcp', 'cholecystectomy', 'gallstone ileus', 'murphy sign'],
            summary: {
              overview: 'Gallstones are very common and mostly asymptomatic. Symptoms appear when a stone **obstructs** the cystic duct (colic, cholecystitis) or the common bile duct (jaundice, cholangitis, pancreatitis). Clinical features and LFTs tell you **where the stone is** and **how urgent** treatment is.',
              sections: [
                {
                  heading: 'Stone types & risk factors',
                  points: [
                    '**Cholesterol stones** (most common): female, obesity, pregnancy/oestrogen, age > 40, rapid weight loss, ileal disease/resection, fibrates.',
                    '**Black pigment:** chronic haemolysis, cirrhosis. **Brown pigment:** biliary infection/stasis.',
                    'Most stones are **radiolucent** on X-ray; **ultrasound** is the first-line test.'
                  ]
                },
                {
                  heading: 'Gallbladder (cystic duct) syndromes',
                  points: [
                    '**Biliary colic:** RUQ/epigastric pain after fatty meals, **< 6 h**, no fever, normal bloods → elective **laparoscopic cholecystectomy**.',
                    '**Acute cholecystitis:** constant pain **> 6 h**, fever, **Murphy sign**, ↑ WCC/CRP; US: thick wall, pericholecystic fluid.',
                    'Treat cholecystitis with antibiotics and **early laparoscopic cholecystectomy** (within ~1 week of onset); **percutaneous cholecystostomy** if unfit.',
                    'Complications: empyema, gangrene, perforation, **Mirizzi syndrome** (stone in Hartmann pouch compresses the CHD).'
                  ]
                },
                {
                  heading: 'Bile duct syndromes',
                  points: [
                    '**Choledocholithiasis:** jaundice, ↑ bilirubin and **ALP/GGT**, dilated CBD → **MRCP or EUS** → **ERCP** stone extraction, then cholecystectomy.',
                    '**Ascending cholangitis:** **Charcot triad** (fever, RUQ pain, jaundice); **Reynolds pentad** adds hypotension and confusion.',
                    'Cholangitis → IV fluids, **IV antibiotics** and **urgent biliary drainage (ERCP)**, within 24 h or sooner if severe.',
                    '**Gallstone ileus:** elderly; a stone erodes into the bowel through a cholecystoenteric fistula → **small-bowel obstruction + pneumobilia** (Rigler triad).'
                  ]
                }
              ],
              pearls: [
                'Raised bilirubin/ALP or a dilated CBD in a patient with gallstones → look for a **CBD stone** before cholecystectomy.',
                'Acalculous cholecystitis occurs in **critically ill** patients (ICU, burns, TPN) and is often gangrenous.',
                'Asymptomatic gallstones generally do not need surgery.'
              ],
              redFlags: [
                'Fever + jaundice + RUQ pain → **cholangitis** — sepsis risk; urgent antibiotics and ERCP.',
                'Hypotension or confusion with biliary symptoms → **Reynolds pentad** — ICU-level care and emergency drainage.',
                'Epigastric pain radiating to the back with gallstones → check lipase (**gallstone pancreatitis**).'
              ],
              sources: ['Tokyo Guidelines 2018 (TG18) for Acute Cholangitis and Cholecystitis', 'EASL Clinical Practice Guidelines on Gallstones (2016)', 'NICE CG188 — Gallstone disease']
            },
            flashcards: [
              { type: 'Term', front: 'Charcot triad and Reynolds pentad', back: 'Charcot: **fever, RUQ pain, jaundice** (cholangitis). Reynolds: Charcot + **hypotension + confusion** (suppurative cholangitis).' },
              { type: 'Question', front: 'Biliary colic vs acute cholecystitis?', back: '**Colic:** pain < 6 h, no fever, normal bloods. **Cholecystitis:** pain > 6 h, **fever**, **Murphy sign**, ↑ WCC/CRP, thick-walled gallbladder.' },
              { type: 'Question', front: 'Classic risk factors for cholesterol gallstones?', back: '**Female, fat, fertile, forty** — plus rapid weight loss, oestrogen/OCP, pregnancy, ileal resection, fibrates.' },
              { type: 'Question', front: 'Definitive treatment for ascending cholangitis?', back: 'IV antibiotics + **urgent biliary drainage by ERCP** (percutaneous drainage if ERCP fails).' },
              { type: 'Term', front: 'Gallstone ileus', back: 'A gallstone passes through a **cholecystoenteric fistula** and impacts in the terminal ileum → **small-bowel obstruction + pneumobilia**.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 74-year-old woman has fever with rigors, RUQ pain and jaundice. BP 84/50 mmHg and she is confused. Ultrasound shows a dilated CBD with stones.',
                ask: 'What is the definitive management after resuscitation and IV antibiotics?',
                options: ['Emergency open cholecystectomy', 'Urgent ERCP with biliary drainage', 'Oral ursodeoxycholic acid', 'Elective laparoscopic cholecystectomy in 6 weeks', 'Repeat ultrasound in 48 hours'],
                answer: 1,
                explanation: '**Reynolds pentad** (Charcot triad + shock + confusion) indicates severe **suppurative ascending cholangitis**. Alongside fluids and broad-spectrum IV antibiotics, the infected obstructed duct needs **urgent biliary decompression**, ideally by **ERCP** (sphincterotomy, stone extraction or stent). Percutaneous drainage is the alternative. Cholecystectomy follows later.'
              },
              {
                type: 'vignette',
                question: 'A 45-year-old woman has had 2 days of constant RUQ pain, fever of 38.4 °C and a positive Murphy sign. WCC 15 × 10⁹/L. Ultrasound shows gallstones, a thickened gallbladder wall and pericholecystic fluid. Bilirubin and ALP are normal. She is otherwise fit.',
                ask: 'What is the best management?',
                options: ['Antibiotics and discharge, with surgery in 3 months only if symptoms recur', 'IV antibiotics and early laparoscopic cholecystectomy during this admission', 'Urgent ERCP', 'Percutaneous cholecystostomy as first-line', 'Ursodeoxycholic acid'],
                answer: 1,
                explanation: '**Acute calculous cholecystitis** in a fit patient is best treated with antibiotics and **early laparoscopic cholecystectomy** (ideally within 72 h, and within a week of onset). This shortens hospital stay and prevents recurrence. **ERCP** is for CBD stones or cholangitis (her LFTs are normal). Cholecystostomy is for patients unfit for surgery.'
              },
              {
                type: 'vignette',
                question: 'A 38-year-old woman has recurrent episodes of epigastric/RUQ pain lasting 1–2 hours after fatty meals, which resolve completely. Between attacks she is well. Ultrasound shows multiple gallstones with a normal-calibre CBD. LFTs are normal.',
                ask: 'What is the most appropriate treatment?',
                options: ['No treatment', 'Elective laparoscopic cholecystectomy', 'ERCP and sphincterotomy', 'Lifelong low-fat diet only', 'Extracorporeal shock-wave lithotripsy'],
                answer: 1,
                explanation: '**Symptomatic gallstones (biliary colic)** with normal LFTs and a normal CBD are best treated with **elective laparoscopic cholecystectomy**, which prevents recurrent colic and complications (cholecystitis, pancreatitis, cholangitis). Asymptomatic stones would not need surgery. ERCP is only for duct stones.'
              },
              {
                type: 'vignette',
                question: 'A 52-year-old man with gallstones has mild jaundice. Bilirubin 68 µmol/L, ALP 410 U/L. Ultrasound shows a CBD of 10 mm but no stone is seen in the duct. He has no fever.',
                ask: 'What is the most appropriate next investigation?',
                options: ['Diagnostic laparotomy', 'MRCP (or endoscopic ultrasound)', 'HIDA scan', 'Plain abdominal X-ray', 'Liver biopsy'],
                answer: 1,
                explanation: 'A **dilated CBD** with **cholestatic LFTs** suggests **choledocholithiasis**, but ultrasound often misses distal CBD stones. **MRCP** (or **EUS**) is the non-invasive next step. **ERCP** is reserved for therapy once a stone is confirmed, because it carries risks (pancreatitis, bleeding, perforation).'
              },
              {
                type: 'vignette',
                question: 'An 81-year-old woman has 3 days of colicky abdominal pain, vomiting and distension. CT shows small-bowel obstruction, air in the biliary tree and a 3-cm calcified mass in the terminal ileum.',
                ask: 'What is the most likely diagnosis?',
                options: ['Adhesional obstruction', 'Gallstone ileus', 'Crohn stricture', 'Caecal carcinoma', 'Intussusception from lymphoma'],
                answer: 1,
                explanation: '**Rigler triad** — **small-bowel obstruction, pneumobilia and an ectopic gallstone** — is diagnostic of **gallstone ileus**. A large stone erodes from the gallbladder into the duodenum (cholecystoduodenal fistula) and impacts at the narrow **terminal ileum**. Treatment is enterolithotomy; the fistula is usually dealt with later, if at all.'
              }
            ]
          },
          {
            id: 'acute-pancreatitis',
            title: 'Acute Pancreatitis',
            subtitle: 'Causes, Atlanta criteria, severity scoring, fluids and complications',
            keywords: ['pancreatitis', 'lipase', 'amylase', 'gallstones', 'alcohol', 'hypertriglyceridaemia', 'atlanta', 'glasgow score', 'pseudocyst', 'necrosis', 'cullen sign', 'grey turner', 'ercp', 'idiopathic', 'i get smashed'],
            summary: {
              overview: 'Acute pancreatitis is acute inflammation of the pancreas caused by **premature activation of digestive enzymes**. Most cases are mild and self-limiting, but about 20% become **moderately severe or severe**, with organ failure or necrosis. **Gallstones and alcohol** cause most cases.',
              sections: [
                {
                  heading: 'Causes ("I GET SMASHED")',
                  points: [
                    '**I**diopathic, **G**allstones (most common), **E**thanol, **T**rauma.',
                    '**S**teroids, **M**umps/viruses, **A**utoimmune, **S**corpion sting, **H**ypercalcaemia / **h**ypertriglyceridaemia (> 11.3 mmol/L, > 1000 mg/dL), **E**RCP, **D**rugs (azathioprine, valproate, thiazides, DPP-4 inhibitors…).'
                  ]
                },
                {
                  heading: 'Diagnosis & severity',
                  points: [
                    '**Revised Atlanta:** 2 of 3 — typical **epigastric pain radiating to the back**; **lipase (or amylase) ≥ 3× ULN**; characteristic imaging.',
                    '**Ultrasound** in every patient to look for **gallstones**. **CT is not needed early** unless the diagnosis is unclear; do it after 72–96 h if complications are suspected.',
                    'Severity: **mild** (no organ failure), **moderately severe** (transient organ failure < 48 h or local complications), **severe** (**persistent organ failure > 48 h**).',
                    'Scores: Glasgow–Imrie (PANCREAS), Ranson, BISAP; **CRP > 150 mg/L at 48 h** predicts severity.'
                  ]
                },
                {
                  heading: 'Management',
                  points: [
                    '**Goal-directed, moderate IV fluids** (Ringer lactate preferred) — aggressive fluid loading causes overload.',
                    'Adequate **analgesia** (opioids are acceptable); **early oral feeding** as tolerated; enteral (NG/NJ) feeding if not tolerated — avoid routine TPN.',
                    '**No prophylactic antibiotics**; give antibiotics only for proven infection (e.g. infected necrosis, cholangitis).',
                    '**Gallstone pancreatitis:** **cholecystectomy during the same admission** if mild; **urgent ERCP** only with coexisting **cholangitis** or persistent biliary obstruction.'
                  ]
                },
                {
                  heading: 'Complications',
                  points: [
                    'Systemic: **ARDS**, AKI, shock, **hypocalcaemia** (fat saponification), hyperglycaemia, DIC.',
                    'Local: acute peripancreatic fluid collections, **pseudocyst** (encapsulated, **> 4 weeks**), **necrosis** (sterile or infected), splenic vein thrombosis, pseudoaneurysm.',
                    'Infected necrosis → antibiotics (e.g. carbapenem) and a delayed **step-up approach** (drainage → endoscopic necrosectomy).',
                    '**Cullen** (periumbilical) and **Grey Turner** (flank) bruising → retroperitoneal haemorrhage.'
                  ]
                }
              ],
              pearls: [
                'Amylase returns to normal within days; **lipase** stays raised longer and is more specific.',
                'Always check **calcium and triglycerides** when no gallstones or alcohol history is found.',
                'Most pseudocysts resolve; drain only if symptomatic, infected or growing.'
              ],
              redFlags: [
                '**Persistent organ failure** (hypotension, hypoxia, rising creatinine) → severe pancreatitis — HDU/ICU.',
                'Jaundice and fever with pancreatitis → **cholangitis** — urgent ERCP.',
                'Clinical deterioration after the first week with fever → **infected necrosis**.'
              ],
              sources: ['Revised Atlanta Classification of Acute Pancreatitis (2012)', 'ACG Guideline: Management of Acute Pancreatitis (2024)', 'IAP/APA Evidence-based Guidelines; WATERFALL trial (NEJM 2022)']
            },
            flashcards: [
              { type: 'Question', front: 'Revised Atlanta criteria for diagnosing acute pancreatitis?', back: '**2 of 3**: typical abdominal pain · **lipase/amylase ≥ 3× ULN** · characteristic imaging findings.' },
              { type: 'Question', front: 'What defines severe acute pancreatitis?', back: '**Persistent organ failure > 48 hours** (Revised Atlanta).' },
              { type: 'Question', front: 'Are prophylactic antibiotics given in acute pancreatitis?', back: '**No** — only for proven infection (infected necrosis, cholangitis, other infections).' },
              { type: 'Term', front: 'Pancreatic pseudocyst', back: 'A collection of pancreatic fluid **encapsulated by a non-epithelial wall**, forming **> 4 weeks** after pancreatitis; drain if symptomatic, infected or enlarging.' },
              { type: 'Question', front: 'When should cholecystectomy be done after mild gallstone pancreatitis?', back: '**During the same admission** — waiting risks recurrent attacks.' }
            ],
            mcqs: [
              {
                type: 'vignette',
                question: 'A 47-year-old woman has severe epigastric pain radiating to her back and vomiting. Lipase is 6 times the upper limit of normal. She drinks little alcohol.',
                ask: 'What is the most appropriate imaging test to perform first?',
                options: ['Contrast-enhanced CT of the abdomen immediately', 'Abdominal ultrasound', 'MRCP', 'ERCP', 'Plain abdominal X-ray only'],
                answer: 1,
                explanation: 'The diagnosis is already established (typical pain + lipase ≥ 3× ULN), so early CT is unnecessary. **Ultrasound** should be done in **every** patient to look for **gallstones**, the most common cause, because this determines further management (cholecystectomy). CT is reserved for diagnostic doubt or suspected complications after 72–96 h.'
              },
              {
                type: 'recall',
                question: 'In a patient with acute pancreatitis, which approach to fluid resuscitation is currently recommended?',
                options: ['Restrict fluids to avoid pulmonary oedema', 'Goal-directed moderate resuscitation, preferably with Ringer lactate', 'Aggressive 20 mL/kg bolus followed by 3 mL/kg/h for all patients', 'Albumin as the only fluid', 'Hypertonic saline'],
                answer: 1,
                explanation: '**Goal-directed, moderate fluid therapy** with **Ringer lactate** is recommended, titrated to heart rate, BP, urine output and BUN. The **WATERFALL** trial showed that **aggressive** resuscitation caused more fluid overload without improving outcomes. Under-resuscitation is also harmful, so monitor closely.'
              },
              {
                type: 'vignette',
                question: 'A 39-year-old woman recovers from mild gallstone pancreatitis within 3 days. She has no cholangitis, and her LFTs are now normal.',
                ask: 'When should cholecystectomy be performed?',
                options: ['Not at all if she is asymptomatic', 'During the same admission', 'After 6 months', 'Only after a second episode', 'After ERCP and sphincterotomy in all cases'],
                answer: 1,
                explanation: 'After **mild gallstone pancreatitis**, **cholecystectomy during the same admission** significantly reduces recurrent biliary events compared with delayed surgery (PONCHO trial). In severe or necrotising pancreatitis, surgery is delayed until the collections settle. Routine ERCP is not needed without cholangitis or persistent obstruction.'
              },
              {
                type: 'vignette',
                question: 'A 35-year-old man with poorly controlled type 2 diabetes develops acute pancreatitis. He does not drink alcohol and ultrasound shows no gallstones. He has eruptive xanthomas on his buttocks and the blood sample looks "milky".',
                ask: 'What is the most likely cause?',
                options: ['Hypercalcaemia', 'Hypertriglyceridaemia', 'Autoimmune pancreatitis', 'Pancreas divisum', 'Mumps'],
                answer: 1,
                explanation: '**Severe hypertriglyceridaemia** (usually > 11.3 mmol/L / 1000 mg/dL) causes pancreatitis. It is suggested by **lipaemic serum** and **eruptive xanthomas**, often with uncontrolled diabetes, alcohol or certain drugs. Treat with insulin infusion (± plasmapheresis), then long-term fibrates and lifestyle changes. Note that very high triglycerides can falsely lower measured amylase.'
              },
              {
                type: 'vignette',
                question: 'Six weeks after an episode of alcohol-induced pancreatitis, a 44-year-old man has early satiety and a vague epigastric fullness. CT shows a 7-cm round, homogeneous fluid collection with a well-defined wall next to the stomach, with no solid debris.',
                ask: 'What is this collection?',
                options: ['Acute peripancreatic fluid collection', 'Pancreatic pseudocyst', 'Walled-off necrosis', 'Pancreatic adenocarcinoma', 'Splenic artery pseudoaneurysm'],
                answer: 1,
                explanation: 'A homogeneous, **encapsulated fluid collection** without solid necrotic material, present **> 4 weeks** after interstitial pancreatitis, is a **pseudocyst**. Its wall is fibrous or granulation tissue, not epithelium. Symptomatic pseudocysts (as here, compressing the stomach) can be drained **endoscopically** (cystogastrostomy). Walled-off necrosis contains solid debris.'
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
            id: 'lfts-hepatitis-serology',
            title: 'Liver Function Tests & Hepatitis Serology',
            subtitle: 'Hepatocellular vs cholestatic patterns, synthetic function and hepatitis B markers',
            keywords: ['lft', 'liver function tests', 'alt', 'ast', 'alp', 'ggt', 'albumin', 'inr', 'hepatitis b', 'hbsag', 'anti-hbs', 'anti-hbc', 'hbeag', 'hepatitis c', 'hepatitis a', 'serology', 'ama', 'ast alt ratio'],
            summary: {
              overview: '"Liver function tests" are mostly markers of **liver injury** (ALT, AST, ALP, GGT). True **liver function** is reflected by **albumin, INR and bilirubin**. Recognising the **pattern** of abnormality and interpreting **viral serology** correctly drives the diagnostic work-up.',
              sections: [
                {
                  heading: 'Patterns of LFT abnormality',
                  points: [
                    '**Hepatocellular:** ALT/AST ↑ out of proportion to ALP — viral, alcohol, drugs, autoimmune, ischaemic, MASLD.',
                    '**Cholestatic:** **ALP + GGT** ↑ — biliary obstruction, PBC, PSC, drugs (co-amoxiclav, flucloxacillin), infiltration.',
                    '**AST:ALT > 2** → **alcohol-related** liver disease. **ALT > 1000 U/L** → viral hepatitis, **paracetamol**, **ischaemic hepatitis** ("shock liver"), autoimmune, or a passing CBD stone.',
                    '**Isolated ↑ ALP with normal GGT** → bone source (Paget disease, metastases, growth) or pregnancy (placental).'
                  ]
                },
                {
                  heading: 'Synthetic function',
                  points: [
                    '**INR/prothrombin time:** the best marker of **acute** synthetic failure (short half-life clotting factors) — key in paracetamol overdose.',
                    '**Albumin:** falls in **chronic** liver disease (half-life ~20 days); also low in nephrotic syndrome, malnutrition and sepsis.',
                    '**Bilirubin** and **low platelets** (portal hypertension) complete the picture.'
                  ]
                },
                {
                  heading: 'Viral hepatitis serology',
                  points: [
                    '**HBsAg:** current infection (acute or chronic; chronic if **> 6 months**). **Anti-HBs:** immunity (vaccination or recovery).',
                    '**Anti-HBc IgM:** **acute** infection (also positive in the "window period"). **Anti-HBc IgG:** past or chronic infection.',
                    '**HBeAg** and **HBV DNA:** active replication and high infectivity.',
                    '**Hepatitis C:** anti-HCV antibody screen → confirm with **HCV RNA**; direct-acting antivirals cure > 95%. **Hepatitis A:** IgM anti-HAV (faecal–oral, self-limiting). **Hepatitis E:** dangerous in pregnancy.'
                  ]
                },
                {
                  heading: 'Liver screen for chronic disease',
                  points: [
                    'Autoantibodies: **AMA** (primary biliary cholangitis), **ANA/ASMA** + IgG (autoimmune hepatitis), p-ANCA (PSC).',
                    'Ferritin + **transferrin saturation** (haemochromatosis), **caeruloplasmin** (Wilson disease), α1-antitrypsin level.',
                    'Ultrasound ± elastography (FibroScan) to assess fibrosis.'
                  ]
                }
              ],
              table: {
                title: 'Hepatitis B serology patterns',
                headers: ['Status', 'HBsAg', 'Anti-HBs', 'Anti-HBc'],
                rows: [
                  ['Vaccinated (immune)', '−', '+', '−'],
                  ['Past infection, recovered', '−', '+', '+ (IgG)'],
                  ['Acute infection', '+', '−', '+ (IgM)'],
                  ['Chronic infection', '+ (> 6 months)', '−', '+ (IgG)'],
                  ['Window period', '−', '−', '+ (IgM)']
                ]
              },
              pearls: [
                'Anti-HBs from **vaccination** appears **without anti-HBc** — anti-HBc only appears after real infection.',
                'Mildly raised ALT in an overweight patient with metabolic syndrome → **MASLD** is the commonest cause.',
                'A normal ALT does not exclude cirrhosis — use albumin, INR, platelets and imaging.'
              ],
              redFlags: [
                '**INR > 1.5 with encephalopathy** in a patient without prior liver disease → **acute liver failure** — refer to a liver unit.',
                'ALT in the thousands after an overdose → paracetamol toxicity — give **N-acetylcysteine** without delay.'
              ],
              sources: ['BSG Guidelines on the Management of Abnormal Liver Blood Tests (2018)', 'EASL Clinical Practice Guidelines on Hepatitis B (2017)', 'CDC — Interpretation of Hepatitis B Serologic Test Results']
            },
            flashcards: [
              { type: 'Question', front: 'Hepatocellular vs cholestatic LFT pattern?', back: '**Hepatocellular:** ALT/AST rise predominantly. **Cholestatic:** **ALP + GGT** rise predominantly.' },
              { type: 'Question', front: 'What does an AST:ALT ratio > 2 suggest?', back: '**Alcohol-related liver disease** (alcohol depletes pyridoxal phosphate, which ALT depends on more than AST).' },
              { type: 'Question', front: 'HBsAg −, anti-HBs +, anti-HBc − : interpretation?', back: '**Immune from vaccination** (never infected).' },
              { type: 'Question', front: 'Which marker indicates acute hepatitis B and the window period?', back: '**IgM anti-HBc** — present in acute infection and the only positive marker in the window period.' },
              { type: 'Question', front: 'Best blood marker of acute liver synthetic failure?', back: 'The **INR / prothrombin time** (clotting factors have short half-lives; albumin falls slowly).' }
            ],
            mcqs: [
              {
                type: 'recall',
                question: 'A healthcare worker\'s hepatitis B serology shows: HBsAg negative, anti-HBs positive, anti-HBc total negative.',
                ask: 'How should this be interpreted?',
                options: ['Acute hepatitis B', 'Chronic hepatitis B', 'Immunity from vaccination', 'Immunity from past natural infection', 'Window period'],
                answer: 2,
                explanation: 'Anti-HBs alone (with **no anti-HBc**) means immunity from **vaccination**, which contains only surface antigen. Natural infection always produces **anti-HBc**, so past infection would show anti-HBs **plus** anti-HBc IgG.'
              },
              {
                type: 'vignette',
                question: 'A 28-year-old man has 1 week of jaundice, dark urine and malaise after unprotected sex. ALT 2,100 U/L. Serology: HBsAg positive, IgM anti-HBc positive, anti-HBs negative.',
                ask: 'What is the diagnosis?',
                options: ['Chronic hepatitis B', 'Acute hepatitis B', 'Resolved hepatitis B', 'Vaccinated individual', 'Hepatitis D superinfection'],
                answer: 1,
                explanation: '**HBsAg** with **IgM anti-HBc** indicates **acute hepatitis B**. Most adults (> 95%) clear the infection, which is shown by loss of HBsAg and appearance of anti-HBs. Persistence of HBsAg **> 6 months** would define chronic infection. Notify public health and offer contact tracing and testing for other STIs.'
              },
              {
                type: 'vignette',
                question: 'A 50-year-old man has AST 240 U/L, ALT 100 U/L, GGT 480 U/L, MCV 104 fL and mild thrombocytopenia.',
                ask: 'What is the most likely cause of his liver injury?',
                options: ['Acute hepatitis A', 'Alcohol-related liver disease', 'Primary biliary cholangitis', 'Paracetamol overdose', 'Gilbert syndrome'],
                answer: 1,
                explanation: 'An **AST:ALT ratio > 2**, a markedly raised **GGT** and **macrocytosis** strongly suggest **alcohol-related liver disease**. Viral hepatitis gives ALT ≥ AST with much higher values. PBC is cholestatic (ALP ↑, AMA positive). Assess alcohol intake (AUDIT) and fibrosis.'
              },
              {
                type: 'vignette',
                question: 'A 72-year-old man has bone pain in his pelvis and an enlarging skull. ALP is 620 U/L, GGT, bilirubin and ALT are normal, and calcium is normal.',
                ask: 'What is the most likely source of the raised ALP?',
                options: ['Biliary obstruction', 'Paget disease of bone', 'Primary biliary cholangitis', 'Hepatic metastases', 'Drug-induced cholestasis'],
                answer: 1,
                explanation: 'A raised ALP with a **normal GGT** points to a **non-hepatic (bone) source**. With bone pain, an enlarging skull and normal calcium in an older man, **Paget disease of bone** (increased osteoblastic activity) is most likely. A hepatic cause would raise **both** ALP and GGT.'
              },
              {
                type: 'vignette',
                question: 'A 23-year-old woman is admitted 30 hours after a staggered paracetamol overdose. ALT is 3,500 U/L.',
                ask: 'Which blood test best reflects the severity of her liver failure and her prognosis?',
                options: ['ALT', 'ALP', 'INR (prothrombin time)', 'Serum albumin', 'GGT'],
                answer: 2,
                explanation: 'The **INR/prothrombin time** reflects **synthetic function** in real time, because clotting factors (especially factor VII) have short half-lives. It is central to the **King\'s College criteria** for transplant referral, together with pH, creatinine and encephalopathy. **ALT** shows injury, not function, and can fall as the liver fails. **Albumin** falls too slowly to be useful acutely.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
