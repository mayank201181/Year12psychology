/* Scene 3: 7.3 HL Tech: Offloading & Multitasking.
   Showpiece 1: Cognitive Offloading & Transactive Memory Network (Sparrow, Liu & Wegner, 2011)
                with Camerer et al. (2018) Replication Audit stamp.
   Showpiece 2: Ward et al. (2017) 'Brain Drain' Animated Bar Chart (N = 548, Desk vs Pocket vs Other Room)
                + Real-world Singapore/UK/Australia phone pouches.
   Showpiece 3: Ophir, Nass & Wagner (2009) Media Multitasking Distractor Grid & Switch-Cost Meter
                (500 ms -> 640 ms = +140 ms = 28%) + Causality critique (reverse causality & 3rd vars). */
scene('offload', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('method'); d.who('maya12');

  // 1. Showpiece 1: Transactive Memory / Google Effect Network (Sparrow et al., 2011) ('google')
  const goG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, goG);
  T(goG, 0, -192, 'COGNITIVE OFFLOADING · SPARROW ET AL. (2011)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(goG, 0, -162, '"The Google Effect": Transactive Memory shifts encoding from WHAT to WHERE', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left node: Internal Brain Memory
  const brBox = G(goG); tr(brBox, -206, -34);
  E('rect', { x: -120, y: -88, width: 240, height: 176, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 3 }, brBox);
  T(brBox, 0, -52, 'INTERNAL MEMORY', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(brBox, 0, -16, 'If trivia will be **ERASED**:\nhigher fact recall', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 21 });
  T(brBox, 0, 38, 'If trivia will be **SAVED**:\nfewer facts encoded,\nremembers **FOLDER**!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // Right node: External Cloud / Digital Folders
  const clBox = G(goG); tr(clBox, 206, -34);
  E('rect', { x: -120, y: -88, width: 240, height: 176, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, clBox);
  T(clBox, 0, -52, 'DIGITAL FOLDERS', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Folder icon trio
  const folders = [[-66, 8, 'FACTS'], [0, 8, 'DATA'], [66, 8, 'WEB']].map(([fx, fy, lb]) => {
    const fg = G(clBox); tr(fg, fx, fy);
    E('rect', { x: -26, y: -18, width: 52, height: 36, rx: 6, fill: '#0369A1', stroke: '#38BDF8', 'stroke-width': 2 }, fg);
    E('rect', { x: -26, y: -24, width: 24, height: 8, rx: 3, fill: '#38BDF8' }, fg);
    T(fg, 0, 6, lb, { size: 10.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return fg;
  });
  T(clBox, 0, 58, 'External partner in\n**transactive memory**', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB, lh: 20 });

  // Animated offloading arrows + moving data packet
  const offArr1 = arrow(goG, -82, -52, 82, -52, { color: '#FFE45C', width: 4, head: 11 });
  const offArr2 = arrow(goG, 82, -10, -82, -10, { color: '#56D69B', width: 3.5, head: 10 });
  const pkt = E('circle', { cx: 0, cy: -52, r: 8, fill: '#FFE45C' }, goG);
  T(goG, 0, -68, 'Offload facts', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(goG, 0, 12, 'Retrieve pointer', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom Camerer et al. (2018) Replication check
  const camBox = G(goG); tr(camBox, 0, 144);
  E('rect', { x: -328, y: -56, width: 656, height: 112, rx: 14, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, camBox);
  T(camBox, 0, -22, 'HL REPLICATION CHECK · CAMERER ET AL. (2018)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(camBox, 0, 10, 'Social Sciences Replication Project: Sparrow Experiment 1 (word-priming RT)\ndid **NOT** cleanly replicate — vital **Measurement** & **Change** evaluation!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });

  // 2. Showpiece 2: Ward et al. (2017) 'Brain Drain' Animated Bar Chart ('ward')
  const waG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, waG);
  T(waG, 0, -192, 'WARD ET AL. (2017) · "BRAIN DRAIN" (N = 548)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(waG, 0, -162, 'Silent phone (no buzz, no screen) — Working Memory (OSpan) & Raven\'s Matrices', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const waBase = 62;
  E('line', { x1: -292, y1: waBase, x2: 292, y2: waBase, stroke: '#CBD5E1', 'stroke-width': 2.5 }, waG);
  const waBars = [
    ['ON DESK', 'High salience', 90, '#FF6B6B', -182, 'LOWEST WM'],
    ['POCKET / BAG', 'Out of sight', 132, '#F5B731', 0, 'MID WM'],
    ['OTHER ROOM', 'Zero pull', 176, '#56D69B', 182, 'HIGHEST WM'],
  ].map(([nm, sub, hMax, col, cx, topL]) => {
    const r = E('rect', { x: cx - 50, y: waBase, width: 100, height: 0, rx: 8, fill: col }, waG);
    const lb = T(waG, cx, waBase - 10, topL, { size: 14, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(waG, cx, waBase + 26, nm, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(waG, cx, waBase + 48, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { r, lb, hMax };
  });

  E('rect', { x: -328, y: 128, width: 656, height: 80, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, waG);
  T(waG, 0, 158, 'Inhibiting the urge to check drains **central executive** capacity (steepest in high-dependence users)!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(waG, 0, 188, '**Causality Strength:** Random allocation to phone location beats purely correlational phone surveys!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#56D69B', font: FB });

  // 3. Real-world Phone Pouches Card ('pouches')
  const poG = ibpsyCard(d.fg,
    '**REAL-WORLD APPLICATION · WARD ET AL. (2017)**\n\n• Schools in **Singapore, the UK, and Australia** place student\n  phones in lockers or lockable pouches during lessons.\n• Moving a silent phone off the desk removes ongoing\n  **inhibitory load** and frees working memory for deep learning!',
    { w: 710, size: 22.5, tab: 'CLASSROOM POLICY', tabCol: '#0F766E', stroke: IBPSY.accent2, boldFill: '#FFE45C' });

  // 4. Showpiece 3: Ophir, Nass & Wagner (2009) Multitasking Distractor Lab ('ophir')
  const opG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, opG);
  T(opG, 0, -192, 'MEDIA MULTITASKING · OPHIR, NASS & WAGNER (2009)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(opG, 0, -162, 'Myth Busted: "Digital natives" do NOT train superior attentional control!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Left: Filtering task visual (track red rectangles, ignore blue distractors)
  E('rect', { x: -330, y: -136, width: 316, height: 226, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, opG);
  T(opG, -172, -104, 'FILTERING TASK (TRACK RED)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const redRects = [[-250, -56, 20], [-142, -24, -30], [-210, 20, 45]];
  redRects.forEach(([rx, ry, rot]) => {
    const r = E('rect', { x: -18, y: -7, width: 36, height: 14, rx: 3, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 2 }, opG);
    tr(r, rx, ry, 1, rot);
  });
  const blueDistr = [[-190, -58, -20], [-90, -54, 35], [-266, 12, -45], [-108, 24, 15], [-164, -4, 65]].map(([bx, by, rot]) => {
    const b = E('rect', { x: -16, y: -6, width: 32, height: 12, rx: 3, fill: '#38BDF8', opacity: 0.85 }, opG);
    tr(b, bx, by, 1, rot);
    return b;
  });
  T(opG, -172, 68, 'HMMs distracted by irrelevant blue bars!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: HMM vs LMM comparison
  E('rect', { x: 14, y: -136, width: 316, height: 226, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, opG);
  T(opG, 172, -104, 'HMMs vs LMMs RESULTS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(opG, 172, -62, '✗ **Heavy Multitaskers (HMMs)**\nperformed **significantly WORSE**\nthan Light Multitaskers (LMMs)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB, lh: 22 });
  T(opG, 172, 24, '• Weaker irrelevant-stimulus filtering\n• Slower letter/number rule switches\n• Old task sets linger in memory!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });

  E('rect', { x: -330, y: 112, width: 660, height: 92, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, opG);
  T(opG, 0, 148, 'Heavy multitaskers suffer larger **task-switching reaction-time costs**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(opG, 0, 180, 'and poorer interference control across working memory!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Worked Switching-Cost Math: 500 -> 640 ms = 28% ('rtmath')
  const rtG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, rtG);
  T(rtG, 0, -180, 'WORKED MATH · TASK-SWITCHING COST (%)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mSingle = meter(rtG, { w: 540, h: 32, color: '#56D69B', track: '#1E293B', label: 'Single-task rule baseline: 500 ms', labelSize: 16.5, labelFill: '#A7F3D0' });
  tr(mSingle, -270, -112);
  const mSwitch = meter(rtG, { w: 540, h: 32, color: '#FB923C', track: '#1E293B', label: 'Two-stream task-switching: 640 ms (+140 ms penalty)', labelSize: 16.5, labelFill: '#FDBA74' });
  tr(mSwitch, -270, -28);

  E('rect', { x: -322, y: 38, width: 644, height: 154, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 3 }, rtG);
  T(rtG, 0, 74, 'Step 1: Latency increase = **640 − 500 = 140 ms**', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(rtG, 0, 114, 'Step 2: % Cost = **(140 ÷ 500) × 100 = 28%**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rtG, 0, 158, 'Formula:  ((RT_switch − RT_single) ÷ RT_single) × 100%', { size: 15.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // 6. Causality Critique of Ophir et al. (2009) ('ophircrit')
  const ocG = ibpsyCompare(d.fg,
    { title: '✗ QUASI-EXP LIMIT', col: '#FF6B6B',
      body: '• HMM vs LMM = pre-existing participant trait\n• **NO random allocation** to heavy multitasking\n• Cannot prove media multitasking **causes** weak filtering!' },
    { title: '✓ OTHER EXPLANATIONS', col: '#FFE45C',
      body: '• **Reverse causality:** already distractible people seek multiple streams\n• **Third variables:** sleep loss or impulsivity\n• Always critique **Causality** in essays!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ward') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pouches') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ophir') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('rtmath') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ophircrit') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(goG, at('google') + 0.06, end('google') + 0.2, 780, 385);
  d.pop(waG, at('ward') + 0.06, end('ward') + 0.2, 780, 385);
  d.pop(poG, at('pouches') + 0.06, end('pouches') + 0.2, 780, 375);
  d.pop(opG, at('ophir') + 0.06, end('ophir') + 0.2, 780, 385);
  d.pop(rtG, at('rtmath') + 0.06, end('rtmath') + 0.2, 780, 385);
  d.pop(ocG, at('ophircrit') + 0.06, end('ophircrit') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('google') && t <= end('google') + 0.3) {
      const pA = P(t, at('google') + 0.2, 0.9, easeOut);
      offArr1.set(pA); offArr2.set(P(t, at('google') + 0.7, 0.9, easeOut));
      const cyc = S.reduce ? 0.5 : (t * 0.55) % 1;
      attr(pkt, 'cx', lerp(-78, 78, cyc));
      op(camBox, P(t, mid('google', 0.58), 0.4, pop));
    }
    if (t >= at('ward') && t <= end('ward') + 0.3) {
      const pW = P(t, at('ward') + 0.25, 1.25, easeOut);
      waBars.forEach(({ r, lb, hMax }) => {
        const hh = hMax * pW;
        attr(r, 'y', waBase - hh); attr(r, 'height', hh);
        attr(lb, 'y', waBase - hh - 10); op(lb, pW);
      });
    }
    if (t >= at('ophir') && t <= end('ophir') + 0.3) {
      blueDistr.forEach((b, i) => op(b, 0.45 + 0.55 * wave(t, 0.9, i * 0.2)));
    }
    if (t >= at('rtmath') && t <= end('rtmath') + 0.3) {
      const pR = P(t, at('rtmath') + 0.2, 1.1, easeOut);
      mSingle.set(0.68 * pR);
      mSwitch.set(0.87 * pR);
    }
  };
});
