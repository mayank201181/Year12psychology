/* Scene 3: 1.3 Surveys, Sampling & Measurement.
   Covers Class Practical 2 (Surveys: Likert/closed vs open, 4 survey biases, back-translation),
   5 sampling methods + Response Rate & Attrition formulas, Random Sampling vs Random Allocation,
   Stratified Sampling worked math (400 -> 140/260 -> n=80 -> 28 & 52),
   Showpiece: Dartboard Reliability vs Validity 2x2 Target Grid + Hat-Size Intelligence (~99% reliable, 0% valid),
   4 Validity types + Open Science Collaboration (2015) (<40% of 100), and HL p<0.05 vs Cohen's d effect size. */
scene('surveys', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('method'); d.who('schema'); d.who('maya12'); d.who('synapse');

  // 1. Survey Question Design & 4 Biases ('questions')
  const qG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, qG);
  T(qG, 0, -184, 'CLASS PRACTICAL 2 · SURVEYS & QUESTIONNAIRES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Closed vs Open top bar
  E('rect', { x: -328, y: -152, width: 316, height: 80, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, qG);
  T(qG, -170, -120, 'CLOSED (5-point Likert 1–5)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(qG, -170, -90, 'Fast quantitative stats; rigid nuance', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: 12, y: -152, width: 316, height: 80, rx: 12, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, qG);
  T(qG, 170, -120, 'OPEN-ENDED ITEMS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(qG, 170, -90, 'Richer qualitative why; slower coding', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  T(qG, 0, -40, 'FOUR SURVEY BIASES TO ELIMINATE:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const bRows = [
    ['Leading / Loaded', '"Don\'t you agree music clearly helps…?"', -168, 22],
    ['Double-Barrelled', '2 issues in 1 ("enjoy lectures & easy book?")', 168, 22],
    ['Social Desirability', 'Answering to look admirable on sensitive items', -168, 114],
    ['Acquiescence', '"Yea-saying" → fix with **reverse-scored** items', 168, 114],
  ].map(([hd, desc, cx, cy]) => {
    const bg = G(qG); tr(bg, cx, cy);
    E('rect', { x: -156, y: -38, width: 312, height: 76, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#F87171', 'stroke-width': 2.2 }, bg);
    T(bg, 0, -10, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(bg, 0, 18, desc, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
    return bg;
  });
  T(qG, 0, 196, 'Cross-cultural fix: independent **back-translation** protects construct validity!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', boldFill: '#FFE45C', font: FB });

  // 2. Five Sampling Methods + Response & Attrition Formulas ('sampling')
  const samG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, samG);
  T(samG, 0, -184, 'FIVE SAMPLING TECHNIQUES & DATA RATES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sList = [
    ['RANDOM', 'Equal independent chance from full sampling frame', '#56D69B', -126],
    ['STRATIFIED', 'Proportional random draw from key subgroups (strata)', '#38BDF8', -72],
    ['CONVENIENCE', 'Whoever is available — fast for practicals, WEIRD bias', '#FB923C', -18],
    ['SNOWBALL', 'Participants recruit peers — hard-to-reach groups', '#C084FC', 36],
    ['PURPOSIVE', 'Deliberately selected for specific lived experience', '#F472B6', 90],
  ].map(([nm, desc, col, yy]) => {
    const rg = G(samG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -22, width: 656, height: 44, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -312, 6, nm, { size: 15.5, weight: 800, fill: col });
    T(rg, -162, 5, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  E('rect', { x: -328, y: 128, width: 320, height: 74, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, samG);
  T(samG, -168, 156, 'Response Rate (%)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(samG, -168, 184, '(Completed ÷ Distributed) × 100', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 8, y: 128, width: 320, height: 74, rx: 12, fill: 'rgba(248,113,113,0.14)', stroke: '#F87171', 'stroke-width': 2.2 }, samG);
  T(samG, 168, 156, 'Attrition / Dropout (%)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(samG, 168, 184, '((N_start − N_end) ÷ N_start) × 100', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Random Sampling vs Random Allocation ('randdiff')
  const randG = ibpsyCompare(d.fg,
    { title: 'RANDOM SAMPLING', col: '#38BDF8',
      body: '• Selects **who enters** the study from the target population\n• Cuts sampling **Bias**\n• Strengthens **population validity** (generalisation)' },
    { title: 'RANDOM ALLOCATION', col: '#56D69B',
      body: '• Assigns **already-recruited** participants to IV conditions\n• Balances **participant variables**\n• Strengthens **internal validity** & **Causality**' },
    { w: 720 });

  // 4. Stratified Sampling Math Worked Example ('stratmath')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, stG);
  T(stG, 0, -184, 'PROPORTIONAL STRATIFIED SAMPLING MATH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, -150, 'Formula:  n_stratum = (N_stratum ÷ N_total) × n_sample', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Population bar (N=400)
  T(stG, -310, -104, 'Target Population (N = 400):', { size: 17, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -310, y: -90, width: 217, height: 48, rx: 10, fill: '#7C3AED', stroke: '#E9D5FF', 'stroke-width': 2.5 }, stG);
  T(stG, -201, -60, 'Boarding: 140 (35%)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -87, y: -90, width: 397, height: 48, rx: 10, fill: '#0F766E', stroke: '#99F6E4', 'stroke-width': 2.5 }, stG);
  T(stG, 111, -60, 'Day Students: 260 (65%)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const stSteps = [
    ['STEP 1', 'Boarding share = 140 ÷ 400 = **0.35 (35%)**', 6],
    ['STEP 2', 'Sample size n = 80 → **0.35 × 80 = 28** boarding students', 66],
    ['STEP 3', 'Day students = **80 − 28 = 52**  (check: 28 ÷ 80 = 35%!)', 126],
  ].map(([tag, txt, yy]) => {
    const sg = G(stG); tr(sg, 0, yy);
    E('rect', { x: -310, y: -22, width: 620, height: 48, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: IBPSY.gold, 'stroke-width': 2.2 }, sg);
    T(sg, -290, 8, tag, { size: 16, weight: 800, fill: '#FFE45C' });
    T(sg, -200, 8, txt, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return sg;
  });

  // 5. Showpiece: Dartboard Reliability vs Validity 2x2 Target Grid ('darts')
  const dartG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, dartG);
  T(dartG, 0, -192, 'MEASUREMENT · RELIABILITY vs VALIDITY TARGETS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawTarget = (cx, cy, title, sub, col, shots) => {
    const tg = G(dartG); tr(tg, cx, cy);
    E('rect', { x: -162, y: -88, width: 324, height: 176, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, tg);
    // Dartboard rings on left of cell
    const bx = -92, by = 6;
    [54, 38, 22, 9].forEach((r, k) => E('circle', { cx: bx, cy: by, r, fill: k === 3 ? '#EF4444' : (k % 2 ? '#1E293B' : '#334155'), stroke: '#94A3B8', 'stroke-width': 1.5 }, tg));
    const dEls = shots.map(([dx, dy]) => E('circle', { cx: bx + dx, cy: by + dy, r: 5.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.8 }, tg));
    T(tg, 56, -34, title, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 56, 2, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return { tg, dEls };
  };
  const t1 = drawTarget(-172, -74, 'RELIABLE & VALID', 'Consistent +\nhits true construct\n(Gold standard)', '#56D69B', [[-3, -2], [4, 2], [-1, 5], [3, -4], [0, 0]]);
  const t2 = drawTarget(172, -74, 'RELIABLE, NOT VALID', 'Tight off-centre!\nHat size for IQ:\n~99% rel, 0% valid', '#FB923C', [[26, -24], [32, -19], [28, -28], [23, -21], [30, -24]]);
  const t3 = drawTarget(-172, 114, 'NEITHER', 'Scattered wide\n& off-target\n(Noisy + biased)', '#FF6B6B', [[-38, -26], [34, 28], [-22, 34], [40, -14], [12, 42]]);
  const t4 = drawTarget(172, 114, 'LOW RELIABILITY', 'Centred average\nbut wide scatter\n(Inconsistent)', '#38BDF8', [[-28, -22], [26, -18], [-20, 26], [28, 22], [4, -34]]);
  const allTargets = [t1, t2, t3, t4];

  // 6. 4 Validities & Open Science Collaboration (2015) ('valtypes')
  const valG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, valG);
  T(valG, 0, -184, 'FOUR VALIDITY PILLARS & REPLICATION CRISIS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vBoxes = [
    ['CONSTRUCT', 'Measures intended\nconcept accurately', '#38BDF8', -246],
    ['INTERNAL', 'IV truly caused DV\n(confounds blocked)', '#56D69B', -82],
    ['ECOLOGICAL', 'Matches real-world\ntasks & settings', '#C084FC', 82],
    ['POPULATION', 'Generalises beyond\nsampled group', '#FB923C', 246],
  ].map(([hd, bd, col, cx]) => {
    const vg = G(valG); tr(vg, cx, -82);
    E('rect', { x: -76, y: -64, width: 152, height: 128, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, vg);
    T(vg, 0, -28, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(vg, 0, 8, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return vg;
  });
  E('rect', { x: -326, y: 12, width: 652, height: 184, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#F06A8A', 'stroke-width': 3 }, valG);
  T(valG, 0, 48, 'Open Science Collaboration (2015) · 100 Landmark Studies', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const repM = meter(valG, { w: 540, h: 36, color: '#F06A8A', track: '#1E293B', label: 'Successfully reproduced significant results: < 40%', labelSize: 17, labelFill: '#FCA5A5' });
  tr(repM, -270, 96);
  T(valG, 0, 174, 'Drives pre-registration, open data & rigorous **Measurement** standards!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 7. HL Measurement Alert: p < 0.05 vs Cohen's d ('hlstat')
  const hlCard = ibpsyCard(d.fg,
    '**HL MEASUREMENT ALERT · p < 0.05 ≠ LARGE EFFECT!**\n• A very large sample can make a **tiny, trivial difference** reach **p < 0.05**.\n• Always evaluate **effect size** (e.g. **Cohen\'s d**) alongside p-values to judge real-world practical importance!',
    { w: 710, size: 24, tab: 'HL EXTENSION · STATISTICS', tabCol: '#6D28D9', stroke: IBPSY.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sampling') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('randdiff') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('stratmath') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('darts') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('valtypes') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('hlstat') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 235, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(qG, at('questions') + 0.06, end('questions') + 0.2, 780, 385);
  d.pop(samG, at('sampling') + 0.06, end('sampling') + 0.2, 780, 385);
  d.pop(randG, at('randdiff') + 0.06, end('randdiff') + 0.2, 780, 385);
  d.pop(stG, at('stratmath') + 0.06, end('stratmath') + 0.2, 780, 385);
  d.pop(dartG, at('darts') + 0.06, end('darts') + 0.2, 780, 385);
  d.pop(valG, at('valtypes') + 0.06, end('valtypes') + 0.2, 780, 385);
  d.pop(hlCard, at('hlstat') + 0.06, end('hlstat') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('questions') && t <= end('questions') + 0.3) {
      bRows.forEach((bg, i) => op(bg, P(t, mid('questions', 0.35) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('sampling') && t <= end('sampling') + 0.3) {
      sList.forEach((rg, i) => op(rg, P(t, at('sampling') + 0.2 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('stratmath') && t <= end('stratmath') + 0.3) {
      stSteps.forEach((sg, i) => op(sg, P(t, at('stratmath') + 0.5 + i * 1.1, 0.4, pop)));
    }
    if (t >= at('darts') && t <= end('darts') + 0.3) {
      allTargets.forEach(({ tg, dEls }, ti) => {
        op(tg, P(t, at('darts') + 0.2 + ti * 0.35, 0.35, pop));
        dEls.forEach((de, di) => op(de, P(t, at('darts') + 0.45 + ti * 0.35 + di * 0.08, 0.25, pop)));
      });
    }
    if (t >= at('valtypes') && t <= end('valtypes') + 0.3) {
      vBoxes.forEach((vg, i) => op(vg, P(t, at('valtypes') + 0.15 + i * 0.3, 0.35, pop)));
      repM.set(0.39 * P(t, mid('valtypes', 0.45), 1.0, easeOut));
    }
  };
});
