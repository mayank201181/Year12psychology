/* Scene 2: 7.2 HL Motivation: Brain & SDT.
   Showpiece 1: Mesolimbic Dopamine RPE Oscilloscope (Schultz et al., 1997): +RPE, 0 RPE, -RPE.
   Showpiece 2: 'Wanting' vs 'Liking' Neural Dissociation (Berridge & Robinson, 1998).
   Showpiece 3: Self-Determination Theory 3-Need CAR Engine + 6-Stage Internalization Continuum.
   Showpiece 4: Overjustification Crowding-Out Bars (Lepper et al., 1973; Deci, 1971) + 40->26 (35%) math.
   Showpiece 5: Dweck vs Sisk et al. (2018) Meta-Analysis + Iyengar & Lepper (1999) IOAM vs SOAM bars. */
scene('dopamine', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('schema'); d.who('dr_bose'); d.who('maya12'); d.who('method');

  // 1. Showpiece 1: Mesolimbic Dopamine RPE Oscilloscope (Schultz et al., 1997) ('rpe')
  const rpG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, rpG);
  T(rpG, 0, -192, 'REWARD PREDICTION ERROR · SCHULTZ ET AL. (1997)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pathway bar at top: VTA -> NAc -> PFC
  const pwNodes = [['VTA', -254, '#F06A8A'], ['Nucleus Accumbens', 0, '#C084FC'], ['PFC', 254, '#38BDF8']];
  pwNodes.forEach(([txt, cx, col]) => {
    const cp = chip(rpG, txt, { size: 15, fill: 'rgba(15,23,42,0.92)', stroke: col, sw: 2.5, color: '#FFFFFF' });
    tr(cp, cx, -144);
  });
  arrow(rpG, -210, -144, -108, -144, { color: '#FFE45C', width: 3.5, head: 10 });
  arrow(rpG, 108, -144, 210, -144, { color: '#FFE45C', width: 3.5, head: 10 });

  // Formula badge
  T(rpG, 0, -104, 'RPE  =  R_actual  −  R_expected', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  // Three oscilloscope trace panels
  const traces = [
    ['+RPE · UNEXPECTED', '#56D69B', 'Phasic VTA → NAc burst!\nDrives cue learning', 'M-82,18 L-48,18 L-36,-28 L-24,18 L-12,-32 L0,18 L12,-24 L24,18 L82,18', -222],
    ['0 RPE · EXPECTED', '#C084FC', 'Burst shifts to CUE;\npredictable outcome flat', 'M-82,18 L-60,18 L-48,-22 L-36,18 L82,18', 0],
    ['−RPE · OMITTED', '#FB923C', 'Firing dips BELOW\nbaseline (disappointment)', 'M-82,6 L-28,6 L-12,34 L22,34 L36,6 L82,6', 222],
  ].map(([hd, col, sub, pathD, cx]) => {
    const tg = G(rpG); tr(tg, cx, 32);
    E('rect', { x: -102, y: -112, width: 204, height: 224, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -82, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -86, y1: 18, x2: 86, y2: 18, stroke: 'rgba(148,163,184,0.3)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, tg);
    const pl = E('path', { d: pathD, fill: 'none', stroke: col, 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tg);
    T(tg, 0, 68, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return pl;
  });

  T(rpG, 0, 186, 'Explains why unpredictable **variable-ratio** chests & notifications grip attention!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece 2: 'Wanting' vs 'Liking' (Berridge & Robinson, 1998) ('wantlike')
  const wlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#C084FC', 'stroke-width': 4 }, wlG);
  T(wlG, 0, -180, 'INCENTIVE SALIENCE · BERRIDGE & ROBINSON (1998)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -140, width: 312, height: 238, rx: 16, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 3 }, wlG);
  T(wlG, -170, -104, 'WANTING (INCENTIVE SALIENCE)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(wlG, -170, -74, 'Mesolimbic Dopamine (VTA → NAc)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wlG, -170, -34, '• Motivational **craving** & effort\n• Cue-triggered pursuit\n• Dopamine depletion abolishes\n  seeking behaviour completely!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDA4AF', font: FB, lh: 26 });

  E('rect', { x: 14, y: -140, width: 312, height: 238, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, wlG);
  T(wlG, 170, -104, 'LIKING (HEDONIC PLEASURE)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(wlG, 170, -74, 'Opioid & Endocannabinoid Hotspots', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wlG, 170, -34, '• Sensory **pleasure** reaction\n• Dopamine-depleted animals\n  STILL show pleasure smiles when\n  sugar touches their tongues!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 26 });

  E('rect', { x: -326, y: 118, width: 652, height: 76, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 2.5 }, wlG);
  T(wlG, 0, 150, 'Explains compulsive gaming, gambling & **joyless scrolling**:', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(wlG, 0, 178, 'High cue-triggered **wanting** persists long after **liking** fades!', { size: 16, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#FDA4AF', font: FB });

  // 3. Showpiece 3: SDT CAR Engine & 6-Stage Internalization Continuum ('sdt')
  const sdG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, sdG);
  T(sdG, 0, -192, 'SELF-DETERMINATION THEORY · DECI & RYAN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sdG, 0, -160, 'Internalization Continuum (NOT a crude intrinsic vs extrinsic binary!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const stages = [
    ['Amotivation', 'No drive', '#64748B'],
    ['External', 'Rewards/fines', '#FB923C'],
    ['Introjected', 'Guilt / ego', '#F5B731'],
    ['Identified', 'Valued goal', '#38BDF8'],
    ['Integrated', 'Self-aligned', '#C084FC'],
    ['Intrinsic', 'Pure joy', '#22C55E'],
  ];
  const stageEls = stages.map(([nm, sub, col], i) => {
    const x = -280 + i * 112;
    const sg = G(sdG); tr(sg, x, -82);
    E('rect', { x: -50, y: -48, width: 100, height: 96, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, 0, -8, nm, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 18, sub, { size: 12, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return sg;
  });
  const contArr = arrow(sdG, -320, -16, 320, -16, { color: '#56D69B', width: 4, head: 12 });
  T(sdG, 0, 12, 'Increasing Autonomy & Internalization →', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3 CAR Need Cylinders
  const carEls = [
    ['C · COMPETENCE', 'Mastery, skill &\noptimal challenge', '#2DD4BF', -222],
    ['A · AUTONOMY', 'Volitional choice\n(≠ working alone!)', '#C084FC', 0],
    ['R · RELATEDNESS', 'Belonging, respect\n& trusted bonds', '#38BDF8', 222],
  ].map(([hd, sub, col, cx]) => {
    const cg = G(sdG); tr(cg, cx, 118);
    E('rect', { x: -102, y: -70, width: 204, height: 140, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, 0, -34, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 4, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
    return cg;
  });

  // 4. Showpiece 4: Overjustification Crowding-Out Bars (Lepper et al., 1973) ('overjust')
  const ojG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, ojG);
  T(ojG, 0, -192, 'OVERJUSTIFICATION EFFECT · LEPPER ET AL. (1973)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ojG, 0, -162, 'Marker-loving nursery children — Free-play drawing 2 weeks later (Deci, 1971 CET)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bar chart area
  const ojBase = 54;
  E('line', { x1: -286, y1: ojBase, x2: 286, y2: ojBase, stroke: '#CBD5E1', 'stroke-width': 2.5 }, ojG);
  const ojBars = [
    ['Expected Award', 'Promised upfront', 82, '#FF6B6B', -180, '~HALF time!'],
    ['Unexpected Award', 'Surprise afterwards', 160, '#56D69B', 0, 'High (intact)'],
    ['No Award', 'Control baseline', 156, '#38BDF8', 180, 'High (intact)'],
  ].map(([nm, sub, hMax, col, cx, topLbl]) => {
    const r = E('rect', { x: cx - 50, y: ojBase, width: 100, height: 0, rx: 8, fill: col }, ojG);
    const lb = T(ojG, cx, ojBase - 10, topLbl, { size: 14.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(ojG, cx, ojBase + 24, nm, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ojG, cx, ojBase + 46, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { r, lb, hMax };
  });

  E('rect', { x: -328, y: 120, width: 656, height: 88, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FB923C', 'stroke-width': 2.5 }, ojG);
  T(ojG, 0, 152, 'Crowding-out requires ALL 3: **Expected** + **Tangible** + **Controlling** rewards!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ojG, 0, 184, 'Unexpected praise or **informational feedback** affirming Competence can **boost** drive!', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#56D69B', font: FB });

  // 5. Worked Math: 40 -> 26 min = 35% drop ('readmath')
  const rmG = ibpsySteps(d.fg, 'WORKED MATH · OVERJUSTIFICATION READING DROP', [
    ['BASELINE', 'Voluntary reading: **40 min / week**'],
    ['AFTER', 'After vouchers stopped: **26 min / week**'],
    ['DECREASE', '**40 − 26 = 14 min** drop in reading'],
    ['% DECLINE', '**(14 ÷ 40) × 100 = 35% decline**!'],
  ], { w: 710, stroke: IBPSY.gold });

  // 6. Dweck vs Sisk et al. (2018) ('mindset')
  const msG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, msG);
  T(msG, 0, -184, 'GROWTH MINDSET · DWECK vs SISK ET AL. (2018)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -148, width: 312, height: 118, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, msG);
  T(msG, -170, -114, 'MASTERY GOALS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(msG, -170, -82, 'Growth mindset: ability is\nmalleable through strategy & effort', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  E('rect', { x: 14, y: -148, width: 312, height: 118, rx: 14, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 2.5 }, msG);
  T(msG, 170, -114, 'PERFORMANCE GOALS', { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(msG, 170, -82, 'Fixed mindset: proving ability\nor avoiding looking incapable', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  E('rect', { x: -326, y: -8, width: 652, height: 210, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 3 }, msG);
  T(msG, 0, 28, 'SISK ET AL. (2018) META-ANALYSIS · 273 EFFECTS · N > 365,000', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const mR = meter(msG, { w: 540, h: 22, color: '#38BDF8', track: '#1E293B', label: 'Average correlation with grades: r ≈ 0.10 (intervention d ≈ 0.08 — very small!)', labelSize: 14.5, labelFill: '#FFFFFF' });
  tr(mR, -270, 74);
  T(msG, 0, 134, '✓ Meaningfully larger gains for **academically at-risk & lower-SES** students!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(msG, 0, 168, '✗ **Responsibility:** Overselling mindset risks individualizing structural poverty!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 7. Showpiece 5: Iyengar & Lepper (1999) + Yu & Yang (1994) IOAM vs SOAM ('iyengar')
  const iyG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, iyG);
  T(iyG, 0, -192, 'CULTURE × CHOICE · IYENGAR & LEPPER (1999)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iyG, 0, -162, '7-to-9-year-old Anglo-American vs Asian-American children solving anagrams', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const iyBase = 64;
  E('line', { x1: -292, y1: iyBase, x2: 292, y2: iyBase, stroke: '#CBD5E1', 'stroke-width': 2.5 }, iyG);
  // Two groups: Anglo-American (Personal Peak vs Mother Mid) & Asian-American (Personal Mid vs Mother Peak)
  const iyBars = [
    [-196, 142, '#38BDF8', 'Personal\n(PEAK)'],
    [-124, 92, '#FB923C', 'Mother/Peer'],
    [124, 96, '#38BDF8', 'Personal'],
    [196, 146, '#56D69B', 'Mother/Peer\n(PEAK)'],
  ].map(([cx, hMax, col, lbl]) => {
    const r = E('rect', { x: cx - 28, y: iyBase, width: 56, height: 0, rx: 6, fill: col }, iyG);
    const tTop = T(iyG, cx, iyBase - 10, lbl, { size: 12.5, weight: 800, anchor: 'middle', fill: col, font: FB, lh: 16 });
    return { r, tTop, hMax };
  });
  T(iyG, -160, iyBase + 28, 'Anglo-American Kids', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(iyG, -160, iyBase + 50, 'IOAM (Self-set goals)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(iyG, 160, iyBase + 28, 'Asian-American Kids', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(iyG, 160, iyBase + 50, 'SOAM (Yu & Yang, 1994)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -328, y: 128, width: 656, height: 78, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, iyG);
  T(iyG, 0, 158, 'SDT Nuance: Asian-American kids **voluntarily endorsed** mothers\' choices —', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(iyG, 0, 186, '**Autonomy** (volition ≠ working alone) & **Relatedness** worked together!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('wantlike') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('sdt') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('overjust') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('readmath') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mindset') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('iyengar') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(rpG, at('rpe') + 0.06, end('rpe') + 0.2, 780, 385);
  d.pop(wlG, at('wantlike') + 0.06, end('wantlike') + 0.2, 780, 385);
  d.pop(sdG, at('sdt') + 0.06, end('sdt') + 0.2, 780, 385);
  d.pop(ojG, at('overjust') + 0.06, end('overjust') + 0.2, 780, 385);
  d.pop(rmG, at('readmath') + 0.06, end('readmath') + 0.2, 780, 385);
  d.pop(msG, at('mindset') + 0.06, end('mindset') + 0.2, 780, 385);
  d.pop(iyG, at('iyengar') + 0.06, end('iyengar') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rpe') && t <= end('rpe') + 0.3) {
      traces.forEach((pl, i) => {
        const pT = P(t, at('rpe') + 0.35 + i * 1.15, 0.95, easeOut);
        pl.setAttribute('stroke-dashoffset', (1 - pT).toFixed(4));
      });
    }
    if (t >= at('sdt') && t <= end('sdt') + 0.3) {
      stageEls.forEach((sg, i) => op(sg, P(t, at('sdt') + 0.12 + i * 0.28, 0.35, pop)));
      contArr.set(P(t, at('sdt') + 0.3, 1.5, easeOut));
      carEls.forEach((cg, i) => op(cg, P(t, mid('sdt', 0.42) + i * 0.55, 0.4, pop)));
    }
    if (t >= at('overjust') && t <= end('overjust') + 0.3) {
      const pB = P(t, at('overjust') + 0.25, 1.25, easeOut);
      ojBars.forEach(({ r, lb, hMax }) => {
        const hh = hMax * pB;
        attr(r, 'y', ojBase - hh); attr(r, 'height', hh);
        attr(lb, 'y', ojBase - hh - 10); op(lb, pB);
      });
    }
    if (t >= at('readmath') && t <= end('readmath') + 0.3) {
      rmG.step(1 + 3.5 * P(t, at('readmath') + 0.1, end('readmath') - at('readmath') - 0.6, linear));
    }
    if (t >= at('mindset') && t <= end('mindset') + 0.3) {
      mR.set(0.14 * P(t, mid('mindset', 0.3), 1.0, easeOut));
    }
    if (t >= at('iyengar') && t <= end('iyengar') + 0.3) {
      const pI = P(t, at('iyengar') + 0.25, 1.2, easeOut);
      iyBars.forEach(({ r, tTop, hMax }) => {
        const hh = hMax * pI;
        attr(r, 'y', iyBase - hh); attr(r, 'height', hh);
        attr(tTop, 'y', iyBase - hh - 26); op(tTop, pI);
      });
    }
  };
});
