/* Scene 5: 7.5 HL Synthesis: 3x3x6 & M-E-C-S.
   Showpiece 1: FA2027 HL 3 x 3 x 6 Synthesis Prism (3 Extensions x 3 Approaches x 6 Core Concepts).
   Showpiece 2: 120-Day Owl Language App Multi-Approach Dissection (Bio +RPE / Cog SDT & Ward /
                Culture IOAM vs SOAM).
   Showpiece 3: Two Cross-Extension Cases (AI Mental-Health Chatbots Globally + Remote/Hybrid Learning).
   Showpiece 4: Temporal & Construct Validity Critique (2011 Desktop Facebook vs 2027 Classroom Tablets).
   Showpiece 5: M-E-C-S Top-Band HL Paragraph Stack + Anti-Buzzword Rule. */
scene('synthesis', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('synapse'); d.who('method'); d.who('schema');

  // 1. Showpiece 1: FA2027 HL 3 x 3 x 6 Synthesis Prism ('matrix')
  const mxG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, mxG);
  T(mxG, 0, -192, 'FA2027 HL ARCHITECTURE · 3 × 3 × 6 SYNTHESIS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tier 1: 3 HL Extensions
  const tier1 = [
    ['CULTURE', 'Emic/Etic · WEIRD · Frame', '#C084FC', -222],
    ['MOTIVATION', 'Dopamine RPE · SDT · SOAM', '#2DD4BF', 0],
    ['TECHNOLOGY', 'Offload · Brain Drain · AI', '#38BDF8', 222],
  ].map(([hd, sub, col, cx]) => {
    const g = G(mxG); tr(g, cx, -124);
    E('rect', { x: -102, y: -34, width: 204, height: 68, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -6, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 18, sub, { size: 12, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });

  // Web lines connecting Tier 1 -> Tier 2
  const webLines = [];
  [-222, 0, 222].forEach(x1 => {
    [-222, 0, 222].forEach(x2 => {
      const ln = E('line', { x1, y1: -88, x2, y2: -32, stroke: x1 === x2 ? '#FFE45C' : 'rgba(192,132,252,0.35)', 'stroke-width': x1 === x2 ? 2.5 : 1.5 }, mxG);
      webLines.push(ln);
    });
  });

  // Tier 2: 3 Core Approaches
  const tier2 = [
    ['BIOLOGICAL', 'mPFC · VTA–NAc · Sleep', '#56D69B', -222],
    ['COGNITIVE', 'Schemas · WM · SDT', '#F5B731', 0],
    ['SOCIOCULTURAL', 'Norms · Disinhibition', '#FB923C', 222],
  ].map(([hd, sub, col, cx]) => {
    const g = G(mxG); tr(g, cx, 4);
    E('rect', { x: -102, y: -34, width: 204, height: 68, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -6, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 18, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });

  // Tier 3: 6 Core Concepts Ribbon
  E('rect', { x: -330, y: 66, width: 660, height: 140, rx: 16, fill: 'rgba(124,58,237,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, mxG);
  T(mxG, 0, 98, 'EVALUATED THROUGH ALL 6 FA2027 CORE CONCEPTS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const cPills = ['Bias', 'Causality', 'Change', 'Measurement', 'Perspective', 'Responsibility'].map((lbl, i) => {
    const row = i < 3 ? 0 : 1, col = i % 3;
    const cp = chip(mxG, lbl, { size: 15.5, w: 192, h: 38, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
    tr(cp, -210 + col * 210, 134 + row * 48);
    return cp;
  });

  // 2. Showpiece 2: 120-Day Owl Language App Dissection ('owlapp')
  const owG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, owG);
  T(owG, 0, -192, 'HL SYNTHESIS CASE · THE 120-DAY OWL APP', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(owG, 0, -162, '120-day streak flame · mystery XP chests · 11:30 PM alerts · leaderboards', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const owCols = [
    ['BIOLOGICAL', '#F06A8A',
     '• Variable-ratio XP\n  chests spark VTA–NAc\n  **+RPE** bursts\n• High **wanting** >\n  **liking** (Berridge)', -222],
    ['COGNITIVE', '#38BDF8',
     '• Controlling streak\n  risks **SDT**\n  **overjustification**\n• 11:30 PM alerts =\n  **Ward** salience!', 0],
    ['SOCIOCULTURAL', '#56D69B',
     '• Individualist\n  leaderboards (**IOAM**)\n• Peer-group streak\n  duty (**SOAM** &\n  **Relatedness**)', 222],
  ].map(([hd, col, body, cx]) => {
    const cg = G(owG); tr(cg, cx, -12);
    E('rect', { x: -104, y: -122, width: 208, height: 244, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -88, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -48, body, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
    return cg;
  });

  E('rect', { x: -328, y: 130, width: 656, height: 74, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, owG);
  T(owG, 0, 160, 'Lead Core Concepts: **Causality · Responsibility · Change**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });
  T(owG, 0, 188, 'Any single approach alone misses two-thirds of why the streak works!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Two More Cross-Extension Cases ('twocases')
  const tcG = ibpsyCompare(d.fg,
    { title: 'AI THERAPY CHATBOTS', col: '#FB923C',
      body: '• **Bio:** HPA stress tracking & habit loops\n• **Cog:** Offloading reflection & trust heuristics\n• **Culture:** **WEIRD data bias** missing emic idioms\n• Concepts: **Bias · Measurement · Responsibility**' },
    { title: 'REMOTE LEARNING', col: '#38BDF8',
      body: '• **Bio:** Circadian sleep displacement\n• **Cog:** **Ophir** switching costs & mastery goals\n• **Culture:** **Power Distance** shaping disinhibition\n• Concepts: **Perspective · Measurement · Causality**' },
    { w: 720 });

  // 4. Temporal & Construct Validity Critique: 2011 Facebook vs 2027 Tablets ('temporal')
  const tmG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, tmG);
  T(tmG, 0, -184, 'POLICY CRITIQUE · 2011 FACEBOOK vs 2027 TABLETS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tmG, 0, -152, 'A school cites a 2011 desktop Facebook study to ban collaborative classroom tablets in 2027', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const tmCards = [
    ['1. CHANGE (TEMPORAL VALIDITY)', '#C084FC', '2011 desktop text feeds ≠ 2027 algorithmic short-form video or\ncollaborative learning tablets — weak temporal generalizability!'],
    ['2. MEASUREMENT (CONSTRUCT VALIDITY)', '#38BDF8', 'Equating active educational tablets with passive social scrolling\nconflates distinct behaviours (**Verduyn et al., 2015**)!'],
    ['3. BALANCED RESPONSIBILITY', '#56D69B', 'Target distracting personal smartphones during focused study\n(**Ward et al., 2017**) rather than blanket bans on purposeful tools!'],
  ].map(([hd, col, body], i) => {
    const cy = -82 + i * 116;
    const cg = G(tmG); tr(cg, 0, cy);
    E('rect', { x: -326, y: -46, width: 652, height: 92, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, -304, -14, hd, { size: 15.5, weight: 800, fill: col });
    T(cg, -304, 14, body, { size: 14, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 21 });
    return cg;
  });

  // 5. Showpiece 3: M-E-C-S Top-Band HL Paragraph Stack ('mecs')
  const meG = ibpsySteps(d.fg, 'TOP-BAND HL PARAGRAPH BLUEPRINT · M–E–C–S', [
    ['MECHANISM', 'Exact bio, cog, or cultural process'],
    ['EVIDENCE', 'Named study, design & key result'],
    ['CONCEPT', 'Evaluate via **1–2 Core Concepts**'],
    ['SYNTHESIS', 'Bridge to a **2nd Extension / Approach**'],
  ], { w: 720, stroke: IBPSY.sky });

  // 6. Anti-Buzzword Rule ('nobuzz')
  const nbG = ibpsyCompare(d.fg,
    { title: '✗ CONCEPT NAME-DROPPING', col: '#FF6B6B',
      body: '• "This study relates to Bias and Responsibility."\n• Empty buzzwords detached from mechanism\n• Caps Paper 1 & Paper 3 evaluation marks!' },
    { title: '✓ HL MECHANISM CRITIQUE', col: '#56D69B',
      body: '• Name **WHICH** bias (e.g. **imposed-etic** or **WEIRD AI training bias**)\n• Trace **HOW** it shifts validity or ethical outcomes\n• Link across **2+ HL Extensions**!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('owlapp') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('twocases') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('temporal') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mecs') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('nobuzz') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(mxG, at('matrix') + 0.06, end('matrix') + 0.2, 780, 385);
  d.pop(owG, at('owlapp') + 0.06, end('owlapp') + 0.2, 780, 385);
  d.pop(tcG, at('twocases') + 0.06, end('twocases') + 0.2, 780, 385);
  d.pop(tmG, at('temporal') + 0.06, end('temporal') + 0.2, 780, 385);
  d.pop(meG, at('mecs') + 0.06, end('mecs') + 0.2, 780, 385);
  d.pop(nbG, at('nobuzz') + 0.06, end('nobuzz') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('matrix') && t <= end('matrix') + 0.3) {
      tier1.forEach((g, i) => op(g, P(t, at('matrix') + 0.1 + i * 0.25, 0.35, pop)));
      webLines.forEach(ln => op(ln, P(t, at('matrix') + 0.9, 0.5, linear)));
      tier2.forEach((g, i) => op(g, P(t, mid('matrix', 0.35) + i * 0.25, 0.35, pop)));
      cPills.forEach((cp, i) => op(cp, P(t, mid('matrix', 0.58) + i * 0.18, 0.3, pop)));
    }
    if (t >= at('owlapp') && t <= end('owlapp') + 0.3) {
      owCols.forEach((cg, i) => op(cg, P(t, at('owlapp') + 0.2 + i * 1.15, 0.4, pop)));
    }
    if (t >= at('temporal') && t <= end('temporal') + 0.3) {
      tmCards.forEach((cg, i) => op(cg, P(t, at('temporal') + 0.15 + i * 0.95, 0.4, pop)));
    }
    if (t >= at('mecs') && t <= end('mecs') + 0.3) {
      meG.step(1 + 3.5 * P(t, at('mecs') + 0.1, end('mecs') - at('mecs') - 0.6, linear));
    }
  };
});
