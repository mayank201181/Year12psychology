/* Scene 4: 5.4 Bystanderism & Real-World Rescue.
   Showpiece 1: Latane & Darley (1970) 5-Step Bystander Decision Tree (N-I-R-K-A).
   Showpiece 2: Pluralistic Ignorance drop-off bars (Smoke-Filled Room, 1968: 75% -> 38% -> 10%).
   Showpiece 3: Diffusion of Responsibility (R = 1/N) drop-off bars (Intercom Seizure, 1968:
   85% -> 62% -> 31%, -54 pts / -63.5% relative drop).
   Contrasted with Piliavin et al. (1969) NYC subway (95% cane vs 50% drunk, NO diffusion + ethics)
   and Philpot et al. (2020) 219 real CCTV conflicts (90.9%) + Active Bystander Training & HL Tech. */
scene('bystander', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('stage', ibpsyStageBg(d.bg));
  d.add('room', ibpsyRoom(d.bg));
  d.who('schema'); d.who('method'); d.who('dr_bose'); d.who('maya12');

  // 1. Showpiece 1: Latane & Darley (1970) 5-Step Bystander Decision Tree ('steps')
  const stG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, stG);
  T(stG, 0, -188, 'LATANÉ & DARLEY (1970) 5-STEP DECISION TREE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, -160, 'Mnemonic N–I–R–K–A: "Notice It, Really Know Action"', { size: 15, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const stepRows = [
    ['1. NOTICE', 'Notice the event', 'Blocked by rush / distraction', '#C084FC', -112],
    ['2. INTERPRET', 'Interpret as emergency', 'PLURALISTIC IGNORANCE', '#FB923C', -46],
    ['3. DUTY', 'Assume responsibility', 'DIFFUSION  (R = 1 / N)', '#EF4444', 20],
    ['4. KNOW HOW', 'Have skills / competence', 'Low medical / rescue skill', '#38BDF8', 86],
    ['5. ACT', 'Decide & Intervene', 'Evaluation apprehension / cost', '#22C55E', 152],
  ].map(([tag, act, block, col, ry]) => {
    const rg = G(stG); tr(rg, 0, ry);
    E('rect', { x: -332, y: -24, width: 350, height: 48, rx: 11, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -314, 6, tag + ':', { size: 14.5, weight: 800, fill: col });
    T(rg, -162, 6, act, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    E('line', { x1: 20, y1: 0, x2: 44, y2: 0, stroke: '#F87171', 'stroke-width': 3 }, rg);
    E('rect', { x: 46, y: -24, width: 284, height: 48, rx: 11, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2 }, rg);
    T(rg, 188, 6, block, { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return rg;
  });
  T(stG, 0, 206, 'Fail ANY gate → bystander freezes!  Step 2 ≠ Step 3!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Showpiece 2: Pluralistic Ignorance — Smoke-Filled Room (1968) ('plural')
  const plG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, plG);
  T(plG, 0, -184, 'STEP 2: PLURALISTIC IGNORANCE  (SMOKE-FILLED ROOM, 1968)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plG, 0, -152, 'Ambiguous emergency → look at calm strangers & misread as SAFE!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });

  const mSm1 = meter(plG, { w: 540, h: 36, color: '#22C55E', track: '#1E293B', label: 'Alone in room: 75% reported smoke pouring from vent', labelSize: 16.5, labelFill: '#86EFAC' });
  tr(mSm1, -270, -82);
  const mSm2 = meter(plG, { w: 540, h: 36, color: '#F59E0B', track: '#1E293B', label: 'With 2 naive strangers: 38% reported smoke', labelSize: 16.5, labelFill: '#FFE45C' });
  tr(mSm2, -270, 8);
  const mSm3 = meter(plG, { w: 540, h: 36, color: '#EF4444', track: '#1E293B', label: 'With 2 passive confederates: ONLY 10% reported smoke!', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mSm3, -270, 98);

  T(plG, 0, 186, 'Question at Step 2: **"Is this actually an emergency?"** (Latané & Darley, 1968)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece 3: Diffusion of Responsibility — Intercom Seizure (1968) ('diffuse')
  const dfG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.bad, 'stroke-width': 4 }, dfG);
  T(dfG, 0, -184, 'STEP 3: DIFFUSION OF RESPONSIBILITY  (INTERCOM SEIZURE, 1968)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dfG, 0, -152, 'Clear emergency, unseen witnesses → personal share divides as R = 1 / N!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const mIn1 = meter(dfG, { w: 540, h: 34, color: '#22C55E', track: '#1E293B', label: 'Alone with victim (N = 1, share = 100%): 85% helped', labelSize: 16, labelFill: '#86EFAC' });
  tr(mIn1, -270, -86);
  const mIn2 = meter(dfG, { w: 540, h: 34, color: '#F59E0B', track: '#1E293B', label: '3-person intercom group: 62% helped', labelSize: 16, labelFill: '#FFE45C' });
  tr(mIn2, -270, 2);
  const mIn3 = meter(dfG, { w: 540, h: 34, color: '#EF4444', track: '#1E293B', label: '6-person intercom group: 31% helped', labelSize: 16, labelFill: '#FCA5A5' });
  tr(mIn3, -270, 90);

  const dropChip = chip(dfG, 'DROP: 85% → 31% = −54 percentage points (−63.5% relative decline!)', { size: 16.5, fill: 'rgba(185,28,28,0.88)', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(dropChip, 0, 184);

  // 4. Piliavin, Rodin & Piliavin (1969) Subway Arousal-Cost-Reward + Ethics ('piliavin')
  const piG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, piG);
  T(piG, 0, -184, 'PILIAVIN, RODIN & PILIAVIN (1969)  ·  NYC SUBWAY (103 TRIALS)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(piG, 0, -152, 'Arousal–Cost–Reward Model · Visible Collapse → NO Diffusion of Responsibility!', { size: 15, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  const mCane = meter(piG, { w: 540, h: 34, color: '#22C55E', track: '#1E293B', label: 'Ill Victim (carrying cane): 95% helped — regardless of crowd size!', labelSize: 16, labelFill: '#86EFAC' });
  tr(mCane, -270, -86);
  const mDrunk = meter(piG, { w: 540, h: 34, color: '#F59E0B', track: '#1E293B', label: 'Drunk Victim (smelling of alcohol): 50% helped (higher helping cost)', labelSize: 16, labelFill: '#FFE45C' });
  tr(mDrunk, -270, 4);

  E('rect', { x: -328, y: 72, width: 656, height: 130, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 2.5 }, piG);
  T(piG, 0, 104, 'ETHICS & MEASUREMENT AUDIT (RESPONSIBILITY)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(piG, 0, 136, '✓ **High ecological validity** in naturalistic subway carriages', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', boldFill: '#56D69B', font: FB });
  T(piG, 0, 166, '✗ **No informed consent** · **Psychological distress** · **No debriefing**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Philpot et al. (2020) Real CCTV + Active Training + HL Tech ('philpot')
  const phG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.good, 'stroke-width': 4 }, phG);
  T(phG, 0, -184, 'MODERN REAPPRAISAL: PHILPOT ET AL. (2020)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(phG, 0, -152, '219 Real Public Conflicts on CCTV · UK, Netherlands & South Africa', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  const mCCTV = meter(phG, { w: 540, h: 38, color: '#22C55E', track: '#1E293B', label: 'At least one bystander intervened: 90.9% (INCREASED with crowd size!)', labelSize: 16, labelFill: '#FFFFFF' });
  tr(mCCTV, -270, -82);

  E('rect', { x: -328, y: -10, width: 656, height: 96, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, phG);
  T(phG, 0, 22, 'ACTIVE BYSTANDER TRAINING (BREAKING BOTH BARRIERS)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(phG, 0, 56, 'Point directly: **"You in the blue jacket — call 995!"** → 1/1 personal duty!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 104, width: 656, height: 96, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, phG);
  T(phG, 0, 136, 'HL TECHNOLOGY EXTENSION: DIGITAL BYSTANDERISM', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(phG, 0, 168, 'Cyberbullying combines **anonymity**, vast audience **N**, & low cost of scrolling past!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('plural') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('diffuse') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('piliavin') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('philpot') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(stG, at('steps') + 0.06, end('steps') + 0.2, 780, 385);
  d.pop(plG, at('plural') + 0.06, end('plural') + 0.2, 780, 385);
  d.pop(dfG, at('diffuse') + 0.06, end('diffuse') + 0.2, 780, 385);
  d.pop(piG, at('piliavin') + 0.06, end('piliavin') + 0.2, 780, 385);
  d.pop(phG, at('philpot') + 0.06, end('philpot') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('steps') && t <= end('steps') + 0.3) {
      stepRows.forEach((rg, i) => op(rg, P(t, at('steps') + 0.15 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('plural') && t <= end('plural') + 0.3) {
      const p = P(t, at('plural') + 0.25, 1.1, easeOut);
      mSm1.set(0.75 * p);
      mSm2.set(0.38 * p);
      mSm3.set(0.10 * p);
    }
    if (t >= at('diffuse') && t <= end('diffuse') + 0.3) {
      const p = P(t, at('diffuse') + 0.25, 1.1, easeOut);
      mIn1.set(0.85 * p);
      mIn2.set(0.62 * p);
      mIn3.set(0.31 * p);
      op(dropChip, P(t, mid('diffuse', 0.6), 0.4, pop));
    }
    if (t >= at('piliavin') && t <= end('piliavin') + 0.3) {
      const p = P(t, at('piliavin') + 0.25, 1.0, easeOut);
      mCane.set(0.95 * p);
      mDrunk.set(0.50 * p);
    }
    if (t >= at('philpot') && t <= end('philpot') + 0.3) {
      const p = P(t, at('philpot') + 0.25, 1.0, easeOut);
      mCCTV.set(0.909 * p);
    }
  };
});
