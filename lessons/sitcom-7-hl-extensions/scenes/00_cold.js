/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya boasts about her 120-day streak as
   "pure dopamine pleasure", cites a 300k teen p < 0.001 phone headline, and assumes Western labs
   fit everyone -> Dr Bose HL Extensions Alert stamp -> Synapse RPE mini-oscilloscope ->
   Method 0.36% & 96% WEIRD strip -> Schema Ward silent-phone Brain Drain -> Maya moves phone ->
   NULL HYPOTHESIS Episode 7: The 120-Day Streak title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 7: The 120-Day Streak'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('synapse'); d.who('method'); d.who('schema');

  const cLoc = pill('IB Psych Seminar P1 · Topic 7: HL Extensions (HL Only)', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "**120-day** language streak — pure **dopamine pleasure**!"\n2. "**300,000** teens (**p < 0.001**) proved phones harm wellbeing!"\n3. "Western lab findings clearly fit **every culture**!"',
    { w: 710, size: 23.5, tab: "MAYA'S THREE HL MYTHS", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '0 / 3  HL EXTENSIONS ALERT', '#EF4444');

  // Showpiece 1: Synapse mini dopamine RPE oscilloscope
  const synG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, synG);
  T(synG, 0, -162, 'DOPAMINE ≠ PLEASURE  (SCHULTZ 1997 · BERRIDGE 1998)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini spike box
  E('rect', { x: -322, y: -128, width: 644, height: 152, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F06A8A', 'stroke-width': 2.5 }, synG);
  E('line', { x1: -294, y1: -34, x2: 294, y2: -34, stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, synG);
  const rpeWave = E('path', {
    d: 'M-294,-34 L-190,-34 L-172,-104 L-154,-34 L-136,-108 L-118,-34 L-100,-96 L-82,-34 L120,-34 L145,2 L185,2 L205,-34 L294,-34',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, synG);
  T(synG, -138, -110, '+RPE Burst', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(synG, 165, -52, '−RPE Dip', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Wanting vs Liking badges
  E('rect', { x: -322, y: 44, width: 306, height: 126, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 3 }, synG);
  T(synG, -169, 82, 'DOPAMINE = "WANTING"', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(synG, -169, 114, 'Reward Prediction Error\n& craving / cue pursuit', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  E('rect', { x: 16, y: 44, width: 306, height: 126, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, synG);
  T(synG, 169, 82, 'OPIOIDS = "LIKING"', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(synG, 169, 114, 'Separate hedonic hotspots\nfor sensory pleasure', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // Method dual-stat card ('method1')
  const metG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, metG);
  T(metG, 0, -162, 'EFFECT-SIZE & WEIRD SAMPLING REALITY CHECK', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -124, width: 648, height: 132, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, metG);
  T(metG, 0, -88, 'r = −0.06  at  N = 300,000  (p < 0.001 is statistically trivial!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(metG, 0, -50, 'Variance explained:  R² = (−0.06)² = **0.36%**  (99.64% lies elsewhere!)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const mVar = meter(metG, { w: 540, h: 20, color: '#F5B731', track: '#1E293B' });
  tr(mVar, -270, -24);

  E('rect', { x: -324, y: 26, width: 648, height: 152, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FB923C', 'stroke-width': 2.5 }, metG);
  T(metG, 0, 62, 'Henrich, Heine & Norenzayan (2010): WEIRD Sampling Skew', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  const mW = meter(metG, { w: 540, h: 24, color: '#FB923C', track: '#1E293B', label: '96% WEIRD journal samples (only 12% of world population = 8×)', labelSize: 15.5, labelFill: '#FFFFFF' });
  tr(mW, -270, 124);

  // Schema silent-phone Brain Drain & 3x3x6 roadmap ('schema1')
  const schG = ibpsyCard(d.fg,
    '**WARD ET AL. (2017): "BRAIN DRAIN"**\nSilent desk phone drains **working memory** even untouched!\n\n**EPISODE 7 HL ROADMAP (3 × 3 × 6):**\n• **Culture** (WEIRD, Emic/Etic, mPFC, Frame-Switch)\n• **Motivation** (Dopamine RPE, SDT CAR, Overjustification)\n• **Technology** (Offloading, Multitasking, 0.4% & AI Ethics)',
    { w: 710, size: 22, tab: "SCHEMA'S HL AUDIT", tabCol: '#0369A1', stroke: IBPSY.sky, boldFill: '#FFE45C' });

  const cBan = pill('SILENT PHONE MOVED TO THE HALLWAY!', { size: 23, fill: '#14532D', stroke: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('maya2') - 0.05, { set: 'room', cast: { maya12: { x: 240, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya12: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_bose: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      synapse: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      schema: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      method: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('maya12', at('maya1') + 0.1, 2.7);
  d.lower('dr_bose', at('bose1') + 0.1, 2.7);
  d.lower('synapse', at('synapse1') + 0.1, 2.7);
  d.lower('method', at('method1') + 0.1, 2.7);
  d.lower('schema', at('schema1') + 0.1, 2.7);
  d.shake(at('bose1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 355);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(synG, at('synapse1') + 0.06, end('synapse1') + 0.2, 780, 380);
  d.pop(metG, at('method1') + 0.06, end('method1') + 0.2, 780, 380);
  d.pop(schG, at('schema1') + 0.08, end('schema1') + 0.2, 780, 380);
  d.pop(cBan, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('synapse1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('synapse1') && t < at('method1')) {
      const pW = P(t, at('synapse1') + 0.15, 1.3, easeOut);
      rpeWave.setAttribute('stroke-dashoffset', (1 - pW).toFixed(4));
    }
    if (t >= at('method1') && t < at('schema1')) {
      const pM = P(t, at('method1') + 0.2, 1.1, easeOut);
      mVar.set(0.03 * pM);
      mW.set(0.96 * pM);
    }
  };
});
