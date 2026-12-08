/* Scene 1: 1.1 The 6 FA2027 Core Concepts.
   Showpiece 1: Animated 6 Core Concepts Hexagonal Lens Wheel (Bias, Causality, Change, Measurement,
   Perspective, Responsibility — BC-CM-PR). Covers WEIRD 96% vs 12% (Henrich et al., 2010), espresso audit,
   HL Emic vs Etic Perspective, Showpiece 2: Correlation != Causation Third-Variable & Bidirectional Diagram
   (r = +0.48 Teen Screen-Time study), Measurement vs Perspective idioms critique, and anti-boilerplate rule. */
scene('concepts', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('method'); d.who('synapse'); d.who('schema'); d.who('maya12');

  // 1. Showpiece 1: 6 Core Concepts Hexagonal Lens Wheel ('wheel')
  const hexG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, hexG);
  T(hexG, 0, -192, 'THE 6 FA2027 CORE CONCEPTS  (BC–CM–PR)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nodes = [
    ['1. BIAS', 'WEIRD · demand · confirm', '#FB923C', 0, -124],
    ['2. CAUSALITY', 'IV control vs 3rd vars', '#C084FC', 216, -46],
    ['3. CHANGE', 'Plasticity · lifespan', '#34D399', 216, 78],
    ['4. MEASUREMENT', 'Validity · reliability', '#38BDF8', 0, 152],
    ['5. PERSPECTIVE', 'Bio/Cog/Socio · emic/etic', '#F472B6', -216, 78],
    ['6. RESPONSIBILITY', 'Ethics · 3Rs · society', '#FBBF24', -216, -46],
  ];
  // Spokes + hexagon ring
  const ringPts = nodes.map(n => `${n[3]},${n[4]}`).join(' ');
  E('polygon', { points: ringPts, fill: 'none', stroke: 'rgba(192,132,252,0.35)', 'stroke-width': 2.5 }, hexG);
  nodes.forEach(n => E('line', { x1: 0, y1: 14, x2: n[3], y2: n[4], stroke: 'rgba(203,213,225,0.3)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, hexG));

  // Centre hub
  const hubG = G(hexG); tr(hubG, 0, 14);
  E('circle', { r: 62, fill: ball('#7C3AED', '#4C1D95'), stroke: '#FFE45C', 'stroke-width': 3.5 }, hubG);
  T(hubG, 0, -4, 'Psychological', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hubG, 0, 18, 'Inquiry', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hexCards = nodes.map(([title, sub, col, cx, cy]) => {
    const ng = G(hexG); tr(ng, cx, cy);
    E('rect', { x: -112, y: -32, width: 224, height: 64, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -5, title, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });
  T(hexG, 0, 214, 'Bright Cognitive Clinicians Measure People Responsibly', { size: 16.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // 2. WEIRD Sampling Bias & Henrich et al. (2010) ('weird')
  const weirdG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, weirdG);
  T(weirdG, 0, -184, 'CONCEPT 1 · BIAS & WEIRD SAMPLING', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(weirdG, 0, -152, 'Espresso survey: 45 self-selected London psychology undergrads (volunteer bias)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // WEIRD acronym badges
  const wLetters = [['W', 'Western'], ['E', 'Educated'], ['I', 'Industrialised'], ['R', 'Rich'], ['D', 'Democratic']];
  wLetters.forEach(([lt, wd], i) => {
    const x = -260 + i * 130;
    E('rect', { x: x - 58, y: -126, width: 116, height: 74, rx: 12, fill: 'rgba(251,146,60,0.16)', stroke: '#FB923C', 'stroke-width': 2.5 }, weirdG);
    T(weirdG, x, -92, lt, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(weirdG, x, -66, wd, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // Henrich, Heine & Norenzayan (2010) visual bar comparison
  T(weirdG, 0, -16, 'Henrich, Heine & Norenzayan (2010): Top Psychology Journals', { size: 18, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const mTop = meter(weirdG, { w: 540, h: 34, color: '#FB923C', track: '#1E293B', label: 'Western industrialised journal samples: 96%', labelSize: 17, labelFill: '#FFFFFF' });
  tr(mTop, -270, 34);
  const mPop = meter(weirdG, { w: 540, h: 34, color: '#2DD4BF', track: '#1E293B', label: 'Share of actual global human population: ~12%', labelSize: 17, labelFill: '#5EEAD4' });
  tr(mPop, -270, 126);

  T(weirdG, 0, 196, 'Over-relying on WEIRD samples severely limits **population validity**!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Four More Core Lenses on the Espresso Survey ('fourmore')
  const fourG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -184, 'FOUR MORE LENSES ON THE ESPRESSO CLAIM', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fTiles = [
    ['CHANGE', 'One-off snapshot cannot track\npre–post or longitudinal shifts\n(neuroplasticity & lifespan)', '#34D399', -168, -68],
    ['MEASUREMENT', 'Remembered cups & grades\n= fuzzy operationalisation\n(weak construct validity)', '#38BDF8', 168, -68],
    ['RESPONSIBILITY', 'Urging sleep-deprived teens\nto take high caffeine risks\nanxiety & palpitations', '#FBBF24', -168, 96],
    ['PERSPECTIVE', 'Do norms match Singapore,\nTokyo or Nairobi? Integrate\nBio + Cog + Sociocultural!', '#F472B6', 168, 96],
  ].map(([hd, body, col, cx, cy]) => {
    const tg = G(fourG); tr(tg, cx, cy);
    E('rect', { x: -156, y: -74, width: 312, height: 148, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -40, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, -8, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });
    return tg;
  });

  // 4. HL Perspective: Emic vs Etic ('hlpersp')
  const emicG = ibpsyCompare(d.fg,
    { title: 'EMIC PERSPECTIVE (HL)', col: '#2DD4BF',
      body: '• **Insider**, single-culture lens\n• Studies behaviour using **local meanings** & norms\n• High cultural depth; avoids Western bias' },
    { title: 'ETIC PERSPECTIVE (HL)', col: '#F472B6',
      body: '• **Outsider**, cross-cultural universal lens\n• Compares traits across societies\n• Risks **imposed-etic Bias** if Western tools are exported uncritically' },
    { w: 720 });

  // 5. Showpiece 2: Correlation != Causation Third-Variable & Bidirectional Diagram ('screen')
  const scrG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, scrG);
  T(scrG, 0, -190, 'WORKED EXAMPLE · TEEN SCREEN TIME (N = 120, r = +0.48)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: r = +0.48 scatter plot
  E('line', { x1: -315, y1: 86, x2: -40, y2: 86, stroke: '#F8FAFC', 'stroke-width': 3 }, scrG);
  E('line', { x1: -315, y1: 86, x2: -315, y2: -135, stroke: '#F8FAFC', 'stroke-width': 3 }, scrG);
  T(scrG, -178, 114, 'Nightly Social Media (X)', { size: 15, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });
  const scYL = G(scrG); tr(scYL, -337, -24, 1, -90);
  T(scYL, 0, 0, 'Morning Anxiety (Y)', { size: 15, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  E('line', { x1: -292, y1: 58, x2: -62, y2: -102, stroke: '#C084FC', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, scrG);
  const sPts = [[-288, 52], [-268, 36], [-248, 58], [-228, 18], [-208, 34], [-185, -4], [-168, 14], [-145, -28], [-125, -52], [-102, -32], [-84, -76], [-66, -90]];
  sPts.forEach(([px, py]) => E('circle', { cx: px, cy: py, r: 6, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.8 }, scrG));
  const rBadge = chip(scrG, 'r = +0.48', { size: 18, fill: '#4C1D95', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(rBadge, -112, -118);

  // Right: Causal triangle (3rd variable Z + bidirectional X <-> Y)
  const zNode = G(scrG); tr(zNode, 175, -92);
  const zRing = E('rect', { x: -152, y: -42, width: 304, height: 84, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3.5 }, zNode);
  T(zNode, 0, -10, '3RD VARIABLE (Z)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zNode, 0, 18, 'Insomnia / Exam Workload', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const aZX = arrow(scrG, 118, -46, 78, 22, { color: '#F5B731', width: 4, head: 12 });
  const aZY = arrow(scrG, 232, -46, 272, 22, { color: '#F5B731', width: 4, head: 12 });

  E('rect', { x: 18, y: 26, width: 124, height: 58, rx: 12, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, scrG);
  T(scrG, 80, 52, 'Scrolling', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(scrG, 80, 73, '(X)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 208, y: 26, width: 124, height: 58, rx: 12, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, scrG);
  T(scrG, 270, 52, 'Anxiety', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(scrG, 270, 73, '(Y)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bidirectional reverse-causation label
  T(scrG, 175, 58, '⇄', { size: 28, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(scrG, 175, 108, 'Bidirectional: anxious teens scroll to cope!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom Bias + Causality synthesis strip
  E('rect', { x: -332, y: 136, width: 664, height: 78, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#FB923C', 'stroke-width': 2.5 }, scrG);
  T(scrG, 0, 168, '**Causality:** No manipulated IV or random allocation (cannot exclude Z or Y → X)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C084FC', font: FB });
  T(scrG, 0, 198, '**Bias:** Single private school (narrow SES/culture) + self-reported recall bias', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB923C', font: FB });

  // 6. Measurement vs Perspective Worked Example ('idioms')
  const idG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, idG);
  T(idG, 0, -178, 'MEASUREMENT vs PERSPECTIVE  (WORKED EXAMPLE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -148, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, idG);
  T(idG, 0, -118, 'Bilingual teenagers in Singapore recall English-only **British idioms**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(idG, 0, -90, 'after **30 seconds** to test "universal human working memory".', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });

  E('rect', { x: -326, y: -52, width: 312, height: 226, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, idG);
  T(idG, -170, -14, 'MEASUREMENT', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(idG, -170, 18, 'Tool / Instrument Flaw', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(idG, -170, 58, 'Confounds working memory\nwith British cultural vocab\n→ weak **construct validity**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });

  E('rect', { x: 14, y: -52, width: 312, height: 226, rx: 16, fill: 'rgba(244,114,182,0.12)', stroke: '#F472B6', 'stroke-width': 3 }, idG);
  T(idG, 170, -14, 'PERSPECTIVE', { size: 21, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(idG, 170, 18, 'Interpretive Lens Flaw', { size: 16, weight: 800, anchor: 'middle', fill: '#FBCFE8', font: FB });
  T(idG, 170, 58, 'Assuming a British-normed\ntask is a culture-free universal\n→ **imposed-etic** lens!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });

  // 7. Anti-Boilerplate Rule ('boiler')
  const boilG = ibpsyCompare(d.fg,
    { title: '✗ WEAK BOILERPLATE', col: '#FF6B6B',
      body: '• "The sample was small and lacked ecological validity."\n• Memorised filler detached from the study\n• Caps Paper 1 & Paper 2 marks!' },
    { title: '✓ TOP FA2027 CRITIQUE', col: '#56D69B',
      body: '• **Name** the Core Concept explicitly\n• **Quote** concrete study evidence\n• **Trace** the exact mechanism shifting confidence!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('weird') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('fourmore') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hlpersp') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('screen') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('idioms') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('boiler') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(hexG, at('wheel') + 0.06, end('wheel') + 0.2, 780, 385);
  d.pop(weirdG, at('weird') + 0.06, end('weird') + 0.2, 780, 385);
  d.pop(fourG, at('fourmore') + 0.06, end('fourmore') + 0.2, 780, 385);
  d.pop(emicG, at('hlpersp') + 0.06, end('hlpersp') + 0.2, 780, 385);
  d.pop(scrG, at('screen') + 0.06, end('screen') + 0.2, 780, 385);
  d.pop(idG, at('idioms') + 0.06, end('idioms') + 0.2, 780, 385);
  d.pop(boilG, at('boiler') + 0.06, end('boiler') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wheel') && t <= end('wheel') + 0.3) {
      hexCards.forEach((ng, i) => op(ng, P(t, at('wheel') + 0.25 + i * 0.42, 0.38, pop)));
    }
    if (t >= at('weird') && t <= end('weird') + 0.3) {
      const pBar = P(t, mid('weird', 0.42), 1.1, easeOut);
      mTop.set(0.96 * pBar);
      mPop.set(0.12 * pBar);
    }
    if (t >= at('fourmore') && t <= end('fourmore') + 0.3) {
      fTiles.forEach((tg, i) => op(tg, P(t, at('fourmore') + 0.25 + i * 0.85, 0.4, pop)));
    }
    if (t >= at('screen') && t <= end('screen') + 0.3) {
      const pZ = P(t, mid('screen', 0.3), 0.7, easeOut);
      aZX.set(pZ); aZY.set(pZ);
      attr(zRing, 'stroke-width', 3 + 2.2 * wave(t, 1.1));
    }
  };
});
