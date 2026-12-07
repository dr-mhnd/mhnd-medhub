/* MhnD MedHub — Hepatobiliary: extra flashcards & MCQs (cards 6–10, questions 6–10) */
(function () {
  'use strict';
  window.MedHub.addMore('hepatobiliary', {

    'liver-biliary-anatomy': {
      flashcards: [
        { type: 'Question', front: 'How is the liver divided into functional (Couinaud) segments?', back: 'Into **8 segments**, each with its own portal pedicle and hepatic venous drainage, so each can be resected independently. **Cantlie line** (gallbladder fossa → IVC) divides the right and left functional lobes. Segment I is the **caudate lobe**.' },
        { type: 'Question', front: 'Why is the caudate lobe spared in Budd–Chiari syndrome?', back: 'It drains **directly into the IVC** through its own small veins, not via the main hepatic veins. It enlarges (**caudate hypertrophy**) as the rest of the liver becomes congested.' },
        { type: 'Question', front: 'What is the blood supply of the liver?', back: 'Dual supply: **portal vein ~75%** of blood flow (nutrient-rich, low O₂) and **hepatic artery ~25%** (oxygen-rich, ~50% of O₂). This is why liver infarction is rare.' },
        { type: 'Question', front: 'Where does the common bile duct drain, and what controls the flow?', back: 'It joins the **pancreatic duct** at the **ampulla of Vater** in the **second part of the duodenum**. The **sphincter of Oddi** controls flow and relaxes in response to **CCK**.' },
        { type: 'Question', front: 'What is the function of Kupffer cells and stellate (Ito) cells?', back: '**Kupffer cells**: liver-resident **macrophages** in the sinusoids. **Stellate cells**: store **vitamin A**; when activated they become myofibroblasts and lay down collagen → **fibrosis/cirrhosis**.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 32-year-old woman taking the combined oral contraceptive pill develops abdominal pain, tender hepatomegaly and gross ascites. Doppler ultrasound shows no flow in the hepatic veins. CT shows an enlarged caudate lobe.',
          ask: 'What is the most likely diagnosis?',
          options: ['Portal vein thrombosis', 'Budd–Chiari syndrome', 'Right heart failure', 'Hepatocellular carcinoma', 'Acute viral hepatitis'],
          answer: 1,
          explanation: '**Budd–Chiari syndrome** is **hepatic venous outflow obstruction**, linked to thrombophilia, myeloproliferative disorders (JAK2) and the **OCP**. It causes the triad of **pain, hepatomegaly and ascites**. The **caudate lobe** enlarges because it drains directly into the IVC.'
        },
        {
          type: 'recall',
          question: 'Which cell is responsible for producing collagen in liver fibrosis?',
          options: ['Kupffer cell', 'Hepatic stellate (Ito) cell', 'Cholangiocyte', 'Sinusoidal endothelial cell', 'Hepatocyte'],
          answer: 1,
          explanation: 'In chronic injury, **stellate (Ito) cells** in the space of Disse lose their vitamin A stores, become **myofibroblasts** and deposit **collagen**, causing fibrosis. Kupffer cells release cytokines (TGF-β) that drive this.'
        },
        {
          type: 'vignette',
          question: 'A surgeon plans to remove a tumour confined to the liver to the right of a line drawn from the gallbladder fossa to the IVC.',
          ask: 'Which operation is this?',
          options: ['Left lateral sectionectomy', 'Right hemihepatectomy', 'Caudate lobectomy', 'Segment IV resection only', 'Left hemihepatectomy'],
          answer: 1,
          explanation: '**Cantlie line** (gallbladder fossa to IVC) divides the liver into functional **right and left lobes**. Removing everything to the right of it is a **right hemihepatectomy** (segments V–VIII). The anatomical falciform ligament is not the functional division.'
        },
        {
          type: 'recall',
          question: 'What proportion of the liver\'s blood flow comes from the portal vein?',
          options: ['About 25%', 'About 50%', 'About 75%', 'About 90%', 'About 10%'],
          answer: 2,
          explanation: 'The **portal vein** supplies ~**75%** of hepatic blood flow and the **hepatic artery** ~25%. Each supplies roughly half the oxygen. This dual supply makes hepatic infarction uncommon.'
        },
        {
          type: 'vignette',
          question: 'After an ERCP, a 60-year-old woman develops severe epigastric pain radiating to the back. Serum lipase is 6 times the upper limit of normal.',
          ask: 'Which structure, manipulated during the procedure, explains this complication?',
          options: ['Cystic duct', 'Ampulla of Vater and pancreatic duct', 'Common hepatic duct', 'Gastroduodenal artery', 'Pylorus'],
          answer: 1,
          explanation: '**Post-ERCP pancreatitis** (~3–5%) results from cannulation or contrast injection at the **ampulla of Vater**, irritating the **pancreatic duct**. Rectal **indometacin** and pancreatic stents reduce the risk.'
        }
      ]
    },

    'bilirubin-jaundice': {
      flashcards: [
        { type: 'Question', front: 'Outline the steps of bilirubin metabolism.', back: 'Haem → biliverdin → **unconjugated bilirubin** (bound to albumin) → liver **conjugation by UGT1A1** → excreted in bile → gut bacteria make **urobilinogen** → mostly excreted as **stercobilin** (stool colour); some reabsorbed and excreted as urobilin in urine.' },
        { type: 'Question', front: 'Crigler–Najjar syndrome type 1 vs type 2?', back: '**Type 1**: **absent** UGT1A1, severe unconjugated jaundice, **kernicterus**, needs phototherapy and liver transplant. **Type 2**: reduced enzyme, milder, responds to **phenobarbital**.' },
        { type: 'Question', front: 'Dubin–Johnson vs Rotor syndrome?', back: 'Both cause benign **conjugated** hyperbilirubinaemia. **Dubin–Johnson**: defective MRP2, **black liver**. **Rotor**: milder, liver is **normal colour**.' },
        { type: 'Question', front: 'Physiological neonatal jaundice: timing and cause?', back: 'Appears **after 24 h**, peaks around day 3–5 and resolves by **2 weeks** (3 weeks in preterm babies). Caused by **high red cell turnover** and **immature UGT1A1**.' },
        { type: 'Question', front: 'What does prolonged neonatal jaundice with pale stools and dark urine suggest?', back: '**Biliary atresia** — conjugated jaundice beyond 2 weeks. It needs urgent investigation; the **Kasai portoenterostomy** works best before **60 days** of age.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 5-week-old baby has jaundice since the second week of life. Her stools are pale and her urine is dark yellow, staining the nappy. Conjugated bilirubin is 70% of the total.',
          ask: 'What is the most likely diagnosis, and why is it urgent?',
          options: ['Breast milk jaundice — no urgency', 'Biliary atresia — Kasai surgery is best before 60 days', 'Gilbert syndrome — needs no treatment', 'Crigler–Najjar type 2 — needs phenobarbital', 'Physiological jaundice — will settle'],
          answer: 1,
          explanation: '**Conjugated** jaundice after 2 weeks with **pale stools and dark urine** = **biliary atresia** until proven otherwise. A **Kasai portoenterostomy** done **before 60 days** gives the best chance of bile drainage; many children still need a liver transplant later.'
        },
        {
          type: 'recall',
          question: 'Which enzyme conjugates bilirubin in the liver?',
          options: ['Haem oxygenase', 'Biliverdin reductase', 'UDP-glucuronosyltransferase (UGT1A1)', 'Glutathione S-transferase', 'Cytochrome P450 2E1'],
          answer: 2,
          explanation: '**UGT1A1** conjugates bilirubin with glucuronic acid, making it water-soluble. It is reduced in **Gilbert syndrome**, reduced in **Crigler–Najjar type 2** and absent in **type 1**. Haem oxygenase and biliverdin reductase act earlier in the pathway.'
        },
        {
          type: 'vignette',
          question: 'A 3-day-old baby boy has severe unconjugated jaundice that does not respond to phototherapy. He develops lethargy and a high-pitched cry. Genetic testing shows complete absence of UGT1A1 activity.',
          ask: 'What is the most likely diagnosis?',
          options: ['Gilbert syndrome', 'Crigler–Najjar syndrome type 1', 'Dubin–Johnson syndrome', 'Rotor syndrome', 'Biliary atresia'],
          answer: 1,
          explanation: '**Crigler–Najjar type 1** = **absent UGT1A1** → very high unconjugated bilirubin and **kernicterus** (bilirubin encephalopathy). It does not respond to phenobarbital. Treatment: intensive phototherapy, exchange transfusion and ultimately **liver transplantation**.'
        },
        {
          type: 'recall',
          question: 'A healthy 25-year-old has mild conjugated hyperbilirubinaemia. Liver biopsy shows a darkly pigmented liver. What is the diagnosis?',
          options: ['Rotor syndrome', 'Dubin–Johnson syndrome', 'Gilbert syndrome', 'Primary biliary cholangitis', 'Haemochromatosis'],
          answer: 1,
          explanation: '**Dubin–Johnson syndrome** is a benign defect in **MRP2** (canalicular excretion) giving **conjugated** hyperbilirubinaemia and a **black liver** from pigment deposition. Rotor syndrome is similar but the liver looks normal.'
        },
        {
          type: 'vignette',
          question: 'A 2-week-old breastfed baby is well, feeding and gaining weight, but still mildly jaundiced. Stools are yellow and urine is pale. Bilirubin is 180 µmol/L, almost all unconjugated.',
          ask: 'What is the most likely diagnosis?',
          options: ['Biliary atresia', 'Breast milk jaundice', 'Congenital hypothyroidism', 'Neonatal hepatitis', 'Choledochal cyst'],
          answer: 1,
          explanation: '**Breast milk jaundice** causes **prolonged unconjugated** jaundice in a thriving breastfed baby with normal stools. Breastfeeding should continue. Still check a **split bilirubin**, thyroid function and screening tests to exclude other causes of prolonged jaundice.'
        }
      ]
    },

    'cirrhosis': {
      flashcards: [
        { type: 'Question', front: 'What are the components of the Child–Pugh score?', back: '**Bilirubin**, **albumin**, **INR (PT)**, **ascites** and **encephalopathy**. Classes A (5–6), B (7–9) and C (10–15) predict survival and surgical risk.' },
        { type: 'Question', front: 'What is the MELD score used for?', back: 'Prioritising patients for **liver transplantation**. It uses **bilirubin, INR, creatinine** (and sodium in MELD-Na) to predict 3-month mortality.' },
        { type: 'Question', front: 'Hepatorenal syndrome: definition and treatment?', back: 'Functional **AKI** in advanced cirrhosis from intense renal vasoconstriction, with no other cause and no response to albumin. Treat with **terlipressin + IV albumin**. Definitive treatment is **liver transplant**.' },
        { type: 'Question', front: 'Primary prevention of variceal bleeding?', back: 'For medium/large varices: a **non-selective β-blocker** (**carvedilol** or propranolol) or **endoscopic band ligation**.' },
        { type: 'Question', front: 'Management of ascites in cirrhosis?', back: '**Salt restriction** and **spironolactone** (± furosemide). Tense or refractory ascites: **large-volume paracentesis** with **IV albumin** (8 g per litre removed when > 5 L). Consider TIPS or transplant.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 55-year-old man with alcohol-related cirrhosis has worsening ascites. Over 1 week his creatinine rose from 90 to 260 µmol/L. Urine sodium is < 10 mmol/L, with no proteinuria or haematuria. Creatinine did not improve after stopping diuretics and giving 2 days of IV albumin.',
          ask: 'What is the most appropriate treatment?',
          options: ['IV furosemide', 'Terlipressin with IV albumin', 'Increase spironolactone', 'NSAIDs for pain relief', 'Start an ACE inhibitor'],
          answer: 1,
          explanation: 'This is **hepatorenal syndrome–AKI**: progressive renal failure in cirrhosis, very low urine sodium, normal urine sediment and **no response to volume expansion**. Treat with **terlipressin + albumin** (or noradrenaline in ICU). **Liver transplant** is the definitive treatment.'
        },
        {
          type: 'recall',
          question: 'Which of the following is NOT part of the Child–Pugh score?',
          options: ['Bilirubin', 'Albumin', 'Creatinine', 'INR', 'Ascites'],
          answer: 2,
          explanation: 'Child–Pugh uses **bilirubin, albumin, INR, ascites and encephalopathy**. **Creatinine** is part of the **MELD** score, not Child–Pugh.'
        },
        {
          type: 'vignette',
          question: 'A 60-year-old man with cirrhosis has endoscopy that shows large oesophageal varices without red signs. He has never bled.',
          ask: 'What is the most appropriate preventive treatment?',
          options: ['No treatment', 'Carvedilol', 'Isosorbide mononitrate alone', 'Prophylactic TIPS', 'Long-term terlipressin'],
          answer: 1,
          explanation: 'Primary prevention for medium or large varices: a **non-selective β-blocker** (**carvedilol** preferred, or propranolol) or **band ligation** if β-blockers are not tolerated. Nitrates alone are not recommended, and TIPS is not used for primary prevention.'
        },
        {
          type: 'recall',
          question: 'During large-volume paracentesis (8 L removed), what should be given to prevent circulatory dysfunction?',
          options: ['0.9% saline 1 L', 'IV albumin (about 8 g per litre removed)', 'IV furosemide', 'Packed red cells', 'Nothing is needed'],
          answer: 1,
          explanation: 'Removing **> 5 L** of ascites risks **post-paracentesis circulatory dysfunction** (hypotension, renal failure). Give **20% human albumin ~8 g per litre** drained (about 100 mL of 20% albumin per 2.5 L).'
        },
        {
          type: 'vignette',
          question: 'A 42-year-old man has fatigue, arthralgia of the second and third MCP joints, diabetes and bronze skin pigmentation. Transferrin saturation is 78% and ferritin is 2,100 µg/L.',
          ask: 'What is the most likely diagnosis and its first-line treatment?',
          options: ['Wilson disease — penicillamine', 'Hereditary haemochromatosis — venesection', 'Alcohol-related liver disease — abstinence', 'Porphyria cutanea tarda — chloroquine', 'Autoimmune hepatitis — steroids'],
          answer: 1,
          explanation: '**Hereditary haemochromatosis** (HFE C282Y): iron overload causing liver disease, **diabetes ("bronze diabetes")**, skin pigmentation, arthropathy of the **2nd/3rd MCPs**, cardiomyopathy and hypogonadism. Treat with regular **venesection**. Screen for HCC if cirrhotic.'
        }
      ]
    },

    'gallstone-disease': {
      flashcards: [
        { type: 'Question', front: 'Pigment gallstones: black vs brown?', back: '**Black**: chronic **haemolysis** (sickle cell, spherocytosis), cirrhosis; form in the gallbladder. **Brown**: **biliary infection** and stasis (parasites, strictures); form in the bile ducts.' },
        { type: 'Question', front: 'Mirizzi syndrome?', back: 'A gallstone impacted in the **cystic duct or Hartmann pouch** compresses the **common hepatic duct**, causing obstructive jaundice. It makes cholecystectomy technically difficult.' },
        { type: 'Question', front: 'Acalculous cholecystitis: who gets it?', back: '**Critically ill** patients — ICU, major surgery, burns, sepsis, TPN, prolonged fasting. It has a high mortality. Treat with antibiotics and **percutaneous cholecystostomy** if unfit for surgery.' },
        { type: 'Question', front: 'Why do you check LFTs and ultrasound the bile duct before cholecystectomy?', back: 'To detect **choledocholithiasis** (CBD stones). A **dilated CBD** or deranged LFTs → **MRCP or EUS**, then **ERCP** to clear the duct before or during cholecystectomy.' },
        { type: 'Question', front: 'Porcelain gallbladder?', back: 'Calcification of the gallbladder wall from chronic cholecystitis. Historically linked to **gallbladder carcinoma**, so cholecystectomy is often recommended.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 70-year-old man has been in ICU for 2 weeks with septic shock and is on TPN. He develops fever and right upper quadrant tenderness. Ultrasound shows a distended, thick-walled gallbladder with pericholecystic fluid and no stones.',
          ask: 'What is the most appropriate management?',
          options: ['Urgent ERCP', 'Antibiotics and percutaneous cholecystostomy', 'Oral ursodeoxycholic acid', 'Observation only', 'Elective cholecystectomy in 6 weeks'],
          answer: 1,
          explanation: '**Acalculous cholecystitis** in a critically ill patient carries a high risk of **gangrene and perforation**. Give **broad-spectrum antibiotics** and drain the gallbladder with **percutaneous cholecystostomy** if he is too unwell for surgery.'
        },
        {
          type: 'recall',
          question: 'Which type of gallstone is associated with chronic haemolysis such as sickle cell disease?',
          options: ['Cholesterol stones', 'Black pigment stones', 'Brown pigment stones', 'Mixed stones', 'Calcium oxalate stones'],
          answer: 1,
          explanation: '**Black pigment stones** consist of **calcium bilirubinate** and form with chronic **haemolysis** (sickle cell, spherocytosis, thalassaemia) and cirrhosis. **Brown** stones form in infected ducts.'
        },
        {
          type: 'vignette',
          question: 'A 45-year-old woman with biliary colic has jaundice and an ALP of 480 U/L. Ultrasound shows gallstones, a dilated common hepatic duct, and a normal-calibre distal common bile duct. MRCP shows a large stone in the neck of the gallbladder compressing the common hepatic duct.',
          ask: 'What is the most likely diagnosis?',
          options: ['Choledocholithiasis', 'Mirizzi syndrome', 'Primary sclerosing cholangitis', 'Cholangiocarcinoma', 'Gallstone ileus'],
          answer: 1,
          explanation: '**Mirizzi syndrome**: an impacted stone in **Hartmann pouch or the cystic duct** compresses the **common hepatic duct**, causing obstructive jaundice. It raises the risk of **bile duct injury** during cholecystectomy.'
        },
        {
          type: 'recall',
          question: 'What is the definitive treatment for symptomatic gallstones in a fit patient?',
          options: ['Ursodeoxycholic acid', 'Laparoscopic cholecystectomy', 'Extracorporeal shock-wave lithotripsy', 'ERCP and sphincterotomy alone', 'Low-fat diet only'],
          answer: 1,
          explanation: '**Laparoscopic cholecystectomy** is the definitive treatment for **symptomatic** gallstones. Asymptomatic gallstones usually need no treatment. Ursodeoxycholic acid is rarely effective; ERCP alone treats duct stones in those unfit for surgery.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old woman had a laparoscopic cholecystectomy 5 days ago. She now has abdominal pain, fever and mild jaundice. Ultrasound shows a fluid collection in the gallbladder bed.',
          ask: 'What is the most likely complication?',
          options: ['Retained gallstone in the CBD with cholangitis', 'Bile leak from the cystic duct stump', 'Post-operative pancreatitis', 'Wound infection', 'Small-bowel obstruction'],
          answer: 1,
          explanation: 'A collection in the **gallbladder bed** after cholecystectomy suggests a **bile leak** (biloma), most often from the **cystic duct stump** or ducts of Luschka. Manage with **percutaneous drainage** and **ERCP with stenting** to lower biliary pressure.'
        }
      ]
    },

    'acute-pancreatitis': {
      flashcards: [
        { type: 'Question', front: 'What are the causes of acute pancreatitis? (I GET SMASHED)', back: '**I**diopathic, **G**allstones, **E**thanol, **T**rauma, **S**teroids, **M**umps, **A**utoimmune, **S**corpion venom, **H**ypertriglyceridaemia/Hypercalcaemia, **E**RCP, **D**rugs (azathioprine, valproate, thiazides). Gallstones and alcohol cause ~70–80%.' },
        { type: 'Question', front: 'Glasgow (Imrie) score for severity?', back: '**PANCREAS**: **P**aO₂ < 8 kPa, **A**ge > 55, **N**eutrophils (WCC > 15), **C**alcium < 2 mmol/L, **R**enal (urea > 16), **E**nzymes (LDH > 600, AST > 200), **A**lbumin < 32, **S**ugar > 10. **≥ 3 within 48 h = severe**.' },
        { type: 'Question', front: 'When is contrast CT indicated in acute pancreatitis?', back: 'Not routinely at presentation. Use CT if the **diagnosis is uncertain**, or after **72 h** if the patient is **not improving**, to look for necrosis or collections.' },
        { type: 'Question', front: 'Infected pancreatic necrosis: features and management?', back: 'Suspect when sepsis develops after **7–10 days**; CT may show **gas** in the necrosis. Treat with antibiotics (e.g. meropenem) and a **step-up approach**: drainage, then minimally invasive necrosectomy if needed.' },
        { type: 'Question', front: 'Chronic pancreatitis: classic triad and imaging?', back: '**Chronic epigastric pain**, **steatorrhoea** (exocrine failure) and **diabetes** (endocrine failure). Most often from **alcohol**. CT shows **pancreatic calcification**; faecal elastase is low.' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 35-year-old woman with severe acute pancreatitis is on ICU. On day 10 she develops a new fever, rising inflammatory markers and hypotension. CT shows a necrotic area in the pancreas containing gas bubbles.',
          ask: 'What is the most likely diagnosis?',
          options: ['Pancreatic pseudocyst', 'Infected pancreatic necrosis', 'Splenic vein thrombosis', 'Perforated duodenal ulcer', 'Acute cholangitis'],
          answer: 1,
          explanation: '**Gas within pancreatic necrosis** with sepsis in the second week = **infected necrosis**. Give carbapenem antibiotics and use a **step-up approach** (percutaneous/endoscopic drainage, then minimally invasive necrosectomy). Early open surgery has higher mortality.'
        },
        {
          type: 'recall',
          question: 'Which electrolyte abnormality is part of the Glasgow (Imrie) severity score and often occurs in severe pancreatitis?',
          options: ['Hypernatraemia', 'Hypocalcaemia', 'Hyperkalaemia', 'Hypermagnesaemia', 'Hyperphosphataemia'],
          answer: 1,
          explanation: '**Hypocalcaemia (< 2 mmol/L)** occurs through **fat saponification** (calcium binds to fatty acids released by lipase). It is a marker of severity in the Glasgow score.'
        },
        {
          type: 'vignette',
          question: 'A 58-year-old man with a long history of heavy drinking has recurrent epigastric pain radiating to the back, pale greasy stools and recent-onset diabetes. Abdominal X-ray shows speckled calcification in the upper abdomen.',
          ask: 'What is the most likely diagnosis?',
          options: ['Acute pancreatitis', 'Chronic pancreatitis', 'Pancreatic adenocarcinoma', 'Coeliac disease', 'Peptic ulcer disease'],
          answer: 1,
          explanation: '**Chronic pancreatitis**: pain, **steatorrhoea** (exocrine loss), **diabetes** (endocrine loss) and **pancreatic calcification**. Management: stop alcohol and smoking, analgesia, **enzyme replacement** and insulin.'
        },
        {
          type: 'recall',
          question: 'Which drug is a recognised cause of acute pancreatitis?',
          options: ['Paracetamol', 'Azathioprine', 'Amoxicillin', 'Metformin', 'Atorvastatin'],
          answer: 1,
          explanation: 'Drugs causing pancreatitis include **azathioprine**, **valproate**, **thiazides**, furosemide, **steroids**, oestrogens, GLP-1 agonists, didanosine and tetracyclines.'
        },
        {
          type: 'vignette',
          question: 'A 44-year-old woman has acute pancreatitis. Her lipase is 4 times the upper limit of normal and ultrasound shows gallstones. She is improving on supportive care, but her serum calcium is 3.2 mmol/L.',
          ask: 'Which additional cause should be investigated?',
          options: ['Hypothyroidism', 'Primary hyperparathyroidism', 'Addison disease', 'Hypoparathyroidism', 'Vitamin D deficiency'],
          answer: 1,
          explanation: '**Hypercalcaemia** is a cause of pancreatitis (calcium activates trypsinogen). Pancreatitis normally **lowers** calcium, so a high calcium is a clue to **primary hyperparathyroidism** — check **PTH**.'
        }
      ]
    },

    'lfts-hepatitis-serology': {
      flashcards: [
        { type: 'Question', front: 'What do HBeAg and anti-HBe indicate?', back: '**HBeAg**: **active viral replication** and high infectivity. **Anti-HBe**: seroconversion with lower replication (though pre-core mutants can still replicate). HBV DNA gives the precise viral load.' },
        { type: 'Question', front: 'Which test confirms active hepatitis C infection?', back: '**Anti-HCV antibody** screens for exposure; **HCV RNA (PCR)** confirms **current infection**. Treatment with direct-acting antivirals (e.g. sofosbuvir–velpatasvir) cures > 95%.' },
        { type: 'Question', front: 'Hepatitis D: what is special about it?', back: 'It is a defective virus that needs **HBsAg** to replicate. It occurs as **co-infection** or **superinfection** with hepatitis B. Superinfection causes more severe disease and faster progression to cirrhosis.' },
        { type: 'Question', front: 'Hepatitis E: who gets severe disease?', back: '**Pregnant women** (high mortality, especially in the third trimester) and **immunocompromised** patients (chronic infection). Spread by the faecal–oral route and undercooked pork.' },
        { type: 'Question', front: 'How do you tell whether a raised ALP comes from liver or bone?', back: 'Check **GGT**: raised GGT with ALP → **hepatobiliary** source. Normal GGT with raised ALP → **bone** (Paget, metastases, osteomalacia, growth, pregnancy-related placental ALP).' }
      ],
      mcqs: [
        {
          type: 'vignette',
          question: 'A 35-year-old man who injected drugs 10 years ago has a positive anti-HCV antibody test. He feels well and his ALT is mildly raised.',
          ask: 'What is the next test to confirm current infection?',
          options: ['Repeat anti-HCV antibody', 'HCV RNA by PCR', 'Liver biopsy', 'Anti-HCV IgM', 'HBsAg'],
          answer: 1,
          explanation: 'A positive antibody only shows **past exposure**; ~25% clear the virus spontaneously. **HCV RNA (PCR)** confirms **chronic infection**. If positive, assess fibrosis and treat with **direct-acting antivirals**.'
        },
        {
          type: 'recall',
          question: 'Which marker indicates high infectivity in chronic hepatitis B?',
          options: ['Anti-HBs', 'Anti-HBc IgG', 'HBeAg', 'Anti-HBe', 'Anti-HAV IgG'],
          answer: 2,
          explanation: '**HBeAg** indicates **active replication and high infectivity**. Anti-HBs indicates immunity; anti-HBc IgG indicates past or chronic infection; anti-HBe indicates lower replication.'
        },
        {
          type: 'vignette',
          question: 'A 28-year-old pregnant woman at 32 weeks returns from travel to South Asia. She develops jaundice, vomiting and confusion. ALT is 2,800 U/L and INR is 2.4.',
          ask: 'Which hepatitis virus is most likely responsible for this severe course?',
          options: ['Hepatitis A', 'Hepatitis B', 'Hepatitis C', 'Hepatitis E', 'Hepatitis D'],
          answer: 3,
          explanation: '**Hepatitis E** (faecal–oral, endemic in South Asia) is usually self-limiting, but in **pregnancy**, especially the **third trimester**, it can cause **fulminant liver failure** with high mortality.'
        },
        {
          type: 'recall',
          question: 'Which virus requires co-infection with hepatitis B to replicate?',
          options: ['Hepatitis A', 'Hepatitis C', 'Hepatitis D', 'Hepatitis E', 'Hepatitis G'],
          answer: 2,
          explanation: '**Hepatitis D (delta)** is defective and needs the **HBsAg coat** of hepatitis B. Vaccination against hepatitis B therefore also protects against hepatitis D.'
        },
        {
          type: 'vignette',
          question: 'A 50-year-old woman has itching and fatigue. ALP is 420 U/L and GGT 380 U/L, with normal ALT and bilirubin. Ultrasound shows no biliary dilatation. Anti-mitochondrial antibody (M2) is positive.',
          ask: 'What is the most likely diagnosis and first-line treatment?',
          options: ['Primary sclerosing cholangitis — no proven drug', 'Primary biliary cholangitis — ursodeoxycholic acid', 'Autoimmune hepatitis — prednisolone', 'Choledocholithiasis — ERCP', 'Drug-induced cholestasis — stop the drug'],
          answer: 1,
          explanation: 'A **cholestatic** pattern in a middle-aged woman with **pruritus** and **AMA-M2** = **primary biliary cholangitis**. First-line treatment is **ursodeoxycholic acid**; obeticholic acid or fibrates are second-line. Treat itch with cholestyramine.'
        }
      ]
    }

  });
})();
