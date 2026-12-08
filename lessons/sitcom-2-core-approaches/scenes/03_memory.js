/* Scene 3: 2.3 Memory Models & Schema Theory.
   Showpiece 1: Animated Multi-Store Model linear pipeline (Atkinson & Shiffrin, 1968) + H.M./Clive Wearing.
   Covers Glanzer & Cunitz (1966) Serial Position Effect worked math (80%, 35%, 85% -> 30%, -55 pp),
   Showpiece 2: Baddeley & Hitch Working Memory Model hub (C-P-V-E), Dual-Task Interference (Baddeley 1975)
   & Patient K.F., Bartlett (1932) & Brewer & Treyens (1981) Schemas, and Showpiece 3: Loftus & Palmer (1974)
   verb-speed & broken-glass bar chart (+28.3% HL jump, Yuille & Cutshall 1986 contrast). */
scene('memory', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('maya12'); d.who('method'); d.who('dr_bose');

  // 1. Showpiece 1: Multi-Store Model Pipeline ('msm')
  const msmG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, msmG);
  T(msmG, 0, -184, 'MULTI-STORE MODEL  (ATKINSON & SHIFFRIN, 1968)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three boxes
  const bSens = G(msmG); tr(bSens, -238, -42);
  E('rect', { x: -94, y: -64, width: 188, height: 128, rx: 14, fill: 'rgba(192,132,252,0.18)', stroke: '#C084FC', 'stroke-width': 3 }, bSens);
  T(bSens, 0, -28, 'Sensory', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(bSens, 0, -4, 'Register', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(bSens, 0, 24, 'Iconic / Echoic\n~0.25–2 s', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });

  const bSTM = G(msmG); tr(bSTM, 0, -42);
  E('rect', { x: -102, y: -64, width: 204, height: 128, rx: 14, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 3 }, bSTM);
  T(bSTM, 0, -28, 'Short-Term', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bSTM, 0, -4, 'Memory (STM)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bSTM, 0, 24, '7 ± 2 chunks (Miller)\n~18–30 s · Acoustic', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
  // Rehearsal loop above STM
  E('path', { d: 'M-46,-64 C-46,-98 46,-98 46,-64', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8, 'stroke-dasharray': '5 4' }, bSTM);
  T(bSTM, 0, -104, 'Maintenance Rehearsal', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bLTM = G(msmG); tr(bLTM, 240, -42);
  E('rect', { x: -94, y: -64, width: 188, height: 128, rx: 14, fill: 'rgba(52,211,153,0.18)', stroke: '#4ADE80', 'stroke-width': 3 }, bLTM);
  T(bLTM, 0, -28, 'Long-Term', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(bLTM, 0, -4, 'Memory (LTM)', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(bLTM, 0, 24, 'Unlimited · Lifetime\nSemantic & Schemas', { size: 14, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB, lh: 20 });

  const aAttn = arrow(msmG, -142, -42, -104, -42, { color: '#FFE45C', width: 3.5, head: 10 });
  T(msmG, -123, -58, 'Attn', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aTrans = arrow(msmG, 104, -56, 144, -56, { color: '#4ADE80', width: 3.5, head: 10 });
  const aRetr = arrow(msmG, 144, -24, 104, -24, { color: '#38BDF8', width: 3.5, head: 10 });
  T(msmG, 124, -70, 'Encode', { size: 12.5, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(msmG, 124, -4, 'Retrieve', { size: 12.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Double dissociation bottom strip
  E('rect', { x: -332, y: 62, width: 664, height: 132, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#F5B731', 'stroke-width': 2.5 }, msmG);
  T(msmG, 0, 96, 'NEUROPSYCHOLOGICAL EVIDENCE FOR SEPARATE STORES', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(msmG, 0, 128, '• **Patient H.M. (Scoville & Milner, 1957):** intact STM digit span, lost new explicit LTM', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(msmG, 0, 158, '• **Clive Wearing:** devastated episodic LTM, yet retained procedural piano skill', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C084FC', font: FB });
  T(msmG, 0, 184, 'Critique: overly passive unitary STM — ignores elaborative processing!', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Glanzer & Cunitz (1966) Serial Position Effect ('serialpos')
  const spG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#4ADE80', 'stroke-width': 4 }, spG);
  T(spG, 0, -190, 'SERIAL POSITION EFFECT · GLANZER & CUNITZ (1966)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, -158, 'Worked Example: 40 students × 15-word list (120 word-trials per zone)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Axes
  E('line', { x1: -260, y1: 92, x2: 260, y2: 92, stroke: '#F8FAFC', 'stroke-width': 3.5 }, spG);
  E('line', { x1: -260, y1: 92, x2: -260, y2: -118, stroke: '#F8FAFC', 'stroke-width': 3.5 }, spG);
  T(spG, -200, 122, 'Primacy (1–3)', { size: 15, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(spG, 0, 122, 'Middle (7–9)', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(spG, 200, 122, 'Recency (13–15)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const spYL = G(spG); tr(spYL, -295, -14, 1, -90);
  T(spYL, 0, 0, 'Recall %', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Immediate U-curve: 80% (-76), 35% (+18), 85% (-86)
  const immLine = E('path', { d: 'M-200,-76 Q-100,18 0,18 Q100,18 200,-86', fill: 'none', stroke: '#4ADE80', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, spG);
  // Delayed curve after 30 s counting: primacy intact 80% (-76), recency drops to 30% (+29)
  const delLine = E('path', { d: 'M-200,-72 Q-100,22 0,24 Q100,26 200,29', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-dasharray': '10 6', 'stroke-linecap': 'round' }, spG);

  // Value dots & labels
  E('circle', { cx: -200, cy: -76, r: 7, fill: '#4ADE80' }, spG);
  T(spG, -200, -94, '80% (96/120)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('circle', { cx: 0, cy: 18, r: 7, fill: '#94A3B8' }, spG);
  T(spG, 0, -2, '35% (42/120)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('circle', { cx: 200, cy: -86, r: 7, fill: '#4ADE80' }, spG);
  T(spG, 200, -102, 'Immediate: 85%', { size: 14.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const dropG = G(spG);
  E('circle', { cx: 200, cy: 29, r: 8, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, dropG);
  arrow(dropG, 200, -74, 200, 14, { color: '#FF6B6B', width: 3.5, head: 10 });
  T(dropG, 245, -24, '−55 pp!', { size: 17, weight: 800, anchor: 'start', fill: '#FF6B6B' });
  T(dropG, 200, 58, '30-s delay: 30%', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -326, y: 144, width: 652, height: 68, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spG);
  T(spG, 0, 174, '30-second counting clears **STM** (erasing recency 85% → 30%)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  T(spG, 0, 198, 'while **LTM** primacy survives → supports separate memory stores!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#4ADE80', font: FB });

  // 3. Showpiece 2: Working Memory Model Hub ('wmm')
  const wmmG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, wmmG);
  T(wmmG, 0, -192, 'WORKING MEMORY MODEL  (BADDELEY & HITCH, 1974; 2000)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wmmG, 0, -162, 'Mnemonic: C–P–V–E ("Clever People Visualize Episodes")', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Central Executive hub
  const ceG = G(wmmG); tr(ceG, 0, -104);
  const ceRect = E('rect', { x: -226, y: -38, width: 452, height: 76, rx: 14, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, ceG);
  T(ceG, 0, -8, 'CENTRAL EXECUTIVE', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ceG, 0, 20, 'Attentional hub · "Homunculus" Measurement critique', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Spokes
  [[-220, 10], [0, 10], [220, 10]].forEach(([tx, ty]) => E('line', { x1: tx * 0.4, y1: -66, x2: tx, y2: ty - 42, stroke: '#94A3B8', 'stroke-width': 3 }, wmmG));

  // 3 Slave Systems
  const wSlaves = [
    ['PHONOLOGICAL\nLOOP', '~2 s speech\nInner ear (store) +\nInner voice (rehearse)', '#F5B731', -222],
    ['EPISODIC\nBUFFER (2000)', 'Multimodal integrator\nBinds sound, vision &\nchronology to LTM', '#C084FC', 0],
    ['VISUOSPATIAL\nSKETCHPAD', 'Inner eye:\nVisual cache (shape) +\nInner scribe (space)', '#FB923C', 222],
  ].map(([hd, desc, col, cx]) => {
    const sg = G(wmmG); tr(sg, cx, 30);
    E('rect', { x: -104, y: -62, width: 208, height: 124, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -34, hd, { size: 15, weight: 800, anchor: 'middle', fill: col, lh: 18 });
    T(sg, 0, 12, desc, { size: 13, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 18 });
    E('line', { x1: 0, y1: 62, x2: 0, y2: 102, stroke: '#4ADE80', 'stroke-width': 2.5 }, sg);
    return sg;
  });

  // LTM Base Bar
  E('rect', { x: -326, y: 134, width: 652, height: 68, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#4ADE80', 'stroke-width': 3 }, wmmG);
  T(wmmG, 0, 164, 'LONG-TERM MEMORY (LTM)', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(wmmG, 0, 188, 'Language (LTM)  ↔  Episodic LTM  ↔  Visual Semantics', { size: 15, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // 4. Dual-Task Interference & Patient K.F. ('dualtask')
  const dtG = G(d.fg);
  const dtCmp = ibpsyCompare(dtG,
    { title: '✓ SEPARATE SUBSYSTEMS', col: '#56D69B',
      body: '• Podcast (**Phonological**)\n• + 3D rotation (**Visuospatial**)\n• Separate stores → **smooth!**' },
    { title: '✗ SAME SUBSYSTEM JAM', col: '#FF6B6B',
      body: '• Podcast (**Phonological**)\n• + Essay writing (**Phonological**)\n• Loop overload → **collision!**' },
    { w: 720 });
  tr(dtCmp, 0, -64);
  E('rect', { x: -360, y: 108, width: 720, height: 104, rx: 16, fill: 'rgba(15,23,42,0.95)', stroke: '#C084FC', 'stroke-width': 3 }, dtG);
  T(dtG, 0, 140, 'EMPIRICAL SUPPORT FOR SEPARATE SLAVE SYSTEMS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dtG, 0, 168, '**Baddeley et al. (1975):** dual-task tracking falsified unitary STM', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(dtG, 0, 194, '**Patient K.F. (Shallice & Warrington, 1970):** impaired verbal span, intact visual STM', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C084FC', font: FB });

  // 5. Schema Theory: Bartlett (1932) & Brewer & Treyens (1981) ('schemas')
  const schCmp = ibpsyCompare(d.fg,
    { title: 'BARTLETT (1932)', col: '#C084FC',
      body: '• War of the Ghosts serial recall\n• **Levelling** (shorter) & **sharpening**\n• **Assimilation:** seals/canoes → fishing/boats\n• Critique: unstandardized lab controls' },
    { title: 'BREWER & TREYENS (1981)', col: '#38BDF8',
      body: '• **35 s** waiting in staged grad office\n• **30%** falsely recalled absent **books**\n• Missed picnic basket; recalled bizarre skull\n• Memory = **active reconstruction**!' },
    { w: 720 });

  // 6. Showpiece 3: Loftus & Palmer (1974) Dual Bar Chart ('loftus')
  const lofG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, lofG);
  T(lofG, 0, -190, 'LOFTUS & PALMER (1974) · POST-EVENT MISINFORMATION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lofG, 0, -158, 'Exp 1 Mean Speed Estimates (mph)  ·  HL Relative Jump: +28.3%', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });

  const mSm = meter(lofG, { w: 540, h: 28, color: '#FF6B6B', track: '#1E293B', label: '"Smashed":  40.8 mph', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mSm, -270, -104);
  const mHt = meter(lofG, { w: 540, h: 28, color: '#F5B731', track: '#1E293B', label: '"Hit":  34.0 mph', labelSize: 16.5, labelFill: '#FDE68A' });
  tr(mHt, -270, -34);
  const mCt = meter(lofG, { w: 540, h: 28, color: '#38BDF8', track: '#1E293B', label: '"Contacted":  31.8 mph', labelSize: 16.5, labelFill: '#BAE6FD' });
  tr(mCt, -270, 36);

  // Exp 2 broken glass strip
  E('rect', { x: -332, y: 92, width: 664, height: 118, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, lofG);
  T(lofG, 0, 122, 'EXP 2 (1 WEEK LATER): FALSELY RECALLED BROKEN GLASS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lofG, 0, 156, '"Smashed": **32%**   ·   "Hit": **14%**   ·   Control: **12%**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  T(lofG, 0, 190, 'Cognitive Interview (**Responsibility**) · Contrast **Yuille & Cutshall (1986)** real witnesses', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('serialpos') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wmm') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('dualtask') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('schemas') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('loftus') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } });

  d.pop(msmG, at('msm') + 0.06, end('msm') + 0.2, 780, 385);
  d.pop(spG, at('serialpos') + 0.06, end('serialpos') + 0.2, 780, 385);
  d.pop(wmmG, at('wmm') + 0.06, end('wmm') + 0.2, 780, 385);
  d.pop(dtG, at('dualtask') + 0.06, end('dualtask') + 0.2, 780, 385);
  d.pop(schCmp, at('schemas') + 0.06, end('schemas') + 0.2, 780, 385);
  d.pop(lofG, at('loftus') + 0.06, end('loftus') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('msm') && t <= end('msm') + 0.3) {
      aAttn.set(P(t, at('msm') + 0.6, 0.7, easeOut));
      aTrans.set(P(t, mid('msm', 0.32), 0.7, easeOut));
      aRetr.set(P(t, mid('msm', 0.45), 0.7, easeOut));
    }
    if (t >= at('serialpos') && t <= end('serialpos') + 0.3) {
      immLine.setAttribute('stroke-dashoffset', (1 - P(t, at('serialpos') + 0.4, 1.4, easeOut)).toFixed(4));
      const pDel = P(t, mid('serialpos', 0.52), 0.6, easeOut);
      op(delLine, pDel); op(dropG, pDel);
    }
    if (t >= at('wmm') && t <= end('wmm') + 0.3) {
      attr(ceRect, 'stroke-width', 3 + 2 * wave(t, 1.1));
      wSlaves.forEach((sg, i) => op(sg, P(t, at('wmm') + 1.0 + i * 1.4, 0.45, pop)));
    }
    if (t >= at('loftus') && t <= end('loftus') + 0.3) {
      const pB = P(t, at('loftus') + 0.4, 1.1, easeOut);
      mSm.set((40.8 / 45) * pB);
      mHt.set((34.0 / 45) * pB);
      mCt.set((31.8 / 45) * pB);
    }
  };
});
