/* =========================================================================
   MhnD MedHub — data.js (core)
   Core data: shared categories + the system registry.
   Each body system lives in its own file in /data and registers itself with
   window.MedHub.addSystem(system). Load order in index.html = display order.

   HOW TO ADD CONTENT
   ------------------
   Each system has 4 categories (ids: anatomy, physiology, pathology, clinical).
   Each category holds an array of topics. A topic becomes "ready" (clickable,
   with the 3 learning modes) as soon as it has a `summary`, `flashcards`
   or `mcqs`. A topic with only `id` + `title` shows as "Coming soon".

   Topic template:
   {
     id: 'unique-kebab-id',               // unique inside its system
     title: 'Topic title',
     subtitle: 'One-line description',
     keywords: ['extra', 'search', 'terms'],
     summary: {
       overview: 'One paragraph overview.',
       sections: [ { heading: 'Heading', points: ['Bullet', 'Use **bold** for key terms'] } ],
       table: { title: 'Optional table', headers: ['Col 1', 'Col 2'], rows: [['a', 'b']] },
       mnemonic: { title: 'Optional mnemonic', text: '...' },
       pearls: ['Clinical pearl'],
       redFlags: ['Red flag'],
       sources: ['Guideline / textbook']
     },
     flashcards: [ { type: 'Question' | 'Clinical prompt' | 'Term', front: '...', back: '...' } ],
     mcqs: [ {
       type: 'vignette' | 'recall',
       question: 'Stem / vignette',
       ask: 'Optional final question line',
       options: ['A', 'B', 'C', 'D', 'E'],
       answer: 2,                          // index of the correct option (0-based)
       explanation: 'Why the answer is correct (and why others are wrong).'
     } ]
   }

   Text supports **bold** only. Everything else is escaped.
   ========================================================================= */

(function () {
  'use strict';

  /* ---------- Category definitions (shared by every system) ---------- */
  const categories = [
    { id: 'anatomy',    name: 'Anatomy & Histology',                 short: 'Anatomy',     icon: 'layers',      description: 'Gross structure, microscopic anatomy, blood supply and relations.' },
    { id: 'physiology', name: 'Innervation & Physiology',            short: 'Physiology',  icon: 'activity',    description: 'Nerve supply, autonomic control and the mechanics of normal function.' },
    { id: 'pathology',  name: 'Pathology & Diseases',                short: 'Pathology',   icon: 'microscope',  description: 'Mechanisms, presentation, diagnosis and management of key diseases.' },
    { id: 'clinical',   name: 'Clinical Examination & Diagnostics',  short: 'Clinical',    icon: 'stethoscope', description: 'Bedside examination, imaging and the investigations that guide decisions.' }
  ];

  window.MEDICAL_DATA = { categories: categories, systems: [], images: {} };
  window.MedHub = {
    addSystem: function (system) { window.MEDICAL_DATA.systems.push(system); },
    /* Images per topic, keyed 'systemId/topicId' → [{ src, w, h, caption, credit, license, licenseUrl, source }] (see data/images.js). */
    addImages: function (map) { Object.assign(window.MEDICAL_DATA.images, map); },
    /* Append extra flashcards / MCQs to topics of an already-registered system */
    addMore: function (sysId, map) {
      var sys = window.MEDICAL_DATA.systems.find(function (s) { return s.id === sysId; });
      if (!sys) return;
      sys.categories.forEach(function (c) {
        c.topics.forEach(function (t) {
          var extra = map[t.id];
          if (!extra) return;
          if (extra.flashcards) t.flashcards = (t.flashcards || []).concat(extra.flashcards);
          if (extra.mcqs) t.mcqs = (t.mcqs || []).concat(extra.mcqs);
        });
      });
    }
  };
})();
