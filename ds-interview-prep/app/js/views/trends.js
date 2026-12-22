import { TREND_ITEMS, EVIDENCE } from '../../data/trends.js';
import { QUESTIONS } from '../../data/questions/index.js';
import { TRACKS } from '../../data/tracks.js';
import { esc } from '../ui.js';

export function render(el) {
  const newQ = QUESTIONS.filter(q => q.trend === 'new').length, rising = QUESTIONS.filter(q => q.trend === 'rising').length;
  el.innerHTML = `
    <h1>What's changing in DS interviews</h1>
    <p class="sub">Researched December 2026. This workspace is built around these changes. ${newQ} questions are tagged <span class="chip new">New in 2025–26</span> and ${rising} <span class="chip rising">Rising</span>.</p>
    <p class="muted">${Object.values(EVIDENCE).map(([i, l]) => `${i} ${esc(l)}`).join(' · ')}</p>
    <div class="stack">${TREND_ITEMS.map(t => `
      <div class="card">
        <h2 style="margin-top:0">${EVIDENCE[t.evidence][0]} ${esc(t.title)}</h2>
        <p>${esc(t.text)}</p>
        <div class="row"><strong>Practise it:</strong> ${t.train.map(([l, h]) => `<a class="btn small" href="${h}">${esc(l)}</a>`).join(' ')}</div>
        ${t.sources.length ? `<p class="muted" style="margin-bottom:0">Sources: ${t.sources.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join(' · ')}</p>` : ''}
      </div>`).join('')}</div>
    <h2>Tracks by trend</h2>
    <div class="card"><table><thead><tr><th>Track</th><th>Trend</th><th>Questions</th></tr></thead><tbody>
      ${TRACKS.map(t => `<tr><td><a href="#/bank/${t.id}">${t.icon} ${esc(t.name)}</a></td><td><span class="chip ${t.trend}">${t.trend === 'new' ? 'New in 2025–26' : t.trend === 'rising' ? 'Rising' : 'Core'}</span></td><td>${QUESTIONS.filter(q => q.track === t.id).length}</td></tr>`).join('')}
    </tbody></table></div>`;
}
