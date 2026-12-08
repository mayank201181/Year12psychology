/* Scene 2: 4.2 Piaget vs Vygotsky: Building Thought.
   Showpiece 1: Animated Piagetian Schema Adaptation Cycle (Assimilation -> Disequilibrium ->
   Accommodation -> Equilibrium) on the 4-year-old whale worked example.
   Showpiece 2: Piaget vs Vygotsky Side-by-Side Cognitive Engine with Animated ZPD Concentric
   Scaffolding Bridge (Vygotsky, 1978; Wood, Bruner & Ross, 1976; Singapore NEL).
   Also covers 4 stages (Silly Penguins Can Fly), Baillargeon & DeVos (1991) + Hughes (1975)
   Measurement critiques, social -> private -> inner speech + Rogoff (1990), and HL AI scaffolding. */
scene('cognition', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('maya12'); d.who('method'); d.who('dr_bose');

  // 1. Showpiece 1: Piagetian Schema Adaptation Loop ('schemas')
  const scG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, scG);
  T(scG, 0, -190, 'PIAGET (1936, 1952) · SCHEMA ADAPTATION CYCLE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 0, -158, 'Worked Example: 4-year-old sees a whale for the first time', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const sBoxes = [
    ['1. ASSIMILATION', '"Big fish!" (or zebra → "horse")\nFits whale into existing Fish schema', '#38BDF8', -172, -64],
    ['2. DISEQUILIBRIUM', 'Father: "Whales breathe air\nand feed milk to babies!" (Conflict)', '#FB923C', 172, -64],
    ['3. ACCOMMODATION', 'Revises schemas — creates new\n"Marine Mammals" category!', '#56D69B', 172, 102],
    ['4. EQUILIBRIUM', 'Updated mental framework\nmatches real-world evidence!', '#C084FC', -172, 102],
  ].map(([hd, body, col, cx, cy]) => {
    const ng = G(scG); tr(ng, cx, cy);
    E('rect', { x: -158, y: -58, width: 316, height: 116, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -24, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 8, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return ng;
  });
  const a12 = arrow(scG, -10, -64, 10, -64, { color: '#FFE45C', width: 4, head: 11 });
  const a23 = arrow(scG, 172, -2, 172, 38, { color: '#FFE45C', width: 4, head: 11 });
  const a34 = arrow(scG, 10, 102, -10, 102, { color: '#FFE45C', width: 4, head: 11 });
  const a41 = arrow(scG, -172, 38, -172, -2, { color: '#C084FC', width: 3.5, head: 10 });
  T(scG, 0, 204, 'Children as **active solo scientists** constructing schemas', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 2. Piaget's 4 Universal Stages ('stages')
  const stG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, stG);
  T(stG, 0, -190, "PIAGET'S 4 STAGES  ·  SILLY PENGUINS CAN FLY", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stData = [
    ['S', 'Sensorimotor', '0–2 yrs', 'Senses & motor\nObject permanence', '#38BDF8', -254, 48],
    ['P', 'Preoperational', '2–7 yrs', 'Egocentrism & centration\nFails conservation', '#FB923C', -85, -4],
    ['C', 'Concrete Op.', '7–11 yrs', 'Masters conservation\nTangible logic only', '#2DD4BF', 85, -56],
    ['F', 'Formal Op.', '12+ yrs', 'Hypothetical-deductive\nAbstract logic', '#C084FC', 254, -108],
  ];
  const stCards = stData.map(([init, name, age, desc, col, cx, cy]) => {
    const cg = G(stG); tr(cg, cx, cy + 54);
    E('rect', { x: -78, y: -62, width: 156, height: 152, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    E('circle', { cx: 0, cy: -34, r: 19, fill: col }, cg);
    T(cg, 0, -27, init, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, 4, name, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 24, age, { size: 14, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 48, desc, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 18 });
    return cg;
  });
  T(stG, 0, 206, 'Conservation: pouring water into a taller glass does **NOT** make more!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });

  // 3. Measurement & Perspective Critiques of Piaget ('critique')
  const crG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, crG);
  T(crG, 0, -184, 'EVALUATING PIAGET · MEASUREMENT & PERSPECTIVE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crG, 0, -152, 'Piaget confounded cognitive limits with motor & verbal task demands!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Left card: Baillargeon & DeVos (1991)
  E('rect', { x: -332, y: -124, width: 320, height: 264, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, crG);
  T(crG, -172, -88, 'BAILLARGEON & DeVOS (1991)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(crG, -172, -62, 'Violation-of-Expectation Task', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Mini carrot & windowed screen diagram
  E('rect', { x: -246, y: -42, width: 148, height: 68, rx: 8, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2 }, crG);
  E('rect', { x: -196, y: -34, width: 48, height: 32, rx: 4, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 2 }, crG);
  const carrot = E('polygon', { points: '-12,22 12,22 0,-26', fill: '#FB923C', stroke: '#EA580C', 'stroke-width': 2 }, crG);
  tr(carrot, -220, -6);
  T(crG, -172, 54, 'Tall carrot vanishes behind', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crG, -172, 76, 'screen window → longer gaze!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crG, -172, 114, 'Object permanence at **3.5 months**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right card: Hughes (1975) & Donaldson (1978)
  E('rect', { x: 12, y: -124, width: 320, height: 264, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, crG);
  T(crG, 172, -88, 'HUGHES (1975) · DONALDSON (1978)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(crG, 172, -62, '"Policeman Doll" vs Three Mountains', { size: 14.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Mini cross-wall grid
  E('line', { x1: 172, y1: -40, x2: 172, y2: 24, stroke: '#CBD5E1', 'stroke-width': 5 }, crG);
  E('line', { x1: 120, y1: -8, x2: 224, y2: -8, stroke: '#CBD5E1', 'stroke-width': 5 }, crG);
  E('circle', { cx: 146, cy: -24, r: 9, fill: '#38BDF8' }, crG);
  E('circle', { cx: 198, cy: 10, r: 9, fill: '#FFE45C' }, crG);
  T(crG, 172, 54, 'Hiding doll from two policemen', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crG, 172, 76, 'made relatable "human sense"!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(crG, 172, 114, '**90%** of **3.5–5-year-olds** passed!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  T(crG, 0, 186, 'Perspective: **Formal Operational** logic depends heavily on formal schooling!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#C084FC', font: FB });

  // 4. Showpiece 2: Piaget vs Vygotsky Engine + Animated ZPD Concentric Scaffolding Bridge ('vygotsky')
  const vyG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, vyG);
  T(vyG, 0, -190, 'PIAGET vs VYGOTSKY (1978) · ZPD & SCAFFOLDING', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left contrast column
  E('rect', { x: -336, y: -156, width: 288, height: 152, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vyG);
  T(vyG, -192, -124, 'PIAGET (Cognitive)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vyG, -192, -92, '• Solo discovery\n• 4 universal stages\n• Disequilibrium → Schema', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: -336, y: 12, width: 288, height: 154, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, vyG);
  T(vyG, -192, 44, 'VYGOTSKY (Sociocultural)', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(vyG, -192, 76, '• Social interaction first\n• Continuous & cultural\n• MKO + Fading Scaffolding', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  // Right: Concentric ZPD rings
  const rOuter = E('circle', { cx: 152, cy: -2, r: 150, fill: 'rgba(148,163,184,0.12)', stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, vyG);
  const rZpd = E('circle', { cx: 152, cy: -2, r: 108, fill: 'rgba(192,132,252,0.22)', stroke: '#C084FC', 'stroke-width': 3.5 }, vyG);
  const rInner = E('circle', { cx: 152, cy: -2, r: 58, fill: 'rgba(34,197,94,0.26)', stroke: '#56D69B', 'stroke-width': 3 }, vyG);

  T(vyG, 152, -122, 'Beyond Current Reach', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(vyG, 152, -74, 'ZPD (With MKO)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vyG, 152, -8, 'Independent', { size: 14.5, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(vyG, 152, 12, 'Mastery', { size: 14.5, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(vyG, 152, 88, 'Wood, Bruner & Ross (1976)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Animated fading scaffolding bridge bars (cleanly below outer circle)
  const scafBars = [0, 1, 2].map(i =>
    E('rect', { x: 88 + i * 44, y: 156, width: 34, height: 14, rx: 4, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 1.5 }, vyG));

  T(vyG, 0, 202, 'Singapore **NEL** preschools fade hints as children internalise skills!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. Language Tool Pipeline & Rogoff (1990) ('langcult')
  const lcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, lcG);
  T(lcG, 0, -178, 'LANGUAGE AS A CULTURAL TOOL  &  ROGOFF (1990)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const spBoxes = [
    ['1. SOCIAL SPEECH', 'External talk with\nMKO & peers', '#38BDF8', -218],
    ['2. PRIVATE SPEECH', 'Talking aloud to\nself-regulate tasks', '#C084FC', 0],
    ['3. INNER SPEECH', 'Silent internalised\nverbal thought', '#56D69B', 218],
  ].map(([hd, sub, col, cx]) => {
    const bg_ = G(lcG); tr(bg_, cx, -54);
    E('rect', { x: -92, y: -62, width: 184, height: 124, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, bg_);
    T(bg_, 0, -24, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(bg_, 0, 12, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return bg_;
  });
  const lA1 = arrow(lcG, -122, -54, -96, -54, { color: '#FFE45C', width: 4, head: 10 });
  const lA2 = arrow(lcG, 96, -54, 122, -54, { color: '#FFE45C', width: 4, head: 10 });

  E('rect', { x: -322, y: 42, width: 644, height: 138, rx: 16, fill: 'rgba(45,212,191,0.12)', stroke: '#2DD4BF', 'stroke-width': 3 }, lcG);
  T(lcG, 0, 76, 'ROGOFF (1990) · CULTURAL GUIDED PARTICIPATION', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(lcG, 0, 114, 'Children learn cognitive tools embedded in local practices:\n**Guatemalan weaving** · **Pacific navigation** — NOT one universal template!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 28 });

  // 6. HL Technology & Culture: AI Scaffolding vs Cognitive Offloading ('hlai')
  const hlG = ibpsyCompare(d.fg,
    { title: '✓ ZPD SCAFFOLDING (HL)', col: '#56D69B',
      body: '• Gives tailored hints & models sub-steps\n• Support **fades** as the learner masters the task\n• Deepens active **internalisation**' },
    { title: '✗ AI OFFLOADING (HL)', col: '#FF6B6B',
      body: '• Copies full answers without struggle\n• Bypasses **disequilibrium** & **accommodation**\n• Weakens independent schema growth!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('stages') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('critique') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('vygotsky') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('langcult') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('hlai') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 235, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(scG, at('schemas') + 0.06, end('schemas') + 0.2, 780, 385);
  d.pop(stG, at('stages') + 0.06, end('stages') + 0.2, 780, 385);
  d.pop(crG, at('critique') + 0.06, end('critique') + 0.2, 780, 385);
  d.pop(vyG, at('vygotsky') + 0.06, end('vygotsky') + 0.2, 780, 385);
  d.pop(lcG, at('langcult') + 0.06, end('langcult') + 0.2, 780, 385);
  d.pop(hlG, at('hlai') + 0.06, end('hlai') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('schemas') && t <= end('schemas') + 0.3) {
      sBoxes.forEach((b, i) => op(b, P(t, at('schemas') + 0.15 + i * 1.15, 0.4, pop)));
      a12.set(P(t, at('schemas') + 1.1, 0.45, easeOut));
      a23.set(P(t, at('schemas') + 2.25, 0.45, easeOut));
      a34.set(P(t, at('schemas') + 3.4, 0.45, easeOut));
      a41.set(P(t, at('schemas') + 4.3, 0.45, easeOut));
    }
    if (t >= at('stages') && t <= end('stages') + 0.3) {
      stCards.forEach((cg, i) => op(cg, P(t, at('stages') + 0.18 + i * 1.35, 0.4, pop)));
    }
    if (t >= at('critique') && t <= end('critique') + 0.3) {
      const f = wave(t - at('critique'), 2.6);
      tr(carrot, lerp(-222, -124, f), -6);
    }
    if (t >= at('vygotsky') && t <= end('vygotsky') + 0.3) {
      const pGrow = P(t, at('vygotsky') + 0.8, 3.0, easeOut);
      attr(rInner, 'r', lerp(50, 68, pGrow));
      attr(rZpd, 'stroke-width', 3 + 2 * wave(t, 1.3));
      op(rOuter, 0.85);
      scafBars.forEach((b, i) => op(b, clamp(1.1 - pGrow * (0.4 + i * 0.3))));
    }
    if (t >= at('langcult') && t <= end('langcult') + 0.3) {
      spBoxes.forEach((b, i) => op(b, P(t, at('langcult') + 0.15 + i * 0.9, 0.38, pop)));
      lA1.set(P(t, at('langcult') + 0.9, 0.4, easeOut));
      lA2.set(P(t, at('langcult') + 1.8, 0.4, easeOut));
    }
  };
});
