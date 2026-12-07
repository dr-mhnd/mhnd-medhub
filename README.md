# MhnD MedHub — Interactive Medical Learning

Created & curated by **Dr. Mohanad Hamad** · Instagram [@dr.mhn.d](https://www.instagram.com/dr.mhn.d/)

Live: https://dr-mhnd.github.io/mhnd-medhub/

A static, dependency-free medical education web app (HTML + CSS + vanilla JS) for medical students and healthcare professionals. It runs on **GitHub Pages**.

- **Home dashboard**: body-system grid with live search across systems, organs and diseases.
- **System view**: breadcrumb plus four category tabs (Anatomy & Histology, Innervation & Physiology, Pathology & Diseases, Clinical Examination & Diagnostics).
- **Learning workspace** for each topic:
  - **Quick Review**: structured notes, clinical pearls, red-flag boxes, tables and mnemonics.
  - **Flashcards**: 3D flip cards with Previous, Next, Shuffle and Mark as Mastered, plus a progress counter.
  - **MCQ Quiz**: USMLE-style questions with instant green/red feedback and explanations, a score summary, an answer review and Retake.
- Dark mode, fully responsive layout and keyboard shortcuts. Progress is saved in `localStorage`.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page shell, header and footer |
| `styles.css` | Design system (light and dark), layout, animations |
| `data.js` | Core: category list, content template and the `MedHub.addSystem()` registry |
| `data/*.js` | **Medical content**, one file per body system (9 systems, 56 topics) — reviews plus flashcards/MCQs 1–5 |
| `data/more/*.js` | Flashcards and MCQs 6–10 for every topic, appended with `window.MedHub.addMore(systemId, {...})` — **560 flashcards, 560 MCQs** in total (10 + 10 per topic) |
| `data/images.js` | 93 medical images (anatomy diagrams, radiology, histology, clinical photos) keyed by `system/topic`, hot-linked from Wikimedia Commons with author + licence credits |
| `app.js` | Router, views, flashcards, quiz and progress logic |

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy

The repo is published with GitHub Pages (branch `main`, root). Commit + push and the site updates in about a minute.

## Adding content

Open the system file in `data/` (e.g. `data/renal.js`) and add a topic to the right category (the template is at the top of `data.js`). To add a new system, create `data/<id>.js` calling `window.MedHub.addSystem({...})` and add a `<script>` tag for it in `index.html` before `app.js`. Extra cards/questions for existing topics can go in `data/more/<id>.js` via `window.MedHub.addMore('<id>', { '<topicId>': { flashcards: [...], mcqs: [...] } })`. Each system has its own accent colour, set in `ACCENTS` at the top of `app.js`.

```js
{ id: 'copd', title: 'Chronic Obstructive Pulmonary Disease (COPD)',
  subtitle: '...',
  summary: { overview: '...', sections: [...], pearls: [...], redFlags: [...] },
  flashcards: [{ type: 'Question', front: '...', back: '...' }],
  mcqs: [{ type: 'vignette', question: '...', ask: '...', options: ['A','B','C','D','E'], answer: 2, explanation: '...' }] }
```

`answer` is the **0-based index** of the correct option. You can use `**bold**` and `*italic*` in any text field.

> Educational use only. This content is not a substitute for clinical judgment or local guidelines.
