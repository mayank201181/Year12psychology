/* Scene 1: 5.1 Attraction: Bio, Cog & Culture.
   Showpiece 1: Biopsychosocial Attraction Engine — MHC diversity & oral-contraceptive reversal
   (Wedekind et al., 1995: 49F, 44M Swiss students).
   Showpiece 2: Fisher (2005) 3-system fMRI (correlational) vs Scheele (2012) intranasal oxytocin
   experiment, Buss (1989) vs Eagly & Wood (1999) HL Culture reanalysis, Byrne/Montoya & Walster,
   Festinger (1950) 4x proximity bars + Gupta & Singh (1982) cross-sectional curves, and HL Tech audit. */
scene('attraction', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('stage', ibpsyStageBg(d.bg));
  d.add('room', ibpsyRoom(d.bg));
  d.who('synapse'); d.who('dr_bose'); d.who('schema'); d.who('maya12'); d.who('method');

  // 1. Showpiece 1: Biopsychosocial Attraction Engine + Wedekind (1995) ('bio1')
  const bio1G = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, bio1G);
  T(bio1G, 0, -184, 'BIOPSYCHOSOCIAL ATTRACTION  ·  WEDEKIND ET AL. (1995)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bio1G, 0, -152, 'MHC (Major Histocompatibility Complex) Immune Genes · 49 Female, 44 Male Swiss Students', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });

  // Left: No Hormonal Contraception -> MHC-Dissimilar
  E('rect', { x: -328, y: -124, width: 308, height: 244, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, bio1G);
  T(bio1G, -174, -96, 'OFF CONTRACEPTIVES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Sweaty T-shirt icon + MHC-dissimilar genes
  E('path', { d: 'M-218,-48 L-196,-58 L-152,-58 L-130,-48 L-114,-20 L-138,-8 L-144,-22 L-144,28 L-204,28 L-204,-22 L-210,-8 L-234,-20 Z', fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 2.5 }, bio1G);
  T(bio1G, -174, -6, 'MHC ≠', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wHeat1 = heatWaves(bio1G, { n: 3, h: 24, spacing: 18, color: '#56D69B', width: 3 });
  tr(wHeat1, -174, -62);
  T(bio1G, -174, 58, 'Preferred MHC-DISSIMILAR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bio1G, -174, 82, 'Boosts offspring immune', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(bio1G, -174, 102, 'diversity & avoids inbreeding', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Right: Taking Oral Contraceptives -> MHC-Similar Reversal
  E('rect', { x: 20, y: -124, width: 308, height: 244, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, bio1G);
  T(bio1G, 174, -96, 'ON ORAL CONTRACEPTIVES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M130,-48 L152,-58 L196,-58 L218,-48 L234,-20 L210,-8 L204,-22 L204,28 L144,28 L144,-22 L138,-8 L114,-20 Z', fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 2.5 }, bio1G);
  T(bio1G, 174, -6, 'MHC =', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wHeat2 = heatWaves(bio1G, { n: 3, h: 24, spacing: 18, color: '#FFE45C', width: 3 });
  tr(wHeat2, 174, -62);
  T(bio1G, 174, 58, 'Reversed to MHC-SIMILAR!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bio1G, 174, 82, 'Hormonal state modulates', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(bio1G, 174, 102, 'sensory mate preference', { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -328, y: 138, width: 656, height: 64, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2 }, bio1G);
  T(bio1G, 0, 177, 'Core Concept **Perspective**: biological cues are moderated by physiology & context!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Fisher (2005) 3 Systems + Scheele (2012) Experimental Oxytocin ('bio2')
  const bio2G = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, bio2G);
  T(bio2G, 0, -184, 'NEUROCHEMISTRY OF PAIR-BONDING  (FISHER, 2005 · SCHEELE, 2012)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sysCols = [
    [-218, '1. LUST', 'Testosterone &\nOestrogen', '#FB923C'],
    [0, '2. ATTRACTION', 'Dopamine reward\n(VTA & Caudate)', '#F06A8A'],
    [218, '3. ATTACHMENT', 'Oxytocin &\nVasopressin', '#2DD4BF'],
  ].map(([sx, hd, body, col]) => {
    const sg = G(bio2G); tr(sg, sx, -74);
    E('rect', { x: -98, y: -64, width: 196, height: 134, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -28, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 8, body, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return sg;
  });

  const corrBadge = chip(bio2G, 'Fisher fMRI = CORRELATIONAL (cannot prove causation alone!)', { size: 16, fill: 'rgba(185,28,28,0.85)', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(corrBadge, 0, 32);

  // Scheele experimental box
  const schBox = G(bio2G);
  E('rect', { x: -326, y: 74, width: 652, height: 126, rx: 16, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 3 }, schBox);
  T(schBox, 0, 108, 'EXPERIMENTAL CAUSALITY: SCHEELE ET AL. (2012)', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(schBox, 0, 142, 'Intranasal **oxytocin** caused **partnered men** (NOT single men) to stand', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(schBox, 0, 170, 'further from an attractive unfamiliar woman → causal bonding maintenance!', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // 3. Buss (1989) vs Eagly & Wood (1999) HL Culture ('buss')
  const bussG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, bussG);
  T(bussG, 0, -184, 'BUSS (1989)  VS  EAGLY & WOOD (1999)  [HL CULTURE]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bussG, 0, -152, '10,047 Participants Across 37 Cultures · Universal: Kindness, Intelligence, Mutual Love', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mLowEq = meter(bussG, { w: 540, h: 36, color: '#FB923C', track: '#1E293B', label: 'Lower Gender-Equality Nations → LARGER sex gap (earning vs youth)', labelSize: 16, labelFill: '#FDBA74' });
  tr(mLowEq, -270, -76);
  const mHighEq = meter(bussG, { w: 540, h: 36, color: '#2DD4BF', track: '#1E293B', label: 'Higher Gender-Equality Nations → Sex gap NARROWS SHARPLY!', labelSize: 16, labelFill: '#5EEAD4' });
  tr(mHighEq, -270, 26);

  E('rect', { x: -326, y: 100, width: 652, height: 100, rx: 16, fill: 'rgba(124,58,237,0.18)', stroke: '#C084FC', 'stroke-width': 2.5 }, bussG);
  T(bussG, 0, 134, 'HL CULTURE & PERSPECTIVE EVALUATION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bussG, 0, 166, 'Sociocultural **power structures** moderate evolutionary sex preferences!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. Cognitive Filters ('cog')
  const cogG = ibpsyCompare(d.fg,
    { title: 'SIMILARITY–ATTRACTION', col: IBPSY.sky, body: '**Byrne (1971); Montoya (2008):**\nShared attitudes bring validation & **cognitive consistency**.\n**Perceived** similarity predicts liking strongest once paired!' },
    { title: 'MATCHING HYPOTHESIS', col: IBPSY.accent, body: '**Walster (1966); Murstein; Feingold:**\nPhysical looks drive initial desire, yet **rejection risk** pairs partners of broadly similar desirability!' },
    { w: 720 });

  // 5. Sociocultural: Festinger (1950) 4x Bars + Gupta & Singh (1982) Curves ('soc')
  const socG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, socG);
  T(socG, 0, -186, 'PROXIMITY (FESTINGER, 1950)  &  CULTURE (GUPTA & SINGH, 1982)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top half: Festinger MIT Westgate West 4x meter
  E('rect', { x: -332, y: -158, width: 664, height: 168, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#2DD4BF', 'stroke-width': 2 }, socG);
  T(socG, -308, -130, 'MIT Westgate West + Zajonc (1968) Mere Exposure (41.2 ÷ 10.3 = 4×!)', { size: 15.5, weight: 800, fill: '#5EEAD4' });
  const mNext = meter(socG, { w: 460, h: 28, color: '#22C55E', track: '#1E293B', label: 'Next-door neighbour: 41.2% named close friend', labelSize: 15, labelFill: '#FFFFFF' });
  tr(mNext, -304, -84);
  const mFour = meter(socG, { w: 460, h: 28, color: '#FB923C', track: '#1E293B', label: 'Four doors away: 10.3% named close friend', labelSize: 15, labelFill: '#FDBA74' });
  tr(mFour, -304, -26);

  // Bottom half: Gupta & Singh 50 Jaipur couples curve
  E('rect', { x: -332, y: 24, width: 664, height: 184, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#C084FC', 'stroke-width': 2 }, socG);
  T(socG, -308, 52, 'Gupta & Singh (1982) · 50 Jaipur Couples (Rubin Loving & Liking Scales)', { size: 15.5, weight: 800, fill: '#E9D5FF' });
  E('line', { x1: -280, y1: 176, x2: 180, y2: 176, stroke: '#94A3B8', 'stroke-width': 2.5 }, socG);
  E('line', { x1: -280, y1: 176, x2: -280, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.5 }, socG);
  T(socG, -260, 196, 'Yr 1', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(socG, -50, 196, 'Yr 5 (Cross)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(socG, 160, 196, '10+ Yrs', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const loveLine = E('path', { d: 'M -260 88 C -160 100, -80 124, 160 148', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, socG);
  const arrLine = E('path', { d: 'M -260 156 C -160 144, -60 116, 160 86', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1' }, socG);
  T(socG, 250, 96, 'Arranged ↑', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(socG, 250, 152, 'Love ↓', { size: 15, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  // 6. Critical Audit & HL Tech ('eval')
  const evG = ibpsySteps(d.fg, 'CORE CONCEPT & HL TECH AUDIT (5.1)', [
    ['CAUSALITY', 'Gupta & Singh = **cross-sectional**'],
    ['ETIC BIAS', 'US Rubin scale applied to Jaipur'],
    ['WEIRD BIAS', 'Wedekind & Fisher = small student sets'],
    ['HL TECH', 'Apps cut proximity, boost looks filter'],
  ], { w: 720, stroke: IBPSY.gold });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bio2') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('buss') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cog') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('soc') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } });

  d.pop(bio1G, at('bio1') + 0.06, end('bio1') + 0.2, 780, 385);
  d.pop(bio2G, at('bio2') + 0.06, end('bio2') + 0.2, 780, 385);
  d.pop(bussG, at('buss') + 0.06, end('buss') + 0.2, 780, 385);
  d.pop(cogG, at('cog') + 0.06, end('cog') + 0.2, 780, 385);
  d.pop(socG, at('soc') + 0.06, end('soc') + 0.2, 780, 385);
  d.pop(evG, at('eval') + 0.06, end('eval') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bio1') && t <= end('bio1') + 0.3) {
      wHeat1.upd(t);
      wHeat2.upd(t + 0.4);
    }
    if (t >= at('bio2') && t <= end('bio2') + 0.3) {
      sysCols.forEach((sg, i) => op(sg, P(t, at('bio2') + 0.15 + i * 0.55, 0.4, pop)));
      op(corrBadge, P(t, mid('bio2', 0.48), 0.4, pop));
      op(schBox, P(t, mid('bio2', 0.58), 0.45, pop));
    }
    if (t >= at('buss') && t <= end('buss') + 0.3) {
      const p = P(t, at('buss') + 0.25, 1.1, easeOut);
      mLowEq.set(0.84 * p);
      mHighEq.set(0.32 * p);
    }
    if (t >= at('soc') && t <= end('soc') + 0.3) {
      const pM = P(t, at('soc') + 0.2, 1.0, easeOut);
      mNext.set(0.824 * pM);
      mFour.set(0.206 * pM);
      const pL = P(t, mid('soc', 0.45), 1.3, easeOut);
      loveLine.setAttribute('stroke-dashoffset', (1 - pL).toFixed(4));
      arrLine.setAttribute('stroke-dashoffset', (1 - pL).toFixed(4));
    }
    if (t >= at('eval') && t <= end('eval') + 0.3) {
      evG.step(1 + clamp((t - at('eval')) / 1.4, 0, 3.5));
    }
  };
});
