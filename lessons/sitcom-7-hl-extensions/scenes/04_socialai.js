/* Scene 4: 7.4 HL Tech: Social Media & AI Ethics.
   Showpiece 1: Orben & Przybylski (2019) Specification Curve Effect-Size Comparator (N = 355,358)
                vs Twenge et al. (2018) displacement hypothesis.
   Showpiece 2: Statistical vs Practical Significance Calculator (N = 300k, r = -0.06 -> R^2 = 0.36%).
   Showpiece 3: Verduyn et al. (2015) Active Messaging vs Passive Scrolling split.
   Showpiece 4: Suler (2004) Online Disinhibition Prism (Anonymity + Invisibility + Asynchronicity ->
                Benign vs Toxic Disinhibition).
   Showpiece 5: Algorithmic Echo Chamber Loop + AI Ethical Responsibility (WEIRD training bias). */
scene('socialai', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('maya12'); d.who('schema'); d.who('dr_bose'); d.who('synapse');

  // 1. Showpiece 1: Orben & Przybylski (2019) Effect-Size Context ('orben')
  const obG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, obG);
  T(obG, 0, -192, 'ORBEN & PRZYBYLSKI (2019) · N = 355,358 TEENS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(obG, 0, -162, 'Specification Curve Analysis (cuts cherry-picking Bias) vs Twenge (2018) Displacement', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const effRows = [
    ['Digital Tech Use', '~0.4% variance', 0.08, '#C084FC', -108],
    ['Eating Potatoes', '~0.4% (same!)', 0.08, '#2DD4BF', -42],
    ['Being Bullied', 'FAR LARGER (−)', 0.56, '#FF6B6B', 24],
    ['Sleep & Breakfast', 'LARGER (+)', 0.52, '#38BDF8', 90],
  ].map(([lbl, stat, target, col, cy]) => {
    T(obG, -326, cy + 6, lbl, { size: 15.5, weight: 800, fill: '#FFFFFF' });
    const m = meter(obG, { w: 268, h: 24, color: col, track: '#1E293B' });
    tr(m, -144, cy - 12);
    T(obG, 140, cy + 6, stat, { size: 14, weight: 800, fill: col, font: FB });
    return { m, target };
  });

  E('rect', { x: -328, y: 136, width: 656, height: 74, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2.5 }, obG);
  T(obG, 0, 166, '**Twenge et al. (2018):** Displacement hypothesis (screens crowd out sleep & contact)', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FDBA74', font: FB });
  T(obG, 0, 194, '**Orben (2019):** Raw tech hours explain just **~0.4%** — dwarfed by bullying & sleep!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Statistical vs Practical Significance Calculator ('r2math')
  const r2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, r2G);
  T(r2G, 0, -180, 'STATISTICAL vs PRACTICAL SIGNIFICANCE (R²)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 652, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, r2G);
  T(r2G, 0, -106, 'HEADLINE: "300,000 teens prove phones ruin health (p < 0.001, r = −0.06)!"', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const r2Box = G(r2G); tr(r2Box, 0, -4);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, r2Box);
  T(r2Box, 0, -20, 'Square the correlation:  **R² = (−0.06)² = 0.0036 = 0.36%**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(r2Box, 0, 22, '**99.64%** of adolescent well-being variance lies elsewhere!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', boldFill: '#56D69B', font: FB });

  // Visual 100% strip showing tiny 0.36% sliver
  T(r2G, 0, 88, 'Total Variance in Adolescent Well-Being (100%):', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -310, y: 102, width: 620, height: 34, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, r2G);
  const sliver = E('rect', { x: -310, y: 102, width: 6, height: 34, rx: 3, fill: '#FFE45C' }, r2G);
  T(r2G, 10, 125, '99.64% Other Factors (Sleep, Family, Bullying, SES…)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(r2G, 0, 174, 'At huge **N**, p < 0.001 is trivial — always convert **r** to **R² × 100%**!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Verduyn et al. (2015): Active vs Passive Use ('verduyn')
  const veG = ibpsyCompare(d.fg,
    { title: '✗ PASSIVE SCROLLING', col: '#FF6B6B',
      body: '• Consuming curated feeds without interacting\n• Triggers **upward social comparison** & envy\n• Lowers affective well-being (**Verduyn et al., 2015**)' },
    { title: '✓ ACTIVE MESSAGING', col: '#56D69B',
      body: '• Direct messaging & interacting with close friends\n• Sustains **social connectedness** & support\n• Exposes **Measurement** flaw of raw "screen hours"!' },
    { w: 720 });

  // 4. Showpiece 2: Suler (2004) Online Disinhibition Prism ('suler')
  const suG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, suG);
  T(suG, 0, -192, 'ONLINE DISINHIBITION EFFECT · SULER (2004)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(suG, 0, -162, 'Digital affordances lower everyday social restraints — splitting TWO ways!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left 3 incoming triggers
  const trigNodes = [
    ['1. ANONYMITY', 'Dissociative identity', -84],
    ['2. INVISIBILITY', 'No facial / vocal cues', 12],
    ['3. ASYNCHRONICITY', 'Delayed social feedback', 108],
  ].map(([hd, sub, cy]) => {
    const tg = G(suG); tr(tg, -220, cy);
    E('rect', { x: -108, y: -34, width: 216, height: 68, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tg);
    T(tg, 0, -4, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(tg, 0, 19, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return tg;
  });

  // Central prism triangle
  const prismG = G(suG); tr(prismG, -10, 12);
  E('polygon', { points: '0,-78 72,58 -72,58', fill: 'rgba(192,132,252,0.22)', stroke: '#C084FC', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, prismG);
  T(prismG, 0, 12, 'LOWERED', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(prismG, 0, 32, 'RESTRAINT', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sa1 = arrow(suG, -110, -70, -48, -14, { color: '#38BDF8', width: 3, head: 9 });
  const sa2 = arrow(suG, -110, 12, -56, 12, { color: '#38BDF8', width: 3, head: 9 });
  const sa3 = arrow(suG, -110, 94, -48, 38, { color: '#38BDF8', width: 3, head: 9 });
  const sbOut = arrow(suG, 40, -16, 108, -64, { color: '#56D69B', width: 4, head: 11 });
  const stOut = arrow(suG, 40, 38, 108, 86, { color: '#FF6B6B', width: 4, head: 11 });

  // Right 2 output cards
  const benBox = G(suG); tr(benBox, 218, -68);
  E('rect', { x: -110, y: -56, width: 220, height: 112, rx: 14, fill: 'rgba(34,197,94,0.15)', stroke: '#22C55E', 'stroke-width': 3 }, benBox);
  T(benBox, 0, -24, 'BENIGN', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(benBox, 0, 6, 'Empathic openness &\npeer mental-health\nsupport groups', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  const toxBox = G(suG); tr(toxBox, 218, 92);
  E('rect', { x: -110, y: -56, width: 220, height: 112, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: '#FF6B6B', 'stroke-width': 3 }, toxBox);
  T(toxBox, 0, -24, 'TOXIC', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(toxBox, 0, 6, 'Cyberbullying,\nharassment & harsh\nout-group hostility', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  T(suG, 0, 198, 'Evaluate platform design via **Responsibility**: affordances steer which path dominates!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#FFE45C', font: FB });

  // 5. Algorithmic Echo Chambers Loop ('algo')
  const alG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, alG);
  T(alG, 0, -180, 'ALGORITHMIC ECHO CHAMBERS & CONFIRMATION BIAS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const loopNodes = [
    ['ENGAGEMENT ALGORITHM', 'Optimizes clicks & dwell time', '#F06A8A', 0, -96],
    ['HIGH-AROUSAL OUTRAGE', 'Moral outrage boosts scrolling', '#FB923C', 206, 20],
    ['CONFIRMATION BIAS', 'Serves identity-confirming views', '#C084FC', 0, 134],
    ['POLARIZATION LOOP', 'Deepens out-group hostility', '#38BDF8', -206, 20],
  ].map(([hd, sub, col, cx, cy]) => {
    const ng = G(alG); tr(ng, cx, cy);
    E('rect', { x: -124, y: -38, width: 248, height: 76, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -8, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return ng;
  });
  const la1 = arrow(alG, 118, -72, 178, -22, { color: '#FFE45C', width: 3.5, head: 10 });
  const la2 = arrow(alG, 178, 62, 118, 112, { color: '#FFE45C', width: 3.5, head: 10 });
  const la3 = arrow(alG, -118, 112, -178, 62, { color: '#FFE45C', width: 3.5, head: 10 });
  const la4 = arrow(alG, -178, -22, -118, -72, { color: '#FFE45C', width: 3.5, head: 10 });

  // 6. AI Ethical Responsibility Audit ('aieth')
  const aiG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, aiG);
  T(aiG, 0, -190, 'AI ETHICAL RESPONSIBILITY · THREE HL RISKS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const aiCards = [
    ['1. WEIRD TRAINING-DATA BIAS', '#FB923C',
     '• Higher facial-analysis error rates on darker skin tones\n• Western-trained therapy chatbots miss **emic** somatic distress!'],
    ['2. INFORMED CONSENT & PRIVACY', '#38BDF8',
     '• Youth behavioural & mental-health data harvested without transparent\n  comprehension — breaches ethical **Responsibility**!'],
    ['3. COGNITIVE DESKILLING', '#C084FC',
     '• Uncritically offloading reasoning & retrieval to AI tutors bypasses\n  effortful retrieval practice and weakens independent mastery!'],
  ].map(([hd, col, body], i) => {
    const cy = -98 + i * 124;
    const cg = G(aiG); tr(cg, 0, cy);
    E('rect', { x: -328, y: -50, width: 656, height: 100, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, -304, -18, hd, { size: 16.5, weight: 800, fill: col });
    T(cg, -304, 12, body, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });
    return cg;
  });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('r2math') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('verduyn') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('suler') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('algo') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('aieth') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(obG, at('orben') + 0.06, end('orben') + 0.2, 780, 385);
  d.pop(r2G, at('r2math') + 0.06, end('r2math') + 0.2, 780, 385);
  d.pop(veG, at('verduyn') + 0.06, end('verduyn') + 0.2, 780, 385);
  d.pop(suG, at('suler') + 0.06, end('suler') + 0.2, 780, 385);
  d.pop(alG, at('algo') + 0.06, end('algo') + 0.2, 780, 385);
  d.pop(aiG, at('aieth') + 0.06, end('aieth') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('orben') && t <= end('orben') + 0.3) {
      const pO = P(t, at('orben') + 0.25, 1.3, easeOut);
      effRows.forEach(({ m, target }) => m.set(target * pO));
    }
    if (t >= at('r2math') && t <= end('r2math') + 0.3) {
      const pS = P(t, mid('r2math', 0.35), 0.7, easeOut);
      attr(sliver, 'width', Math.max(4, 10 * pS));
    }
    if (t >= at('suler') && t <= end('suler') + 0.3) {
      const pT = P(t, at('suler') + 0.15, 0.9, easeOut);
      sa1.set(pT); sa2.set(pT); sa3.set(pT);
      const pOut = P(t, mid('suler', 0.42), 0.7, easeOut);
      sbOut.set(pOut); stOut.set(pOut);
      op(benBox, pOut); op(toxBox, pOut);
    }
    if (t >= at('algo') && t <= end('algo') + 0.3) {
      loopNodes.forEach((n, i) => op(n, P(t, at('algo') + 0.1 + i * 0.55, 0.4, pop)));
      const pL = P(t, at('algo') + 0.4, 1.6, easeOut);
      la1.set(pL); la2.set(pL); la3.set(pL); la4.set(pL);
    }
    if (t >= at('aieth') && t <= end('aieth') + 0.3) {
      aiCards.forEach((c, i) => op(c, P(t, at('aieth') + 0.15 + i * 0.85, 0.4, pop)));
    }
  };
});
