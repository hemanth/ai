// Science-baked computational model comparing:
// 1. Transformer Scaled Dot-Product Self-Attention (Vaswani et al., 2017)
//    q_i = W_Q x_i, k_j = W_K x_j, v_j = W_V x_j (d_k = 8)
//    s_{ij} = (q_i^T k_j) / sqrt(d_k) - lambda_pos * |i - j|
//    alpha_{ij} = softmax_j(s_{ij} / tau),  z_i = sum_j alpha_{ij} v_j
//
// 2. Prabhakara Purva-Mimamsa & Vedanta Anvitabhidhana-vada
//    "sarvesam padanam yogyetaranvita-svarthesu saktih"
//    Discrete relational Sabdabodha gate: Akanksa ^ Yogyata ^ Asatti -> Visesanvaya

export const D_K = 8;
export const SQRT_DK = Math.sqrt(D_K);

// Feature basis for d_model = 8:
// [0] action_verb (kriya)
// [1] patient_object (karma)
// [2] spatial_locus (adhikarana / deixis)
// [3] determiner_specifier
// [4] instrument_means (karana)
// [5] qualifier_attribute (visesana)
// [6] finance_institution_sense
// [7] liquid_fire_conflict_axis (+1 = aqueous/irrigable, -1 = combustive/incompatible)

// Explicit 8x8 Query, Key, Value projection matrices where:
//   W_K projects each token onto its clean syntactic/semantic Key channels,
//   W_Q[target_channel][source_channel] maps a query token's grammatical/semantic
//   features onto the complementary partner channels it seeks (e.g. Karma <-> Kriya,
//   Visesana -> Visesya, Karana -> Kriya, Det -> Head Noun, Domain <-> Domain).
export const W_Q = [
  // src: [0:verb, 1:obj,  2:loc,  3:det,  4:inst, 5:adj,  6:fin,  7:med]
  [0.20, 1.90, 1.65, 0.10, 1.75, 0.15, 0.25, 0.20], // target 0: seeks governing action_verb (kriya)
  [1.80, 0.10, 0.95, 1.75, 0.85, 1.80, 0.25, 0.15], // target 1: seeks patient_object / head nominal
  [1.35, 1.15, 0.18, 0.10, 0.20, 0.05, 0.00, 0.00], // target 2: seeks spatial_locus (adhikarana)
  [0.10, 0.85, 0.10, 0.15, 0.10, 0.15, 0.00, 0.00], // target 3: seeks determiner_specifier
  [1.35, 0.45, 0.15, 0.05, 0.18, 0.05, 0.00, 0.35], // target 4: seeks instrument_means (karana)
  [0.25, 1.15, 0.05, 0.25, 0.10, 0.18, 0.10, 0.00], // target 5: seeks qualifier_attribute (visesana)
  [0.20, 0.20, 0.00, 0.00, 0.00, 0.10, 1.35, 0.00], // target 6: seeks financial domain coherence
  [0.15, 0.15, 0.00, 0.00, 0.25, 0.00, 0.00, 0.85]  // target 7: seeks physical medium compatibility
];

export const W_K = [
  [1.45, 0.05, 0.05, 0.00, 0.05, 0.00, 0.00, 0.05],
  [0.05, 1.45, 0.05, 0.05, 0.05, 0.08, 0.00, 0.05],
  [0.05, 0.05, 1.45, 0.00, 0.00, 0.00, 0.00, 0.00],
  [0.00, 0.05, 0.00, 1.35, 0.00, 0.05, 0.00, 0.00],
  [0.05, 0.05, 0.00, 0.00, 1.45, 0.00, 0.00, 0.05],
  [0.00, 0.08, 0.00, 0.05, 0.00, 1.45, 0.00, 0.00],
  [0.05, 0.05, 0.00, 0.00, 0.00, 0.00, 1.35, 0.00],
  [0.05, 0.05, 0.00, 0.00, 0.05, 0.00, 0.00, 0.90]
];

export const W_V = [
  [1.00, 0.12, 0.08, 0.00, 0.10, 0.05, 0.00, 0.00],
  [0.10, 1.00, 0.08, 0.05, 0.05, 0.12, 0.00, 0.00],
  [0.08, 0.08, 1.00, 0.00, 0.00, 0.00, 0.00, 0.00],
  [0.00, 0.15, 0.00, 0.85, 0.00, 0.05, 0.00, 0.00],
  [0.12, 0.08, 0.00, 0.00, 1.00, 0.00, 0.00, 0.00],
  [0.05, 0.15, 0.00, 0.00, 0.00, 1.00, 0.00, 0.00],
  [0.00, 0.05, 0.00, 0.00, 0.00, 0.00, 1.10, 0.00],
  [0.00, 0.05, 0.00, 0.00, 0.05, 0.00, 0.00, 1.10]
];

export const EXAMPLES = [
  {
    id: 'microphone',
    label: 'Video Example · Deictic Action',
    sentence: 'Bring the microphone here',
    sourceTag: '@prathoshap clip (01:02)',
    summary:
      'Dr. Prathosh’s exact example: "microphone" never denotes an isolated standalone entity; its sakti already embeds expectancy for an action ("Bring") and deictic locus ("here").',
    defaultFocus: 2,
    tokens: [
      {
        text: 'Bring',
        role: 'Kriya (Injunctive Verb)',
        vec: [1.35, 0.15, 0.20, 0.00, 0.15, 0.00, 0.00, 0.10],
        samanya: 'λx λl. ImperativeTransfer(agent=hearer, karma=x, adhikarana=l)',
        visesa: 'Injunctive transfer event bound specifically to karma="microphone" and destination="here".',
        akanksaEdges: [
          { to: 2, relation: 'karma-akanksa (expects movable object)' },
          { to: 3, relation: 'adhikarana-akanksa (expects spatial target)' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Physical transfer is ontologically compatible with a portable object ("microphone") and proximal locus ("here").'
      },
      {
        text: 'the',
        role: 'Nirdesa (Definite Specifier)',
        vec: [0.05, 0.25, 0.05, 1.25, 0.00, 0.35, 0.00, 0.00],
        samanya: 'ιx. DefiniteSalientReferent(head=x)',
        visesa: 'Anchors discourse-salient perceptual instance of "microphone" in shared speaker-hearer context.',
        akanksaEdges: [
          { to: 2, relation: 'visesya-akanksa (requires nominal head)' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Countable concrete artifact satisfies definite individuation.'
      },
      {
        text: 'microphone',
        role: 'Karma (Object Pada)',
        vec: [0.22, 1.40, 0.25, 0.30, 0.20, 0.15, 0.00, 0.10],
        samanya: 'λP. AcousticTransducer(m) ∧ YogyaItaraAnvita(P, m)  [never isolated kevala-padartha]',
        visesa: 'Object-of-bringing-here (anvita-svartha): microphone specifically qua patient of "Bring" directed to "here".',
        akanksaEdges: [
          { to: 0, relation: 'kriya-akanksa (expects governing action)' },
          { to: 1, relation: 'nirdesa-sambandha (individuated by specifier)' },
          { to: 3, relation: 'desa-sambandha (co-bound to target locus)' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Mass ~0.3 kg graspable object satisfies yogya-itara fitness for manual translocation.'
      },
      {
        text: 'here',
        role: 'Adhikarana (Proximal Locus)',
        vec: [0.25, 0.20, 1.38, 0.05, 0.05, 0.05, 0.00, 0.00],
        samanya: 'λe. ProximalLocus(e, speaker_region)',
        visesa: 'Terminal spatial goal of the bringing act involving the microphone.',
        akanksaEdges: [
          { to: 0, relation: 'gatyartha-kriya-akanksa (modifies motion verb)' },
          { to: 2, relation: 'karma-desa-anvaya (locates transferred object)' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Reachable proximal space is compatible with bodily transfer.'
      }
    ]
  },
  {
    id: 'mimamsa_cow',
    label: 'Classical Sastra · Gam Anaya',
    sentence: 'Gam suklam dandena anaya',
    sourceTag: 'Prabhakara Mimamsa Benchmark',
    summary:
      'The canonical Sabdabodha test case ("Bring the white cow with a stick"): case endings (vibhakti) + mutual expectancy bind qualifier, object, instrument, and verb in one unified cognition.',
    defaultFocus: 0,
    tokens: [
      {
        text: 'Gam',
        role: 'Karma · Accusative ("cow")',
        vec: [0.25, 1.42, 0.10, 0.15, 0.20, 0.38, 0.00, 0.15],
        samanya: 'λe λQ. Bovine(g) ∧ Karma(e, g) ∧ Qualifier(Q, g)',
        visesa: 'Cow specifically qualified by whiteness ("suklam") and serving as patient of driving-bringing ("anaya").',
        akanksaEdges: [
          { to: 3, relation: 'kriya-akanksa (accusative -am seeks transitive verb)' },
          { to: 1, relation: 'visesana-anvaya (co-referential accusative qualifier)' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Animate mobile quadruped is semantically fit (yogya) to be guided and qualified by color.'
      },
      {
        text: 'suklam',
        role: 'Visesana · Qualifier ("white")',
        vec: [0.10, 0.48, 0.00, 0.10, 0.05, 1.38, 0.00, 0.10],
        samanya: 'λx. WhiteQuality(x) ∧ SamaVibhakti(x)',
        visesa: 'Whiteness inhering specifically in the cow being brought (samanadhikaranya).',
        akanksaEdges: [
          { to: 0, relation: 'visesya-akanksa (quality requires substance bearer "Gam")' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Visible surface substance possesses color fitness (rupa-yogyata).'
      },
      {
        text: 'dandena',
        role: 'Karana · Instrumental ("by stick")',
        vec: [0.32, 0.22, 0.05, 0.05, 1.40, 0.10, 0.00, 0.15],
        samanya: 'λe. Stick(d) ∧ Karana(e, d)',
        visesa: 'Instrument of prodding/guiding integrated into the act of bringing the white cow.',
        akanksaEdges: [
          { to: 3, relation: 'kriya-karana-akanksa (instrumental -ena seeks action "anaya")' },
          { to: 0, relation: 'karma-prerana (operates upon patient "Gam")' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Rigid wooden staff has causal efficacy (karana-yogyata) in herding cattle.'
      },
      {
        text: 'anaya',
        role: 'Kriya · Imperative ("bring")',
        vec: [1.40, 0.25, 0.20, 0.00, 0.35, 0.05, 0.00, 0.15],
        samanya: 'λx λk. InjunctiveBringing(karma=x, karana=k)',
        visesa: 'Unified injunctive bhavana: accomplish bringing having white-cow as object via stick.',
        akanksaEdges: [
          { to: 0, relation: 'karma-akanksa (fulfilled by "Gam")' },
          { to: 2, relation: 'karana-akanksa (fulfilled by "dandena")' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Action predicate unifies compatible agent, patient, and instrument without contradiction.'
      }
    ]
  },
  {
    id: 'polysemy',
    label: 'Polysemy · Contextual Disambiguation',
    sentence: 'The bank approved the loan',
    sourceTag: 'Homonymy Resolution',
    summary:
      'In static embeddings (Abhihitanvaya-like lookup), "bank" mixes river-shore and financial institution. Both Transformer attention and Anvitabhidhana resolve "bank" via co-occurring "approved" and "loan".',
    defaultFocus: 1,
    tokens: [
      {
        text: 'The',
        role: 'Determiner',
        vec: [0.05, 0.25, 0.00, 1.22, 0.00, 0.20, 0.00, 0.00],
        samanya: 'ιx. DefiniteEntity(x)',
        visesa: 'Individuates the institutional agent "bank".',
        akanksaEdges: [{ to: 1, relation: 'head-noun expectancy' }],
        yogyataStatus: 'valid',
        yogyataNote: 'Compatible with institutional count noun.'
      },
      {
        text: 'bank',
        role: 'Karta · Polysemous Nominal',
        vec: [0.30, 1.10, 0.15, 0.25, 0.00, 0.15, 1.32, 0.00],
        samanya: 'λe. [FinancialInstitution(b) ∨ RiverMargin(b)] ∧ YogyaItara(e, b)',
        visesa: 'Exclusively FinancialInstitution(b) — river-margin sense pruned because only an institution has yogyata to approve a loan.',
        akanksaEdges: [
          { to: 2, relation: 'karta-kriya-anvaya (agent of "approved")' },
          { to: 4, relation: 'artha-sambandha (domain-coupled with "loan")' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Prakarana & yogyata select financial śakti and suppress geographical homonym.'
      },
      {
        text: 'approved',
        role: 'Kriya · Fiduciary Action',
        vec: [1.32, 0.28, 0.00, 0.00, 0.10, 0.00, 1.28, 0.00],
        samanya: 'λa λp. FiduciarySanction(karta=a, karma=p)',
        visesa: 'Institutional authorization linking agent "bank" to credit instrument "loan".',
        akanksaEdges: [
          { to: 1, relation: 'karta-akanksa (requires institutional agent)' },
          { to: 4, relation: 'karma-akanksa (requires sanctionable object)' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Requires juridical/financial agent and credit object — satisfied.'
      },
      {
        text: 'the',
        role: 'Determiner',
        vec: [0.05, 0.25, 0.00, 1.22, 0.00, 0.20, 0.00, 0.00],
        samanya: 'ιy. DefiniteEntity(y)',
        visesa: 'Individuates the specific credit instrument "loan".',
        akanksaEdges: [{ to: 4, relation: 'head-noun expectancy' }],
        yogyataStatus: 'valid',
        yogyataNote: 'Compatible with countable financial contract.'
      },
      {
        text: 'loan',
        role: 'Karma · Financial Object',
        vec: [0.20, 1.25, 0.00, 0.25, 0.00, 0.10, 1.38, 0.00],
        samanya: 'λe. CreditInstrument(l) ∧ Karma(e, l)',
        visesa: 'Credit obligation sanctioned by the bank.',
        akanksaEdges: [
          { to: 2, relation: 'kriya-akanksa (patient of "approved")' },
          { to: 1, relation: 'creditor-anvaya (co-bound to "bank")' }
        ],
        yogyataStatus: 'valid',
        yogyataNote: 'Strong semantic compatibility (q_i^T k_j > 0) reinforces financial subspace.'
      }
    ]
  },
  {
    id: 'agnina_sincati',
    label: 'Divergence Test · "Wet with Fire"',
    sentence: 'Moisten the garden with fire',
    sourceTag: 'Ayogyata vs. Softmax Simplex',
    summary:
      'Classical Mimamsa/Nyaya falsification ("agnina sincati" — moistens with fire): syntactic grammar is intact, so Transformer Softmax MUST still sum to 1.0, whereas Mimamsa Yogyata triggers a hard epistemic veto (badha).',
    defaultFocus: 4,
    tokens: [
      {
        text: 'Moisten',
        role: 'Kriya · Irrigative Action',
        vec: [1.36, 0.20, 0.10, 0.00, 0.38, 0.00, 0.00, 1.25],
        samanya: 'λx λk. WettingAction(karma=x, karana=k)  [requires aqueous karana]',
        visesa: 'BLOCKED (Asabdabodha): syntactic slot filled by "fire", violating physical wetting yogyata.',
        akanksaEdges: [
          { to: 2, relation: 'karma-akanksa ("garden" — satisfied)' },
          { to: 4, relation: 'karana-akanksa ("fire" — syntactically present, ontically contradicted)' }
        ],
        yogyataStatus: 'violated',
        yogyataNote: 'BADHA (Ontic Contradiction): wetting requires liquid medium (+ardrata); fire is desiccating/combustive.'
      },
      {
        text: 'the',
        role: 'Determiner',
        vec: [0.05, 0.25, 0.00, 1.20, 0.00, 0.18, 0.00, 0.00],
        samanya: 'ιx. DefiniteEntity(x)',
        visesa: 'Individuates "garden".',
        akanksaEdges: [{ to: 2, relation: 'head-noun expectancy' }],
        yogyataStatus: 'valid',
        yogyataNote: 'Locally valid specifier.'
      },
      {
        text: 'garden',
        role: 'Karma · Irrigable Patient',
        vec: [0.22, 1.35, 0.25, 0.25, 0.10, 0.10, 0.00, 0.75],
        samanya: 'λe. SoilPlot(g) ∧ Karma(e, g)',
        visesa: 'Locally compatible with "Moisten", but global vakya-artha fails due to incompatible instrument.',
        akanksaEdges: [{ to: 0, relation: 'karma-kriya-anvaya ("Moisten")' }],
        yogyataStatus: 'valid',
        yogyataNote: 'Garden is compatible with moistening, isolating the failure to the instrument edge.'
      },
      {
        text: 'with',
        role: 'Karana-Vibhakti Marker',
        vec: [0.35, 0.15, 0.00, 0.15, 1.15, 0.00, 0.00, 0.00],
        samanya: 'λk λe. InstrumentalLink(e, k)',
        visesa: 'Syntacticallyprojects "fire" into the karana slot of "Moisten".',
        akanksaEdges: [
          { to: 4, relation: 'governed nominal ("fire")' },
          { to: 0, relation: 'attaches instrument to verb ("Moisten")' }
        ],
        yogyataStatus: 'violated',
        yogyataNote: 'Pure syntax permits attachment ("with NP"), exposing why Akanksa alone is insufficient.'
      },
      {
        text: 'fire',
        role: 'Karana · Contradictory Instrument',
        vec: [0.28, 0.20, 0.00, 0.05, 1.32, 0.05, 0.00, -1.35],
        samanya: 'λe. Combustion(f) ∧ ThermalAgent(e, f)',
        visesa: 'AYOGYA (0 epistemic weight): rejected by Yogyata gate despite high syntactic instrument projection.',
        akanksaEdges: [
          { to: 3, relation: 'instrumental marker ("with")' },
          { to: 0, relation: 'attempted karana binding to "Moisten" -> VETOED' }
        ],
        yogyataStatus: 'violated',
        yogyataNote: 'Key Divergence: Softmax(QK^T/√d_k) still sums to 1.0 across the row; Mimamsa Yogyata outputs hard 0 (invalid proposition).'
      }
    ]
  }
];

function matVecMul(M, x) {
  const out = new Array(D_K).fill(0);
  for (let r = 0; r < D_K; r++) {
    let acc = 0;
    for (let c = 0; c < D_K; c++) {
      acc += M[r][c] * x[c];
    }
    out[r] = acc;
  }
  return out;
}

function dot(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

function l2Norm(a) {
  return Math.sqrt(dot(a, a));
}

/**
 * Compute exact Scaled Dot-Product Self-Attention for an example sentence.
 * @param {object} example - Entry from EXAMPLES
 * @param {object} opts - { temperature: number, posDecay: number, isolatedMode: boolean }
 */
export function computeAttentionAnalysis(example, { temperature = 0.75, posDecay = 0.12, isolatedMode = false } = {}) {
  const n = example.tokens.length;
  const tau = Math.max(0.15, Math.min(3.0, temperature));
  const lambda = Math.max(0, Math.min(1.0, posDecay));

  const Q = example.tokens.map(t => matVecMul(W_Q, t.vec));
  const K = example.tokens.map(t => matVecMul(W_K, t.vec));
  const V = example.tokens.map(t => matVecMul(W_V, t.vec));

  const rawScores = [];
  const weights = [];
  const entropies = [];
  const contextVectors = [];
  const contextShifts = [];

  for (let i = 0; i < n; i++) {
    if (isolatedMode) {
      // Abhihitanvaya / Static Word2Vec baseline: diagonal identity matrix (zero cross-token attention)
      const rowScores = Array.from({ length: n }, (_, j) => (i === j ? 1 : -Infinity));
      const rowWeights = Array.from({ length: n }, (_, j) => (i === j ? 1 : 0));
      rawScores.push(rowScores);
      weights.push(rowWeights);
      entropies.push(0);
      contextVectors.push([...V[i]]);
      contextShifts.push(0);
      continue;
    }

    const rowScores = [];
    let maxLogit = -Infinity;
    for (let j = 0; j < n; j++) {
      const scaledDot = dot(Q[i], K[j]) / SQRT_DK;
      const distPenalty = lambda * Math.abs(i - j);
      const s = scaledDot - distPenalty;
      rowScores.push(s);
      if (s / tau > maxLogit) maxLogit = s / tau;
    }

    const exps = rowScores.map(s => Math.exp(s / tau - maxLogit));
    const sumExp = exps.reduce((a, b) => a + b, 0) || 1;
    const rowWeights = exps.map(e => e / sumExp);

    // Shannon entropy in bits: H(alpha_i) = -sum_j alpha_{ij} log2(alpha_{ij})
    let H = 0;
    for (let j = 0; j < n; j++) {
      const p = rowWeights[j];
      if (p > 1e-9) H -= p * Math.log2(p);
    }

    // Contextualized output vector z_i = sum_j alpha_{ij} v_j
    const z = new Array(D_K).fill(0);
    for (let j = 0; j < n; j++) {
      for (let d = 0; d < D_K; d++) {
        z[d] += rowWeights[j] * V[j][d];
      }
    }

    // L2 displacement from isolated self-value ||z_i - v_i||_2
    const diff = z.map((val, d) => val - V[i][d]);
    const shift = l2Norm(diff);

    rawScores.push(rowScores);
    weights.push(rowWeights);
    entropies.push(H);
    contextVectors.push(z);
    contextShifts.push(shift);
  }

  return {
    n,
    Q,
    K,
    V,
    rawScores,
    weights,
    entropies,
    contextVectors,
    contextShifts,
    maxPossibleEntropy: Math.log2(n)
  };
}

/**
 * Linear 2D projection P: R^8 -> R^2 preserving convex combinations:
 * P(sum_j alpha_{ij} v_j) === sum_j alpha_{ij} P(v_j).
 * Normalized to [0, 1]^2 bounding box with margin for clean SVG plotting.
 */
export function projectVectors2D(V, contextVectors) {
  const projectRaw = u => [
    0.90 * u[0] - 0.65 * u[1] + 0.55 * u[4] + 0.45 * u[6] + 0.20 * u[2],
    0.80 * u[2] - 0.60 * u[3] + 0.70 * u[5] + 0.65 * u[7] + 0.30 * u[1]
  ];

  const rawV = V.map(projectRaw);
  const rawZ = contextVectors.map(projectRaw);
  const all = [...rawV, ...rawZ];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of all) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  const spanX = Math.max(0.35, maxX - minX);
  const spanY = Math.max(0.35, maxY - minY);

  const norm = ([x, y]) => [
    (x - minX) / spanX,
    1 - (y - minY) / spanY
  ];

  return {
    v2d: rawV.map(norm),
    z2d: rawZ.map(norm)
  };
}

export const COMPARISON_ROWS = [
  {
    axis: '01 · Semantic Primitive',
    transformerTitle: 'Dense Embedding Vector x_i ∈ ℝ^d',
    transformerMath: 'x_i = E[w_i] + p_i',
    transformerDetail:
      'Starts as a continuous vector in ℝ^d indexed from vocabulary table E ∈ ℝ^{|V|×d}, carrying statistical co-occurrence priors before layer-1 mixing.',
    anvitaTitle: 'Anvita-Śakti (Relational Word-Potency)',
    anvitaMath: '⟦pada_i⟧ = λy_{yogya}. Svārtha(x) ∧ Anvaya(x, y)',
    anvitaDetail:
      'A word never signifies a standalone atom (kevala-padārtha). Its primary denotative power (abhidhā-śakti) inherently contains unsaturated slots for compatible co-words.'
  },
  {
    axis: '02 · Contextual Binding Operator',
    transformerTitle: 'Scaled Dot-Product Self-Attention',
    transformerMath: 'z_i = ∑_j softmax_j( (W_Q x_i)ᵀ(W_K x_j) / √d_k ) W_V x_j',
    transformerDetail:
      'Bilinear compatibility between learned Query and Key subspaces projects every token into a convex combination of Value vectors across all positions j ∈ [1..n].',
    anvitaTitle: 'Vākya-Prayoga → Viśeṣānvaya',
    anvitaMath: 'Prayoga(p_1..p_n) ∧ Ākāṅkṣā ∧ Yogyatā ∧ Āsatti ⇒ Viśeṣānvaya',
    anvitaDetail:
      'When uttered together in a sentence, general expectancy (sāmānya-anvaya) collapses into specific relational meaning (viśeṣānvaya) across compatible kāraka roles.'
  },
  {
    axis: '03 · Compatibility & Incompatibility',
    transformerTitle: 'Row-Stochastic Softmax Simplex',
    transformerMath: 'α_{ij} > 0,   ∑_{j=1}^n α_{ij} = 1   (cannot sum to 0)',
    transformerDetail:
      'Because softmax normalizes onto the probability simplex Δ^{n-1}, even semantically contradictory sentences ("moisten with fire") receive ∑ α_{ij} = 1 unless sink tokens absorb mass.',
    anvitaTitle: 'Yogyatā Epistemic Gate (Hard Bādha Veto)',
    anvitaMath: 'Yogyatā(moisten, fire) = 0  ⇒  Aśābdabodha (⊥)',
    anvitaDetail:
      'Semantic fitness is a strict validity condition. If an instrument contradicts the action’s physical preconditions (agninā siñcati), relational binding halts rather than hallucinating coherence.'
  },
  {
    axis: '04 · Locality & Word Order',
    transformerTitle: 'Positional Encodings (RoPE / ALiBi)',
    transformerMath: 'q_iᵀ R_{j-i} k_j   or   s_{ij} - m·|i - j|',
    transformerDetail:
      'Pure dot-product attention is permutation-equivariant; relative rotary phase R_{j-i} or linear distance penalties inject sequence order and local contiguity.',
    anvitaTitle: 'Āsatti / Sannidhi (Temporal Contiguity)',
    anvitaMath: '|t(p_i) - t(p_j)| ≤ Δ_sannidhi',
    anvitaDetail:
      'Words spoken hours apart ("Bring..." in the morning, "...the cow" at dusk) fail contiguity (āsatti) and cannot bind, even in inflection-rich free-word-order Sanskrit.'
  },
  {
    axis: '05 · Parameterization & Complexity',
    transformerTitle: 'Gradient-Learned Projections · O(n² d)',
    transformerMath: 'min_Θ  -∑_t log P_Θ(x_t | x_{<t}),   FLOPs = O(n² d + n d²)',
    transformerDetail:
      'Billions of continuous weights Θ = {W_Q, W_K, W_V, W_O, MLP} optimized end-to-end via AdamW on next-token cross-entropy over massive corpora.',
    anvitaTitle: 'Non-Parametric Normative Hermeneutics',
    anvitaMath: '0 learned weights · Discrete Kāraka-Vibhakti Graph',
    anvitaDetail:
      'Zero gradient training or matrix multiplication. Operates as an analytical theory of human linguistic comprehension and legal-ritual text interpretation (Pramāṇa-śāstra).'
  },
  {
    axis: '06 · Mūla-Uddeśa (Primary Purpose)',
    transformerTitle: 'Conditional Sequence Modeling & Generation',
    transformerMath: 'x̂_{t+1} ~ P_Θ(· | x_1, …, x_t)',
    transformerDetail:
      'Engineered to compress world text statistics into scalable parallel GPU kernels for translation, reasoning, code synthesis, and multimodal generation.',
    anvitaTitle: 'Śābdabodha & Pramāṇa Epistemology',
    transformerMath: 'Śabda-Pramāṇa → Valid Injunctive Cognition',
    anvitaDetail:
      'As Dr. Prathosh emphasizes (02:02–02:53), Śāstras were never trying to invent GPU algorithms; the parallel is an incidental structural convergence on how relational meaning works.'
  }
];

export const VIDEO_TIMELINE = [
  {
    time: '00:00 – 00:34',
    title: 'The 2017–18 Attention Inflection Point',
    claim:
      'Identifies Scaled Dot-Product Self-Attention (Vaswani et al., 2017) as the algorithmic workhorse behind post-2018 Large Language Models.',
    technicalNote:
      'Replaced sequential RNN bottlenecks (O(n) serial steps) with parallel O(1)-depth all-pairs token interaction QKᵀ/√d_k.'
  },
  {
    time: '00:34 – 01:28',
    title: 'Anvitābhidhāna-vāda & The "Microphone" Proof',
    claim:
      'Quotes "sarveṣāṃ padānāṃ yogyetarānvita-svārtheṣu śaktiḥ": in "Bring the microphone here", "microphone" never denotes a disconnected object in vacuum.',
    technicalNote:
      'Contrasts Prābhākara Anvitābhidhāna (context-first relational denotation) against Bhāṭṭa/Nyāya Abhihitānvaya (isolated lexical lookup followed by post-hoc composition).'
  },
  {
    time: '01:28 – 02:02',
    title: 'Vākya-Prayoga → Viśeṣānvaya ≈ Attention Matrix',
    claim:
      'Maps sentence utterance (vākye prayukte) where specific inter-word nexus (viśeṣānvaya) is ascribed across compatible words to computing pairwise token attention weights.',
    technicalNote:
      'Every token i queries all tokens j ∈ [1..n] to resolve its context-specific vector z_i = ∑_j α_{ij} v_j rather than retaining a static embedding.'
  },
  {
    time: '02:02 – 02:53',
    title: 'Scientific Caveat: Incidental Convergence ≠ Mūla-Uddeśa',
    claim:
      'Directly addresses "If you knew Anvitābhidhāna-vāda, why didn’t you invent Attention?": algorithmic AI is NOT the mūla-uddeśa (primary aim) of Śāstra.',
    technicalNote:
      'Distinguishes structural isomorphism in philosophy of language from parameterized differentiable optimization, warning against retrospective "everything was in the Śāstras" claims.'
  }
];
