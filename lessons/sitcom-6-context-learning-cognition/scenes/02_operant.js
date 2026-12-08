/* Scene 2: 6.2 Operant & Observational Learning.
   Showpiece 1: Animated 2x2 Operant Consequences Quadrant (+Reinf, -Reinf, +Punish, -Punish)
   with pulsing highlight on Negative Reinforcement != Punishment.
   Showpiece 2: Animated Skinner Cumulative Response Curves (VR steepest, FR pauses, VI steady, FI scallop) + Shaping.
   [HL] Deci & Ryan SDT + Lepper et al. (1973) Overjustification Effect meter,
   Bandura (1961/1963) Bobo Doll + ARRM chain, and Rizzolatti (1996) F5 mirror neurons critique. */
scene('operant', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('method'); d.who('schema'); d.who('maya12'); d.who('synapse');

  // 1. Showpiece 1: 2x2 Operant Consequences Quadrant ('quadrant')
  const qG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, qG);
  T(qG, 0, -192, 'OPERANT CONDITIONING · 2×2 CONSEQUENCES MATRIX', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qG, 0, -162, 'Skinner (1938) & Thorndike\'s Law of Effect — Voluntary Behaviour Shaped by Outcomes', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Column & Row headers
  T(qG, -150, -124, '+ POSITIVE (Add Stimulus)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(qG, 176, -124, '− NEGATIVE (Remove Stimulus)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const rLbl1 = G(qG); tr(rLbl1, -330, -34, 1, -90);
  T(rLbl1, 0, 0, 'REINFORCE ↑', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rLbl2 = G(qG); tr(rLbl2, -330, 118, 1, -90);
  T(rLbl2, 0, 0, 'PUNISH ↓', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const makeCell = (cx, cy, title, opTxt, exTxt, fill, stroke, tc) => {
    const cg = G(qG); tr(cg, cx, cy);
    const box = E('rect', { x: -152, y: -64, width: 304, height: 128, rx: 14, fill, stroke, 'stroke-width': 3 }, cg);
    T(cg, 0, -30, title, { size: 17.5, weight: 800, anchor: 'middle', fill: tc });
    T(cg, 0, 0, opTxt, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cg, 0, 32, exTxt, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    cg.box = box;
    return cg;
  };

  const cPR = makeCell(-150, -38, '+ REINFORCEMENT', 'Add pleasant → Behaviour ↑', 'Praise / tokens after flashcards', 'rgba(34,197,94,0.16)', '#22C55E', '#86EFAC');
  const cNR = makeCell(176, -38, '− REINFORCEMENT  ★', 'Remove aversive → Behaviour ↑', 'Silence car / study alarm (NOT punish!)', 'rgba(56,189,248,0.2)', '#38BDF8', '#FFE45C');
  const cPP = makeCell(-150, 114, '+ PUNISHMENT', 'Add aversive → Behaviour ↓', 'Receiving a speeding fine', 'rgba(249,115,22,0.16)', '#F97316', '#FDBA74');
  const cNP = makeCell(176, 114, '− PUNISHMENT', 'Remove pleasant → Behaviour ↓', 'Losing phone privileges', 'rgba(244,114,182,0.16)', '#EC4899', '#FBCFE8');

  T(qG, 0, 208, 'Step 1: Behaviour **↑** or **↓**?  ·  Step 2: Stimulus **+** added or **−** removed?', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece 2: Skinner Cumulative Response Curves ('schedules')
  const schG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, schG);
  T(schG, 0, -190, 'SKINNER SCHEDULES · CUMULATIVE RESPONSE CURVES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -292, y1: 112, x2: 196, y2: 112, stroke: '#CBD5E1', 'stroke-width': 3 }, schG);
  E('line', { x1: -292, y1: 112, x2: -292, y2: -140, stroke: '#CBD5E1', 'stroke-width': 3 }, schG);
  T(schG, -48, 144, 'Elapsed Time →', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const sY = G(schG); tr(sY, -322, -14, 1, -90);
  T(sY, 0, 0, 'Cumulative Responses', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pVR = E('path', { d: 'M-292,112 L-198,38 L-108,-34 L-12,-108 L22,-134', fill: 'none', stroke: '#C084FC', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, schG);
  const pFR = E('path', { d: 'M-292,112 L-232,54 L-204,54 L-144,-4 L-116,-4 L-56,-62 L-28,-62 L32,-112', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 4.8, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, schG);
  const pVI = E('path', { d: 'M-292,112 L-170,64 L-48,16 L74,-32 L172,-70', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, schG);
  const pFI = E('path', { d: 'M-292,112 Q-224,110 -196,68 Q-128,66 -98,24 Q-30,22 0,-18 Q68,-20 100,-56 Q148,-58 172,-88', fill: 'none', stroke: '#FB923C', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, schG);

  // Legend boxes on right
  const legs = [
    ['VR (Steepest ★)', 'Loot boxes / VR-6 badge\nMax extinction resistance', '#C084FC', -112],
    ['FR (Step Pauses)', 'FR-10 bonus per 10 actions\nBrief post-reward pause', '#2DD4BF', -38],
    ['VI (Steady)', 'Unannounced pop quizzes\nUnpredictable clock time', '#38BDF8', 36],
    ['FI (Scalloped)', 'Weekly Friday quiz\nPause then deadline surge', '#FB923C', 110],
  ];
  legs.forEach(([hd, desc, col, cy]) => {
    E('rect', { x: 184, y: cy - 32, width: 158, height: 64, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, schG);
    T(schG, 263, cy - 10, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(schG, 263, cy + 9, desc, { size: 11.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 15 });
  });

  E('rect', { x: -332, y: 164, width: 664, height: 48, rx: 12, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2 }, schG);
  T(schG, 0, 194, '**Shaping:** Reinforce successive approximations to build complex new skills!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. [HL] Overjustification Effect ('hlover')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, hlG);
  const hlChip = chip(hlG, 'HL EXTENSION · MOTIVATION & TECHNOLOGY', { size: 17, fill: '#0369A1', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(hlChip, 0, -184);
  T(hlG, 0, -134, 'OVERJUSTIFICATION EFFECT  (LEPPER ET AL., 1973)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hlG, 0, -104, 'Deci & Ryan\'s Self-Determination Theory (SDT): Extrinsic rewards can crowd out autonomy', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const mInt1 = meter(hlG, { w: 540, h: 36, color: '#22C55E', track: '#1E293B', label: 'Intrinsic Enjoyment BEFORE Expected Tangible Rewards: High', labelSize: 16.5, labelFill: '#86EFAC' });
  tr(mInt1, -270, -24);
  const mInt2 = meter(hlG, { w: 540, h: 36, color: '#EF4444', track: '#1E293B', label: 'Voluntary Engagement AFTER Expected Rewards Cease: Drops!', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mInt2, -270, 74);

  E('rect', { x: -322, y: 138, width: 644, height: 64, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, hlG);
  T(hlG, 0, 166, 'Adding expected extrinsic rewards to an already enjoyable task shifts', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hlG, 0, 190, 'perceived control outward — qualifying pure Skinnerian **Perspective**!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 4. Bandura (1961, 1963) + ARRM ('bandura')
  const banG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, banG);
  T(banG, 0, -184, 'OBSERVATIONAL LEARNING  (BANDURA, 1961 · 1963)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -330, y: -156, width: 660, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, banG);
  T(banG, 0, -126, '**Bobo Doll (1961):** Children imitated aggressive adult models without direct reward.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(banG, 0, -98, '**Vicarious Reinforcement (1963):** Imitation rose if model rewarded, fell if punished.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  T(banG, 0, -52, 'SOCIAL COGNITIVE MEDIATORS  (MNEMONIC: A–R–R–M)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const arrm = [
    ['A', 'ATTENTION', 'Notice model & key cues', '#38BDF8', -246],
    ['R', 'RETENTION', 'Encode mental image', '#2DD4BF', -82],
    ['R', 'REPRODUCTION', 'Motor capability to act', '#FBBF24', 82],
    ['M', 'MOTIVATION', 'Vicarious reward & self-efficacy', '#F472B6', 246],
  ].map(([lt, nm, desc, col, cx]) => {
    const ng = G(banG); tr(ng, cx, 46);
    E('rect', { x: -74, y: -74, width: 148, height: 162, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -32, lt, { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ng, 0, 2, nm, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    const wrapL = ibpsyWrap(desc, 13.5, 130, FB, 700);
    wrapL.forEach((l, k) => T(ng, 0, 32 + k * 20, l, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return ng;
  });

  T(banG, 0, 192, 'Bridges behaviourism to internal cognition + **self-efficacy**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Rizzolatti et al. (1996) Mirror Neurons & Reductionism Critique ('mirror')
  const mirG = ibpsyCompare(d.fg,
    { title: 'MIRROR NEURONS (BIO)', col: '#F472B6',
      body: '• **Rizzolatti et al. (1996):** Macaque ventral premotor **F5** cells fire when grasping AND watching\n• **Iacoboni:** Human fronto-parietal mirror network via fMRI' },
    { title: 'CAUSALITY & MEASUREMENT', col: '#38BDF8',
      body: '• Human fMRI voxels average **millions** of neurons (correlational)\n• Reducing human cultural learning to macaque cells = **biological reductionism**\n• Bandura\'s **ARRM** remains vital!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('schedules') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hlover') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('bandura') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mirror') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'deadpan' } } });

  d.pop(qG, at('quadrant') + 0.06, end('quadrant') + 0.2, 780, 385);
  d.pop(schG, at('schedules') + 0.06, end('schedules') + 0.2, 780, 385);
  d.pop(hlG, at('hlover') + 0.06, end('hlover') + 0.2, 780, 385);
  d.pop(banG, at('bandura') + 0.06, end('bandura') + 0.2, 780, 385);
  d.pop(mirG, at('mirror') + 0.06, end('mirror') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('quadrant') && t <= end('quadrant') + 0.3) {
      [cPR, cNR, cPP, cNP].forEach((c, i) => op(c, P(t, at('quadrant') + 0.2 + i * 0.9, 0.38, pop)));
      attr(cNR.box, 'stroke-width', 3 + 2.5 * wave(t, 1.0));
    }
    if (t >= at('schedules') && t <= end('schedules') + 0.3) {
      pFR.setAttribute('stroke-dashoffset', (1 - P(t, mid('schedules', 0.14), 0.9, easeOut)).toFixed(4));
      pVR.setAttribute('stroke-dashoffset', (1 - P(t, mid('schedules', 0.32), 0.9, easeOut)).toFixed(4));
      pFI.setAttribute('stroke-dashoffset', (1 - P(t, mid('schedules', 0.56), 0.9, easeOut)).toFixed(4));
      pVI.setAttribute('stroke-dashoffset', (1 - P(t, mid('schedules', 0.72), 0.9, easeOut)).toFixed(4));
    }
    if (t >= at('hlover') && t <= end('hlover') + 0.3) {
      mInt1.set(0.88 * P(t, at('hlover') + 0.2, 0.8, easeOut));
      mInt2.set(0.36 * P(t, mid('hlover', 0.42), 0.9, easeOut));
    }
    if (t >= at('bandura') && t <= end('bandura') + 0.3) {
      arrm.forEach((ng, i) => op(ng, P(t, mid('bandura', 0.42) + i * 0.38, 0.35, pop)));
    }
  };
});
