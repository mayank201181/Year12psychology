/* Scene 1: 4.1 Brain Maturation & Adolescent Risk.
   Showpiece 1: Animated Brain Maturation Timeline (Ages 0-25) showing rapid early synaptogenesis
   (blooming peak age 2-3), sensory cortex peak (1-2 yrs), and PFC pruning into mid-20s
   (Huttenlocher, 1990; Petanjek et al., 2011).
   Showpiece 2: Adolescent Dual-Systems / Imbalance Window overlaying limbic reward surge (ventral
   striatum & amygdala) ahead of slower PFC control (Casey et al., 2008; Steinberg, 2008),
   followed by Chein et al. (2011) fMRI driving simulator + GDL policy & 15yo cycling worked example. */
scene('brain', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('dr_bose'); d.who('method'); d.who('maya12');

  // Helper to build the 0-25 age timeline axes inside a 720x470 dark panel
  function buildTimeline(parent, title, strokeCol) {
    const g = G(parent);
    E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: strokeCol, 'stroke-width': 4 }, g);
    T(g, 0, -190, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    // Axes: x from -270 (age 0) to +300 (age 25), y from +115 (0) to -135 (peak)
    E('line', { x1: -270, y1: 115, x2: 306, y2: 115, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    E('line', { x1: -270, y1: 115, x2: -270, y2: -140, stroke: '#CBD5E1', 'stroke-width': 3 }, g);
    const yL = G(g); tr(yL, -312, -12, 1, -90);
    T(yL, 0, 0, 'Relative Activity / Synapses', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(g, 18, 162, 'Age (Years)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
    [['0', -266], ['2', -182], ['6', -74], ['14', 64], ['25', 288]].forEach(([lbl, ax]) => {
      E('line', { x1: ax, y1: 115, x2: ax, y2: 123, stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
      T(g, ax, 142, lbl, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    });
    return g;
  }

  // 1. Showpiece 1: Synaptic Blooming & Pruning Curve ('bloom')
  const blG = buildTimeline(d.fg, 'SYNAPTIC BLOOMING & PRUNING  (AGES 0 TO 25)', IBPSY.accent);
  const pfcPath = E('path', {
    d: 'M -266 90 C -244 -48, -214 -116, -172 -114 C -114 -110, -48 -18, 64 16 C 142 36, 224 44, 290 48',
    fill: 'none', stroke: '#C084FC', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, blG);
  const peakDot = E('circle', { cx: -176, cy: -114, r: 9, fill: '#FFE45C', stroke: '#4C1D95', 'stroke-width': 3 }, blG);
  const lblBloom = G(blG);
  E('rect', { x: -136, y: -158, width: 228, height: 50, rx: 10, fill: 'rgba(124,58,237,0.28)', stroke: '#C084FC', 'stroke-width': 2 }, lblBloom);
  T(lblBloom, -22, -136, 'BLOOMING PEAK (Age 2–3)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lblBloom, -22, -116, 'Sensory cortex peaks 1–2 yrs', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  const lblPrune = G(blG);
  E('rect', { x: 42, y: -74, width: 256, height: 64, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, lblPrune);
  T(lblPrune, 170, -48, 'PFC PRUNING INTO MID-20s', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(lblPrune, 170, -24, 'Executive planning & impulse control', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(blG, 0, 206, 'Sources: **Huttenlocher (1990)** · **Petanjek et al. (2011)** — sculpting, not growth!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 2. Pruning + Myelination Neural Efficiency ('myelin')
  const myG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, myG);
  T(myG, 0, -180, 'NEUROPLASTIC CHANGE: PRUNING & MYELINATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top lane: Unused synapse pruned away
  E('rect', { x: -325, y: -144, width: 650, height: 126, rx: 16, fill: 'rgba(239,68,68,0.1)', stroke: '#F87171', 'stroke-width': 2.5 }, myG);
  T(myG, -298, -110, '1. SYNAPTIC PRUNING ("USE IT OR LOSE IT")', { size: 17.5, weight: 800, fill: '#FCA5A5' });
  const weakLines = [[-280, -68, -120, -48], [-280, -44, -120, -76], [-210, -82, -135, -36]].map(([x1,y1,x2,y2]) =>
    E('line', { x1, y1, x2, y2, stroke: '#F87171', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, myG));
  const pruneX = cross(myG, 18, '#FF6B6B'); tr(pruneX, -200, -58);
  T(myG, -90, -66, 'Under-used pathways are eliminated', { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  T(myG, -90, -38, '→ removes noise; NOT brain damage!', { size: 16, weight: 700, fill: '#FDE68A', font: FB });

  // Bottom lane: Active pathway insulated by myelin
  E('rect', { x: -325, y: 2, width: 650, height: 146, rx: 16, fill: 'rgba(45,212,191,0.12)', stroke: '#2DD4BF', 'stroke-width': 3 }, myG);
  T(myG, -298, 36, '2. MYELINATION (INSULATING ACTIVE CIRCUITS)', { size: 17.5, weight: 800, fill: '#5EEAD4' });
  E('line', { x1: -288, y1: 92, x2: 18, y2: 92, stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, myG);
  [-264, -194, -124, -54].forEach(mx => E('rect', { x: mx, y: 76, width: 52, height: 32, rx: 12, fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 2.5 }, myG));
  const mSpark = E('circle', { cx: -288, cy: 92, r: 13, fill: glow('#FFE45C', '#FFFFFF') }, myG);
  T(myG, 44, 82, 'Fatty myelin sheath speeds', { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  T(myG, 44, 110, 'neural conduction!', { size: 17, weight: 800, fill: '#56D69B', font: FB });

  T(myG, 0, 192, 'Core Concept **Change**: learning, enrichment & stress reshape neural architecture!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece 2: Adolescent Dual-Systems (Imbalance) Model ('dual')
  const duG = buildTimeline(d.fg, 'ADOLESCENT DUAL-SYSTEMS (IMBALANCE) MODEL', IBPSY.gold);
  // Shaded adolescent mismatch band (ages ~12 to ~19 -> x=18 to x=166)
  const misBand = E('rect', { x: 18, y: -136, width: 148, height: 250, rx: 8, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, duG);
  T(duG, 92, 76, 'ADOLESCENT', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(duG, 92, 95, 'MISMATCH', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Slower PFC control curve (gradual ramp maturing mid-20s)
  const pfcCtrl = E('path', {
    d: 'M -266 104 C -140 94, -40 72, 64 24 C 148 -14, 224 -64, 290 -82',
    fill: 'none', stroke: '#C084FC', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, duG);
  // Earlier limbic reward surge curve (jumps sharply at puberty)
  const limbCurve = E('path', {
    d: 'M -266 106 C -150 96, -50 64, 24 -46 C 72 -106, 128 -108, 186 -78 C 234 -54, 266 -44, 290 -40',
    fill: 'none', stroke: '#FB923C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, duG);

  // Legend badges
  E('rect', { x: -324, y: 180, width: 312, height: 38, rx: 10, fill: 'rgba(251,146,60,0.18)', stroke: '#FB923C', 'stroke-width': 2 }, duG);
  T(duG, -168, 205, 'Limbic reward (ventral striatum)', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  E('rect', { x: 12, y: 180, width: 312, height: 38, rx: 10, fill: 'rgba(192,132,252,0.18)', stroke: '#C084FC', 'stroke-width': 2 }, duG);
  T(duG, 168, 205, 'PFC control (pruning into mid-20s)', { size: 15, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(duG, -134, -84, 'Casey et al. (2008)\nSteinberg (2008)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', lh: 22 });

  // 4. Chein et al. (2011) fMRI Driving Simulator + GDL ('chein')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, chG);
  T(chG, 0, -184, 'CHEIN ET AL. (2011) · fMRI DRIVING SIMULATOR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chG, 0, -152, 'Adolescents (ages 14–18) vs Adults — Solo vs Two Close Friends Watching', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Animated risk gauges
  const gSolo = meter(chG, { w: 540, h: 34, color: '#38BDF8', track: '#1E293B', label: 'Adolescents ALONE (matches adults on calm hazard reasoning)', labelSize: 16.5, labelFill: '#E2E8F0' });
  tr(gSolo, -270, -82);
  const gPeer = meter(chG, { w: 540, h: 34, color: '#FB923C', track: '#1E293B', label: 'Adolescents WITH PEERS (2× yellow lights run + ventral striatum spike!)', labelSize: 16.5, labelFill: '#FFE45C' });
  tr(gPeer, -270, 14);
  const gAdult = meter(chG, { w: 540, h: 34, color: '#56D69B', track: '#1E293B', label: 'Adults WITH PEERS (no peer-driven ventral striatum surge)', labelSize: 16.5, labelFill: '#A7F3D0' });
  tr(gAdult, -270, 110);

  const gdlChip = chip(chG, 'REAL-WORLD POLICY: Graduated Driver Licensing (GDL) limits teen passengers', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(gdlChip, 0, 192);

  // 5. Worked Example: 15-Year-Old Cycling Downhill ('bike')
  const bkG = ibpsySteps(d.fg, 'WORKED EXAMPLE · 15-YEAR-OLD RACING FRIENDS', [
    ['BIOLOGICAL', 'Limbic reward outpaces **PFC** pruning'],
    ['SOCIOCULTURAL', 'Peers boost reward (**Chein et al., 2011**)'],
    ['CHANGE', 'Transient window — **NOT** a "broken" brain'],
    ['EVALUATION', 'Norms & monitoring steer risk (not fate)'],
  ], { w: 720, stroke: IBPSY.accent2 });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('myelin') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dual') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('chein') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('bike') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(blG, at('bloom') + 0.06, end('bloom') + 0.2, 780, 385);
  d.pop(myG, at('myelin') + 0.06, end('myelin') + 0.2, 780, 385);
  d.pop(duG, at('dual') + 0.06, end('dual') + 0.2, 780, 385);
  d.pop(chG, at('chein') + 0.06, end('chein') + 0.2, 780, 385);
  d.pop(bkG, at('bike') + 0.06, end('bike') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bloom') && t <= end('bloom') + 0.3) {
      const p = P(t, at('bloom') + 0.2, 1.8, easeOut);
      pfcPath.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      op(peakDot, P(t, at('bloom') + 0.85, 0.35, pop));
      op(lblBloom, P(t, at('bloom') + 0.95, 0.4, pop));
      op(lblPrune, P(t, mid('bloom', 0.55), 0.45, pop));
    }
    if (t >= at('myelin') && t <= end('myelin') + 0.3) {
      const pCut = P(t, at('myelin') + 0.5, 0.8, linear);
      weakLines.forEach(l => op(l, lerp(0.9, 0.2, pCut)));
      op(pruneX, P(t, at('myelin') + 0.45, 0.35, pop));
      const f = ((t - at('myelin')) * 1.1) % 1;
      attr(mSpark, 'cx', lerp(-288, 18, f));
    }
    if (t >= at('dual') && t <= end('dual') + 0.3) {
      const pL = P(t, at('dual') + 0.2, 1.4, easeOut);
      const pP = P(t, at('dual') + 0.55, 1.5, easeOut);
      limbCurve.setAttribute('stroke-dashoffset', (1 - pL).toFixed(4));
      pfcCtrl.setAttribute('stroke-dashoffset', (1 - pP).toFixed(4));
      op(misBand, P(t, mid('dual', 0.35), 0.5, linear) * (0.75 + 0.25 * wave(t, 1.4)));
    }
    if (t >= at('chein') && t <= end('chein') + 0.3) {
      const pBar = P(t, at('chein') + 0.25, 1.1, easeOut);
      gSolo.set(0.42 * pBar);
      gPeer.set(0.86 * pBar);
      gAdult.set(0.40 * pBar);
      op(gdlChip, P(t, mid('chein', 0.65), 0.4, pop));
    }
    if (t >= at('bike') && t <= end('bike') + 0.3) {
      bkG.step(1 + clamp((t - at('bike')) / 1.5, 0, 3.5));
    }
  };
});
