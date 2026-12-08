/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya claims silencing a study alarm is
   "negative punishment", expects 78% recall from 4x rereading, and trusts 100%-confident eyewitnesses ->
   Dr Bose 0/3 Examiner Alert -> Method Negative Reinforcement != Punishment + VR loot boxes ->
   Schema animated Roediger & Karpicke (2006) Fluency Illusion bar flip -> Synapse Context 4 roadmap ->
   Maya grabs flashcards -> NULL HYPOTHESIS Episode 6 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 6: Conditioned to Cram'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('method'); d.who('schema'); d.who('synapse');

  const cLoc = pill('IB Psych Seminar P1 · Singapore · FA2027 Context 4: Learning & Cognition', { size: 22, stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "Silencing my study alarm with a quiz = **negative punishment**!"\n2. "Rereading notes **4×** guarantees **78%** recall next week!"\n3. "A **100%-confident** witness can\'t misremember broken glass!"',
    { w: 710, size: 23, tab: "MAYA'S MOCK-EXAM CLAIMS", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '0 / 3  EXAMINER ALERT', '#EF4444');

  // Method confessional card: Negative Reinforcement != Punishment + VR loot boxes
  const mG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, mG);
  T(mG, 0, -168, 'TRAP 1 · NEGATIVE REINFORCEMENT ≠ PUNISHMENT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mTop = G(mG); tr(mTop, 0, -60);
  E('rect', { x: -320, y: -68, width: 640, height: 136, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, mTop);
  T(mTop, 0, -32, 'Removing an aversive alarm (−) → Studying INCREASES (↑)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const nrBadge = chip(mTop, 'NEGATIVE REINFORCEMENT  (NOT PUNISHMENT!)', { size: 19, fill: '#0369A1', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(nrBadge, 0, 26);

  const mBot = G(mG); tr(mBot, 0, 108);
  E('rect', { x: -320, y: -64, width: 640, height: 128, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 3 }, mBot);
  T(mBot, 0, -24, 'UNPREDICTABLE LOOT BOXES = VARIABLE-RATIO (VR)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(mBot, 0, 14, 'Steepest response rate + strongest resistance to extinction', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mBot, 0, 44, '(beats guaranteed fixed rewards every time!)', { size: 16, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Showpiece: Animated Roediger & Karpicke (2006) Fluency Illusion Bar Flip (Schema)
  const rkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, rkG);
  T(rkG, 0, -180, 'ROEDIGER & KARPICKE (2006) · ILLUSION OF FLUENCY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left chart: 5 Minutes Later
  T(rkG, -172, -138, 'After 5 Minutes', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -292, y1: 86, x2: -52, y2: 86, stroke: '#94A3B8', 'stroke-width': 3 }, rkG);
  const bS5 = E('rect', { x: -260, y: 86, width: 72, height: 0, rx: 6, fill: '#FB923C' }, rkG);
  const tS5 = T(rkG, -224, -108, '83%', { size: 20, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(rkG, -224, 114, 'SSSS (4× Read)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB });
  const bT5 = E('rect', { x: -156, y: 86, width: 72, height: 0, rx: 6, fill: '#2DD4BF' }, rkG);
  const tT5 = T(rkG, -120, -82, '71%', { size: 20, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(rkG, -120, 114, 'STTT (Test)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Center arrow
  const flipArr = arrow(rkG, -34, -10, 34, -10, { color: '#FFE45C', width: 4.5, head: 13 });
  T(rkG, 0, -34, '1 WEEK', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right chart: 1 Week Later
  T(rkG, 172, -138, 'After 1 Week (Flip!)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 52, y1: 86, x2: 292, y2: 86, stroke: '#94A3B8', 'stroke-width': 3 }, rkG);
  const bS1 = E('rect', { x: 84, y: 86, width: 72, height: 0, rx: 6, fill: '#EF4444' }, rkG);
  const tS1 = T(rkG, 120, -14, '40%', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rkG, 120, 114, 'SSSS Crashed', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const bT1 = E('rect', { x: 188, y: 86, width: 72, height: 0, rx: 6, fill: '#22C55E' }, rkG);
  const tT1 = T(rkG, 224, -60, '61%', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(rkG, 224, 114, 'STTT Held!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Prediction note at bottom
  E('rect', { x: -322, y: 140, width: 644, height: 60, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FB923C', 'stroke-width': 2 }, rkG);
  T(rkG, 0, 177, 'Rereaders predicted **78%** but dropped to **40%** — fluency ≠ mastery!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const cSyn = ibpsyCard(d.fg,
    '**CONTEXT 4 ROADMAP (BIO · COG · SOCIO):**\n• **Classical, Operant & Social Learning** (Pavlov, Skinner, Bandura)\n• **Synaptic LTP, Cognitive Load & Spaced Retrieval**\n• **Eyewitness Distortion & Cognitive Interview** (Loftus, Fisher)\n• **Problem Solving, Executive Function & Social Contexts**',
    { w: 710, size: 22.5, tab: 'TOPIC 6 ROADMAP', tabCol: '#9D174D', stroke: IBPSY.rose, boldFill: '#56D69B' });

  const cAction = pill('MUTE GACHA ALARM · GRAB BLANK FLASHCARDS!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 350);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(mG, at('method1') + 0.06, end('method1') + 0.2, 780, 375);
  d.pop(rkG, at('schema1') + 0.06, end('schema1') + 0.2, 780, 380);
  d.pop(cSyn, at('synapse1') + 0.08, end('synapse1') + 0.2, 780, 365);
  d.pop(cAction, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('method1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('method1') && t < at('schema1')) {
      op(mTop, P(t, at('method1') + 0.15, 0.4, pop));
      op(mBot, P(t, at('method1') + 2.4, 0.45, pop));
    }
    if (t >= at('schema1') && t < at('synapse1')) {
      const p1 = P(t, at('schema1') + 0.25, 0.7, easeOut);
      const p2 = P(t, at('schema1') + 1.5, 0.8, easeOut);
      const setBar = (el, txt, val, p) => {
        const h = val * 2.1 * p;
        attr(el, 'y', 86 - h); attr(el, 'height', h);
        op(txt, clamp(p * 2));
        attr(txt, 'y', 86 - h - 10);
      };
      setBar(bS5, tS5, 83, p1); setBar(bT5, tT5, 71, p1);
      flipArr.set(P(t, at('schema1') + 1.0, 0.5, easeOut));
      setBar(bS1, tS1, 40, p2); setBar(bT1, tT1, 61, p2);
    }
  };
});
