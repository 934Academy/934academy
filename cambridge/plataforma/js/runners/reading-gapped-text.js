// ════════════════════════════════════════════════════════════
// B2 READING PART 6 — Gapped text
// Formato Cambridge: 6 huecos (31–36) y 7 frases (A–G), sobra una.
// Datos: reading_text con marcadores [31]…[36], sentences (o paragraphs)
// con { letter, text }, answers { "31": "C", … } y explanations { "31": "…" }.
// ════════════════════════════════════════════════════════════
import { saveResult } from '../auth.js';
import { escapeHtml } from '../ui.js';

let exercise = null;
let answers  = {};   // { "31": "C", … } letra elegida para cada hueco
let _skill   = '';
let _part    = '';

const optionsOf = (ex) => ex.sentences || ex.paragraphs;
const gapsOf    = (ex) => Object.keys(ex.answers);
const emptyAnswers = (ex) => Object.fromEntries(gapsOf(ex).map(g => [g, '']));

export function initReadingGappedText(exercises, skill, part) {
  exercise = null;
  answers  = {};
  _skill   = skill;
  _part    = part;
  renderSelector(exercises);
}

function renderSelector(exercises) {
  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Part 6 — Gapped Text</h1>
      <p class="page-subtitle">${exercises.length} exercises available</p>
    </div>
    <div class="skill-grid">
      ${exercises.map((ex, i) => `
        <div class="skill-card" data-i="${i}">
          <div class="skill-icon">📄</div>
          <div class="skill-name">${ex.title}</div>
          <div class="skill-desc">${ex.text_preview.substring(0, 80)}...</div>
          <div class="skill-arrow">Start →</div>
        </div>
      `).join('')}
    </div>
  `;
  c.querySelectorAll('.skill-card[data-i]').forEach(card => {
    card.addEventListener('click', () => {
      exercise = exercises[parseInt(card.dataset.i)];
      answers  = emptyAnswers(exercise);
      renderExercise(exercises);
    });
  });
}

function renderExercise(exercises) {
  const c       = document.getElementById('ejercicio-content');
  const options = optionsOf(exercise);
  const letters = options.map(p => p.letter).sort();
  const gaps    = gapsOf(exercise);
  const extra   = options.length - gaps.length;

  let text = exercise.reading_text;
  gaps.forEach(gap => {
    const opts = `<option value="">--</option>` + letters.map(l =>
      `<option value="${l}" ${answers[gap] === l ? 'selected' : ''}>${l}</option>`).join('');
    text = text.replace(`[${gap}]`, `
      <span style="white-space:nowrap"><strong>${gap}</strong>
      <select class="gap-dropdown" data-gap="${gap}" aria-label="Gap ${gap}" style="
        padding: 4px 8px; border-radius: 4px; border: 2px solid var(--color-primary);
        font-weight: bold; background-color: var(--color-surface); color: var(--color-text);
        cursor: pointer; margin: 0 4px;">${opts}</select></span>`);
  });

  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Part 6 — ${exercise.title}</h1>
      <p class="page-subtitle">Sentences have been removed from the article. Choose from the sentences
        ${letters[0]}–${letters[letters.length - 1]} the one which fits each gap (${gaps[0]}–${gaps[gaps.length - 1]}).
        <strong>There ${extra === 1 ? 'is one extra sentence' : `are ${extra} extra sentences`} which you do not need to use.</strong></p>
    </div>

    <div class="card" style="line-height:1.8; margin-bottom:1.5rem; font-size:1.05rem;">
      ${text}
    </div>

    <div class="card" style="margin-bottom:1.5rem">
      <div class="card-title" style="border-bottom: 2px solid var(--color-border); padding-bottom: 0.5rem; margin-bottom: 1rem;">
        📂 Sentences ${letters[0]}–${letters[letters.length - 1]}
      </div>
      <div style="display:flex; flex-direction:column; gap:1rem">
        ${options.map(p => `
          <div style="display: flex; gap: 1rem; align-items: flex-start; padding: 0.5rem; border-bottom: 1px dashed var(--color-border);">
            <span style="background: var(--color-primary); color: white; font-weight: bold; padding: 2px 8px;
              border-radius: 4px; min-width: 25px; text-align: center;">${p.letter}</span>
            <div style="color: var(--color-text); line-height: 1.5;">${p.text}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="display:flex; gap:1rem; flex-wrap:wrap">
      <button class="btn" id="btn-sel">← Selector</button>
      <button class="btn" id="btn-clear">Clear Answers</button>
      <button class="btn btn-primary" id="btn-check">Check Results</button>
    </div>
  `;

  c.querySelectorAll('.gap-dropdown').forEach(select => {
    select.addEventListener('change', (e) => { answers[e.target.dataset.gap] = e.target.value; });
  });
  document.getElementById('btn-clear').addEventListener('click', () => { answers = emptyAnswers(exercise); renderExercise(exercises); });
  document.getElementById('btn-sel').addEventListener('click', () => renderSelector(exercises));
  document.getElementById('btn-check').addEventListener('click', () => finishQuiz(exercises));
}

async function finishQuiz(exercises) {
  const gaps    = gapsOf(exercise);
  const options = optionsOf(exercise);
  const correct = gaps.filter(g => answers[g] === exercise.answers[g]).length;
  const total   = gaps.length;
  const pct     = Math.round((correct / total) * 100);
  const color   = pct >= 75 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444';

  try {
    await saveResult({
      exam:       _skill,
      part:       parseInt(_part.replace('part', '')),
      exerciseId: exercise.title,
      score:      pct,
    });
  } catch (e) { console.warn('Error guardando resultado:', e); }

  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Results — ${exercise.title}</h1>
    </div>
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label">Correct Gaps</div>
        <div class="stat-value">${correct} / ${total}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Final Score</div>
        <div class="stat-value" style="color:${color}">${pct}%</div>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:1.25rem; margin-top:1.5rem" id="review-list"></div>
    <div style="display:flex; gap:1rem; margin-top:1.5rem; flex-wrap:wrap">
      <button class="btn" id="btn-repeat">Repeat Exercise</button>
      <button class="btn" id="btn-sel">Choose Another</button>
      <button class="btn" id="btn-destreza">← Back to Reading</button>
    </div>
  `;

  const list = document.getElementById('review-list');
  gaps.forEach(gap => {
    const correctLetter = exercise.answers[gap];
    const userLetter    = answers[gap];
    const correctOpt    = options.find(p => p.letter === correctLetter);
    const userOpt       = options.find(p => p.letter === userLetter);
    const isCorrect     = userLetter === correctLetter;

    const div = document.createElement('div');
    div.className = 'card';
    div.style.borderLeft = `4px solid ${isCorrect ? '#22c55e' : '#ef4444'}`;
    div.innerHTML = `
      <div class="card-title" style="color:${isCorrect ? '#22c55e' : '#ef4444'}; font-weight: bold; margin-bottom: 0.5rem;">
        Gap ${gap} — ${isCorrect ? '✅ Correct' : '❌ Incorrect'}
      </div>
      <p style="margin: 0.25rem 0;"><strong>Your answer:</strong> ${userOpt
        ? `<span style="background: var(--color-border); padding: 2px 6px; border-radius:4px;">${userLetter}</span> ${userOpt.text}`
        : '<em style="color: grey;">No answer selected</em>'}</p>
      <p style="margin: 0.25rem 0;"><strong>Correct answer:</strong> <span style="color:#22c55e; font-weight:600;">
        <span style="background: #22c55e; color: white; padding: 2px 6px; border-radius:4px;">${correctLetter}</span> ${correctOpt.text}</span></p>
      <div style="border-top:1px solid var(--color-border); padding-top:0.75rem; margin-top:0.75rem; font-size: 0.95rem;">
        <strong>Why:</strong> ${escapeHtml(exercise.explanations?.[gap] || '')}
      </div>
    `;
    list.appendChild(div);
  });

  const unused = options.filter(p => !Object.values(exercise.answers).includes(p.letter));
  if (unused.length) {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<div class="card-title">Extra sentence</div>
      ${unused.map(p => `<p style="margin:0.25rem 0"><strong>${p.letter}</strong> ${p.text}</p>`).join('')}
      ${exercise.explanations?.extra ? `<p style="margin-top:0.5rem;font-size:0.95rem"><strong>Why it doesn't fit:</strong> ${escapeHtml(exercise.explanations.extra)}</p>` : ''}`;
    list.appendChild(div);
  }

  document.getElementById('btn-repeat').addEventListener('click', () => { answers = emptyAnswers(exercise); renderExercise(exercises); });
  document.getElementById('btn-sel').addEventListener('click', () => renderSelector(exercises));
  document.getElementById('btn-destreza').addEventListener('click', () => window.navigate('destreza', { skill: _skill }));
}
