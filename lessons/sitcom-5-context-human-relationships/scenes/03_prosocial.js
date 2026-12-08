/* Scene 3: 5.3 Prosociality, Kin & Empathy.
   Showpiece: Hamilton's Rule Kin-Selection Calculator (rB > C) with animated relatedness bars
   (1.0, 0.5, 0.25, 0.125) and worked 3 first cousins (1.125 < 1.2 -> NO) vs 1 full sibling (3 > 2 -> YES),
   plus Prosocial vs Altruism distinction, Madsen (2007) & Trivers (1971), Batson (1981) Elaine 2x2
   matrix, and Levine (2001) 23-city helping spectrum (93% Rio to 40% KL). */
scene('prosocial', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('synapse'); d.who('schema'); d.who('maya12');

  // 1. Prosocial vs Altruism Distinction ('defs')
  const defG = ibpsyCompare(d.fg,
    { title: 'PROSOCIAL BEHAVIOUR', col: IBPSY.sky, body: '**Umbrella Term:**\nAny voluntary action intended to benefit another person.\n**May include** external reward, praise, or reciprocity!' },
    { title: 'ALTRUISM (NARROWER)', col: IBPSY.good, body: '**Pure Subset:**\nHelping driven by concern for another\'s welfare at **personal cost**, with **NO expectation of reward**!' },
    { w: 720 });

  // 2. Showpiece: Hamilton's Rule (1964) Relatedness Bars & Worked Rescue ('hamilton')
  const hamG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.good, 'stroke-width': 4 }, hamG);
  T(hamG, 0, -186, "HAMILTON'S RULE (1964):  r × B  >  C", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hamG, 0, -154, 'Genetic Relatedness (r) × Recipient Benefit (B)  >  Actor Cost (C)', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Left panel: Exact r bars
  E('rect', { x: -332, y: -128, width: 324, height: 324, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#22C55E', 'stroke-width': 2 }, hamG);
  T(hamG, -170, -98, 'EXACT RELATEDNESS (r)', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const mMZ = meter(hamG, { w: 268, h: 24, color: '#15803D', track: '#1E293B', label: 'Identical (MZ) twin: r = 1.00', labelSize: 14.5, labelFill: '#FFFFFF' });
  tr(mMZ, -304, -52);
  const mSib = meter(hamG, { w: 268, h: 24, color: '#22C55E', track: '#1E293B', label: 'Full sibling / Parent: r = 0.50', labelSize: 14.5, labelFill: '#FFFFFF' });
  tr(mSib, -304, 14);
  const mHalf = meter(hamG, { w: 268, h: 24, color: '#4ADE80', track: '#1E293B', label: 'Half-sib / GP / Aunt: r = 0.25', labelSize: 14.5, labelFill: '#FFFFFF' });
  tr(mHalf, -304, 80);
  const mCou = meter(hamG, { w: 268, h: 24, color: '#86EFAC', track: '#1E293B', label: 'First cousin: r = 0.125', labelSize: 14.5, labelFill: '#FFE45C' });
  tr(mCou, -304, 146);

  // Right panel: Worked Calculations
  const calc1 = G(hamG);
  E('rect', { x: 10, y: -128, width: 322, height: 158, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 2.5 }, calc1);
  T(calc1, 171, -98, 'WORKED: 3 FIRST COUSINS', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(calc1, 171, -68, 'Cost C = 1.2 · Each B = 3 · r = 0.125', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(calc1, 171, -36, '3 × (0.125 × 3) = **1.125 < 1.2**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FCA5A5', font: FB });
  T(calc1, 171, -2, '✗ NOT favoured! (4 cousins → 1.5 > 1.2)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const calc2 = G(hamG);
  E('rect', { x: 10, y: 46, width: 322, height: 150, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, calc2);
  T(calc2, 171, 78, 'CHECK: 1 FULL SIBLING', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(calc2, 171, 108, 'Cost C = 2 · Benefit B = 6 · r = 0.5', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(calc2, 171, 140, 'rB = 0.5 × 6 = **3.0 > 2.0**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(calc2, 171, 174, '✓ Kin altruism favoured!', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 3. Madsen et al. (2007) + Trivers (1971) ('madsen')
  const madG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, madG);
  T(madG, 0, -184, 'KIN EVIDENCE (MADSEN, 2007)  &  NON-KIN (TRIVERS, 1971)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wall-sit persistence graph
  E('rect', { x: -328, y: -152, width: 656, height: 214, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, madG);
  T(madG, -302, -122, 'Madsen et al. (2007) · UK & South African (Zulu) Painful Wall-Sit', { size: 16, weight: 800, fill: '#5EEAD4' });
  E('line', { x1: -272, y1: 28, x2: 180, y2: 28, stroke: '#94A3B8', 'stroke-width': 2.5 }, madG);
  E('line', { x1: -272, y1: 28, x2: -272, y2: -94, stroke: '#94A3B8', 'stroke-width': 2.5 }, madG);
  const madCurve = E('path', { d: 'M -242 16 L -108 -18 L 24 -52 L 156 -86', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, madG);
  [[-242, 16, 'r=0'], [-108, -18, '0.125'], [24, -52, '0.25'], [156, -86, '0.50']].forEach(([cx, cy, lbl]) => {
    E('circle', { cx, cy, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, madG);
    T(madG, cx, 48, lbl, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(madG, 250, -54, 'Bio–Soc\nInteraction:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });
  T(madG, 250, 4, 'Women also\nheld long for\nclose friends!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB, lh: 19 });

  // Trivers Reciprocal Altruism box
  E('rect', { x: -328, y: 78, width: 656, height: 124, rx: 16, fill: 'rgba(124,58,237,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, madG);
  T(madG, 0, 112, 'RECIPROCAL ALTRUISM  (TRIVERS, 1971) — HELPING NON-KIN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(madG, 0, 146, 'Evolves when partners: **1. Interact repeatedly** · **2. Remember past favours**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(madG, 0, 174, '**3. Detect & exclude cheaters** → long-term gains beat short-term costs!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#56D69B', font: FB });

  // 4. Batson et al. (1981) Elaine Shock 2x2 Matrix ('batson')
  const batG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, batG);
  T(batG, 0, -184, 'EMPATHY–ALTRUISM HYPOTHESIS  (BATSON ET AL., 1981)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(batG, 0, -154, 'Elaine Shock Experiment: High vs Low Empathy × Easy vs Difficult Escape', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2x2 grid headers
  T(batG, -34, -112, 'EASY ESCAPE', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(batG, 200, -112, 'DIFFICULT ESCAPE', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(batG, -242, -32, 'LOW\nEMPATHY', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 22 });
  T(batG, -242, 76, 'HIGH\nEMPATHY', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC', lh: 22 });

  const cells = [
    [-34, -36, 'LOW HELPING', 'Walked away!\n(egoistic relief)', 'rgba(239,68,68,0.16)', '#F87171', false],
    [200, -36, 'HIGH HELPING', 'Stayed to stop\nown distress', 'rgba(245,183,49,0.14)', '#F5B731', false],
    [-34, 72, 'HIGH HELPING! ★', 'Took shocks even\nwhen exit was easy!', 'rgba(34,197,94,0.24)', '#22C55E', true],
    [200, 72, 'HIGH HELPING', 'Volunteered to\nhelp Elaine', 'rgba(34,197,94,0.16)', '#56D69B', false],
  ].map(([cx, cy, hd, sub, fill, col, star]) => {
    const cg = G(batG); tr(cg, cx, cy);
    const bx = E('rect', { x: -108, y: -46, width: 216, height: 92, rx: 14, fill, stroke: col, 'stroke-width': star ? 4 : 2.5 }, cg);
    T(cg, 0, -14, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: star ? '#FFE45C' : col });
    T(cg, 0, 12, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });
    cg.bx = bx; cg.star = star;
    return cg;
  });

  T(batG, 0, 180, 'Counter-view (**Cialdini et al., 1987**): subtle egoistic **negative-state relief**.', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 5. Levine et al. (2001) 23-City Helping Spectrum ('levine')
  const levG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, levG);
  T(levG, 0, -184, 'CROSS-CULTURAL HELPING  (LEVINE ET AL., 2001)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(levG, 0, -152, '23 Major Cities · Field Tests: Dropped Pen · Hurt Leg · Blind Pedestrian', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const mRio = meter(levG, { w: 540, h: 38, color: '#22C55E', track: '#1E293B', label: 'Highest — Rio de Janeiro, Brazil: 93% helped', labelSize: 17, labelFill: '#86EFAC' });
  tr(mRio, -270, -76);
  const mKL = meter(levG, { w: 540, h: 38, color: '#FB923C', track: '#1E293B', label: 'Lowest — Kuala Lumpur, Malaysia: 40% helped', labelSize: 17, labelFill: '#FDBA74' });
  tr(mKL, -270, 26);

  E('rect', { x: -326, y: 102, width: 652, height: 100, rx: 16, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, levG);
  T(levG, 0, 136, 'WHAT PREDICTED HELPING BEST?', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(levG, 0, 168, 'Cultural **simpatía** (warm harmony) & **slower economic pace** beat I/C labels!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hamilton') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('madsen') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('batson') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('levine') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(defG, at('defs') + 0.06, end('defs') + 0.2, 780, 385);
  d.pop(hamG, at('hamilton') + 0.06, end('hamilton') + 0.2, 780, 385);
  d.pop(madG, at('madsen') + 0.06, end('madsen') + 0.2, 780, 385);
  d.pop(batG, at('batson') + 0.06, end('batson') + 0.2, 780, 385);
  d.pop(levG, at('levine') + 0.06, end('levine') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('hamilton') && t <= end('hamilton') + 0.3) {
      const p = P(t, at('hamilton') + 0.2, 1.1, easeOut);
      mMZ.set(1.0 * p);
      mSib.set(0.5 * p);
      mHalf.set(0.25 * p);
      mCou.set(0.125 * p);
      op(calc1, P(t, mid('hamilton', 0.34), 0.4, pop));
      op(calc2, P(t, mid('hamilton', 0.56), 0.4, pop));
    }
    if (t >= at('madsen') && t <= end('madsen') + 0.3) {
      const p = P(t, at('madsen') + 0.25, 1.2, easeOut);
      madCurve.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
    }
    if (t >= at('batson') && t <= end('batson') + 0.3) {
      cells.forEach((cg, i) => {
        op(cg, P(t, at('batson') + 0.15 + i * 0.35, 0.35, pop));
        if (cg.star) attr(cg.bx, 'stroke-width', 3.5 + 2.5 * wave(t, 1.1));
      });
    }
    if (t >= at('levine') && t <= end('levine') + 0.3) {
      const p = P(t, at('levine') + 0.25, 1.0, easeOut);
      mRio.set(0.93 * p);
      mKL.set(0.40 * p);
    }
  };
});
