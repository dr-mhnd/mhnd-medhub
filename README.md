# MedAtlas — Interactive Medical Learning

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
| `data.js` | **All medical content**. Edit this file to add systems, topics, flashcards and MCQs |
| `app.js` | Router, views, flashcards, quiz and progress logic |

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new **public** repository on GitHub, e.g. `medatlas`.
2. Upload the four files (`index.html`, `styles.css`, `data.js`, `app.js`), plus `README.md` and `.nojekyll`, to the repository root.
   - Web upload: **Add file → Upload files → Commit changes**.
   - Or with git:
     ```bash
     git init
     git add .
     git commit -m "Initial MedAtlas site"
     git branch -M main
     git remote add origin https://github.com/<your-username>/medatlas.git
     git push -u origin main
     ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose the branch **main** and the folder **/ (root)**, then click **Save**.
5. After about a minute the site is live at `https://<your-username>.github.io/medatlas/`.

## Adding content

Open `data.js`. The template at the top of the file shows every field. To make a placeholder topic "ready", add a `summary`, `flashcards` and/or `mcqs` to it:

```js
{ id: 'copd', title: 'Chronic Obstructive Pulmonary Disease (COPD)',
  subtitle: '...',
  summary: { overview: '...', sections: [...], pearls: [...], redFlags: [...] },
  flashcards: [{ type: 'Question', front: '...', back: '...' }],
  mcqs: [{ type: 'vignette', question: '...', ask: '...', options: ['A','B','C','D','E'], answer: 2, explanation: '...' }] }
```

`answer` is the **0-based index** of the correct option. You can use `**bold**` and `*italic*` in any text field.

> Educational use only. This content is not a substitute for clinical judgment or local guidelines.
