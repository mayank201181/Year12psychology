/* Scene 3: 3.3 Biomedical (SSRI) vs CBT & Combined.
   Covers: Statistical vs Clinical Significance (HAM-D 10 vs 8, p < 0.01 vs >= 3-pt threshold),
   Showpiece 1: Animated SSRI Presynaptic SERT Blockade & 5-HT Synaptic Cleft (BDNF + Harmer 2009),
   Kirsch et al. (2008) vs Cipriani et al. (2018) meta-analysis balance,
   Showpiece 2: Animated Beck CBT 3-Step Cognitive Restructuring & Behavioural Activation Loop,
   Elkin (1989) + DeRubeis/Hollon (2005) 12-month relapse bars (31% vs 76%),
   and Cuijpers et al. (2014) Combined Therapy (SSRI + CBT) synergy. */
scene('treatments', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('synapse'); d.who('schema'); d.who('dr_bose');

  // 1. Statistical vs Clinical Significance ('clinsig')
  const csG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, csG);
  T(csG, 0, -182, 'STATISTICAL vs CLINICAL SIGNIFICANCE  (MEASUREMENT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(csG, 0, -150, '12-week double-blind RCT (N = 2,000) · Hamilton Depression Scale (HAM-D)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mS = meter(csG, { w: 540, h: 34, color: '#38BDF8', track: '#1E293B', label: 'SSRI improvement: 10 HAM-D points', labelSize: 17, labelFill: '#BAE6FD' });
  tr(mS, -270, -82);
  const mP = meter(csG, { w: 540, h: 34, color: '#94A3B8', track: '#1E293B', label: 'Placebo (sugar pill) improvement: 8 HAM-D points', labelSize: 17, labelFill: '#E2E8F0' });
  tr(mP, -270, 2);

  // Gap highlight + threshold box
  E('rect', { x: -326, y: 72, width: 312, height: 124, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, csG);
  T(csG, -170, 106, 'STATISTICAL GAP', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(csG, -170, 138, '**2 points**  (p < 0.01)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(csG, -170, 170, 'Inflated by giant N = 2,000!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: 72, width: 312, height: 124, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, csG);
  T(csG, 170, 106, 'CLINICAL THRESHOLD', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(csG, 170, 138, 'Needs **≥ 3 HAM-D points**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(csG, 170, 170, 'Real-world meaningful relief!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Showpiece 1: Animated SSRI Synapse Pharmacology ('ssri')
  const synG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, synG);
  T(synG, 0, -190, 'BIOMEDICAL · SSRI MECHANISM AT THE SYNAPSE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Synapse illustration (centred around x = -142)
  // Presynaptic bulb
  E('path', { d: 'M-240,-150 C-240,-25 -44,-25 -44,-150 Z', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, synG);
  T(synG, -142, -112, 'Presynaptic Neuron', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Vesicle
  E('circle', { cx: -142, cy: -74, r: 20, fill: 'rgba(15,23,42,0.85)', stroke: '#60A5FA', 'stroke-width': 2 }, synG);
  E('circle', { cx: -148, cy: -76, r: 4.5, fill: '#38BDF8' }, synG);
  E('circle', { cx: -136, cy: -70, r: 4.5, fill: '#38BDF8' }, synG);

  // SERT pump on left wall of presynaptic bulb
  E('rect', { x: -248, y: -72, width: 38, height: 22, rx: 6, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2 }, synG);
  T(synG, -256, -56, 'SERT', { size: 14.5, weight: 800, anchor: 'end', fill: '#93C5FD' });
  // Animated red SSRI blocker plugging SERT
  const blocker = G(synG);
  E('rect', { x: -14, y: -11, width: 28, height: 22, rx: 5, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 2 }, blocker);
  T(blocker, 0, 5, 'SSRI', { size: 11, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  tr(blocker, -229, -55);
  T(synG, -256, -30, 'Blocks', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(synG, -256, -14, 'reuptake!', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Animated 5-HT serotonin dots bouncing in synaptic cleft
  const htSeeds = [[-198, 8], [-166, 22], [-136, 4], [-106, 26], [-78, 12], [-178, 46], [-144, 42], [-108, 48]];
  const htDots = htSeeds.map(([hx, hy]) => E('circle', { cx: hx, cy: hy, r: 6.5, fill: '#FFE45C', stroke: '#F59E0B', 'stroke-width': 2 }, synG));

  // Postsynaptic membrane
  E('path', { d: 'M-266,92 Q-142,62 -18,92 L-18,162 L-266,162 Z', fill: 'rgba(45,212,191,0.22)', stroke: '#2DD4BF', 'stroke-width': 3.5 }, synG);
  [-198, -142, -86].forEach(rx => E('rect', { x: rx - 12, y: 74, width: 24, height: 14, rx: 4, fill: '#2DD4BF', stroke: '#0F172A', 'stroke-width': 2 }, synG));
  T(synG, -142, 128, 'Postsynaptic Receptors', { size: 15, weight: 800, anchor: 'middle', fill: '#99F6E4' });
  T(synG, -142, 198, 'Functional **agonist**: ↑ cleft 5-HT!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right: Delayed Mechanism + Harmer (2009) card
  E('rect', { x: 18, y: -148, width: 318, height: 342, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2.8 }, synG);
  T(synG, 177, -112, 'WHY 2–6 WEEKS FOR RELIEF?', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(synG, 177, -76, 'Reuptake blocks in hours — yet\nmood improves over **2–6 weeks**:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#5EEAD4', font: FB, lh: 22 });
  T(synG, 177, -8, '1. Downstream **receptor adaptation**\n2. Increased **BDNF** & hippocampal\n    **neuroplasticity**\n3. Early positive emotional appraisal\n    shifts (**Harmer et al., 2009**)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 25 });
  T(synG, 177, 158, 'e.g. Fluoxetine · Sertraline', { size: 14.5, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // 3. Kirsch et al. (2008) vs Cipriani et al. (2018) ('kirsch')
  const kirG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, kirG);
  T(kirG, 0, -188, 'BALANCING SSRI META-ANALYSES  (BIAS & MEASUREMENT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -336, y: -154, width: 326, height: 274, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.8 }, kirG);
  T(kirG, -173, -120, 'KIRSCH et al. (2008)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kirG, -173, -84, '• Analysed **published + unpublished**\n  FDA trials (**file-drawer bias**)\n• Mild–moderate gap fell **below**\n  clinical significance\n• Clinically meaningful mainly in\n  **very severe MDD**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDE68A', font: FB, lh: 25 });

  E('rect', { x: 10, y: -154, width: 326, height: 274, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.8 }, kirG);
  T(kirG, 173, -120, 'CIPRIANI et al. (2018)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kirG, 173, -84, '• **522 double-blind RCTs**\n  (**N = 116,477** adult MDD)\n• All **21** tested antidepressants\n  outperformed placebo acutely\n• Small–moderate effects\n  (odds ratios **1.37–2.13**)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC', font: FB, lh: 25 });

  E('rect', { x: -336, y: 138, width: 672, height: 74, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, kirG);
  T(kirG, 0, 168, '**Limits & Responsibility:** Side effects (nausea, insomnia, emotional blunting),', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(kirG, 0, 196, 'withdrawal, **active-placebo unblinding**, and high post-discontinuation relapse!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece 2: Animated Beck CBT 3-Step Loop ('cbt')
  const cbtG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, cbtG);
  T(cbtG, 0, -188, "COGNITIVE BEHAVIOURAL THERAPY (BECK · 12–20 WEEKS)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cbtSteps = [
    [-112, '1. CATCH AUTOMATIC NEGATIVE THOUGHT', '"I stumbled in speech → everyone thinks I\'m a failure"', '#F06A8A'],
    [4, '2. TEST EVIDENCE & BEHAVIOURAL EXPERIMENT', 'Spot cognitive distortion (catastrophizing) · gather counter-facts', '#F5B731'],
    [120, '3. BALANCED REAPPRAISAL + BEHAVIOURAL ACTIVATION', '"One slip is normal; peers clapped" → mastery/pleasure OR graded exposure!', '#56D69B'],
  ].map(([cy, hd, body, col]) => {
    const g = G(cbtG); tr(g, 0, cy);
    E('rect', { x: -328, y: -40, width: 656, height: 80, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -10, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });
  const cA1 = arrow(cbtG, 0, -70, 0, -38, { color: '#56D69B', width: 4, head: 11 });
  const cA2 = arrow(cbtG, 0, 46, 0, 78, { color: '#56D69B', width: 4, head: 11 });
  T(cbtG, 0, 198, 'Targets BOTH **maladaptive schemas** AND **avoidance behaviours**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. Elkin (1989) + DeRubeis/Hollon (2005) 12-Month Relapse Comparator ('relapse')
  const relG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, relG);
  T(relG, 0, -188, 'ENDURING CHANGE · 12-MONTH POST-TREATMENT RELAPSE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -158, width: 664, height: 62, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, relG);
  T(relG, 0, -130, '**Elkin et al. (1989, N = 250):** CBT, IPT & imipramine matched in mild–moderate MDD', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(relG, 0, -106, 'Highlights **common factors** (warm therapeutic alliance & expectancy)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#5EEAD4', font: FB });

  T(relG, 0, -68, 'DeRubeis et al. (2005) & Hollon et al. (2005) · Moderate–Severe MDD', { size: 16.5, weight: 800, anchor: 'middle', fill: '#99F6E4' });
  const mCBT = meter(relG, { w: 560, h: 30, color: '#56D69B', track: '#1E293B', label: 'Relapse after ending CBT (durable skills retained): 31%', labelSize: 16, labelFill: '#86EFAC' });
  tr(mCBT, -280, -24);
  const mMed = meter(relG, { w: 560, h: 30, color: '#EF4444', track: '#1E293B', label: 'Relapse after withdrawing SSRI medication: 76%', labelSize: 16, labelFill: '#FCA5A5' });
  tr(mMed, -280, 52);

  E('rect', { x: -332, y: 124, width: 664, height: 78, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, relG);
  T(relG, 0, 154, '**CBT Limitations:** High verbal literacy, cognitive energy & homework demand;', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(relG, 0, 182, 'therapist-alliance confounding; Western **individualistic Bias** (ignores poverty)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FCA5A5', font: FB });

  // 6. Cuijpers et al. (2014) Combined Therapy ('combined')
  const comG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, comG);
  T(comG, 0, -176, 'ECLECTIC / COMBINED THERAPY · CUIJPERS et al. (2014)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -124, width: 266, height: 156, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, comG);
  T(comG, -193, -82, 'BIOMEDICAL (SSRI)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(comG, -193, -44, 'Reduces acute\nneurovegetative distress\n(bottom-up relief)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  T(comG, 0, -34, '+', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 60, y: -124, width: 266, height: 156, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, comG);
  T(comG, 193, -82, 'COGNITIVE (CBT)', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(comG, 193, -44, 'Builds enduring\nrestructuring & coping\n(top-down skills)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  arrow(comG, 0, 38, 0, 82, { color: '#FFE45C', width: 4.5, head: 13 });

  E('rect', { x: -326, y: 88, width: 652, height: 96, rx: 16, fill: 'rgba(192,132,252,0.2)', stroke: '#C084FC', 'stroke-width': 3 }, comG);
  T(comG, 0, 126, 'OUTPERFORMS EITHER MONOTHERAPY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(comG, 0, 160, 'Best evidence-based **Change** for **moderate-to-severe** & **chronic MDD**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('ssri') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('kirsch') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('cbt') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('relapse') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('combined') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(csG, at('clinsig') + 0.06, end('clinsig') + 0.2, 780, 385);
  d.pop(synG, at('ssri') + 0.06, end('ssri') + 0.2, 780, 385);
  d.pop(kirG, at('kirsch') + 0.06, end('kirsch') + 0.2, 780, 385);
  d.pop(cbtG, at('cbt') + 0.06, end('cbt') + 0.2, 780, 385);
  d.pop(relG, at('relapse') + 0.06, end('relapse') + 0.2, 780, 385);
  d.pop(comG, at('combined') + 0.06, end('combined') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('clinsig') && t <= end('clinsig') + 0.3) {
      const pC = P(t, at('clinsig') + 0.25, 0.9, easeOut);
      mS.set(0.82 * pC); mP.set(0.65 * pC);
    }
    if (t >= at('ssri') && t <= end('ssri') + 0.3) {
      const pBlk = P(t, at('ssri') + 0.25, 0.55, pop);
      tr(blocker, lerp(-305, -229, pBlk), -55);
      htDots.forEach((dt, i) => {
        const amp = S.reduce ? 0 : 7;
        const [bx, by] = htSeeds[i];
        attr(dt, 'cx', bx + Math.sin(t * 2.8 + i * 1.1) * amp);
        attr(dt, 'cy', by + Math.cos(t * 3.1 + i * 0.9) * amp);
      });
    }
    if (t >= at('cbt') && t <= end('cbt') + 0.3) {
      cbtSteps.forEach((g, i) => op(g, P(t, at('cbt') + 0.2 + i * 0.85, 0.4, pop)));
      cA1.set(P(t, at('cbt') + 0.85, 0.4, easeOut));
      cA2.set(P(t, at('cbt') + 1.7, 0.4, easeOut));
    }
    if (t >= at('relapse') && t <= end('relapse') + 0.3) {
      const pR = P(t, mid('relapse', 0.3), 0.95, easeOut);
      mCBT.set(0.31 * pR); mMed.set(0.76 * pR);
    }
  };
});
