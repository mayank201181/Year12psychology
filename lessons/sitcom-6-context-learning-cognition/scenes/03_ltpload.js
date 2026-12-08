/* Scene 3: 6.3 LTP, Cognitive Load & Retrieval.
   Showpiece 1: Animated Hebbian LTP Synaptic Cascade (glutamate -> AMPA Na+ -> Mg2+ out of NMDA ->
   Ca2+ influx -> CaMKII -> extra AMPA insertion + dendritic spine growth; Hebb 1949; Bliss & Lomo 1973).
   Sleep consolidation (Diekelmann & Born, 2010) + 3Rs ethics.
   Showpiece 2: Animated Sweller (1988) Cognitive Load Working-Memory Budget Bars (I-E-G, Cowan 4+/-1, Paivio Dual Coding).
   Showpiece 3: Animated Roediger & Karpicke (2006) Crossover Retention Curves (5 min vs 1 week),
   Percentage-Point vs Relative-Gain worked math (22 pp vs 55%), Cepeda (2006) spacing & Chase & Simon (1973) chess schemas. */
scene('ltpload', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('dr_bose'); d.who('schema'); d.who('method'); d.who('maya12');

  // 1. Showpiece 1: Animated Hebbian LTP Synaptic Plasticity ('ltp')
  const ltpG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, ltpG);
  T(ltpG, 0, -192, 'LONG-TERM POTENTIATION · LTP  (BLISS & LØMO, 1973)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ltpG, 0, -162, 'Hebb (1949): "Neurons that fire together wire together" — Rabbit Hippocampus', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left: Weak synapse (Before Practice)
  T(ltpG, -195, -124, 'Before Practice (Weak)', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('path', { d: 'M-275,-106 L-115,-106 L-132,-34 Q-195,-14 -258,-34 Z', fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 3 }, ltpG);
  T(ltpG, -195, -62, 'Presynaptic', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const weakGlu = [[-214, -10], [-176, -4]].map(([x, y]) => E('circle', { cx: x, cy: y, r: 5.5, fill: '#C084FC' }, ltpG));
  E('path', { d: 'M-282,22 Q-195,2 -108,22 L-108,104 L-282,104 Z', fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, ltpG);
  E('rect', { x: -242, y: 8, width: 22, height: 22, rx: 4, fill: '#2DD4BF' }, ltpG);
  E('rect', { x: -170, y: 8, width: 22, height: 22, rx: 4, fill: '#64748B' }, ltpG);
  E('circle', { cx: -159, cy: 11, r: 7, fill: '#EF4444' }, ltpG); // Mg2+ plug
  T(ltpG, -195, 58, 'Few AMPA (Na⁺)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  T(ltpG, -195, 82, 'NMDA blocked by Mg²⁺', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Center arrow
  const ltpArr = arrow(ltpG, -88, 0, 48, 0, { color: '#FB923C', width: 5, head: 14 });
  T(ltpG, -20, -34, 'High-Freq', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(ltpG, -20, -16, 'Glutamate', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(ltpG, -20, 30, 'Mg²⁺ out →', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ltpG, -20, 48, 'Ca²⁺ + CaMKII', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Potentiated synapse (After LTP)
  const potG = G(ltpG);
  T(potG, 185, -124, 'After LTP (Potentiated!)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M98,-106 L272,-106 L254,-34 Q185,-12 116,-34 Z', fill: 'rgba(192,132,252,0.32)', stroke: '#C084FC', 'stroke-width': 3.5 }, potG);
  T(potG, 185, -62, 'More Glutamate', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F3E8FF' });
  const strongGlu = [[135, -12], [160, -5], [185, -13], [210, -4], [235, -11]].map(([x, y]) => E('circle', { cx: x, cy: y, r: 5.5, fill: '#E879F9' }, potG));
  E('path', { d: 'M92,22 Q185,0 278,22 L278,104 L92,104 Z', fill: 'rgba(34,197,94,0.2)', stroke: '#22C55E', 'stroke-width': 3.5 }, potG);
  const extraAmpa = [110, 142, 174, 206].map(x => E('rect', { x, y: 5, width: 20, height: 22, rx: 4, fill: '#22C55E' }, potG));
  E('rect', { x: 240, y: 7, width: 20, height: 22, rx: 4, fill: '#38BDF8' }, potG); // open NMDA
  T(potG, 185, 58, 'Extra AMPA Inserted!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(potG, 185, 82, 'Spine Growth → Stronger EPSP', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom chain summary
  E('rect', { x: -332, y: 126, width: 664, height: 84, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F472B6', 'stroke-width': 2.5 }, ltpG);
  T(ltpG, 0, 158, '**Cascade:** Glutamate → AMPA (**Na⁺**) → Expel **Mg²⁺** from NMDA → **Ca²⁺** in', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ltpG, 0, 190, '→ **CaMKII** inserts extra AMPA (early LTP) + gene transcription & spine growth (late LTP)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 2. Sleep Consolidation & 3Rs Ethics ('sleep')
  const slpG = ibpsyCompare(d.fg,
    { title: 'SLOW-WAVE SLEEP (SWS)', col: '#A78BFA',
      body: '• **Diekelmann & Born (2010):** Active systems consolidation\n• SWS replays fragile hippocampal LTP traces into durable **neocortical schemas**' },
    { title: '3Rs RESPONSIBILITY', col: '#56D69B',
      body: '• Invasive rodent/rabbit LTP slices require **Replacement, Reduction, Refinement**\n• Extrapolating to classrooms needs human imaging & behavioural **Measurement**' },
    { w: 720 });

  // 3. Showpiece 2: Sweller Cognitive Load Theory WM Budget Bars ('clt')
  const cltG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, cltG);
  T(cltG, 0, -190, 'COGNITIVE LOAD THEORY  (SWELLER, 1988 · I–E–G)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cltG, 0, -160, 'Working Memory holds only ~4 ± 1 chunks (Cowan, 2001):  Intrinsic + Extraneous + Germane ≤ WM Limit', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Vertical WM limit dashed line
  E('line', { x1: 210, y1: -128, x2: 210, y2: 112, stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, cltG);
  T(cltG, 210, -134, 'WM LIMIT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Bar 1: Cluttered Slide (Overload!)
  T(cltG, -326, -98, 'Cluttered 180-Word Slide + Split-Attention + Phone Alerts (OVERLOAD!)', { size: 15.5, weight: 800, fill: '#FDBA74' });
  const b1Int = E('rect', { x: -326, y: -84, width: 210, height: 48, rx: 6, fill: '#F59E0B' }, cltG);
  T(cltG, -221, -54, 'Intrinsic', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const b1Ext = E('rect', { x: -112, y: -84, width: 0, height: 48, rx: 6, fill: '#EF4444' }, cltG);
  const t1Ext = T(cltG, 98, -54, 'Extraneous (SPILLS PAST LIMIT!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cltG, -326, -12, 'Zero capacity left for Germane schema building → learning stalls!', { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });

  // Bar 2: Dual-Coded Optimal Layout
  T(cltG, -326, 30, 'Paivio Dual Coding: Integrated Annotated Diagram + Concise Narration (OPTIMAL)', { size: 15.5, weight: 800, fill: '#86EFAC' });
  const b2Int = E('rect', { x: -326, y: 44, width: 210, height: 48, rx: 6, fill: '#F59E0B' }, cltG);
  T(cltG, -221, 74, 'Intrinsic', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const b2Ext = E('rect', { x: -112, y: 44, width: 0, height: 48, rx: 6, fill: '#FB923C' }, cltG);
  const t2Ext = T(cltG, -80, 74, 'Ext', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const b2Ger = E('rect', { x: -44, y: 44, width: 0, height: 48, rx: 6, fill: '#22C55E' }, cltG);
  const t2Ger = T(cltG, 82, 74, 'GERMANE (Schema Growth!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -326, y: 126, width: 652, height: 78, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, cltG);
  T(cltG, 0, 158, '**I–E–G Rule:** Never aim for zero cognitive load — slash **Extraneous** clutter', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cltG, 0, 188, 'to maximize productive **Germane** schema integration within WM capacity!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 4. Showpiece 3: Roediger & Karpicke (2006) Crossover Retention Curves ('testing')
  const tstG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, tstG);
  T(tstG, 0, -190, 'THE TESTING EFFECT  (ROEDIGER & KARPICKE, 2006)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Chart axes
  E('line', { x1: -275, y1: 108, x2: 125, y2: 108, stroke: '#CBD5E1', 'stroke-width': 3 }, tstG);
  E('line', { x1: -275, y1: 108, x2: -275, y2: -136, stroke: '#CBD5E1', 'stroke-width': 3 }, tstG);
  [[100, -122], [50, -7], [0, 108]].forEach(([v, y]) => {
    E('line', { x1: -281, y1: y, x2: 125, y2: y, stroke: 'rgba(148,163,184,0.22)', 'stroke-width': 1.5 }, tstG);
    T(tstG, -290, y + 6, v + '%', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  T(tstG, -195, 138, '5 Minutes', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(tstG, 55, 138, '1 Week Later', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinates: y = 108 - pct * 2.3
  // SSSS: 83% -> y=-83, 40% -> y=16
  // STTT: 71% -> y=-55, 61% -> y=-32
  const lSS = E('path', { d: 'M-195,-83 L55,16', fill: 'none', stroke: '#EF4444', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tstG);
  const lST = E('path', { d: 'M-195,-55 L55,-32', fill: 'none', stroke: '#22C55E', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tstG);
  [[-195, -83, '#EF4444', '83%'], [55, 16, '#EF4444', '40%'], [-195, -55, '#22C55E', '71%'], [55, -32, '#22C55E', '61%']].forEach(([x, y, col, lbl], idx) => {
    E('circle', { cx: x, cy: y, r: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, tstG);
    const dy = idx === 0 ? -16 : idx === 1 ? 26 : idx === 2 ? 26 : -16;
    T(tstG, x, y + dy, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
  });

  // Right callout cards
  E('rect', { x: 148, y: -124, width: 192, height: 108, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, tstG);
  T(tstG, 244, -92, 'SSSS (4× Read)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tstG, 244, -64, 'Predicted: 78%\nActual 1-wk: 40%\nIllusion of fluency!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  E('rect', { x: 148, y: 2, width: 192, height: 112, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, tstG);
  T(tstG, 244, 34, 'STTT (Retrieval)', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(tstG, 244, 62, 'Predicted: 61%\nActual 1-wk: 61%\n+52.5% rel. gain!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  T(tstG, 0, 194, 'Effortful retrieval builds retrieval routes & LTP — beat passive rereading!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // 5. Quant Worked Example: Percentage Points vs Relative Gain ('mathgain')
  const mgG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, mgG);
  T(mgG, 0, -168, 'QUANT CHECK · PERCENTAGE POINTS vs RELATIVE GAIN', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -138, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, mgG);
  T(mgG, 0, -98, 'Classroom Replication:  Rereading = **40%**   vs   Retrieval Practice = **62%**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -324, y: -48, width: 310, height: 210, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, mgG);
  T(mgG, -169, -8, 'ABSOLUTE GAIN', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mgG, -169, 44, '62 − 40 = 22 pp', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mgG, -169, 98, 'Simple subtraction:\n22 percentage points\n(NOT "22% more"!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  E('rect', { x: 14, y: -48, width: 310, height: 210, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, mgG);
  T(mgG, 169, -8, 'RELATIVE IMPROVEMENT', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(mgG, 169, 44, '(22 ÷ 40) × 100 = 55%', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mgG, 169, 98, 'Divide gain by baseline:\n((R_test − R_study) ÷ R_study) × 100\n= 55% relative boost!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });

  // 6. Spaced Repetition & Schema Expertise ('spacing')
  const spG = ibpsyCompare(d.fg,
    { title: 'SPACED REPETITION', col: '#2DD4BF',
      body: '• **Cepeda et al. (2006):** Distributed reviews beat massed cramming\n• Slight forgetting between Anki sessions forces effortful reconstruction + fresh LTP & sleep cycles' },
    { title: 'SCHEMA EXPERTISE', col: '#C084FC',
      body: '• **Chase & Simon (1973):** Chess masters crushed novices on **real** boards via LTM schema chunks\n• On **random** pieces, masters dropped near novice — rich LTM schemas shrink intrinsic load!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('sleep') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('clt') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('testing') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('mathgain') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('spacing') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(ltpG, at('ltp') + 0.06, end('ltp') + 0.2, 780, 385);
  d.pop(slpG, at('sleep') + 0.06, end('sleep') + 0.2, 780, 385);
  d.pop(cltG, at('clt') + 0.06, end('clt') + 0.2, 780, 385);
  d.pop(tstG, at('testing') + 0.06, end('testing') + 0.2, 780, 385);
  d.pop(mgG, at('mathgain') + 0.06, end('mathgain') + 0.2, 780, 385);
  d.pop(spG, at('spacing') + 0.06, end('spacing') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ltp') && t <= end('ltp') + 0.3) {
      weakGlu.forEach((c, i) => attr(c, 'cy', -12 + 18 * ((t * 0.9 + i * 0.5) % 1)));
      ltpArr.set(P(t, mid('ltp', 0.28), 0.7, easeOut));
      op(potG, P(t, mid('ltp', 0.45), 0.5, pop));
      strongGlu.forEach((c, i) => attr(c, 'cy', -14 + 20 * ((t * 1.4 + i * 0.2) % 1)));
      extraAmpa.forEach((r, i) => op(r, P(t, mid('ltp', 0.58) + i * 0.2, 0.3, pop)));
    }
    if (t >= at('clt') && t <= end('clt') + 0.3) {
      const pOver = P(t, mid('clt', 0.2), 0.9, easeOut);
      const pOpt = P(t, mid('clt', 0.55), 0.9, easeOut);
      attr(b1Ext, 'width', 420 * pOver); op(t1Ext, clamp(pOver * 2 - 0.5));
      attr(b2Ext, 'width', 64 * pOpt); op(t2Ext, clamp(pOpt * 2 - 0.5));
      attr(b2Ger, 'width', 250 * pOpt); op(t2Ger, clamp(pOpt * 2 - 0.5));
    }
    if (t >= at('testing') && t <= end('testing') + 0.3) {
      const pC = P(t, at('testing') + 0.25, 1.4, easeOut);
      lSS.setAttribute('stroke-dashoffset', (1 - pC).toFixed(4));
      lST.setAttribute('stroke-dashoffset', (1 - pC).toFixed(4));
    }
  };
});
