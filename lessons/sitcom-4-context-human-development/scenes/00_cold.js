/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya panics over 3 classic Human Development myths
   (synaptic pruning = losing brainpower, 2026 cross-sectional tablet study -26 pts, Strange Situation
   Japanese/German "bad parenting") -> Dr Bose 3/3 Dev Myth Alert stamp -> Synapse animated
   Blooming -> Pruning -> Myelination visual -> Schema Type B Secure majority bar card ->
   Method Cross-Sectional Cohort Trap card -> Maya deletes clickbait -> NULL HYPOTHESIS Ep 4 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 4: The Pruning Paradox'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('synapse'); d.who('schema'); d.who('method');

  const cLoc = pill('IB Psych Seminar P1 · Singapore · FA2027 Compulsory Context 2 (SL & HL)', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "2-year-olds have **more** prefrontal synapses — we\'re **losing** brainpower!"\n2. "2026 tablet study: spatial IQ **drops 26 points** by age 70!"\n3. "Lab tests prove Japanese & West German parenting causes **insecure** babies!"',
    { w: 715, size: 22.5, tab: "MAYA'S 3 DEVELOPMENTAL MYTHS", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '3 / 3  DEV MYTH ALERT', '#EF4444');

  // Showpiece: Mini animated Blooming -> Pruning -> Myelination visual (Synapse)
  const prG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, prG);
  T(prG, 0, -170, 'SYNAPTIC PRUNING = SCULPTING, NOT DAMAGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Tangled blooming network
  E('rect', { x: -326, y: -136, width: 274, height: 266, rx: 16, fill: 'rgba(192,132,252,0.1)', stroke: '#C084FC', 'stroke-width': 2.5 }, prG);
  T(prG, -189, -104, 'AGE 2–3 · BLOOMING', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const bPts = [[-280, -56], [-220, -68], [-150, -50], [-98, -64], [-268, 12], [-192, 4], [-116, 18], [-250, 78], [-170, 82], [-104, 68]];
  const bEdges = [[0,1],[1,2],[2,3],[0,4],[1,5],[2,5],[3,6],[4,5],[5,6],[4,7],[5,8],[6,9],[7,8],[8,9],[0,5],[1,6],[4,8],[2,9]];
  bEdges.forEach(([a, b]) => E('line', { x1: bPts[a][0], y1: bPts[a][1], x2: bPts[b][0], y2: bPts[b][1], stroke: '#A78BFA', 'stroke-width': 2, opacity: 0.55 }, prG));
  bPts.forEach(([px, py]) => E('circle', { cx: px, cy: py, r: 6, fill: '#C084FC', stroke: '#0F172A', 'stroke-width': 1.5 }, prG));
  T(prG, -189, 114, 'Dense, noisy, unpruned links', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Middle arrow
  const prArr = arrow(prG, -42, -2, 36, -2, { color: '#FFE45C', width: 5, head: 14 });

  // Right box: Sleek pruned & myelinated circuit
  E('rect', { x: 52, y: -136, width: 274, height: 266, rx: 16, fill: 'rgba(45,212,191,0.1)', stroke: '#2DD4BF', 'stroke-width': 3 }, prG);
  T(prG, 189, -104, 'PRUNED + MYELINATED', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Main axon line + myelin sheaths
  E('line', { x1: 88, y1: 6, x2: 290, y2: 6, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, prG);
  [108, 162, 216].forEach(mx => E('rect', { x: mx, y: -10, width: 42, height: 32, rx: 12, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2.5 }, prG));
  E('circle', { cx: 88, cy: 6, r: 10, fill: '#2DD4BF', stroke: '#FFFFFF', 'stroke-width': 2 }, prG);
  E('circle', { cx: 290, cy: 6, r: 10, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, prG);
  const pulse = E('circle', { cx: 88, cy: 6, r: 12, fill: glow('#FFE45C', '#FFFFFF') }, prG);
  T(prG, 189, 64, 'Myelin insulation speeds signals!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(prG, 189, 114, 'Sharper, faster neural circuits', { size: 14.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  T(prG, 0, 178, '"Use it or lose it" refines efficiency — core concept of **Change**!', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Schema: Type B Secure majority in Japan & W. Germany
  const schG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, schG);
  T(schG, 0, -168, 'IMPOSED-ETIC BIAS ALERT  (1988 META-ANALYSIS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(schG, 0, -134, 'Type B (Secure) was the MAJORITY in both countries!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const mJP = meter(schG, { w: 540, h: 36, color: '#22C55E', track: '#1E293B', label: 'Japan — Type B Secure: 68%  (27% Resistant · co-sleeping norms)', labelSize: 17, labelFill: '#FFFFFF' });
  tr(mJP, -270, -52);
  const mWG = meter(schG, { w: 540, h: 36, color: '#2DD4BF', track: '#1E293B', label: 'West Germany — Type B Secure: 57%  (35% Avoidant · early independence)', labelSize: 17, labelFill: '#FFFFFF' });
  tr(mWG, -270, 52);
  E('rect', { x: -322, y: 120, width: 644, height: 68, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#F87171', 'stroke-width': 2.5 }, schG);
  T(schG, 0, 162, 'Exporting a Western lab test as universal = **Imposed-Etic Bias**!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Method: Cross-Sectional Cohort Trap
  const metG = ibpsyCard(d.fg,
    '**CROSS-SECTIONAL COHORT CONFOUND (2026 TABLET STUDY):**\n• Age **18** (born ~2008): **84 pts** vs Age **70** (born ~1956): **58 pts**\n• Gap = **26 points** — NOT watching the same people age!\n• Confounds ageing with **touchscreens, schooling & birth era**!',
    { w: 715, size: 23, tab: "METHOD'S DESIGN AUDIT", tabCol: '#B45309', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const cCancel = pill('DELETING CLICKBAIT — REBUILDING TOPIC 4!', { size: 22, fill: '#14532D', stroke: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('maya2') - 0.05, { set: 'room', cast: { maya12: { x: 240, y: 495, s: 0.96, mood: 'happy' } } })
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
  d.lower('schema', at('schema1') + 0.1, 2.7);
  d.lower('method', at('method1') + 0.1, 2.7);
  d.shake(at('bose1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 355);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(prG, at('synapse1') + 0.06, end('synapse1') + 0.2, 780, 370);
  d.pop(schG, at('schema1') + 0.06, end('schema1') + 0.2, 780, 370);
  d.pop(metG, at('method1') + 0.08, end('method1') + 0.2, 780, 360);
  d.pop(cCancel, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('synapse1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('synapse1') && t < at('schema1')) {
      prArr.set(P(t, at('synapse1') + 0.2, 0.55, easeOut));
      const f = ((t - at('synapse1')) * 0.9) % 1;
      attr(pulse, 'cx', lerp(88, 290, f));
    }
    if (t >= at('schema1') && t < at('method1')) {
      const pB = P(t, at('schema1') + 0.15, 0.9, easeOut);
      mJP.set(0.68 * pB);
      mWG.set(0.57 * pB);
    }
  };
});
