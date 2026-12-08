/* Scene 1: 7.1 HL Culture: WEIRD, Emic & Etic.
   Showpiece 1: WEIRD Sampling Skew (96% vs 12% = 8x, 68% USA) + Animated Müller-Lyer Illusion
                (US undergrads vs Kalahari San foragers).
   Showpiece 2: Berry's I-E-D Progression (Imposed Etic -> Emic -> Derived Etic).
   Showpiece 3: Worked WEIRD Math (420/500 = 84%, 7.0x) + Chao (1994) guan construct validity.
   Showpiece 4: Cultural Neuroscience Dual-Brain fMRI (Zhu et al., 2007; Chiao et al., 2009) mPFC glow.
   Showpiece 5: Hofstede Ecological Fallacy & Heine et al. (2002) reference-group effect.
   Showpiece 6: Hong et al. (2000) Animated Fish Bicultural Frame-Switching Arena. */
scene('culture', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('schema'); d.who('maya12'); d.who('synapse'); d.who('dr_bose');

  // 1. Showpiece 1: WEIRD Sampling Skew + Müller-Lyer Illusion ('weird')
  const wdG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, wdG);
  T(wdG, 0, -192, 'HL CULTURE · WEIRD SKEW (HENRICH ET AL., 2010)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top WEIRD letters strip
  [['W', 'Western'], ['E', 'Educated'], ['I', 'Industrial'], ['R', 'Rich'], ['D', 'Democratic']].forEach(([lt, lb], i) => {
    const x = -260 + i * 130;
    E('rect', { x: x - 56, y: -168, width: 112, height: 54, rx: 10, fill: 'rgba(251,146,60,0.16)', stroke: '#FB923C', 'stroke-width': 2 }, wdG);
    T(wdG, x, -142, lt, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(wdG, x, -122, lb, { size: 12.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  });

  // Left: Dual bars (96% vs 12% = 8.0x)
  E('rect', { x: -332, y: -98, width: 326, height: 228, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2.5 }, wdG);
  T(wdG, -169, -68, 'ARNETT (2008) / HENRICH (2010)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const mSamp = meter(wdG, { w: 274, h: 24, color: '#FB923C', track: '#1E293B', label: 'Journal samples: 96% WEIRD (68% USA)', labelSize: 13.5, labelFill: '#FFFFFF' });
  tr(mSamp, -306, -24);
  const mGlob = meter(wdG, { w: 274, h: 24, color: '#2DD4BF', track: '#1E293B', label: 'World population: 12% WEIRD', labelSize: 13.5, labelFill: '#5EEAD4' });
  tr(mGlob, -306, 48);
  const skewBadge = chip(wdG, '8.0× SKEW · 4,000× US ODDS', { size: 14.5, fill: '#581C87', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(skewBadge, -169, 102);

  // Right: Animated Müller-Lyer Illusion
  E('rect', { x: 10, y: -98, width: 322, height: 228, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, wdG);
  T(wdG, 171, -68, 'MÜLLER-LYER OPTICAL ILLUSION', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Two equal horizontal shafts (x = 96 to 246, length = 150)
  E('line', { x1: 96, y1: -24, x2: 246, y2: -24, stroke: '#FFE45C', 'stroke-width': 4 }, wdG);
  E('path', { d: 'M118,-42 L96,-24 L118,-6 M224,-42 L246,-24 L224,-6', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, wdG);
  E('line', { x1: 96, y1: 30, x2: 246, y2: 30, stroke: '#56D69B', 'stroke-width': 4 }, wdG);
  E('path', { d: 'M74,12 L96,30 L74,48 M268,12 L246,30 L268,48', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, wdG);
  // Dashed vertical equality guides that reveal both lines are equal
  const eqL = E('line', { x1: 96, y1: -44, x2: 96, y2: 50, stroke: '#F06A8A', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, wdG);
  const eqR = E('line', { x1: 246, y1: -44, x2: 246, y2: 50, stroke: '#F06A8A', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, wdG);
  T(wdG, 171, 82, 'US undergrads: strong illusion', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(wdG, 171, 108, 'Kalahari San: ~0 distortion!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(wdG, 0, 176, 'Rectangular "carpentered" urban buildings train perceptual heuristics —', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(wdG, 0, 202, 'WEIRD lab samples are often **statistical outliers**, not human universals!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece 2: Berry's I-E-D Progression ('emicetic')
  const iedG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, iedG);
  T(iedG, 0, -190, "BERRY'S (1969, 1989) I–E–D CULTURAL RESEARCH LENSES", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const iedRows = [
    ['1. IMPOSED ETIC', 'High Bias', '#FB923C',
     'Exports a WEIRD tool unchanged as a false universal\n(e.g. misscoring Japanese infants in Strange Situation)', -108],
    ['2. EMIC INQUIRY', 'Insider Depth', '#38BDF8',
     'Studies one culture from inside via local meanings &\nidioms (China: shenjing shuairuo · Japan: hikikomori)', 16],
    ['3. DERIVED ETIC', 'Valid Universal', '#56D69B',
     'Combines multiple local emic studies FIRST to verify\nshared patterns AND culture-specific nuances', 140],
  ].map(([tag, sub, col, body, cy]) => {
    const rg = G(iedG); tr(rg, 0, cy);
    E('rect', { x: -332, y: -48, width: 664, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, rg);
    E('rect', { x: -318, y: -34, width: 176, height: 68, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -230, -4, tag, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(rg, -230, 19, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(rg, -124, -8, body, { size: 14, weight: 700, fill: '#F8FAFC', font: FB, lh: 23 });
    return rg;
  });
  const ia1 = arrow(iedG, -230, -60, -230, -32, { color: '#FFE45C', width: 3.5, head: 10 });
  const ia2 = arrow(iedG, -230, 64, -230, 92, { color: '#56D69B', width: 3.5, head: 10 });

  // 3. Worked WEIRD Math + Chao (1994) guan ('weirdmath')
  const wmG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, wmG);
  T(wmG, 0, -180, 'WORKED EXAMPLE · QUANTIFYING WEIRD SKEW', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wmG, 0, -148, 'Parenting meta-analysis: N = 500 (420 WEIRD · 80 East Asia & West Africa)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const wmSteps = [
    ['STEP 1 · SHARE', '(420 ÷ 500) × 100  =  **84% WEIRD**', '#38BDF8', -84],
    ['STEP 2 · FACTOR', '84% ÷ 12% global share  =  **7.0× over-represented**', '#FB923C', -8],
    ['STEP 3 · BIAS', 'Unadapted US rubric = **imposed etic**! Mislabels Chinese **guan**\n(training warmth & guidance — **Chao, 1994**) as "controlling"', '#F06A8A', 86],
  ].map(([tag, desc, col, cy]) => {
    const sg = G(wmG); tr(sg, 0, cy);
    const h = cy > 40 ? 94 : 62;
    E('rect', { x: -326, y: -h / 2, width: 652, height: h, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, sg);
    E('rect', { x: -310, y: -20, width: 154, height: 40, rx: 8, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2 }, sg);
    T(sg, -233, 6, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, -138, cy > 40 ? -10 : 6, desc, { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
    return sg;
  });
  T(wmG, 0, 178, 'Undermines **construct validity** (Measurement) & **population validity** (Bias)!', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece 3: Cultural Neuroscience Dual-Brain fMRI (Zhu et al., 2007) ('neuro')
  const nuG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, nuG);
  T(nuG, 0, -190, 'CULTURAL NEUROSCIENCE · ZHU ET AL. (2007) fMRI', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nuG, 0, -158, 'Judging trait adjectives for Self, Mother, or Public Figure (Change via Neuroplasticity)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const makeBrain = (cx, title, col, bothActive) => {
    const bg = G(nuG); tr(bg, cx, -12);
    E('rect', { x: -158, y: -124, width: 316, height: 256, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -92, title, { size: 17, weight: 800, anchor: 'middle', fill: col });
    // Stylized sagittal brain silhouette
    E('path', { d: 'M-82,18 C-92,-46 -40,-72 18,-68 C78,-64 98,-18 86,28 C78,56 44,64 16,52 C-6,66 -54,60 -82,18 Z', fill: 'rgba(148,163,184,0.2)', stroke: '#CBD5E1', 'stroke-width': 3 }, bg);
    // mPFC frontal hotspot
    const hSelf = E('circle', { cx: -46, cy: -16, r: 22, fill: glow('#FFE45C') }, bg);
    E('circle', { cx: -46, cy: -16, r: 10, fill: '#FFE45C' }, bg);
    const hMom = E('circle', { cx: -24, cy: 10, r: 22, fill: glow('#56D69B') }, bg);
    const dMom = E('circle', { cx: -24, cy: 10, r: bothActive ? 10 : 5, fill: bothActive ? '#56D69B' : '#475569' }, bg);
    T(bg, 38, -22, 'mPFC', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(bg, 0, 88, bothActive ? 'mPFC active: **SELF + MOTHER**' : 'mPFC active: **SELF ONLY**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: col, font: FB });
    T(bg, 0, 114, bothActive ? '(Interdependent self-construal)' : '(Independent self-construal)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { hSelf, hMom, dMom, bothActive };
  };
  const brW = makeBrain(-172, 'WESTERN PARTICIPANTS', '#38BDF8', false);
  const brC = makeBrain(172, 'CHINESE PARTICIPANTS', '#56D69B', true);

  E('rect', { x: -330, y: 136, width: 660, height: 74, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, nuG);
  T(nuG, 0, 168, '**Chiao et al. (2009):** Cultural priming & collectivism/individualism predicted', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(nuG, 0, 194, 'contextual vs general **mPFC** activation — linking **Bio + Sociocultural**!', { size: 15, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#56D69B', font: FB });

  // 5. Hofstede & Ecological Fallacy Critique ('hofstede')
  const hofG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, hofG);
  T(hofG, 0, -184, 'CRITIQUING HOFSTEDE & THE ECOLOGICAL FALLACY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hofG, 0, -152, 'Dimensions: Individualism–Collectivism · Power Distance · Uncertainty Avoidance', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const hCards = [
    ['✗ ECOLOGICAL FALLACY', 'Country X scores 20/100 →\nassuming EVERY student fits\nthe national mean! Within-culture\nspread exceeds between-culture!', '#FF6B6B', -168, -26],
    ['✗ STATIC ESSENTIALISM', 'Treating nationality as fixed\nignores SES, urban–rural divides,\nmigration, and generational **Change**.', '#FB923C', 168, -26],
  ].map(([hd, body, col, cx, cy]) => {
    const cg = G(hofG); tr(cg, cx, cy);
    E('rect', { x: -158, y: -96, width: 316, height: 192, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -60, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -24, body, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });
    return cg;
  });

  E('rect', { x: -326, y: 92, width: 652, height: 108, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, hofG);
  T(hofG, 0, 128, 'MEASUREMENT FLAW: REFERENCE-GROUP EFFECT (HEINE ET AL., 2002)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hofG, 0, 160, 'Self-report Likert respondents rate themselves relative to **local peers**,\nnot an absolute cross-cultural ruler — distorting cross-nation means!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });

  // 6. Showpiece 4: Hong et al. (2000) Animated Fish Frame-Switching Arena ('frame')
  const frG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, frG);
  T(frG, 0, -192, 'BICULTURAL FRAME-SWITCHING · HONG ET AL. (2000)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(frG, 0, -162, 'Enculturation + Globalization (Arnett, 2002) → Dual accessible cultural schemas', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Animated aquarium box
  E('rect', { x: -326, y: -136, width: 652, height: 158, rx: 16, fill: 'rgba(14,116,144,0.24)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, frG);
  const drawFish = (parent, col, sc) => {
    const fg = G(parent); tr(fg, 0, 0, sc || 1);
    E('ellipse', { cx: 0, cy: 0, rx: 22, ry: 11, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, fg);
    E('polygon', { points: '-18,0 -34,-11 -34,11', fill: col, stroke: '#0F172A', 'stroke-width': 2 }, fg);
    E('circle', { cx: 11, cy: -3, r: 2.8, fill: '#0F172A' }, fg);
    return fg;
  };
  const leadFish = drawFish(frG, '#FFE45C', 1.15);
  const schoolCoords = [[-160, -82], [-198, -42], [-128, -46], [-232, -74], [-152, -16]];
  const schoolFish = schoolCoords.map(([fx, fy]) => { const f = drawFish(frG, '#38BDF8', 0.88); tr(f, fx, fy); return { f, fx, fy }; });
  const swimBadge = chip(frG, 'ONE FISH AHEAD OF A SCHOOL', { size: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#5EEAD4', sw: 2, color: '#5EEAD4' });
  tr(swimBadge, 0, -112);

  // Two priming conditions below
  const usBox = G(frG); tr(usBox, -168, 108);
  const usRect = E('rect', { x: -156, y: -70, width: 312, height: 140, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, usBox);
  T(usBox, 0, -36, 'AMERICAN ICON PRIME', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(usBox, 0, -10, '(Capitol · Superman)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(usBox, 0, 22, 'More **dispositional** attribution:\n"The fish is **leading** the group!"', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });

  const cnBox = G(frG); tr(cnBox, 168, 108);
  const cnRect = E('rect', { x: -156, y: -70, width: 312, height: 140, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 3 }, cnBox);
  T(cnBox, 0, -36, 'CHINESE ICON PRIME', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(cnBox, 0, -10, '(Great Wall · Dragon)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  T(cnBox, 0, 22, 'More **situational** attribution:\n"The fish is **being chased**!"', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 22 });

  T(frG, 0, 206, 'Randomized priming proves **Causality**: culture is a dynamic cognitive schema!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', boldFill: '#FFE45C', font: FB });

  // 7. Synthesis closing takeaway ('cultkey')
  const ckG = ibpsyCompare(d.fg,
    { title: 'BIOLOGICAL · ZHU (2007)', col: '#F06A8A',
      body: '• Cultural **neuroplasticity** (**Change**)\n• Chinese **mPFC** encodes self + mother\n• Shows culture physically shapes neural networks' },
    { title: 'COGNITIVE · HONG (2000)', col: '#2DD4BF',
      body: '• Experimental **Causality** via cultural priming\n• Biculturals switch schemas dynamically\n• Refutes static passport stereotyping!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('emicetic') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('weirdmath') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('neuro') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hofstede') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('frame') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('cultkey') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(wdG, at('weird') + 0.06, end('weird') + 0.2, 780, 385);
  d.pop(iedG, at('emicetic') + 0.06, end('emicetic') + 0.2, 780, 385);
  d.pop(wmG, at('weirdmath') + 0.06, end('weirdmath') + 0.2, 780, 385);
  d.pop(nuG, at('neuro') + 0.06, end('neuro') + 0.2, 780, 385);
  d.pop(hofG, at('hofstede') + 0.06, end('hofstede') + 0.2, 780, 385);
  d.pop(frG, at('frame') + 0.06, end('frame') + 0.2, 780, 385);
  d.pop(ckG, at('cultkey') + 0.06, end('cultkey') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('weird') && t <= end('weird') + 0.3) {
      const pB = P(t, at('weird') + 0.25, 1.2, easeOut);
      mSamp.set(0.96 * pB);
      mGlob.set(0.12 * pB);
      const pEq = P(t, mid('weird', 0.62), 0.5, linear);
      op(eqL, pEq); op(eqR, pEq);
    }
    if (t >= at('emicetic') && t <= end('emicetic') + 0.3) {
      iedRows.forEach((rg, i) => op(rg, P(t, at('emicetic') + 0.15 + i * 1.1, 0.4, pop)));
      ia1.set(P(t, at('emicetic') + 1.1, 0.45, easeOut));
      ia2.set(P(t, at('emicetic') + 2.2, 0.45, easeOut));
    }
    if (t >= at('weirdmath') && t <= end('weirdmath') + 0.3) {
      wmSteps.forEach((sg, i) => op(sg, P(t, at('weirdmath') + 0.15 + i * 0.9, 0.4, pop)));
    }
    if (t >= at('neuro') && t <= end('neuro') + 0.3) {
      const pulse = 0.85 + 0.3 * wave(t, 1.3);
      tr(brW.hSelf, -46, -16, pulse);
      op(brW.hMom, 0);
      tr(brC.hSelf, -46, -16, pulse);
      tr(brC.hMom, -24, 10, 0.85 + 0.3 * wave(t, 1.3, 0.4));
    }
    if (t >= at('frame') && t <= end('frame') + 0.3) {
      const sway = S.reduce ? 0 : Math.sin(t * 2.8) * 14;
      tr(leadFish, 118 + sway, -54 + Math.sin(t * 4) * 4, 1.15);
      schoolFish.forEach(({ f, fx, fy }, i) => tr(f, fx + sway * 0.7, fy + Math.sin(t * 3.5 + i) * 3, 0.88));
      const pUS = t >= mid('frame', 0.45) && t < mid('frame', 0.72);
      const pCN = t >= mid('frame', 0.72);
      attr(usRect, 'stroke-width', pUS ? 5 : 2.5);
      attr(cnRect, 'stroke-width', pCN ? 5 : 2.5);
    }
  };
});
