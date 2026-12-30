import { saveResult } from '../auth.js';
import { audioscript } from './audioscript.js';
import { clean } from './clean.js';

let exercise = null;
let answers = {};
let _skill = '';

export function initListeningB2Part2(exercises, skill) {
  exercise = null;
  answers = {};
  _skill = skill;
  renderSelector(exercises);
}

function renderSelector(exercises) {
  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Listening Part 2</h1>
      <p class="page-subtitle">${exercises.length} exercises available</p>
    </div>
    <div class="skill-grid">
      ${exercises.map((ex, i) => `
        <div class="skill-card" data-i="${i}">
          <div class="skill-icon">🎧</div>
          <div class="skill-name">${ex.title}</div>
          <div class="skill-desc">${ex.text_preview}</div>
          <div class="skill-arrow">Start →</div>
        </div>
      `).join('')}
    </div>
  `;

  c.querySelectorAll('.skill-card[data-i]').forEach(card => {
    card.addEventListener('click', () => {
      exercise = exercises[parseInt(card.dataset.i, 10)];
      answers = {};
      renderExercise(exercises);
    });
  });
}

function renderExercise(exercises) {
  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Listening ${exercise.title}</h1>
      <p class="page-subtitle">${exercise.context}</p>
    </div>
    <audio controls preload="metadata" style="width:100%;margin-bottom:1.5rem;border-radius:8px">
      <source src="${exercise.audio}" type="audio/mpeg">
    </audio>
    <div style="display:flex;flex-direction:column;gap:1rem">
      ${exercise.questions.map(q => `
        <div class="card">
          <p style="line-height:2">${q.num}. ${q.text_before}
            <input type="text" id="input_${q.id}" autocomplete="off" autocorrect="off" spellcheck="false" style="padding:4px 8px;border:2px solid var(--color-border);border-radius:6px;width:170px">
            ${q.text_after}
          </p>
        </div>
      `).join('')}
    </div>
    <div style="display:flex;gap:1rem;margin-top:1.5rem;flex-wrap:wrap">
      <button class="btn" id="btn-sel">← Selector</button>
      <button class="btn btn-primary" id="btn-check">Check Answers</button>
    </div>
  `;

  document.getElementById('btn-sel').addEventListener('click', () => renderSelector(exercises));
  document.getElementById('btn-check').addEventListener('click', () => {
    exercise.questions.forEach(q => { answers[q.id] = document.getElementById(`input_${q.id}`).value.trim(); });
    finishQuiz(exercises);
  });
}

const isRight = (q) => q.answers.map(clean).includes(clean(answers[q.id]));

async function finishQuiz(exercises) {
  const correct = exercise.questions.filter(isRight).length;
  const total = exercise.questions.length;
  const pct = Math.round((correct / total) * 100);
  const color = pct >= 75 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444';

  try {
    await saveResult({ exam: _skill, part: 2, exerciseId: exercise.title, score: pct });
  } catch (e) {
    console.warn('Error guardando resultado:', e);
  }

  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Results — ${exercise.title}</h1>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-label">Correct</div><div class="stat-value">${correct} / ${total}</div></div>
      <div class="stat-card"><div class="stat-label">Score</div><div class="stat-value" style="color:${color}">${pct}%</div></div>
    </div>
    <div style="display:flex;gap:1rem;margin-top:1.5rem;flex-wrap:wrap">
      <button class="btn btn-primary" id="btn-review">Review Answers</button>
      <button class="btn" id="btn-repeat">Repeat</button>
      <button class="btn" id="btn-sel">Choose Another</button>
      <button class="btn" id="btn-back">← Listening</button>
    </div>
    <div id="review-list" style="display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem"></div>
  `;

  document.getElementById('btn-review').addEventListener('click', showReview);
  document.getElementById('btn-repeat').addEventListener('click', () => { answers = {}; renderExercise(exercises); });
  document.getElementById('btn-sel').addEventListener('click', () => renderSelector(exercises));
  document.getElementById('btn-back').addEventListener('click', () => window.navigate('destreza', { skill: _skill }));
}

function showReview() {
  document.getElementById('review-list').innerHTML = `
    <audio controls preload="metadata" style="width:100%;margin-bottom:1.5rem;border-radius:8px">
      <source src="${exercise.audio}" type="audio/mpeg">
    </audio>
  ` + exercise.questions.map(q => {
    const ok = isRight(q);
    return `
      <div class="card" style="border-left:4px solid ${ok ? '#22c55e' : '#ef4444'}">
        <p><strong>${q.num}. ${q.text_before} <u>${answers[q.id] || '<em>(empty)</em>'}</u> ${q.text_after}</strong> ${ok ? '✅' : '❌'}</p>
        ${ok ? '' : `<p><strong>Correct answer:</strong> <span style="color:#22c55e;font-weight:600">${q.answers.join(' / ')}</span></p>`}
        ${q.explanation ? `<p style="border-top:1px solid var(--color-border);padding-top:.75rem;margin-top:.75rem"><strong>Explanation:</strong> ${q.explanation}</p>` : ''}
      </div>
    `;
  }).join('') + audioscript(exercise.script);
}
