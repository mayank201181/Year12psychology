/* Scene 2: 5.2 Maintenance, Conflict & Breakdown.
   Showpiece 1: Gottman's Love Lab 5:1 Ratio Meter (1992, 2000) with 18:6 = 3:1 worked check.
   Showpiece 2: Gottman's Four Horsemen Radar (CCDS) highlighting CONTEMPT + antidotes.
   Showpiece 3: Rusbult's Investment Model (C = S - A + I; Le & Agnew, 2003; Mei bakery vignette)
   + Duck's 4-Phase Dissolution Bridge (I-D-S-G) with cultural & HL social media critique. */
scene('maintenance', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('dr_bose'); d.who('maya12'); d.who('method');

  // 1. Cognitive Maintenance: Attribution + Positive Illusions ('cogmaint')
  const cmG = ibpsyCompare(d.fg,
    { title: 'ENHANCING ATTRIBUTIONS', col: IBPSY.good, body: '**Bradbury & Fincham (1990):**\nKindness → internal & stable.\nSlips → external & temporary.\n**Positive illusions (Murray, 1996)** boost **accommodation** (Rusbult, 1991)!' },
    { title: 'DISTRESS-MAINTAINING', col: IBPSY.bad, body: '**Inverted Pattern:**\nKindness → luck / temporary.\nSlips → permanent character flaw!\nFeeds blame cycles & retaliation.' },
    { w: 720 });

  // 2. Showpiece 1: Gottman's 5:1 Ratio Meter ('gottman')
  const gotG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, gotG);
  T(gotG, 0, -184, "GOTTMAN & LEVENSON'S LOVE LAB  (1992, 2000)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gotG, 0, -152, '15-Min Conflict Coding (SPAFF + Heart Rate) · 80–90%+ Divorce Prediction Accuracy', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const mStab = meter(gotG, { w: 540, h: 34, color: '#22C55E', track: '#1E293B', label: 'STABLE COUPLES: ≥ 5 : 1 positive-to-negative ratio', labelSize: 16.5, labelFill: '#86EFAC' });
  tr(mStab, -270, -86);
  const mWork = meter(gotG, { w: 540, h: 34, color: '#F59E0B', track: '#1E293B', label: 'WORKED CHECK: 18 pos : 6 neg = 3 : 1 (Below 5:1 — Risk!)', labelSize: 16.5, labelFill: '#FFE45C' });
  tr(mWork, -270, 2);
  const mUnst = meter(gotG, { w: 540, h: 34, color: '#EF4444', track: '#1E293B', label: 'DISSOLVING COUPLES: ~0.8 : 1 (negativity overwhelms warmth)', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mUnst, -270, 90);

  const gotChip = chip(gotG, 'QUICK RULE: 4 negative acts need ≥ 20 positive acts (5 × 4 = 20)!', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(gotChip, 0, 184);

  // 3. Showpiece 2: Four Horsemen Radar ('horsemen')
  const hrG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.bad, 'stroke-width': 4 }, hrG);
  T(hrG, 0, -186, "GOTTMAN'S FOUR HORSEMEN RADAR  (C–C–D–S)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hrG, 0, -156, 'Mnemonic: "Critics Contemptuously Defend Stonewalls"', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const hCards = [
    [-174, -76, '1. CRITICISM', 'Attacking global character\nAntidote: gentle start-ups', '#FB923C', false],
    [174, -76, '2. CONTEMPT  ★ #1', 'Mockery · sarcasm · eye-rolling\nSTRONGEST divorce predictor!', '#EF4444', true],
    [-174, 52, '3. DEFENSIVENESS', 'Playing victim / counter-attack\nAntidote: take responsibility', '#C084FC', false],
    [174, 52, '4. STONEWALLING', 'Shutting down under flooding\nAntidote: 20-min calm break', '#38BDF8', false],
  ].map(([hx, hy, hd, desc, col, hot]) => {
    const cg = G(hrG); tr(cg, hx, hy);
    const box = E('rect', { x: -158, y: -52, width: 316, height: 108, rx: 14, fill: hot ? 'rgba(239,68,68,0.22)' : 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': hot ? 4 : 2.5 }, cg);
    T(cg, 0, -22, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: hot ? '#FFE45C' : col });
    T(cg, 0, 8, desc, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });
    cg.box = box; cg.hot = hot;
    return cg;
  });

  E('rect', { x: -332, y: 132, width: 664, height: 74, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#94A3B8', 'stroke-width': 2 }, hrG);
  T(hrG, 0, 162, '**Measurement Audit:** Lab reactivity (Hawthorne) · Early US heterosexual **WEIRD** samples', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(hrG, 0, 188, 'Observational correlation alone cannot prove which partner initiated decline.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Rusbult's Investment Model + Mei Vignette ('rusbult')
  const rusG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, rusG);
  T(rusG, 0, -184, "RUSBULT'S INVESTMENT MODEL  (1980, 1983)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eqChip = chip(rusG, 'Commitment  C = S (Satisfaction) − A (Alternatives) + I (Investment)', { size: 15.5, fill: 'rgba(124,58,237,0.35)', stroke: '#C084FC', sw: 3, color: '#FFFFFF' });
  tr(eqChip, 0, -126);
  T(rusG, 0, -76, 'Le & Agnew (2003) Meta-Analysis: 52 studies · 11,582 participants → ~61% of variance!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Mei worked example panel
  E('rect', { x: -328, y: -52, width: 656, height: 176, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, rusG);
  T(rusG, -304, -20, 'WORKED VIGNETTE: MEI (7-YEAR PARTNERSHIP)', { size: 16.5, weight: 800, fill: '#FFE45C' });
  T(rusG, -304, 14, '• **Low Satisfaction (S):** Emotionally unfulfilled for 2 years', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(rusG, -304, 44, '• **High Investment (I):** 7 yrs (intrinsic) + bakery & friends (extrinsic)', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(rusG, -304, 74, '• **Low Alternatives (A):** Worries she cannot afford solo rent', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(rusG, -304, 106, '→ High **Commitment** despite low S — key for **Responsibility**!', { size: 15, weight: 800, fill: '#FFE45C', boldFill: '#F06A8A', font: FB });

  E('rect', { x: -328, y: 142, width: 656, height: 64, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2 }, rusG);
  T(rusG, 0, 180, '**HL Motivation (SDT):** Autonomous care beats guilt-driven compliance for well-being!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // 5. Showpiece 3: Duck's 4-Phase Dissolution Bridge ('duck')
  const dkG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, dkG);
  T(dkG, 0, -184, "DUCK'S PHASE MODEL OF DISSOLUTION  (1982, 2007)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dkG, 0, -152, 'Mnemonic I–D–S–G: "Inside, Dialogue, Society, Grave"  (+ later 5th Resurrection)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const phases = [
    [-248, '1. INTRAPSYCHIC', 'Private brooding\n"Can\'t stand this"', '#C084FC'],
    [-82, '2. DYADIC', 'Confront / talk\n"Justified leaving"', '#38BDF8'],
    [84, '3. SOCIAL', 'Go public / allies\n"I mean it"', '#FB923C'],
    [250, '4. GRAVE-DRESS', 'Face-saving story\n"Now inevitable"', '#2DD4BF'],
  ].map(([px, hd, sub, col]) => {
    const pg = G(dkG); tr(pg, px, -20);
    E('rect', { x: -74, y: -74, width: 148, height: 148, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, pg);
    T(pg, 0, -36, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(pg, 0, 4, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return pg;
  });
  const dArrs = [
    arrow(dkG, -172, -20, -156, -20, { color: '#FFE45C', width: 4, head: 10 }),
    arrow(dkG, -6, -20, 10, -20, { color: '#FFE45C', width: 4, head: 10 }),
    arrow(dkG, 160, -20, 176, -20, { color: '#FFE45C', width: 4, head: 10 }),
  ];
  // Repair loopback arc
  const loopArc = E('path', { d: 'M 84 62 Q -82 146 -248 62', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, dkG);
  T(dkG, -82, 128, '↺ Repair can loop back at earlier thresholds (Dynamic Change!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(dkG, 0, 186, '5th Phase (**Resurrection**): personal growth & resetting for future relationships.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 6. Duck Cultural & HL Tech Critique ('duckcrit')
  const dcG = ibpsyCompare(d.fg,
    { title: 'CULTURAL PERSPECTIVE', col: IBPSY.gold, body: 'Duck assumes an **individualistic** private-before-family script.\nIn **collectivistic** cultures, extended family mediators step in **before** dyadic separation!' },
    { title: 'HL TECHNOLOGY BRIDGE', col: IBPSY.sky, body: 'Social media turns **Social** & **Grave-Dressing** phases public:\nunfollowing, relationship-status edits & archived photo feeds.' },
    { w: 720 });

  d.shot(0, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('gottman') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 490, s: 0.95, mood: 'happy' } } })
    .shot(at('horsemen') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('rusbult') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('duck') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('duckcrit') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(cmG, at('cogmaint') + 0.06, end('cogmaint') + 0.2, 780, 385);
  d.pop(gotG, at('gottman') + 0.06, end('gottman') + 0.2, 780, 385);
  d.pop(hrG, at('horsemen') + 0.06, end('horsemen') + 0.2, 780, 385);
  d.pop(rusG, at('rusbult') + 0.06, end('rusbult') + 0.2, 780, 385);
  d.pop(dkG, at('duck') + 0.06, end('duck') + 0.2, 780, 385);
  d.pop(dcG, at('duckcrit') + 0.06, end('duckcrit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('gottman') && t <= end('gottman') + 0.3) {
      const p = P(t, at('gottman') + 0.25, 1.1, easeOut);
      mStab.set(0.92 * p);
      mWork.set(0.55 * p);
      mUnst.set(0.16 * p);
      op(gotChip, P(t, mid('gottman', 0.65), 0.4, pop));
    }
    if (t >= at('horsemen') && t <= end('horsemen') + 0.3) {
      hCards.forEach((cg, i) => {
        op(cg, P(t, at('horsemen') + 0.15 + i * 0.45, 0.35, pop));
        if (cg.hot) attr(cg.box, 'stroke-width', 3.5 + 2.5 * wave(t, 1.1));
      });
    }
    if (t >= at('duck') && t <= end('duck') + 0.3) {
      phases.forEach((pg, i) => op(pg, P(t, at('duck') + 0.18 + i * 0.65, 0.38, pop)));
      dArrs.forEach((a, i) => a.set(P(t, at('duck') + 0.45 + i * 0.65, 0.35, easeOut)));
      op(loopArc, P(t, mid('duck', 0.72), 0.45, linear));
    }
  };
});
