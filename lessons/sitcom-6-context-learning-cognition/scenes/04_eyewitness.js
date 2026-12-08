/* Scene 4: 6.4 Eyewitness Memory & Reform.
   Showpiece 1: Animated Loftus & Palmer (1974) Exp 1 Speed Bar Chart (40.8 down to 31.8 mph) +
   Exp 2 False Broken Glass (32% vs 14% vs 12%) supporting memory-alteration blending.
   Loftus & Pickrell (1995) Lost in the Mall (25%, 6/24) + Worked Relative Risk Ratio (2.8x).
   Lab vs Field balance (Yuille & Cutshall, 1986: 13 real witnesses, 79-84% accuracy).
   3-Column Encoding Distortion board (Weapon Focus 38.9% -> 11.1%, Deffenbacher Stress, Meissner & Brigham Own-Race Bias).
   Cognitive Interview 4 Pillars (C-R-R-C; Fisher & Geiselman, 1992; Kohnken et al., 1999: +35-41%) + Double-Blind Lineups. */
scene('eyewitness', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('method'); d.who('dr_bose'); d.who('synapse');

  // 1. Showpiece 1: Loftus & Palmer (1974) Exp 1 & Exp 2 ('loftus1')
  const lofG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, lofG);
  T(lofG, 0, -192, 'RECONSTRUCTIVE MEMORY · LOFTUS & PALMER (1974)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lofG, 0, -162, 'Bartlett (1932) Schemas → Exp 1 (N = 45 US Students): Mean Speed Estimate (mph) by Verb', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Axes for 5 bars (y=60 baseline, scale = 4.0 px per mph -> 40.8 = 163px)
  E('line', { x1: -302, y1: 60, x2: 315, y2: 60, stroke: '#CBD5E1', 'stroke-width': 3 }, lofG);
  E('line', { x1: -302, y1: 60, x2: -302, y2: -135, stroke: '#CBD5E1', 'stroke-width': 3 }, lofG);
  [[0, 60], [20, -20], [40, -100]].forEach(([v, y]) => {
    E('line', { x1: -308, y1: y, x2: 315, y2: y, stroke: 'rgba(148,163,184,0.2)', 'stroke-width': 1.5 }, lofG);
    T(lofG, -314, y + 5, String(v), { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });

  const verbs = [
    ['Smashed', 40.8, '#EF4444', -240],
    ['Collided', 39.3, '#F97316', -120],
    ['Bumped', 38.1, '#F59E0B', 0],
    ['Hit', 34.0, '#38BDF8', 120],
    ['Contacted', 31.8, '#2DD4BF', 240],
  ].map(([nm, mph, col, cx]) => {
    const bar = E('rect', { x: cx - 36, y: 60, width: 72, height: 0, rx: 6, fill: col }, lofG);
    const val = T(lofG, cx, 50, mph.toFixed(1), { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(lofG, cx, 86, nm, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    return { bar, val, mph };
  });

  // Exp 2 broken glass box at bottom
  const exp2 = G(lofG);
  E('rect', { x: -328, y: 112, width: 656, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FCA5A5', 'stroke-width': 2.5 }, exp2);
  T(exp2, 0, 144, 'EXP 2 (N = 150, 1 Week Later — NO Broken Glass in Video!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(exp2, 0, 174, 'Falsely recalled broken glass:  **Smashed: 32%**  |  **Hit: 14%**  |  **Control: 12%**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(exp2, 0, 198, 'Supports **memory-alteration (blending)** — counters "response-bias only"!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 2. Loftus & Pickrell (1995) + Worked Relative Risk Ratio ('mall')
  const mallG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, mallG);
  T(mallG, 0, -180, 'FALSE MEMORIES & MISINFORMATION RISK RATIO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -148, width: 652, height: 144, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 3 }, mallG);
  T(mallG, 0, -114, 'LOFTUS & PICKRELL (1995) · "LOST IN THE MALL"', { size: 18, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(mallG, 0, -82, '24 adults read 3 real family stories + 1 fabricated childhood event.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const m25 = chip(mallG, '25%  (6 OF 24)  DEVELOPED FALSE MEMORIES!', { size: 18, fill: '#581C87', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(m25, 0, -36);

  E('rect', { x: -326, y: 18, width: 652, height: 178, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, mallG);
  T(mallG, 0, 52, 'WORKED EXAMPLE · RELATIVE RISK RATIO (RR)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mallG, 0, 86, 'Leading verb ("smashed"):  **28 ÷ 80 = 35%**   |   Control:  **10 ÷ 80 = 12.5%**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mallG, 0, 128, 'RR = 35% ÷ 12.5% = 2.8×', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mallG, 0, 168, 'Responsibility: Implanting stressful false memories requires thorough debriefing!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Lab vs Field Validity Balance: Yuille & Cutshall (1986) ('yuille')
  const yuiG = ibpsyCompare(d.fg,
    { title: 'LAB: LOFTUS & PALMER', col: '#FB923C',
      body: '• **(1974):** Standardized crash films + random allocation → high **internal validity (Causality)**\n• Low-stakes video lacks real trauma → low **ecological validity**' },
    { title: 'FIELD: YUILLE & CUTSHALL', col: '#56D69B',
      body: '• **(1986):** Real Canadian gun-shop shooting (**13 actual witnesses**)\n• Interviewed **4–5 months later**: **~79–84% accurate** despite misleading questions!\n• Real personal stakes can buffer lab distortion!' },
    { w: 720 });

  // 4. Encoding Distortions Triple Board ('encoding')
  const encG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, encG);
  T(encG, 0, -184, 'THREE ENCODING DISTORTIONS (BEFORE QUESTIONING!)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eCols = [
    ['1. WEAPON FOCUS', 'Loftus, Loftus & Messo (1987)', 'Cheque: **38.9%** ID\nGun: **11.1%** ID\n\nEasterbrook cue\nnarrowing onto\nthreat starves face!', '#EF4444', -224],
    ['2. EXTREME STRESS', 'Deffenbacher et al. (2004)', '**27 studies** meta-analysis\n\nYerkes–Dodson:\namygdala & **cortisol**\nimpair PFC encoding\n& consolidation!', '#F59E0B', 0],
    ['3. OWN-RACE BIAS', 'Meissner & Brigham (2001)', '**39 studies** (~5,000)\n\n**1.40×** own-race hits\n**1.56×** other-race\nfalse alarms!\nExpertise + category', '#C084FC', 224],
  ].map(([hd, ref, body, col, cx]) => {
    const cg = G(encG); tr(cg, cx, 22);
    E('rect', { x: -104, y: -168, width: 208, height: 344, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -132, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -104, ref, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -84, y1: -88, x2: 84, y2: -88, stroke: col, 'stroke-width': 1.5, opacity: 0.45 }, cg);
    T(cg, 0, -56, body, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
    return cg;
  });

  // 5. Cognitive Interview (Fisher & Geiselman, 1992) + Double-Blind Lineups ('ci')
  const ciG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.emerald, 'stroke-width': 4 }, ciG);
  T(ciG, 0, -192, 'FORENSIC REFORM · COGNITIVE INTERVIEW (C–R–R–C)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ciG, 0, -162, 'Fisher & Geiselman (1992) — Tulving\'s Encoding Specificity (~2/3 early US DNA cases had witness errors)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pillars = [
    ['1. CONTEXT', 'Mentally rebuild scene (lighting, sounds, smells) & mood', '#A78BFA', -112],
    ['2. REPORT ALL', 'Share even minor / partial fragments without self-censoring', '#22C55E', -44],
    ['3. REVERSE ORDER', 'Recall backward from end — blocks schema script-filling!', '#38BDF8', 24],
    ['4. CHANGE VIEW', 'Retell from another bystander\'s angle (avoid guessing)', '#F59E0B', 92],
  ].map(([tag, desc, col, cy]) => {
    const rg = G(ciG); tr(rg, 0, cy);
    E('rect', { x: -330, y: -26, width: 660, height: 54, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -318, y: -16, width: 152, height: 34, rx: 8, fill: 'rgba(255,255,255,0.08)' }, rg);
    T(rg, -242, 7, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(rg, -152, 6, desc, { size: 14, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  E('rect', { x: -330, y: 138, width: 660, height: 74, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, ciG);
  T(ciG, 0, 168, '**Köhnken et al. (1999)** (55 studies): **+35–41% correct details** (trade-off: time + minor errors)', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ciG, 0, 196, 'Pair with **double-blind sequential lineups** to block administrator expectation bias!', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('mall') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('yuille') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('encoding') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ci') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(lofG, at('loftus1') + 0.06, end('loftus1') + 0.2, 780, 385);
  d.pop(mallG, at('mall') + 0.06, end('mall') + 0.2, 780, 385);
  d.pop(yuiG, at('yuille') + 0.06, end('yuille') + 0.2, 780, 385);
  d.pop(encG, at('encoding') + 0.06, end('encoding') + 0.2, 780, 385);
  d.pop(ciG, at('ci') + 0.06, end('ci') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('loftus1') && t <= end('loftus1') + 0.3) {
      verbs.forEach(({ bar, val, mph }, i) => {
        const p = P(t, at('loftus1') + 0.3 + i * 0.25, 0.7, easeOut);
        const h = mph * 4.0 * p;
        attr(bar, 'y', 60 - h); attr(bar, 'height', h);
        attr(val, 'y', 60 - h - 8); op(val, clamp(p * 2));
      });
      op(exp2, P(t, mid('loftus1', 0.52), 0.45, pop));
    }
    if (t >= at('encoding') && t <= end('encoding') + 0.3) {
      eCols.forEach((cg, i) => op(cg, P(t, at('encoding') + 0.2 + i * 1.4, 0.45, pop)));
    }
    if (t >= at('ci') && t <= end('ci') + 0.3) {
      pillars.forEach((rg, i) => op(rg, P(t, mid('ci', 0.24) + i * 0.65, 0.38, pop)));
    }
  };
});
