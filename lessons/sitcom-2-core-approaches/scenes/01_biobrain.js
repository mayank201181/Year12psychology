/* Scene 1: 2.1 Brain, Neuroplasticity & Synapses.
   Showpiece 1: Interactive Brain Lobes & Relative Localization Network (PFC, Hippocampus, Amygdala).
   Covers MRI vs fMRI + HL Measurement/Bias, Neuroplasticity (Maguire 2000, Woollett & Maguire 2011,
   Draganski 2004), Showpiece 2: Animated Synaptic Cleft (Agonist/SSRI vs Antagonist/Scopolamine),
   3 Neurotransmitters (ACh, 5-HT, DA), and Antonova et al. (2011) causal fMRI pipeline. */
scene('biobrain', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('method'); d.who('dr_bose'); d.who('schema'); d.who('maya12');

  // 1. Showpiece 1: Brain Lobes & Relative Localization Network ('localize')
  const brG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, brG);
  T(brG, 0, -192, 'RELATIVE LOCALIZATION · INTERACTING NETWORKS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Stylized Brain Silhouette (centered around x = -165, y = -15)
  const bSil = G(brG); tr(bSil, -170, -12, 1.22);
  E('path', {
    d: 'M-112,26 C-128,-22 -96,-88 -20,-96 C58,-102 108,-60 106,0 C104,44 74,70 40,76 C22,80 8,100 -4,118 L-26,114 C-18,90 -24,70 -44,64 C-78,60 -100,48 -112,26 Z',
    fill: '#231A44', stroke: '#C084FC', 'stroke-width': 3.2
  }, bSil);
  // PFC highlight
  const pfcEl = E('path', {
    d: 'M-108,8 C-114,-30 -92,-70 -46,-84 L-40,-2 L-96,20 Z',
    fill: 'rgba(167,139,250,0.42)', stroke: '#C084FC', 'stroke-width': 2.5
  }, bSil);
  T(bSil, -76, -34, 'PFC', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Hippocampus
  const hipEl = E('path', {
    d: 'M-22,16 C-6,-8 38,-10 54,16 C62,32 42,48 18,42 C0,38 -12,30 -22,16 Z',
    fill: 'rgba(34,197,94,0.42)', stroke: '#4ADE80', 'stroke-width': 2.5
  }, bSil);
  T(bSil, 18, 22, 'Hipp.', { size: 13.5, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  // Amygdala
  const amyEl = E('circle', { cx: -28, cy: 32, r: 16, fill: 'rgba(251,146,60,0.52)', stroke: '#FB923C', 'stroke-width': 2.5 }, bSil);
  T(bSil, -28, 36, 'Amy', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFEDD5' });
  // Interacting network paths
  const net1 = E('line', { x1: -56, y1: -12, x2: -28, y2: 18, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bSil);
  const net2 = E('line', { x1: -52, y1: -14, x2: 4, y2: 10, stroke: '#5EEAD4', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bSil);
  const net3 = E('line', { x1: -12, y1: 30, x2: 2, y2: 24, stroke: '#FB923C', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, bSil);

  // Right: 3 Structured Legend Cards
  const regCards = [
    ['HIPPOCAMPUS', 'Declarative & spatial memory\nH.M. (Scoville & Milner, 1957)', '#4ADE80', -100],
    ['AMYGDALA', 'Threat & emotional salience\nModulates emotional memory', '#FB923C', 6],
    ['PREFRONTAL CORTEX', 'Executive control & inhibition\nHistorical case: Phineas Gage', '#C084FC', 112],
  ].map(([hd, sub, col, cy]) => {
    const cg = G(brG); tr(cg, 170, cy);
    E('rect', { x: -162, y: -44, width: 324, height: 88, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, -144, -14, hd, { size: 17.5, weight: 800, fill: col });
    T(cg, -144, 12, sub, { size: 15, weight: 700, fill: '#F8FAFC', font: FB, lh: 21 });
    return cg;
  });
  T(brG, 0, 206, 'Strict localization (1 spot) → replaced by **distributed networks**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#5EEAD4', font: FB });

  // 2. Structural MRI vs fMRI + HL Critique ('imaging')
  const imgG = G(d.fg);
  const imgCmp = ibpsyCompare(imgG,
    { title: 'STRUCTURAL MRI', col: '#38BDF8',
      body: '• Static **high-res anatomy**\n• Grey-matter volume\n• Maguire (2000), Draganski' },
    { title: 'FUNCTIONAL fMRI (BOLD)', col: '#C084FC',
      body: '• Tracks **blood-oxygen** flow\n• High spatial, ~**4–6 s** lag\n• **Correlational** (not causal)' },
    { w: 720 });
  tr(imgCmp, 0, -64);
  E('rect', { x: -360, y: 108, width: 720, height: 100, rx: 16, fill: 'rgba(180,83,9,0.22)', stroke: '#F5B731', 'stroke-width': 3 }, imgG);
  T(imgG, 0, 140, 'HL MEASUREMENT & BIAS CRITIQUE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(imgG, 0, 170, 'fMRI still depends on indirect **BOLD** thresholding,\nsimplified lab tasks & small **WEIRD** samples!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 22 });

  // 3. Neuroplasticity & Synaptic Pruning ('plasticity')
  const plG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#34D399', 'stroke-width': 4 }, plG);
  T(plG, 0, -190, 'NEUROPLASTICITY & SYNAPTIC PRUNING  (CHANGE)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plG, 0, -158, 'LTP ("fire together, wire together") builds links · Pruning trims unused synapses', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const plRows = [
    ['MAGUIRE ET AL. (2000)', 'London cabbies (25,000 streets) → larger posterior hippocampus\nCorrelated with years driven · Cross-sectional ONLY ≠ causation!', '#FB923C', -86],
    ['WOOLLETT & MAGUIRE (2011)', 'Longitudinal MRI before & after "The Knowledge" exam\nONLY qualifying trainees grew grey matter → causal plasticity!', '#4ADE80', 30],
    ['DRAGANSKI ET AL. (2004)', '3 months juggling → visual-motion area V5/hMT expanded\nPartially reversed after 3 months off → reversible Change!', '#38BDF8', 146],
  ].map(([hd, body, col, cy]) => {
    const rg = G(plG); tr(rg, 0, cy);
    E('rect', { x: -332, y: -46, width: 664, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, rg);
    T(rg, -310, -16, hd, { size: 18, weight: 800, fill: col });
    T(rg, -310, 12, body, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 22 });
    return rg;
  });

  // 4. Showpiece 2: Animated Synaptic Cleft — Agonist vs Antagonist ('synapse')
  const synG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, synG);
  T(synG, 0, -194, 'SYNAPTIC CLEFT · AGONIST vs ANTAGONIST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Presynaptic axon terminal
  E('path', { d: 'M-210,-166 L210,-166 L210,-94 C210,-68 130,-56 0,-56 C-130,-56 -210,-68 -210,-94 Z', fill: 'rgba(124,58,237,0.3)', stroke: '#C084FC', 'stroke-width': 3 }, synG);
  T(synG, 0, -134, 'PRESYNAPTIC AXON TERMINAL', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  // Vesicles
  [-110, -25].forEach(vx => {
    E('circle', { cx: vx, cy: -94, r: 22, fill: 'rgba(255,255,255,0.12)', stroke: '#C084FC', 'stroke-width': 2 }, synG);
    E('circle', { cx: vx - 6, cy: -96, r: 4.5, fill: '#C084FC' }, synG);
    E('circle', { cx: vx + 7, cy: -90, r: 4.5, fill: '#C084FC' }, synG);
    E('circle', { cx: vx + 1, cy: -102, r: 4.5, fill: '#C084FC' }, synG);
  });
  // Reuptake pump (blocked by SSRI)
  const ruBox = E('rect', { x: 146, y: -112, width: 46, height: 42, rx: 8, fill: 'rgba(245,183,49,0.25)', stroke: '#F5B731', 'stroke-width': 2.5 }, synG);
  T(synG, 169, -85, 'RU', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(synG, 266, -98, 'SSRI blocks\nreuptake pump!', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, lh: 18 });
  T(synG, -278, -2, 'Synaptic\nCleft', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', lh: 20 });

  // Animated floating molecules in cleft
  const mNative = E('circle', { cx: -140, cy: -30, r: 9, fill: '#C084FC', stroke: '#FFFFFF', 'stroke-width': 1.8 }, synG);
  const mAgon = E('polygon', { points: '0,-10 10,8 -10,8', fill: '#4ADE80', stroke: '#FFFFFF', 'stroke-width': 1.8 }, synG);
  const mAntag = E('rect', { x: -10, y: -8, width: 20, height: 16, rx: 3, fill: '#FB923C', stroke: '#FFFFFF', 'stroke-width': 1.8 }, synG);

  // Postsynaptic membrane
  E('path', { d: 'M-240,56 C-240,42 240,42 240,56 L240,126 L-240,126 Z', fill: 'rgba(30,41,59,0.9)', stroke: '#94A3B8', 'stroke-width': 3 }, synG);
  T(synG, 0, 112, 'POSTSYNAPTIC DENDRITE MEMBRANE', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // 3 Lock-and-Key Receptors
  [[-140, '#C084FC', 'Native NT'], [0, '#4ADE80', 'Agonist (+)'], [140, '#FB923C', 'Antagonist (×)']].forEach(([rx, col, lbl]) => {
    E('path', { d: `M${rx - 20},28 L${rx - 20},52 L${rx + 20},52 L${rx + 20},28 L${rx + 10},28 L${rx + 10},40 L${rx - 10},40 L${rx - 10},28 Z`, fill: col }, synG);
    T(synG, rx, 76, lbl, { size: 15, weight: 800, anchor: 'middle', fill: col });
  });

  // Bottom mnemonic strip
  E('rect', { x: -332, y: 142, width: 664, height: 74, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, synG);
  T(synG, 0, 172, '**A-GO-nist = GO!** Mimics NT or blocks reuptake (SSRIs = functional agonists!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#4ADE80', font: FB });
  T(synG, 0, 202, '**ANT-agonist = BLOCKS!** Caps receptor without firing (e.g. scopolamine)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB923C', font: FB });

  // 5. Three Key Neurotransmitters ('nttable')
  const ntG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, ntG);
  T(ntG, 0, -180, 'THREE CORE NEUROTRANSMITTERS (SL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ntRows = [
    ['ACh', 'Acetylcholine', 'Memory consolidation & attention\nAntagonist: Scopolamine (blocks muscarinic)', '#4ADE80', -96],
    ['5-HT', 'Serotonin', 'Mood, sleep & impulse control (Crockett, 2010)\nFunctional Agonist: SSRIs (fluoxetine)', '#38BDF8', 18],
    ['DA', 'Dopamine', 'Reward prediction, motivation & motor control\nAgonist: L-DOPA/cocaine · Antagonist: Haloperidol', '#C084FC', 132],
  ].map(([tag, name, desc, col, cy]) => {
    const rg = G(ntG); tr(rg, 0, cy);
    E('rect', { x: -332, y: -46, width: 664, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, rg);
    E('rect', { x: -316, y: -30, width: 92, height: 60, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -270, 9, tag, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(rg, -206, -16, name, { size: 18.5, weight: 800, fill: '#FFE45C' });
    T(rg, -206, 12, desc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB, lh: 21 });
    return rg;
  });

  // 6. Antonova et al. (2011) Causal fMRI Flow ('antonova')
  const antG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, antG);
  T(antG, 0, -180, 'CAUSAL STUDY · ANTONOVA ET AL. (2011)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aBoxes = [
    ['1. DESIGN & IV', '20 healthy adult males · Double-blind, placebo, repeated-measures\nScopolamine (ACh muscarinic antagonist) 70–90 min before fMRI', '#38BDF8', -102],
    ['2. VR ARENA TASK & DV', 'Participants navigated virtual Arena to find hidden pole\nfMRI recorded BOLD hippocampal activation + navigation errors', '#C084FC', 12],
    ['3. FINDING & EVALUATION', '↓ Hippocampal BOLD & ↑ spatial errors under scopolamine\nStrong Causality · Small all-male sample (n = 20) = Bias!', '#4ADE80', 126],
  ].map(([hd, body, col, cy]) => {
    const bg_ = G(antG); tr(bg_, 0, cy);
    E('rect', { x: -332, y: -46, width: 664, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, bg_);
    T(bg_, -310, -16, hd, { size: 18, weight: 800, fill: col });
    T(bg_, -310, 12, body, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB, lh: 22 });
    return bg_;
  });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('imaging') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('plasticity') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('synapse') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('nttable') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('antonova') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(brG, at('localize') + 0.06, end('localize') + 0.2, 780, 385);
  d.pop(imgG, at('imaging') + 0.06, end('imaging') + 0.2, 780, 385);
  d.pop(plG, at('plasticity') + 0.06, end('plasticity') + 0.2, 780, 385);
  d.pop(synG, at('synapse') + 0.06, end('synapse') + 0.2, 780, 385);
  d.pop(ntG, at('nttable') + 0.06, end('nttable') + 0.2, 780, 385);
  d.pop(antG, at('antonova') + 0.06, end('antonova') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('localize') && t <= end('localize') + 0.3) {
      regCards.forEach((cg, i) => op(cg, P(t, at('localize') + 0.3 + i * 1.6, 0.45, pop)));
      const pulse = 2.2 + 2.2 * wave(t, 1.2);
      attr(hipEl, 'stroke-width', pulse);
      attr(amyEl, 'stroke-width', 2.2 + 2.2 * wave(t, 1.2, 0.33));
      attr(pfcEl, 'stroke-width', 2.2 + 2.2 * wave(t, 1.2, 0.66));
      const dashOff = (t * 28).toFixed(1);
      [net1, net2, net3].forEach(l => l.setAttribute('stroke-dashoffset', dashOff));
    }
    if (t >= at('plasticity') && t <= end('plasticity') + 0.3) {
      plRows.forEach((rg, i) => op(rg, P(t, at('plasticity') + 0.3 + i * 2.1, 0.45, pop)));
    }
    if (t >= at('synapse') && t <= end('synapse') + 0.3) {
      const f = clamp((t - at('synapse') - 0.3) / 3.5);
      attr(mNative, 'cy', lerp(-48, 30, easeOut(f)));
      tr(mAgon, 0, lerp(-48, 28, easeOut(clamp((t - at('synapse') - 1.5) / 2.2))));
      tr(mAntag, 140, lerp(-48, 28, easeOut(clamp((t - at('synapse') - 3.2) / 2.0))));
      attr(ruBox, 'stroke-width', 2.5 + 2.5 * wave(t, 0.9));
    }
    if (t >= at('nttable') && t <= end('nttable') + 0.3) {
      ntRows.forEach((rg, i) => op(rg, P(t, at('nttable') + 0.25 + i * 1.8, 0.42, pop)));
    }
    if (t >= at('antonova') && t <= end('antonova') + 0.3) {
      aBoxes.forEach((bg_, i) => op(bg_, P(t, at('antonova') + 0.25 + i * 1.6, 0.42, pop)));
    }
  };
});
