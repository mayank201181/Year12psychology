/* Scene 2: 3.2 Biopsychosocial Aetiology of Disorders.
   Showpiece 1: Animated Diathesis-Stress Threshold Stacked Bar Chart.
   Covers: Kendler et al. (2006) 42,161 twins (~38% heritability) & 56% MZ discordance,
   Caspi et al. (2003) 5-HTTLPR vs Culverhouse (2018) & Border (2019) polygenic replication,
   Moncrieff et al. (2022) & Treatment-Aetiology Fallacy + BDNF/HPA/amygdala/vmPFC/GABA,
   Showpiece 2: Animated Beck's Negative Cognitive Triad + Seligman/Abramson attributions,
   Alloy et al. (1999) 17% vs 1% longitudinal causality + Clark's panic loop,
   and Brown & Harris (1978) C-M-3-U + Ryder et al. (2008) somatic vs affective expression. */
scene('aetiology', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('synapse'); d.who('method'); d.who('schema');

  // 1. Showpiece 1: Animated Diathesis-Stress Threshold Bar Chart ('diathesis')
  const dsG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, dsG);
  T(dsG, 0, -186, 'DIATHESIS–STRESS THRESHOLD MODEL  (AETIOLOGY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dsG, 0, -156, 'Clinical Risk = Diathesis × Stressor − Protective Buffers', { size: 16.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Legend
  E('rect', { x: -245, y: -132, width: 18, height: 14, rx: 3, fill: '#8B5CF6' }, dsG);
  T(dsG, -220, -120, 'Bio/Cog Diathesis', { size: 15, weight: 700, fill: '#E9D5FF', font: FB });
  E('rect', { x: 15, y: -132, width: 18, height: 14, rx: 3, fill: '#F97316' }, dsG);
  T(dsG, 40, -120, 'Sociocultural Stressor', { size: 15, weight: 700, fill: '#FDBA74', font: FB });

  // Baseline + Clinical Threshold Line
  const baseY = 128, threshY = -44;
  E('line', { x1: -315, y1: baseY, x2: 315, y2: baseY, stroke: '#94A3B8', 'stroke-width': 3 }, dsG);
  E('line', { x1: -315, y1: threshY, x2: 315, y2: threshY, stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '9 6' }, dsG);
  T(dsG, -310, threshY - 12, 'CLINICAL EPISODE THRESHOLD', { size: 15, weight: 800, anchor: 'start', fill: '#FCA5A5' });

  const barsSpec = [
    [-205, 52, 68, 'RESILIENT', 'Low Bio + Mod Stress', '#56D69B'],
    [0, 114, 34, 'BUFFERED', 'High Diathesis + Support', '#38BDF8'],
    [205, 114, 102, 'EPISODE!', 'Crosses threshold!', '#EF4444'],
  ];
  const barEls = barsSpec.map(([cx, hBio, hStr, tag, sub, col]) => {
    const bioR = E('rect', { x: cx - 50, y: baseY, width: 100, height: 0, rx: 6, fill: '#8B5CF6', stroke: '#C4B5FD', 'stroke-width': 2 }, dsG);
    const strR = E('rect', { x: cx - 50, y: baseY, width: 100, height: 0, rx: 6, fill: '#F97316', stroke: '#FDBA74', 'stroke-width': 2 }, dsG);
    T(dsG, cx, 158, tag, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(dsG, cx, 182, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { bioR, strR, hBio, hStr };
  });

  // 2. Twin Concordance & Kendler et al. (2006) ('twins')
  const twG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#F472B6', 'stroke-width': 4 }, twG);
  T(twG, 0, -182, 'BIOLOGICAL · GENETICS & TWIN DISCORDANCE', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twG, 0, -148, 'Kendler et al. (2006) · 42,161 Swedish twins · ~38% MDD heritability (42% F · 29% M)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });

  const mMZ = meter(twG, { w: 560, h: 32, color: '#F472B6', track: '#1E293B', label: 'Identical (MZ) concordance (~100% genes): 44%', labelSize: 16.5, labelFill: '#FFFFFF' });
  tr(mMZ, -280, -88);
  const mDZ = meter(twG, { w: 560, h: 32, color: '#38BDF8', track: '#1E293B', label: 'Fraternal (DZ) concordance (~50% genes): 20%', labelSize: 16.5, labelFill: '#BAE6FD' });
  tr(mDZ, -280, -8);
  const mDis = meter(twG, { w: 560, h: 32, color: '#56D69B', track: '#1E293B', label: 'MZ DISCORDANCE (100% − 44%): 56%  →  Environment & cognition!', labelSize: 16.5, labelFill: '#56D69B' });
  tr(mDis, -280, 72);

  E('rect', { x: -326, y: 132, width: 652, height: 68, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, twG);
  T(twG, 0, 160, 'Methodological caveat (**Measurement / Bias**):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(twG, 0, 185, 'Parents may treat MZ twins more alike (**equal environments assumption**)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // 3. Caspi (2003) vs Border (2019) / Culverhouse (2018) Replication ('caspi')
  const casG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, casG);
  T(casG, 0, -182, 'CANDIDATE GENE vs REPLICATION CRISIS  (5-HTTLPR)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -146, width: 656, height: 128, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, casG);
  T(casG, 0, -112, 'CASPI et al. (2003) · Dunedin Cohort (N = 847 New Zealanders)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(casG, 0, -78, 'Short (**s**) serotonin-transporter allele + **4+ stressful life events**:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(casG, 0, -44, '**33%** MDD rate vs **17%** in **l/l** homozygotes  (Gene × Environment)', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 4, width: 656, height: 138, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.8 }, casG);
  T(casG, 0, 38, 'CRITICAL REPLICATION UPDATE  (MEASUREMENT & CAUSALITY)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(casG, 0, 72, '• **Culverhouse et al. (2018)** (N > **38,000**) & **Border et al. (2019)** (N > **62,000**)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(casG, 0, 104, 'FAILED to replicate a single 5-HTTLPR × stress effect!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const polyChip = chip(casG, 'DEPRESSION IS POLYGENIC — NO SINGLE "DEPRESSION GENE"!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.8, color: '#FFFFFF' });
  tr(polyChip, 0, 184);

  // 4. Moncrieff (2022) + Treatment-Aetiology Fallacy + Modern Neurobiology ('serotonin')
  const serG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#F06A8A', 'stroke-width': 4 }, serG);
  T(serG, 0, -186, 'BEYOND "LOW SEROTONIN" · MODERN NEUROBIOLOGY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -152, width: 664, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, serG);
  T(serG, 0, -118, 'Moncrieff et al. (2022) Umbrella Review: No simple serotonin-deficit cause!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(serG, 0, -86, '**Treatment–Aetiology Fallacy:** SSRIs helping ≠ low serotonin caused MDD', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(serG, 0, -58, '(Water puts out a fire without proving water deficiency started it!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const neuroBoxes = [
    ['NEUROPLASTICITY', 'Serotonin modulates\n**BDNF** & hippocampal\nneuroplasticity', '#2DD4BF', -222],
    ['HPA CORTISOL', 'Chronic hyper-cortisol\nimpairs hippocampus &\nnegative feedback', '#F5B731', 0],
    ['ANXIETY CIRCUIT', 'Overactive **amygdala**\nWeaker **vmPFC** control\nAltered **GABA**', '#C084FC', 222],
  ].map(([hd, body, col, cx]) => {
    const g = G(serG); tr(g, cx, 78);
    E('rect', { x: -104, y: -92, width: 208, height: 184, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -54, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -12, body, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
    return g;
  });

  // 5. Showpiece 2: Animated Beck's Negative Cognitive Triad ('beck')
  const bkG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, bkG);
  T(bkG, 0, -190, "BECK'S (1967, 1976) NEGATIVE COGNITIVE TRIAD", { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Triangle lines
  const triPoly = E('polygon', { points: '0,-116 -196,76 196,76', fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3.5 }, bkG);

  const bkNodes = [
    [0, -124, 'NEGATIVE SELF', '"I am inadequate / worthless"', '#C084FC'],
    [-196, 76, 'NEGATIVE WORLD', '"Others reject me; life is unfair"', '#2DD4BF'],
    [196, 76, 'NEGATIVE FUTURE', '"Nothing will ever improve"', '#F472B6'],
  ].map(([cx, cy, hd, qt, col]) => {
    const g = G(bkG); tr(g, cx, cy);
    E('rect', { x: -130, y: -38, width: 260, height: 76, rx: 14, fill: 'rgba(15,23,42,0.96)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -8, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 18, qt, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // Centre Cognitive Distortions badge
  const distBox = G(bkG); tr(distBox, 0, -24);
  E('rect', { x: -132, y: -36, width: 264, height: 72, rx: 12, fill: '#24184A', stroke: '#FFE45C', 'stroke-width': 2.5 }, distBox);
  T(distBox, 0, -6, 'Depressogenic Schemas', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(distBox, 0, 18, 'Catastrophizing · Overgeneralization', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Bottom Seligman / Abramson strip
  E('rect', { x: -332, y: 144, width: 664, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, bkG);
  T(bkG, 0, 170, 'Seligman (1975) & Abramson et al. (1978) · Learned Helplessness:', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bkG, 0, 194, '**Internal** ("my fault") · **Stable** ("forever") · **Global** ("ruins everything")', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // 6. Alloy et al. (1999) Bidirectional Causality + Clark's Panic Loop ('alloy')
  const alG = G(d.fg);
  E('rect', { x: -360, y: -228, width: 720, height: 456, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, alG);
  T(alG, 0, -184, 'CAUSALITY (ALLOY, 1999) & ANXIETY PANIC LOOP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: Alloy et al. (1999) longitudinal evidence
  E('rect', { x: -332, y: -152, width: 664, height: 156, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#56D69B', 'stroke-width': 2.5 }, alG);
  T(alG, 0, -120, 'Alloy et al. (1999) · 2.5-Year Prospective Study (Non-Depressed Students)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mHi = meter(alG, { w: 500, h: 26, color: '#EF4444', track: '#1E293B', label: 'High cognitive-risk group → First MDD episode: 17%', labelSize: 15.5, labelFill: '#FCA5A5' });
  tr(mHi, -250, -82);
  const mLo = meter(alG, { w: 500, h: 26, color: '#56D69B', track: '#1E293B', label: 'Low cognitive-risk group → First MDD episode: 1%', labelSize: 15.5, labelFill: '#86EFAC' });
  tr(mLo, -250, -28);

  // Bottom: Clark's Panic Model + Avoidance
  E('rect', { x: -332, y: 24, width: 664, height: 174, rx: 14, fill: 'rgba(249,115,22,0.12)', stroke: '#FB923C', 'stroke-width': 2.5 }, alG);
  T(alG, 0, 56, "ANXIETY · THREAT BIAS & CLARK'S PANIC MODEL", { size: 17, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const pSteps = [
    ['Racing heart', -222],
    ['"Heart attack!"', 0],
    ['Adrenaline surge', 222],
  ];
  pSteps.forEach(([txt, cx]) => {
    E('rect', { x: cx - 88, y: 78, width: 176, height: 48, rx: 10, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.2 }, alG);
    T(alG, cx, 108, txt, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  arrow(alG, -130, 102, -92, 102, { color: '#FFE45C', width: 3.5, head: 10 });
  arrow(alG, 92, 102, 130, 102, { color: '#FFE45C', width: 3.5, head: 10 });
  T(alG, 0, 162, 'Avoidance relieves acute fear → **negative reinforcement** maintains anxiety!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Brown & Harris (1978) C-M-3-U + Ryder et al. (2008) ('brown')
  const brG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, brG);
  T(brG, 0, -188, 'SOCIOCULTURAL · BROWN & HARRIS (1978) & RYDER (2008)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, -158, 'Camberwell, London (458 women) · 4 Vulnerability Factors (C–M–3–U) + Provoking Agent', { size: 15.5, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  const cm3u = [
    ['C', 'No Confiding\nRelationship', -246],
    ['M', 'Lost Mother\nBefore Age 11', -82],
    ['3', '3+ Children\nUnder Age 14', 82],
    ['U', 'Unemployed\nOutside Home', 246],
  ].map(([lt, desc, cx]) => {
    const g = G(brG); tr(g, cx, -64);
    E('rect', { x: -74, y: -64, width: 148, height: 128, rx: 14, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, g);
    T(g, 0, -22, lt, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 14, desc, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
    return g;
  });

  E('rect', { x: -332, y: 18, width: 664, height: 84, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.2 }, brG);
  T(brG, 0, 50, 'After a severe event, working-class women had ~**4×** higher MDD risk', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(brG, 0, 80, 'Close confiding bond = **protective buffer** · Limit: 1970s London & recall bias', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  E('rect', { x: -332, y: 120, width: 664, height: 86, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, brG);
  T(brG, 0, 152, '**Ryder et al. (2008)** · Cultural Expression of Depression:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', boldFill: '#FFE45C', font: FB });
  T(brG, 0, 182, 'Changsha (China): more **somatic** symptoms  vs  Toronto (Canada): **affective** guilt', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('twins') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('caspi') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('serotonin') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('beck') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('alloy') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('brown') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(dsG, at('diathesis') + 0.06, end('diathesis') + 0.2, 780, 385);
  d.pop(twG, at('twins') + 0.06, end('twins') + 0.2, 780, 385);
  d.pop(casG, at('caspi') + 0.06, end('caspi') + 0.2, 780, 385);
  d.pop(serG, at('serotonin') + 0.06, end('serotonin') + 0.2, 780, 385);
  d.pop(bkG, at('beck') + 0.06, end('beck') + 0.2, 780, 385);
  d.pop(alG, at('alloy') + 0.06, end('alloy') + 0.2, 780, 385);
  d.pop(brG, at('brown') + 0.06, end('brown') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('diathesis') && t <= end('diathesis') + 0.3) {
      barEls.forEach(({ bioR, strR, hBio, hStr }, i) => {
        const p1 = P(t, at('diathesis') + 0.25 + i * 0.45, 0.7, easeOut);
        const p2 = P(t, at('diathesis') + 0.65 + i * 0.45, 0.7, easeOut);
        const curBio = hBio * p1, curStr = hStr * p2;
        attr(bioR, 'y', baseY - curBio); attr(bioR, 'height', curBio);
        attr(strR, 'y', baseY - curBio - curStr); attr(strR, 'height', curStr);
      });
    }
    if (t >= at('twins') && t <= end('twins') + 0.3) {
      const pT = P(t, at('twins') + 0.3, 0.95, easeOut);
      mMZ.set(0.44 * pT); mDZ.set(0.20 * pT); mDis.set(0.56 * pT);
    }
    if (t >= at('caspi') && t <= end('caspi') + 0.3) {
      op(polyChip, P(t, mid('caspi', 0.65), 0.38, pop));
    }
    if (t >= at('serotonin') && t <= end('serotonin') + 0.3) {
      neuroBoxes.forEach((g, i) => op(g, P(t, mid('serotonin', 0.38) + i * 0.32, 0.38, pop)));
    }
    if (t >= at('beck') && t <= end('beck') + 0.3) {
      bkNodes.forEach((g, i) => op(g, P(t, at('beck') + 0.25 + i * 0.45, 0.38, pop)));
      attr(triPoly, 'stroke-width', 3 + 2 * wave(t, 1.2));
    }
    if (t >= at('alloy') && t <= end('alloy') + 0.3) {
      const pA = P(t, at('alloy') + 0.35, 0.85, easeOut);
      mHi.set(0.85 * pA); // exact 17:1 ratio on 0-20% incidence scale
      mLo.set(0.05 * pA);
    }
    if (t >= at('brown') && t <= end('brown') + 0.3) {
      cm3u.forEach((g, i) => op(g, P(t, at('brown') + 0.2 + i * 0.28, 0.35, pop)));
    }
  };
});
