/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya bursts in with 3 classic Paper 3 blunders
   (40-min study-app headline, p = 0.008 "99.2% proven", 8 interviewees "worthless") ->
   Dr Bose HL Paper 3 Alert stamp -> Method Paper 3 Source-Bundle Dashboard (1h 45m, 30 marks, 30% HL) ->
   Schema 132-minute outlier & d = 0.08 reveal -> Synapse Qualitative Trustworthiness & 6 Core Concepts ->
   Maya confesses she left her study app running overnight -> NULL HYPOTHESIS Episode 8 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 8: The 132-Minute Outlier'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('method'); d.who('schema'); d.who('synapse');

  const cLoc = pill('IB Psych Seminar P1 · Topic 8: HL Paper 3 (HL Only)', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "Teens average **40 min** on study apps (112-min spread)!"\n2. "**p = 0.008** proves the wellbeing app **99.2% true**!"\n3. "Only **8 interviewees** — qualitative source is worthless!"',
    { w: 700, size: 23, tab: "MAYA'S THREE PAPER 3 TRAPS", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '0 / 3  HL PAPER 3 ALERT', '#EF4444');

  // Showpiece 1: Method Paper 3 Source-Bundle Dashboard ('method1')
  const metG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, metG);
  T(metG, 0, -168, 'FA2027 HL PAPER 3 · SOURCE-BUNDLE DASHBOARD', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 big exam spec tiles
  [['1h 45m', 'Exam Time', '#38BDF8', -216], ['30 MARKS', 'Q1 3 · Q2 6 · Q3 6 · Q4 15', '#56D69B', 0], ['30% HL', 'Of Final HL Grade', '#C084FC', 216]].forEach(([big, sub, col, cx]) => {
    E('rect', { x: cx - 100, y: -138, width: 200, height: 102, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, metG);
    T(metG, cx, -86, big, { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(metG, cx, -54, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // Unseen source bundle strip
  E('rect', { x: -322, y: -16, width: 644, height: 108, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: IBPSY.accent2, 'stroke-width': 2.5 }, metG);
  T(metG, 0, 14, 'UNSEEN MIXED-METHOD SOURCE PACKET (4–6 SOURCES)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const srcBadges = [
    ['S1 · Graph', -240, '#4ADE80'],
    ['S2 · Quant', -120, '#38BDF8'],
    ['S3 · Stats', 0, '#C084FC'],
    ['S4 · Qual', 120, '#F5B731'],
    ['S5 · Quotes', 240, '#F06A8A'],
  ].map(([txt, cx, col]) => {
    const cg = G(metG); tr(cg, cx, 58);
    E('rect', { x: -52, y: -22, width: 104, height: 44, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, cg);
    T(cg, 0, 6, txt, { size: 14.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    return cg;
  });

  // HL extensions bar
  E('rect', { x: -322, y: 112, width: 644, height: 76, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, metG);
  T(metG, 0, 144, 'Built around one stated claim in the 3 HL Extensions:', { size: 15, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(metG, 0, 172, '**CULTURE  ·  MOTIVATION  ·  TECHNOLOGY**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // Showpiece 2: Schema outlier & d = 0.08 reveal ('schema1')
  const schG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, schG);
  T(schG, 0, -168, 'SURGICAL QUANT CHECK · SKEW & EFFECT SIZE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: 9 scores with 132 outlier pulsing
  E('rect', { x: -322, y: -136, width: 644, height: 154, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.5 }, schG);
  T(schG, 0, -104, 'N = 9 Daily Study-App Minutes (8 of 9 sit at 20–35 min!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  [20, 24, 25, 28, 30, 32, 34, 35, 132].forEach((val, i) => {
    const x = -280 + i * 70, isOut = val === 132, isMed = val === 30;
    E('rect', { x: x - 26, y: -82, width: 52, height: 44, rx: 10, fill: isOut ? 'rgba(239,68,68,0.28)' : (isMed ? 'rgba(86,214,155,0.22)' : 'rgba(56,189,248,0.14)'), stroke: isOut ? '#FF6B6B' : (isMed ? '#56D69B' : '#38BDF8'), 'stroke-width': isOut || isMed ? 3 : 2 }, schG);
    T(schG, x, -53, String(val), { size: 17, weight: 800, anchor: 'middle', fill: isOut ? '#FCA5A5' : (isMed ? '#56D69B' : '#FFFFFF') });
  });
  T(schG, 0, -4, 'Mean hijacked to **40 min** · True typical student = **Median 30 min**!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Bottom box: p = 0.008 at N = 4,000 vs d = 0.08
  E('rect', { x: -322, y: 36, width: 644, height: 152, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, schG);
  T(schG, 0, 68, 'Study A (N = 4,000): p = 0.008 is NOT "99.2% proof"!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const mD = meter(schG, { w: 540, h: 24, color: '#FF6B6B', track: '#1E293B', label: "Cohen's d = 0.08 (negligible real-world effect — well below 0.20!)", labelSize: 15, labelFill: '#FCA5A5' });
  tr(mD, -270, 128);

  // Showpiece 3: Synapse Qualitative & 6 Core Concepts ('synapse1')
  const synG = ibpsyCard(d.fg,
    '**QUALITATIVE RIGOUR ≠ BIG SAMPLE SIZE**\n• Audit **thematic coding** (inductive/deductive · semantic/latent)\n• Check **Lincoln & Guba**: Credibility · Transferability · Dependability · Confirmability\n• Anchor every claim to the **6 FA2027 Core Concepts**:\n  **Bias · Causality · Change · Measurement · Perspective · Responsibility**',
    { w: 710, size: 21, tab: "SYNAPSE'S PAPER 3 BRIEF", tabCol: '#9D174D', stroke: IBPSY.rose, boldFill: '#FFE45C' });

  const cOut = pill('CONFIRMED: MAYA = THE 132-MINUTE OUTLIER!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('maya2') - 0.05, { set: 'room', cast: { maya12: { x: 235, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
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
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 355);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 645, 285, 0.86);
  d.pop(metG, at('method1') + 0.06, end('method1') + 0.2, 780, 365);
  d.pop(schG, at('schema1') + 0.06, end('schema1') + 0.2, 780, 365);
  d.pop(synG, at('synapse1') + 0.08, end('synapse1') + 0.2, 780, 365);
  d.pop(cOut, at('maya2') + 0.08, end('maya2') + 0.2, 760, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('method1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('method1') && t < at('schema1')) {
      srcBadges.forEach((b, i) => op(b, P(t, at('method1') + 0.2 + i * 0.22, 0.35, pop)));
    }
    if (t >= at('schema1') && t < at('synapse1')) {
      mD.set(0.08 * P(t, at('schema1') + 0.3, 1.0, easeOut));
    }
  };
});
