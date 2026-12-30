import './style.css';
import {
  EXAMPLES,
  COMPARISON_ROWS,
  VIDEO_TIMELINE,
  computeAttentionAnalysis,
  projectVectors2D
} from './model.js';

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SPEEDS = [0.6, 1.0, 1.6];

const state = {
  exampleIdx: 0,
  focusIdx: EXAMPLES[0].defaultFocus,
  temperature: 0.75,
  posDecay: 0.12,
  isolatedMode: false,
  mobilePane: 'both',
  animPlaying: !prefersReducedMotion,
  animProgress: prefersReducedMotion ? 0.88 : 0.0,
  animSpeedIdx: 1
};

let cachedAnalysis = null;
let cachedProj2d = null;

const els = {
  presetTabs: document.getElementById('preset-tabs'),
  activeSourceTag: document.getElementById('active-source-tag'),
  tokenStrip: document.getElementById('token-strip'),
  utteranceSummary: document.getElementById('utterance-summary'),
  tempSlider: document.getElementById('temp-slider'),
  tempVal: document.getElementById('temp-val'),
  posSlider: document.getElementById('pos-slider'),
  posVal: document.getElementById('pos-val'),
  btnContextual: document.getElementById('btn-mode-contextual'),
  btnIsolated: document.getElementById('btn-mode-isolated'),
  animDeck: document.getElementById('anim-deck'),
  animPlayBtn: document.getElementById('anim-play-btn'),
  animPlayIcon: document.getElementById('anim-play-icon'),
  animPlayLabel: document.getElementById('anim-play-label'),
  animStepBtn: document.getElementById('anim-step-btn'),
  animSpeedBtn: document.getElementById('anim-speed-btn'),
  animScrubber: document.getElementById('anim-scrubber'),
  animTimeVal: document.getElementById('anim-time-val'),
  animTfBadge: document.getElementById('anim-tf-badge'),
  animTfReadout: document.getElementById('anim-tf-readout'),
  animTfSvg: document.getElementById('anim-tf-svg'),
  animAnBadge: document.getElementById('anim-an-badge'),
  animAnReadout: document.getElementById('anim-an-readout'),
  animAnSvg: document.getElementById('anim-an-svg'),
  workbench: document.getElementById('split-workbench'),
  tfFocusToken: document.getElementById('tf-focus-token'),
  tfEntropyReadout: document.getElementById('tf-entropy-readout'),
  tfArcSvg: document.getElementById('tf-arc-svg'),
  tfMatrix: document.getElementById('tf-matrix'),
  tfReadouts: document.getElementById('tf-readouts'),
  anFocusToken: document.getElementById('an-focus-token'),
  anValidityBadge: document.getElementById('an-validity-badge'),
  anArcSvg: document.getElementById('an-arc-svg'),
  anGates: document.getElementById('an-gates'),
  anReduction: document.getElementById('an-reduction'),
  specLedger: document.getElementById('spec-ledger'),
  timelineGrid: document.getElementById('timeline-grid')
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStaticSections() {
  els.specLedger.innerHTML = COMPARISON_ROWS.map(
    row => `
      <article class="spec-row">
        <div class="spec-axis-bar">${escapeHtml(row.axis)}</div>
        <div class="spec-cols">
          <div class="spec-col spec-col-tf">
            <h3>${escapeHtml(row.transformerTitle)}</h3>
            <code class="spec-formula">${escapeHtml(row.transformerMath)}</code>
            <p>${escapeHtml(row.transformerDetail)}</p>
          </div>
          <div class="spec-col spec-col-an">
            <h3>${escapeHtml(row.anvitaTitle)}</h3>
            <code class="spec-formula">${escapeHtml(row.anvitaMath)}</code>
            <p>${escapeHtml(row.anvitaDetail)}</p>
          </div>
        </div>
      </article>
    `
  ).join('');

  els.timelineGrid.innerHTML = VIDEO_TIMELINE.map(
    item => `
      <article class="time-card">
        <span class="time-stamp">${escapeHtml(item.time)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p class="time-claim">${escapeHtml(item.claim)}</p>
        <p class="time-tech">${escapeHtml(item.technicalNote)}</p>
      </article>
    `
  ).join('');
}

function renderTransformerArcs(example, focusIdx, rowWeights) {
  const n = example.tokens.length;
  const width = 520;
  const height = 136;
  const padX = 52;
  const step = n > 1 ? (width - padX * 2) / (n - 1) : 0;
  const nodeY = 104;

  const xs = example.tokens.map((_, idx) => (n === 1 ? width / 2 : padX + idx * step));

  const arcs = rowWeights
    .map((w, j) => {
      if (j === focusIdx) {
        const x = xs[j];
        const strokeW = (1.2 + w * 4.2).toFixed(2);
        const op = Math.max(0.18, Math.min(0.95, w * 1.15)).toFixed(2);
        return `
          <path d="M ${x - 10} ${nodeY - 10} C ${x - 22} ${nodeY - 46}, ${x + 22} ${nodeY - 46}, ${x + 10} ${nodeY - 10}"
                fill="none" stroke="#121214" stroke-width="${strokeW}" stroke-opacity="${op}" />
        `;
      }
      const x1 = xs[focusIdx];
      const x2 = xs[j];
      const midX = (x1 + x2) / 2;
      const dist = Math.abs(j - focusIdx);
      const peakY = Math.max(16, nodeY - 28 - dist * 18);
      const strokeW = (0.8 + w * 5.4).toFixed(2);
      const op = Math.max(0.12, Math.min(0.96, w * 1.25)).toFixed(2);
      return `
        <path d="M ${x1} ${nodeY - 10} Q ${midX} ${peakY} ${x2} ${nodeY - 10}"
              fill="none" stroke="#121214" stroke-width="${strokeW}" stroke-opacity="${op}" />
      `;
    })
    .join('');

  const nodes = example.tokens
    .map((t, j) => {
      const x = xs[j];
      const w = rowWeights[j];
      const isFocus = j === focusIdx;
      return `
        <g transform="translate(${x}, ${nodeY})" style="cursor:pointer" data-tok-idx="${j}">
          <rect x="-38" y="-10" width="76" height="22" rx="4"
                fill="${isFocus ? '#121214' : '#ffffff'}"
                stroke="#121214" stroke-width="${isFocus ? '1.6' : '1'}" />
          <text x="0" y="4" text-anchor="middle"
                font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="${isFocus ? '600' : '500'}"
                fill="${isFocus ? '#f5f4f0' : '#121214'}">${escapeHtml(t.text)}</text>
          <text x="0" y="25" text-anchor="middle"
                font-family="JetBrains Mono, monospace" font-size="9.5"
                fill="#5c5b57">α=${w.toFixed(2)}</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Attention weights from token ${escapeHtml(example.tokens[focusIdx].text)}">
      ${arcs}
      ${nodes}
    </svg>
  `;
}

function renderAnvitaArcs(example, focusIdx, isolatedMode) {
  const n = example.tokens.length;
  const width = 520;
  const height = 136;
  const padX = 52;
  const step = n > 1 ? (width - padX * 2) / (n - 1) : 0;
  const nodeY = 104;
  const xs = example.tokens.map((_, idx) => (n === 1 ? width / 2 : padX + idx * step));

  const tok = example.tokens[focusIdx];
  const violated = tok.yogyataStatus === 'violated';

  const arcs = isolatedMode
    ? ''
    : tok.akanksaEdges
        .map(edge => {
          const x1 = xs[focusIdx];
          const x2 = xs[edge.to];
          const midX = (x1 + x2) / 2;
          const dist = Math.abs(edge.to - focusIdx);
          const peakY = Math.max(16, nodeY - 30 - dist * 18);
          const isBadha = violated || example.tokens[edge.to].yogyataStatus === 'violated';
          const color = isBadha ? '#7a1c1c' : '#121214';
          const dash = isBadha ? 'stroke-dasharray="4 3"' : '';
          const shortRel = edge.relation.split('(')[0].trim();
          return `
            <path d="M ${x1} ${nodeY - 10} Q ${midX} ${peakY} ${x2} ${nodeY - 10}"
                  fill="none" stroke="${color}" stroke-width="2" ${dash} />
            <text x="${midX}" y="${Math.max(13, peakY + 4)}" text-anchor="middle"
                  font-family="JetBrains Mono, monospace" font-size="9"
                  fill="${color}">${escapeHtml(shortRel)}</text>
          `;
        })
        .join('');

  const nodes = example.tokens
    .map((t, j) => {
      const x = xs[j];
      const isFocus = j === focusIdx;
      const isTarget = !isolatedMode && tok.akanksaEdges.some(e => e.to === j);
      const isBadhaNode = t.yogyataStatus === 'violated';
      const fill = isFocus ? '#121214' : isTarget ? '#ffffff' : '#edeae2';
      const stroke = isBadhaNode ? '#7a1c1c' : '#121214';
      return `
        <g transform="translate(${x}, ${nodeY})" style="cursor:pointer" data-tok-idx="${j}">
          <rect x="-38" y="-10" width="76" height="22" rx="4"
                fill="${fill}" stroke="${stroke}" stroke-width="${isFocus || isTarget ? '1.6' : '1'}" />
          <text x="0" y="4" text-anchor="middle"
                font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="${isFocus ? '600' : '500'}"
                fill="${isFocus ? '#f5f4f0' : '#121214'}">${escapeHtml(t.text)}</text>
          <text x="0" y="25" text-anchor="middle"
                font-family="JetBrains Mono, monospace" font-size="9"
                fill="${isBadhaNode ? '#7a1c1c' : '#5c5b57'}">${isFocus ? 'svapada' : isTarget ? 'yogya-itara' : '—'}</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Mimamsa expectancy arcs from pada ${escapeHtml(tok.text)}">
      ${arcs}
      ${nodes}
    </svg>
  `;
}

function renderMatrix(example, analysis, focusIdx) {
  const headers = example.tokens
    .map(t => `<th scope="col">${escapeHtml(t.text)}</th>`)
    .join('');

  const rows = example.tokens
    .map((t, i) => {
      const cells = analysis.weights[i]
        .map((w, j) => {
          const isDark = w >= 0.5;
          const shade = isDark
            ? Math.round(80 - ((w - 0.5) / 0.5) * 60)
            : Math.round(252 - (w / 0.5) * 80);
          const bg = `rgb(${shade}, ${shade}, ${Math.max(18, shade - 3)})`;
          const fg = isDark ? '#ffffff' : '#121214';
          return `<td class="attn-cell" data-row="${i}" style="background:${bg};color:${fg}" title="α(${escapeHtml(t.text)} → ${escapeHtml(example.tokens[j].text)}) = ${w.toFixed(4)}">${w.toFixed(2)}</td>`;
        })
        .join('');
      return `
        <tr class="${i === focusIdx ? 'focus-row' : ''}">
          <th scope="row">${escapeHtml(t.text)}</th>
          ${cells}
        </tr>
      `;
    })
    .join('');

  return `
    <table class="attn-table" aria-label="Pairwise scaled dot-product attention matrix">
      <thead>
        <tr>
          <th>Q \\ K</th>
          ${headers}
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function updateUI() {
  const ex = EXAMPLES[state.exampleIdx];
  const focusIdx = Math.min(state.focusIdx, ex.tokens.length - 1);
  state.focusIdx = focusIdx;
  const tok = ex.tokens[focusIdx];

  const analysis = computeAttentionAnalysis(ex, {
    temperature: state.temperature,
    posDecay: state.posDecay,
    isolatedMode: state.isolatedMode
  });
  cachedAnalysis = analysis;
  cachedProj2d = projectVectors2D(analysis.V, analysis.contextVectors);

  // 1. Preset Tabs
  els.presetTabs.innerHTML = EXAMPLES.map(
    (item, idx) => `
      <button type="button" role="tab" class="preset-btn ${idx === state.exampleIdx ? 'active' : ''}"
              aria-selected="${idx === state.exampleIdx}" data-example-idx="${idx}">
        ${escapeHtml(item.label)}
      </button>
    `
  ).join('');

  // 2. Utterance Strip
  els.activeSourceTag.textContent = ex.sourceTag;
  els.utteranceSummary.textContent = ex.summary;
  els.tokenStrip.innerHTML = ex.tokens
    .map(
      (t, idx) => `
        <button type="button" class="token-chip ${idx === focusIdx ? 'selected' : ''}"
                data-tok-idx="${idx}" aria-pressed="${idx === focusIdx}">
          <span class="tok-word">${escapeHtml(t.text)}</span>
          <span class="tok-idx">x_${idx + 1} · ${escapeHtml(t.role.split('·')[0].trim())}</span>
        </button>
      `
    )
    .join('');

  // 3. Sliders & Regime Buttons
  els.tempVal.textContent = state.temperature.toFixed(2);
  els.posVal.textContent = state.posDecay.toFixed(2);
  els.btnContextual.classList.toggle('active', !state.isolatedMode);
  els.btnContextual.setAttribute('aria-pressed', String(!state.isolatedMode));
  els.btnIsolated.classList.toggle('active', state.isolatedMode);
  els.btnIsolated.setAttribute('aria-pressed', String(state.isolatedMode));
  els.workbench.setAttribute('data-view', state.mobilePane);

  // 4. Left Pane: Transformer Self-Attention
  const rowW = analysis.weights[focusIdx];
  const H = analysis.entropies[focusIdx];
  const effSpan = Math.pow(2, H);
  const shift = analysis.contextShifts[focusIdx];

  let topPartnerIdx = focusIdx;
  let topCrossWeight = 0;
  rowW.forEach((w, j) => {
    if (j !== focusIdx && w > topCrossWeight) {
      topCrossWeight = w;
      topPartnerIdx = j;
    }
  });

  els.tfFocusToken.textContent = `q_${focusIdx + 1}("${tok.text}")`;
  els.tfEntropyReadout.textContent = `H = ${H.toFixed(2)} bits / ${analysis.maxPossibleEntropy.toFixed(2)} max`;
  els.tfArcSvg.innerHTML = renderTransformerArcs(ex, focusIdx, rowW);
  els.tfMatrix.innerHTML = renderMatrix(ex, analysis, focusIdx);

  els.tfReadouts.innerHTML = `
    <div class="metric-tile">
      <span class="m-k">Peak Cross-Token Key</span>
      <span class="m-v">${state.isolatedMode ? 'None (I_nn)' : `"${escapeHtml(ex.tokens[topPartnerIdx].text)}" (${(topCrossWeight * 100).toFixed(1)}%)`}</span>
      <span class="m-sub">logit s_${focusIdx + 1},${topPartnerIdx + 1} = ${state.isolatedMode ? '−∞' : analysis.rawScores[focusIdx][topPartnerIdx].toFixed(3)}</span>
    </div>
    <div class="metric-tile">
      <span class="m-k">Effective Context Rank</span>
      <span class="m-v">${effSpan.toFixed(2)} / ${ex.tokens.length}</span>
      <span class="m-sub">2^H(α_${focusIdx + 1}) active tokens</span>
    </div>
    <div class="metric-tile">
      <span class="m-k">Contextual Shift ‖z_i − v_i‖₂</span>
      <span class="m-v">${shift.toFixed(3)}</span>
      <span class="m-sub">${shift === 0 ? 'Static isolated vector' : 'Displaced from isolated lookup'}</span>
    </div>
  `;

  // 5. Right Pane: Anvitabhidhana-vada
  const anyViolated = ex.tokens.some(t => t.yogyataStatus === 'violated');
  const asattiBroken = state.posDecay >= 0.44;
  const validSabdabodha = !state.isolatedMode && !anyViolated && !asattiBroken;

  els.anFocusToken.textContent = `pada_${focusIdx + 1}("${tok.text}")`;
  els.anValidityBadge.textContent = state.isolatedMode
    ? 'KEVALA-PADĀRTHA (No Anvaya)'
    : validSabdabodha
      ? 'VALID ŚĀBDABODHA'
      : anyViolated
        ? 'AYOGYATĀ BĀDHA (Vetoed)'
        : 'ĀSATTI FAILURE (Discontiguous)';
  els.anValidityBadge.classList.toggle('invalid', !validSabdabodha);

  els.anArcSvg.innerHTML = renderAnvitaArcs(ex, focusIdx, state.isolatedMode);

  const akanksaSummary = tok.akanksaEdges.map(e => `${ex.tokens[e.to].text} (${e.relation.split('(')[0].trim()})`).join('; ');
  els.anGates.innerHTML = `
    <div class="gate-row ${state.isolatedMode ? 'violated' : ''}">
      <span class="gate-name">1. Ākāṅkṣā</span>
      <span class="gate-pill">${state.isolatedMode ? 'UNRESOLVED' : 'SATISFIED'}</span>
      <div class="gate-desc">${state.isolatedMode ? 'Isolated mode suppresses mutual syntactic expectancy between padas.' : `Expects &amp; binds: ${escapeHtml(akanksaSummary)}`}</div>
    </div>
    <div class="gate-row ${tok.yogyataStatus === 'violated' ? 'violated' : ''}">
      <span class="gate-name">2. Yogyatā</span>
      <span class="gate-pill">${tok.yogyataStatus === 'violated' ? 'BĀDHA (0)' : 'YOGYA (1)'}</span>
      <div class="gate-desc">${escapeHtml(tok.yogyataNote)}</div>
    </div>
    <div class="gate-row ${asattiBroken ? 'violated' : ''}">
      <span class="gate-name">3. Āsatti</span>
      <span class="gate-pill">${asattiBroken ? 'BROKEN (λ≥0.44)' : `CONTIGUOUS (λ=${state.posDecay.toFixed(2)})`}</span>
      <div class="gate-desc">${asattiBroken ? 'Excessive temporal/positional separation prevents unified sentence cognition.' : 'Co-uttered within unbroken sannidhi window.'}</div>
    </div>
  `;

  els.anReduction.innerHTML = `
    <div class="state-step">
      <span class="st-label">Rejected Atomism (Abhihitānvaya / Static Lookup)</span>
      <code>⟦${escapeHtml(tok.text)}⟧_isolated = ${state.isolatedMode ? 'ACTIVE (unlinked dictionary referent)' : '∅ (disconnected word-objects do not exist in śābdabodha)'}</code>
    </div>
    <div class="state-step">
      <span class="st-label">Latent Śakti · Sāmānya-Anvaya (Pre-Utterance Schema)</span>
      <code>${escapeHtml(tok.samanya)}</code>
    </div>
    <div class="state-step">
      <span class="st-label">Vākya-Prayukta · Viśeṣānvaya (Resolved Contextual Meaning)</span>
      <code>${state.isolatedMode ? 'Unresolved while padas are treated as isolated atoms.' : escapeHtml(tok.visesa)}</code>
    </div>
  `;

  els.animDeck.setAttribute('data-view', state.mobilePane);
  updateAnimationFrame();
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(v) {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
}

function quadPoint(x0, y0, cx, cy, x1, y1, s) {
  const u = 1 - s;
  return [
    u * u * x0 + 2 * u * s * cx + s * s * x1,
    u * u * y0 + 2 * u * s * cy + s * s * y1
  ];
}

function renderAnimatedTransformerSvg(example, analysis, proj2d, focusIdx, t, isolatedMode) {
  const n = example.tokens.length;
  const width = 520;
  const height = 236;
  const padX = 52;
  const step = n > 1 ? (width - padX * 2) / (n - 1) : 0;
  const nodeY = 82;
  const xs = example.tokens.map((_, idx) => (n === 1 ? width / 2 : padX + idx * step));

  const targetW = analysis.weights[focusIdx];
  const rowScores = analysis.rawScores[focusIdx];

  const uProbe = isolatedMode ? 0 : smoothstep((t - 0.16) / 0.28);
  const uSoft = isolatedMode ? 0 : smoothstep((t - 0.44) / 0.24);
  const uShift = isolatedMode ? 0 : smoothstep((t - 0.68) / 0.26);

  const currW = targetW.map((w, j) => {
    const idW = j === focusIdx ? 1 : 0;
    return idW + (w - idW) * uSoft;
  });

  // Top arcs + streaming value packets
  const arcs = example.tokens
    .map((_, j) => {
      const w = currW[j];
      if (j === focusIdx) {
        const x = xs[j];
        const sw = (1.2 + w * 3.8).toFixed(2);
        const op = Math.max(0.18, Math.min(0.92, 0.25 + w * 0.7)).toFixed(2);
        return `<path d="M ${x - 9} ${nodeY - 10} C ${x - 20} ${nodeY - 40}, ${x + 20} ${nodeY - 40}, ${x + 9} ${nodeY - 10}"
                      fill="none" stroke="#121214" stroke-width="${sw}" stroke-opacity="${op}" />`;
      }

      if (uProbe <= 0.01) return '';
      const x1 = xs[focusIdx];
      const x2 = xs[j];
      const midX = (x1 + x2) / 2;
      const dist = Math.abs(j - focusIdx);
      const peakY = Math.max(14, nodeY - 24 - dist * 15);

      // Phase 2 probing vs Phase 3-4 weighted channel
      const isProbingOnly = t < 0.46;
      const dashAttr = isProbingOnly
        ? `pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100 * (1 - uProbe)).toFixed(1)}"`
        : '';
      const sw = isProbingOnly ? '1.35' : (0.75 + w * 5.2).toFixed(2);
      const op = isProbingOnly
        ? (0.35 * uProbe).toFixed(2)
        : Math.max(0.1, Math.min(0.95, w * 1.35)).toFixed(2);

      // Animated value packet flowing from key j -> query focusIdx during t >= 0.48
      let packet = '';
      if (!isolatedMode && t >= 0.48 && targetW[j] >= 0.11) {
        const pulseS = ((t * 3.2 + j * 0.23) % 1);
        // Flow from x2 (key/value) -> x1 (query output z_i)
        const [px, py] = quadPoint(x2, nodeY - 10, midX, peakY, x1, nodeY - 10, pulseS);
        const r = (2.1 + targetW[j] * 3.2).toFixed(2);
        packet = `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" fill="#121214" fill-opacity="0.86" />`;
      }

      // Show logit tag during probing phase
      let logitTag = '';
      if (t >= 0.22 && t < 0.52 && Number.isFinite(rowScores[j])) {
        const [lx, ly] = quadPoint(x1, nodeY - 10, midX, peakY, x2, nodeY - 10, 0.5);
        logitTag = `<text x="${lx.toFixed(1)}" y="${Math.max(11, ly - 3).toFixed(1)}" text-anchor="middle"
                          font-family="JetBrains Mono, monospace" font-size="8.5" fill="#38383d">s=${rowScores[j].toFixed(1)}</text>`;
      }

      return `
        <path d="M ${x1} ${nodeY - 10} Q ${midX} ${peakY} ${x2} ${nodeY - 10}"
              fill="none" stroke="#121214" stroke-width="${sw}" stroke-opacity="${op}" ${dashAttr} />
        ${packet}
        ${logitTag}
      `;
    })
    .join('');

  const nodes = example.tokens
    .map((tok, j) => {
      const x = xs[j];
      const isFocus = j === focusIdx;
      const w = currW[j];
      const halo =
        isFocus && uShift > 0.2
          ? `<rect x="-41" y="-13" width="82" height="28" rx="6" fill="none" stroke="#121214" stroke-width="1" stroke-opacity="${(0.45 * uShift).toFixed(2)}" />`
          : '';
      return `
        <g transform="translate(${x}, ${nodeY})" style="cursor:pointer" data-tok-idx="${j}">
          ${halo}
          <rect x="-37" y="-10" width="74" height="21" rx="4"
                fill="${isFocus ? '#121214' : '#ffffff'}" stroke="#121214" stroke-width="${isFocus ? '1.5' : '1'}" />
          <text x="0" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace"
                font-size="10" font-weight="${isFocus ? '600' : '500'}"
                fill="${isFocus ? '#f5f4f0' : '#121214'}">${escapeHtml(tok.text)}</text>
          <text x="0" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace"
                font-size="8.8" fill="#38383d">α=${w.toFixed(2)}</text>
        </g>
      `;
    })
    .join('');

  // Bottom Left: 2D Vector Subspace Trajectory P(v_i -> z_i)
  const plotX = 16;
  const plotY = 126;
  const plotW = 266;
  const plotH = 100;
  const mapX = nx => plotX + 28 + nx * (plotW - 56);
  const mapY = ny => plotY + 30 + ny * (plotH - 44);

  const [vx0, vy0] = proj2d.v2d[focusIdx];
  const [zx1, zy1] = proj2d.z2d[focusIdx];
  const curZx = mapX(vx0 + (zx1 - vx0) * uShift);
  const curZy = mapY(vy0 + (zy1 - vy0) * uShift);
  const startVx = mapX(vx0);
  const startVy = mapY(vy0);
  const endZx = mapX(zx1);
  const endZy = mapY(zy1);

  const pullLines = example.tokens
    .map((_, j) => {
      if (j === focusIdx || targetW[j] < 0.12 || uSoft < 0.1) return '';
      const [px, py] = proj2d.v2d[j];
      return `<line x1="${curZx.toFixed(1)}" y1="${curZy.toFixed(1)}" x2="${mapX(px).toFixed(1)}" y2="${mapY(py).toFixed(1)}"
                    stroke="#121214" stroke-width="${(0.7 + targetW[j] * 2.2).toFixed(2)}" stroke-dasharray="2 2" stroke-opacity="${(0.45 * uSoft).toFixed(2)}" />`;
    })
    .join('');

  const vPoints = example.tokens
    .map((tok, j) => {
      const [px, py] = proj2d.v2d[j];
      const cx = mapX(px);
      const cy = mapY(py);
      const isFocus = j === focusIdx;
      const labelY = py < 0.22 ? cy + 11 : cy - 5.5;
      return `
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isFocus ? '3.4' : '2.8'}"
                fill="${isFocus ? '#ffffff' : '#5c5b57'}" stroke="#121214" stroke-width="1.1" />
        <text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle"
              font-family="JetBrains Mono, monospace" font-size="8.1" fill="#38383d">${escapeHtml(tok.text)}</text>
      `;
    })
    .join('');

  // Bottom Right: Live Softmax Simplex Bars
  const barX = 296;
  const barY = 128;
  const barLabelW = 66;
  const barMaxW = 114;
  const rowGap = Math.min(18, Math.floor(88 / Math.max(1, n)));
  const bars = example.tokens
    .map((tok, j) => {
      const y = barY + 15 + j * rowGap;
      const w = currW[j];
      const bw = Math.max(1.5, w * barMaxW);
      return `
        <text x="${barX}" y="${y + 7}" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#121214">${escapeHtml(tok.text.slice(0, 11))}</text>
        <rect x="${barX + barLabelW}" y="${y}" width="${barMaxW}" height="8" rx="2" fill="#eeede8" />
        <rect x="${barX + barLabelW}" y="${y}" width="${bw.toFixed(1)}" height="8" rx="2" fill="#121214" />
        <text x="${barX + barLabelW + barMaxW + 5}" y="${y + 7}" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#38383d">${w.toFixed(2)}</text>
      `;
    })
    .join('');

  const curShift = (analysis.contextShifts[focusIdx] * uShift).toFixed(3);
  const zLabelOffsetX = curZx > plotX + plotW - 46 ? -34 : 7;

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Animated Transformer forward pass for ${escapeHtml(example.tokens[focusIdx].text)}">
      ${arcs}
      ${nodes}
      <line x1="12" y1="116" x2="${width - 12}" y2="116" stroke="rgba(18,18,20,0.14)" stroke-width="1" />

      <rect x="${plotX}" y="${plotY}" width="${plotW}" height="${plotH}" rx="5" fill="#faf9f6" stroke="rgba(18,18,20,0.14)" />
      <text x="${plotX + 8}" y="${plotY + 12}" font-family="JetBrains Mono, monospace" font-size="8.3" fill="#38383d">ℝ⁸→ℝ² Shift ‖z(t)−v‖₂ = ${curShift}</text>
      <line x1="${plotX + 6}" y1="${plotY + 17}" x2="${plotX + plotW - 6}" y2="${plotY + 17}" stroke="rgba(18,18,20,0.08)" stroke-width="1" />
      ${pullLines}
      <line x1="${startVx.toFixed(1)}" y1="${startVy.toFixed(1)}" x2="${endZx.toFixed(1)}" y2="${endZy.toFixed(1)}"
            stroke="#121214" stroke-width="1.1" stroke-dasharray="3 2" stroke-opacity="0.4" />
      <line x1="${startVx.toFixed(1)}" y1="${startVy.toFixed(1)}" x2="${curZx.toFixed(1)}" y2="${curZy.toFixed(1)}"
            stroke="#121214" stroke-width="2" />
      ${vPoints}
      <circle cx="${curZx.toFixed(1)}" cy="${curZy.toFixed(1)}" r="4.6" fill="#121214" />
      <text x="${(curZx + zLabelOffsetX).toFixed(1)}" y="${(curZy + 3).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="600" fill="#121214">z_${focusIdx + 1}(t)</text>

      <text x="${barX}" y="${barY + 9}" font-family="JetBrains Mono, monospace" font-size="8.3" fill="#38383d">Simplex ∑α = 1.00</text>
      ${bars}
    </svg>
  `;
}

function renderAnimatedAnvitaSvg(example, focusIdx, t, posDecay, isolatedMode) {
  const n = example.tokens.length;
  const width = 520;
  const height = 236;
  const padX = 52;
  const step = n > 1 ? (width - padX * 2) / (n - 1) : 0;
  const nodeY = 82;
  const xs = example.tokens.map((_, idx) => (n === 1 ? width / 2 : padX + idx * step));

  const tok = example.tokens[focusIdx];
  const anyViolated = example.tokens.some(item => item.yogyataStatus === 'violated');
  const asattiBroken = posDecay >= 0.44;
  const gateFailed = isolatedMode || anyViolated || asattiBroken;

  const uAkanksa = isolatedMode ? 0 : smoothstep((t - 0.18) / 0.26);
  const uGate = isolatedMode ? 0 : smoothstep((t - 0.46) / 0.22);
  const uVisesa = isolatedMode ? 0 : smoothstep((t - 0.72) / 0.22);

  // Phase 1 open expectancy hooks on focus pada
  const focusX = xs[focusIdx];
  const openHooks =
    !isolatedMode && t < 0.34
      ? tok.akanksaEdges
          .slice(0, 2)
          .map((edge, k) => {
            const hx = focusX + (k === 0 ? -18 : 18);
            const hy = nodeY - 26;
            const shortName = edge.relation.split('-')[0].trim();
            return `
              <line x1="${focusX}" y1="${nodeY - 10}" x2="${hx}" y2="${hy + 4}" stroke="#121214" stroke-width="1.2" stroke-dasharray="2 2" />
              <circle cx="${hx}" cy="${hy}" r="3.5" fill="#faf8f4" stroke="#121214" stroke-width="1.3" />
              <text x="${hx}" y="${hy - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#38383d">?${escapeHtml(shortName)}</text>
            `;
          })
          .join('')
      : '';

  const arcs =
    isolatedMode || uAkanksa <= 0.01
      ? ''
      : tok.akanksaEdges
          .map((edge, eIdx) => {
            const x1 = xs[focusIdx];
            const x2 = xs[edge.to];
            const midX = (x1 + x2) / 2;
            const dist = Math.abs(edge.to - focusIdx);
            const peakY = Math.max(10, nodeY - 28 - dist * 16);
            const edgeBadha =
              tok.yogyataStatus === 'violated' ||
              example.tokens[edge.to].yogyataStatus === 'violated' ||
              asattiBroken;

            const showVeto = uGate > 0.35 && edgeBadha;
            const stroke = showVeto ? '#7a1c1c' : '#121214';
            const dash = showVeto
              ? 'stroke-dasharray="4 3"'
              : `pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100 * (1 - uAkanksa)).toFixed(1)}"`;
            const sw = uVisesa > 0.3 && !edgeBadha ? '2.4' : '1.75';

            let gatePill = '';
            if (uGate > 0.3) {
              const sPos = dist === 1 && tok.akanksaEdges.length > 1 ? (eIdx % 2 === 0 ? 0.54 : 0.46) : 0.5;
              const [gx, gy] = quadPoint(x1, nodeY - 10, midX, peakY, x2, nodeY - 10, sPos);
              const label = edgeBadha ? '✕ BĀDHA' : '✓ YOGYA';
              const pillFill = edgeBadha ? '#f9ebeb' : '#ffffff';
              const pillW = 46;
              gatePill = `
                <rect x="${(gx - pillW / 2).toFixed(1)}" y="${(gy - 7).toFixed(1)}" width="${pillW}" height="13" rx="3"
                      fill="${pillFill}" stroke="${stroke}" stroke-width="1" />
                <text x="${gx.toFixed(1)}" y="${(gy + 2.5).toFixed(1)}" text-anchor="middle"
                      font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="${stroke}">${label}</text>
              `;
            }

            return `
              <path d="M ${x1} ${nodeY - 10} Q ${midX} ${peakY} ${x2} ${nodeY - 10}"
                    fill="none" stroke="${stroke}" stroke-width="${sw}" ${dash} />
              ${gatePill}
            `;
          })
          .join('');

  const nodes = example.tokens
    .map((item, j) => {
      const x = xs[j];
      const isFocus = j === focusIdx;
      const isTarget = !isolatedMode && uAkanksa > 0.4 && tok.akanksaEdges.some(e => e.to === j);
      const isBadhaNode = uGate > 0.35 && item.yogyataStatus === 'violated';
      const stroke = isBadhaNode ? '#7a1c1c' : '#121214';
      const fill = isFocus ? '#121214' : isTarget ? '#ffffff' : '#edeae2';
      const subText = isFocus
        ? 'anvita-pada'
        : isTarget
          ? 'yogya-itara'
          : '—';
      return `
        <g transform="translate(${x}, ${nodeY})" style="cursor:pointer" data-tok-idx="${j}">
          <rect x="-37" y="-10" width="74" height="21" rx="4"
                fill="${fill}" stroke="${stroke}" stroke-width="${isFocus || isTarget ? '1.5' : '1'}" />
          <text x="0" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace"
                font-size="10" font-weight="${isFocus ? '600' : '500'}"
                fill="${isFocus ? '#f5f4f0' : '#121214'}">${escapeHtml(item.text)}</text>
          <text x="0" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace"
                font-size="8.4" fill="${isBadhaNode ? '#7a1c1c' : '#38383d'}">${subText}</text>
        </g>
      `;
    })
    .join('');

  // Bottom 3-Gate Status Boxes + Epistemic Proposition Slot Box
  const g1State = isolatedMode ? 'OFF' : t < 0.25 ? 'HOOKS' : 'BOUND';
  const g2State = isolatedMode
    ? '—'
    : t < 0.48
      ? 'WAIT'
      : anyViolated
        ? 'BĀDHA (0)'
        : 'YOGYA (1)';
  const g3State = isolatedMode
    ? '—'
    : t < 0.48
      ? 'WAIT'
      : asattiBroken
        ? 'BROKEN'
        : 'SANNIDHI';

  const g2Bad = t >= 0.48 && anyViolated;
  const g3Bad = t >= 0.48 && asattiBroken;

  const partners = tok.akanksaEdges.map(e => example.tokens[e.to].text).join(', ');
  let propLine1 = '';
  let propLine2 = '';
  let propBad = false;

  if (isolatedMode) {
    propLine1 = `Kevala-Padārtha Baseline (Abhihitānvaya): "${tok.text}" treated as unlinked atom.`;
    propLine2 = `Anvitābhidhāna rejects isolated meaning: ⟦${tok.text}⟧_isolated = ∅.`;
  } else if (t < 0.25) {
    propLine1 = `01 · Sāmānya-Anvaya (Pre-Utterance Śakti):`;
    propLine2 = `⟦${tok.text}⟧ = λP_yogya. Svārtha(${tok.text}) ∧ Anvaya([ ___ ], ${tok.text})`;
  } else if (t < 0.50) {
    propLine1 = `02 · Ākāṅkṣā Probing (Syntactic Expectancy):`;
    propLine2 = `Searching vākya for compatible kāraka fillers → [${partners}]`;
  } else if (t < 0.75) {
    if (gateFailed) {
      propBad = true;
      propLine1 = `03 · Epistemic Gate Veto (Ayogyatā / Asannidhi):`;
      propLine2 = `Contradiction detected — relational binding blocked (epistemic weight = 0).`;
    } else {
      propLine1 = `03 · Tri-Gate Verified (Ākāṅkṣā ∧ Yogyatā ∧ Āsatti = 1):`;
      propLine2 = `Co-words [${partners}] satisfy ontological fitness & contiguity.`;
    }
  } else {
    if (gateFailed) {
      propBad = true;
      propLine1 = `04 · ⊥ AŚĀBDABODHA (Proposition Rejected — Hard Divergence):`;
      propLine2 = `Softmax forces ∑α=1.00; Mīmāṃsā outputs hard 0 (bādha veto).`;
    } else {
      propLine1 = `04 · Viśeṣānvaya Crystallized (Unified Śābdabodha):`;
      propLine2 = `"${tok.text}" bound directly to [${partners}] in vākyārtha.`;
    }
  }

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Animated Anvitabhidhana Sabdabodha trace for ${escapeHtml(tok.text)}">
      ${openHooks}
      ${arcs}
      ${nodes}
      <line x1="12" y1="116" x2="${width - 12}" y2="116" stroke="rgba(18,18,20,0.14)" stroke-width="1" />

      <g transform="translate(16, 126)">
        <rect x="0" y="0" width="154" height="32" rx="4" fill="${t >= 0.25 && !isolatedMode ? '#121214' : '#ffffff'}" stroke="#121214" stroke-width="1" />
        <text x="10" y="13" font-family="JetBrains Mono, monospace" font-size="8.2" fill="${t >= 0.25 && !isolatedMode ? '#f5f4f0' : '#38383d'}">1. Ākāṅkṣā</text>
        <text x="10" y="25" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="${t >= 0.25 && !isolatedMode ? '#ffffff' : '#121214'}">${g1State}</text>

        <rect x="167" y="0" width="154" height="32" rx="4"
              fill="${g2Bad ? '#f9ebeb' : t >= 0.5 && !isolatedMode ? '#121214' : '#ffffff'}"
              stroke="${g2Bad ? '#7a1c1c' : '#121214'}" stroke-width="1" />
        <text x="177" y="13" font-family="JetBrains Mono, monospace" font-size="8.2"
              fill="${g2Bad ? '#7a1c1c' : t >= 0.5 && !isolatedMode ? '#f5f4f0' : '#38383d'}">2. Yogyatā</text>
        <text x="177" y="25" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600"
              fill="${g2Bad ? '#7a1c1c' : t >= 0.5 && !isolatedMode ? '#ffffff' : '#121214'}">${g2State}</text>

        <rect x="334" y="0" width="154" height="32" rx="4"
              fill="${g3Bad ? '#f9ebeb' : t >= 0.5 && !isolatedMode ? '#121214' : '#ffffff'}"
              stroke="${g3Bad ? '#7a1c1c' : '#121214'}" stroke-width="1" />
        <text x="344" y="13" font-family="JetBrains Mono, monospace" font-size="8.2"
              fill="${g3Bad ? '#7a1c1c' : t >= 0.5 && !isolatedMode ? '#f5f4f0' : '#38383d'}">3. Āsatti</text>
        <text x="344" y="25" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600"
              fill="${g3Bad ? '#7a1c1c' : t >= 0.5 && !isolatedMode ? '#ffffff' : '#121214'}">${g3State}</text>
      </g>

      <rect x="16" y="168" width="488" height="56" rx="5"
            fill="${propBad ? '#f9ebeb' : '#f5f3ed'}"
            stroke="${propBad ? '#7a1c1c' : 'rgba(18,18,20,0.2)'}" stroke-width="1" />
      <text x="26" y="188" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600"
            fill="${propBad ? '#7a1c1c' : '#121214'}">${escapeHtml(propLine1)}</text>
      <text x="26" y="208" font-family="JetBrains Mono, monospace" font-size="8.8"
            fill="${propBad ? '#7a1c1c' : '#38383d'}">${escapeHtml(propLine2.slice(0, 74))}</text>
    </svg>
  `;
}

function updateAnimationFrame() {
  const ex = EXAMPLES[state.exampleIdx];
  if (!cachedAnalysis || !cachedProj2d) {
    cachedAnalysis = computeAttentionAnalysis(ex, state);
    cachedProj2d = projectVectors2D(cachedAnalysis.V, cachedAnalysis.contextVectors);
  }

  const t = clamp01(state.animProgress);
  const phase = Math.min(3, Math.floor(t * 4));
  const focusIdx = Math.min(state.focusIdx, ex.tokens.length - 1);
  const tok = ex.tokens[focusIdx];
  const anyViolated = ex.tokens.some(item => item.yogyataStatus === 'violated');
  const asattiBroken = state.posDecay >= 0.44;
  const gateFailed = state.isolatedMode || anyViolated || asattiBroken;

  els.animScrubber.value = t.toFixed(3);
  els.animTimeVal.textContent = t.toFixed(2);
  els.animPlayBtn.setAttribute('aria-pressed', String(state.animPlaying));
  els.animPlayIcon.textContent = state.animPlaying ? '❚❚' : '▸';
  els.animPlayLabel.textContent = state.animPlaying ? 'Pause' : 'Play';
  els.animSpeedBtn.textContent = `${SPEEDS[state.animSpeedIdx].toFixed(1)}×`;

  document.querySelectorAll('.phase-pill').forEach((pill, idx) => {
    pill.classList.toggle('active', idx === phase);
  });

  const tfLabels = [
    `01 · Static Input: x_${focusIdx + 1} = E["${tok.text}"] + p_${focusIdx + 1}  (unmixed vector)`,
    `02 · Bilinear Probe: s_{${focusIdx + 1},j} = (q_${focusIdx + 1}ᵀ k_j)/√8 − λ|${focusIdx + 1}−j|`,
    `03 · Softmax Simplex: α_{${focusIdx + 1},j} = exp(s/τ)/∑exp  (∑_j α = 1.000)`,
    `04 · Value Mix: z_${focusIdx + 1} = ∑_j α_{${focusIdx + 1},j} v_j  (‖z−v‖₂ = ${cachedAnalysis.contextShifts[focusIdx].toFixed(3)})`
  ];

  const anLabels = [
    `01 · Anvita-Śakti: "${tok.text}" enters with unsaturated yogya-itara hooks`,
    `02 · Ākāṅkṣā: syntactic expectancy probes co-uttered kāraka roles`,
    gateFailed
      ? `03 · Epistemic Gate: BĀDHA VETO — incompatible yogyatā or broken āsatti`
      : `03 · Epistemic Gate: Ākāṅkṣā ∧ Yogyatā ∧ Āsatti verified (= 1)`,
    gateFailed
      ? `04 · ⊥ Aśābdabodha: relational synthesis halted (0 epistemic weight)`
      : `04 · Viśeṣānvaya: unsaturated slots collapse into unified śābdabodha`
  ];

  els.animTfBadge.textContent = `PHASE 0${phase + 1}`;
  els.animTfReadout.textContent = state.isolatedMode
    ? `Isolated Static Regime: α = I_n (zero cross-token mixing; z_${focusIdx + 1} = v_${focusIdx + 1})`
    : tfLabels[phase];

  const showAnError = phase >= 2 && gateFailed && !state.isolatedMode;
  els.animAnBadge.textContent = showAnError ? 'VETOED (⊥)' : `PHASE 0${phase + 1}`;
  els.animAnBadge.classList.toggle('invalid', showAnError);
  els.animAnReadout.textContent = state.isolatedMode
    ? `Isolated Abhihita Baseline: "${tok.text}" held unlinked (rejected by Anvitābhidhāna)`
    : anLabels[phase];
  els.animAnReadout.classList.toggle('invalid', showAnError);

  els.animTfSvg.innerHTML = renderAnimatedTransformerSvg(
    ex,
    cachedAnalysis,
    cachedProj2d,
    focusIdx,
    t,
    state.isolatedMode
  );
  els.animAnSvg.innerHTML = renderAnimatedAnvitaSvg(
    ex,
    focusIdx,
    t,
    state.posDecay,
    state.isolatedMode
  );
}

// Smooth 60fps animation loop with visibility awareness
const CYCLE_DURATION_MS = 8800;
let lastFrameTime = performance.now();
let deckVisible = true;

if (typeof IntersectionObserver !== 'undefined' && els.animDeck) {
  const io = new IntersectionObserver(
    entries => {
      deckVisible = entries.some(e => e.isIntersecting);
    },
    { threshold: 0.05 }
  );
  io.observe(els.animDeck);
}

function tickAnimation(now) {
  const dt = Math.min(80, Math.max(0, now - lastFrameTime));
  lastFrameTime = now;

  if (state.animPlaying && deckVisible && !document.hidden) {
    const speed = SPEEDS[state.animSpeedIdx];
    state.animProgress = (state.animProgress + (dt * speed) / CYCLE_DURATION_MS) % 1;
    updateAnimationFrame();
  }
  requestAnimationFrame(tickAnimation);
}
requestAnimationFrame(tickAnimation);

// Event Listeners
els.presetTabs.addEventListener('click', e => {
  const btn = e.target.closest('[data-example-idx]');
  if (!btn) return;
  const idx = Number(btn.dataset.exampleIdx);
  state.exampleIdx = idx;
  state.focusIdx = EXAMPLES[idx].defaultFocus;
  state.animProgress = 0.04;
  updateUI();
});

els.animDeck.addEventListener('pointerdown', e => {
  const tokEl = e.target.closest('[data-tok-idx]');
  if (tokEl) {
    state.focusIdx = Number(tokEl.dataset.tokIdx);
    updateUI();
  }
});

document.addEventListener('click', e => {
  if (els.animDeck.contains(e.target) && e.target.closest('[data-tok-idx]')) return;
  const tokEl = e.target.closest('[data-tok-idx]');
  if (tokEl) {
    state.focusIdx = Number(tokEl.dataset.tokIdx);
    updateUI();
    return;
  }
  const cellEl = e.target.closest('[data-row]');
  if (cellEl) {
    state.focusIdx = Number(cellEl.dataset.row);
    updateUI();
  }
});

els.animPlayBtn.addEventListener('click', () => {
  state.animPlaying = !state.animPlaying;
  lastFrameTime = performance.now();
  updateAnimationFrame();
});

els.animStepBtn.addEventListener('click', () => {
  state.animPlaying = false;
  const nextPhase = (Math.floor(state.animProgress * 4) + 1) % 4;
  state.animProgress = nextPhase * 0.25 + 0.14;
  updateAnimationFrame();
});

els.animSpeedBtn.addEventListener('click', () => {
  state.animSpeedIdx = (state.animSpeedIdx + 1) % SPEEDS.length;
  updateAnimationFrame();
});

document.querySelectorAll('.phase-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    state.animPlaying = false;
    const p = Number(pill.dataset.phase) || 0;
    state.animProgress = p * 0.25 + 0.16;
    updateAnimationFrame();
  });
});

els.animScrubber.addEventListener('input', e => {
  state.animPlaying = false;
  state.animProgress = clamp01(Number(e.target.value));
  updateAnimationFrame();
});

els.tempSlider.addEventListener('input', e => {
  state.temperature = Number(e.target.value);
  updateUI();
});

els.posSlider.addEventListener('input', e => {
  state.posDecay = Number(e.target.value);
  updateUI();
});

els.btnContextual.addEventListener('click', () => {
  state.isolatedMode = false;
  updateUI();
});

els.btnIsolated.addEventListener('click', () => {
  state.isolatedMode = true;
  updateUI();
});

document.querySelectorAll('.m-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    state.mobilePane = tab.dataset.pane;
    document.querySelectorAll('.m-tab').forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    els.animDeck.setAttribute('data-view', state.mobilePane);
    els.workbench.setAttribute('data-view', state.mobilePane);
  });
});

// Programmatic Agent / WebMCP API
const agentApi = {
  getState() {
    const ex = EXAMPLES[state.exampleIdx];
    const analysis = computeAttentionAnalysis(ex, state);
    return {
      sentence: ex.sentence,
      focusToken: ex.tokens[state.focusIdx].text,
      temperature: state.temperature,
      posDecay: state.posDecay,
      isolatedMode: state.isolatedMode,
      animPlaying: state.animPlaying,
      animProgress: Number(state.animProgress.toFixed(3)),
      animPhase: Math.min(3, Math.floor(state.animProgress * 4)) + 1,
      attentionWeights: analysis.weights[state.focusIdx].map(n => Number(n.toFixed(4))),
      entropyBits: Number(analysis.entropies[state.focusIdx].toFixed(3)),
      yogyataStatus: ex.tokens[state.focusIdx].yogyataStatus
    };
  },
  selectExample(arg = 0) {
    const opts = typeof arg === 'object' && arg !== null ? arg : { idOrIndex: arg };
    const { idOrIndex = 0, focusIdx } = opts;
    const idx =
      typeof idOrIndex === 'string'
        ? Math.max(0, EXAMPLES.findIndex(e => e.id === idOrIndex))
        : Math.max(0, Math.min(EXAMPLES.length - 1, Number(idOrIndex) || 0));
    state.exampleIdx = idx;
    state.focusIdx = typeof focusIdx === 'number' ? focusIdx : EXAMPLES[idx].defaultFocus;
    updateUI();
    return agentApi.getState();
  },
  setParams({ temperature, posDecay, isolatedMode, focusIdx } = {}) {
    if (typeof temperature === 'number') state.temperature = Math.max(0.25, Math.min(2.0, temperature));
    if (typeof posDecay === 'number') state.posDecay = Math.max(0, Math.min(0.5, posDecay));
    if (typeof isolatedMode === 'boolean') state.isolatedMode = isolatedMode;
    if (typeof focusIdx === 'number') state.focusIdx = focusIdx;
    updateUI();
    return agentApi.getState();
  },
  setAnimation({ playing, progress, speedIdx } = {}) {
    if (typeof playing === 'boolean') state.animPlaying = playing;
    if (typeof progress === 'number') state.animProgress = clamp01(progress);
    if (typeof speedIdx === 'number') state.animSpeedIdx = Math.max(0, Math.min(SPEEDS.length - 1, speedIdx));
    updateAnimationFrame();
    return agentApi.getState();
  }
};

window.anvitaAgent = agentApi;

/** WebMCP has lived in three places. The tool object carries both the flat and the nested description. */
function registerTool({ name, readOnly, execute, ...words }) {
  const at = window.toolManager ?? document.modelContext ?? navigator.modelContext;
  if (!at?.registerTool) return;
  const failed = (e) => console.warn(`WebMCP: ${name} was not registered`, e);
  try {
    Promise.resolve(at.registerTool({
      name,
      ...words,
      annotations: { readOnlyHint: readOnly },
      naturalLanguageProperties: { ...words, annotations: { effectHint: readOnly ? 'none' : 'modifies' } },
      execute: async (input) => execute(input ?? {})
    })).catch(failed);
  } catch (e) { failed(e); }
}

registerTool({
  name: 'inspect_anvita_attention',
  title: 'Inspect a sentence',
  readOnly: false,
  description: 'Compare Transformer scaled dot-product attention weights and Mimamsa Anvitabhidhana Sabdabodha gates for a diagnostic sentence.',
  inputSchema: {
    type: 'object',
    properties: {
      idOrIndex: { type: 'string', description: 'Example id: microphone | mimamsa_cow | polysemy | agnina_sincati' },
      focusIdx: { type: 'number', description: '0-based token index' },
      temperature: { type: 'number', description: 'Softmax temperature [0.25, 2.0]' },
      isolatedMode: { type: 'boolean', description: 'Toggle static isolated baseline' }
    }
  },
  outputSchema: { type: 'object' },
  execute: async args => {
    if (args?.idOrIndex !== undefined) agentApi.selectExample(args);
    return agentApi.setParams(args || {});
  }
});

renderStaticSections();
updateUI();
