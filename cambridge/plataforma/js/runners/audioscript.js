// Transcripción del audio, plegada, para la pantalla de corrección.
// script: [[voz, quién habla, texto], …]. Si el ejercicio no la tiene, no se pinta nada.
export function audioscript(script) {
  if (!script?.length) return '';
  return `
    <details style="margin-top:1rem;padding:.75rem 1rem;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface)">
      <summary style="cursor:pointer;font-weight:600">📄 Read the audioscript</summary>
      <div style="margin-top:.75rem;line-height:1.7">
        ${script.map(([, speaker, text]) => `<p style="margin:0 0 .4rem"><strong>${speaker}:</strong> ${text}</p>`).join('')}
      </div>
    </details>`;
}
