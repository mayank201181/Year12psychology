/* Scene 5: 4.5 Developmental Designs & Child Ethics.
   Showpiece 1: Animated 3x3 Birth-Cohort x Calendar-Year Matrix comparing Cross-Sectional (vertical
   yellow cohort confound), Longitudinal (horizontal purple true Change), and Cross-Sequential
   (overlapping teal cohorts — Schaie's Seattle Longitudinal Study) + Cross-Cohort / Long-LAP.
   Showpiece 2: Longitudinal Attrition Calculator (250 -> 185 = 26% attrition, 74% retention + HL
   selective dropout bias) and Child Ethics P-A-W-S Shield Panel + Unsolvable Puzzle worked critique. */
scene('methods', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('schema'); d.who('maya12'); d.who('dr_bose');

  // 1. 2026 Tablet Cross-Sectional Cohort Deconstruction ('cohort')
  const coG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, coG);
  T(coG, 0, -184, '2026 TABLET STUDY · WHY CROSS-SECTIONAL MISLEADS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const m18 = meter(coG, { w: 540, h: 36, color: '#38BDF8', track: '#1E293B', label: '100 Eighteen-Year-Olds (born ~2008): Mean = 84 points', labelSize: 17, labelFill: '#BAE6FD' });
  tr(m18, -270, -108);
  const m70 = meter(coG, { w: 540, h: 36, color: '#FB923C', track: '#1E293B', label: '100 Seventy-Year-Olds (born ~1956): Mean = 58 points  (Gap = 26 pts!)', labelSize: 17, labelFill: '#FDBA74' });
  tr(m70, -270, -10);

  E('rect', { x: -322, y: 62, width: 644, height: 136, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 3 }, coG);
  T(coG, 0, 98, 'Observed Age Gap (26)  =  True Age Change  +  Cohort Effect', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coG, 0, 134, 'Two different **birth cohorts** differ in touchscreen fluency,', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(coG, 0, 164, 'schooling duration, nutrition & visual puzzles (**Flynn effect**)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C084FC', font: FB });

  // 2. Showpiece 1: Animated 3x3 Birth-Cohort x Calendar-Year Grid ('designs')
  const dsG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, dsG);
  T(dsG, 0, -194, 'DEVELOPMENTAL DESIGNS  ·  CROSS-COHORT / LONG-LAP', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column & row headers
  [['Year 2020', -116], ['Year 2025', 66], ['Year 2030', 248]].forEach(([lbl, cx]) =>
    T(dsG, cx, -154, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' }));
  [['Born 2015', -102], ['Born 2010', -28], ['Born 2005', 46]].forEach(([lbl, cy]) =>
    T(dsG, -330, cy + 6, lbl, { size: 15, weight: 800, fill: '#E2E8F0' }));

  // Highlight bands (animated sequentially)
  const hCS = E('rect', { x: -182, y: -140, width: 132, height: 222, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, dsG);
  const hLN = E('rect', { x: -190, y: -130, width: 512, height: 56, rx: 12, fill: 'rgba(192,132,252,0.26)', stroke: '#C084FC', 'stroke-width': 3 }, dsG);
  const hSQ = E('rect', { x: -190, y: -60, width: 512, height: 138, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 4' }, dsG);

  // Age nodes
  const gridRows = [
    [-102, ['Age 5', 'Age 10', 'Age 15'], '#C084FC'],
    [-28,  ['Age 10', 'Age 15', 'Age 20'], '#38BDF8'],
    [46,   ['Age 15', 'Age 20', 'Age 25'], '#38BDF8'],
  ];
  const colXs = [-116, 66, 248];
  gridRows.forEach(([cy, ages, col]) => {
    ages.forEach((ag, ci) => {
      E('rect', { x: colXs[ci] - 46, y: cy - 18, width: 92, height: 36, rx: 8, fill: '#0F172A', stroke: col, 'stroke-width': 2 }, dsG);
      T(dsG, colXs[ci], cy + 6, ag, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    });
    arrow(dsG, -66, cy, 16, cy, { color: col, width: 2.5, head: 8 });
    arrow(dsG, 116, cy, 198, cy, { color: col, width: 2.5, head: 8 });
  });

  // Legend rows at bottom
  E('rect', { x: -330, y: 102, width: 16, height: 16, rx: 3, fill: '#F5B731' }, dsG);
  T(dsG, -306, 116, '**Cross-Sectional (vertical):** fast, zero attrition — severe **Cohort** confound!', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('rect', { x: -330, y: 138, width: 16, height: 16, rx: 3, fill: '#C084FC' }, dsG);
  T(dsG, -306, 152, '**Longitudinal (horizontal):** true **Change** — **L**ength, **A**ttrition, **P**ractice!', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#E9D5FF', font: FB });
  E('rect', { x: -330, y: 174, width: 16, height: 16, rx: 3, fill: '#38BDF8' }, dsG);
  T(dsG, -306, 188, '**Cross-Sequential (Schaie):** compares Age 15 across cohorts → splits Age & Cohort!', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  // 3. Longitudinal Attrition Calculator + HL Paper 3 Alert ('attrition')
  const atG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, atG);
  T(atG, 0, -184, 'LONGITUDINAL ATTRITION & RETENTION MATH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula box
  E('rect', { x: -326, y: -152, width: 652, height: 58, rx: 12, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, atG);
  T(atG, 0, -116, 'Attrition (%) = ((N₀ − Nₜ) ÷ N₀) × 100   ·   ALWAYS divide by baseline N₀!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Visual stacked retention/attrition bar (250 -> 185 retained + 65 lost)
  T(atG, 0, -64, 'Worked Example: N₀ = 250 (age 6)  →  Nₜ = 185 (age 18)  →  65 dropouts', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -300, y: -44, width: 600, height: 46, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, atG);
  const retBar = E('rect', { x: -300, y: -44, width: 0, height: 46, rx: 10, fill: '#22C55E' }, atG);
  const drpBar = E('rect', { x: 144, y: -44, width: 0, height: 46, rx: 10, fill: '#EF4444' }, atG);
  T(atG, -78, -14, 'Retained: 185 / 250 = 74%', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(atG, 222, -14, 'Lost: 26%', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Step chips
  const st1 = chip(atG, '65 ÷ 250 × 100 = 26% Attrition', { size: 17, fill: '#7F1D1D', stroke: '#F87171', sw: 2.5, color: '#FFFFFF' });
  tr(st1, -162, 38);
  const st2 = chip(atG, '185 ÷ 250 × 100 = 74% Retention', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(st2, 166, 38);

  // HL Paper 3 Alert box
  E('rect', { x: -326, y: 80, width: 652, height: 122, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 3 }, atG);
  T(atG, 0, 114, 'HL PAPER 3 ALERT · SELECTIVE ATTRITION BIAS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(atG, 0, 148, 'If **38%** of stressed, lower-scoring youth drop out, surviving means inflate:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(atG, 0, 180, 'μ_observed = μ_true + Bias_dropout → **p < 0.01 does NOT ensure internal validity!**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FCA5A5', font: FB });

  // 4. Showpiece 2: Child Ethics P-A-W-S Shield Matrix ('paws')
  const pwG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, pwG);
  T(pwG, 0, -190, 'CHILD RESEARCH ETHICS (RESPONSIBILITY) · P–A–W–S', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pwG, 0, -160, 'Minors are a vulnerable population with developing autonomy & lower social power', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pwTiles = [
    ['P · PARENTAL CONSENT', 'Legal informed consent from\nparents or guardians MUST be\nobtained before participation', '#38BDF8', -172, -60],
    ['A · CHILD ASSENT', 'Age-appropriate explanation;\n**CHILD DISSENT ALWAYS**\n**OVERRIDES** parental consent!', '#22C55E', 172, -60],
    ['W · RIGHT TO WITHDRAW', 'Actively counter adult power;\nmonitor infant **non-verbal cues**\n(crying, withdrawal, freezing)', '#C084FC', -172, 110],
    ['S · SAFEGUARDING & HARM', 'Strict **20–30 s** distress stop\nrules · reassuring debriefing ·\n**mandatory abuse reporting**!', '#FB923C', 172, 110],
  ].map(([hd, body, col, cx, cy]) => {
    const tg = G(pwG); tr(tg, cx, cy);
    E('rect', { x: -160, y: -74, width: 320, height: 148, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -40, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, -6, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });
    return tg;
  });

  // 5. Worked Paper 2 Critique: Unsolvable Puzzle ('puzzle')
  const pzG = ibpsySteps(d.fg, 'WORKED CRITIQUE · 6-YEAR-OLD ON UNSOLVABLE PUZZLE', [
    ['BREACH 1', '"Just 2 mins!" overrides **child dissent**'],
    ['BREACH 2', 'Unsolvable task risks **harm & shame**'],
    ['REMEDY 1', '**Halt immediately** on any dissent cue'],
    ['REMEDY 2', 'Use solvable task + **stop rules** + debrief'],
  ], { w: 720, stroke: '#EF4444' });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('designs') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('attrition') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('paws') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('puzzle') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(coG, at('cohort') + 0.06, end('cohort') + 0.2, 780, 385);
  d.pop(dsG, at('designs') + 0.06, end('designs') + 0.2, 780, 385);
  d.pop(atG, at('attrition') + 0.06, end('attrition') + 0.2, 780, 385);
  d.pop(pwG, at('paws') + 0.06, end('paws') + 0.2, 780, 385);
  d.pop(pzG, at('puzzle') + 0.06, end('puzzle') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cohort') && t <= end('cohort') + 0.3) {
      const pB = P(t, at('cohort') + 0.2, 1.0, easeOut);
      m18.set(0.84 * pB);
      m70.set(0.58 * pB);
    }
    if (t >= at('designs') && t <= end('designs') + 0.3) {
      op(hCS, P(t, at('designs') + 0.3, 0.45, linear));
      op(hLN, P(t, mid('designs', 0.32), 0.45, linear));
      op(hSQ, P(t, mid('designs', 0.65), 0.45, linear));
    }
    if (t >= at('attrition') && t <= end('attrition') + 0.3) {
      const pA = P(t, at('attrition') + 0.25, 1.1, easeOut);
      attr(retBar, 'width', 444 * pA);
      attr(drpBar, 'width', 156 * pA);
    }
    if (t >= at('paws') && t <= end('paws') + 0.3) {
      pwTiles.forEach((tg, i) => op(tg, P(t, at('paws') + 0.15 + i * 1.1, 0.38, pop)));
    }
    if (t >= at('puzzle') && t <= end('puzzle') + 0.3) {
      pzG.step(1 + clamp((t - at('puzzle')) / 1.6, 0, 3.5));
    }
  };
});
