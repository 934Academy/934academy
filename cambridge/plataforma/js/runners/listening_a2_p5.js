import { saveResult } from '../auth.js';
import { audioscript } from './audioscript.js';

// A2 Key · Listening Part 5: relacionar cinco personas o cosas con ocho opciones (A-H)

let exercise = null;
let answers = {};
let _skill = '';
let _part = '';

export function initListeningA2Part5(exercises, skill, part) {
  exercise = null;
  answers = {};
  _skill = skill;
  _part = part;
  renderSelector(exercises);
}

function renderSelector(exercises) {
  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Part 5 — Matching</h1>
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
  const options = Object.entries(exercise.options);
  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Part 5 — ${exercise.title}</h1>
      <p class="page-subtitle">${exercise.context} Choose the correct answer (A–H).</p>
    </div>

    <div class="card" style="margin-bottom:1.5rem;position:sticky;top:1rem;z-index:10;border-left:4px solid var(--color-primary);background:#fff;box-shadow:0 4px 6px -1px rgba(0,0,0,.1)">
      <p style="margin-bottom:.5rem;font-weight:600">Audio Track</p>
      <audio controls src="${exercise.audio}" style="width:100%;border-radius:8px">
        Your browser does not support audio.
      </audio>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1.5rem">
      <div class="card">
        <div class="card-title">${exercise.left_title}</div>
        <div style="display:flex;flex-direction:column;gap:.75rem;margin-top:.75rem">
          ${exercise.questions.map(q => `
            <label style="display:flex;align-items:center;justify-content:space-between;gap:1rem">
              <span><strong style="color:var(--color-primary);margin-right:.5rem">${q.num}</strong>${q.item}</span>
              <select data-id="${q.id}" style="padding:6px 12px;border-radius:6px;border:2px solid var(--color-border);background:var(--color-surface);color:var(--color-text);font-weight:700;min-width:80px">
                <option value="">—</option>
                ${options.map(([key]) => `<option value="${key}">${key}</option>`).join('')}
              </select>
            </label>
          `).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-title">${exercise.right_title}</div>
        <div style="display:flex;flex-direction:column;gap:.5rem;margin-top:.75rem">
          ${options.map(([key, text]) => `<div><strong style="color:var(--color-primary);display:inline-block;width:1.75rem">${key}</strong>${text}</div>`).join('')}
        </div>
      </div>
    </div>

    <div style="display:flex;gap:1rem;margin-top:1.5rem;flex-wrap:wrap">
      <button class="btn" id="btn-sel">← Selector</button>
      <button class="btn btn-primary" id="btn-check">Check Answers</button>
    </div>
  `;

  c.querySelectorAll('select[data-id]').forEach(sel => {
    sel.addEventListener('change', () => { answers[sel.dataset.id] = sel.value; });
  });
  document.getElementById('btn-sel').addEventListener('click', () => renderSelector(exercises));
  document.getElementById('btn-check').addEventListener('click', () => finishQuiz(exercises));
}

async function finishQuiz(exercises) {
  const total   = exercise.questions.length;
  const correct = exercise.questions.filter(q => answers[q.id] === q.answer).length;
  const pct     = Math.round((correct / total) * 100);
  const color   = pct >= 75 ? '#22c55e' : pct >= 50 ? '#f59e0b' : '#ef4444';

  try {
    await saveResult({ exam: _skill, part: parseInt(String(_part).replace('part', ''), 10), exerciseId: exercise.title, score: pct });
  } catch (e) {
    console.warn('Error guardando resultado:', e);
  }

  const name = (key) => key ? `${key}. ${exercise.options[key]}` : '<em>Not answered</em>';
  const c = document.getElementById('ejercicio-content');
  c.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Results — ${exercise.title}</h1>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-label">Correct</div><div class="stat-value">${correct} / ${total}</div></div>
      <div class="stat-card"><div class="stat-label">Score</div><div class="stat-value" style="color:${color}">${pct}%</div></div>
    </div>
    ${audioscript(exercise.script)}
    <div style="display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem">
      ${exercise.questions.map(q => {
        const ok = answers[q.id] === q.answer;
        const tone = ok ? '#22c55e' : '#ef4444';
        return `
          <div class="card" style="border-left:4px solid ${tone}">
            <div class="card-title" style="color:${tone}">Question ${q.num}: ${q.item} ${ok ? '✓' : '✗'}</div>
            <p><strong>Your answer:</strong> ${name(answers[q.id])}</p>
            ${ok ? '' : `<p><strong>Correct answer:</strong> <span style="color:#15803d;font-weight:600">${name(q.answer)}</span></p>`}
            <p style="border-top:1px solid var(--color-border);padding-top:.75rem;margin-top:.75rem"><strong>Explanation:</strong> ${q.explanation}</p>
          </div>`;
      }).join('')}
    </div>
    <div style="display:flex;gap:1rem;margin-top:2rem;flex-wrap:wrap">
      <button class="btn btn-primary" id="btn-repeat">Repeat</button>
      <button class="btn" id="btn-sel">Choose Another</button>
      <button class="btn" id="btn-back">← Listening</button>
    </div>
  `;

  document.getElementById('btn-repeat').addEventListener('click', () => { answers = {}; renderExercise(exercises); });
  document.getElementById('btn-sel').addEventListener('click', () => renderSelector(exercises));
  document.getElementById('btn-back').addEventListener('click', () => window.navigate('destreza', { skill: _skill }));
}
