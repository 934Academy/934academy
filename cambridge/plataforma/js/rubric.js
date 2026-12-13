// Rúbrica de writing de Cambridge: 4 criterios de 0 a 5 (total sobre 20)
export const RUBRIC = [
  { key: 'score_content',       label: 'Content',                   desc: 'Answers the prompt, covers all points, relevant and well developed.' },
  { key: 'score_communicative', label: 'Communicative Achievement', desc: 'Appropriate register, effect on the reader, suits the text type.' },
  { key: 'score_organisation',  label: 'Organisation',              desc: 'Clear structure, paragraphs, linking devices.' },
  { key: 'score_language',      label: 'Language',                  desc: 'Range and accuracy of vocabulary and grammar.' },
];

// En A2 Key, Cambridge no puntúa Communicative Achievement: tres criterios, sobre 15
export const rubricFor = (level) => level === 'A2' ? RUBRIC.filter(r => r.key !== 'score_communicative') : RUBRIC;
export const maxScore  = (level) => rubricFor(level).length * 5;

// Nota pasada a escala de 20, para que las medias sean comparables entre niveles
export function scoreOn20(w) {
  const total = totalScore(w);
  return total === null ? null : total * 20 / maxScore(w.level);
}

// Suma de la rúbrica o null si no está puntuado
export function totalScore(w) {
  const scores = RUBRIC.map(r => w[r.key]).filter(v => v !== null && v !== undefined);
  return scores.length ? scores.reduce((a, b) => a + b, 0) : null;
}
