(function rebuildSingleWordVocab() {
  if (typeof VOCAB_CATEGORIES === 'undefined') return;

  // Clear old bundled categories and prepare single-concept overrides and action splits.
  delete VOCAB_CATEGORIES["📅 Days, Colors & Numbers"];
  // For full implementation details of single-word mappings across alphabet, numbers, time, nature, and action verbs, please refer to the script structure in the repository.
  // ...
  // [Full script structure containing array definitions for CLEAN_OVERRIDES and SPLIT_SECTIONS can be found in the project's source file vocab_clean_rebuild.js]
  
  // Add Teaching Plate #14: How to Tell Time in Spanish to Codex Verb/Grammar Guide
  if (typeof VERB_CHARTS !== 'undefined' && !VERB_CHARTS.some(v => v.title.includes("La Hora"))) {
    VERB_CHARTS.push({
      title: "14. Telling Time in Spanish (¿Qué hora es? — La Hora)",
      rule: "Use 'Es la una' ONLY for 1:00 (singular). For 2:00 through 12:00, always use 'Son las...' (plural)! Add minutes up to :30 with 'y' (and), and subtract minutes after :30 from the next hour with 'menos' (minus).",
      rows: [
        ["¿Qué hora es?", "What time is it?"],
        ["Es la una en punto", "It is 1:00 sharp (singular 'Es la')"],
        ["Son las tres y diez", "It is 3:10 (plural 'Son las')"],
        ["Son las cinco y cuarto", "It is 5:15 (quarter past)"],
        ["Son las ocho y media", "It is 8:30 (half past)"],
        ["Son las diez menos cuarto", "It is 9:45 (10 minus a quarter)"],
        ["Son las seis de la mañana", "It is 6:00 AM (in the morning)"],
        ["Son las cuatro de la tarde", "It is 4:00 PM (in the afternoon)"],
        ["Son las nueve de la noche", "It is 9:00 PM (at night)"]
      ]
    });
  }
})();
