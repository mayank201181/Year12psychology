/* Scene 2: 2.2 Hormones, Genetics & Evolution.
   Covers Neurotransmitters vs Hormones comparator, 3 Hormones (Cortisol/Newcomer 1999,
   Adrenaline/Cahill & McGaugh 1995, Oxytocin/Kosfeld 2005 & Baumgartner 2008), Twin Concordance
   (Gottesman 1991, Bouchard 1990), Showpiece 1: Falconer Heritability Calculator (56% vs 28% -> h² = 56%),
   Showpiece 2: Caspi et al. (2003) 5-HTT GxE Interaction Graph (N = 847), and Fessler (2005) evolution. */
scene('hormgenes', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('dr_bose'); d.who('method'); d.who('maya12');

  // 1. Neurotransmitters vs Hormones ('hormdiff')
  const hCmp = ibpsyCompare(d.fg,
    { title: 'NEUROTRANSMITTERS', col: '#C084FC',
      body: '• Released across **synaptic cleft**\n• **Rapid**, millisecond action\n• Targeted neuron-to-neuron\n• e.g. ACh, Serotonin, Dopamine' },
    { title: 'HORMONES (ENDOCRINE)', col: '#2DD4BF',
      body: '• Secreted into **bloodstream**\n• **Slower**, longer-lasting effect\n• Broad body & brain modulation\n• e.g. Cortisol, Adrenaline, Oxytocin' },
    { w: 720 });

  // 2. Three Key Hormones ('hormones')
  const h3G = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, h3G);
  T(h3G, 0, -184, 'THREE HORMONES & BEHAVIOURAL MODULATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hCards = [
    ['CORTISOL · Adrenal Cortex (HPA)', 'Mobilizes glucose under stress; chronic excess impairs hippocampal retrieval\nNewcomer et al. (1999): high synthetic cortisol cut declarative paragraph recall', '#FB923C', -100],
    ['ADRENALINE · Adrenal Medulla (SAM)', 'Immediate fight-or-flight arousal & stronger emotional consolidation\nCahill & McGaugh (1995): amygdala–vagus pathway boosts emotional memory', '#EC4899', 14],
    ['OXYTOCIN · Posterior Pituitary', 'Social affiliation & trust: Kosfeld (2005) ↑ transfers · Baumgartner (2008) ↓ betrayal amygdala\nContext-sensitive: also heightens in-group defence!', '#38BDF8', 128],
  ].map(([hd, desc, col, cy]) => {
    const cg = G(h3G); tr(cg, 0, cy);
    E('rect', { x: -332, y: -48, width: 664, height: 98, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, -310, -18, hd, { size: 17.5, weight: 800, fill: col });
    T(cg, -310, 10, desc, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 21 });
    return cg;
  });

  // 3. Twin Concordance Studies ('twins')
  const twG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, twG);
  T(twG, 0, -184, 'BEHAVIOURAL GENETICS · MZ vs DZ CONCORDANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twG, 0, -152, 'MZ identical twins (~100% shared DNA)  vs  DZ fraternal twins (~50% shared DNA)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mGotMZ = meter(twG, { w: 560, h: 30, color: '#C084FC', track: '#1E293B', label: 'Gottesman (1991) Schizophrenia — MZ concordance: ~48%', labelSize: 16.5, labelFill: '#E9D5FF' });
  tr(mGotMZ, -280, -90);
  const mGotDZ = meter(twG, { w: 560, h: 30, color: '#38BDF8', track: '#1E293B', label: 'Gottesman (1991) Schizophrenia — DZ concordance: ~17%', labelSize: 16.5, labelFill: '#BAE6FD' });
  tr(mGotDZ, -280, -10);
  const mBou = meter(twG, { w: 560, h: 30, color: '#4ADE80', track: '#1E293B', label: 'Bouchard et al. (1990) Twins Reared Apart — IQ variance: ~70%', labelSize: 16.5, labelFill: '#DCFCE7' });
  tr(mBou, -280, 72);

  E('rect', { x: -326, y: 130, width: 652, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, twG);
  T(twG, 0, 160, 'KEY EVALUATION: MZ > DZ supports genetic vulnerability —', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twG, 0, 188, 'yet **MZ concordance < 100%** proves **environment matters**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. Showpiece 1: Falconer Heritability Worked Calculator ('falconer')
  const falG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, falG);
  T(falG, 0, -190, 'WORKED EXAMPLE · FALCONER HERITABILITY (N = 200 PAIRS)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mFMZ = meter(falG, { w: 560, h: 32, color: '#EC4899', track: '#1E293B', label: 'MZ pairs concordant: 56 / 100 = 0.56 (56%)', labelSize: 17.5, labelFill: '#FBCFE8' });
  tr(mFMZ, -280, -118);
  const mFDZ = meter(falG, { w: 560, h: 32, color: '#38BDF8', track: '#1E293B', label: 'DZ pairs concordant: 28 / 100 = 0.28 (28%)', labelSize: 17.5, labelFill: '#BAE6FD' });
  tr(mFDZ, -280, -32);

  const eqBox = G(falG); tr(eqBox, 0, 68);
  E('rect', { x: -318, y: -46, width: 636, height: 92, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: '#56D69B', 'stroke-width': 3 }, eqBox);
  T(eqBox, 0, -10, 'h² = 2 (r_MZ − r_DZ) = 2 (0.56 − 0.28) = 0.56  (56%)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqBox, 0, 24, '56% of population variance — NOT an individual\'s genetic destiny!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const discBox = G(falG); tr(discBox, 0, 174);
  const discRect = E('rect', { x: -318, y: -36, width: 636, height: 72, rx: 14, fill: 'rgba(251,146,60,0.18)', stroke: '#FB923C', 'stroke-width': 3 }, discBox);
  T(discBox, 0, -4, '44% OF IDENTICAL MZ PAIRS ARE DISCORDANT', { size: 18, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(discBox, 0, 22, 'Non-shared environment & G×E interactions refute biological determinism!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Showpiece 2: Caspi et al. (2003) 5-HTT GxE Interaction Graph ('caspi')
  const casG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#EC4899', 'stroke-width': 4 }, casG);
  T(casG, 0, -190, 'G × E INTERACTION · CASPI ET AL. (2003)  (N = 847)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(casG, 0, -158, 'Longitudinal New Zealand cohort · Serotonin transporter gene (5-HTT)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Axes
  E('line', { x1: -245, y1: 118, x2: 265, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3.5 }, casG);
  E('line', { x1: -245, y1: 118, x2: -245, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, casG);
  T(casG, 10, 152, 'Number of Severe Stressful Life Events (0 → 4+)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cYL = G(casG); tr(cYL, -278, 0, 1, -90);
  T(cYL, 0, 0, 'Major Depression Risk', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  ['0', '1', '2', '3', '4+'].forEach((lb, i) => T(casG, -205 + i * 108, 136, lb, { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8' }));

  // Curves (animated pathLength)
  const llLine = E('path', { d: 'M-205,84 L-97,76 L11,64 L119,52 L227,34', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, casG);
  const ssLine = E('path', { d: 'M-205,82 L-97,64 L11,26 L119,-32 L227,-96', fill: 'none', stroke: '#EC4899', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, casG);
  const ssDot = E('circle', { cx: 227, cy: -96, r: 9, fill: '#FFE45C', stroke: '#EC4899', 'stroke-width': 3 }, casG);

  T(casG, 224, -110, 'Short 5-HTT alleles (s/s)', { size: 15.5, weight: 800, anchor: 'end', fill: '#F472B6' });
  T(casG, 232, 22, 'Long alleles (l/l)', { size: 15, weight: 800, anchor: 'end', fill: '#7DD3FC' });

  T(casG, 0, 196, 'Risk spiked **ONLY** when short 5-HTT alleles met **severe life stress**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Evolutionary Psychology & Falsifiability ('evol')
  const evG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#34D399', 'stroke-width': 4 }, evG);
  T(evG, 0, -168, 'EVOLUTIONARY EXPLANATIONS & EVALUATION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -136, width: 652, height: 146, rx: 16, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 3 }, evG);
  T(evG, 0, -98, 'FESSLER ET AL. (2005) · ADAPTIVE DISGUST', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(evG, 0, -60, 'First-trimester pregnancy triggered heightened **disgust sensitivity** —\nhypothesized to protect vulnerable embryos from foodborne pathogens\nvia **natural selection**.', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });

  E('rect', { x: -326, y: 34, width: 652, height: 142, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 3 }, evG);
  T(evG, 0, 72, 'CRITICAL LIMITATION · MEASUREMENT & CAUSALITY', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(evG, 0, 108, 'Ancestral environments **cannot be manipulated experimentally** —\nmaking evolutionary hypotheses difficult to **falsify** compared with\ncontrolled lab experiments!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 26 });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hormones') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('twins') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('falconer') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('caspi') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('evol') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(hCmp, at('hormdiff') + 0.06, end('hormdiff') + 0.2, 780, 385);
  d.pop(h3G, at('hormones') + 0.06, end('hormones') + 0.2, 780, 385);
  d.pop(twG, at('twins') + 0.06, end('twins') + 0.2, 780, 385);
  d.pop(falG, at('falconer') + 0.06, end('falconer') + 0.2, 780, 385);
  d.pop(casG, at('caspi') + 0.06, end('caspi') + 0.2, 780, 385);
  d.pop(evG, at('evol') + 0.06, end('evol') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('hormones') && t <= end('hormones') + 0.3) {
      hCards.forEach((cg, i) => op(cg, P(t, at('hormones') + 0.25 + i * 2.2, 0.45, pop)));
    }
    if (t >= at('twins') && t <= end('twins') + 0.3) {
      const p1 = P(t, mid('twins', 0.2), 0.9, easeOut);
      const p2 = P(t, mid('twins', 0.5), 0.9, easeOut);
      mGotMZ.set(0.48 * p1);
      mGotDZ.set(0.17 * p1);
      mBou.set(0.70 * p2);
    }
    if (t >= at('falconer') && t <= end('falconer') + 0.3) {
      const pB = P(t, at('falconer') + 0.4, 1.0, easeOut);
      mFMZ.set(0.56 * pB);
      mFDZ.set(0.28 * pB);
      op(eqBox, P(t, mid('falconer', 0.35), 0.45, pop));
      op(discBox, P(t, mid('falconer', 0.68), 0.45, pop));
      attr(discRect, 'stroke-width', 2.8 + 2.0 * wave(t, 1.1));
    }
    if (t >= at('caspi') && t <= end('caspi') + 0.3) {
      const pL = P(t, at('caspi') + 0.4, 1.8, easeOut);
      llLine.setAttribute('stroke-dashoffset', (1 - pL).toFixed(4));
      ssLine.setAttribute('stroke-dashoffset', (1 - pL).toFixed(4));
      op(ssDot, P(t, mid('caspi', 0.55), 0.4, pop));
    }
  };
});
