/* Scene 5: 5.5 Prejudice, Conflict & Reduction.
   Showpiece 1: Stereotype/Prejudice/Discrimination triad + Hamilton & Gifford (1976) Illusory
   Correlation parity bars (Group A 8/26 = 30.8% == Group B 4/13 = 30.8%).
   Showpiece 2: Sherif Robbers Cave (1954/1961) Hostility Trajectory (Stages 1, 2, 3a Mere Contact
   FAIL, 3b Superordinate Goals DROP) paired with Tajfel & Turner (1979) SIT.
   Showpiece 3: Allport's 4-Condition Contact Hypothesis Bridge (E-C-I-S) + Pettigrew & Tropp (2006)
   HL meta-analysis (515 studies, >250k, r = -0.21) + Aronson's Jigsaw Classroom (1978). */
scene('prejudice', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('stage', ibpsyStageBg(d.bg));
  d.add('room', ibpsyRoom(d.bg));
  d.who('schema'); d.who('dr_bose'); d.who('method'); d.who('maya12');

  // 1. Triad + Hamilton & Gifford (1976) Illusory Correlation Parity ('illusory')
  const ilG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, ilG);
  T(ilG, 0, -186, 'STEREOTYPE · PREJUDICE · DISCRIMINATION  &  ILLUSORY CORRELATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 pills row
  [[-224, 'STEREOTYPE', 'Cognitive belief', '#38BDF8'], [0, 'PREJUDICE', 'Affective attitude', '#FB923C'], [224, 'DISCRIMINATION', 'Unfair behaviour', '#EF4444']].forEach(([tx, hd, sub, col]) => {
    E('rect', { x: tx - 102, y: -156, width: 204, height: 64, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, ilG);
    T(ilG, tx, -130, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(ilG, tx, -106, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // Parity bars
  E('rect', { x: -328, y: -74, width: 656, height: 278, rx: 16, fill: 'rgba(15,23,42,0.88)', stroke: '#C084FC', 'stroke-width': 2.5 }, ilG);
  T(ilG, 0, -44, 'HAMILTON & GIFFORD (1976) · 39 STATEMENTS (ZERO RIVALRY!)', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const mGrpA = meter(ilG, { w: 500, h: 32, color: '#38BDF8', track: '#1E293B', label: 'Majority Group A: 18 pos, 8 neg → 8 ÷ 26 = 30.8% negative', labelSize: 15.5, labelFill: '#FFFFFF' });
  tr(mGrpA, -250, 4);
  const mGrpB = meter(ilG, { w: 500, h: 32, color: '#F06A8A', track: '#1E293B', label: 'Minority Group B: 9 pos, 4 neg → 4 ÷ 13 = 30.8% negative (IDENTICAL!)', labelSize: 15.5, labelFill: '#FFE45C' });
  tr(mGrpB, -250, 86);
  T(ilG, 0, 158, 'Rare minority + rare bad acts = **doubly distinctive** in memory (**Bias**)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ilG, 0, 184, 'Participants falsely judged Group B as significantly less trustworthy.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. SIT (Tajfel & Turner) vs RCT (Sherif Robbers Cave Stages 1-2) ('sit_rct')
  const srG = ibpsyCompare(d.fg,
    { title: 'SOCIAL IDENTITY (1979)', col: IBPSY.accent, body: '**Tajfel & Turner:**\nMinimal "us vs them" sparks **positive distinctiveness** & **out-group homogeneity** (all alike).\nBias started **before** camp games!' },
    { title: 'REALISTIC CONFLICT (1961)', col: '#FB923C', body: '**Sherif Robbers Cave (22 boys):**\nEagles vs Rattlers Stage 2 **zero-sum** prizes ignited raids & flag burning!\n**Audit:** All-white US boys (Bias) & no consent (Responsibility).' },
    { w: 720 });

  // 3. IAT Critiques (HL) & Stereotype Threat ('iat_threat')
  const itG = ibpsyCompare(d.fg,
    { title: 'IAT CRITIQUE [HL PAPER 3]', col: IBPSY.gold, body: '**Greenwald (1998):** ms D-score.\n**Oswald et al. (2013):** modest test–retest (**r ≈ 0.4–0.5**), weak individual prediction.\nStructural fix: **blind orchestral auditions** (Lai/Forscher)!' },
    { title: 'STEREOTYPE THREAT', col: IBPSY.sky, body: '**Steele & Aronson (1995):**\nDiagnostic verbal GRE framing drained **working memory** via intrusive worry.\n**Flore & Wicherts (2015):** warns of publication **Bias** & smaller class effects.' },
    { w: 720 });

  // 4. Showpiece 2: Sherif Robbers Cave Stage 3a vs 3b Trajectory ('superord')
  const spG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, spG);
  T(spG, 0, -184, 'ROBBERS CAVE HOSTILITY TRAJECTORY  (SHERIF, 1954 / 1961)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -280, y1: 72, x2: 300, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, spG);
  E('line', { x1: -280, y1: 72, x2: -280, y2: -134, stroke: '#94A3B8', 'stroke-width': 3 }, spG);
  const yL = G(spG); tr(yL, -314, -30, 1, -90);
  T(yL, 0, 0, 'Intergroup Hostility', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const traj = E('path', { d: 'M -230 48 L -70 -96 L 90 -88 L 250 44', fill: 'none', stroke: '#FB923C', 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, spG);
  const pts = [
    [-230, 48, '#C084FC', 'Low', 'Stage 1', 'In-group\nbonding'],
    [-70, -96, '#EF4444', 'PEAK!', 'Stage 2', 'Zero-sum\nrivalry'],
    [90, -88, '#F59E0B', 'STILL HIGH!', 'Stage 3a', 'Mere contact\n(food fights!)'],
    [250, 44, '#22C55E', 'SHARP DROP!', 'Stage 3b', 'Superordinate\ngoals!'],
  ];
  const dots = pts.map(([px, py, col, topL, stg, sub]) => {
    const dg = G(spG);
    E('circle', { cx: px, cy: py, r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, dg);
    T(dg, px, py - 18, topL, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(dg, px, 98, stg, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(dg, px, 120, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 18 });
    return dg;
  });

  E('rect', { x: -328, y: 156, width: 656, height: 54, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, spG);
  T(spG, 0, 189, 'Superordinate Tasks: **Water Tank** · **Film Cash Pool** · **Stalled Supply Truck**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Showpiece 3: Allport's 4-Condition Contact Hypothesis Bridge ('allport')
  const alG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.good, 'stroke-width': 4 }, alG);
  T(alG, 0, -184, "ALLPORT'S CONTACT HYPOTHESIS BRIDGE  (1954)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alG, 0, -152, 'Mnemonic E–C–I–S: "Equals Cooperate In Support"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Bridge deck beam
  const deck = E('rect', { x: -328, y: -96, width: 656, height: 18, rx: 9, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 2 }, alG);
  T(alG, -270, -110, 'GROUP A', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(alG, 270, -110, 'GROUP B', { size: 15, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  T(alG, 0, -110, '⟵  PREJUDICE REDUCTION  ⟶', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pillars = [
    [-246, '1. EQUAL\nSTATUS', 'No hierarchy\nin interaction'],
    [-82, '2. COMMON\nGOALS', 'Shared valued\noutcome'],
    [82, '3. INTERGROUP\nCOOPERATION', 'Interdependent,\nnot rival'],
    [246, '4. AUTHORITY\nSUPPORT', 'Leaders, norms\n& policy'],
  ].map(([px, hd, sub]) => {
    const pg = G(alG); tr(pg, px, -2);
    E('rect', { x: -74, y: -74, width: 148, height: 150, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: '#56D69B', 'stroke-width': 2.5 }, pg);
    T(pg, 0, -40, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
    T(pg, 0, 24, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return pg;
  });

  E('rect', { x: -328, y: 102, width: 656, height: 102, rx: 16, fill: 'rgba(124,58,237,0.18)', stroke: '#C084FC', 'stroke-width': 2.5 }, alG);
  T(alG, 0, 134, 'HL META-ANALYSIS: PETTIGREW & TROPP (2006)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(alG, 0, 164, '515 studies · >250,000 participants → **r = −0.21** prejudice reduction!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(alG, 0, 190, 'Mechanism: **lowers intergroup anxiety** & **boosts cross-group empathy**!', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 6. Aronson's Jigsaw Classroom (1978) ('jigsaw')
  const jgG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, jgG);
  T(jgG, 0, -184, "ARONSON'S JIGSAW CLASSROOM  (1978)", { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jgG, 0, -152, 'Desegregated Austin, Texas Schools · Diverse 5–6 Student Teams', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const pieces = [
    [-230, 'Piece 1', '#C084FC'],
    [-115, 'Piece 2', '#38BDF8'],
    [0, 'Piece 3', '#22C55E'],
    [115, 'Piece 4', '#F59E0B'],
    [230, 'Piece 5', '#F06A8A'],
  ].map(([px, lbl, col], idx) => {
    const pg = G(jgG);
    E('rect', { x: -50, y: -44, width: 100, height: 88, rx: 14, fill: col, stroke: '#0F172A', 'stroke-width': 3 }, pg);
    if (idx < 4) E('circle', { cx: 50, cy: 0, r: 13, fill: col }, pg);
    T(pg, 0, 8, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    pg.targetX = px;
    tr(pg, px * 1.25, -42);
    return pg;
  });

  E('rect', { x: -328, y: 36, width: 656, height: 168, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, jgG);
  T(jgG, -304, 68, 'REPLACING FAILED LUNCHES (ALL 4 ALLPORT CONDITIONS)', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(jgG, -304, 102, '• Each student owns **1 essential piece** (equal status + cooperation)', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(jgG, -304, 132, '• Shared exam = **superordinate goal**, backed by teachers (authority)', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(jgG, -304, 166, '• Result: ↓ stereotyping, ↑ empathy & **↑ minority scores** (no majority drop)!', { size: 14.5, weight: 800, fill: '#86EFAC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('sitrct') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('iatthreat') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('superord') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('allport') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('jigsaw') - 0.05, { set: 'room', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(ilG, at('illusory') + 0.06, end('illusory') + 0.2, 780, 385);
  d.pop(srG, at('sitrct') + 0.06, end('sitrct') + 0.2, 780, 385);
  d.pop(itG, at('iatthreat') + 0.06, end('iatthreat') + 0.2, 780, 385);
  d.pop(spG, at('superord') + 0.06, end('superord') + 0.2, 780, 385);
  d.pop(alG, at('allport') + 0.06, end('allport') + 0.2, 780, 385);
  d.pop(jgG, at('jigsaw') + 0.06, end('jigsaw') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('illusory') && t <= end('illusory') + 0.3) {
      const p = P(t, at('illusory') + 0.25, 1.0, easeOut);
      mGrpA.set(0.308 * 2.2 * p);
      mGrpB.set(0.308 * 2.2 * p);
    }
    if (t >= at('superord') && t <= end('superord') + 0.3) {
      const p = P(t, at('superord') + 0.2, 1.8, easeOut);
      traj.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      dots.forEach((dg, i) => op(dg, P(t, at('superord') + 0.25 + i * 0.48, 0.35, pop)));
    }
    if (t >= at('allport') && t <= end('allport') + 0.3) {
      pillars.forEach((pg, i) => op(pg, P(t, at('allport') + 0.15 + i * 0.38, 0.35, pop)));
      op(deck, P(t, mid('allport', 0.35), 0.45, pop));
    }
    if (t >= at('jigsaw') && t <= end('jigsaw') + 0.3) {
      const p = P(t, at('jigsaw') + 0.25, 1.1, easeOut);
      pieces.forEach(pg => tr(pg, lerp(pg.targetX * 1.28, pg.targetX, p), -42));
    }
  };
});
