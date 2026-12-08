/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya waves a viral 45-undergrad espresso survey
   and plans covert mall filming for her FA2027 IA -> Dr Bose Examiner Alert stamp ->
   Method animated mini Correlation != Causation scatter plot -> Schema FA2027 IA Research Proposal rule ->
   Synapse Episode 1 roadmap -> Maya cancels mall filming -> NULL HYPOTHESIS Episode 1 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, "Episode 1: Correlation Isn't Causation"), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('method'); d.who('schema'); d.who('synapse');

  const cLoc = pill('IB Psych Seminar P1 · Singapore · FA2027 IB DP Psychology', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "Two espressos a day raise IB exam scores by **18%**!"\n    (Anonymous survey of **45 London undergrads** — "proved!")\n2. "I\'m secretly filming **mall shoppers** for my **IA data**!"',
    { w: 710, size: 24, tab: "MAYA'S VIRAL CLAIM & IA PLAN", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '0 / 2  EXAMINER ALERT', '#EF4444');

  // Showpiece: Animated mini Correlation != Causation scatter plot (Method)
  const scG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, scG);
  T(scG, 0, -168, 'CORRELATION ≠ CAUSATION  (ESPRESSO SURVEY)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini scatter axes on left
  E('line', { x1: -310, y1: 112, x2: 10, y2: 112, stroke: '#F8FAFC', 'stroke-width': 3.5 }, scG);
  E('line', { x1: -310, y1: 112, x2: -310, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, scG);
  T(scG, -150, 144, 'Daily Espresso Cups (Self-Reported)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const yLbl = G(scG); tr(yLbl, -334, -4, 1, -90);
  T(yLbl, 0, 0, 'Exam Grades', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Trend line + scatter dots
  const trendL = E('line', { x1: -285, y1: 84, x2: -18, y2: -94, stroke: '#C084FC', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, scG);
  const pts = [[-275, 76], [-250, 62], [-232, 74], [-208, 44], [-185, 22], [-162, 34], [-142, 8], [-115, -18], [-92, -6], [-70, -40], [-48, -62], [-26, -80]];
  const dots = pts.map(([px, py]) => E('circle', { cx: px, cy: py, r: 7, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 2 }, scG));

  // Right side: Third-variable confounder box
  const zBox = G(scG); tr(zBox, 182, -46);
  const zRect = E('rect', { x: -146, y: -64, width: 292, height: 116, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, zBox);
  T(zBox, 0, -28, 'HIDDEN 3RD VARIABLE (Z)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zBox, 0, 4, 'Diligence & study hours', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(zBox, 0, 32, 'drives BOTH coffee & grades!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const cX = arrow(scG, 118, 14, 62, 74, { color: '#F5B731', width: 3.5, head: 11 });
  const cY = arrow(scG, 246, 14, 290, 74, { color: '#F5B731', width: 3.5, head: 11 });
  E('rect', { x: 28, y: 78, width: 122, height: 40, rx: 10, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2 }, scG);
  T(scG, 89, 104, 'Coffee (X)', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  E('rect', { x: 204, y: 78, width: 128, height: 40, rx: 10, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2 }, scG);
  T(scG, 268, 104, 'Grades (Y)', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(scG, 178, 104, '≠→', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  T(scG, 0, 184, 'Surveys show **association** only — never causal proof!', { size: 19.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  const cSchema = ibpsyCard(d.fg,
    '**NEW FA2027 INTERNAL ASSESSMENT RULE:**\n• **Research Proposal ONLY** (hypothetical design)\n• Max **2,200 words** · **24 marks** · **≥ 5-item** tool in appendix\n• **NO participant recruitment or data collection!**',
    { w: 710, size: 24, tab: "SCHEMA'S FA2027 AUDIT", tabCol: '#0369A1', stroke: IBPSY.sky, boldFill: '#FFE45C' });

  const cSyn = ibpsyCard(d.fg,
    '**TOPIC 1 METHODOLOGY TOOLKIT (SL & HL):**\n• **6 Core Concepts** (BC–CM–PR) · **4 Class Practicals** (E–S–I–O)\n• **Validity vs Reliability** · **Sampling & Stratified Math**\n• **Ethics 6-Shields & 3Rs** · **Paper 2 C–E–I–M** Blueprint',
    { w: 710, size: 23.5, tab: 'EPISODE ROADMAP', tabCol: '#9D174D', stroke: IBPSY.rose, boldFill: '#56D69B' });

  const cCancel = pill('ABORT COVERT MALL FILMING IMMEDIATELY!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 435, s: 1.0, mood: 'happy' } } })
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
  d.lower('method', at('method1') + 0.1, 2.7);
  d.lower('schema', at('schema1') + 0.1, 2.7);
  d.lower('synapse', at('synapse1') + 0.1, 2.7);
  d.shake(at('bose1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 345);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(scG, at('method1') + 0.06, end('method1') + 0.2, 780, 370);
  d.pop(cSchema, at('schema1') + 0.08, end('schema1') + 0.2, 780, 355);
  d.pop(cSyn, at('synapse1') + 0.08, end('synapse1') + 0.2, 780, 355);
  d.pop(cCancel, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('method1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('method1') && t < at('schema1')) {
      dots.forEach((dt, i) => op(dt, P(t, at('method1') + 0.12 + i * 0.07, 0.25, pop)));
      op(trendL, P(t, at('method1') + 0.9, 0.5, linear));
      const pZ = P(t, at('method1') + 1.5, 0.55, pop);
      op(zBox, pZ); cX.set(pZ); cY.set(pZ);
      attr(zRect, 'stroke-width', 3 + 2 * wave(t, 1.1));
    }
  };
});
